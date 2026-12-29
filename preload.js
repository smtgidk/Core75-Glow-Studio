const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('urxDesktop', Object.freeze({
  isDesktop: true,
  startFrames: (ms, callback) => {
    const tick = () => callback();
    ipcRenderer.on('urx:frame', tick);
    ipcRenderer.send('urx:frame-rate', ms);
    return () => {
      ipcRenderer.removeListener('urx:frame', tick);
      ipcRenderer.send('urx:frame-rate', 0);
    };
  },
  setHotkeyMode: (mode, slots) => ipcRenderer.send('urx:hotkey-mode', mode, slots),
  onHotkey: callback => ipcRenderer.on('urx:hotkey', (_, message) => callback(message)),
  getScreenSources: () => ipcRenderer.invoke('urx:list-screen-sources'),
  selectScreenSource: sourceId => ipcRenderer.invoke('urx:select-screen-source', sourceId)
}));
