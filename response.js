// Short-lived key positions only. Window input and preview taps share this renderer.
const KeyLight=(()=>{
  const catalog=[
    ['Prism Fan','A fan of rays opens from the key'],
    ['Firefly Swarm','Lights spiral out at different speeds'],
    ['Seismic Trace','A zigzag pulse runs along the row'],
    ['Glass Crack','Jagged branches spread from the impact'],
    ['Pinball','A bright pellet rebounds off the edges'],
    ['Folded Wings','A pair of wings flaps around the key'],
    ['Ink Drop','A pool of colour spreads and dries'],
    ['Star Stitch','Thread joins successive keystrokes'],
    ['Circuit Relay','A right-angle trace links the last two keys'],
    ['Equalizer Tap','Nearby columns jump and fall'],
    ['Magnet Sweep','A revolving needle pivots on the key'],
    ['Wind Chimes','Neighbouring columns swing in sequence'],
    ['Keyhole','An expanding aperture reveals a striped field'],
    ['Rain Crown','Droplets arc out and splash down'],
    ['Tidal Pull','A broad wave collapses back to the key'],
    ['Zipper','Two rows interlock behind a moving front'],
    ['Hex Bloom','A six-sided rim grows around the key'],
    ['Warp Gate','Curved spokes twist into a vortex'],
    ['Fault Line','Two halves slide apart along a bright seam'],
    ['Pulse Ladder','Rungs climb in alternating directions'],
    ['Pixel Quilt','Square patches fill in a staggered order'],
    ['Sun Catcher','Light travels to the closest corner'],
    ['Pendulum Tap','A suspended spark swings below the press'],
    ['Chord Halo','A halo wraps the span of recent presses']
  ];
  // Persistent Studio slots 211–223. These also have older namesakes in the F75 group.
  const legacy=['afterglow','spark','ripple','edge','row','column','neighbours','burst','dots','fade','echo','glow','spectrum'];
  const {sin,cos,hypot,exp,abs,atan2,max,min,floor,PI}=Math;
  const tau=PI*2,clip=x=>max(0,min(1,x)),wrap=x=>x-floor(x);
  const bounce=x=>1-abs(2*wrap(x*.5)-1);
  const beam=(d,w)=>exp(-((d/w)**2));
  const hash=n=>wrap(sin(n*47.32+2)*4358.2);
  let hits=[],serial=0;
  function tap(key,now,preview=false){
    release(key,now);
    hits.push({key,start:now,end:preview?now+85:Infinity,tone:wrap(serial++*.381966)});
    if(hits.length>20)hits.shift();
  }
  function release(key,now){
    for(const h of hits)if((key===null||key===h.key)&&h.end>now)h.end=now;
  }
  function clear(){hits=[];serial=0}
  function frame(now,points,speed,decay){
    hits=hits.filter(h=>now-h.end<decay);
    return hits.map(({key,start,end,tone})=>{
      const [x,y]=points[key];
      const fade=clip(1-max(0,now-end)/decay);
      const age=(now-start)*.001;
      return {key,x:x/224,y:(y-10)/100,tone,fade,age,t:age*speed};
    });
  }
  function sample(id,i,x,y,events,spread){
    y*=.5;
    let level=0,q=x;
    for(let j=0;j<events.length;j++){
      const h=events[j],prev=events[j-1],{t,tone,fade,age}=h;
      const dx=x-h.x,dy=y-h.y,r=hypot(dx,dy),a=atan2(dy,dx);
      const p=wrap(t*.62),s=spread/100,w=.026+.038*s;
      const point=(u,v)=>beam(hypot(dx-u,dy-v),w);
      const ax=abs(dx),ay=abs(dy);
      let z=0,c=tone+r*.9+t*.11;
      switch(id){
        case 0:{
          const angle=atan2(dx,h.y>.25?-dy:dy);
          z=beam(max(0,abs(angle)-p*2),.17)*(.5+.5*cos(12*angle))**2*clip((p*s-r)*8);
          c=tone+angle*.24;break;
        }
        case 1:
          for(let m=1;m<=7;m++){
            const k=m*2.4+t*(1+hash(m)*2),d=p*(.11+.3*hash(m))*s;
            z=max(z,point(d*cos(k),d*sin(k))*(1-.55*p));
          }break;
        case 2:
          z=beam(dy-.14*s*sin(dx*48-t*6)*exp(-ax*4),w)*beam(ax-p*.63,.21);break;
        case 3:{
          const jag=.04*sin(53*dx+h.key)+.025*sin(118*dx);
          z=beam(min(abs(dy-jag),abs(ay-.54*ax+jag)),w*.6)*clip((p*s-r)*10);
          c=tone+floor((a+PI)*2)*.17;break;
        }
        case 4:
          for(let m=0;m<5;m++){
            const l=max(0,t-m*.039);
            z=max(z,(1-m*.17)*point(bounce(h.x+l*.68)-h.x,.5*bounce(2*h.y-l*1.84)-h.y));
          }break;
        case 5:{
          const wing=ax/(.32*s);
          z=beam(ay-.21*sin(PI*clip(wing))*(.7+.3*cos(8*t)),w)*clip((1.15-wing)*6);
          c=tone+wing*.75;break;
        }
        case 6:{
          const edge=(.15+.15*s)*(1-exp(-t*5))*(1+.17*sin(a*5)+.13*cos(a*7+t));
          z=clip((edge-r)*19+.5)*(.66+.32*cos(r*55-t));break;
        }
        case 7:{
          const u=(prev?.x??.5)-h.x,v=(prev?.y??.25)-h.y;
          const k=clip((dx*u+dy*v)/(u*u+v*v||1));
          z=point(k*u,k*v)*(.43+.57*beam(k-p,.22));c=tone+k*.7;break;
        }
        case 8:{
          const u=(prev?.x??1-h.x)-h.x,v=(prev?.y??.25)-h.y;
          const hor=beam(dy,w)*beam(dx-u*clip(dx/(u||1)),w);
          const ver=beam(dx-u,w)*beam(dy-v*clip(dy/(v||1)),w);
          z=max(hor,ver)*(.46+.54*beam(ax+ay-p*(abs(u)+abs(v)),.08));break;
        }
        case 9:{
          const col=Math.round(x*14);
          const height=.5*exp(-ax*3/s)*abs(cos(t*3.7+col*.73));
          z=clip((height+y-.48)*22);c=tone+y*1.5;break;
        }
        case 10:
          z=beam(wrap((a-4*t)/tau+.5)-.5,.085)*beam(r,.38*s);break;
        case 11:{
          const bend=.08*s*sin(5*t-ax*9)*dy*4;
          z=beam(wrap((dx+bend)*5+.5)-.5,.16)*beam(ax,.45)*(.55+.45*cos(ay*12-t*4));break;
        }
        case 12:
          z=clip((p*.72*s-r)*24)*(.54+.46*sin(x*34-t*3))*clip((1-p)*5);c=tone+x;break;
        case 13:
          for(let m=-3;m<=3;m++)z=max(z,point(m*.105*s*p,(h.y<.23?1:-1)*p*(1-p)*(.96-.2*abs(m))));
          break;
        case 14:
          z=beam(r-(1-p)**2*.74*s,w*1.5)*(.7+.3*cos(t*9+dx*33));break;
        case 15:{
          const side=Math.round(ax*14)%2?1:-1;
          z=beam(dy-side*max(.045,.22-p*.35+ax*.35),w*.8)*clip((p*s-ax)*10);break;
        }
        case 16:
          z=beam(max(ay,ax*.866+ay*.5)-p*.47*s,w);c=tone+floor((a+PI)*3/PI)/6;break;
        case 17:
          z=(.5+.5*sin(4*a+30*r-t*6))**4*beam(r,.35*s);c=tone+r*2;break;
        case 18:{
          const seam=dy-dx*.26+.035*sin(25*dx);
          z=max(beam(seam,w*.52),.7*beam(wrap(x*5+Math.sign(seam)*t*.6)-.5,.2)*beam(seam,.17*s));break;
        }
        case 19:{
          const row=Math.round(y*10),sign=row%2?1:-1;
          z=beam(ay-.41*p,w*1.6)*beam(dx-sign*.28*s*sin(t*5),.18);c=tone+row*.14;break;
        }
        case 20:{
          const col=floor(x*8),row=floor(y*5);
          z=beam(p-hash(row*10+col+h.key)*.65,.21)*beam(r,.45*s);c=tone+hash(7*col+row);break;
        }
        case 21:{
          const u=(h.x<.5?0:1)-h.x,v=(h.y<.25?0:.5)-h.y;
          z=max(point(u*p,v*p),beam(hypot(dx-u,dy-v)-max(0,p-.7)*s,w)*clip((p-.7)*6));break;
        }
        case 22:{
          const angle=1.5*sin(t*5),l=.23*s;
          z=point(l*sin(angle),l*cos(angle)*(h.y>.25?-1:1));break;
        }
        case 23:{
          const u=events[0].x-h.x,v=events[0].y-h.y;
          z=beam(hypot(dx-u*.5,dy-v*.5)-hypot(u,v)*.5-s*(.14+.075*sin(t*5)),w);break;
        }
        case 24: // Pulsing embers around the held key
          z=beam(r,.19*s)*(.65+.35*cos(r*27-4*t));c=tone+age*.13;break;
        case 25: // Short-lived sparks in a different order for each strike
          z=beam(r,.26*s)*beam(t-.48*hash(i+tone),.116);c=hash(i+h.key);break;
        case 26: // A rippling, off-centre wave crest
          z=beam(r-.53*p*s-.055*sin(a*4+t*6),w);c=tone+3*r;break;
        case 27: // Outline the board from the closest side
          z=beam(min(x,1-x,y,.5-y),.045*s)*beam(r-p,2*w);break;
        case 28: // Two travelling streaks in the same row
          z=beam(dy,w)*beam(ax-p,.15*s);c=tone+dx;break;
        case 29: // Reflected vertical scanner
          z=beam(dx,w)*beam(y-.5*bounce(2*h.y+2*t),.14);c=tone+y;break;
        case 30: // Eight neighbours light up clockwise
          z=beam(r-.105*s,.06)*(.55+.45*cos(a-t*6));c=tone+a/tau;break;
        case 31: // Expanding, rotating rays
          z=beam(r,.45*s)*clip(10*p-13*r)*(.5+.5*cos(8*a-t*2))**3;break;
        case 32: // Dotted spiral
          for(let m=1;m<=9;m++){
            const l=m*.046*s*p,k=m*2+t*4;
            z=max(z,point(l*sin(k),l*cos(k)));
          }break;
        case 33: // Crossfade outward from the pressed key
          z=beam(r,.18*s)*(.48+.52*cos(t*3-r*20)**2);c=tone+t*.42;break;
        case 34: // An echo reflects from the opposite horizontal edge
          z=max(beam(r-p*.78,w),.72*beam(hypot(x+h.x-1,dy)-p*.78+.16,w));break;
        case 35: // Breathing bloom
          z=beam(r,s*(.18+.1*cos(4*t)));c=tone+r;break;
        case 36: // Alternating spectrum spokes
          z=beam(r,.55*s)*(.5+.5*cos(3*a+16*r-5*t));c=tone+a/tau+p;break;
      }
      // Immediate key feedback even when an expanding front falls between adjacent LEDs.
      if(i===h.key)z=max(z,.48+.52*exp(-age*9));
      if(z*fade>level){level=z*fade;q=wrap(c)}
    }
    return [q,clip(level)];
  }
  return {catalog,legacy,frame,tap,clear,release,sample};
})();
