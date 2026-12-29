// Inserted by focus-parity.ps1 into an isolated copy of the application closure.
(async()=>{
try{
  const RealDate=Date;
  window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[2026,0,1,9,12,28]))}};
  let now=1000,hidden=false,checked=0,reactiveCount=0,nativeCount=0;
  const errors=[];
  Object.defineProperty(performance,'now',{value:()=>now});
  Object.defineProperty(document,'hidden',{get:()=>hidden});
  state.connected=true;state.transport='usb';state.streamTimer=()=>{};
  typing.checked=true;boardVisible=false;$('.stage').hidden=true;
  const special={Esc:'Escape',Del:'Delete','⌫':'Backspace',Caps:'CapsLock','Pg↑':'PageUp','Pg↓':'PageDown',Ctrl:'Control',Win:'Meta','←':'ArrowLeft','→':'ArrowRight','↑':'ArrowUp','↓':'ArrowDown',Space:' ','◉':'AudioVolumeMute'};
  const probes=keys.flatMap((name,led)=>{
    if(name==='Fn')return [];
    const key=special[name]||name;
    const code=Object.keys(codeLabels).find(code=>codeLabels[code]===name)||(/^[A-Z]$/.test(name)?'Key'+name:/^[0-9]$/.test(name)?'Digit'+name:key);
    return [[code,key,led,keys.indexOf(name)===led?0:2]];
  });
  function test(fx,background,probe){
    hidden=background;
    state.selectedEffect=fx[1];
    clearReaction();
    mix=settings();clockOffset=0;state.speed=112;
    const [code,key,led,location]=probe;
    const send=down=>{
      if(background)window.testPosition(led,down);
      else document.body.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{key,code,location,bubbles:true}));
    };
    const frames=[];
    now=1000;
    if(fx[3]==='Reactive'){
      send(true);
      if(!state.pressed.has(led))throw Error('missing origin '+code);
    }
    for(now of (fx[3]!=='Reactive'||[0,45,49,53,75,80].includes(led)?[1033,1180,1240,1430,1860,17000]:[1033,1240])){
      if(now===1240&&fx[3]==='Reactive')send(false);
      const frame=keys.map((_,i)=>{
        const [hex,value]=effectCell(i,now,fx[5]);
        if(!Number.isFinite(value)||!/^#[0-9a-f]{6}$/i.test(hex))throw Error('invalid LED '+i);
        return value>0?hex+Math.round(value*255):'off';
      });
      if(fx[3]==='Reactive'&&now===1033&&frame[led]==='off')throw Error('dark origin '+code);
      if(fx[3]==='Reactive'&&now===17000&&frame.some(x=>x!=='off'))throw Error('stuck '+code);
      frames.push(frame.join());
    }
    if(state.pressed.size)throw Error('stuck press');
    return frames.join('|');
  }
  for(const fx of effects){
    if(fx[4]==='native'){nativeCount++;continue}
    if(fx[3]==='Reactive')reactiveCount++;
    try{
      for(const probe of fx[3]==='Reactive'?probes:probes.slice(0,1)){
        if(test(fx,false,probe)!==test(fx,true,probe))throw Error('different output '+probe[0]);
      }
      checked++;
    }catch(e){errors.push(fx[1]+' '+fx[0]+' '+e.message)}
  }
  const writes=[];
  const device=Object.assign(new EventTarget(),{opened:true,sendReport:async(id,bytes)=>{
    writes.push(bytes.join());
    device.dispatchEvent(Object.assign(new Event('inputreport'),{device,reportId:id,data:new DataView(bytes.buffer)}));
  }});
  state.device=device;
  for(const fx of nativeEffects){
    const modes=[];
    for(const bg of [false,true]){
      hidden=bg;
      writes.length=0;
      await selectEffect(fx[1]);
      modes.push(writes.join('|'));
    }
    if(!modes[0].startsWith('7,3,2,'+firmwareId(fx[1])+',')||modes[0]!==modes[1])errors.push('Firmware command '+fx[0]);
  }
  document.title=JSON.stringify({positions:probes.length,checked,reactiveCount,nativeCount,errors});
}catch(e){document.title='FAIL '+e.stack}

})();
