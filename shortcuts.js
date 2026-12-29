// Both desktop editions use this small vocabulary. A stand-alone browser
// page keeps the regular focused keydown handler and never opens a channel.
function installGlobalShortcuts(onKey, slots=()=>[]) {
  const desktop = window.urxDesktop;
  const portable = location.protocol === 'file:' && /^#urx=(\d{1,5})-([a-f0-9]{32})$/.exec(location.hash);
  const card = document.getElementById('global-controls');
  const toggle = document.getElementById('global-toggle');
  const status = document.getElementById('global-status');
  if (!desktop?.setHotkeyMode && !portable) return;

  const pref = 'urx-global-shortcuts';
  let enabled = localStorage.getItem(pref) !== 'off';
  let mode, source, closed = false;
  const names = {ArrowUp:'↑', ArrowDown:'↓', ArrowRight:'→', ArrowLeft:'←', PageUp:'PgUp', PageDown:'PgDn'};
  for(let i=1;i<=9;i++)names['Digit'+i]=String(i);
  let background=false;
  const editing = () => !background && document.hasFocus() && (
    document.activeElement?.isContentEditable ||
    document.activeElement?.matches('input,textarea,select,[role="textbox"]')
  );

  function report(message, state) {
    status.textContent = message;
    card.dataset.state = state;
  }
  function receive(message) {
    if (closed || typeof message !== 'string') return;
    if(message==='background'||message==='foreground'){
      background=message==='background';
      sync();
      return;
    }
    if (message === 'pause' || message === 'resume') return setEnabled(message === 'resume');
    if (message === 'exit') {
      closed = true;
      source?.close();
      toggle.disabled = true;
      toggle.setAttribute('aria-checked', 'false');
      return report('Controller closed. Restart Studio to reconnect.', 'offline');
    }
    if (message === 'denied') return report('Windows blocked global shortcuts · Studio only', 'warning');
    if (message.startsWith('ready:')) {
      const missing = message.slice(6).split(',').filter(key => Object.hasOwn(names, key));
      if (!enabled) report('Only in Studio', 'paused');
      else if (mode === 'editing') report('Paused while editing', 'paused');
      else if (missing.length) report('Unavailable · Shift + ' + missing.map(key => names[key]).join(', '), 'warning');
      else report('Active in all windows', 'active');
    } else if (enabled && !editing() && Object.hasOwn(names, message)) {
      onKey(message);
    }
  }
  function sync(force=false) {
    const next = !enabled ? 'off' : editing() ? 'editing' : 'on';
    if (closed || (!force && mode === next)) return;
    mode = next;
    toggle.setAttribute('aria-checked', String(enabled));
    report('Connecting…', 'waiting');
    if (desktop?.setHotkeyMode) return desktop.setHotkeyMode(mode,slots());
    source?.close();
    const stream = new EventSource('http://127.0.0.1:' + portable[1] + '/' + portable[2] + '/' + mode);
    source = stream;
    stream.onmessage = e => { if (source === stream) receive(e.data); };
    stream.onerror = () => {
      if (source === stream) report('Controller offline · Studio only', 'offline');
    };
  }
  function setEnabled(value) {
    enabled = value;
    localStorage.setItem(pref, value ? 'on' : 'off');
    sync();
  }
  card.hidden = false;
  toggle.onclick = () => setEnabled(!enabled);
  desktop?.onHotkey?.(receive);
  for (const event of ['focus', 'blur', 'focusin', 'focusout']) {
    window.addEventListener(event, () => queueMicrotask(sync));
  }
  window.addEventListener('playlistchange',()=>sync(true));
  window.addEventListener('pagehide', () => {
    source?.close();
    mode = undefined;
  });
  window.addEventListener('pageshow', sync);
  sync();
}
