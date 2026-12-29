// VIA on the Core75 receiver is a separate, low-rate transport. Never infer
// a responding keyboard from a successful host-to-dongle write alone.
const CoreReceiver=(()=>{
  function reportId(list){
    if(!list?.length)return 0;
    const compatible=list.filter(report=>{
      const bits=report.items?.reduce((sum,i)=>sum+i.reportSize*i.reportCount,0);
      return !bits||bits===256;
    });
    if(compatible.length!==1)throw Error('The receiver has no unique 32-byte VIA report. Reconnect it and retry.');
    return compatible[0].reportId;
  }
  function create(device){
    const collection=device.collections?.find(c=>c.usagePage===0xff60&&c.usage===0x61);
    if(device.vendorId!==0x36b0||device.productId!==0x3002||!collection)
      throw Error('Select the Core75 2.4 GHz VIA receiver.');
    const input=reportId(collection.inputReports),output=reportId(collection.outputReports);
    const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    let closed=false,mode='checking',pending,queue=Promise.resolve();
    function check(){
      if(closed||!device.opened)throw Error('The receiver was removed. Reconnect it to retry.');
    }
    async function send(bytes){
      check();
      if(bytes.length!==32)throw Error('Invalid receiver packet size.');
      await device.sendReport(output,bytes);
      check();
    }
    function close(){
      closed=true;
      pending?.();
    }
    async function probe(){
      check();
      const values={},outstanding=new Set();
      let version=null,problem,unexpected=false;
      function receive(e){
        if(e.device!==device||e.reportId!==input)return;
        if(e.data.byteLength!==32){unexpected=true;return}
        const data=new Uint8Array(e.data.buffer,e.data.byteOffset,32);
        if(data[0]===0xff){
          problem=Error('Receiver rejected VIA. Check the Core75 VIA firmware and try USB.');
        }else if(data[0]===1){
          const v=(data[1]<<8)|data[2];
          if(!v)return; // An unchanged copy of the zero-filled query is not a version.
          if(v<9)problem=Error('This keyboard needs VIA protocol 9 or newer.');
          else version=v;
        }else if(data[0]===8&&data[1]===3&&outstanding.has(data[2])){
          values[data[2]]=data[3];
        }else return;
        pending?.();
      }
      async function ask(cmd,key,ms){
        check();
        if(problem)throw problem;
        const data=new Uint8Array(32);
        data[0]=cmd;
        if(key){data[1]=3;data[2]=key;outstanding.add(key)}
        let timer;
        const done=new Promise(resolve=>{
          timer=setTimeout(resolve,ms);
          pending=()=>{
            if(closed||problem||(key?key in values:version!==null))resolve();
          };
        });
        try{
          await send(data);
          await done;
          check();
          if(problem)throw problem;
        }finally{clearTimeout(timer);pending=null}
      }
      device.addEventListener('inputreport',receive);
      try{
        await pause(300);
        await ask(1,0,800);
        if(version===null)await ask(1,0,1050);
        // Standard RGB matrix fields only. Some radios drop the version reply
        // or cannot return the wired custom 82-key colour / brightness blocks.
        for(const key of [2,1,3]){
          await pause(35);
          await ask(8,key,550);
        }
        // Zero is valid for each field, but three unchanged echoes alone
        // cannot identify a keyboard. Keep those in the unconfirmed state.
        if(version!==null||Object.values(values).some(v=>v!==0)){
          mode='verified';
        }else if(unexpected){
          throw Error('The dongle returned an unexpected VIA report size. Use USB or reconnect the receiver.');
        }else mode='silent';
        return {mode,version,values:mode==='verified'?values:{}};
      }finally{device.removeEventListener('inputreport',receive)}
    }
    function write(data,spacing=28){
      if(mode!=='verified')throw Error('The keyboard has not replied. Retry the receiver check.');
      const task=queue.then(async()=>{await send(data);await pause(spacing)});
      queue=task.catch(()=>{});
      return task;
    }
    // A silent receiver can be tested explicitly. No direct mode, EEPROM
    // save, animation stream or unprompted slider writes on this path.
    async function tryNative(effect,brightness,speed){
      if(mode!=='silent'||!Number.isInteger(effect)||effect<0||effect>52||effect===46)
        throw Error('Choose a native keyboard effect first.');
      const settings=[[2,effect],[1,brightness],[3,speed]];
      if(settings.some(([,v])=>!Number.isInteger(v)||v<0||v>255))throw Error('Invalid lighting setting.');
      for(const [field,value] of settings){
        const data=new Uint8Array(32);
        data.set([7,3,field,value]);
        await send(data);
        await pause(45);
      }
    }
    return {probe,write,tryNative,close,get mode(){return mode}};
  }
  return {create};
})();
