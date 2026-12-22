// At the counter, the hands own their props. Both handovers share a single
// save point each, independent of animation speed and the spoken line.
import {Water} from './water.js'
import { shinPaint as s } from './cels.js'
import { drawBasin } from './basin.js'

const {sin,PI,abs,min,max,hypot}=Math
const ink='#392820', flesh='#ddaf92', coat='#92bc90'
const clamp=(n,a=0,b=1)=>max(a,min(n,b))
const lerp=(a,b,f)=>a+(b-a)*f
const ease=n=>clamp(n)**2*(3-2*clamp(n))
const paths=new Map()
function line(g,d,c,w=2,edge=ink){
 let p=paths.get(d)
 if(!p){p=new Path2D(d);if(!/\.\d{2}/.test(d)&&paths.size<128)paths.set(d,p)}
 if(c){g.fillStyle=c;g.fill(p)}
 if(w){g.lineWidth=w;g.strokeStyle=edge;g.stroke(p)}
}
function oval(g,x,y,rx,ry,color,angle=0,stroke=null,w=2){
 g.beginPath();g.ellipse(x,y,rx,ry,angle,0,2*PI)
 if(color){g.fillStyle=color;g.fill()}
 if(stroke){g.lineWidth=w;g.strokeStyle=stroke;g.stroke()}
}
function at(g,x,y,angle=0,k=1){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(k,k)
}
function poly(g,pts,c,w,close=false){
 g.beginPath();g.moveTo(...pts[0])
 for(let i=1;i<pts.length;i++)g.lineTo(...pts[i])
 if(close)g.closePath()
 g.lineWidth=w;g.strokeStyle=c;g.stroke()
}
function estate(g,m){
 if(m.r.assets.estate)g.drawImage(m.r.assets.estate,0,0,960,540)
 else {g.fillStyle='#cde8cb';g.fillRect(0,0,960,540)}
}
function counter(g,y){
 at(g,0,y)
 line(g,'M-6 0L965 -6L968 439H-10Z','#e0b972',3)
 line(g,'M-4 12L965 7M-5 89L967 85M-4 166L968 161M-4 243L968 241',null,2.1,'#895939')
 line(g,'M-6 4L966 -2M-8 92L963 88M-6 168L968 164M-4 247L967 244',null,2.7,'#f8db97')
 for(let i=0;i<4;i++){
  at(g,(i%2?722:56)+37*i,43+i*77)
  line(g,'M-128 -19L-32 -19L-59 -11 M-108 16L37 15L67 18L157 17 M66 -10L121 -12 M16 -16L91 -18',null,1.55,'#b27747')
  oval(g,24,-1,36,6,null,0,'#c38a54',1.6)
  oval(g,26,-1,9,2,'#af8055')
  g.restore()
 }
 g.restore()
}
function curd(g,x,y,w,h,selected=false){
 at(g,x,y)
 const a=w/2,b=h/2
 g.fillStyle='#326a6e59';g.fillRect(-a+3,-b+14,w+3,h+4)
 g.fillStyle=selected?'#cbdbb0':'#bdded0';g.fillRect(-a,-b,w,h+12)
 g.lineWidth=1.65;g.strokeStyle='#56867b';g.strokeRect(-a,-b,w,h+12)
 g.fillStyle=selected?'#fffce2':'#f6f8da';g.fillRect(-a,-b,w,h)
 g.strokeRect(-a,-b,w,h)
 g.beginPath();g.moveTo(-a+5,-b+6);g.lineTo(-a+w*.45,-b+5);g.strokeStyle='#ffffed';g.lineWidth=3.2;g.stroke()
 oval(g,a-17,b-13,2.4,1.6,'#c4d4b6');oval(g,a-25,b-10,1.8,1.3,'#d2ddc1')
 g.restore()
}
function hand(g){
 // His knuckles curl around the wooden handle. The outside of the thumb
 // stays on the near side of the grip in both overhead shots.
 line(g,'M-31 -15 Q-40 -39 -16 -44 L-9 -54 L27 -37 L28 4 Q28 22 4 25 Q-17 25 -28 7Z',flesh,2.4)
 line(g,'M-28 -15L2 -12 Q16 -10 17 2 Q19 9 10 10 L-15 6 Q-28 4 -28 -5Z',flesh)
 line(g,'M-4 -30 L30 -30 L31 12 Q25 27 9 24 Q3 23 5 17 Q-7 14 -1 7 Q-10 4 -5 -4 Q-15 -8 -9 -14 Q-9 -17 -2 -19',flesh)
 line(g,'M-6 -4L13 -5 M-2 7L13 5 M4 17L19 15',null,1.65,'#965644')
}
function seller(g,t,smile,look,talk,lean){
 // The low, close lens in 246-C looks past his upturned brim.
 at(g,813-lean,164+lean*.27,.044*sin(t*2.4)-lean*.002,.88)
 line(g,'M-193 226L-160 80Q-151 47 -93 48L2 58L104 47Q152 41 174 100L207 272Z',coat,2.8)
 line(g,'M-57 42L-76 64L-20 122L42 64L36 25Z',flesh)
 line(g,'M-87 45L-114 100L-69 90L-27 140L-19 121L-81 48 M43 45L87 83L52 82L-7 137L-18 121L41 59',coat)
 line(g,'M-14 137L-10 205M116 109L123 192',null,2.4,'#487457')
 oval(g,-2,164,5,5,'#e2edcc',0,ink)
 g.rotate(-.04-.11*look)
 line(g,'M-65 -74L64 -75Q67 21 27 78Q5 107 -22 101Q-63 90 -74 -3C-97 13 -94 -44 -79 -42L-70 -33Z',flesh,2.6)
 line(g,'M-73 -30L-84 -52Q-87 -78 -57 -91L-63 -36Z','#251b1a')
 line(g,'M-44 -29Q-26 -48 -13 -36M18 -36Q34 -55 51 -35 M-57 -10 Q-31 -33 -14 -13M11 -14Q34 -42 46 -22 M-5 -1L4 32L-8 25 M-42 13L-56 44 M-13 46L-15 51M-8 45L-9 50 M-2 44L-1 50 M5 46L7 51M11 45L15 49',null,1.9)
 if(smile||t%4<.12)line(g,'M-49 2L-22 0M15 -5L40 -7',null,2.5)
 else for(const x of [-28,25])oval(g,x+look*5,x<0?0:-6,3.2,4,s.black)
 if(talk)oval(g,-6,68,16,4+talk*9,s.mouth,-.1,ink)
 else line(g,smile?'M-27 64Q-3 78 23 57Q10 89 -3 83Q-18 81 -27 64Z':'M-24 64Q-8 71 13 61',smile?s.mouth:null,2.5)
 line(g,'M-82 -57L-87 -113Q-66 -141 37 -135L68 -79Z','#79aba3')
 line(g,'M-59 -60Q-59 -131 8 -136L43 -134L72 -67Z','#a5cec0')
 line(g,'M-85 -57Q-20 -100 64 -76Q119 -66 133 -46Q35 -71 -16 -52Q-53 -42 -85 -57Z','#7ea89c')
 g.restore()
}
function arm(g,x,y,lean=0){
 const shoulder=718-lean,top=233+lean*.27
 // Keep the elbow on the same side of the counter as the shoulder.
 const ex=lerp(shoulder,x,.46)-43*clamp((x-335)/305)
 const ey=lerp(top,y,.43)+clamp(121-abs(x-shoulder)*.31,14,65)
 const pts=[[shoulder,top],[ex,ey],[x,y]]
 poly(g,pts,ink,42);poly(g,pts,flesh,37)
 at(g,shoulder,top,Math.atan2(ey-top,ex-shoulder))
 line(g,'M-14 -43Q40 -56 83 -36L72 31L-13 36',coat,2.5)
 line(g,'M67 -31L60 24',null,1.8,'#4c7860')
 g.restore()
}
function chest(g,m,u){
 at(g,96,298,-.028)
 line(g,'M-125 -63H85L113 26L95 121L-135 135Z','#a57448',3)
 line(g,'M-132 -66L75 -70L113 22L-145 30Z','#e2c48d',2.8)
 line(g,'M-124 -56L66 -60L93 11L-125 18Z','#6ca7a5')
 line(g,'M-129 -43L69 -47L92 9L-122 18Z','#95ded1',1.5,'#467170')
 for(let i=0;i<3;i++){
  at(g,(i%2)*88-53,-35+32*(i>>1),0,.91)
  curd(g,0,0,76,22);g.restore()
 }
 if(u<0)curd(g,34,-4,69,21)
 for(let i=0;i<4;i++){
  at(g,-63+i*26,-4-24*(i%2)+sin(m.t*4+i)*2)
  line(g,'M-21 0L-2 -1M5 1L14 1',null,2.1,'#e8fff3');g.restore()
 }
 line(g,'M-135 39L107 31M-135 82L100 77',null,2,'#694229')
 line(g,'M63 23L85 22L76 122L55 123Z','#898462')
 for(const y of [38,104])oval(g,75-y*.1,y,4,4,'#cbcaa9',0,ink)
 // Hand-brushed price ticket is part of the cold box, not a HUD button.
 at(g,28,-100,.065)
 line(g,'M-57 6V57L69 54L50 -18Z','#805337')
 line(g,'M-95 -35L58 -38L60 34L-97 32Z','#fff5d5',2.3)
 line(g,'M-88 -28L51 -31L52 27L-90 25Z',null,1.35,'#df9276')
 line(g,'M-77 -7L-66 -17V13M-74 14H-59 M-51 -3C-49 -24 -29 -22 -30 -3C-31 17 -54 25 -51 -3 M-20 -3C-18 -24 1 -22 1 -3C0 17 -23 25 -20 -3 M12 13V-13L38 -14L39 14L33 12 M12 1L37 0 M25 -13V0',null,4.2,'#ad4234')
 g.restore();g.restore()
}
function glint(g,x,y,t){
 const q=sin(t*4.3)
 at(g,x,y+4*q,0,1+.07*q)
 const d='M-13 -13L0 -6L14 -14L13 -5L1 5L-13 -4Z'
 line(g,d,'#ffd276',7,'#fff8db')
 line(g,d,'#fbb744',2.4)
 g.restore()
}
function pointToBasin(g,x,y,lean){
 // A bent index finger points down to the rim instead of asking twice for money.
 arm(g,x+31,y-12,lean)
 at(g,x,y,.05)
 line(g,'M39 -32L-4 -33Q-19 -34 -27 -17L-44 29Q-46 43 -32 40L-11 6Q-4 22 8 15Q23 22 29 9L43 3',flesh,2.6)
 line(g,'M-10 6L-6 -6M8 15L13 0M28 9L29 -2',null,1.9,'#905643')
 line(g,'M-22 -15Q-18 -25 -7 -20L10 -13Q14 -3 4 -2L-8 -5',flesh,2.1)
 g.restore()
}
function palm(g,x,y,grip,lean){
 arm(g,x+36,y,lean)
 at(g,x,y,-.11)
 if(grip){
  line(g,'M49 -19L10 -21Q-17 -34 -31 -4L-28 12Q-12 26 17 21L43 21',flesh,2.6)
  line(g,'M-31 -4Q-48 -4 -48 8Q-48 18 -36 16L-12 12Q7 14 8 4',flesh,2.4)
 }else{
  line(g,'M45 -20L17 -24Q-4 -52 -21 -47Q-30 -43 -20 -29L-10 -22L-54 -25Q-70 -24 -61 -13Q-78 -8 -64 1Q-72 9 -53 15Q-55 24 -39 27L-9 32Q15 36 46 16',flesh,2.6)
  line(g,'M-61 -13L-28 -9 M-64 1L-32 4 M-53 15L-30 16 M12 -12Q-1 -2 4 11',null,1.8,'#905643')
 }
 g.restore()
}
function coin(g,x,y,w,turn){
 at(g,x,y,turn,w/50)
 oval(g,0,2,25,25,'#828e8c',0,ink,2)
 oval(g,0,0,25,25,'#b9c7c1',0,ink,1.5);oval(g,0,0,21,21,'#eff0df',0,'#6e7e81',1.2)
 line(g,'M-18 -5L-14 -9V8M-17 8H-11M-8 0C-8 -12 2 -12 2 0C2 12 -8 12 -8 0M6 0C6 -12 16 -12 16 0C16 12 6 12 6 0 M-9 13Q1 16 10 12',null,2.1,'#464749')
 line(g,'M-17 -15L-13 -18 M-10 -19L-7 -20',null,2.2,'#fff')
 g.restore()
}
function pay(g,m,travel,hx,hy,withdraw){
 const hand=travel
 const x=lerp(315,hx,travel),y=lerp(388,hy-8,travel)-35*sin(PI*travel)
 const dx=lerp(315,hx-29,hand)-50*withdraw
 const dy=lerp(388,hy+4,hand)-35*sin(PI*hand)+34*ease((travel-.9)/.1)+300*withdraw
 // The fingers let go before the coin drops onto his palm.
 at(g,dx,dy,-.04+hand*.4)
 line(g,'M-48 36Q-47 -30 -25 -15L22 18Q42 28 7 78L-6 341L-149 334L-54 86Z',s.skin,2.6)
 line(g,'M-126 165L30 193L10 338L-164 333Z',s.red,2.8)
 g.restore()
 if(!m.paid)coin(g,x,y,66-21*travel,.12*sin(m.t*2)-.5*travel)
 at(g,dx,dy,-.04+hand*.4)
 line(g,'M-49 35Q-47 3 -19 3L0 7Q8 15 -3 21L-14 23Q-7 28 -14 36 M7 21Q29 7 31 17Q48 20 31 38L20 51Q16 58 8 54Q0 55 -6 48Q-16 40 7 21',s.skin,2.5)
 line(g,'M29 18L4 39M32 33L15 48',null,1.8,s.lid)
 g.restore()
}
function littleGrip(g,d,offset){
 g.save();g.scale(d,1);g.translate(0,offset)
 line(g,'M123 -25 Q158 -20 179 32L286 327L150 343L126 46L115 8Z',s.skin,2.7)
 line(g,'M118 101L212 78L327 325L119 329Z',s.red,2.5)
 line(g,'M133 -2Q114 1 105 -18L98 -29Q96 -39 112 -34L124 -25Q110 -53 128 -54Q143 -61 150 -43Q163 -39 161 -22Q171 -9 153 6',s.skin,2.7)
 line(g,'M124 -25L132 -15M147 -43L138 -38M161 -23L151 -20',null,1.8,s.lid)
 g.restore()
}
function draw(g,m){
 const {t,stage,age:a}=m
 const moving=stage==='coin'||stage==='basin'
 const move=moving?ease(a/.47):0
 const leaving=['carry','step','walk','stop','done'].includes(stage)
 const loading=stage==='fill'
 const u=loading?a:leaving||stage==='take'?3.2:-1
 const reach=stage==='carry'?ease((a-.14)/.46):leaving?1:0
 const extend=stage==='basin'?move:m.basin?1:0
 const slide=ease((u-2.25)/.78)
 // The hands first lift the load, dip under its weight, then settle.
 const dipTime=stage==='carry'?max(0,a-.44):0
 const sag=42*Math.exp(-6*dipTime)*sin(dipTime*13)
 const x=lerp(602,534,extend)-35*slide-16*reach+m.offset
 const y=lerp(412+2*sin(t*2),342,extend)-22*sin(PI*extend)+27*slide+31*reach+
  sag-24*sin(reach*PI)+(stage==='walk'?6*sin(a*15):0)
 const k=.96-.18*extend+.09*slide+.14*reach
 const serving=u>=0&&u<2.26
 const pulling=stage==='coin'?sin(PI*ease((a-.47)/.29)):0
 const waiting=stage==='offer'?ease(a/.27):moving?1-ease(a/.32):0
 // The seller catches the far lip as the child lets go, then reopens his
 // palm when the payment is missing. No hand passes through the bowl.
 const catchLip=stage==='basin'?ease((a-.07)/.35)*(1-ease((a-.49)/.28)):0
 const point=waiting*Number(m.paid&&!m.basin)
 const ask=waiting*Number(!m.paid&&m.basin)
 const push=slide*(1-reach)
 const ready=loading?ease((u-2.26)/.13)*(1-slide):0
 const px=526+pulling*95+push*101+reach*189+ready*106+108*point-97*ask+60*catchLip
 const py=227+4*sin(3*t)-pulling*33+push*97+reach*52+ready*72+(33+9*sin(a*6))*point+43*ask+61*catchLip
 const spoon=ease((u-.34)/1.18),dip=ease((u-1.41)/.58),withdraw=ease((u-1.95)/.38)
 const sx=132+spoon*403+withdraw*76,sy=303-118*sin(PI*spoon)-84*spoon+101*dip-41*withdraw
 const lean=216*ease((u+.001)/.28)*(1-spoon)+30*ask+14*point+18*catchLip
 estate(g,m)
 seller(g,t,m.basin&&m.paid&&!serving,serving?-1:m.basin&&!m.paid?-1.1:point?-.7:-.3,m.r.speaking?.('vendor'),lean)
 counter(g,287)
 chest(g,m,u)
 // Fixed tap on the counter. The near stream crosses the far rim, with
 // the ripple registered to the stream rather than the bowl centre.
 at(g,329,298)
 oval(g,0,0,33,8,'#6c7871',0,ink)
 line(g,'M-14 -2L-14 -66Q-14 -113 24 -113L122 -113Q146 -113 146 -86L146 -59L124 -59L124 -78Q124 -90 108 -90L27 -90Q11 -90 11 -67L11 -2Z','#98afb1',2.3)
 line(g,'M-7 -7L-7 -75Q-7 -106 24 -106L117 -106M139 -80L139 -62',null,3.7,'#d6edda')
 line(g,'M-17 -45L15 -45L15 -32L-16 -32Z M119 -66H150V-56H119Z','#586e73',2)
 oval(g,0,-77,15,14,'#96533a',0,ink)
 at(g,0,-77,ease((u-.07)/.2)*1.4-ease((u-1.02)/.2)*1.4)
 line(g,'M-28 -9L-17 -10L0 -5L24 -11L29 7L18 10L0 6L-28 10Z','#c8423b',2.2)
 oval(g,0,0,4,4,'#dad5a8',0,ink,1.6)
 g.restore();g.restore()
 if(serving){
  const approach=ease(u/.28)
  const h=lerp(px+36,sx+114,approach),b=lerp(py,sy-63,approach)
  arm(g,h,b,lean)
  at(g,sx,sy,.045*sin(t*5))
  line(g,'M21 -20L128 -81L141 -66L45 2Z','#b8784b',2.3)
  line(g,'M-68 -17L45 -24L64 -14L68 6L-56 18L-68 5Z','#d9b775')
  line(g,'M-67 4L60 -7',null,1.9,'#83512a')
  at(g,h-sx,b-sy,.99,.85);hand(g);g.restore()
  if(u<1.95){
   if(u<1.29)curd(g,0,-21,101,36,true)
   for(let j=0;j<3;j++){
    const f=(u*2.3+j*.36)%1
    if(spoon<.98)oval(g,-40+33*j,8+65*f,2.5,4.5,'#b8f7ec',.05,'#489896',1.2)
   }
  }
  g.restore()
 }else{
  if(point>.38)pointToBasin(g,px,py,lean)
  else palm(g,px,py,slide>.1||pulling>.5||ready>.1||catchLip>.5,lean)
  if(stage==='coin'&&move===1&&a<.56)coin(g,px,py-9,44,-.42)
 }
 oval(g,x+7,412-10*extend+31*slide+30*reach,136*k,18*k,'#533a2440')
 at(g,x,y,m.water.level*.033,k)
 drawBasin(g,0,0,284,{full:u>=1.95,slosh:m.water.level,curd:m.water.curd,danger:m.spray||0,t})
 if(u>=0&&u<1.95){
  const f=ease((u-.39)/.88)
  g.save();g.beginPath();g.ellipse(0,-32,131,39,0,0,2*PI);g.clip()
  g.globalAlpha=clamp(f*8);oval(g,0,13-37*f,131,32,'#9ceade',0,'#448c8e',2)
  for(let i=0;i<2;i++){
   const v=(t*2+i*.5)%1
   oval(g,-83,-1-20*f,10+43*v,4+9*v,null,0,'#e5fff1',2.8-1.8*v)
  }
  g.restore()
 }
 if(leaving||!m.basin||stage==='basin'&&a<.74){
  const slip=stage==='basin'?ease((a-.47)/.27):stage==='carry'?1-ease(a/.24):0
  littleGrip(g,1,305*slip)
 }
 if(leaving)littleGrip(g,-1,stage==='carry'?301*(1-ease(a/.24)):0)
 g.restore()
 // Overlap the near edge of the basin as the tofu is lowered. Its bottom
 // disappears under the surface only once it actually touches the water.
 if(loading&&u>=1.29&&u<1.95){
  at(g,sx,sy,.045*sin(t*5))
  curd(g,0,-21,101,36,true)
  g.restore()
 }
 if(loading&&u>=1.95&&u<2.54){
  const age=(u-1.95)/.59
  g.save();g.globalAlpha=1-age
  for(const sign of [-1,1]){
   const dx=x+sign*(49+48*age),dy=y-34+18*age-55*sin(age*PI)
   oval(g,dx,dy,4,7,'#ccfff5',.54*sign,'#418887',1.5)
   oval(g,dx+13*sign,dy+14,2,3,'#ccfff5')
  }
  g.restore()
 }
 if(loading&&u>.14&&u<1.46){
  const flow=clamp((u-.14)/.29),tail=clamp((u-1.17)/.29)
  const spout=464,top=240,btm=y-17
  const y1=lerp(top,btm,tail),y2=lerp(top,btm,flow)
  poly(g,[[spout-1,y1],[spout,y2]],'#438992',12)
  poly(g,[[spout-1,y1],[spout,y2]],'#a3eee8',8)
 }
 if(!m.paid||stage==='coin'&&a<.71)pay(g,m,stage==='coin'?move:0,stage==='coin'&&a>.47?526:px,py,ease((a-.47)/.24)*(stage==='coin'?1:0))
 if(stage==='offer'){
  if(!m.paid)glint(g,315,327,t)
  if(!m.basin&&!m.paid)glint(g,602,308,t+.31)
  if(m.basin&&!m.paid&&a<1.1){
   at(g,727,147)
   line(g,'M-4 -11L-17 -29M-14 3L-37 -6M-13 14L-31 25',null,4,'#fff6c5')
   g.restore()
  }
 }else if(stage==='take'){
  // Direct attention to both actual grips, not the tofu in the middle.
  for(const side of [-1,1])glint(g,x+side*105,y-84,t)
 }
}

class Order{
 constructor(r,saved){
  this.r=r;this.t=0;this.age=0;this.offset=0;this.velocity=0;this.held=false
  this.water=new Water()
  const s=saved?.version===15||saved?.version===16?saved:null
  this.paid=!!(r.flags.paid||s?.paid||r.step==='take')
  this.basin=!!(s?.basin||r.step==='pay'||r.step==='take')
  if(this.paid)r.flags.paid=true
  this.stage=this.paid&&this.basin?(s?.stopped?'done':s?.held?'step':s?.filled?'take':'fill'):'offer'
  // Both items can have been committed before the pour was shown. Replay
  // only that non-interactive motion, never a finished payment.
  if(this.stage==='fill'){
   if(!s&&saved?.phase>=2)this.stage='take'
   else if(Number.isFinite(s?.pourAt))this.age=clamp(s.pourAt,0,3.05)
  }
  if(!saved&&!this.paid&&!this.basin)r.cue('welcome')
 }
 save(){
  // This extends the V15 save without breaking backward compatibility.
  return {version:15,paid:this.paid,basin:this.basin,filled:this.progress>=.62,
   pourAt:this.stage==='fill'?this.age:0,held:this.progress>=.74,stopped:this.progress>=.90}
 }
 get progress(){
  if(this.stage==='done')return 1
  if(this.stage==='stop')return .9+.1*clamp(this.age/.76)
  if(this.stage==='step'||this.stage==='walk')return .86
  if(this.stage==='carry')return .74+.12*clamp(this.age/.85)
  if(this.stage==='take')return .62
  if(this.stage==='fill')return .36+.26*clamp(this.age/3.05)
  return .18*(Number(this.paid)+Number(this.basin))
 }
 get label(){
  if(this.stage==='offer')return this.paid?'遞盆':'畀錢'
  if(this.stage==='coin'||this.stage==='basin'||this.stage==='fill')return '等一等'
  return this.stage==='step'?'起步':this.stage==='walk'?'收步':this.stage==='stop'?'企穩':'接穩'
 }
 get task(){
  if(this.stage==='offer'){
   if(this.basin)return '還欠一百日圓，點硬幣'
   if(this.paid)return '錢收好了，再遞空盆'
   return this.age<3.5?'先遞硬幣，還是空盆？':'點物件，或按 ← 遞錢、→ 遞盆'
  }
  if(this.stage==='coin'||this.stage==='basin')return this.stage==='coin'?'一百日圓，剛剛好':'把空盆放在檔口'
  if(this.stage==='fill')return '看着豆腐滑進盆裏'
  if(this.stage==='take')return '點盆沿，雙手接穩'
  if(this.stage==='step')return '輕推再鬆手，或點一下試走'
  if(this.stage==='carry')return '原來盛了水這麼重'
  if(this.stage==='walk')return this.automatic?'再點一下，提早收步':'鬆手停步，留意盆裏的水'
  return this.gentle?'輕輕收步，水也穩了':'腳停了，水還會向前晃'
 }
 get sub(){
  const v=this.r.speech
  if(v?.text&&v.subEnd>this.r.t)return v.text
  if(this.stage==='offer'&&this.age<2.3){
   if(this.basin&&!this.paid)return '咦，原來唔可以用個盆換豆腐？'
   if(this.paid&&!this.basin)return '差啲要用隻手裝豆腐添！'
  }
  if(this.stage==='step'&&this.age<1.7)return '豆腐呀，你唔好心急過我啦！'
  return ''
 }
 get target(){
  if(this.stage==='offer')return this.paid?[602,405]:[315,390]
  return [499,350]
 }
 get point(){
  if(this.stage==='offer'&&!this.paid)return [420,390]
  return ['offer','take','step'].includes(this.stage)?[444,390]:this.target
 }
 get phase(){return this.stage==='offer'?0:1}
 setStage(stage){this.stage=stage;this.age=0}
 offer(item){
  if(this.stage!==item&&['coin','basin'].includes(this.stage)&&this.age>.16){
   this.next=item
   return
  }
  if(this.stage!=='offer'||item==='coin'&&this.paid||item==='basin'&&this.basin)return
  this.setStage(item)
 }
 take(){
  if(this.stage!=='take')return
  this.setStage('carry');this.r.save?.()
 }
 walk(sign=1,automatic=true){
  if(this.stage!=='step')return
  this.walkSign=sign;this.automatic=automatic
  this.setStage('walk');this.r.sound('step')
 }
 answer(){
  if(this.stage==='offer')this.offer(this.paid?'basin':'coin')
  else if(this.stage==='coin'||this.stage==='basin')this.offer(this.stage==='coin'?'basin':'coin')
  else if(this.stage==='take')this.take()
  else if(this.stage==='step')this.walk()
  else if(this.stage==='walk'&&this.age>.08)this.brake=true
 }
 tap(x,y){
  if(!Number.isFinite(x)||!Number.isFinite(y))return
  if(['offer','coin','basin'].includes(this.stage)){
   if(!this.paid&&(hypot(x-315,y-390)<101||(x<198&&y>146&&y<256)))this.offer('coin')
   else if(!this.basin&&abs(x-602)<165&&y>=243&&y<510)this.offer('basin')
   else if(this.basin&&!this.paid&&hypot(x-429,y-270)<76)this.offer('coin')
   else if(hypot(x-526,y-227)<88)this.answer()
  }else if(this.stage==='take'&&abs(x-499)<170&&abs(y-350)<118)this.take()
  else if(this.stage==='step')this.walk(x<462?-1:1)
  else if(this.stage==='walk'&&this.age>.08)this.brake=true
 }
 tick(dt,x=0,y=0){
  if(!(dt>0)||!Number.isFinite(dt))return false
  if(this.stage==='done')return true
  this.spray=max(0,(this.spray||0)-dt*1.7)
  const held=hypot(x,y)>.22,fresh=held&&!this.held
  this.held=held
  if(fresh){
   if(this.stage==='offer')this.offer(this.basin||!this.paid&&x<=0?'coin':'basin')
   else if(this.stage==='take')this.take()
   else if(this.stage==='step')this.walk(x<0?-1:1,false)
  }
  const before=this.age;this.t+=dt;this.age+=dt
  const hits=t=>before<t&&this.age>=t
  if(this.stage==='coin'||this.stage==='basin'){
   if(hits(.47)){
    if(this.stage==='coin'){
     this.paid=this.r.flags.paid=true
     this.r.cue('coin');this.r.audio?.phrase?.('paid')
    }else{this.basin=true;this.r.cue('clink')}
    this.r.save?.()
   }
   if(hits(.77)){
    this.setStage(this.basin&&this.paid?'fill':'offer')
    if(this.next){this.offer(this.next);this.next=null}
   }
  }else if(this.stage==='fill'){
   if(hits(.15))this.r.cue('pour')
   if(hits(1.95)){this.r.cue('droplets');this.water.impulse(6)}
   if(hits(1.99))this.r.cue('take')
   if(hits(3.05)){this.setStage('take');this.r.save?.()}
  }else if(this.stage==='carry'){
   if(hits(.46)){this.water.impulse(-9,2);this.r.cue('place')}
   if(hits(.85)){this.setStage('step');this.r.save?.()}
  }else if(this.stage==='walk'){
   const rate=this.automatic?clamp(this.age/.27,.2,1):clamp(hypot(x,y))
   const moving=!this.brake&&(this.automatic?this.age<.49:held&&this.age<.78)
   // Make a real reversal possible on the first safe step. Preserve the
   // spring's previous velocity so the wave continues across the bowl.
   if(!this.automatic&&abs(x)>.2)this.walkSign=Math.sign(x)
   this.velocity=moving?this.walkSign*rate*400:0
   this.offset+=this.velocity*.37*dt
   if(!moving){
    this.r.sound('step');this.setStage('stop')
    this.gentle=abs(this.water.prevX)<=.54&&abs(this.water.level)<.45
    if(!this.gentle){this.r.cue('drip');this.spray=1}
   }
  }else if(this.stage==='stop'&&hits(.76)){
   this.setStage('done');return true
  }
  this.water.grace=1
  this.water.tick(dt,{vx:this.velocity,vy:0})
  return false
 }
 render(g){
  g.save();g.lineJoin='round';g.lineCap='round'
  draw(g,this)
  g.restore()
 }
}
export function vendor(r,saved){return new Order(r,saved)}
