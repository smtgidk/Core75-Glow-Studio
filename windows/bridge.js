// Private WebView2 channel. No local web server, browser extensions or network.
(()=>{
  if(window!==window.top)return;
  const post=message=>window.chrome.webview.postMessage(message);
  const pending=new Map();
  let number=0,device,hotkey,frame,beat,pulse;
  function request(action,data=''){
    return new Promise((resolve,reject)=>{
      const id=String(++number);
      pending.set(id,{resolve,reject});
      post(id+':'+action+':'+data);
    });
  }
  function via(productId){
    const endpoint=Object.assign(new EventTarget(),{
      vendorId:0x36b0,productId,productName:productId===0x3130?'URX Core75':'URX Core75 Wireless',
      collections:[{usagePage:0xff60,usage:0x61}],opened:false,
      async open(){
        await request('open',productId);
        device=endpoint;endpoint.opened=true;
      },
      async close(){
        endpoint.opened=false;
        if(device===endpoint){device=null;await request('close')}
      },
      async sendFrame(bytes,motion=false){
        if(!endpoint.opened||productId!==0x3130||bytes.length!==352)throw Error('Invalid lighting frame.');
        try{await request(motion?'motion':'frame',btoa(String.fromCharCode(...bytes)))}
        catch(error){if(error.name==='AbortError')throw error;throw new DOMException(error.message,'NetworkError')}
      },
      async sendReport(id,bytes){
        if(!endpoint.opened||id!==0||bytes.length!==32)throw Error('Invalid Core75 report.');
        try{await request('write',btoa(String.fromCharCode(...bytes)))}
        catch(error){if(error.name==='AbortError')throw error;throw new DOMException(error.message,'NetworkError')}
      }
    });
    return endpoint;
  }
  window.chrome.webview.addEventListener('message',({data})=>{
    if(data==='frame')return frame?.();
    if(data==='foreground'||data==='background')pulse?.(-1);
    if(data.startsWith('led-down:'))return pulse?.(Number(data.slice(9)),true);
    if(data.startsWith('led-up:'))return pulse?.(Number(data.slice(7)),false);
    if(data==='activity-unavailable')return pulse?.(false);
    if(data==='beat')return beat?.();
    if(data==='unplug'){
      if(device)device.opened=false;
      device=null;
      window.dispatchEvent(new Event('urx-disconnect'));
      return;
    }
    if(data.startsWith('reply:')){
      const split=data.indexOf(':',6),id=data.slice(6,split);
      const call=pending.get(id),error=data.slice(split+1);
      pending.delete(id);
      if(call){
        if(error==='USB_CANCELLED')call.reject(new DOMException('USB transfer interrupted.','AbortError'));
        else if(error)call.reject(Error(error));
        else call.resolve();
      }
      return;
    }
    if(data.startsWith('input:')){
      const bytes=Uint8Array.from(atob(data.slice(6)),c=>c.charCodeAt(0));
      device?.dispatchEvent(Object.assign(new Event('inputreport'),{
        device,reportId:0,data:new DataView(bytes.buffer)
      }));
      return;
    }
    hotkey?.(data);
  });
  window.urxDesktop={
    via,isDesktop:true,
    onHotkey(fn){hotkey=fn},
    onActivity(fn){pulse=fn},
    reactive(enabled){post('reactive:'+(enabled?'1':'0'))},
    onBeat(fn){beat=fn},
    setHotkeyMode(mode,slots=[]){post('keys:'+mode+':'+slots.join(''))},
    startFrames(ms,fn){
      frame=fn;post('rate:'+ms);
      return ()=>{if(frame===fn){frame=null;post('rate:0')}};
    }
  };
})();
