// Run after app.js in an isolated, new HTML profile with no keyboard.
(async()=>{
  const $=s=>document.querySelector(s);
  const click=s=>$(s).click();
  const check=(v,label)=>{if(!v)throw Error(label)};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const storage=()=>JSON.parse(localStorage.getItem('urx-playlists-v1'));
  const active=()=>+$('.effect-card.selected').dataset.effect;
  const type=(s,v,event)=>{$(s).value=v;$(s).dispatchEvent(new Event(event))};
  async function press(code,target=document.body,options={}){
    const e=new KeyboardEvent('keydown',{shiftKey:true,code,key:'!',bubbles:true,cancelable:true,...options});
    target.dispatchEvent(e);
    await wait(50);
    return e.defaultPrevented;
  }
  await $('[data-effect="3007"]').onclick();
  check($('#preview-name').textContent==='Asteroid Blaster'&&$('#quick-add').getBoundingClientRect().width>0,'Asteroid Blaster add button');
  click('#quick-add');
  await wait(30);
  check($('#playlist-picker').matches(':popover-open')&&$('#quick-slots').children.length===9,'show quick menu');
  click('#quick-slots button:nth-child(4)');
  check(storage()[3].ids[0]===3007&&!$('#motion-library').hidden,'add from preview');
  click('#quick-add');
  check($('#quick-slots button:nth-child(4)').disabled,'duplicate guard');
  $('#playlist-picker').hidePopover();
  click('#list-heart');
  click('#list-items button[title^="Remove"]');
  check(!$('#playlist-library').hidden&&$('#motion-library').hidden,'open');
  check(!await press('Digit1')&&!await press('Digit0'),'empty shortcuts');
  for(let i=1;i<=9;i++){
    click('[data-slot="'+i+'"]');
    await $('[data-effect="'+(2999+i)+'"]').onclick();
    click('#list-add');click('#list-add');
    check(storage()[i-1].ids.length===1,'one entry per effect');
  }
  check(storage().length===9&&document.querySelectorAll('[data-slot]').length===9,'nine slots');
  for(let i=9;i>=1;i--){
    check(await press('Digit'+i)&&active()===2999+i,'shortcut '+i);
  }
  check(!await press('Digit2',$('#list-name'))&&active()===3000,'editing');
  check(!await press('Digit2',document.body,{altKey:true}),'modifiers');
  await $('[data-effect="3011"]').onclick();
  check($('#list-bar').hidden,'manual select stops playlist');
  click('#list-add');
  type('#list-name','Evening','input');
  type('#list-interval','0','change');
  click('#list-items li:first-child button[title$="down"]');
  check(storage()[0].ids.join()==='3011,3000'&&storage()[0].name==='Evening','order and name');
  await press('Digit1');
  await wait(5600);
  check(active()===3011,'manual');
  await press('ArrowDown');
  check(active()===3000,'previous wraps');
  await press('ArrowUp');
  check(active()===3011,'next wraps');
  type('#list-interval','5','change');
  click('[data-slot="2"]');
  $('#list-name').focus();
  await wait(5600);
  check(active()===3000,'autoplay');
  type('#list-name','Second','input');
  check(storage()[0].name==='Evening'&&storage()[1].name==='Second','background edit isolated');
  $('#list-name').blur();
  click('#list-now');
  click('#list-stop');
  await wait(5600);
  check(active()===3000&&$('#list-bar').hidden,'stop');
  click('#list-items li:first-child button[title^="Remove"]');
  check(storage()[0].ids.join()==='3000','remove');
  window.confirm=()=>true;click('#list-clear');
  check(!await press('Digit1')&&await press('Digit9')&&active()===3008,'stable slots');
  document.title='PASS all nine playlists, input guards, order, autoplay, stop and clear';
})().catch(e=>document.title='FAIL '+e.message);
