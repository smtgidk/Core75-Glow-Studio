// node tests/prism.cjs
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {catalog,sample}=Function(fs.readFileSync('prism.js','utf8')+';return Prism')();
const source=fs.readFileSync('app.js','utf8');
const points=JSON.parse(source.match(/const ledCoords=(\[.*?\]);/)[1]);
const signatures=new Set();
assert.equal(catalog.length,24);
for(const [id,{name,controls,colors}] of catalog.entries()){
  assert.equal(colors.length,5);
  const shape=controls.map(c=>c[1]);
  function samples(values){
    const frames=[];
    for(const t of [.23,.62,1.4,2.77,4.7,7.33,12.19]){
      const cells=[];
      for(const [x,y] of points){
        const [q,b]=sample(id,x/224,(y-10)/50,t,values);
        assert.ok(q>=0&&q<=1&&b>=0&&b<=1,name);
        cells.push(Math.round(q*255),Math.round(b*255));
      }
      frames.push(cells.join());
    }
    return frames;
  }
  const frames=samples(shape);
  assert.ok(new Set(frames).size>1,name+' stationary');
  assert.ok(!signatures.has(frames.join('|')),name+' repeats');
  signatures.add(frames.join('|'));
  controls.forEach(([label,,lo,hi],j)=>{
    const at=value=>samples(shape.map((v,i)=>i===j?value:v)).join('|');
    assert.notEqual(at(lo),at(hi),name+' / '+label);
  });
}
console.log('24 unique moving fields and 72 shape controls passed on',points.length,'LEDs');
