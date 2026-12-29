// Slots are stable. Removing a list never changes another list's shortcut.
// Entries use the effect's saved Studio settings, including custom colours.
function createPlaylists({catalog, current, select, available, toast, openLibrary}){
  const $=s=>document.querySelector(s);
  const byId=new Map(catalog.map(e=>[e[1],e]));
  const storageKey='urx-playlists-v1';
  const intervals=[0,5,10,15,30,60,120,300];
  let saved;
  try{saved=JSON.parse(localStorage.getItem(storageKey))}catch{}
  const lists=Array.from({length:9},(_,i)=>{
    const x=saved?.[i];
    return {
      name:typeof x?.name==='string'?x.name.slice(0,40):'',
      ids:Array.isArray(x?.ids)?[...new Set(x.ids.filter(id=>byId.has(id)))]:[],
      seconds:intervals.includes(x?.seconds)?x.seconds:30
    };
  });
  let slot=Math.max(0,lists.findIndex(x=>x.ids.length)),playing=-1,track=null;
  let generation=0,deadline=0;
  const slots=()=>lists.flatMap((l,i)=>l.ids.length?[i+1]:[]);
  let registered=slots().join();
  function save(){
    try{localStorage.setItem(storageKey,JSON.stringify(lists))}
    catch{toast('Could not save playlists on this PC.',true)}
    if(registered!==slots().join()){
      registered=slots().join();
      window.dispatchEvent(new Event('playlistchange'));
    }
    render();
  }
  const name=i=>lists[i].name||'Playlist '+(i+1);
  function button(label,title,handler){
    const b=document.createElement('button');
    b.type='button';b.textContent=label;b.title=title;b.setAttribute('aria-label',title);
    b.onclick=handler;return b;
  }
  function render(){
    const list=lists[slot],fx=current();
    const active=playing>=0;
    const added=!!fx&&list.ids.includes(fx[1]);
    $('#list-heart').setAttribute('aria-pressed',String(!!fx&&lists.some(l=>l.ids.includes(fx[1]))));
    $('#list-heart').disabled=$('#quick-add').disabled=!fx;
    if(picker.matches(':popover-open')&&picker.dataset.sourceId!==String(fx?.[1]))picker.hidePopover();
    $('#list-bar').hidden=!active;
    if(active){
      const queue=lists[playing].ids;
      $('#list-now').title=name(playing)+' · '+byId.get(track)?.[0];
      $('#list-now').textContent=name(playing)+' · '+(queue.indexOf(track)+1)+' / '+queue.length;
    }
    const buttons=lists.map((l,i)=>{
      const b=button(i+1,name(i)+' · Shift + '+(i+1)+' · '+l.ids.length+' effects',()=>{slot=i;render()});
      b.dataset.slot=i+1;b.setAttribute('aria-pressed',String(i===slot));
      b.classList.toggle('filled',!!l.ids.length);
      b.classList.toggle('running',i===playing);
      return b;
    });
    $('#list-slots').replaceChildren(...buttons);
    const title=$('#list-name');
    if(document.activeElement!==title)title.value=list.name;
    title.placeholder='Playlist '+(slot+1);
    $('#list-key').textContent='Shift + '+(slot+1);
    $('#list-interval').value=list.seconds;
    $('#list-play').disabled=!list.ids.length;
    $('#list-play').textContent=playing===slot?'Stop':'Play';
    $('#list-clear').disabled=!list.ids.length&&!list.name;
    $('#list-add').disabled=!fx||added;
    $('#list-add').textContent=!fx?'Choose an effect':(added?'✓ Added · ':'＋ Add ')+fx[0];
    $('#list-empty').hidden=!!list.ids.length;
    $('#list-items').replaceChildren(...list.ids.map((id,i)=>{
      const [label,,,,kind]=byId.get(id);
      const row=document.createElement('li');
      const on=playing===slot&&id===track;
      row.classList.toggle('running',on);
      const order=document.createElement('span');
      order.textContent=on?'▶':String(i+1).padStart(2,'0');
      const play=button(label,'Play '+label,()=>playAt(slot,i));
      play.className='track-name';
      const type=document.createElement('small');
      type.textContent=kind==='native'?'Native':'Studio';
      const move=d=>{
        const ids=list.ids;
        [ids[i],ids[i+d]]=[ids[i+d],ids[i]];
        save();
      };
      const up=button('↑','Move '+label+' up',()=>move(-1));
      const down=button('↓','Move '+label+' down',()=>move(1));
      up.disabled=i===0;down.disabled=i===list.ids.length-1;
      const remove=button('×','Remove '+label,()=>{
        if(playing===slot&&track===id)stop();
        list.ids.splice(i,1);
        save();if(slot===playing)schedule();
      });
      row.append(order,play,type,up,down,remove);
      return row;
    }));
  }
  function stop(){
    if(playing<0)return;
    generation++;playing=-1;track=null;deadline=0;render();
  }
  function schedule(){
    const list=lists[playing];
    deadline=list?.seconds&&list.ids.length>1?performance.now()+list.seconds*1000:0;
  }
  async function playAt(index,pos,follow=true){
    const list=lists[index];
    if(!list?.ids.length){toast('Playlist '+(index+1)+' is empty. Add an effect first.');return}
    const error=available(list.ids.map(id=>byId.get(id)));
    if(error){toast(error,true);return}
    const run=++generation;
    // Changing tracks in the background must never retarget a name being edited.
    if(follow&&document.activeElement!==$('#list-name'))slot=index;
    playing=index;track=list.ids[pos];deadline=0;
    render();
    try{
      await select(track);
      if(run!==generation)return;
      schedule();render();
      if(follow&&!document.hidden)toast(name(index)+' · '+byId.get(track)[0]);
    }catch(e){if(run===generation){stop();toast(e.message,true)}}
  }
  function step(direction,follow=true){
    const ids=lists[playing].ids;
    return playAt(playing,(ids.indexOf(track)+direction+ids.length)%ids.length,follow);
  }
  function tick(){
    if(deadline&&performance.now()>=deadline){
      deadline=0;
      step(1,false);
    }
  }
  // Desktop heartbeat also arrives when the app is hidden in the tray.
  if(window.urxDesktop?.onBeat)window.urxDesktop.onBeat(tick);
  else setInterval(tick,500);
  $('#list-name').oninput=e=>{
    lists[slot].name=e.target.value.trim().slice(0,40);save();
  };
  const picker=$('#playlist-picker');
  function positionPicker(){
    if(!picker.matches(':popover-open'))return;
    const rect=$('#quick-add').getBoundingClientRect();
    picker.style.left=Math.max(8,Math.min(rect.left,innerWidth-picker.offsetWidth-10))+'px';
    picker.style.top=Math.max(8,Math.min(rect.bottom+7,innerHeight-picker.offsetHeight-10))+'px';
  }
  picker.addEventListener('beforetoggle',event=>{
    if(event.newState!=='open')return;
    const fx=current();
    if(!fx){event.preventDefault();return}
    picker.dataset.sourceId=fx[1];
    $('#quick-slots').replaceChildren(...lists.map((list,i)=>{
      const added=list.ids.includes(fx[1]);
      const b=button('',name(i)+(added?' · Already added':' · Add '+fx[0]),()=>{
        picker.hidePopover();
        if(fx===current())addTo(i);
      });
      b.disabled=added;
      const title=document.createElement('span');
      title.textContent=name(i);
      const key=document.createElement('kbd');
      key.textContent='Shift + '+(i+1);
      b.append(added?'✓':'+',title,key);
      return b;
    }));
    requestAnimationFrame(positionPicker);
  });
  window.addEventListener('resize',positionPicker);
  window.addEventListener('scroll',positionPicker,{passive:true});
  $('#list-add').onclick=()=>addTo(slot);
  function addTo(index){
    const fx=current(),list=lists[index];
    if(!fx||list.ids.includes(fx[1]))return;
    slot=index;
    list.ids.push(fx[1]);save();
    if(slot===playing)schedule();
    toast(fx[0]+' added to '+name(slot));
  };
  $('#list-interval').onchange=e=>{
    lists[slot].seconds=+e.target.value;
    if(playing===slot)schedule();
    save();
  };
  $('#list-play').onclick=()=>playing===slot?stop():playAt(slot,0);
  $('#list-stop').onclick=stop;
  $('#list-clear').onclick=()=>{
    if(!confirm('Clear '+name(slot)+' and free Shift + '+(slot+1)+'?'))return;
    if(playing===slot)stop();
    lists[slot]={name:'',ids:[],seconds:30};
    save();
  };
  $('#list-now').onclick=()=>{if(playing>=0)slot=playing;openLibrary()};
  $('#list-heart').onclick=openLibrary;
  return {render,slots,stop,step,active:()=>playing>=0,start:n=>playAt(n-1,0)};
}
