// node tests/colour-response.cjs
const fs=require('node:fs');
const assert=require('node:assert/strict');
const read=name=>fs.readFileSync(name,'utf8');
const engine=Function(read('response.js')+';return KeyLight')();
const palette=Function(read('colour.js')+';return PaletteCurve')();
const app=read('app.js');
const coords=JSON.parse(app.match(/const ledCoords=(\[.*?\]);/)[1]);
const colours=['#ff0000','#00ff00','#0000ff','#ff69b4','#ffffff'];
for(const k of [0,1,50,68,99,100]){
  const curve=palette.compile(colours,k);
  for(let i=0;i<colours.length;i++)assert.equal(curve(i/4),colours[i]);
  for(let j=0;j<=1000;j++){
    const value=curve(j/1000);
    assert.match(value,/^#[a-f0-9]{6}$/i);
    if(k===100)assert.ok(colours.includes(value));
  }
}
const redBlue=['#ff0000','#0000ff'];
assert.equal(palette.compile(redBlue,0)(.5),'#800080');
assert.equal(palette.compile(redBlue,68)(.5),'#ff00ff');
assert.equal(palette.compile(redBlue,68)(.25),'#ff0000');
assert.equal(palette.compile(redBlue,68)(.75),'#0000ff');
assert.equal(palette.compile(['#000000','#0000ff'],68)(.5),'#000080');
assert.equal(palette.compile(['#ffffff','#ffffff'],68)(.5),'#ffffff');
assert.equal(palette.lift(0),0);
assert.equal(palette.lift(1),1);
for(let v=1;v<255;v++){
  const x=(v/255)**.47;
  assert.ok(palette.lift(v/255)>x+.48*x*(1-x),'brighter midtones without clipping');
}
for(let i=1;i<255;i++){
  const x=i/255;
  assert.ok(palette.lift(x)>Math.pow(x,.56));
  assert.ok(palette.lift(x)<palette.lift(x+1/255));
}
assert.equal(palette.compile(['#101010','#808080'])(.5),'#484848');
assert.equal(palette.compile(['#ff0000','#00ffff'])(.5),'#80ff00');
const signatures=new Set();
assert.equal(engine.catalog.length,24);
function frame(id,time,speed=1.4,spread=100){
  const events=engine.frame(time,coords,speed,1550);
  return coords.map(([x,y],i)=>{
    const [q,z]=engine.sample(id,i,x/224,(y-10)/50,events,spread);
    assert.ok(q>=0&&q<=1&&z>=0&&z<=1,engine.catalog[id]?.[0]||engine.legacy[id-24]);
    return Math.round(z*255);
  });
}
for(const [id,[name]] of [...engine.catalog,...engine.legacy.map(n=>[n])].entries()){
  engine.clear();
  const rest=frame(id,0);
  assert.ok(rest.every(level=>level===0),name+' preglow');
  engine.tap(48,100);
  assert.equal(frame(id,100)[48],255,name);
  const single=frame(id,320);
  assert.notDeepEqual(single,rest,name);
  engine.tap(60,350);
  const times=[375,480,650,782,910];
  const samples=(speed,spread)=>times.map(t=>frame(id,t,speed,spread).join()).join('|');
  const signature=samples(1.4,100);
  assert.notEqual(signature,samples(.4,100),name+' speed');
  assert.notEqual(signature,samples(1.4,170),name+' spread');
  assert.ok(!signatures.has(signature),name);
  signatures.add(signature);
  engine.release(null,1000);
  assert.deepEqual(frame(id,2600),rest,name+' release');
  engine.tap(21,2700,true);
  assert.equal(frame(id,2700)[21],255);
  assert.deepEqual(frame(id,4500),rest,name+' preview release');
}
console.log('Palette endpoints, sharpness and '+signatures.size+' distinct key responses passed on '+coords.length+' LEDs.');
