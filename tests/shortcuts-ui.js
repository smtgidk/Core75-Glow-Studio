// Run after app.js with a clean profile and no physical keyboard connected.
(async()=>{
  const $=s=>document.querySelector(s);
  const check=(v,label)=>{if(!v)throw Error(label)};
  const tick=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const effect=()=>$('.effect-card.selected')?.dataset.effect;
  const palette=()=>$('.palette-card.selected')?.dataset.palette;
  async function press(code,key,options={},target=document.body){
    const e=new KeyboardEvent('keydown',{code,key,bubbles:true,cancelable:true,shiftKey:true,...options});
    target.dispatchEvent(e);
    await tick(10);
    return e.defaultPrevented;
  }
  check(!$('.studio-time')&&!$('.clock-block'),'removed interface clock');
  for(const [code,key] of [['Equal','+'],['Minus','_'],['NumpadAdd','+'],['NumpadSubtract','-']]){
    check(!await press(code,key),'old shortcut '+code);
  }
  const speed=()=>Number($('#speed').value);
  const start=speed();
  check(await press('ArrowRight','ArrowRight')&&speed()===start+13,'faster');
  check(+$('#mix-params input[data-param="speed"]').value===speed(),'speed synchronised');
  check(await press('ArrowLeft','ArrowLeft')&&speed()===start,'slower');
  for(const [v,code] of [[255,'ArrowRight'],[0,'ArrowLeft']]){
    $('#speed').value=v;$('#speed').dispatchEvent(new Event('input'));
    await press(code,code);
    check(speed()===v,'speed limit');
  }
  $('#speed').value=start;$('#speed').dispatchEvent(new Event('input'));
  check(effect()==='3000','initial selection');
  check(await press('ArrowUp','ArrowUp')&&effect()==='3001','next effect');
  check(await press('ArrowUp','ArrowUp',{repeat:true})&&effect()==='3001','held key');
  check(await press('ArrowDown','ArrowDown')&&effect()==='3000','previous effect');
  for(const options of [{ctrlKey:true},{altKey:true},{metaKey:true},{shiftKey:false},{isComposing:true}]){
    check(!await press('ArrowUp','ArrowUp',options),'modifiers');
  }
  check(!await press('ArrowUp','ArrowUp',{},$('#effect-search'))&&effect()==='3000','typing');
  $('[data-filter="Prism"]').click();
  await press('ArrowDown','ArrowDown');
  check(effect()==='3023','filtered wrap backwards');
  await press('ArrowUp','ArrowUp');
  check(effect()==='3000','filtered wrap forwards');
  $('[data-set="new"]').click();
  check(await press('PageUp','PageUp')&&palette()==='21','next palette');
  check(await press('PageDown','PageDown')&&palette()==='40','previous palette');
  await press('PageUp','PageUp');
  check(palette()==='21','palette wrap');
  check(!await press('PageDown','PageDown',{},$('#palette-search'))&&palette()==='21','editing');
  $('[data-set="mine"]').click();
  await press('PageUp','PageUp');
  check(palette()==='21','empty filter');
  $('[data-set="all"]').click();
  $('[data-filter="Native"]').click();
  await $('[data-effect="5"]').onclick();
  await press('PageUp','PageUp');
  const saved=JSON.parse(localStorage.getItem('urx-glow-studio-v1'));
  check(saved.selectedEffect===1005&&saved.selectedPalette===20,'native to Studio and persistence');
  await $('#pick-clock').onclick();
  check(effect()==='5000'&&$('#pick-clock').getAttribute('aria-pressed')==='true','clock selection');
  check($('.clock-mode .cap')&&document.querySelectorAll('.cap').length===82,'clock preview');
  const caps=[...document.querySelectorAll('.cap')];
  // LED 82 is the knob, rendered at the end of the first row.
  caps.push(...caps.splice(14,1));
  check(caps[28].textContent==='Home'&&caps[75].textContent==='Space','physical alignment');
  check(caps[20].dataset.rgb!=='#000000'&&caps[50].dataset.rgb!=='#000000','separator');
  $('[data-param="clockLarge"]').click();
  const hold=$('input[type=range][data-param="clockHold"]');
  hold.value=6;hold.dispatchEvent(new Event('input'));
  $('[data-param="clockSeconds"]').click();
  check(+$('[data-param="clockBar"]').value===100,'full seconds brightness');
  const hour=$('[data-param="clock24"]');
  hour.click();
  await press('ArrowUp','ArrowUp');
  check(!$('.clock-mode'),'clock exit');
  await press('ArrowDown','ArrowDown');
  check(effect()==='5000'&&$('[data-param="clock24"]').checked,'clock recall');
  check($('[data-param="clockLarge"]').checked&&+$('[data-param="clockHold"]').value===6,'large clock recall');
  document.title='PASS shortcuts, filtering, wrap, typing, native conversion and clock';
})().catch(e=>document.title='FAIL '+e.message);
