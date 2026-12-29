// Sample in target colour space. The existing Core75 calibration still runs once at USB output.
const PaletteCurve = (() => {
  const clamp=x=>Math.max(0,Math.min(1,x));
  const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const hex=values=>'#'+values.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
  function hsv([r,g,b]){
    const peak=Math.max(r,g,b),span=peak-Math.min(r,g,b);
    if(!span)return [0,0,peak];
    const h=peak===r?(g-b)/span:peak===g?2+(b-r)/span:4+(r-g)/span;
    return [(h+6)%6,span/peak,peak];
  }
  function toRgb(h,s,v){
    return [5,3,1].map(n=>{
      const k=(n+h+6)%6;
      return v*(1-s*clamp(Math.min(k,4-k)));
    });
  }
  const lerp=(a,b,t)=>a+(b-a)*t;
  // Lift midtones without raising black or flattening highlights.
  function lift(v){
    const x=Math.pow(clamp(v),.47);
    return x+.68*x*(1-x);
  }
  // Compile one segment per adjacent pair. No HSV conversions on a steady swatch.
  function compile(stops,sharpness=74){
    const k=clamp(sharpness/100);
    const segments=stops.slice(1).map((right,i)=>{
      const l=rgb(stops[i]),r=rgb(right);
      let [h,s,v]=hsv(l),[h2,s2,v2]=hsv(r);
      if(!v)s=s2;
      if(!v2)s2=s;
      if(!s||!v)h=h2;
      if(!s2||!v2)h2=h;
      let delta=h2-h;
      if(Math.abs(delta)>3)delta-=Math.sign(delta)*6;
      return fraction=>{
        if(k===1)return fraction<.5?stops[i]:right;
        const t=clamp((fraction-.5)/(1-k)+.5);
        if(t<=0||stops[i]===right)return stops[i];
        if(t>=1)return right;
        const u=lerp(t,t*t*(3-2*t),k);
        const linear=l.map((c,j)=>lerp(c,r[j],u));
        if(k===0)return hex(linear);
        // Keep the shoulders of a colourful blend luminous. Grey,
        // black fades and constant swatches retain their intended levels.
        const chroma=Math.min(s,s2)*Math.min(v,v2)/255;
        const lift=4*u*(1-u)*chroma*Math.min(1,Math.abs(delta)+Math.abs(s2-s));
        const saturation=lerp(s,s2,u);
        const peak=lerp(v,v2,u);
        const vivid=toRgb(h+delta*u,lerp(saturation,1,.45*lift),lerp(peak,255,.85*lift));
        return hex(linear.map((c,j)=>lerp(c,vivid[j],Math.min(1,k*2))));
      };
    });
    return q=>{
      const f=clamp(q)*segments.length,j=Math.min(segments.length-1,Math.floor(f));
      return segments[j](f-j);
    };
  }
  return {compile,lift,defaultSharpness:74};
})();
