// 246-C, park sequence. All contacts, paw marks, wheels and the children's
// strides are keyed to ground distance. Nothing advances on a scene timer.
import {drawKid,Acting} from './shin.js'
import {neighbour} from './neighbours.js'
import {prop} from './propsC.js'
const {sin,cos,PI,abs,min,max}=Math
const clamp=(n,a=0,b=1)=>max(a,min(b,n)),smooth=x=>clamp(x)**2*(3-2*clamp(x))

const finish=2460, pace=235, anchor=253, middle=408
const shrub=1365, ballY=345
// Two paths through one stretch. Footprints anticipate the bend rather than
// grade the player. Walking beside the group is always a valid choice.
function trail(d,team){
 const curve=smooth((d-180)/580)-smooth((d-1280)/760)
 return middle+(team?-52:47)*curve
}
const shade='#52372742',outline='#3e2d2b'
function oval(g,x,y,w,h,c,edge=0,a=0){
 g.beginPath();g.ellipse(x,y,w,h,a,0,2*PI);g.fillStyle=c;g.fill()
 if(edge){g.lineWidth=edge;g.strokeStyle=outline;g.stroke()}
}
const cache=new Map()
function cel(g,s,c,w=1.6,ink=outline){
 let p=cache.get(s)
 if(!p){p=new Path2D(s);cache.set(s,p)}
 if(c){g.fillStyle=c;g.fill(p)}
 if(w){g.lineWidth=w;g.strokeStyle=ink;g.stroke(p)}
}
function pathMark(g,x,y,team,side,lit){
 g.save();g.translate(x,y+side*6);g.rotate(-.24*side)
 const color=lit?(team?'#286991':'#964426'):'#a8794650'
 if(team){
  cel(g,'M-5 -5Q9 -9 14 -1Q16 8 -4 6Z M-8 -4L-8 5Q-18 7 -17 0Q-17 -6 -8 -4Z',color,1.4,'#fff3cc')
 }else{
  cel(g,'M-6 -2C-8 -7 -5 -11 0 -7Q7 0 0 7Q-7 11 -6 2Z',color,1.2,'#fff3cc')
  for(let i=-1;i<=1;i++)oval(g,10-abs(i)*4,i*7,3.8,2.7,color,0,i*.42)
 }
 g.restore()
}
function flags(g,x,y,team){
 g.save();g.translate(x,y)
 oval(g,0,1,20,4,shade)
 cel(g,'M-3 0L-2 -100L2 -100L3 0Z','#fff5de')
 oval(g,0,-103,5,5,'#ffc135',1.4)
 cel(g,'M2 -99Q15 -105 34 -95L60 -92L39 -78Q20 -83 2 -75Z',team?'#4588c1':'#e06441')
 cel(g,'M9 -95L15 -86L8 -80M19 -96L25 -88L19 -83',null,3,'#fff8d5')
 g.restore()
}
function planeTree(g,x){
 g.save();g.translate(x,0)
 cel(g,'M-43 292Q-25 264 -23 225L-25 148L-81 93L-68 76L-17 114L-18 45L14 51L13 141L70 84L84 100L22 175L22 246L40 291Z','#82613e',2.1,'#433b2c')
 cel(g,'M-36 290L-17 252L-21 143L-66 100L-13 133L-13 57L-2 47L1 108L-11 148L-8 172L4 184L5 274L20 290Z','#654931',0)
 cel(g,'M-8 254L-11 188M5 227L6 175L49 123M11 269L8 246',null,1.8,'#977c52')
 for(const [u,v,hue] of [[8,85,'#236e42'],[-49,68,'#439745'],[55,28,'#488e3e'],[3,3,'#7bc049']]){
  g.save();g.translate(u,v)
  cel(g,'M-42 31Q-61 42 -67 25Q-86 11 -70 -3Q-73 -30 -47 -24Q-45 -55 -12 -42Q0 -61 22 -42Q50 -52 54 -21Q79 -12 68 4Q76 22 50 21Q28 50 7 35Q-17 50 -42 31Z',hue,1.5,'#25552e')
  cel(g,'M-43 24Q-39 11 -32 21M-18 -14Q-23 -23 -33 -18M19 15Q29 10 35 13M-4 0L-9 -7',null,4,'#20563870')
  g.restore()
 }
 g.restore()
}
function background(g,assets,d){
 const img=assets.park,{width:w,height:h}=img
 // Lay a chain-link boundary in front of the neighbourhood along the
 // park edge. The sharper sand and its small stones move with the feet.
 const offset=d*.177
 const parallax=[img,assets.lane||img,assets.estate||img,img,assets.lane||img]
 for(let i=0;i<parallax.length;i++){
  const x=i*960-offset
  if(x>960||x< -960)continue
  const tile=parallax[i]
  g.save();g.translate(x,0);g.drawImage(tile,-.5,0,961,540)
  if(tile!==img){
   g.fillStyle='#e9c689';g.fillRect(0,286,960,16)
   g.fillStyle='#50807928';g.fillRect(0,185,960,100)
   g.beginPath()
   for(let j=0;j<1040;j+=18){
    g.moveTo(j-62,185);g.lineTo(j,286);g.moveTo(j,185);g.lineTo(j-62,286)
   }
   g.strokeStyle='#263237a0';g.lineWidth=.9;g.stroke()
   for(let j=0;j<960;j+=160){
    g.save();g.translate(j,0)
    cel(g,'M-3 292L-3 180L3 180L3 292Z','#47605d',1.25)
    cel(g,'M0 182H160M0 286H160',null,4,'#343e40')
    cel(g,'M1 183H160',null,1,'#708081')
    g.restore()
   }
  }
  g.restore()
 }
 for(let i=1;i<5;i++){
  const x=i*960-offset
  if(x>-128&&x<1088)planeTree(g,x)
 }
 const v=(d%960)
 for(let i=0;i<2;i++){
  g.drawImage(img,0,h*302/540,w,h*238/540,i*960-v-.7,302,961.4,238)
 }
 for(let i=0;i<12;i++){
  let k=Math.floor(d/91)+i,x=k*91-d
  oval(g,x,320+(k*67)%203,3+k%9,1.4,'#b488494f',0,.08)
  oval(g,x+10,321+(k*67)%203,2,1.4,'#b488496d')
 }
}

function bush(g,x,t,shake){
 g.save();g.translate(x,ballY-12)
 oval(g,0,0,75,9,shade)
 g.rotate(shake?.055*sin(t*33):.013*sin(t*3))
 cel(g,'M-65 0Q-84 -26 -56 -35Q-61 -63 -28 -60Q-6 -91 22 -63Q58 -74 57 -42Q87 -23 61 1Z','#56974d',1.7,'#2f593c')
 cel(g,'M-58 -32Q-49 -54 -34 -48Q-13 -70 0 -50Q22 -62 40 -44L44 -52Q22 -64 20 -57Q-7 -86 -25 -55Q-56 -59 -58 -32Z','#91c85e',0)
 cel(g,'M-30 -16Q-26 -25 -18 -19M13 -24Q19 -34 24 -27M35 -10Q44 -19 52 -14',null,3,'#387342')
 if(shake)cel(g,'M-39 -72L-55 -87M-18 -80L-17 -102M5 -76L16 -92',null,4,'#fff6cf')
 g.restore()
}
function picture(g,m,r){
 const {d,t,team,y,a}=m,dx=anchor-d,roles=[]
 const add=(z,fn)=>roles.push([z,fn])
 const mark=x=>trail(x,team)
 g.lineCap='round';g.lineJoin='round'
 background(g,r.assets,d)
 for(let k=Math.floor((d-anchor)/77);k*77<d+760;k++){
  const x=k*77
  if(x>=0&&x<=finish)pathMark(g,x+dx,mark(x),team,(k&1)?-1:1,x>d-50)
 }
 const end=finish+dx
 if(end<1040){
  flags(g,end,313,team)
  g.beginPath();g.moveTo(end,316);g.lineTo(end,507)
  g.lineWidth=6;g.strokeStyle='#fff7d7';g.stroke()
  add(507,()=>flags(g,end,507,team))
 }
 for(const [x,kind] of [[510,'girl'],[1730,'kazama'],[2190,'lady']]){
  if(x+dx< -80||x+dx>1040)continue
  const h=kind==='lady'?205:104
  add(312,()=>{
   oval(g,x+dx,312,h*.26,6,shade)
   neighbour(g,kind,x+dx,312,h,t,{face:x>d?-1:1,react:abs(x-d)<249,pumpkin:false})
  })
 }
 const moving=m.velocity>8
 if(team){
  // The rear runner sees the child and opens the space behind the others.
  // If he joins, the third runner slows until the boy is in front of her.
  const open=smooth((d-190)/530),joined=m.inLine
  for(let i=0;i<3;i++){
   const rear=i===2
   const rel=rear?182-40*open-268*joined:300+114*i-85*open
   const w=d+rel,x=anchor+rel
   const z=rear?mark(w)+40*open-100*sin(PI*joined):mark(w)
   const h=200+(z-360)*.16
   add(z,()=>{
    oval(g,x,z,h*.24,7,shade)
    const looking=rear&&!m.joined&&d>420&&d<1200
    neighbour(g,'runner',x,z,h,moving?w/202+i*.31:t,{
     walk:moving&&!looking,face:looking?-1:1,react:looking,talk:looking&&sin(t*4)>0,variant:i
    })
   })
  }
  if(!m.joined&&d>360&&d<1550){
   g.save();g.translate(anchor+79,mark(d));g.scale(1,.36)
   oval(g,0,0,36+3*sin(t*8),34,'#fff0ab99')
   g.lineWidth=4;g.strokeStyle='#fffced';g.stroke();g.restore()
  }
 }else{
  const ballX=shrub+dx,q=m.fetch
  const approach=smooth(q/.73),back=smooth((q-.8)/.77)
  const blend=approach-back
  const lead=175+22*sin(d/96),base=anchor+lead
  const dogX=base+(ballX-33-base)*blend
  const dogY=mark(d+lead)+(ballY+14-mark(d+lead))*blend
  const facing=m.waiting&&q<=0&&t%2<1?-1:1
  const sniff=sin(PI*clamp((q-.57)/.44))
  const retrieving=q>0&&q<1.58
  const h=78-6*blend
  const ballLift=m.waiting&&q<=0?10*max(0,sin(t*5)):0
  bush(g,ballX,t,(m.waiting&&q<=0)||sniff>.28)
  if(!m.found){
   oval(g,ballX,ballY,22,5,shade);prop(g,'ball',ballX,ballY-ballLift,40,.09*ballLift)
  }
  add(dogY,()=>{
   oval(g,dogX,dogY,47,7,shade)
   neighbour(g,'dog',dogX,dogY,h,t,{walk:moving||retrieving,face:facing,react:m.waiting||m.found,talk:m.waiting&&!m.found})
   if(m.found){
    const lift=(moving||retrieving)?1.8*abs(sin(t*13.4)):0
    prop(g,'ball',dogX+45,dogY-h*.44+19-lift,39,q*.3)
   }
  })
 }
 const h=m.height
 add(y,()=>{
  oval(g,anchor,y,h*.34,9,shade)
  if(m.velocity>204){
   for(let j=0;j<3;j++){
    const q=(d/140+j*.33)%1
    oval(g,anchor-24-84*q,y+4-13*q,2+9*q,1+5*q,'rgba(255,245,205,'+(.7*(1-q))+')')
   }
  }
  // Keep the same hand / basin anchors through braking and acceleration.
  drawKid(g,{x:anchor,y},a,h,t,{
   rush:.7*m.velocity/pace,steady:.18,speaking:m.sub?.45:0,shoes:true,
   carry:'full',slosh:m.slosh,mood:m.waiting?'wow':m.found||m.joined?'smile':'impish',
   tilt:m.slosh*.09,look:1
  })
 })
 for(const [,fn] of roles.sort((a,b)=>a[0]-b[0]))fn()
}
export function park(r,saved){
 const team=r.flags.park==='team'
 const valid=saved?.team===team&&Number.isFinite(saved.d)&&Number.isFinite(saved.y)
 const start=valid?finish*clamp(saved.d/(saved.version===15?finish:17000)):0
 const restored=valid&&saved.version===15
 const m={
  d:start,y:valid?clamp(saved.y,327,491):middle,velocity:0,t:0,team,goal:null,
  a:new Acting(1),vy:0,slosh:0,stumble:0,help:0,lastFoot:0,blocked:false,
  info:'',speech:0,auto:false,pause:0,fetch:restored&&saved.found?2:0,
  found:!!(restored&&saved.found),joined:!!(restored&&saved.joined),
  inLine:restored&&saved.joined?1:0,
  get progress(){return this.d/finish},
  get h(){return this.height},
  get screenX(){return anchor},get screenY(){return this.y},
  get height(){return 143+(this.y-360)*.16},
  get stage(){return this.d>1770?7:this.d>615?1:0},
  get waiting(){return !team&&!this.fetch&&this.d>655&&this.d<1130},
  get label(){
   if(this.waiting)return '等小白'
   if(team&&this.d<1460&&!this.joined&&!this.auto)return '跟隊'
   if(this.auto)return '停步'
   return this.d>1700?'返屋企':team?'跟隊':'跟小白'
  },
  get task(){
   if(this.waiting)return '停一步讓小白拾球，或繼續走'
   if(this.fetch>0&&!this.found)return '小白向草叢跑去了！'
   if(team&&this.d>345&&this.d<1460&&!this.joined)return '靠近藍色鞋印入隊，也可沿旁邊走'
   if(this.d>1700)return '向右穿過白線就到家了'
   if(this.joined)return '留意跑步隊的腳步，跟着轉彎'
   return team?'向右推或點跑步隊跟上':'向右推或點小白跟上'
  },
  get sub(){return this.t<this.speech?this.info:''},
  say(s,duration=1.78){this.info=s;this.speech=this.t+duration},
  save(){return {version:15,d:this.d,y:this.y,team,found:this.found,joined:this.joined}},
  lineAt(d){return trail(d,team)},
  tap(x,y){
   if(!Number.isFinite(x+y))return
   if(this.waiting&&x>anchor+72&&y>209&&y<483){
    this.auto=false;this.goal=null;this.retrieve();return
   }
   this.auto=x>anchor+36
   this.goal=this.auto&&y>421?clamp(y,327,491):null
  },
  drag(x,y){
   if(!Number.isFinite(x+y))return
   this.auto=x>anchor+36
   this.goal=this.auto?clamp(y,327,491):null
  },
  answer(){
   if(this.waiting){this.auto=false;this.retrieve()}
   else this.auto=this.label!=='停步'
   this.goal=null
  },
  retrieve(){
   if(!this.waiting)return
   this.fetch=.001;r.sound('swish');this.say('吓？今晚加餸呀？',1.04)
  },
  tick(dt,x=0,y=0){
   if(this.d>=finish)return true
   if(!(dt>0))return false
   this.t+=dt
   const old=this.d,oldY=this.y,stick=abs(x)>.12||abs(y)>.12
   if(stick){this.auto=false;this.goal=null}
   const guide=trail(old+42,team)
   const forward=this.auto?1:x>.12?clamp(x*1.14):0
   const sy=this.auto?clamp(((this.goal??guide)-this.y)/18,-1,1):y
   this.vy+=(sy*172-this.vy)*(1-Math.exp(-dt*19))
   this.y=clamp(this.y+this.vy*dt,327,491)
   this.velocity+=(forward*pace-this.velocity)*(1-Math.exp(-dt*(forward?14:30)))
   if(this.velocity<.15)this.velocity=0
   this.d=min(finish,old+this.velocity*dt)
   const dx=this.d-old,dy=this.y-oldY
   const travel=Math.hypot(dx,dy/.55)
   const p={x:this.d,y:this.y,speed:travel/dt,vx:dx/dt,vy:dy/dt,drive:pace}
   if(this.a.update(dt,p,travel,this.height,1)&&this.t>this.lastFoot+.2){
    this.lastFoot=this.t;r.sound('step')
   }
   if(old===0&&dx>0)this.say(team?'借問聲，隊尾喺邊呀？':'小白，帶路呀！')
   if(team){
    if(!this.joined&&this.d>575&&this.d<1460&&abs(this.y-guide)<24){
     this.joined=true;this.say('我係……豆腐隊代表！');r.sound('swish')
    }
    if(this.joined)this.inLine=min(1,this.inLine+dt*.86)
   }else{
    if(this.waiting&&this.velocity<18){
     this.pause+=dt
     if(this.pause>.32)this.retrieve()
    }else this.pause=0
    if(this.fetch>0){
     this.fetch=min(2,this.fetch+dt)
     if(this.fetch>=.74&&!this.found){
      this.found=true;r.sound('bounce');this.say('嘩，小白，你隻嘴咁方便嘅！')
     }
    }
   }
   if(old<1850&&this.d>=1850)this.say(team?(this.joined?'全隊，向屋企跑！':'我行呢邊仲快！'):this.found?'一個捧豆腐，一個擔住個波。':'媽媽，我哋返嚟喇！')
   const wobble=clamp(p.vy*.0027+.23*sin(this.d/41)*this.velocity/pace,-1,1)
   this.slosh+=(wobble-this.slosh)*(1-Math.exp(-dt*14))
   return this.d>=finish
  },
  render(g){picture(g,this,r)}
 }
 return m
}
