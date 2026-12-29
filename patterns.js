// Core75 host-rendered patterns. Numbered slots are persistent profile IDs.
const CorePatterns = (() => {
  const catalog = [
    ["None","Ambient"], // 0
    ["Solid colour","Ambient"], // 1
    ["Alphas/modifiers","Ambient"], // 2
    ["Vertical gradient","Ambient"], // 3
    ["Horizontal gradient","Ambient"], // 4
    ["Breathing","Ambient"], // 5
    ["Saturation band","Motion"], // 6
    ["Brightness band","Motion"], // 7
    ["Pinwheel saturation","Motion"], // 8
    ["Pinwheel brightness","Motion"], // 9
    ["Spiral saturation","Motion"], // 10
    ["Spiral brightness","Motion"], // 11
    ["Colour cycle","Motion"], // 12
    ["Cycle left to right","Motion"], // 13
    ["Rainbow Wave","Motion"], // 14
    ["Cycle up and down","Motion"], // 15
    ["Cycle out/in","Motion"], // 16
    ["Dual cycle out/in","Motion"], // 17
    ["Rainbow chevron","Motion"], // 18
    ["Rainbow pinwheel","Motion"], // 19
    ["Rainbow spiral","Motion"], // 20
    ["Dual beacon","Motion"], // 21
    ["Rainbow beacon","Motion"], // 22
    ["Rainbow pinwheels","Motion"], // 23
    ["Flower blooming","Motion"], // 24
    ["Raindrops","Organic"], // 25
    ["Jellybean raindrops","Organic"], // 26
    ["Hue breathing","Organic"], // 27
    ["Hue pendulum","Organic"], // 28
    ["Hue wave","Organic"], // 29
    ["Pixel fractal","Organic"], // 30
    ["Pixel flow","Organic"], // 31
    ["Pixel rain","Organic"], // 32
    ["Typing heatmap","Reactive"], // 33
    ["Digital rain","Organic"], // 34
    ["Reactive simple","Reactive"], // 35
    ["Reactive","Reactive"], // 36
    ["Reactive wide","Reactive"], // 37
    ["Reactive multiwide","Reactive"], // 38
    ["Reactive cross","Reactive"], // 39
    ["Reactive multicross","Reactive"], // 40
    ["Reactive nexus","Reactive"], // 41
    ["Reactive multinexus","Reactive"], // 42
    ["Splash","Reactive"], // 43
    ["Multisplash","Reactive"], // 44
    ["Solid splash","Reactive"], // 45
    ["Solid multisplash","Reactive"], // 46
    ["Starlight","Organic"], // 47
    ["Smooth starlight","Organic"], // 48
    ["Dual-hue starlight","Organic"], // 49
    ["Dual-saturation starlight","Organic"], // 50
    ["Riverflow","Motion"], // 51
    ["Aurora Curtain","Nature"], // 52
    ["Comet","Motion"], // 53
    ["Twin Comets","Motion"], // 54
    ["Meteor Shower","Nature"], // 55
    ["Fire","Nature"], // 56
    ["Embers","Nature"], // 57
    ["Lava Lamp","Ambient"], // 58
    ["Plasma","Ambient"], // 59
    ["Nebula","Cinematic"], // 60
    ["Galaxy","Cinematic"], // 61
    ["Starfield","Cinematic"], // 62
    ["Twinkle","Ambient"], // 63
    ["Sparkle Burst","Organic"], // 64
    ["Confetti","Party"], // 65
    ["Fireworks","Party"], // 66
    ["Scanner","Motion"], // 67
    ["Dual Scanner","Motion"], // 68
    ["Heartbeat","Rhythm"], // 69
    ["Pulse Rings","Motion"], // 70
    ["Sonar","Nature"], // 71
    ["Radar","Motion"], // 72
    ["Orbit","Motion"], // 73
    ["Orbit Dots","Motion"], // 74
    ["Helix","Geometric"], // 75
    ["DNA Twist","Geometric"], // 76
    ["Tide","Nature"], // 77
    ["Ocean Current","Nature"], // 78
    ["Waterfall","Nature"], // 79
    ["Ripple Field","Nature"], // 80
    ["Checkerboard","Geometric"], // 81
    ["Moving Stripes","Geometric"], // 82
    ["Diagonal Rainbow","Motion"], // 83
    ["Matrix Sweep","Geometric"], // 84
    ["Gradient Pulse","Ambient"], // 85
    ["Colour Bars","Geometric"], // 86
    ["Equalizer","Rhythm"], // 87
    ["Wave Interference","Geometric"], // 88
    ["Moiré","Geometric"], // 89
    ["Kaleidoscope","Geometric"], // 90
    ["Vortex","Motion"], // 91
    ["Light Tunnel","Cinematic"], // 92
    ["Light Chase","Motion"], // 93
    ["Theatre Chase","Party"], // 94
    ["Comet Trails","Motion"], // 95
    ["Dual Breathing","Ambient"], // 96
    ["Colour Wipe","Motion"], // 97
    ["Spectrum Breath","Ambient"], // 98
    ["Candlelight","Ambient"], // 99
    ["Pixel Snow","Nature"], // 100
    ["Snowfall","Nature"], // 101
    ["Frost","Nature"], // 102
    ["Heatwave","Nature"], // 103
    ["Spectrum Bounce","Rhythm"], // 104
    ["Pendulum","Motion"], // 105
    ["Spiral Rainbow","Motion"], // 106
    ["Reactive Afterglow","Reactive"], // 107
    ["Tap Spark","Reactive"], // 108
    ["Rainbow Ripple","Reactive"], // 109
    ["Reactive Edge","Reactive"], // 110
    ["Reactive Row","Reactive"], // 111
    ["Reactive Column","Reactive"], // 112
    ["Reactive Neighbours","Reactive"], // 113
    ["Reactive Burst","Reactive"], // 114
    ["Reactive Dots","Reactive"], // 115
    ["Reactive Fade","Reactive"], // 116
    ["Reactive Echo","Reactive"], // 117
    ["Reactive Glow","Reactive"], // 118
    ["Reactive Spectrum","Reactive"], // 119
    ["Silk Ribbons","Ambient"], // 120
    ["Moon Glow","Ambient"], // 121
    ["Velvet Dusk","Ambient"], // 122
    ["Prism Fall","Motion"], // 123
    ["Light Train","Motion"], // 124
    ["Crosswind","Motion"], // 125
    ["Solar Flare","Cinematic"], // 126
    ["Event Horizon","Cinematic"], // 127
    ["Hyperdrive","Cinematic"], // 128
    ["Bioluminescence","Nature"], // 129
    ["Monsoon","Nature"], // 130
    ["Wildflower","Nature"], // 131
    ["Crystal Grid","Geometric"], // 132
    ["Hex Wave","Geometric"], // 133
    ["Sine Mesh","Geometric"], // 134
    ["Glitter Drift","Organic"], // 135
    ["Bubble Pop","Organic"], // 136
    ["Neon Pulse","Rhythm"], // 137
    ["Syncopation","Rhythm"], // 138
    ["Festival Ribbons","Party"], // 139
    ["Disco Tiles","Party"], // 140
    ["Reactive Pinpoint","Reactive"], // 141
    ["Reactive Dual Tone","Reactive"], // 142
    ["Reactive Aurora","Reactive"], // 143
    ["Typewriter","Reactive"], // 144
    ["Typing Rain","Reactive"], // 145
    ["Corner Bounce","Reactive"], // 146
    ["Typing Flash","Reactive"], // 147
    ["Typing Eclipse","Reactive"], // 148
    ["Split Shock","Reactive"], // 149
    ["Diagonal Shock","Reactive"], // 150
    ["Typing Square","Reactive"], // 151
    ["Mirror Typing","Reactive"], // 152
    ["Row Spectrum","Reactive"], // 153
    ["Typing Gravity","Reactive"], // 154
    ["Typing Chain","Reactive"], // 155
    ["Loading Bar","Geometric"], // 156
    ["Perimeter Runner","Motion"], // 157
    ["Clock Hands","Geometric"], // 158
    ["Lighthouse","Cinematic"], // 159
    ["Curtain Reveal","Cinematic"], // 160
    ["Spotlight Duet","Cinematic"], // 161
    ["Eclipse Transit","Cinematic"], // 162
    ["Film Countdown","Cinematic"], // 163
    ["Pixel Sort","Geometric"], // 164
    ["Binary Counter","Geometric"], // 165
    ["Folding Grid","Geometric"], // 166
    ["Diamond Tiler","Geometric"], // 167
    ["Zigzag Path","Motion"], // 168
    ["Bouncing Ball","Motion"], // 169
    ["Row Cascade","Motion"], // 170
    ["Zipper","Motion"], // 171
    ["Domino Fall","Motion"], // 172
    ["Hourglass","Geometric"], // 173
    ["Liquid Level","Nature"], // 174
    ["Lightning Fork","Nature"], // 175
    ["Falling Leaf","Nature"], // 176
    ["Forest Canopy","Nature"], // 177
    ["Geyser","Nature"], // 178
    ["Sand Dunes","Nature"], // 179
    ["Tidal Pool","Nature"], // 180
    ["Cell Division","Organic"], // 181
    ["Swarm","Organic"], // 182
    ["Random Walk","Organic"], // 183
    ["Seed Growth","Organic"], // 184
    ["Voronoi Cells","Organic"], // 185
    ["Firefly Pairs","Organic"], // 186
    ["Traffic Sequence","Rhythm"], // 187
    ["Metronome","Rhythm"], // 188
    ["Beat Blocks","Rhythm"], // 189
    ["Rhythm Steps","Rhythm"], // 190
    ["Party Spot Grid","Party"], // 191
    ["Celebration Fountain","Party"], // 192
    ["Confetti Drift","Party"], // 193
    ["Half Moon","Ambient"], // 194
    ["Soft Vignette","Ambient"], // 195
    ["Polarized","Ambient"], // 196
    ["Sunrise Line","Ambient"], // 197
    ["Key Constellation","Ambient"], // 198
    ["Breathing Border","Ambient"], // 199
    ["Redshift","Signal"],
    ["Liquid Neon","Signal"],
    ["Orbit Glass","Signal"],
    ["Laser Fans","Signal"],
    ["Prism Vault","Signal"],
    ["Codefall","Signal"],
    ["Molten Grid","Signal"],
    ["Bass Halo","Signal"],
    ["Solar Ribbon","Signal"],
    ["Circuit Dash","Signal"],
    ["Shockwave","Signal"],
    ["Silk Cross","Signal"],
    ["Gravity Well","Signal"],
    ["Northern Sky","Signal"],
    ["Glitter Bomb","Signal"],
    ["Mirror Pulse","Signal"],
  ];
  // One explicit renderer per entry, in the same order as these stable IDs.
  const expansionStart=catalog.length;
  const additions=[
    ["Newton Cradle","Motion","Kinetic"],
    ["Escalator","Motion","Kinetic"],
    ["Relay Race","Motion","Kinetic"],
    ["Magnetic Coupling","Motion","Kinetic"],
    ["Jet Slalom","Motion","Kinetic"],
    ["Drawstring","Motion","Kinetic"],
    ["Rush Hour","Motion","Kinetic"],
    ["Chain Drive","Motion","Kinetic"],
    ["Moving Walkway","Motion","Kinetic"],
    ["Bungee","Motion","Kinetic"],
    ["Air Hockey","Motion","Kinetic"],
    ["Follow the Leader","Motion","Kinetic"],
    ["Scissor Lift","Motion","Kinetic"],
    ["Double Dutch","Motion","Kinetic"],
    ["Boomerang","Motion","Kinetic"],
    ["Centrifuge","Motion","Kinetic"],
    ["Bottle Rocket","Motion","Kinetic"],
    ["Falling Dominos","Motion","Kinetic"],
    ["Turnstile","Motion","Kinetic"],
    ["Coil Spring","Motion","Kinetic"],
    ["Piston Bank","Motion","Kinetic"],
    ["Catapult","Motion","Kinetic"],
    ["Paper Fan","Motion","Kinetic"],
    ["Skipping Stones","Motion","Kinetic"],
    ["Pendulum Choir","Motion","Kinetic"],
    ["Cloudburst","Nature","Weather"],
    ["Distant Thunder","Nature","Weather"],
    ["Cyclone Eye","Nature","Weather"],
    ["Wind Shear","Nature","Weather"],
    ["Diamond Hail","Nature","Weather"],
    ["Storm Front","Nature","Weather"],
    ["Sun Pillar","Nature","Weather"],
    ["Fog Bank","Nature","Weather"],
    ["Squall Line","Nature","Weather"],
    ["Ice Pellets","Nature","Weather"],
    ["Pressure Map","Nature","Weather"],
    ["Rain Shadow","Nature","Weather"],
    ["Solar Halo","Nature","Weather"],
    ["Lightning Rod","Nature","Weather"],
    ["Cirrus","Nature","Weather"],
    ["Winter Solstice","Nature","Weather"],
    ["Sirocco","Nature","Weather"],
    ["Gale Flags","Nature","Weather"],
    ["Heat Lightning","Nature","Weather"],
    ["Polar Veil","Nature","Weather"],
    ["Freezing Point","Nature","Weather"],
    ["Morning Dew","Nature","Weather"],
    ["Cloud Ladder","Nature","Weather"],
    ["Ball Lightning","Nature","Weather"],
    ["After Rain","Nature","Weather"],
    ["Vaulted Ceiling","Geometric","Architecture"],
    ["City Blocks","Geometric","Architecture"],
    ["Drawn Blueprint","Geometric","Architecture"],
    ["Venetian Blinds","Geometric","Architecture"],
    ["Stained Glass","Geometric","Architecture"],
    ["Step Pyramid","Geometric","Architecture"],
    ["Rotating Atrium","Geometric","Architecture"],
    ["Cable Bridge","Geometric","Architecture"],
    ["Scaffolding","Geometric","Architecture"],
    ["Hour Tower","Geometric","Architecture"],
    ["Marble Floor","Geometric","Architecture"],
    ["Sliding Doors","Geometric","Architecture"],
    ["Beacon Tower","Geometric","Architecture"],
    ["Spiral Stairwell","Geometric","Architecture"],
    ["Fountain Plaza","Geometric","Architecture"],
    ["Roofline","Geometric","Architecture"],
    ["Portcullis","Geometric","Architecture"],
    ["Bricklayer","Geometric","Architecture"],
    ["Flying Buttress","Geometric","Architecture"],
    ["Neon Arcade","Geometric","Architecture"],
    ["Lift Shaft","Geometric","Architecture"],
    ["Window Washer","Geometric","Architecture"],
    ["Cathedral Rose","Geometric","Architecture"],
    ["Mirror Hall","Geometric","Architecture"],
    ["City Limits","Geometric","Architecture"],
    ["Firefly Meadow","Organic","Living world"],
    ["Jellyfish","Organic","Living world"],
    ["Leopard Spots","Organic","Living world"],
    ["Turtle Shell","Organic","Living world"],
    ["Caterpillar","Organic","Living world"],
    ["Fire Coral","Organic","Living world"],
    ["Fern Fronds","Organic","Living world"],
    ["Butterfly Wings","Organic","Living world"],
    ["Mitosis","Organic","Living world"],
    ["Sea Urchin","Organic","Living world"],
    ["Dandelion","Organic","Living world"],
    ["Fish School","Organic","Living world"],
    ["Tree Canopy","Organic","Living world"],
    ["Root Network","Organic","Living world"],
    ["Mushroom Ring","Organic","Living world"],
    ["Nautilus","Organic","Living world"],
    ["Water Strider","Organic","Living world"],
    ["Venus Flytrap","Organic","Living world"],
    ["Cicada","Organic","Living world"],
    ["Orchid","Organic","Living world"],
    ["Flock","Organic","Living world"],
    ["Dragon Scales","Organic","Living world"],
    ["Biolume Trail","Organic","Living world"],
    ["Seeds in Wind","Organic","Living world"],
    ["Leaf Veins","Organic","Living world"],
    ["Binary Suns","Cinematic","Deep space"],
    ["Black Hole","Cinematic","Deep space"],
    ["Planet Rings","Cinematic","Deep space"],
    ["Lunar Phases","Cinematic","Deep space"],
    ["Asteroid Belt","Cinematic","Deep space"],
    ["Radio Pulsar","Cinematic","Deep space"],
    ["Nebula Nursery","Cinematic","Deep space"],
    ["Escape Velocity","Cinematic","Deep space"],
    ["Doppler Shift","Cinematic","Deep space"],
    ["Satellite Array","Cinematic","Deep space"],
    ["Red Giant","Cinematic","Deep space"],
    ["Star Atlas","Cinematic","Deep space"],
    ["Solar Wind","Cinematic","Deep space"],
    ["Gravity Lens","Cinematic","Deep space"],
    ["Meteor Crater","Cinematic","Deep space"],
    ["Orbital Dock","Cinematic","Deep space"],
    ["Space Elevator","Cinematic","Deep space"],
    ["Vacuum Collapse","Cinematic","Deep space"],
    ["Pulsing Quasar","Cinematic","Deep space"],
    ["Solar Sail","Cinematic","Deep space"],
    ["Stellar Drift","Cinematic","Deep space"],
    ["Constellation Lines","Cinematic","Deep space"],
    ["Moonrise","Cinematic","Deep space"],
    ["Cosmic Strings","Cinematic","Deep space"],
    ["Supercluster","Cinematic","Deep space"],
    ["Pulse Heart","Geometric","Pixel art"],
    ["Smiley","Geometric","Pixel art"],
    ["Sailing Boat","Geometric","Pixel art"],
    ["Neon Bolt","Geometric","Pixel art"],
    ["Music Notes","Geometric","Pixel art"],
    ["Floating Crown","Geometric","Pixel art"],
    ["Orbiting Cross","Geometric","Pixel art"],
    ["Countdown","Geometric","Pixel art"],
    ["Signal Bars","Geometric","Pixel art"],
    ["Mail Drop","Geometric","Pixel art"],
    ["Rocket Launch","Geometric","Pixel art"],
    ["Chess Castle","Geometric","Pixel art"],
    ["Laser Sight","Geometric","Pixel art"],
    ["Running Man","Geometric","Pixel art"],
    ["Rain Umbrella","Geometric","Pixel art"],
    ["Night Owl","Geometric","Pixel art"],
    ["Cactus Sunset","Geometric","Pixel art"],
    ["Butterfly Icon","Geometric","Pixel art"],
    ["Power Button","Geometric","Pixel art"],
    ["Stopwatch","Geometric","Pixel art"],
    ["Rail Crossing","Geometric","Pixel art"],
    ["Peace Flag","Geometric","Pixel art"],
    ["Arc Lamp","Geometric","Pixel art"],
    ["Safe Lock","Geometric","Pixel art"],
    ["Direction Sign","Geometric","Pixel art"],
    ["Binary Carry","Geometric","Digital"],
    ["Gray Code","Geometric","Digital"],
    ["Logic Gates","Geometric","Digital"],
    ["Bit Rotation","Geometric","Digital"],
    ["Disk Activity","Geometric","Digital"],
    ["Shift Register","Geometric","Digital"],
    ["Data Bus","Geometric","Digital"],
    ["Tetris Rain","Geometric","Digital"],
    ["Parity Error","Geometric","Digital"],
    ["Circuit Trace","Geometric","Digital"],
    ["CPU Load","Geometric","Digital"],
    ["Packet Loss","Geometric","Digital"],
    ["Buffer Fill","Geometric","Digital"],
    ["Scanline Tear","Geometric","Digital"],
    ["Binary Tree","Geometric","Digital"],
    ["Morse Lamp","Geometric","Digital"],
    ["Prime Walk","Geometric","Digital"],
    ["Digital Clock","Geometric","Digital"],
    ["Crossword","Geometric","Digital"],
    ["Code Wheel","Geometric","Digital"],
    ["Type Queue","Geometric","Digital"],
    ["Frequency Comb","Geometric","Digital"],
    ["Clock Divider","Geometric","Digital"],
    ["Boot Sequence","Geometric","Digital"],
    ["Matrix Multiply","Geometric","Digital"],
    ["Bongo Pair","Rhythm","Percussion"],
    ["Snare Roll","Rhythm","Percussion"],
    ["Hi Hat","Rhythm","Percussion"],
    ["Footwork","Rhythm","Percussion"],
    ["Triplets","Rhythm","Percussion"],
    ["Waltz","Rhythm","Percussion"],
    ["Bass Cabinet","Rhythm","Percussion"],
    ["Pulse Ladder","Rhythm","Percussion"],
    ["Cymbal Crash","Rhythm","Percussion"],
    ["Floor Tom","Rhythm","Percussion"],
    ["Wood Block","Rhythm","Percussion"],
    ["Breakbeat","Rhythm","Percussion"],
    ["Four Corners","Rhythm","Percussion"],
    ["Swing Step","Rhythm","Percussion"],
    ["Drum Machine","Rhythm","Percussion"],
    ["Clap Back","Rhythm","Percussion"],
    ["Rim Shot","Rhythm","Percussion"],
    ["Polyrhythm","Rhythm","Percussion"],
    ["Crescendo","Rhythm","Percussion"],
    ["Echo Chamber","Rhythm","Percussion"],
    ["Synth Keys","Rhythm","Percussion"],
    ["Beat Compass","Rhythm","Percussion"],
    ["Timbales","Rhythm","Percussion"],
    ["Conga Line","Rhythm","Percussion"],
    ["Downbeat Drop","Rhythm","Percussion"],
    ["Reading Nook","Ambient","Quiet light"],
    ["Low Tide","Ambient","Quiet light"],
    ["Softbox","Ambient","Quiet light"],
    ["Porcelain","Ambient","Quiet light"],
    ["Ember Bed","Ambient","Quiet light"],
    ["Candle Window","Ambient","Quiet light"],
    ["Velour","Ambient","Quiet light"],
    ["Quiet Orbit","Ambient","Quiet light"],
    ["Soft Focus","Ambient","Quiet light"],
    ["Cloud Glass","Ambient","Quiet light"],
    ["Golden Hour","Ambient","Quiet light"],
    ["Paper Lantern","Ambient","Quiet light"],
    ["Frosted Pane","Ambient","Quiet light"],
    ["Edge Rest","Ambient","Quiet light"],
    ["Night Shift","Ambient","Quiet light"],
    ["Desk Lamp","Ambient","Quiet light"],
    ["Slow Shutter","Ambient","Quiet light"],
    ["Silk Fold","Ambient","Quiet light"],
    ["Clear Skies","Ambient","Quiet light"],
    ["Dusk Valley","Ambient","Quiet light"],
    ["Resting Pulse","Ambient","Quiet light"],
    ["Half Light","Ambient","Quiet light"],
    ["Shadow Play","Ambient","Quiet light"],
    ["Satin Bands","Ambient","Quiet light"],
    ["Warm Nest","Ambient","Quiet light"],
    ["Disco Ball","Party","Festival"],
    ["Glow Sticks","Party","Festival"],
    ["Champagne Pop","Party","Festival"],
    ["Bunting","Party","Festival"],
    ["Pinata","Party","Festival"],
    ["Party Cannon","Party","Festival"],
    ["Festival Arch","Party","Festival"],
    ["Laser Harp","Party","Festival"],
    ["Moving Heads","Party","Festival"],
    ["Crowd Wave","Party","Festival"],
    ["Carousel","Party","Festival"],
    ["Balloon Drop","Party","Festival"],
    ["Streamer Wall","Party","Festival"],
    ["Ticket Roll","Party","Festival"],
    ["Paper Stars","Party","Festival"],
    ["Jump Rope","Party","Festival"],
    ["Dazzle Maze","Party","Festival"],
    ["Ring Toss","Party","Festival"],
    ["Fairground","Party","Festival"],
    ["Sparklers","Party","Festival"],
    ["Mirror Floor","Party","Festival"],
    ["Carnival Lights","Party","Festival"],
    ["Spin Art","Party","Festival"],
    ["Bubble Machine","Party","Festival"],
    ["Grand Finale","Party","Festival"],
    ["Brick Breaker","Motion","Arcade"],
    ["Racing Line","Motion","Arcade"],
    ["Maze Runner","Motion","Arcade"],
    ["Dungeon Torches","Motion","Arcade"],
    ["Pixel Snake","Motion","Arcade"],
    ["Traffic Jam","Motion","Arcade"],
    ["Final Lap","Motion","Arcade"],
    ["Health Meter","Motion","Arcade"],
    ["Power Up","Motion","Arcade"],
    ["Treasure Map","Motion","Arcade"],
    ["Warp Pipes","Motion","Arcade"],
    ["Checkpoint","Motion","Arcade"],
    ["Coin Trail","Motion","Arcade"],
    ["Flight Path","Motion","Arcade"],
    ["Turbo Boost","Motion","Arcade"],
    ["Shield Wall","Motion","Arcade"],
    ["Asteroid Dodge","Motion","Arcade"],
    ["Platform Jump","Motion","Arcade"],
    ["Tunnel Vision","Motion","Arcade"],
    ["Speedometer","Motion","Arcade"],
    ["Combo Counter","Motion","Arcade"],
    ["Space Fleet","Motion","Arcade"],
    ["Target Practice","Motion","Arcade"],
    ["Lava Floor","Motion","Arcade"],
    ["Bonus Round","Motion","Arcade"],
    ["Key Comet","Reactive","Key response"],
    ["Shock Diamond","Reactive","Key response"],
    ["Type Bloom","Reactive","Key response"],
    ["Twin Portals","Reactive","Key response"],
    ["Ripple Box","Reactive","Key response"],
    ["Signal Flare","Reactive","Key response"],
    ["Chord Compass","Reactive","Key response"],
    ["Magnetic Keys","Reactive","Key response"],
    ["Pixel Debris","Reactive","Key response"],
    ["Type Fountain","Reactive","Key response"],
    ["Ripple Train","Reactive","Key response"],
    ["Key Prism","Reactive","Key response"],
    ["Trail Mix","Reactive","Key response"],
    ["Key Eclipse","Reactive","Key response"],
    ["Shock Fence","Reactive","Key response"],
    ["Fire Escape","Reactive","Key response"],
    ["Key Orbit","Reactive","Key response"],
    ["Deep Impact","Reactive","Key response"],
    ["Rainbow Bridge","Reactive","Key response"],
    ["Writing Desk","Reactive","Key response"],
    ["Stitch Line","Reactive","Key response"],
    ["Key Lattice","Reactive","Key response"],
    ["Corner Sparks","Reactive","Key response"],
    ["After Image","Reactive","Key response"],
    ["Chasing Shadows","Reactive","Key response"]
  ];
  for(const [name,category] of additions)catalog.push([name,category]);
  function description(id){return additions[id-expansionStart]?.[2]||''}
  const {sin,cos,PI,hypot,abs,min,max,floor,atan2}=Math, tau=PI*2;
  const wrap=x=>x-floor(x), wave=x=>.5+.5*cos(tau*x), tri=x=>abs(wrap(x)*2-1);
  const clamp=x=>min(1,max(0,x)), line=(x,w=.11)=>clamp(1-abs(x)/w);
  const hash=n=>wrap(sin(n*92.79+14.11)*4782.55);
  const arc=x=>wrap(x+.5)-.5;
  const history=new Map();
  function tap(i,now){
    const prev=history.get(i);
    history.delete(i);
    history.set(i,{now,heat:min(1,.35+(prev?prev.heat*Math.exp((prev.now-now)/2400):0))});
  }
  function release(i,now){
    const hit=history.get(i);
    if(hit)hit.now=now;
  }
  let sortStage=-1, sorted;
  function sortFrame(step,count){
    if(step===sortStage)return sorted;
    sortStage=step;
    sorted=Array.from({length:count},(_,i)=>(i*37+11)%count);
    for(let n=0;n<step;n++){
      for(let k=n%2;k<count-1;k+=2)
        if(sorted[k]>sorted[k+1])[sorted[k],sorted[k+1]]=[sorted[k+1],sorted[k]];
    }
    return sorted;
  }
  // Five-bit rows for the six physical rows of the Core75.
  const art={
    heart:[10,31,31,31,14,4],smile:[0,10,0,17,14,0],wink:[0,11,0,17,14,0],
    boat:[4,6,15,4,31,14],bolt:[6,12,31,6,12,8],note:[7,5,4,4,28,28],
    double:[31,17,17,17,27,27],crown:[21,31,31,14,31,0],plus:[4,4,31,4,4,0],
    mail:[31,17,27,21,17,31],rocket:[4,14,10,14,31,21],rook:[21,31,14,14,14,31],
    target:[14,17,21,21,17,14],run:[4,6,13,4,10,17],walk:[4,14,4,12,6,10],
    umbrella:[4,14,31,4,20,12],owl:[17,31,21,27,14,10],blink:[17,31,17,27,14,10],
    cactus:[4,20,21,15,4,14],openWing:[17,27,31,14,27,17],wing:[10,14,14,4,14,10],
    power:[4,21,21,17,17,14],cross:[17,10,4,4,10,17],peace:[14,21,21,31,21,14],
    bulb:[14,17,17,14,4,14],lock:[14,17,31,27,31,31],unlock:[7,1,31,27,31,31],
    left:[4,8,31,31,8,4],right:[4,2,31,31,2,4],
    0:[14,17,17,17,17,14],1:[4,12,4,4,4,14],2:[30,1,2,4,8,31],3:[30,1,14,1,1,30],
    4:[2,6,10,18,31,2],5:[31,16,30,1,1,30],6:[14,16,30,17,17,14],
    7:[31,1,2,4,8,8],8:[14,17,14,17,17,14],9:[14,17,17,15,1,14]
  };
  const W=wave,F=wrap,T=tri,H=hash,A=abs,L=line,D=hypot;
  let clock=new Date();
  function expanded(id,i,now,coords,rate,held,gradient){
    const x=coords[i][0]/224,y=(coords[i][1]-10)/50,X=x-.5,Y=y-.5;
    const r=D(X,Y),a=atan2(Y,X)/tau,e=max(A(X),A(Y)),border=+(e>.45);
    const c=Math.round(x*15),j=Math.round(y*5),d=(j+(j%2?1-x:x))/6;
    const t=now*.001*rate,u=t*.21,v=t*.43,f=F(t*.32),p=T(u),s=W(v),n=floor(t*4);
    const k=H(i+13),l=H(c+3),m=H(j+9);
    const B=(cx,cy,w)=>L(D(x-cx,(y-cy)*.61),w);
    const stamp=(name,cx,cy,width)=>{
      const column=floor(((x-cx)/width+.5)*5);
      const row=Math.round((y-cy+.5)*5);
      if(column<0||column>=5||row<0||row>=6)return 0;
      return (art[name][row]>>(4-column))&1;
    };
    const digit=stamp;
    if(id===167&&i===0)clock=new Date();
    let light=0,hue=0;
    if(id<275){
      switch(id){
      case 0: // Newton Cradle
        light=B(.16-.14*max(0,sin(4*t)),.55,.15)+B(.84+.14*max(0,-sin(4*t)),.55,.15)+L(Y,.18)*L(X,.4)*W(x*6); hue=x; break;
      case 1: // Escalator
        light=L(arc(x*.7-y*.4-u),.16)*(.4+.6*W(c/2+j/2)); hue=d+u; break;
      case 2: // Relay Race
        light=L(arc(d-u),.05)+.45*L(arc(d-u+.2),.14); hue=j/6; break;
      case 3: // Magnetic Coupling
        light=B(p,s,.25)+B(1-p,1-s,.22)+L(Y-X*sin(t*3),.055); hue=x+y; break;
      case 4: // Jet Slalom
        light=B(f,.5+.36*sin(f*14),.18)+.38*L(Y-.36*sin(x*14),.16); hue=x-f; break;
      case 5: // Drawstring
        light=L(A(X)-.5*T(u+y*.36),.1); hue=y+u; break;
      case 6: // Rush Hour
        light=F((j%2?x:-x)*1.6+t*(.3+m))**4; hue=m+x*.2; break;
      case 7: // Chain Drive
        light=L(arc(a+u),.14)*L(e-.46,.13)+.4*W(12*a+3*t)*L(e-.33,.09); hue=a; break;
      case 8: // Moving Walkway
        light=W(floor(x*8)*.17-u)*(.3+.7*L(Y,.45)); hue=x-u; break;
      case 9: // Bungee
        light=B(.5,1-A(sin(t*3))**.55,.22)+L(X,.04)*+(y<1-A(sin(t*3))**.55)*.45; hue=y*.5+v; break;
      case 10: // Air Hockey
        light=B(T(v),T(t*.71),.17)+L(A(X)-.46,.08)*L(y-T(t*.71),.35); hue=x*.7+p*.3; break;
      case 11: // Follow the Leader
        light=B(p,s,.22)+.65*B(T(u-.08),W(v-.15),.16)+.4*B(T(u-.16),W(v-.3),.13); hue=r+f; break;
      case 12: // Scissor Lift
        light=L(A(Y)-A(X)*1.7*s,.12)+L(A(Y)-.48*s,.07); hue=y+s*.4; break;
      case 13: // Double Dutch
        light=L(Y-.46*cos(3*t)*sin(x*PI),.12)+L(Y-.36*sin(3*t)*sin(x*PI),.12); hue=x+s; break;
      case 14: // Boomerang
        light=L(A(X)-.28*A(Y)-.35*p,.11)*(.3+.7*y); hue=x+v; break;
      case 15: // Centrifuge
        light=L(r-.18-.36*F(u),.14)*W(3*a-t*2)+.3*W(8*a+u); hue=r+v; break;
      case 16: // Bottle Rocket
        light=B(H(floor(t)),(1-F(t))**2,.2)+L(y,.2)*F(t)**4; hue=y*.3+t; break;
      case 17: // Falling Dominos
        light=L(y-F(v-x*.62)**3,.24)*F(v-x*.62); hue=x; break;
      case 18: // Turnstile
        light=L(X*cos(t*2)+Y*sin(t*2),.075)*L(r-.27,.32)+L(r,.1); hue=a+u; break;
      case 19: // Coil Spring
        light=L(Y-.38*sin(6.28*x*(2+4*s)),.18); hue=x+f; break;
      case 20: // Piston Bank
        light=+(y>W(u+c*.15))*(.38+.62*W(2*x-v)); hue=l*.35+y*.54; break;
      case 21: // Catapult
        light=B(f,1-3.7*f*(1-f),.2)+.3*L(y-1+3.7*x*(1-x),.1); hue=x*.83; break;
      case 22: // Paper Fan
        light=+(A(X)<(.12+.65*s)*(1-y))*W(atan2(1-y,X)*1.6+u); hue=x+.4*y; break;
      case 23: // Skipping Stones
        light=B(f,.85-A(sin(f*12))*(1-f),.17)+L(y-.86,.16)*W(x*5-2*v)*.45; hue=x-y; break;
      case 24: // Pendulum Choir
        light=L(y-.52-.46*sin(t*(1.7+x)),.21); hue=x+u; break;
      case 25: // Cloudburst
        light=L(y-.16,.33)*W(x-u)+F(l+.83*t-y*.52)**9; hue=l+y*.4; break;
      case 26: // Distant Thunder
        light=(.15+.4*W(x-u))*L(y,.6)+H(floor(t*3))**9*L(x-H(floor(t*3)+7),.29); hue=.76+.18*y; break;
      case 27: // Cyclone Eye
        light=L(r-.25,.24)*W(a*3+r*4+v)+.4*L(r-.38,.12); hue=r+.3; break;
      case 28: // Wind Shear
        light=W(x+sin(y*4+t)*.46+u)*F(y+v); hue=x+y*.45; break;
      case 29: // Diamond Hail
        light=B(l,T(v+l),.24)+W(c*.5)*L(F(y+t+l)-.13,.14); hue=l; break;
      case 30: // Storm Front
        light=L(x-p+.16*cos(y*9+t),.2)+.3*+(x>p)*W(k+t); hue=x*.4+.6; break;
      case 31: // Sun Pillar
        light=L(X,.15)*(.6+.4*W(y-u))+L(y-.66,.12)*s; hue=.23*y; break;
      case 32: // Fog Bank
        light=.12+.85*W(y*.55+u*.24+.13*cos(11*x+t*.3))**3; hue=y*.53+p*.2; break;
      case 33: // Squall Line
        light=F(x*.62-y+u)**5*(.46+.54*H(c+n)); hue=y*.6+u; break;
      case 34: // Ice Pellets
        light=L(arc(y*.86+l+t*.54),.09)+.38*L(y-1,.18)*W(l+t*2); hue=.54+l*.18; break;
      case 35: // Pressure Map
        light=L(arc(2*D(X+.25*sin(t),Y*.7)-.25*sin(y*5-t)),.13); hue=r+u; break;
      case 36: // Rain Shadow
        light=F(l+v-y*.55)**3*+(y<.92-.7*L(x-p,.36)); hue=l+x; break;
      case 37: // Solar Halo
        light=L(D(X,Y+.15)-.35,.09)*(.68+.32*W(6*a-u))+.27*W(y+u); hue=r*.7; break;
      case 38: // Lightning Rod
        light=L(X,.06)*+(y>.4)+L(X-.18*sin(17*y+n),.09)*+(y<=.4)*H(n)**3; hue=.66+k*.19; break;
      case 39: // Cirrus
        light=W(3*y+x*.51+sin(x*4+t)*.18-u)**2*(1-.7*y); hue=y*.5; break;
      case 40: // Winter Solstice
        light=B(.5+.42*sin(t*.28),.61-.33*cos(t*.28),.32)+.18*L(y-.65,.3); hue=y*.25+u*.3; break;
      case 41: // Sirocco
        light=W(x-u+sin(3*y+x*7-t)*.22)*(.25+.75*F(y*3+v+k*.1)); hue=x*.2+y*.23; break;
      case 42: // Gale Flags
        light=+(x<.1)+L(Y-.16*sin(14*x-t*5),.32)*+(x>.1)*W(x*2-v); hue=x-u; break;
      case 43: // Heat Lightning
        light=H(floor(x*5)+n*8)**5*L(y-.78,.28)+.16*W(x+u); hue=.06+.16*k; break;
      case 44: // Polar Veil
        light=W(2*x+sin(u*5+y)*.45)*L(y-.42-.27*sin(7*x+t),.4); hue=.28+.5*x+u*.2; break;
      case 45: // Freezing Point
        light=+(x+k*.16<f)*(.38+.62*W(5*x+y+u))+L(x-f,.09); hue=x+f*.2; break;
      case 46: // Morning Dew
        light=H(i+3)**5*W(t*.15+k)+L(y-.8,.2)*.4*W(x-u); hue=k*.34+.45; break;
      case 47: // Cloud Ladder
        light=L(y-.18-floor(5*x)*.15-.12*sin(2*t+c),.16)*W(x+u); hue=x+y; break;
      case 48: // Ball Lightning
        light=B(.52+.32*sin(2*t),.45+.17*sin(4*t),.25)+.4*L(r-.32,.07)*H(i+n); hue=k+u; break;
      case 49: // After Rain
        light=L(D(X,1-y)-.57-.12*p,.18)+.2*F(l+v-y*.34)**4; hue=D(X,1-y)*2.8; break;
      case 50: // Vaulted Ceiling
        light=L(y-.52*A(sin(3*PI*x))-.2*p,.14); hue=x+u; break;
      case 51: // City Blocks
        light=+(y>.95-.8*l)*(.25+.75*H(i+floor(u*4))); hue=l; break;
      case 52: // Drawn Blueprint
        light=+(x<f)*max(W(4*x)**6,W(3*y)**6)+L(x-f,.04); hue=d; break;
      case 53: // Venetian Blinds
        light=+(F(1.48*y+x*.09)<s)*(.35+.65*y); hue=j/6; break;
      case 54: // Stained Glass
        light=.42+.58*W(H(floor(x*6)+floor(y*4)*7)-u); hue=H(floor(x*6)+floor(y*4)*7); break;
      case 55: // Step Pyramid
        light=L(A(X)-.085*floor(y*6),.1)+.4*+(A(X)<.4*y)*W(y-v); hue=A(X)+p*.45; break;
      case 56: // Rotating Atrium
        light=L(max(A(X*cos(t)-Y*sin(t)),A(X*sin(t)+Y*cos(t)))-.34,.095); hue=a+t*.15; break;
      case 57: // Cable Bridge
        light=L(y-.16-.64*sin(x*PI),.12)+.5*W(8*x+v)*+(y<.8)*+(y>.16+.64*sin(x*PI)); hue=x-u; break;
      case 58: // Scaffolding
        light=+(c%4===0)*W(y+u)+L(arc(x*2-y-v),.09); hue=c/16; break;
      case 59: // Hour Tower
        light=L(X,.13)*(.2+.8*+(y<1-f))+L(D(X,y-.23)-.19,.09); hue=y; break;
      case 60: // Marble Floor
        light=W(x*3+y+.22*sin(y*13+sin(7*x+t)))**3+.12; hue=x+y+u; break;
      case 61: // Sliding Doors
        light=L(A(X)-.4*s,.08)+.25*+(A(X)>.4*s); hue=Y+p; break;
      case 62: // Beacon Tower
        light=L(X,.06)*+(y>.2)+L(Y+.3-X*cos(3*t),.13)*+(X*sin(3*t)>0); hue=x*.5+f; break;
      case 63: // Spiral Stairwell
        light=W(floor(12*a)*.12+r*.8+v)**3; hue=floor(12*a)/12; break;
      case 64: // Fountain Plaza
        light=L(A(X)-.12-.18*y*y,.08)*F(v-y)**2+L(y-.9,.14)*W(r+v); hue=Y+f; break;
      case 65: // Roofline
        light=L(y-.28*T(x*3)-.25-.18*cos(t),.15); hue=T(x*3)+u; break;
      case 66: // Portcullis
        light=+(y<p)*max(W(7*x)**2,W(3*y)**4); hue=y*.62+x*.25; break;
      case 67: // Bricklayer
        light=+(F((j%2?1-x:x)+.13*j)<f)*(.45+.55*W(x*4+.5*j)); hue=j*.12; break;
      case 68: // Flying Buttress
        light=L(A(X)-.44*(1-y)**2,.12)*(.3+.7*W(y+v)); hue=x+y; break;
      case 69: // Neon Arcade
        light=L(arc((A(X)+.7*A(Y))*3-u),.13)*(.5+.5*W(a*4)); hue=a+f; break;
      case 70: // Lift Shaft
        light=L(x-.25,.09)*L(y-p,.25)+L(x-.75,.09)*L(y-1+p,.25)+.12*border; hue=y*.45+x*.4; break;
      case 71: // Window Washer
        light=L(Y,.16)*L(X,.24)+L(x-T(v),.08)*+(j%2===0); hue=x+l; break;
      case 72: // Cathedral Rose
        light=L(r-.15-.25*A(cos(a*18.85)),.1)*(.5+.5*W(a+t*.14)); hue=a*3; break;
      case 73: // Mirror Hall
        light=W(1/(A(X)+.17)+u)*L(Y,.6); hue=A(X)*2+v; break;
      case 74: // City Limits
        light=L(y-.15-.68*H(floor(x*9-u)),.18)+.3*L(y-1,.2)*F(x+v); hue=l+u; break;
      case 75: // Firefly Meadow
        light=W(k+t*(.18+k*.2))**9*(.28+.72*y)+.12*y; hue=.14+k*.25; break;
      case 76: // Jellyfish
        light=B(p,.28,.25)+L(X-.31*cos(6.28*u)+.08*sin(y*9+t*3),.18)*+(y>.3)*W(x*8); hue=y+u; break;
      case 77: // Leopard Spots
        light=L(D(arc(x*3+u),arc(y*2+.15*sin(t+x*7)))-.31,.18); hue=k*.12+x*.3; break;
      case 78: // Turtle Shell
        light=L(arc(max(A(X),A(Y)*.7+A(X)*.5)*4),.21)*W(a*3+u); hue=r; break;
      case 79: // Caterpillar
        light=L(y-.5-.12*sin(c+t*3),.21)*L(arc(x-u),.27)*(.3+.7*W(x*7)); hue=x*2-u; break;
      case 80: // Fire Coral
        light=+(y>.35+.22*cos(9*x+t)+.22*H(c))*W(x*4+y*.53-u); hue=.17*x+k*.08; break;
      case 81: // Fern Fronds
        light=L(A(X)-.34*F(y*2+u),.12)+.38*L(X,.07); hue=y*.42+.16; break;
      case 82: // Butterfly Wings
        light=L(r-.34+.21*cos(12.56*a),.2)*W(X*s+y*.5); hue=A(X)*1.7; break;
      case 83: // Mitosis
        light=L(D(A(X)-.27*p,Y*.52)-.19,.11)+.25*B(.5,.5,.38)*(1-p); hue=a*.4+u; break;
      case 84: // Sea Urchin
        light=L(r,.56)*W(11*a+.2*sin(t*3+r*7))**2; hue=r+u; break;
      case 85: // Dandelion
        light=L(r-.44*f,.12)*H(i+1)+.45*L(r,.19)*(1-f); hue=k*.25+r; break;
      case 86: // Fish School
        light=B(f,.4,.17)+B(F(f-.13),.64,.14)+B(F(f-.24),.22,.12)+B(F(f-.27),.48,.12); hue=l+f; break;
      case 87: // Tree Canopy
        light=W(x+.15*sin(t*2+j))*+(y<.6+.2*H(c))+L(X,.07)*+(y>.5); hue=y*.35+p*.16; break;
      case 88: // Root Network
        light=L(A(X)-.28*y-.08*sin(17*y+t),.085)+L(X,.045)*F(v-y); hue=A(X)+v; break;
      case 89: // Mushroom Ring
        light=L(r-.38,.11)*H(floor(16*a)+floor(u*3))+.25*B(.5,.5,.22); hue=a*2+u; break;
      case 90: // Nautilus
        light=L(arc(a-.48*Math.log(r+.02)+u),.12); hue=r*1.7; break;
      case 91: // Water Strider
        light=L(D(A(X)-.26,A(Y)-.23)-F(t*.53)*.32,.095); hue=X+Y+v; break;
      case 92: // Venus Flytrap
        light=L(A(Y)-.45*x*s,.1)*(.4+.6*W(x*7)); hue=x+t*.05; break;
      case 93: // Cicada
        light=B(.5,.5,.19)+L(Y,.28)*W(7*x+t*2)*L(A(X)-.23,.21); hue=r*.72; break;
      case 94: // Orchid
        light=L(r-.28-.19*cos(5*a*tau)*p,.17)*(.4+.6*W(a*2)); hue=a*.64+s*.3; break;
      case 95: // Flock
        light=L(y-.2-.8*A(x-f),.15)*H(c+5)+B(f,.2,.13); hue=x-u; break;
      case 96: // Dragon Scales
        light=W(3*x+j*.5+v)*F(y*.8+u+.15*cos(c)); hue=x-j*.13; break;
      case 97: // Biolume Trail
        light=F(x-u)**4*L(y-.53-.26*sin(9*x-2*t),.21)*(.45+.55*k); hue=.4+.29*x; break;
      case 98: // Seeds in Wind
        light=L(F(y+v*l)-.4,.19)*L(arc(x-u),.42); hue=l+.31*y; break;
      case 99: // Leaf Veins
        light=L(Y,.08)+L(arc(A(Y)*1.7-x*2),.2)*W(x-v); hue=y*.28+x*.19; break;
      case 100: // Binary Suns
        light=B(.5+.26*cos(t),.5+.36*sin(t),.23)+B(.5-.26*cos(t),.5-.36*sin(t),.14); hue=x*.55+y*.2; break;
      case 101: // Black Hole
        light=L(r-.26,.14)*W(2*a+v+r*4)+.3*+(r>.28)*W(10*r-u); hue=r+a; break;
      case 102: // Planet Rings
        light=L(D(X,Y*2.8+X)-.4,.12)+B(.5,.5,.19)*(.55+.45*s); hue=r+.16*p; break;
      case 103: // Lunar Phases
        light=L(D(A(X)-.265,Y*.58),.25)*(.12+.88*clamp(.5+sin(t)*X*4+Y*.85)); hue=r+.53; break;
      case 104: // Asteroid Belt
        light=L(Y+.65*X,.24)*H(floor(x*21-t*5)+j*32); hue=d+.4; break;
      case 105: // Radio Pulsar
        light=W(2*a+v)**15+.35*W(r*5-u)*L(r,.41); hue=a+f; break;
      case 106: // Nebula Nursery
        light=W(r*1.7+.36*sin(11*x+t)+.12*cos(y*17))*H(i)**.4; hue=x+.37*sin(8*y+u); break;
      case 107: // Escape Velocity
        light=L(arc(r*r*3-v),.11)*H(floor(a*25)+1); hue=a*4+r; break;
      case 108: // Doppler Shift
        light=W(4*D(x-p,Y)+x*2-v)**5; hue=x-p; break;
      case 109: // Satellite Array
        light=W(floor(a*8)*.25-u)*L(r-.4,.18)*W(r*6); hue=a+u; break;
      case 110: // Red Giant
        light=L(r,.19+.57*F(t*.14))**.48; hue=.12+r*.25; break;
      case 111: // Star Atlas
        light=H(i+11)**7*(.6+.4*W(k+t*.45))+.22*L(y-p,.07); hue=k; break;
      case 112: // Solar Wind
        light=F(x+.12*sin(9*y+u)-v)**3*(.48+.52*W(4*y+t*.3)); hue=y*.25+u; break;
      case 113: // Gravity Lens
        light=W(x*2+X/(r+.09)+u)*W(y+Y/(r+.1)); hue=a+r; break;
      case 114: // Meteor Crater
        light=L(r-.4*F(u),.1)*W(a*4-t)+L(D(X+.16,Y)-.21,.12)*F(-v)**3; hue=r*.5+u; break;
      case 115: // Orbital Dock
        light=L(r-.44,.065)*+(A(arc(a-u))>.1)+B(.5+.38*cos(tau*u),.5+.38*sin(tau*u),.14); hue=r+v; break;
      case 116: // Space Elevator
        light=L(X,.04)*.35+L(arc(y+v),.18)*L(X,.23)+L(y,.07)*W(x+t); hue=y; break;
      case 117: // Vacuum Collapse
        light=+(r<.71*(1-f))*W(1.8*a+f); hue=r+f; break;
      case 118: // Pulsing Quasar
        light=L(Y,.12)*W(3*x+u)+L(X,.12)*W(2*y-u)+B(.5,.5,.2)*s; hue=A(X)+s; break;
      case 119: // Solar Sail
        light=L(A(X)+.6*A(Y)-.22-.17*p,.09)+.2*W(x-.5*y+t*.1); hue=x+y; break;
      case 120: // Stellar Drift
        light=F(d+k*.19+u)**11*H(i+4); hue=k+u; break;
      case 121: // Constellation Lines
        light=L(arc(.28*sin(x*14)+y*.71+.24),.06)*W(x-u)+H(i+2)**12; hue=x*.72; break;
      case 122: // Moonrise
        light=L(D(X,y-1+f)-.26,.12)*+(y<.83)+L(y-.82,.12)*s; hue=y*.25+.2*f; break;
      case 123: // Cosmic Strings
        light=L(arc(x*2.4+sin(y*3+t)*.35),.12)*W(v-y)+L(Y+.12*cos(x*25+t),.11); hue=x+f; break;
      case 124: // Supercluster
        light=H(floor(x*7+u)*7+j)**4*W(y-u)+W(d*4+t*.25)**12; hue=d*2; break;
      case 125: // Pulse Heart
        light=stamp('heart',p*.15+.43,.5,.65+.27*W(t*1.4)**3); hue=.98-y*.14; break;
      case 126: // Smiley
        light=stamp(F(u)<.14?'wink':'smile',.5,.5+.05*sin(4*t),.8); hue=x*.25; break;
      case 127: // Sailing Boat
        light=stamp('boat',F(u)*1.44-.22,.42+.06*sin(t*4),.52)+.43*L(y-1,.12)*W(x*4-u); hue=y*.6; break;
      case 128: // Neon Bolt
        light=stamp('bolt',.5,.5,.62)*(.25+.75*W(v)**3)+.12*F(v); hue=y*.29; break;
      case 129: // Music Notes
        light=stamp('note',.24,.59-.18*s,.47)+stamp('double',.73,.35+.19*s,.48); hue=x+y*.4; break;
      case 130: // Floating Crown
        light=stamp('crown',.5,.52+.08*sin(3*t),.75)*(.6+.4*W(x-u)); hue=x*.2; break;
      case 131: // Orbiting Cross
        light=stamp('plus',.5+.29*cos(t),.5+.19*sin(t),.37)+.15*L(r-.32,.1); hue=a+v; break;
      case 132: // Countdown
        light=digit((9-floor(t)%10),.5,.5,.61)*(.5+.5*F(-t)); hue=floor(t)*.15; break;
      case 133: // Signal Bars
        light=+(x>.15&&x<.85&&F(x*7)>.19&&1-y<x&&x<s+.12); hue=x*.33; break;
      case 134: // Mail Drop
        light=stamp('mail',.5,T(u)*.62+.19,.56)*(.45+.55*W(v)); hue=x*.45; break;
      case 135: // Rocket Launch
        light=stamp('rocket',.5,1.3-1.6*f,.46)+L(X,.08)*+(y>1.48-1.6*f)*H(i+n); hue=y+.3; break;
      case 136: // Chess Castle
        light=stamp('rook',.26+.48*floor(F(u)*3)/2,.5,.5)+.14*((j+c)%2); hue=d; break;
      case 137: // Laser Sight
        light=stamp('target',p*.63+.19,s*.51+.25,.44)+L(y-s,.04)*.35; hue=x-u; break;
      case 138: // Running Man
        light=stamp(n%2?'run':'walk',F(u)*1.32-.16,.5,.4); hue=x+u; break;
      case 139: // Rain Umbrella
        light=stamp('umbrella',.5,.53,.64)+.6*F(l-y+v)**7*+(y<.3||A(X)>.32); hue=y-v; break;
      case 140: // Night Owl
        light=stamp(F(t*.65)<.22?'blink':'owl',.5,.5,.69)*(.65+.35*W(x+t*.12)); hue=x*.55; break;
      case 141: // Cactus Sunset
        light=stamp('cactus',.28,.5,.4)+B(.73,f,.21); hue=x*.37; break;
      case 142: // Butterfly Icon
        light=stamp(n%2?'openWing':'wing',.5+.19*sin(t),.5+.1*cos(2*t),.58); hue=A(X)+v; break;
      case 143: // Power Button
        light=stamp('power',.5,.5,.67)*(.18+.82*s)+.15*border; hue=p*.83; break;
      case 144: // Stopwatch
        light=digit(floor(t/10)%6,.31,.5,.33)+digit(floor(t)%10,.69,.5,.33)+L(X,.04)*+(j===2||j===4)*W(t); hue=x; break;
      case 145: // Rail Crossing
        light=stamp('cross',.5,.5,.45)+B(.15,.5,.16)*s+B(.85,.5,.16)*(1-s); hue=x*.4; break;
      case 146: // Peace Flag
        light=stamp('peace',.5,.5+.17*sin(x*7+t),.6)*(.77+.23*W(x-v)); hue=y+u; break;
      case 147: // Arc Lamp
        light=stamp('bulb',.5,.5,.49)*(.4+.6*s)+L(r-.42,.14)*W(7*a)*s; hue=r*.38; break;
      case 148: // Safe Lock
        light=stamp(p<.5?'lock':'unlock',.5,.5,.58); hue=p*.55; break;
      case 149: // Direction Sign
        light=stamp(n%4<2?'left':'right',.5,.5,.75)*F(v)*.85+.1; hue=x+u; break;
      case 150: // Binary Carry
        light=((n+c)>>j)&1; hue=c/16; break;
      case 151: // Gray Code
        light=((n^(n>>1))>>(i%12))&1; hue=i*.09; break;
      case 152: // Logic Gates
        light=+(((c^n)&7)===j)+.26*+((c&j)>0); hue=x+v; break;
      case 153: // Bit Rotation
        light=((0x9523>>((i+n)%16))&1)*W(y+u); hue=d; break;
      case 154: // Disk Activity
        light=+(H(13*floor(i/5)+n)>.61)*F(-t*4); hue=floor(i/5)*.17; break;
      case 155: // Shift Register
        light=+(H(i-n)>.55)*(.6+.4*W(d+v)); hue=F((i-n)/11); break;
      case 156: // Data Bus
        light=+(j===n%6)*F(x*3-v)**2+.38*+(c===(n*3)%16); hue=l; break;
      case 157: // Tetris Rain
        light=+(j>=6-floor(6*l*f))+.7*+(j===floor(6*F(v+l))&&c%3===0); hue=l-f; break;
      case 158: // Parity Error
        light=+((j+c)%2===0)*.26+L(x-H(n),.04)*+(j===n%6)+L(y-H(n+2),.12)*.6; hue=k+u; break;
      case 159: // Circuit Trace
        light=L(arc(d-u),.17)*+((j%2===0)||(c%5===0)); hue=d-u; break;
      case 160: // CPU Load
        light=+(x<H(j+floor(t*2)*7))*(.5+.5*x); hue=x*.4; break;
      case 161: // Packet Loss
        light=F(x*2-v+j*.16)**4*+(H(c+n)>.32); hue=m; break;
      case 162: // Buffer Fill
        light=+(i%10<=n%10)*(.28+.72*W(floor(i/10)*.11-u)); hue=floor(i/10)*.09; break;
      case 163: // Scanline Tear
        light=W(x+.18*+(y>f)+u)**4+.38*L(y-f,.08); hue=x+y*.35; break;
      case 164: // Binary Tree
        light=+((c%(2**max(0,4-j)))===0)*W(y-u); hue=j*.15; break;
      case 165: // Morse Lamp
        light=+('10101000111011101110001010100000'[(floor(t*7)+c)%32])*L(Y,.52); hue=x*.22; break;
      case 166: // Prime Walk
        light=+([2,3,5,7,11,13,17,19,23,29].includes((i+n)%30)); hue=k+u; break;
      case 167: // Digital Clock
        light=digit(floor(clock.getHours()/10),.11,.5,.22)+digit(clock.getHours()%10,.35,.5,.22)+digit(floor(clock.getMinutes()/10),.64,.5,.22)+digit(clock.getMinutes()%10,.88,.5,.22)+L(X,.09)*W(t); hue=x+y*.1; break;
      case 168: // Crossword
        light=+(H(j*24+c)>.3)*L(arc(x+y*.37-u),.26); hue=m; break;
      case 169: // Code Wheel
        light=((n>>floor(F(a)*6))&1)*L(r-.38,.19); hue=a; break;
      case 170: // Type Queue
        light=+(c===floor(F(d+u)*16))*W(y-u)+L(arc(d+u),.055); hue=y+.1; break;
      case 171: // Frequency Comb
        light=+(c%(2+floor(4*p))===0)*(.4+.6*W(y+v)); hue=x; break;
      case 172: // Clock Divider
        light=W(t/(2**j))**4; hue=j*.14; break;
      case 173: // Boot Sequence
        light=+(j<=floor(6*f))*H(i+1)+.45*L(y-f,.1); hue=F(d+f); break;
      case 174: // Matrix Multiply
        light=+(((c+1)*(j+1)+n)%11<3); hue=((c+1)*(j+1))*.06; break;
      case 175: // Bongo Pair
        light=B(.24,.5,.41)*F(-t*1.5)**3+B(.76,.5,.41)*F(.5-t*1.5)**2; hue=x; break;
      case 176: // Snare Roll
        light=H(i+n)**2*F(t*3)**2+L(Y,.1)*W(3*t); hue=k+v; break;
      case 177: // Hi Hat
        light=W(t*2.5)**6*L(y,.31)+W(t*1.25)**3*L(y-1,.25); hue=x-u; break;
      case 178: // Footwork
        light=L(x-H(n),.15)*L(y-+(n%2===0),.42)*F(-t*4); hue=n*.13; break;
      case 179: // Triplets
        light=F(t*1.25+floor(x*2.99)/3)**4; hue=x+.33; break;
      case 180: // Waltz
        light=L(arc(a-floor(3*F(t*.51))/3),.16)*(.43+.57*W(t*1.53)); hue=a; break;
      case 181: // Bass Cabinet
        light=L(D(A(X)-.26,Y*.67)-.23*W(t*1.25),.14); hue=s*.46; break;
      case 182: // Pulse Ladder
        light=L(y-F(t*.7),.17)*+(c%2===0)+L(y-F(.5+t*.7),.17)*+(c%2===1); hue=l; break;
      case 183: // Cymbal Crash
        light=.08+F(-u)**2*W(8*r-2*t)+H(i+n)*F(-u)**7; hue=r+u; break;
      case 184: // Floor Tom
        light=B(.5,.83,.5)*W(t*.9)**4+.3*L(y-F(-t*.9),.14); hue=y; break;
      case 185: // Wood Block
        light=+(c%4===n%4)*F(-4*t)*(.35+.65*l); hue=l; break;
      case 186: // Breakbeat
        light=+(H(j+floor(t*5))>.6)*F(-5*t)**2+.19*W(7*x-u); hue=x+y+v; break;
      case 187: // Four Corners
        light=L(A(X)-.48,.28)*L(A(Y)-.42,.31)*W(t+floor(F(a)*4)*.25)**2; hue=a+u; break;
      case 188: // Swing Step
        light=W(t*.95+.15*sin(t*6)+floor(4*x)*.25)**4*W(y-.26); hue=x*.64; break;
      case 189: // Drum Machine
        light=+(H(c+16*j)>.57)*L(arc(x-t*.5),.21)+.2*L(x-F(t*.5),.08); hue=j*.15; break;
      case 190: // Clap Back
        light=L(A(X)-.48*F(-t),.14)*(.24+.76*F(t))+B(.5,.5,.32)*F(-t)**5; hue=X+t*.25; break;
      case 191: // Rim Shot
        light=border*W(t*1.65+a)**4+L(r,.23)*W(t*.825)**6; hue=a*2; break;
      case 192: // Polyrhythm
        light=W(t*(2+(j%4))*.42+x)*L(arc(d-v),.37); hue=j*.2; break;
      case 193: // Crescendo
        light=F(u)*(.2+.8*W(t*(1+f)+r)**2); hue=f+.16*y; break;
      case 194: // Echo Chamber
        light=L(arc(r-t*.65),.19)+.54*L(arc(r-t*.65+.33),.13)*W(x-u); hue=r+t*.3; break;
      case 195: // Synth Keys
        light=+(c===floor(H(n)*16))*L(y-1,.97)+.45*+(c===floor(H(n-1)*16)); hue=l; break;
      case 196: // Beat Compass
        light=L(arc(a-n*.125),.11)*F(-4*t)+L(r,.14)*W(t); hue=a; break;
      case 197: // Timbales
        light=W(floor(x*5)*.2+t*.81)**7*L(y-.5-.27*sin(c),.47); hue=x*.65; break;
      case 198: // Conga Line
        light=F(d*4-v*3)**5*(.4+.6*W(t*1.3)); hue=d; break;
      case 199: // Downbeat Drop
        light=L(y-F(t*.75)**3,.2)+.7*L(y-1,.24)*F(-t*.75)**5; hue=y+v; break;
      case 200: // Reading Nook
        light=.23+.7*B(.25+.06*sin(t*.4),.56,.55); hue=.05+.08*y; break;
      case 201: // Low Tide
        light=.2+.54*W(y*.37+t*.049)*(.35+.65*x); hue=.46+x*.2; break;
      case 202: // Softbox
        light=.26+.63*L(e,.73)*W(t*.061); hue=r+.03; break;
      case 203: // Porcelain
        light=.65+.22*cos(y*4+sin(3*x+t*.36)); hue=.9+.08*X; break;
      case 204: // Ember Bed
        light=.12+H(i)**2*.53+.21*W(x*.44+t*.13); hue=k*.19; break;
      case 205: // Candle Window
        light=.17+.6*L(X,.31)*(.83+.17*W(t*.66+y*.19)); hue=y*.13; break;
      case 206: // Velour
        light=.45+.34*sin(x*2.8+sin(t*.47))*cos(y*4.13); hue=a*.33+u*.15; break;
      case 207: // Quiet Orbit
        light=.16+.52*B(.5+.34*cos(t*.37),.5+.18*sin(t*.37),.52); hue=r*.72; break;
      case 208: // Soft Focus
        light=.4+.45*W(k*.27+t*.058)*L(A(Y),.63); hue=l*.3+f*.2; break;
      case 209: // Cloud Glass
        light=.21+.62*W(x*.7+y*.29+t*.075)*W(y*.37-t*.041); hue=x*.41+.43; break;
      case 210: // Golden Hour
        light=.23+.75*L(y-.2-.61*W(t*.08),.53); hue=x*.13+.08; break;
      case 211: // Paper Lantern
        light=.34+.54*L(D(X*.85,Y*.49)-.19,.31)*W(t*.11); hue=r*.25+.08; break;
      case 212: // Frosted Pane
        light=.28+.45*W(H(c+12)*.45+t*.08)*(.67+.33*y); hue=.5+.23*k; break;
      case 213: // Edge Rest
        light=border*(.15+.85*W(a*2+t*.12)**3); hue=a; break;
      case 214: // Night Shift
        light=.11+.54*L(x-.5-.36*sin(t*.31),.33)*L(y-.64,.52); hue=.06+.09*x; break;
      case 215: // Desk Lamp
        light=.73*L(X+.25*Y+.12*sin(t*.37),.24+.33*y); hue=x*.12; break;
      case 216: // Slow Shutter
        light=.23+.55*T(t*.06+m*.19); hue=m; break;
      case 217: // Silk Fold
        light=.34+.5*W(x*1.64+.18*cos(6*y+t*.37)); hue=x-u*.3; break;
      case 218: // Clear Skies
        light=.31+.58*W(y*.31+.15*cos(t*.6+x*3)); hue=.51+y*.22; break;
      case 219: // Dusk Valley
        light=.35+.48*L(y-.56+.31*A(X)+.2*sin(t*.52),.42); hue=.75+.18*y; break;
      case 220: // Resting Pulse
        light=.25+.43*W(.13*t+e*.47)**4; hue=x*.39; break;
      case 221: // Half Light
        light=.14+.56*clamp(.5+X*3+.33*sin(t*.58)); hue=.1+y*.16; break;
      case 222: // Shadow Play
        light=.7-.47*B(.5+.31*cos(t*.49),.5,.43)-.17*W(y-t*.11); hue=x*.29+y*.32; break;
      case 223: // Satin Bands
        light=.25+.42*W(j*.31+.09*t)*(.62+.38*W(x*.4)); hue=j*.1; break;
      case 224: // Warm Nest
        light=.16+.58*L(r,.64)*W(2*r-u*.48)+.16*W(4*r-t*.1); hue=r*.27; break;
      case 225: // Disco Ball
        light=W(4*a+t)*W(5*r-t*.7)+B(.5,.5,.16); hue=H(j*16+c+n); break;
      case 226: // Glow Sticks
        light=L(x-.19-.15*cos(t+y*4),.08)+L(x-.76+.16*sin(2*t-y*3),.07); hue=x+y*.24; break;
      case 227: // Champagne Pop
        light=L(F(y+l+t*.38),.16)*+(k>.32)+L(y,.17)*H(i+n)*s; hue=.07+.21*l; break;
      case 228: // Bunting
        light=L(y-.23-.32*T(3*x)-.11*sin(t*2),.14); hue=floor(6*x)*.16; break;
      case 229: // Pinata
        light=B(p,.32,.21)+H(i+n)**4*L(y-F(v),.24)*+(y>.32); hue=k+f; break;
      case 230: // Party Cannon
        light=L(A(X)-.42*(1-y),.23)*F(v+y*.47+k*.18)**4; hue=k+v; break;
      case 231: // Festival Arch
        light=L(D(X,y-.91)-.71,.16)*W(atan2(1-y,X)*2-t)+.28*border; hue=x-u; break;
      case 232: // Laser Harp
        light=W(x*(4+2*y)+v)**6*W(x*.37-u); hue=x+y*.3; break;
      case 233: // Moving Heads
        light=L(X-y*.4*sin(t),.09+.1*y)+L(X+.36*(1-y)*cos(t*2),.08); hue=a+v; break;
      case 234: // Crowd Wave
        light=+(y>.5+.39*cos(6*x-4*t))*H(i)*.86+.14; hue=l+u; break;
      case 235: // Carousel
        light=W(4*a-u)**3*(.4+.6*L(r-.35,.2))+L(r,.13); hue=a*2+u; break;
      case 236: // Balloon Drop
        light=L(D(arc((x+u*.2)*3),arc(y*.8-v+l*.2))-.23,.14); hue=H(floor(3*x+u)); break;
      case 237: // Streamer Wall
        light=L(arc(x*4+.45*sin(5*y+t)),.19)*F(y-v); hue=l+y+v; break;
      case 238: // Ticket Roll
        light=+(F(x*5-u)<.83)*L(Y,.34)*(.4+.6*W(c*.3+t)); hue=floor(x*5-u)*.23; break;
      case 239: // Paper Stars
        light=+(k>.76)*W(k+t*.37)+.32*W(5*a-t)*L(r-.37,.14); hue=k; break;
      case 240: // Jump Rope
        light=L(y-.5-.36*sin(t*4)*sin(x*PI),.11)*W(x*2-u)+B(.5,T(v),.17); hue=x+u; break;
      case 241: // Dazzle Maze
        light=+(F((c^j)*.13+u)<.5)*(.53+.47*W(y+t)); hue=H(c^j); break;
      case 242: // Ring Toss
        light=L(D(x-f,Y)-.05-.28*f,.1)+L(D(x-1+f,Y)-.27+.2*f,.08); hue=x+y+v; break;
      case 243: // Fairground
        light=L(A(X)-.5*A(Y),.13)*F(a+t*.45)**3+border*W(x*3-t); hue=a+u; break;
      case 244: // Sparklers
        light=W(7*a+v)**4*L(r-.24,.31)*H(i+n)+B(.5,.5,.11); hue=k*.36+u; break;
      case 245: // Mirror Floor
        light=W(3*X+sin(t*2)*Y)*W(2*Y+cos(t)*X); hue=A(X)+A(Y)+f; break;
      case 246: // Carnival Lights
        light=border*+((i+n)%3!==0)+.34*W(x-v)*L(Y,.28); hue=F(i*.381+u); break;
      case 247: // Spin Art
        light=W(3*a+2*r+sin(4*t+r*4))**2; hue=F(a*4+t*.1)+r; break;
      case 248: // Bubble Machine
        light=L(arc(y*.65+v+l)-.1,.16)*W(x*4+u)+.16*W(y+t); hue=x+l; break;
      case 249: // Grand Finale
        light=L(D(x-H(floor(t)),Y)-F(t)*.5,.14)*W(a*6)+F(-t)**4*H(i+n); hue=k+t*.37; break;
      case 250: // Brick Breaker
        light=B(T(v),T(u),.15)+.65*L(x-T(v),.22)*+(j===5)+.45*+(j<2&&l>f); hue=m; break;
      case 251: // Racing Line
        light=L(X-.32*sin(t*2+4*y),.08)+L(A(X)-.42,.08)*F(y-v)**3; hue=y+v; break;
      case 252: // Maze Runner
        light=L(arc(d-u),.048)+.28*+(F(d-u)<.48&&c%2===0); hue=d; break;
      case 253: // Dungeon Torches
        light=L(D(A(X)-.37,Y*.6),.29)*(.52+.48*H(n+j)); hue=k*.16; break;
      case 254: // Pixel Snake
        light=+(F(d-u)<.21)*(.5+.5*W(12*d))+B(H(floor(t)),H(floor(t)+2),.12); hue=F(d-u)*3; break;
      case 255: // Traffic Jam
        light=+(F(x+t*.13+j*.17)<.61)*H(floor(9*x+t)+13*j); hue=m; break;
      case 256: // Final Lap
        light=border*+(F(a+.25)<f)+L(Y,.13)*W(c*.5)*+(f>.8); hue=a+u; break;
      case 257: // Health Meter
        light=+(x<1-f)*L(Y,.29)+border*W(t*2)*f**5; hue=x*.34; break;
      case 258: // Power Up
        light=L(r-.62*f,.16)+L(X,.08)*s+L(Y,.1)*s; hue=f+y; break;
      case 259: // Treasure Map
        light=L(y-.5-.23*sin(x*9),.09)*+(c%2===0&&x<f)+B(.84,.6,.15)*W(t); hue=x*.3; break;
      case 260: // Warp Pipes
        light=L(A(X)-.28,.12)*+(y>.36)+B(.22+.56*f,.36-.3*sin(PI*f),.14); hue=x*.52; break;
      case 261: // Checkpoint
        light=W((c+j)*.5)*L(arc(x-u),.24)+.3*L(Y,.11); hue=m+x; break;
      case 262: // Coin Trail
        light=L(y-.7+.39*A(sin(x*7)),.18)*+(c%2===0&&x>f)+B(f,.7-.39*A(sin(f*7)),.16); hue=x*.22; break;
      case 263: // Flight Path
        light=L(y-p+X*.37,.095)*+(x<T(v))+.53*L(A(Y)-.12,.1)*L(x-T(v),.12); hue=x+u; break;
      case 264: // Turbo Boost
        light=L(A(X)-.16-.27*y,.09)*F(y*1.1-t*1.4)**2+L(X,.15)*s; hue=y*.73; break;
      case 265: // Shield Wall
        light=border*(.35+.65*W(t*.8))+L(x-p,.09)*+(j>0&&j<5); hue=x*.22+u; break;
      case 266: // Asteroid Dodge
        light=B(p,.91,.14)+L(y-F(l+t*.42),.1)*+(l>.68); hue=l; break;
      case 267: // Platform Jump
        light=L(y-.94+.2*(c%4),.09)+B(f,.71-.31*A(sin(f*13)),.18); hue=c*.22; break;
      case 268: // Tunnel Vision
        light=L(arc(.54/(e+.12)+v),.1)*(.33+.67*W(a*4)); hue=e+v; break;
      case 269: // Speedometer
        light=L(arc(a-.5-.48*s),.056)*+(y<.67)+L(r-.45,.09)*+(y<.57); hue=x*.3; break;
      case 270: // Combo Counter
        light=digit(floor(t*3)%10,.5,.5,.38)+L(A(X)-.36,.12)*F(t*3)**3; hue=n*.17; break;
      case 271: // Space Fleet
        light=+(j<3&&F(x*6+.5*j+u)<.5)*.72+L(x-p,.08)*F(y+v)**6; hue=j*.17; break;
      case 272: // Target Practice
        light=L(D(x-H(floor(t)),y-H(floor(t)+9))-.19,.12)*F(-t)+L(Y,.04)*W(x-u); hue=r+v; break;
      case 273: // Lava Floor
        light=+(y>.56+.31*sin(t))*W(k+v)*.77+L(y-.56-.31*sin(t),.1); hue=.08+.18*y; break;
      case 274: // Bonus Round
        light=+(H(i+floor(t*2))>.8)*F(-t*2)+L(arc(a-u),.08)*L(r-.39,.22); hue=k+t*.26; break;
      }
    }else{
      let peak=0,colour=0;
      for(const [key,hit] of history){
        const elapsed=held.has(key)?0:max(0,(now-hit.now)/1000);
        if(elapsed>2.5){history.delete(key);continue}
        const age=elapsed*rate*.49;
        const sx=coords[key][0]/224,sy=(coords[key][1]-10)/50,dx=x-sx,dy=y-sy;
        const dist=D(dx,dy*.55),theta=atan2(dy,dx)/tau;
        const sourceRow=Math.round(sy*5),sourcePath=(sourceRow+(sourceRow%2?1-sx:sx))/6;
        switch(id){
      case 275: // Key Comet
        light=L(dy,.14)*L(dx-age,.26)*+(dx>=0); hue=age+sx; break;
      case 276: // Shock Diamond
        light=L(A(dx)+A(dy)*.45-age,.15); hue=dx+age; break;
      case 277: // Type Bloom
        light=L(dist-.11-.22*age*(1+cos(theta*31.4)),.11); hue=theta+age; break;
      case 278: // Twin Portals
        light=L(D(x-1+sx,dy*.5)-age*.51,.15)+L(dist,.14); hue=x-y; break;
      case 279: // Ripple Box
        light=L(max(A(dx),A(dy)*.58)-age*.4,.13)*W(4*theta+v); hue=dist*2; break;
      case 280: // Signal Flare
        light=L(dx-.1*sin(dy*11+t*4),.08)*L(dy+age*2,.31); hue=age+y; break;
      case 281: // Chord Compass
        light=L(arc(theta-v),.14)*L(dist,.87)+L(dist,.06); hue=theta; break;
      case 282: // Magnetic Keys
        light=L(dist-.46*F(-age),.11)*W(3*theta-age)+L(dist,.09); hue=sx+age; break;
      case 283: // Pixel Debris
        light=H(key+i*8+floor(age*7))**3*L(dist-.65*age,.2)*(.48+.52*W(theta*3+age)); hue=k+age; break;
      case 284: // Type Fountain
        light=L(dy-3*dx*dx+.27*sin(age*4),.17)*L(dx,.5); hue=x+age; break;
      case 285: // Ripple Train
        light=W(5*dist-age*2)*L(dist-age*.25,.38); hue=dist+sy; break;
      case 286: // Key Prism
        light=L(A(dx)-.6*A(dy),.07)*L(dist,.65); hue=theta*2; break;
      case 287: // Trail Mix
        light=L(arc(d-sourcePath-age*.29),.087)*W(15*d-v); hue=d+age; break;
      case 288: // Key Eclipse
        light=L(dist,.48)*(1-L(dist,.21*W(age))); hue=sx+dist; break;
      case 289: // Shock Fence
        light=L(arc(dx*4-age),.12)*L(dy,.48); hue=x+sx; break;
      case 290: // Fire Escape
        light=L(dy+.2*floor(age*6),.17)*L(dx-.09*floor(age*6),.21); hue=y+age; break;
      case 291: // Key Orbit
        light=B(sx+.22*cos(age*7),sy+.29*sin(age*7),.18)+.42*L(dist,.15); hue=age; break;
      case 292: // Deep Impact
        light=L(y-1,.21)*L(dx,.56)*F(-age)**3+L(dist,.18); hue=sy+y*.41; break;
      case 293: // Rainbow Bridge
        light=L(dy+.34*sin(dx*PI*2),.17)*L(dx,.64)*W(dx-age); hue=x+sy; break;
      case 294: // Writing Desk
        light=+(j===floor(sy*5+.5)&&x<=sx)*(.46+.54*W(dx-age)); hue=sx-x; break;
      case 295: // Stitch Line
        light=L(dy,.22)*+((c+key)%2===0)+L(dx,.055)*+(j%2===1); hue=x+y; break;
      case 296: // Key Lattice
        light=W(dx*3-age)*W(dy*2+age)*L(dist,.75); hue=sx+theta; break;
      case 297: // Corner Sparks
        light=L(D(A(X)-.5,A(Y)-.5)-age*.4,.13)*(.5+.5*W(theta))+L(dist,.12); hue=k+sx; break;
      case 298: // After Image
        light=L(D(x-sx,1-y-sy),.28)*W(age)+L(dist,.17)*(.5+.5*sin(age*5)); hue=sy+age; break;
      case 299: // Chasing Shadows
        light=L(arc(d-sourcePath+age*.37),.06)+L(arc(d-sourcePath-age*.37),.11)*.6; hue=d-sx; break;
        }
        const intensity=clamp(max(light,i===key?1-elapsed*7:0))*(1-elapsed/2.5);
        if(intensity>peak){peak=intensity;colour=hue}
      }
      light=peak;hue=colour;
    }
    return [gradient(F(hue)),clamp(light)];
  }
  function render(id,i,now,coords,rate,held,gradient,bins){
    if(id>=expansionStart)return expanded(id-expansionStart,i,now,coords,rate,held,gradient);
    const [px,py]=coords[i], x=px/224,y=(py-10)/50,X=x-.5,Y=y-.5;
    const col=Math.round(x*15),row=Math.round(y*5);
    const r=hypot(X,Y),a=atan2(Y,X)/tau, t=now*.001*rate, f=wrap(t*.32);
    const edge=max(abs(X),abs(Y)), border=edge>.452?1:0;
    const path=(row+(row%2?1-x:x))/6;
    const rand=hash(i), lane=hash(col), phase=wrap(t*.6+lane-y*.7);
    const pulse=wave(t*.45), sweep=tri(t*.24), beat=wrap(t*1.6);
    let q=x+f,b=1;
    const bar=(u=x)=>line(u-sweep,.12), star=(speed=1)=>wave(rand+t*speed*(.15+rand))**6;
    const ring=(d=r)=>line(d-f*.84,.1);
    const spot=(u,v,w=.16)=>line(hypot(x-u,y-v),w);
    const wheel=a-t*.22;
    if(catalog[id][1]==='Reactive'){
      b=0;
      let strongest=0;
      for(const [key,hit] of history){
        const age=held.has(key)?0:max(0,(now-hit.now)/1000);
        if(age>12){history.delete(key);continue}
        const u=coords[key][0]/224,v=(coords[key][1]-10)/50,dx=x-u,dy=y-v;
        const d=hypot(dx,dy*.48),same=+(key===i),l=age*rate;
        const fade=clamp(1-age/1.45), rowHit=+(abs(dy)<.09),column=+(abs(dx)<.04);
        let z=same*fade,h=u+age*.3;
        switch(id){
          case 33:z=same*hit.heat*Math.exp(-age/2.4);h=z;break;
          case 35:h=0;break;
          case 36:h=age;z=same*fade**2;break;
          case 37:case 38:z=line(d,id===37?.27:.38)*fade;h=d*3;break;
          case 39:case 40:z=max(rowHit,column)*fade*(1-d*.6);h=id===39?0:d;break;
          case 41:case 42:z=max(rowHit,column)*line(d-l*.65,.17)*fade;h=id===41?u:d+l;break;
          case 43:case 44:case 45:case 46:z=line(d-l*.64,.13)*fade;h=id>=45?0:d+u;break;
          case 107:z=same*Math.exp(-age*1.25);break;
          case 108:z=line(d,.18)*clamp(1-age*4);h=rand;break;
          case 109:z=line(d-l*.5)*fade;h=d*3+l;break;
          case 110:z=border*fade*(1-d*.7);break;
          case 111:z=rowHit*fade;break;
          case 112:z=column*fade;break;
          case 113:z=+(d<.135)*fade;h=same?.8:.1;break;
          case 114:z=line(d,.42)*fade**3;h=d*2;break;
          case 115:z=+(hash(i+key)>.65)*line(d-l*.3,.28)*fade;break;
          case 116:z=same*clamp(1-age/3);h=.5;break;
          case 117:z=max(line(d-l*.6),line(d-l*.6+.23)*.6)*fade;break;
          case 118:z=Math.exp(-d*8)*fade;break;
          case 119:z=line(d,.28)*fade;h=x+l;break;
          case 141:z=same*clamp(1-age*3);h=.2;break;
          case 142:z=line(d,.2)*fade;h=same?.02:.8;break;
          case 143:z=line(dx+.13*sin(y*5+l*3),.33)*fade;h=y*.6+l;break;
          case 144:z=rowHit*+(dx>=0)*line(dx,.26)*fade;break;
          case 145:z=column*line(dy-l,.28)*fade;break;
          case 146:z=+(abs(X)>.34&&abs(Y)>.25)*fade;break;
          case 147:z=fade**5;break;
          case 148:z=line(d-.15,.095)*fade;h=.7;break;
          case 149:z=line(abs(dx)-l*.45)*fade;break;
          case 150:z=line(dx-dy*.48)*fade;break;
          case 151:z=line(max(abs(dx),abs(dy)*.48)-l*.48)*fade;break;
          case 152:z=max(same,line(x+u-1,.05)*rowHit)*fade;break;
          case 153:z=rowHit*fade;h=x+age;break;
          case 154:z=line(dx)*line(dy-l*l,.3)*fade;break;
          case 155:{const k=(Math.round(v*5)+(Math.round(v*5)%2?1-u:u))/6;
            z=line(path-k-l*.46,.055)*fade;h=path;break}
        }
        if([35,36,37,39,41,43,45].includes(id)){strongest=0;b=0}
        if(same)z=max(z,1-age*7);
        if(z>strongest){strongest=z;b=z;q=h}
      }
    }else switch(id){
      case 0:b=0;break;
      case 1:q=0;break;
      case 2:q=row===5||x<.08||x>.84?.85:.12;break;
      case 3:q=y*.999;break;
      case 4:q=x*.999;break;
      case 5:q=0;b=pulse;break;
      case 6:case 7:case 8:case 9:case 10:case 11:{
        const band=wave((id<8?x:id<10?a*2:a+r*2)-f)**3;
        if(id%2)b=band;else return [gradient(0),1,1-band];
        break}
      case 12:q=f;break;
      case 13:q=x-f;break;
      case 14:q=x*1.5+y*.3-f;break;
      case 15:q=y-f;break;
      case 16:q=r+f;break;
      case 17:q=hypot(abs(X)-.26,Y)+f;break;
      case 18:q=abs(Y)+x-f;break;
      case 19:q=wheel;break;
      case 20:q=wheel+r;break;
      case 21:b=wave(2*wheel)**6;q=0;break;
      case 22:b=wave(wheel)**4;q=f;break;
      case 23:q=atan2(Y,abs(X)-.25)/tau+t*.2;break;
      case 24:b=line(r-.4*pulse*wave(a*5),.19);q=r+a;break;
      case 25:case 26:b=wrap(rand+t*.55)**8;q=id===25?.3:rand;break;
      case 27:q=pulse*.8;break;
      case 28:q=tri(t*.2)*.75;b=bar()+.1;break;
      case 29:q=wave(x-f)*.85;break;
      case 30:q=(col^row^floor(t*3))*.11;b=wave(q);break;
      case 31:q=hash(i+floor(t*8));b=wave(x-f);break;
      case 32:b=line(phase-.5);q=lane;break;
      case 34:b=phase**5;q=.2+phase*.3;break;
      case 47:case 48:case 49:case 50:
        b=star(id===47?2:.65);q=id===49?(rand<.5?.2:.8):0;
        if(id===47)b=+(b>.8);
        if(id===50)return [gradient(.6),b,rand*.8];break;
      case 51:q=x-f+.2*sin(6*y+t);b=.45+.55*wave(q*2);break;
      case 52:q=.32*wave(x-f)+y*.35;b=wave(y*.6+sin(x*6+t)*.27);break;
      case 53:case 54:case 95:b=wrap(x-f)**(id===95?4:10);if(id===54)b=max(b,wrap(1-x-f)**10);q=id===95?b:f;break;
      case 55:b=wrap(rand*.2+x*.6-y+t)**10;q=lane;break;
      case 56:b=clamp(y+.35*wave(x*4+t)+.3*hash(i+floor(t*8))-.25);q=b*.32;break;
      case 57:b=star(2)*(.35+.65*y);q=.12*rand;break;
      case 58:q=wave(hypot(X+.3*sin(t),Y+.3*cos(t)))+.55*wave(r-t*.12);b=wave(q);break;
      case 59:q=.5+.22*sin(x*8+t)+.22*cos(y*6-t)+.18*sin(r*10-t);break;
      case 60:q=.3*wave(a+r-f)+.35*wave(x+y+f);b=.2+.8*star(.6);break;
      case 61:q=a+r*2+f;b=wave(q*2)**3+.3*star();break;
      case 62:b=wrap(r*.7+rand-f)**12;q=rand;break;
      case 63:b=star();q=rand;break;
      case 64:b=star(3)*line(r-sweep*.7,.3);break;
      case 65:b=+(hash(i+floor(t*6))>.72);q=rand+floor(t*6)*.23;break;
      case 66:b=line(hypot(x-hash(floor(t)),y-.4)-wrap(t)*.55)*wrap(-t);q=floor(t)*.36;break;
      case 67:b=bar();break;
      case 68:b=max(bar(),bar(1-x));break;
      case 69:b=.1+line(beat-.2)+.6*line(beat-.42);q=0;break;
      case 70:b=wave(3*r-f);q=r;break;
      case 71:b=ring();q=f;break;
      case 72:b=wrap(wheel)**5;q=b*.45;break;
      case 73:b=line(r-.34)*wrap(wheel)**3;break;
      case 74:b=line(r-.36)*wave(wheel*4)**3;break;
      case 75:b=line(y-wave(x-f),.22);break;
      case 76:b=line(y-wave(x-f),.18)+line(y-1+wave(x-f),.18);q=y*.9;break;
      case 77:b=clamp(y+.6*pulse-.35);q=y*.4;break;
      case 78:q=x+y*.3-f+.15*sin(t+9*y);b=wave(q)*.7+.3;break;
      case 79:b=wave(y-f+lane*.25);q=y*.6+f;break;
      case 80:b=wave(hypot(x-.25,Y)*3-f)*wave(hypot(x-.75,Y)*4+f);break;
      case 81:q=((col+row)%2)*.5+f;break;
      case 82:q=floor((x+f)*8)*.23;break;
      case 83:q=x+y-f;break;
      case 84:b=bar()+phase**8;break;
      case 85:b=pulse;q=x*.99;break;
      case 86:q=floor((x+f)*5)*.2;break;
      case 87:b=+(1-y<=(bins?bins[floor(x*(bins.length-1))]/255:wave(x*3+t*.45)));q=y*.95;break;
      case 88:q=(wave(x+t*.2)+wave(y-f))*.48;break;
      case 89:b=wave(r*7+f)*wave(hypot(X+.13,Y)*6-f);break;
      case 90:q=tri(a*4)*.5+r+f;break;
      case 91:q=a+r*r*4+f;b=wave(q*3);break;
      case 92:q=.15/(r+.05)+f;b=wave(q*2);break;
      case 93:b=line(arc(path-f),.065);q=f;break;
      case 94:b=+((i+floor(t*6))%3===0);q=i*.07;break;
      case 96:q=x<.5?.1:.75;b=x<.5?pulse:1-pulse;break;
      case 97:q=x<f?.1:.7;break;
      case 98:b=pulse;break;
      case 99:b=.6+.2*wave(t*4)+.2*hash(floor(t*9));q=.1*rand;break;
      case 100:b=phase**10;q=.98;break;
      case 101:b=line(wrap(y*.8-t*(lane+.3)+lane)-.5,.17);q=.82;break;
      case 102:b=clamp(pulse+rand*.48-edge);q=.79+rand*.18;break;
      case 103:q=y*.4+.12*sin(16*x+t*4)+f;b=wave(q);break;
      case 104:b=bar();q=x*.99;break;
      case 105:b=bar(1-x);q=.45;break;
      case 106:q=a-r*2-f;break;
      case 120:q=y+.24*sin(x*7+t);b=wave(q+f);break;
      case 121:b=spot(sweep,.32,.55);q=.86;break;
      case 122:q=.4*y+.2*pulse;b=.35+.35*pulse;break;
      case 123:q=y+lane-f;b=wave(q);break;
      case 124:b=+(wrap(path-f)<.24);q=path-f;break;
      case 125:q=x*2+y*.4-f;b=wave(q+rand*.22);break;
      case 126:b=line(r,.3)+pulse**5*wave(a*6);q=r*.4;break;
      case 127:b=line(r-.27,.15);q=wheel;break;
      case 128:b=wrap(r*2-t+hash(floor(a*15)))**5;break;
      case 129:b=star(.4)*wave(x+y+f);q=.6+rand*.3;break;
      case 130:b=wrap(y+2*x-t*2+lane*.15)**5;break;
      case 131:q=rand;b=wave(atan2(Y,X)*.85)*pulse+star();break;
      case 132:b=wave(x*4)*wave(y*3);q=x+y+f;break;
      case 133:q=max(abs(X),abs(X)*.5+.86*abs(Y))*3-f;b=wave(q);break;
      case 134:b=wave(x*3+f)+wave(y*2-f)-.45;break;
      case 135:b=star(2)*wave(x+y-f);q=rand+f;break;
      case 136:b=line(hypot(x-lane,y-.5)-f*.45,.08);q=lane;break;
      case 137:b=wave(t*1.3)**3+.12;q=f;break;
      case 138:b=wrap(beat+row*.33)**4;break;
      case 139:q=y+.24*sin(9*x+t*3)+f;break;
      case 140:q=hash(floor(col/2)+floor(row/2)*13+floor(t*3));break;
      case 156:b=x<=f?1:0;q=x*.85;break;
      case 157:b=border*wrap(wheel)**6;break;
      case 158:{
        if(i===0)clock=new Date();
        const d=clock,seconds=d.getSeconds()+d.getMilliseconds()/1000;
        const minute=abs(arc(a+.25-(d.getMinutes()+seconds/60)/60));
        const second=abs(arc(a+.25-seconds/60));
        b=max(line(minute,.077)*+(r<=.35),line(second,.045));q=minute<second?.1:.7;break}
      case 159:b=line(arc(wheel),.07)*(.5+r);q=.13;break;
      case 160:b=clamp((abs(X)-pulse*.5)*9);break;
      case 161:b=spot(sweep,pulse,.35)+spot(1-sweep,1-pulse,.35);break;
      case 162:b=line(r,.53)*(1-clamp((.32-hypot(x-f,Y))*12));q=r;break;
      case 163:b=line(r-.4,.13)*+(wrap(a+.25)<1-f)*+(wrap(a*10)>.1);break;
      case 164:q=sortFrame(floor(wrap(t*.12)*110),coords.length)[i]/coords.length;break;
      case 165:b=(floor(t*3+row)>>>col)&1;q=row*.15;break;
      case 166:q=tri(x*(2+pulse*4))+y*.3;b=wave(q);break;
      case 167:q=abs(X)*4+abs(Y)*2+f;b=tri(q);break;
      case 168:b=line(y-tri(2*x+f),.19);break;
      case 169:b=spot(sweep,tri(t*.66)**2,.18);q=f;break;
      case 170:b=wrap(f-y*.7)**3;q=y*.8;break;
      case 171:b=line(abs(X)-f*.5,.1)*+((row%2)===(x>.5?1:0));break;
      case 172:b=wrap(f-path)**2;q=path;break;
      case 173:b=+(abs(X)<abs(Y)+.04)*+(y>1-f||y<.5-f*.5);break;
      case 174:b=clamp((y-pulse+.06*sin(x*9+t))*9);q=y*.7;break;
      case 175:b=line(X+.2*hash(row+floor(t*5))-.1,.07)*wave(t*2)**5+line(X-y*.38)*pulse**9;break;
      case 176:b=spot(.5+.26*sin(t*3),f,.24);q=f*.5;break;
      case 177:b=.25+.75*wave(x*3+sin(y*4+t)+rand);q=.3+rand*.25;break;
      case 178:b=line(X,.09+.4*(1-y))*line(y-1+pulse,.4);break;
      case 179:q=.25*wave(y*2+sin(5*x+f))+.08;break;
      case 180:b=wave(r*3-f)*.6+.4;q=.52+.24*wave(r*2+f);break;
      case 181:b=line(hypot(abs(X)-pulse*.32,Y)-.15,.13);break;
      case 182:case 183:case 185:case 186:{
        let near=2,next=2;
        for(let j=0;j<(id===186?2:7);j++){
          const u=id===183?hash(j+floor(t*4)):wave(t*.17+j*.37);
          const v=id===183?hash(j*9+floor(t*4)):wave(t*.23+j*.18);
          const d=hypot(x-u,y-v);
          if(d<near){next=near;near=d;q=j*.14}else next=min(next,d)
        }
        b=id===185?clamp((next-near)*9):line(near,id===186?.24:.15);break}
      case 184:b=+(y>1-f*lane);q=lane;break;
      case 187:q=floor(x*2.99)*.22;b=+(floor(f*3)===floor(x*2.99));break;
      case 188:b=line(X-Y*(sweep-.5),.08);q=beat;break;
      case 189:b=wrap(beat+floor(x*4)*.25)**2;break;
      case 190:b=+(floor(x*7.99)===floor(t*2)%8);q=x;break;
      case 191:b=wave(x*3+beat)*wave(y*2+f);break;
      case 192:b=line(y-4*X*X-.1+.2*sin(t*5),.18);q=rand+f;break;
      case 193:b=wrap(y-t*.32+rand)**6;q=rand;break;
      case 194:b=spot(f,.5,.38)*(1-spot(f+.12,.5,.44));break;
      case 195:b=1-r;q=.2;break;
      case 196:b=x<.5?pulse:1-pulse;q=x<.5?.2:.8;break;
      case 197:b=line(y-1+f,.3);q=y*.3;break;
      case 198:b=rand>.91?1:row%2?.18*pulse:0;q=rand;break;
      case 199:b=border*pulse;q=.4;break;
      case 200:b=wave(x*.8+y*.32+sin(t)*.28)**2;q=b*.95;break;
      case 201:q=wave(3*x+t*.22+sin(5*y+t))*.92;b=.3+.7*q;break;
      case 202:q=wave(2*r+sin(3*a+t))*.95;b=wave(q+t*.2);break;
      case 203:b=wrap(4*a-f+sin(r*9))**3;q=r+f;break;
      case 204:q=tri(a*6+t*.18)+.4*wave(r*4-f);b=wave(q);break;
      case 205:b=wrap(lane+y*.5-t*.28)**12;q=lane+t*.3;break;
      case 206:q=(wave(x*3+t*.25)+wave(y*2+.2*sin(t)))*.49;b=q**2;break;
      case 207:b=wave(4*r-t*.3)**8+.25*wave(5*a+f);q=r*2;break;
      case 208:q=x+sin(y*7+t)*.17;b=wave(q-f)**4;break;
      case 209:b=wave(2*path-t*.56)**7;q=path*3-f;break;
      case 210:q=tri(r*2-wave(t*.23));b=line(r-.47*pulse,.16);break;
      case 211:b=wave(5*X*Y+f);q=wave(a*3+f)*.8;break;
      case 212:q=wrap(r*3-f);b=wave(q+sin(7*a))**2;break;
      case 213:b=wave(y+.3*sin(5*x+t))**5;q=x*.45+f;break;
      case 214:b=star(3)*pulse+.3*wave(3*x-f);q=rand+f;break;
      case 215:q=tri(3*abs(X)+f);b=wave(y*2+q+t*.4);break;
      default:throw Error('Unknown pattern '+id);
    }
    return [gradient(wrap(q)),clamp(b)];
  }
  return {catalog,render,tap,release,description,expansionStart,clearTaps:()=>history.clear()};
})();
