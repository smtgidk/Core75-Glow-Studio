// Run in an isolated browser test page after app.js. No physical HID access.
(async()=>{
  const keyboard=Object.assign(new EventTarget(),{
    productName:'URX Core75',vendorId:0x36b0,productId:0x3130,opened:true,
    collections:[{usagePage:0xff60,usage:0x61}]
  });
  const reads=[],reports=[];
  function receive(bytes){
    const event=new Event('inputreport');
    keyboard.dispatchEvent(Object.assign(event,{device:keyboard,reportId:0,data:new DataView(bytes.buffer)}));
  }
  keyboard.sendReport=async(report,request)=>{
    reports.push(request.slice());
    const reply=request.slice();
    reads.push([...request.slice(0,5)].join(','));
    if(request[0]===1) reply[2]=13;
    else if(request[1]===3)reply[3]=[0,175,1,115][request[2]];
    else if(request[2]===3)reply.set([8,0,3,1,1,0,0,0]);
    else{
      const stale=request.slice();stale[3]++;receive(stale);
      reply.fill(156,5);
    }
    receive(reply);
  };
  Object.defineProperty(navigator,'hid',{value:{getDevices:async()=>[keyboard]}});
  await document.querySelector('#connect-usb').onclick();
  const message=document.querySelector('.toast')?.textContent;
  if(!reads.includes('8,0,3,0,1')||!reads.includes('8,0,1,78,4')||
     !reads.includes('8,0,2,81,1')||reads.length!==16||
     message!=='Core75 connected over USB.'||document.querySelector('#brightness').value!=='175')
    throw Error(message+' / reports '+reads.length);
  const $=s=>document.querySelector(s);
  function input(id,value){
    $(id).value=value;$(id).dispatchEvent(new Event('input'));
  }
  $('[data-page="keys"]').click();
  input('#key-color','#000000');
  if(+$('#key-brightness').value!==0)throw Error('Black must be off');
  input('#key-color','#ff0000');
  if(+$('#key-brightness').value!==255||$('.key-swatch').style.background!=='rgb(255, 0, 0)')throw Error('Key colour preview');
  $('#all-keys').click();
  await $('#save-keys').onclick();
  const levels=reports.filter(p=>p[0]===7&&p[1]===0&&p[2]===2).flatMap(p=>[...p.slice(5,5+p[4])]);
  if(levels.length!==82||levels.some(x=>x!==255))throw Error('Per-key brightness packets '+levels.length);
  if(!reads.includes('7,3,1,175,0'))throw Error('Lost master brightness');
  document.title='PASS USB readback, editor, black and 82 full-level keys';
})().catch(error=>document.title='FAIL '+error.message);
