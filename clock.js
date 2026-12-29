// The first five Core75 LED rows form a staggered dot matrix. Each mask
// is one row of a digit, with the most significant bit on the left.
const KeyClock=(()=>{
  const digits=[
    [7,5,5,5,7], [2,6,2,2,7], [7,1,7,4,7], [7,1,7,1,7], [5,5,7,1,1],
    [7,4,7,1,7], [7,4,7,5,7], [7,1,2,2,2], [7,5,7,5,7], [7,5,7,1,7]
  ];
  // Only 1 or 2 can appear in the tens position. Two columns suffice,
  // leaving room for two separator dots and dark gaps between digits.
  const tens=[[0,0,0,0,0],[1,3,1,1,1],[3,1,3,2,3]];
  const starts=[0,14,29,44,58];
  // Five columns per glyph leave room for an unlit centre gap. The Shift
  // row starts almost a key farther right, so compensate on that row.
  const wide=[
    [14,17,17,17,14], [4,12,4,4,14], [30,1,14,16,31], [30,1,14,1,30],
    [18,18,31,2,2], [31,16,30,1,30], [15,16,30,17,14], [31,1,2,4,4],
    [14,17,14,17,14], [14,17,15,1,30]
  ];
  const colors=['#ffbb00','#ffbb00','#ffffff','#00ffed','#00ffed'];
  function frame(date,mix,pulseMs){
    const elapsed=date.getTime();
    if(mix.clockOffsetMinutes)date=new Date(elapsed+mix.clockOffsetMinutes*60000);
    const hour=mix.clock24?date.getHours():(date.getHours()%12||12);
    const minute=date.getMinutes();
    const pixels=Array(82).fill(null);
    function draw(mask,column,width,stop){
      for(let row=0;row<5;row++){
        for(let x=0;x<width;x++){
          if(mask[row]&(1<<(width-x-1)))pixels[starts[row]+column+x-(width===5&&row===4?1:0)]=[stop,1];
        }
      }
    }
    if(mix.clockLarge){
      const minutes=Math.floor(elapsed/1000/(mix.clockHold||3))%2!==0;
      const value=minutes?minute:hour;
      const start=2+(mix.clockPosition||0);
      draw(wide[Math.floor(value/10)],start,5,minutes ? .75 : 0);
      draw(wide[value%10],start+6,5,minutes?1:.25);
      // One side marker for hours, the opposite one for minutes.
      if(mix.clockMarker!==false)pixels[starts[2]+(minutes?14:0)]=[.5,1];
    }else{
      draw(tens[Math.floor(hour/10)],0,2,0);
      draw(digits[hour%10],3,3,.25);
      draw(digits[Math.floor(minute/10)],7,3,.75);
      draw(digits[minute%10],11,3,1);
      const level=mix.clockPulse ? .6+.4*Math.cos(2*Math.PI*pulseMs/1000) : 1;
      if(mix.clockMarker!==false)pixels[starts[1]+6]=pixels[starts[3]+6]=[.5,level];
    }
    if(mix.clockSeconds){
      // An adjustable progress bar on the bottom row, independent of animation speed.
      const progress=(date.getSeconds()+date.getMilliseconds()/1000)*9/60;
      for(let i=0;i<9;i++)if(progress>i)pixels[72+i]=[i/8,(mix.clockBar??100)/100*Math.min(1,progress-i)];
    }
    return pixels;
  }
  return {id:5000,colors,frame};
})();
