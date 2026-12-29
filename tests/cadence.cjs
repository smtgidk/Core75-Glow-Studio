const assert=require('node:assert/strict');
const vm=require('node:vm');
const {readFileSync}=require('node:fs');
const source=readFileSync(require.resolve('../cadence.js'),'utf8');

for(const period of [16,33,50,125,320]){
  let worker,desktop,stopCount=0,now=0,frames=0;
  const context={
    window:{urxDesktop:{startFrames(ms,tick){
      assert.equal(ms,period);
      desktop=tick;
      return ()=>stopCount++;
    }}},
    URL,Blob,clearInterval,setInterval,performance:{now:()=>now},
    Worker:class {
      constructor(){worker=this}
      postMessage(){}
      terminate(){this.done=true}
    }
  };
  vm.runInNewContext(source,context);
  const stop=context.cadence(()=>frames++,period);
  desktop();
  for(let i=1;i<=120;i++){
    now+=period;
    desktop();
    worker.onmessage();
  }
  assert.equal(frames,121,'desktop and worker must not double-send');
  now+=period*100;
  for(let i=0;i<100;i++)desktop();
  assert.equal(frames,122,'coalesce delayed pulses');
  now+=3*period;
  worker.onmessage();
  assert.equal(frames,123,'fallback after losing the controller');
  now+=period;
  desktop();
  assert.equal(frames,124,'desktop resumes');
  stop();
  stop();
  assert.ok(worker.done);
  assert.equal(stopCount,1);
  now+=4*period;
  worker.onmessage();
  desktop();
  assert.equal(frames,124,'late callbacks cannot revive a stopped stream');
  desktop=null;
  const stopPreview=context.cadence(()=>frames++,period,false);
  assert.equal(desktop,null,'no desktop clock for disconnected preview');
  worker.onmessage();
  assert.equal(frames,125);
  stopPreview();
}
console.log('PASS desktop lighting clock, worker fallback, coalescing and shutdown');

const filter=vm.runInNewContext(source+';createBrightnessFilter(82)');
assert.equal(filter(0,1,true)(0,0),0);
const peak=filter(33,1,true)(0,1);
assert.ok(peak>.55&&peak<.7,'dampen a one-frame flash');
assert.ok(filter(66,1,true)(0,0)<peak,'smooth falling edge');
assert.equal(filter(99,2,true)(0,0),0,'effect change clears history');
assert.equal(filter(132,2,false)(0,1),1,'immediate reactive attack');
assert.equal(filter(165,2,false)(0,0),0,'no reactive afterglow');
assert.equal(filter(198,2,true)(0,1),1);
assert.equal(filter(600,2,true)(0,0),0,'late ticks discard stale frames');

filter(635,2,true)(0,1);
assert.equal(filter(668,2,true)(0,0,true),0,'black swatch stays dark');
const app=readFileSync(require.resolve('../app.js'),'utf8');
const rate=app.slice(app.indexOf('  function rate(){'),app.indexOf('  function remember(){'));
const speedFor=(speed,group='Prism',style='prism-7')=>vm.runInNewContext(rate+';rate()',{
  state:{speed},activeEffect:()=>[0,0,0,group,0,style]
});
assert.equal(speedFor(0),0);
assert.ok(speedFor(112)>1.466*1.5);
assert.ok(Math.abs(speedFor(255)/(255*1.466/112)-1.8)<1e-6);
assert.equal(speedFor(112,'Reactive','key-0'),1.466);
assert.equal(speedFor(112,'Ambient','clock'),1.466);
console.log('PASS one-frame spikes, reset, zero glow and speed range');
