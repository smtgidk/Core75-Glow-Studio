// Run with node tests/wireless.cjs. No physical HID access.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const source=fs.readFileSync('wireless.js','utf8');
// Accelerate the timer deadlines for deterministic simulated receiver tests.
const {create}=Function('setTimeout',source+';return CoreReceiver')((fn,ms)=>setTimeout(fn,ms>=500?25:1));
function fixture(respond,numbered=false){
  const collection={usagePage:0xff60,usage:0x61};
  if(numbered){
    const report=reportId=>({reportId,items:[{reportSize:8,reportCount:32}]});
    collection.inputReports=[report(2)];collection.outputReports=[report(5)];
  }
  const writes=[];
  const device=Object.assign(new EventTarget(),{opened:true,productName:'URX Code 75 Wireless',
    productId:0x3002,vendorId:0x36b0,collections:[collection]});
  device.sendReport=async(id,packet)=>{
    assert.equal(id,numbered?5:0);
    assert.equal(packet.length,32);
    writes.push([...packet.slice(0,4)]);
    respond(packet,(bytes,reportId=numbered?2:0,length=32)=>{
      const buffer=new Uint8Array(40);
      buffer.set(bytes,4);
      device.dispatchEvent(Object.assign(new Event('inputreport'),{device,reportId,data:new DataView(buffer.buffer,4,length)}));
    },writes.length);
  };
  return {device,writes,radio:create(device)};
}
async function test(){
  const wireless=fixture((p,reply)=>{
    if(p[0]===1)reply([1,0,13]);
    if(p[0]===8)reply([8,3,p[2],[0,150,5,132][p[2]]]);
  },true);
  const status=await wireless.radio.probe();
  assert.deepEqual(status,{mode:'verified',version:13,values:{1:150,2:5,3:132}});
  assert.deepEqual(wireless.writes.map(p=>p[0]),[1,8,8,8]);
  assert.ok(wireless.writes.slice(1).every(p=>p[1]===3));
  await wireless.radio.write(new Uint8Array(32));
  wireless.radio.close();
  await assert.rejects(()=>wireless.radio.write(new Uint8Array(32)),/removed/);
  const delayed=fixture((p,reply,n)=>{
    if(n===2)setTimeout(()=>reply([1,0,13]),5);
  });
  assert.equal((await delayed.radio.probe()).version,13);
  const partial=fixture((p,reply)=>{
    if(p[0]===8&&p[2]===2)reply([8,3,2,16]);
  });
  assert.deepEqual(await partial.radio.probe(),{mode:'verified',version:null,values:{2:16}});
  const silent=fixture(()=>{});
  assert.equal((await silent.radio.probe()).mode,'silent');
  assert.deepEqual(silent.writes.map(p=>p[0]),[1,1,8,8,8]);
  await assert.rejects(async()=>silent.radio.write(new Uint8Array(32)),/not replied/);
  for(const invalid of [-1,46,53,255,1000])await assert.rejects(()=>silent.radio.tryNative(invalid,120,112));
  await silent.radio.tryNative(5,120,112);
  assert.deepEqual(silent.writes.slice(5),[[7,3,2,5],[7,3,1,120],[7,3,3,112]]);
  const echo=fixture((p,reply)=>{reply(p);reply([1,0,13],9)});
  assert.equal((await echo.radio.probe()).mode,'silent');
  for(const bad of [[255],[1,0,8]]){
    const rejected=fixture((p,reply)=>reply(bad));
    await assert.rejects(()=>rejected.radio.probe(),/VIA/);
    await assert.rejects(()=>rejected.radio.tryNative(3,55,55));
    assert.equal(rejected.writes.length,1);
  }
  await assert.rejects(()=>fixture((p,r)=>r([1,0,13],0,12)).radio.probe(),/size/);
  await assert.rejects(()=>fixture(()=>{throw Error('output unavailable')}).radio.probe(),/unavailable/);
  const removed=fixture(()=>{});
  const attempt=removed.radio.probe();
  setTimeout(()=>removed.radio.close(),6);
  await assert.rejects(()=>attempt,/removed/);
  assert.throws(()=>create({...silent.device,productId:0x3130}),/receiver/);
  assert.throws(()=>create({...silent.device,collections:[]}),/receiver/);
  console.log('Wireless checks passed including delayed, partial, silent, rejected and disconnected receivers.');
}
test().catch(e=>{console.error(e);process.exitCode=1});
