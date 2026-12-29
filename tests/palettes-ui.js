// Run in a fresh browser page after app.js. This test writes only to the test profile.
(async()=>{
  const $=s=>document.querySelector(s);
  const all=s=>[...document.querySelectorAll(s)];
  function check(value,label){if(!value)throw Error(label)}
  $('#palette-jump').click();
  check(!$('#palette-library').hidden&&$('#motion-library').hidden,'library toggle');
  const custom=localStorage.getItem('test-personal-palette');
  if(custom){
    check($('#palette-name').textContent==='Fixture','personal palette migration');
    check(all('#mix-colors input[type=color]').map(e=>e.value).join()===custom,'saved swatches');
  }
  $('[data-set="new"]').click();
  const cards=()=>all('.palette-card:not([hidden])');
  check(cards().length===20,'new palettes');
  const sets=new Set();
  for(const button of cards()){
    await button.onclick();
    const colors=all('#mix-colors input[type=color]').map(e=>e.value);
    check(colors.length===5&&new Set(colors).size===5,'distinct colours');
    check($('#palette-name').textContent===button.textContent,'selection');
    check($('#palette-preview').children.length===5,'swatches');
    sets.add(colors.join());
  }
  check(sets.size===20,'distinct palettes');
  for(const n of [0,74,100]){
    $('[data-blend="'+n+'"]').click();
    check($('#palette-sharpness').value===String(n),'blend preset');
  }
  $('#palette-search').value='afterglow';
  $('#palette-search').dispatchEvent(new Event('input'));
  check(cards().length===1,'search');
  await cards()[0].onclick();
  const entry=JSON.parse(localStorage.getItem('urx-glow-studio-v1'));
  check(entry.selectedPalette===21&&entry.mixes[entry.selectedEffect].mix.sharpness===100,'persistence');
  if(custom)check(entry.mixes[3001].palette===41&&entry.profiles[0].selectedPalette===41,'stored indices');
  $('#effects-tab').click();
  check(!$('#motion-library').hidden&&$('#palette-library').hidden,'back to effects');
  document.title='PASS 20 palettes, search, blend, persistence'+(custom?', migration':'');
})().catch(error=>document.title='FAIL '+error.message);
