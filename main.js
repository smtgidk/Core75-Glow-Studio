const { app, BrowserWindow, Menu, Tray, nativeImage, protocol, session, net, desktopCapturer, ipcMain, globalShortcut } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const VID = 0x36B0;
const PIDS = new Set([0x3130, 0x3002]);
const SCHEME = 'urxstudio';
let windowRef = null;
let tray = null;
let quitting = false;
let selectedCaptureSourceId = null;

protocol.registerSchemesAsPrivileged([{
  scheme: SCHEME,
  privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, allowServiceWorkers: true }
}]);

function installHidPermissions() {
  const ses = session.defaultSession;
  const isCore75 = device => Number(device?.vendorId) === VID && PIDS.has(Number(device?.productId));
  const isAppOrigin = origin => typeof origin === 'string' && origin.startsWith(`${SCHEME}://app`);
  // Identifiers and usages may arrive as numbers or numeric strings depending on the Electron build.
  const hasViaCollection = collections => (collections || []).some(collection =>
    (Number(collection.usagePage) === 0xFF60 && Number(collection.usage) === 0x61)
    || hasViaCollection(collection.children)
  );
  ses.setPermissionCheckHandler((_webContents, permission, origin, details) => {
    const requesting = origin || details?.requestingUrl || details?.embeddingOrigin || '';
    if (!isAppOrigin(requesting)) return false;
    if (permission === 'hid') return true;
    if (permission === 'media' && details?.mediaType === 'audio') return true;
    return false;
  });
  ses.setPermissionRequestHandler((_webContents, permission, callback, details) => {
    const allowed = isAppOrigin(details?.requestingUrl || '') && (permission === 'hid' || (permission === 'media' && details?.mediaTypes?.includes('audio')));
    callback(Boolean(allowed));
  });
  // Pre-grant the Core75 so navigator.hid.getDevices() finds it without a picker.
  ses.setDevicePermissionHandler(({ deviceType, device }) => (!deviceType || deviceType === 'hid') && isCore75(device));
  ses.on('select-hid-device', (event, details, callback) => {
    event.preventDefault();
    const devices = (Array.isArray(details.deviceList) ? details.deviceList : []).filter(isCore75);
    const hasMetadata = devices.some(device => (device.collections || []).length > 0);
    // Only the raw VIA interface (usage page FF60) can be opened by WebHID. If Electron reports
    // collection metadata, require it; otherwise fall back to the first Core75 candidate.
    const match = devices.find(device => hasViaCollection(device.collections)) || (hasMetadata ? null : devices[0]);
    callback(match?.deviceId || '');
  });
}

function installScreenCapture() {
  const ses = session.defaultSession;
  ipcMain.handle('urx:list-screen-sources', async event => {
    if (event.sender !== windowRef?.webContents) throw new Error('Screen source access is limited to URX Glow Studio.');
    const sources = await desktopCapturer.getSources({ types: ['screen', 'window'], fetchWindowIcons: false });
    return sources.map(source => ({ id: source.id, name: source.name }));
  });
  ipcMain.handle('urx:select-screen-source', async (event, sourceId) => {
    if (event.sender !== windowRef?.webContents) throw new Error('Screen source access is limited to URX Glow Studio.');
    const sources = await desktopCapturer.getSources({ types: ['screen', 'window'], fetchWindowIcons: false });
    const source = sources.find(item => item.id === sourceId);
    if (!source) throw new Error('That display is no longer available. Refresh the source list.');
    selectedCaptureSourceId = source.id;
    return true;
  });
  ses.setDisplayMediaRequestHandler(async (_request, callback) => {
    try {
      const sources = await desktopCapturer.getSources({ types: ['screen', 'window'], fetchWindowIcons: false });
      const selected = sources.find(source => source.id === selectedCaptureSourceId)
        || sources.find(source => source.id.startsWith('screen:'))
        || sources[0];
      callback(selected ? { video: selected } : {});
    } catch {
      callback({});
    }
  });
}

function makeTrayIcon() {
  return nativeImage.createFromPath(path.join(__dirname, 'assets', 'studio-96.png')).resize({width:32, height:32});
}

function showWindow() {
  if (!windowRef) return;
  windowRef.show();
  windowRef.focus();
}


// Only Studio's configured lighting actions cross the isolated preload boundary.
const bindings = {
  ArrowUp: 'Shift+Up', ArrowDown: 'Shift+Down',
  ArrowRight: 'Shift+Right', ArrowLeft: 'Shift+Left',
  PageUp: 'Shift+PageUp', PageDown: 'Shift+PageDown'
};
const owned = new Set();
function releaseLightingKeys() {
  for (const accelerator of owned) globalShortcut.unregister(accelerator);
  owned.clear();
}

// Keep live output ticking even when the renderer's timers are suspended.
function installFrameClock() {
  let timer;
  function stop() {
    clearInterval(timer);
    timer = undefined;
  }
  ipcMain.on('urx:frame-rate', (event, ms) => {
    if (event.sender !== windowRef?.webContents || ![0, 33, 50, 125, 320].includes(ms)) return;
    stop();
    if (ms) timer = setInterval(() => {
      if (!windowRef || windowRef.isDestroyed()) return stop();
      windowRef.webContents.send('urx:frame');
    }, ms);
  });
  windowRef.webContents.on('did-start-loading', stop);
  windowRef.webContents.on('render-process-gone', stop);
  windowRef.on('closed', stop);
  app.on('will-quit', stop);
}

function installLightingKeys() {
  ipcMain.on('urx:hotkey-mode', (event, mode, slots = []) => {
    if (event.sender !== windowRef?.webContents || !['on', 'off', 'editing'].includes(mode)) return;
    releaseLightingKeys();
    const unavailable = [];
    if (mode === 'on') {
      const shortcuts = { ...bindings };
      for (let i = 1; i <= 9; i++) if (Array.isArray(slots) && slots.includes(i)) shortcuts['Digit' + i] = 'Shift+' + i;
      for (const [key, accelerator] of Object.entries(shortcuts)) {
        const ok = globalShortcut.register(accelerator, () => windowRef?.webContents.send('urx:hotkey', key));
        if (ok) owned.add(accelerator);
        else unavailable.push(key);
      }
    }
    tray.setContextMenu(trayMenu(mode !== 'off'));
    event.reply('urx:hotkey', 'ready:' + unavailable.join(','));
  });
  app.on('will-quit', releaseLightingKeys);
}

function trayMenu(enabled) {
  return Menu.buildFromTemplate([
    { label: 'Open URX Glow Studio', click: showWindow },
    { label: 'Global shortcuts', type: 'checkbox', checked: enabled, click: item => {
      if (!item.checked) releaseLightingKeys();
      windowRef?.webContents.send('urx:hotkey', item.checked ? 'resume' : 'pause');
    } },
    { type: 'separator' },
    { label: 'Quit and stop lighting', click: () => { quitting = true; app.quit(); } }
  ]);
}

function createTray() {
  tray = new Tray(makeTrayIcon());
  tray.setToolTip('URX Glow Studio — lighting stays active in the background');
  tray.setContextMenu(trayMenu(false));
  tray.on('click', showWindow);
}

function createWindow() {
  windowRef = new BrowserWindow({
    icon: path.join(__dirname, 'assets', 'studio-192.png'),
    width: 1420,
    height: 960,
    minWidth: 960,
    minHeight: 680,
    show: false,
    backgroundColor: '#101113',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false
    }
  });
  windowRef.webContents.on('render-process-gone', releaseLightingKeys);
  windowRef.webContents.on('did-start-loading', releaseLightingKeys);
  installFrameClock();
  windowRef.loadURL(`${SCHEME}://app/index.html`);
  windowRef.once('ready-to-show', () => windowRef?.show());
  windowRef.on('close', event => {
    if (quitting) return;
    event.preventDefault();
    windowRef.hide();
  });
  windowRef.on('closed', () => { windowRef = null; });
}

app.commandLine.appendSwitch('disable-background-timer-throttling');
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('disable-backgrounding-occluded-windows');
app.on('before-quit', () => { quitting = true; });
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => showWindow());
}
app.whenReady().then(async () => {
  await protocol.handle(SCHEME, request => {
    const pathname = decodeURIComponent(new URL(request.url).pathname).replace(/^[/\\]+/, '');
    const target = path.resolve(__dirname, pathname || 'index.html');
    const root = path.resolve(__dirname) + path.sep;
    if (target !== path.resolve(__dirname, 'index.html') && !target.startsWith(root)) return new Response('Forbidden', { status: 403 });
    return net.fetch(pathToFileURL(target).href);
  });
  installHidPermissions();
  installScreenCapture();
  installLightingKeys();
  createTray();
  createWindow();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
  else showWindow();
});
