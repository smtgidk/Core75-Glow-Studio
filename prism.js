// Original, deterministic light fields. All positions are normalised to the board.
// The three shape controls are count (integer), size and variation (percent).
const Prism = (() => {
  const catalog = [
    ['Sunset Waves','Rolling bands of warm light','9400ff ff007a ff3920 ff9700 ffea52','Waves',3,'Swell','Curl'],
    ['Magma Ice','Two colliding thermal fronts','0076ff 65faff 6418c9 ff5100 ffc626','Fissures',6,'Heat balance','Turbulence'],
    ['Color Tracking','Tracers sketch intersecting paths','26fcfa 297fff f547bb ff6a21 fff051','Tracers',6,'Trail length','Weave'],
    ['4th Dimension','Isometric glass towers','280344 a814e2 06cef7 fffbab ff7431','Columns',6,'Lift','Refraction'],
    ['90s Effect','Neon hoops and squiggles','210e68 f72caf ffff5e 35ffff ff555d','Shapes',9,'Stroke','Wiggle'],
    ['Aqua','Breaking foam over deep water','042087 006bb4 00c6c9 2ce9df a5ffff','Breakers',2,'Foam width','Chop'],
    ['Asteroid Belt','An orbiting field of rocks','11082f 6629aa c582ec ffa084 fff4de','Asteroids',15,'Rock size','Inclination'],
    ['Asteroid Blaster','Rockets hit a shower of sparks','3814ff 008fff ff0048 ff8100 fff524','Rockets',4,'Blast radius','Recoil'],
    ['Aurora Waves','Folded veils of polar light','5610ce 392aff d315ff 00f5b5 3debff','Curtains',3,'Veil height','Flutter'],
    ['Average Color','Palette mean with a drifting tint','182256 6664b7 946cad e190bb ffd5dc','Cycles',2,'Tint mix','Drift'],
    ['Chromawave','Diagonal pastel interference','ff739b ffee93 6effeb 79adff e880ff','Bands',4,'Spread','Undulation'],
    ['Comets','Ice trails and molten heads','0b1558 358fff 99faff fff5bf ff6708','Comets',4,'Tail length','Descent'],
    ['Cosmic Jellyfish','Pulsing bell and drifting tendrils','0e0651 183edc 00edff f726bf ffb735','Tentacles',7,'Bell size','Sway'],
    ['Cosmic Portal','Broken rings in a deep tunnel','12022c 382bd6 ff2161 ff8159 ffecc4','Rings',5,'Rim width','Segmentation'],
    ['Cosmos','A swirling plasma vortex','160652 141acd 5c15c7 f109ce ff70ff','Whorls',4,'Twist','Rippling'],
    ['Crystal Glow','Soft glints through floating glass','021e37 0d5364 30ffc9 b3fffa fff6cc','Crystals',16,'Halo size','Sparkle'],
    ['Cubes','A breathing mosaic of colour','2303dd bd00eb ff0062 ffea55 00fdf5','Columns',10,'Pixel depth','Phase lag'],
    ['Flowing River','Currents thread between banks','00269a 0081de 00d2ff 4df5ff ffffff','Currents',5,'River width','Meander'],
    ['Fractals','Recursive folds of liquid colour','0f1a40 0acfd8 ef4abc ff7136 ffe86a','Iterations',5,'Fold scale','Spin'],
    ['Galactic Beacon','Lighthouse beams across a star field','060f27 254181 49aeff ffc884 fff7d8','Beams',2,'Aperture','Haze'],
    ['Galaxies','Spiral arms around a hot core','130932 4a26ad eb72f6 ffb747 fffae4','Arms',3,'Core size','Winding'],
    ['Gem Shards','Faceted splinters rise and tumble','140627 7900ef ff23ad 86d9ff fff7ff','Shards',13,'Shard size','Tumble'],
    ['Geometric Tiles','Bevelled squares flip in sequence','003887 108dfa eb1720 ffaa10 fff6c7','Columns',8,'Grout','Flip speed'],
    ['Glacier','Sliding translucent ice planes','0047af 0096ce 41eadf b8f3ec e6feff','Planes',7,'Opacity','Shear']
  ].map(([name,info,colors,count,n,size,variation])=>({
    name,info,colors:colors.split(' ').map(c=>'#'+c),
    controls:[[count,n,1,Math.max(n*2,8)],[size,50,0,100],[variation,50,0,100]]
  }));
  const {sin,cos,abs,exp,hypot,atan2,floor,min,max,PI}=Math, tau=2*PI;
  const frac=v=>v-floor(v), sat=v=>min(1,max(0,v)), wave=v=>.5+.5*cos(tau*v);
  const hash=i=>frac(sin(77.27*i+1.1)*37893.33);
  const glow=(d,w)=>exp(-((d/w)**2));
  const seeds=Array.from({length:48},(_,i)=>[hash(i),hash(i+60),hash(i+120)]);
  function sample(id,u,v,t,[n,size,variation]){
    const s=size/100,w=variation/100,x=u-.5,y=(v-.5)*.55,r=hypot(x,y),a=atan2(y,x);
    let q=0,b=1;
    switch(id){
      case 0:{
        const k=u*n*.65-t*.21+(.06+.26*s)*sin(5*v+2*u+t)+.21*w*sin(6*u-3*v-t);
        q=wave(k);b=.72+.28*wave(k+.18);break;
      }
      case 1:{
        const d=x+.64*(s-.5)+.19*w*sin(9*v+t)+.1*sin(v*4-t);
        const web=abs(sin(n*(u*4+.5*w*cos(v*9+t))+t)+cos(n*v*2-t+.6*sin(16*u)));
        const heat=glow(web,.32)+.6*glow(d,.05);
        q=d>0?.68+.32*heat:.06+.2*heat;b=.24+.2*wave(web)+.65*heat;break;
      }
      case 2:{
        b=0;
        for(let i=0;i<n;i++){
          const tail=frac(.17*t+i/n-u),h=y-.22*sin(u*(3+6*w)+i*2+t*.8);
          const z=glow(h,.027+.018*exp(-40*tail))*exp(-tail/(.05+.52*s));
          if(z>b){b=z;q=i/max(1,n-1)}
        }break;
      }
      case 3:{
        const X=(x+y*1.45)*n,Y=(y*1.45-x)*n;
        const lift=(.08+.48*s)*sin(t+2*floor(X)+floor(Y));
        const l=frac(X+lift),m=frac(Y+lift);
        q=frac(.14*floor(X+lift)+.31*floor(Y+lift)+.07*t+w*.35*abs(l-m));
        b=max(l,m)<.67?.96:l>m?.42:.7;
        b+=.5*glow(min(l,m),.1);break;
      }
      case 4:{
        b=.38-.24*v;
        for(let i=0;i<n;i++){
          const [p,f,h]=seeds[i],dx=frac(x+p+t*.058)-.5,dy=y+(f-.5)*.54+.05*sin(t+i);
          const line=i%2?hypot(dx,dy)-(.055+.085*h):abs(dy)<.14?dx-.034*sin(dy*(20+50*w)+i+t):1;
          const z=glow(line,.012+.036*s);
          if(z>b){b=z;q=.25+.25*(i%4)}
        }break;
      }
      case 5:{
        const edge=frac((v+.7*u+.09*w*sin(12*u+t)+.04*sin(14*v-2*t))*n*.6-t*.18);
        const foam=glow(edge,.04+.31*s)*(.66+.34*wave(9*x+4*sin(y*10+t)));
        q=.1+.22*edge+.76*foam;b=.39+.64*Math.sqrt(q);break;
      }
      case 6:{
        q=.12+.25*wave(u*.74+.3*v+t*.04);b=.18+.55*glow(y-.21,.06);
        for(let i=0;i<n;i++){
          const [p,f,h]=seeds[i],angle=t*(.32+.17*h)+tau*p;
          const dx=x-(.28+f*.26)*cos(angle),dy=y-.13*sin(angle)-x*(w-.5)*.9;
          const radius=(.025+.075*s)*(.46+h*.88),d=hypot(dx,dy);
          if(d<radius){q=.32+.58*abs(dx/radius);b=.23+.74*sat(.45-dy/radius)}
        }break;
      }
      case 7:{
        b=0;
        for(let i=0;i<n;i++){
          const [p,f]=seeds[i],k=frac(.29*t+p),dx=u-.85*min(1,k/.7),dy=v-.12-.73*f-.13*w*sin(i+u*6+t);
          const hit=(k-.7)/.3;
          const light=hit<0?glow(dy,.112)*glow(dx,dx<0?.24:.055):glow(hypot(dx,dy*.55)-hit*(.08+.28*s),.085)*(1-hit);
          if(light>b){b=light;q=hit<0?.80+dx*2:1-hit*.58}
        }
        // Moving violet and blue sky keeps the rockets distinct between bursts.
        const sky=.5+.5*sin(5*u+2*v-.7*t);
        const base=.065+.135*sky;
        if(b<base){q=.25*sky;b=base}
        break;
      }
      case 8:{
        b=0;
        for(let i=0;i<n;i++){
          const edge=v-.5-.3*sin(5*u+t*.7+i*2.5)-.14*w*sin(12*u-t+i);
          const z=glow(edge,edge<0?.09+s*.5:.09)*(.78+.22*cos(u*21+i+t));
          if(z>b){b=z;q=.54+.43*cos(i*2+u*3+.5*t)}
        }break;
      }
      case 9:
        q=sat(.5+x+.22*w*sin(v*3+t));b=1-.12*s*(1-sin(n*PI*q-t));break;
      case 10:{
        const k=(u+.42*v)*n*.5-t*.23+w*.21*sin(6*u-v*3+t);
        q=wave(k);b=.68+.32*wave(sin(k*PI)*(.3+s));break;
      }
      case 11:{
        b=0;
        for(let i=0;i<n;i++){
          const [p,f,h]=seeds[i],head=frac(t*(.13+h*.1)+p)*1.42-.1;
          const d=head-u,hgt=v-f-(u-.5)*w*.94;
          const z=glow(hgt,.067+max(0,d)*.12)* (d<0?glow(d,.042):exp(-d/(.08+.41*s)));
          if(z>b){b=z;q=.12+.88*exp(-abs(d)*9)}
        }break;
      }
      case 12:{
        const dx=x-.17*sin(.73*t),dy=y+.06-.042*cos(1.6*t),scale=(.1+.17*s)*(.94+.06*cos(t*3));
        const dome=hypot(dx,1.4*dy)/scale;
        if(dy<.015&&dome<1.1){q=1-.46*dome;b=.77+.22*cos(dx*38+t);break}
        b=0;
        for(let i=0;i<n;i++){
          const bend=dx-scale*1.5*((i+.5)/n-.5)-(.01+w*.09)*sin(17*dy-2*t+i);
          const z=dy>0?glow(bend,.022)*sat(1.2-3*dy):0;
          if(z>b){b=z;q=.28+.27*wave(i*.23+dy-t*.2)}
        }break;
      }
      case 13:{
        const k=n*.57*Math.log(.05+r)-t*.65;
        const dash=frac(a/tau*(3+Math.round(w*15))+floor(k)*.37+t*.13);
        b=.94*glow(frac(k)-.5,.08+.28*s)*(dash<.78?1:.25);
        q=wave(floor(k)*.17+dash*.38);break;
      }
      case 14:{
        const phase=a*n+s*38*r-t*1.48+w*3*sin(23*r+t);
        q=wave(.34*sin(phase)+.28*cos(24*r-t)+.15);
        b=.42+.58*q;break;
      }
      case 15:{
        b=0;
        for(let i=0;i<n;i++){
          const [p,f,h]=seeds[i],d=hypot(x-p+.5+.08*sin(t*h+i),y-(frac(f-t*.054)-.5)*.62);
          const z=glow(d,(.028+s*.11)*(.62+h))*(.78+w*.52*cos(t*3+i));
          if(z>b){b=z;q=.42+.6*z}
        }break;
      }
      case 16:{
        const col=floor(n*u),row=floor(n*v*.53),k=hash(col+row*57);
        q=wave(.49*col/n+.35*row/n+.08*t+.34*k*w);
        b=1-s*.72*wave(k+t*.2);break;
      }
      case 17:{
        const d=(y+.34*x+.13*w*sin(x*8+t*.56))/(.08+.3*s);
        const stream=wave(d*n*.5+u*2-t*.86+.22*sin(15*u-t));
        q=.14+glow(d,.92)*(.55+.32*stream);b=.23+.79*glow(d,1);break;
      }
      case 18:{
        let h=x,k=y,d=1;
        const angle=t*.34+w*2,c=cos(angle),f=sin(angle);
        for(let i=0;i<n;i++){
          const m=abs(h)*(1.17+s*.61)-.34,l=abs(k)*(1.17+s*.61)-.18;
          h=m*c-l*f;k=m*f+l*c;d=min(d,hypot(h,k));
        }
        q=wave(d*3.2+t*.08);b=.28+.72*glow(d,.14);break;
      }
      case 19:{
        const ray=glow(frac((a/tau-.14*t)*n+.5)-.5,.03+.15*s);
        const flare=glow(r,.07);
        q=.14+.54*ray+.88*flare;b=.12+.38*w*glow(r,.38)+ray+flare;break;
      }
      case 20:{
        const dust=wave(u*19+v*27+t*.53),arm=wave((a/tau+r*(.55+3*w)-.09*t)*n)**3;
        const core=glow(r,.04+s*.2);
        q=.13+.83*core+.35*arm;b=.14+core+.81*arm*(.62+.38*dust);break;
      }
      case 21:{
        b=0;
        for(let i=0;i<n;i++){
          const [p,f,h]=seeds[i],dx=u-p,dy=(frac(v+f+t*(.06+.16*h))-.5)*.62;
          const rot=t*w*2+i,l=dx*cos(rot)+dy*sin(rot),m=dy*cos(rot)-dx*sin(rot);
          if(abs(l)*1.9+abs(m)<(.05+.14*s)*(.65+h*.5)){
            b=l>0?.98:.52;q=frac(h+(m>0?.28:0)+.17*cos(rot));
          }
        }break;
      }
      case 22:{
        const h=u*n,k=v*n*.55,flip=t*(.15+.54*w)+hash(floor(h)+floor(k)*73)*7;
        const edge=min(abs(frac(h)-.5),abs(frac(k)-.5));
        q=floor(flip)%5/4;b=edge<.11*s?0:(.62+.37*abs(cos(flip*PI)))*(.8+.2*frac(k));break;
      }
      case 23:{
        let layers=0;
        for(let i=0;i<n;i++){
          const [p,f,h]=seeds[i],m=x+(w*2-1)*y+.16*sin(t*.4+h*5),k=(p-.5)*2;
          if(abs(m-k)*(.38+f)+abs(y+.22*cos(i+t*.31)-m*k)<.28)layers+=.36+.6*h;
        }
        q=1-exp(-layers*(.26+s));b=.4+.6*q;break;
      }
    }
    return [sat(q),sat(b)];
  }
  return {catalog,sample};
})();
