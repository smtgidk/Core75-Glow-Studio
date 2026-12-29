const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const KeyClock=Function(readFileSync(require.resolve('../clock.js'),'utf8')+';return KeyClock')();

const time=(h,m=0,s=0)=>new Date(2026,0,2,h,m,s);
const frame=(date,config={},pulse=0)=>KeyClock.frame(date,config,pulse);
const patterns=new Set();
for(let hour=0;hour<24;hour++)for(let minute=0;minute<60;minute++){
  const pixels=frame(time(hour,minute),{clock24:true});
  assert.equal(pixels.length,82);
  for(const pixel of pixels){
    if(pixel)assert.ok(pixel.every(value=>Number.isFinite(value)&&value>=0&&value<=1));
  }
  for(const i of [20,50])assert.deepEqual(pixels[i],[.5,1]);
  assert.ok(pixels.slice(72).every(p=>p===null));
  const pattern=pixels.map(p=>p?'1':'0').join('');
  assert.ok(!patterns.has(pattern),'duplicate clock at '+hour+':'+minute);
  patterns.add(pattern);
}
assert.equal(patterns.size,1440);
assert.deepEqual(frame(time(0)),frame(time(12)));
assert.deepEqual(frame(time(13,59)),frame(time(1,59)));
assert.notDeepEqual(frame(time(0),{clock24:true}),frame(time(12),{clock24:true}));
const full=frame(time(12,34),{clockPulse:true});
const dim=frame(time(12,34),{clockPulse:true},500);
for(let i=0;i<82;i++){
  if(i===20||i===50)assert.ok(full[i][1]>dim[i][1]);
  else assert.deepEqual(full[i],dim[i]);
}
assert.deepEqual(frame(time(12,34),{},500),full);
for(const [seconds,count] of [[0,0],[30,5],[59,9]]){
  const bar=frame(time(12,34,seconds),{clockSeconds:true});
  assert.deepEqual(bar.slice(0,72),full.slice(0,72));
  assert.equal(bar.slice(72,81).filter(Boolean).length,count);
  assert.equal(bar[81],null);
}
console.log('PASS 1,440 distinct clock patterns, 12-hour conversion, separator and seconds');

for(const clockPosition of [-1,0,1]){
  const pairs=new Set();
  for(let h=0;h<24;h++)for(let m=0;m<60;m++){
    const opts={clock24:true,clockLarge:true,clockHold:3,clockPosition};
    const hours=frame(time(h,m),opts),minutes=frame(time(h,m,3),opts);
    assert.ok(hours[29]&&!hours[43]&&minutes[43]&&!minutes[29]);
    for(const p of [hours,minutes]){
      assert.equal(p.length,82);
      assert.ok(p.slice(72).every(v=>v===null));
      assert.ok(p.every(v=>!v||v[1]===1));
    }
    pairs.add([hours,minutes].map(p=>p.map(NumberOfPixel).join('')).join('/'));
  }
  assert.equal(pairs.size,1440);
}
function NumberOfPixel(pixel){return pixel?1:0}
assert.deepEqual(frame(time(23,45),{clock24:true,clockOffsetMinutes:30}),frame(time(0,15),{clock24:true}));
assert.equal(frame(time(1),{clockMarker:false})[20],null);
assert.equal(frame(time(1,1,30),{clockSeconds:true,clockBar:100})[72][1],1);
assert.equal(frame(time(1,1,30),{clockSeconds:true,clockBar:0})[72][1],0);
console.log('PASS wide clock, all positions, offset rollover, marker and brightness');
