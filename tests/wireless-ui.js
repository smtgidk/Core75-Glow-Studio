// Run after app.js in an isolated test page. No real keyboard is opened.
(async()=>{
  const $=s=>document.querySelector(s);
  const device=Object.assign(new EventTarget(),{
    productName:'URX Code 75 Wireless',vendorId:0x36b0,productId:0x3002,
    collections:[{usagePage:0xff60,usage:0x61}],opened:false,
    async open(){this.opened=true},async close(){this.opened=false}
  });
  let awake=false;
  const sent=[];
  device.sendReport=async(id,data)=>{
    sent.push(data[0]);
    if(awake&&data[0]===8&&data[1]===3){
      const r=data.slice();r[3]=[0,166,5,78][data[2]];
      device.dispatchEvent(Object.assign(new Event('inputreport'),{device,reportId:0,data:new DataView(r.buffer)}));
    }
  };
  Object.defineProperty(navigator,'hid',{value:{getDevices:async()=>[device]}});
  await $('#connect-wireless').onclick();
  if($('#rail-status').textContent!=='Receiver only'||$('#retry-receiver').hidden||!device.opened)throw Error('silent state');
  await $('[data-effect="5"]').onclick();
  if(sent.includes(7)||sent.includes(9))throw Error('unsolicited radio write');
  await $('#apply-look').onclick();
  if(sent.filter(n=>n===7).length!==3||sent.includes(9))throw Error('test packet sequence');
  awake=true;
  await $('#retry-receiver').onclick();
  if(!$('#retry-receiver').hidden||$('#brightness').value!=='166'||$('#speed').value!=='78'||!$('#rail-status').textContent.includes('2.4 GHz'))throw Error('retry');
  await $('#disconnect').onclick();
  if(device.opened||!$('#receiver-panel').hidden)throw Error('disconnect cleanup');
  document.title='PASS silent, manual test, retry, disconnect';
})().catch(e=>document.title='FAIL '+e.message);
