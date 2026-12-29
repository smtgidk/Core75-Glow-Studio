// Run with node tests/renderer.cjs from the project root.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const engine=fs.readFileSync('patterns.js','utf8');
const CorePatterns=Function(engine+';return CorePatterns')();
const ledCoords=JSON.parse(fs.readFileSync('app.js','utf8').match(/const ledCoords=(\[.*?\]);/)[1]);
assert.equal(ledCoords.length,82);
const {render,tap,catalog,expansionStart}=CorePatterns;
assert.equal(expansionStart,216);
assert.equal(catalog.length,516);
assert.equal(new Set(catalog.slice(expansionStart).map(row=>row[0])).size,300);
const held=new Map(), signatures=new Set();
for(const [id,[name,kind]] of catalog.entries()){
  if(kind!=='Reactive')continue;
  CorePatterns.clearTaps();
  const atRest=time=>ledCoords.every((_,i)=>render(id,i,time,ledCoords,1.46,held,v=>v,null)[1]===0);
  assert.ok(atRest(0), name+' preglow');
  tap(45,100);
  assert.ok(atRest(15000), name+' residual glow');
}
let count=0;
for(let id=0;id<catalog.length;id++){
  const frames=[];
  for(const now of [350,524,811,1019,1367,1789,2003,2410,3151,15674]){
    const frame=[];
    tap(42,now-now%720);
    tap(25,now-now%390);
    for(let i=0;i<82;i++){
      const [q,b]=render(id,i,now,ledCoords,1.46,held,v=>v,null);
      if(!(q>=0&&q<=1&&b>=0&&b<=1))throw Error([id,i,now,q,b].join());
      count++;
      frame.push(Math.round(b*255));
    }
    frames.push(frame.join(','));
  }
  if(id>=expansionStart){
    assert.ok(new Set(frames).size>1,'Static: '+catalog[id][0]);
    const key=frames.join('|');
    assert.ok(!signatures.has(key),'Repeated: '+catalog[id][0]);
    signatures.add(key);
  }
}
console.log(count,'cell checks passed;',signatures.size,'different motion signatures');

// Compare brightness across space and time, including the previous collection.
// Centre and normalise first so changing the brightness range alone cannot pass.
const comparison=Function(engine+';return CorePatterns')();
const vectors=[];
for(let id=0;id<catalog.length;id++){
  const samples=[];
  for(let frame=0;frame<12;frame++){
    const now=145+frame*405;
    comparison.tap(24,now-now%520);
    comparison.tap(49,now-now%800);
    for(let i=0;i<82;i++)samples.push(comparison.render(id,i,now,ledCoords,1.17,held,v=>v,null)[1]);
  }
  const mean=samples.reduce((a,b)=>a+b,0)/samples.length;
  const norm=Math.hypot(...samples.map(v=>v-mean))||1;
  const data=samples.map(v=>(v-mean)/norm);
  if(id>=expansionStart)for(let j=0;j<id;j++){
    let score=0;
    for(let k=0;k<data.length;k++)score+=data[k]*vectors[j][k];
    assert.ok(score<=.83,catalog[id][0]+' resembles '+catalog[j][0]+' ('+score+')');
  }
  vectors.push(data);
}
