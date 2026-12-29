// Desktop pulses originate outside the browser's timer queues. Keep the
// preview and standalone HTML usable if no desktop controller is present.
function desktopFrames(ms, tick) {
  const desktop=window.urxDesktop;
  if(desktop?.startFrames)return desktop.startFrames(ms,tick);
  const portable=location.protocol==='file:' && /^#urx=(\d{1,5})-([a-f0-9]{32})$/.exec(location.hash);
  if(!portable)return null;
  const channel=new EventSource('http://127.0.0.1:'+portable[1]+'/'+portable[2]+'/frames/'+ms);
  channel.onmessage=e=>{if(e.data==='frame')tick()};
  return ()=>channel.close();
}

function cadence(callback,ms,live=true) {
  let closed=false,worker,backup,stopDesktop;
  let lastDesktop=-Infinity,lastFrame=-Infinity;
  function pulse(desktop=false){
    if(closed)return;
    const now=performance.now();
    if(desktop)lastDesktop=now;
    // A sleeping page may receive a batch on resume. Render only the current
    // instant, and never run a second stream alongside the desktop clock.
    if(!desktop && now-lastDesktop<2.5*ms)return;
    if(now-lastFrame<.65*ms)return;
    lastFrame=now;
    callback();
  }
  if(live){
    try{stopDesktop=desktopFrames(ms,()=>pulse(true))}
    catch(error){console.warn('Using browser lighting timer',error)}
  }

  function fallback(){
    worker?.terminate();
    if(!closed&&!backup)backup=setInterval(()=>pulse(),ms);
  }
  const source=`let waiting=false;
    onmessage=e=>{
      if(e.data==='done'){waiting=false;return}
      setInterval(()=>{if(!waiting){waiting=true;postMessage(1)}},e.data);
    };`;
  const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
  try{
    worker=new Worker(url);
    worker.onmessage=()=>{if(!closed){worker.postMessage('done');pulse()}};
    worker.onerror=fallback;
    worker.postMessage(ms);
  }catch{fallback()}finally{URL.revokeObjectURL(url)}
  return ()=>{
    if(closed)return;
    closed=true;
    stopDesktop?.();
    worker?.terminate();
    clearInterval(backup);
  };
}

// A time-based low-pass filter limits frame-to-frame brightness jumps. Each
// stream primes from its first frame so a previous effect never bleeds through.
function createBrightnessFilter(count){
  const previous=new Float32Array(count);
  let last=-Infinity,stream;
  return (now,epoch,enabled)=>{
    const elapsed=now-last;
    const keep=enabled&&stream===epoch&&elapsed>0&&elapsed<150?Math.exp(-elapsed/34):0;
    stream=enabled?epoch:null;
    last=now;
    return (i,value,black=false)=>{
      // A black colour has no hue. Carrying brightness through it would flash white.
      const filtered=black?0:value+(previous[i]-value)*keep;
      previous[i]=filtered;
      return filtered;
    };
  };
}
