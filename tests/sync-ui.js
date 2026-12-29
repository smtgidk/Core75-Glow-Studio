// Isolated WebView2 / browser fixture. No microphone, display or real HID.
(async()=>{
  const $=s=>document.querySelector(s);
  const assert=(ok,name)=>{if(!ok)throw Error(name)};
  const dev=Object.assign(new EventTarget(),{
    productName:'URX Core75',vendorId:0x36b0,productId:0x3130,opened:true,
    collections:[{usagePage:0xff60,usage:0x61}],
    async open(){this.opened=true},async close(){this.opened=false}
  });
  let blocks=0;
  dev.sendReport=async(_,p)=>{
    if(p[0]===7&&p[1]===0){blocks++;return}
    const bytes=p.slice();
    if(p[0]===1)bytes[2]=13;
    if(p[0]===8&&p[1]===3)bytes[3]=[0,255,1,112][p[2]];
    dev.dispatchEvent(Object.assign(new Event('inputreport'),{
      device:dev,reportId:0,data:new DataView(bytes.buffer)
    }));
  };
  Object.defineProperty(navigator,'hid',{value:{getDevices:async()=>[dev]}});
  await $('#connect-usb').onclick();
  assert(!$('#disconnect').hidden,'USB');
  const ctx=new AudioContext();
  const audio=ctx.createMediaStreamDestination().stream;
  const canvas=document.createElement('canvas');
  canvas.width=90;canvas.height=28;
  const display=canvas.captureStream(10);
  Object.defineProperty(navigator,'mediaDevices',{value:{
    getUserMedia:async()=>audio,getDisplayMedia:async()=>display
  }});
  await $('#music-sync').onclick();
  assert($('#music-sync').textContent==='Stop mic sync','mic start');
  await $('#music-sync').onclick();
  assert(audio.getTracks()[0].readyState==='ended','mic release');
  await ctx.close();
  const paint=setInterval(()=>{
    const g=canvas.getContext('2d');
    g.fillStyle='#00ff66';g.fillRect(0,0,90,28);
  },50);
  blocks=0;
  await $('#screen-start').onclick();
  await new Promise(resolve=>setTimeout(resolve,500));
  clearInterval(paint);
  assert(!$('#screen-stop').hidden&&blocks>=11,'screen frames '+$('#screen-status').textContent);
  await $('#screen-stop').onclick();
  assert(display.getTracks()[0].readyState==='ended','display release');
  assert($('.effect-card.selected').dataset.effect==='1','restore native mode');
  await $('#disconnect').onclick();
  assert(!dev.opened,'disconnect');
  document.title='PASS synthetic audio, video, release, restoration and disconnect';
})().catch(error=>document.title='FAIL '+error.message);
