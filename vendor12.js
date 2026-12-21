// Camera over the cold box, then Shin's view over the counter. Position in
// these setups is independent of the walking scene and of the audio clock.
import { shinPaint as s } from './cels.js'
import { drawBasin } from './basin.js'

const {sin,cos,PI,abs,min,max,hypot}=Math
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
function guide(g,x,y,t,dir=0,held=false){
 const a=4*sin(4.8*t)
 at(g,x,y)
 oval(g,0,0,17+a,17+a,null,0,'#553725',3.6)
 oval(g,0,0,17+a,17+a,null,0,'#fff9dc',2.2)
 oval(g,0,0,10,10,held?'#8ee8a7':'#ffbd39',0,'#572b24',2.5)
 g.rotate(dir)
 g.translate(-30-a*.4,0)
 const d='M-13 -12L2 0L-13 12L-4 12L11 0L-5 -12Z'
 line(g,d,'#ffb52e',5.5,'#ffffdd')
 line(g,d,'#ffb52e',2)
 g.restore()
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
function box(g,m){
 estate(g,m)
 counter(g,76)
 line(g,'M95 96 L855 93 L885 512 L64 515Z','#875234',3)
 line(g,'M99 80L864 80L887 486L68 490Z','#d9b777',3)
 line(g,'M122 98L840 98L859 464L101 466Z','#f0d79a',2)
 line(g,'M134 106L828 106L844 456L115 458Z','#92acaa',2.6)
 line(g,'M152 119L817 118L830 441L132 444Z','#507c80',2)
 line(g,'M154 133Q337 130 617 134L816 132L827 434L136 437Z','#84cfc4',1.7,'#356b70')
 line(g,'M153 136L791 136L177 158L148 395Z','#67b4af',0)
 line(g,'M158 140L326 140M364 140H581M580 431H805 M120 450L124 361M134 227L140 114L302 114',null,3,'#d8f4d9')
 for(const [x,y] of [[102,80],[763,80],[77,457],[787,454]]){
  at(g,x,y)
  line(g,'M0 0L98 -1L97 33L1 33Z','#8c7f54')
  line(g,'M0 3H98',null,2.8,'#c8c394')
  for(let i=0;i<2;i++){
   oval(g,15+67*i,16,5,5,'#dfd69e',0,ink,1.8)
   line(g,i?'M79 19L85 14':'M12 14L18 18',null,1.6)
  }
  g.restore()
 }
 for(let i=0;i<23;i++){
  const u=(m.t*.54+i*.731)%1,x=166+(i*229%602),y=157+i*131%250
  at(g,x+u*14,y+sin(i+m.t*2)*4,0,sin(u*PI)*.75+.3)
  line(g,'M-13 1L5 -1 M12 2L20 1',null,2,'#cef6e0')
  g.restore()
 }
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
function cutting(g,m){
 const [x,y]=m.point
 // Metal tray under a single block. The four lines only split when the
 // vendor has passed that location, rather than revealing a completed grid.
 curd(g,480,277,500,240,true)
 for(let i=0;i<min(4,Math.floor(m.i/3)+1);i++){
  const [x0,y0,x1,y1]=slices[i]
  const current=m.i<3*i+3
  if(current){
   g.setLineDash([6,10]);poly(g,[[x0,y0],[x1,y1]],'#bf7a54',2.6);g.setLineDash([])
  }
  if(!current||x0!==x||y0!==y){
   const p=current?[x,y]:[x1,y1]
   poly(g,[[x0+2,y0+2],[p[0]+2,p[1]+2]],'#bfd4b1',5)
   poly(g,[[x0,y0],p],'#407975',2.6)
  }
 }
 const [a,b,c,d]=slices[Math.floor(m.i/3)],angle=Math.atan2(d-b,c-a)
 const side=clamp((x-480)/153,-1,1)
 // The steel divider is always held on its rounded wooden spine.
 at(g,x,y,angle)
 line(g,'M-55 -4L8 -3L2 9L-57 9Z','#73a7ad',1.8)
 line(g,'M-53 -3L6 -2',null,2.8,'#d8f3e2')
 g.restore()
 at(g,x,y,-side*.44)
 line(g,'M-8 0L-11 -64L12 -65L8 -1Z','#915936')
 line(g,'M-4 -61L-4 -7',null,3,'#daa571')
 line(g,'M-16 -61L-26 -517L21 -518L18 -52Z',flesh,2.3)
 line(g,'M-36 -548L-35 -194L32 -200L28 -548Z',coat,2.4)
 g.translate(0,-58);hand(g)
 g.restore()
 const [tx,ty]=m.target
 guide(g,tx,ty,m.t,angle)
}
function scooping(g,m){
 const [x,y]=m.point
 // Leave one slot between the unsold tofu and the wet bamboo rails.
 for(const [cx,cy] of [[614,176],[217,291],[615,292],[214,392]]){
  // The rail exit sits on the near right of the box.
  curd(g,cx,cy,104,65)
 }
 g.save();g.setLineDash([3,12]);poly(g,[m.point,...passage.slice(m.i+1)],'#d7fbed',3);g.restore()
 const [tx,ty]=m.target
 for(const [xx,yy] of passage.slice(m.i+2,-1))oval(g,xx,yy,5,4,'#cef6dd',0,'#62978d')
 // The paddle trails water. The shadow is registered to its actual position.
 at(g,x,y,.025*sin(m.t*3))
 oval(g,8,13,87,43,'#32696244')
 line(g,'M-14 -28L-7 -143H19L14 -28Z','#aa703d')
 line(g,'M-8 -112L8 -115L6 -68L-8 -65Z','#733c21')
 line(g,'M-65 -43L67 -43L72 41L-71 42Z','#e5ba71',2.3)
 line(g,'M-54 -36V35 M55 -32V32',null,2,'#ad7956')
 curd(g,0,-7,97,57,true)
 line(g,'M-83 -16Q-116 22 -67 47M76 -26Q103 -4 75 33 M-60 46L-23 45',null,3.6,'#e4fbdf')
 line(g,'M-16 -127L-15 -522L30 -531L27 -125Z',flesh)
 g.translate(5,-105);hand(g)
 g.restore()
 guide(g,tx,ty,m.t,Math.atan2(ty-y,tx-x))
}
function seller(g,t,smile,look){
 // The low, close lens in 246-C looks past his upturned brim.
 at(g,813,164,.044*sin(t*2.4),.88)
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
 line(g,smile?'M-27 64Q-3 78 23 57Q10 89 -3 83Q-18 81 -27 64Z':'M-24 64Q-8 71 13 61',smile?s.mouth:null,2.5)
 line(g,'M-82 -57L-87 -113Q-66 -141 37 -135L68 -79Z','#79aba3')
 line(g,'M-59 -60Q-59 -131 8 -136L43 -134L72 -67Z','#a5cec0')
 line(g,'M-85 -57Q-20 -100 64 -76Q119 -66 133 -46Q35 -71 -16 -52Q-53 -42 -85 -57Z','#7ea89c')
 g.restore()
}
function arm(g,x,y){
 const ex=clamp(x+79,412,615),ey=215+abs(x-540)*.2
 const pts=[[718,233],[ex,ey],[x,y]]
 poly(g,pts,ink,42);poly(g,pts,flesh,37)
 at(g,718,233,Math.atan2(ey-233,ex-718))
 line(g,'M-14 -43Q40 -56 83 -36L72 31L-13 36',coat,2.5)
 line(g,'M67 -31L60 24',null,1.8,'#4c7860')
 g.restore()
}
function littleHands(g){
 for(const d of [-1,1]){
  g.save();g.scale(d,1)
  line(g,'M123 -25 Q158 -20 179 32L224 158L165 176L126 46L115 8Z',s.skin,2.7)
  line(g,'M117 79L206 55L239 156L140 161Z',s.red,2.5)
  line(g,'M133 -2Q114 1 105 -18L98 -29Q96 -39 112 -34L124 -25Q110 -53 128 -54Q143 -61 150 -43Q163 -39 161 -22Q171 -9 153 6',s.skin,2.7)
  line(g,'M124 -25L132 -15M147 -43L138 -38M161 -23L151 -20',null,1.8,s.lid)
  g.restore()
 }
}
function bowl(g,m){
 const x=m.bowl,y=388,k=m.sway,progress=m.phase===2?m.amount:1
 oval(g,x+15,y+88,148,16,'#533a244f')
 at(g,x,y,k*.063)
 drawBasin(g,0,0,284,{full:m.done,slosh:k*.5,t:m.t})
 if(!m.done){
  g.save();g.beginPath();g.ellipse(0,-32,131,38,0,0,2*PI);g.clip()
  oval(g,0,14-37*progress,131,32,'#9ceade',-.102*k,'#448c8e',2)
  if(m.phase===2){
   for(let i=0;i<2;i++){
    const f=(m.t*2+i*.5)%1
    const a=m.jet-x
    oval(g,a,-1-20*progress,10+48*f,5+12*f,null,0,'#e5fff1',2.8-1.8*f)
   }
  }
  line(g,'M-81 -12L-46 -13 M35 -23L55 -24 M68 -24L75 -24',null,2.4,'#dfffe6')
  g.restore()
 }
 littleHands(g)
 g.restore()
}
function fill(g,m){
 const t=m.t,pour=m.phase===2,tofu=m.phase===3
 const swing=ease((t-m.switched)/.36),spout=lerp(m.prevX,m.jet,swing)
 const lift=tofu?m.amount:0
 const y=pour?198+7*sin(t*2.9)-48*sin(PI*swing):207+159*ease(lift)
 const x=spout+(tofu?0:52)
 const retract=116*ease((lift-.78)/.22)
 const theta=pour?.13*sin(t*3.8):.038*sin(t*3)
 const handX=x-105-retract,handY=y-(pour?21:28)-sin(theta)*106
 estate(g,m)
 seller(g,t,m.caught,(x-500)/245)
 counter(g,296)
 arm(g,handX,handY)
 if(!tofu){
  // Keep the stream attached to the lip even as the wooden scoop tilts.
  at(g,x,y,theta)
  line(g,'M-175 -36L21 -24L23 -9L-177 -21Z','#dfaa54')
  line(g,'M-53 -51L50 -80L71 -7Q45 35 -42 23Z','#d7ad66')
  line(g,'M-45 -27L56 -56 M-42 7L66 -23',null,5.5,'#77604c')
  oval(g,0,-65,54,17,'#8addcf',-.25,ink,2.1)
  line(g,'M-39 -60L-9 -69 M-2 -70L8 -73',null,3.1,'#dbfff4')
  g.restore()
 }
 if(pour){at(g,handX,handY,.02+theta,.79);hand(g);g.restore()}
 bowl(g,m)
 if(pour&&swing<.94){
  for(let i=0;i<3;i++)oval(g,spout-6+i*4,y+16+swing*(24+i*24),3,6,'#a5ebda',.06,'#529da0',1)
 }else if(pour){
  const base=clamp((m.jet-m.bowl)/133,-1,1)
  const by=m.caught?386-18*m.amount:434
  const w=6+sin(t*10)
  g.beginPath();g.moveTo(spout-4,y-51)
  g.bezierCurveTo(spout-21,y-36,spout-11,by-56,spout-w,by)
  g.quadraticCurveTo(spout,by+6,spout+w,by)
  g.bezierCurveTo(spout+8,by-32,spout-5,y-60,spout+14,y-55)
  g.fillStyle='#93eadf';g.fill();g.lineWidth=1.8;g.strokeStyle='#338e92';g.stroke()
  poly(g,[[spout+2,y-32],[spout+1,by-14]],'#d2fce5',2.5)
  for(let i=0;i<7;i++){
   const z=(t*2.5+i*.14)%1
   oval(g,spout+base*6+(i%2?-1:1)*z*42,by-36*z*(1-z)*4,2.8,5,'#b2f7de',z*4,'#429895',1.3)
  }
 }else if(!m.done){
  at(g,x-retract,y,theta)
  line(g,'M-194 -47L-62 -22L-66 6L-197 -29Z','#b87f41')
  line(g,'M-97 -24L54 -39L85 5L-54 23Z','#e1b36b')
  at(g,-105,-28,0,.79);hand(g);g.restore()
  g.translate(retract,0)
  line(g,'M-72 -44L69 -50L72 -7L-6 13L-74 -8Z','#d4e4bd',2.3,'#54776e')
  line(g,'M-72 -44L-2 -66L69 -50L-7 -24Z','#fffdec',2.3,'#6d8573')
  line(g,'M-8 -23L-6 12',null,2,'#819278')
  g.restore()
 }
 if(!m.caught)guide(g,m.jet,314,t,m.bowl<m.jet?0:PI)
}

// Support many short touches rather than requiring a long drag. Each guide
// stops at the next registration notch, and the stick can take over at any time.
const slices=[[230,237,730,237],[730,317,230,317],[397,397,397,157],[563,157,563,397]]
const passage=[[230,178],[467,178],[467,293],[341,293],[341,397],[739,397],[739,172]]
const count=[12,6,3,1],weights=[0,.285,.533,.85,1]
function way(m){
 if(m.phase===1)return [passage[m.i],passage[m.i+1]]
 const [x0,y0,x1,y1]=slices[Math.floor(m.i/3)]
 const p=i=>[lerp(x0,x1,i/3),lerp(y0,y1,i/3)]
 return [p(m.i%3),p(m.i%3+1)]
}
class Order {
 constructor(r,saved){
  this.r=r;this.t=0
  this.phase=Number.isInteger(saved?.phase)?clamp(saved.phase,0,3):0
  this.i=Number.isInteger(saved?.i)?clamp(saved.i,0,count[this.phase]-1):0
  this.amount=Number.isFinite(saved?.amount)?clamp(saved.amount,0,.999):0
  this.bowl=Number.isFinite(saved?.bowl)?clamp(saved.bowl,240,720):480
  this.sway=0;this.velocity=0;this.goal=null;this.done=false
  this.auto=false;this.fumble=0;this.drops=0;this.bonus=false;this.warn=0
  this.quote='';this.stop=0;this.splashed=false;this.switched=-10;this.prevX=this.jet
 }
 save(){return {phase:this.phase,i:this.i,amount:this.amount,bowl:this.bowl}}
 get point(){
  if(this.phase>=2)return [this.bowl,388]
  const [[x,y],[a,b]]=way(this)
  return [lerp(x,a,this.amount),lerp(y,b,this.amount)]
 }
 get target(){return this.phase>=2?[this.jet,355]:way(this)[1]}
 get jet(){
  // The dipper follows the vendor's natural sweep, pausing when the
  // stream misses the bowl. The last transfer has a shorter side arc.
  if(this.phase===2){
   const swings=[[328,634,421],[628,350,543],[346,665,373]][this.i]
   const p=this.amount<.6?0:1
   return lerp(swings[p],swings[p+1],ease(p?(this.amount-.6)/.4:this.amount/.6))
  }
  return lerp(626,440,ease(this.amount/.4))+88*sin(PI*clamp((this.amount-.4)/.6)*2)
 }
 get margin(){return (this.phase===3?39:73)+(this.bonus?32:0)}
 get caught(){return abs(this.jet-this.bowl)<this.margin}
 get progress(){
  if(this.done)return 1
  return lerp(weights[this.phase],weights[this.phase+1],(this.i+this.amount)/count[this.phase])
 }
 get sub(){return this.t<this.stop?this.quote:''}
 get label(){
  if(this.phase===0)return '沿線'
  if(this.phase===1)return '托起'
  return this.phase===2?'接水':'接穩'
 }
 get task(){
  if(this.phase===0)return '向黃圈推桿或點一下，沿線切'
  if(this.phase===1)return '沿水路托出豆腐，跟着黃圈走'
  if(this.phase===2)return '左右移動藍盆，接水 '+(this.i+1)+'/3'
  return this.caught?'微調藍盆，讓豆腐慢慢滑入':'移到豆腐正下方，接穩它'
 }
 say(text){this.quote=text;this.stop=this.t+2.1}
 tap(x,y){
  if(this.done)return
  if(this.phase<2){
   const [a,b]=this.target
   const [px,py]=this.point
   const dx=a-px,dy=b-py
   if(hypot(x-a,y-b)<75||((x-px)*dx+(y-py)*dy>0&&abs((x-px)*dy-(y-py)*dx)/hypot(dx,dy)<62))this.auto=true
   else if(this.stop<this.t)this.say(this.phase?'順住白點，慢慢托過去。':'黃圈喺邊，叔叔就切去邊。')
  }else this.goal=clamp(x,240,720)
 }
 drag(x,y){this.tap(x,y)}
 answer(){
  if(this.phase<2)this.auto=true
  else this.goal=this.jet
 }
 next(){
  const p=this.phase
  if(p<2){
   this.auto=false
   if(p===1)this.r.cue(this.i%2?'droplets':'drip')
   else if(this.i%3===2)this.r.sound('wooden')
   else this.r.sound('click')
  }else{
   if(p===2)this.r.cue('droplets')
   if(p===2&&this.i<2){this.switched=this.t;this.prevX=this.jet}
  }
  if(++this.i>=count[p]){
   if(p===3){
    this.done=true;this.amount=1;this.r.cue('place')
    return
   }
   this.phase++;this.i=0;this.switched=-10
   this.say(['唔該，我要最滑嗰件！','我個盆大過我塊面呀！','慢慢嚟，我接得住！'][p])
  }
  this.amount=0;this.goal=null;this.fumble=0;this.splashed=false
 }
 tick(dt,x=0,y=0){
  if(this.done)return true
  this.t+=dt
  if(this.phase<2){
   const [[a,b],[tx,ty]]=way(this)
   const dx=tx-a,dy=ty-b,len=hypot(dx,dy)
   if(hypot(x,y)>.14)this.auto=false
   const effort=this.auto?1:clamp((dx*x+dy*y)/len)
   if(effort>.12)this.amount+=dt*(this.phase===0?116:117)*effort/len
   if(this.amount>=1-1e-7)this.next()
   return false
  }
  if(abs(x)>.14)this.goal=null
  const desired=this.goal===null?x:clamp((this.goal-this.bowl)/23,-1,1)
  const old=this.velocity
  this.velocity=lerp(this.velocity,desired*326,1-Math.exp(-dt*19))
  this.bowl=clamp(this.bowl+this.velocity*dt,240,720)
  this.sway=clamp(this.sway*Math.exp(-dt*4)+(old-this.velocity)/475,-1,1)
  if(this.caught){
   this.amount+=dt/(this.phase===2?4.8:6.8)
   this.fumble=0;this.splashed=false
   if(this.t>this.warn&&this.amount<.95){
    // Give the first catch of each stream a distinct pour. Short drops
    // afterwards leave the sound of a miss easy to distinguish.
    const stream=this.phase===2&&this.poured!==this.i
    if(stream)this.poured=this.i
    this.r.cue(stream?'pour':this.phase===3?'droplets':'drip')
    this.warn=this.t+(stream?1.84:1.44)
   }
   if(this.amount>=1-1e-7)this.next()
  }else{
   this.fumble+=dt
   if(this.fumble>.79&&!this.splashed&&this.amount>.02){
    this.splashed=true
    if(this.phase===2&&abs(this.jet-this.bowl)>123){
     this.r.flags.spills=(this.r.flags.spills||0)+1;this.r.cue('spill');this.drops++
     if(this.r.flags.support&&this.drops>=2)this.bonus=true
    }
    this.say(this.phase===2?'喂，個盆喺呢邊呀！':'叔叔托住先，等我接返。')
   }
   if(this.r.flags.support&&this.fumble>3.2)this.bonus=true
  }
  return this.done
 }
 render(g){
  g.save();g.lineJoin='round';g.lineCap='round'
  if(this.phase<2){
   box(g,this)
   if(this.phase)scooping(g,this)
   else cutting(g,this)
  }else fill(g,this)
  g.restore()
 }
}
export function vendor(r,saved){return new Order(r,saved)}
