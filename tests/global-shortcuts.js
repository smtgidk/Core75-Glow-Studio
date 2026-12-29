// Load before app.js on an isolated test page. Mock only the preload API.
(() => {
  const check=(value,label)=>{if(!value)throw Error(label)};
  const wait=()=>new Promise(resolve=>setTimeout(resolve,40));
  const $=selector=>document.querySelector(selector);
  let mode,receive,focused=true;
  Object.defineProperty(document,'hasFocus',{value:()=>focused});
  window.urxDesktop={
    onHotkey:fn=>{receive=fn},
    setHotkeyMode:value=>{mode=value;receive('ready:')}
  };
  async function run(){
    const toggle=$('#global-toggle');
    const state=()=>$('#global-controls').dataset.state;
    check(mode==='on'&&state()==='active','activation');
    $('#effect-search').focus();
    await wait();
    check(mode==='editing','search guard');
    receive('background');
    check(mode==='on','native deactivation overrides stale editor focus');
    receive('foreground');
    check(mode==='editing','focus guard restored');
    focused=false;
    window.dispatchEvent(new Event('blur'));
    Object.defineProperty(document,'hidden',{value:true});
    document.dispatchEvent(new Event('visibilitychange'));
    await wait();
    check(mode==='on','resume on blur');
    const effect=()=>$('.effect-card.selected')?.dataset.effect;
    const speed=()=>Number($('#quick-speed').value);
    const palette=()=>$('.palette-card.selected')?.dataset.palette;
    const original=speed();
    receive('ArrowUp');await wait();
    check(effect()==='3001','next');
    receive('ArrowDown');await wait();
    check(effect()==='3000','previous');
    receive('ArrowRight');
    check(speed()===original+13,'faster');
    receive('ArrowLeft');
    check(speed()===original,'slower');
    receive('PageUp');await wait();
    check(palette()==='0','next palette');
    receive('PageDown');await wait();
    check(palette()===String(document.querySelectorAll('.palette-card').length-1),'previous palette');
    receive('pause');
    receive('ArrowUp');
    check(mode==='off'&&state()==='paused'&&effect()==='3000','tray pause');
    toggle.click();
    check(mode==='on'&&localStorage.getItem('urx-global-shortcuts')==='on','resume');
    receive('ready:PageUp');
    check(state()==='warning'&&$('#global-status').textContent.includes('PgUp'),'conflict');
    receive('denied');
    check(state()==='warning'&&$('#global-status').textContent.includes('blocked'),'blocked');
    receive('exit');
    check(toggle.disabled&&state()==='offline','shutdown');
    document.title='PASS global shortcuts, focus, speed, filters, pause and conflicts';
  }
  window.addEventListener('load',()=>run().catch(error=>document.title='FAIL '+error.message));
})();
