// 246-C, park sequence. All contacts, paw marks, wheels and the children's
// strides are keyed to ground distance. Nothing advances on a scene timer.
import {dash} from './dash12.js'
import {drawKid,Acting} from './shin.js'
import {neighbour} from './neighbours.js'
import {prop} from './propsC.js'
const {sin,cos,PI,abs,min,max}=Math
const clamp=(n,a=0,b=1)=>max(a,min(b,n)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
const finish=17000, pace=290, anchor=232, middle=408
const markings=[
 [0,408],[640,351],[1270,466],[1950,366],[2530,465],[3080,350],[3790,468],
 [4300,408],[4900,365],[5630,442],[6180,367],[6600,367],[7060,452],[7480,452],[7920,373],[8340,373],
 [8790,440],[9290,465],[9850,360],[10550,445],[11140,356],[11920,466],
 [12490,354],[13270,463],[13950,355],[14750,469],[15250,410],[15790,350],
 [16440,465],[17000,407]
]
const beams=[6390,7270,8130]
const balls=[11140,11920,12490,13270,13950]
const prams=[2530,3080,3790]
const posts=[640,1270,1950,8790,9290,9850,10550,14750,15790,16440]
const stones=[9150,9900,10530]
const ends=[1980,4000,5770,8490,10640,14180,15200,finish]
function section(d){return d>=finish?7:ends.findIndex(x=>d<x)}
function trail(d,team){
 if(d<=0||d>=finish)return middle
 let j=1
 while(markings[j][0]<d)j++
 const [l,a]=markings[j-1],[h,b]=markings[j]
 const y=a+(b-a)*smooth((d-l)/(h-l))
 return team?y:2*middle-y
}
function hill(d){return d>=4180&&d<=5690?128*sin((d-4180)*PI/1510)**2:0}
function tilt(d,b){return .112*(1-2*smooth((d-b+112)/224))}
function rise(x,d,y=NaN,team=true){
 if(x<5850)return hill(x)
 for(const b of beams){
  const u=x-b
  if(abs(u)<314){
   const balance=Number.isFinite(y)?smooth((63-abs(y-trail(b,team)))/46):1
   return (47+u*tilt(d,b))*smooth((314-abs(u))/73)*balance
  }
 }
 return 0
}
function opposing(d,team){return 2*middle-trail(d,team)}
function closingBall(b,d,team){
 const target=opposing(b,team),delta=min(1,max(0,(b-d)/570))
 return target+(middle-target)*2.25*delta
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
function pram(g,x,y,t,i){
 g.save();g.translate(x,y)
 const c=['#f6b43d','#62c593','#f8878a'][i],shade=['#ca742d','#41897e','#ba5453'][i]
 oval(g,2,2,71,10,'#75442340')
 neighbour(g,i===1?'aunt':'lady',47,-9,231,t+.6*i,{face:-1,react:true})
 for(const k of [-1,1]){
  oval(g,32*k,-14,14,14,'#485064',2)
  oval(g,32*k,-14,9,9,'#c1cde2',1.5)
  oval(g,32*k,-14,3,3,shade,1.1)
 }
 cel(g,'M-32 -14L26 -88 M32 -14L-21 -84 M21 -74L39 -124Q45 -133 58 -127',null,7)
 cel(g,'M-32 -14L26 -88 M32 -14L-21 -84 M21 -74L39 -124Q45 -133 58 -127',null,4,'#86a9ae')
 cel(g,'M-6 -77L-14 -115C18 -123 43 -113 41 -76Z',shade)
 g.save();g.translate(-4,-80+sin(4*t)*2)
 oval(g,0,0,20,19,'#ffd3ac',1.6)
 cel(g,'M2 -19Q5 -32 -7 -23 M-14 -3L-8 -1L-13 0 M2 -4L-2 -1L3 0',null,1.6)
 oval(g,-6,6,5,4,'#ad4c41',1)
 g.restore()
 cel(g,'M-32 -112Q-25 -133 11 -129Q43 -126 43 -78L24 -77Q23 -120 -32 -112Z',c)
 cel(g,'M-17 -114Q18 -130 32 -83',null,1.5,shade)
 cel(g,'M-54 -73L41 -74Q42 -36 23 -34L-27 -35Q-50 -37 -54 -73Z',c)
 cel(g,'M-53 -66Q-6 -61 40 -67L39 -60Q5 -54 -52 -59Z','#fff3dd',1.2)
 cel(g,'M-41 -49L-34 -42L18 -42Q26 -42 30 -48',null,2.5,shade)
 g.restore()
}
function seesaw(g,x,y,angle){
 g.save();g.translate(x,y)
 oval(g,0,4,256,16,shade)
 cel(g,'M-38 2L-28 -43L28 -43L40 4Z','#e9b33e',2)
 cel(g,'M-29 -43L-10 -43L-21 2L-37 2Z','#b48039',1.4)
 cel(g,'M-42 4V-2L41 -1L43 5Z','#7b8291')
 g.translate(0,-43);g.rotate(-angle)
 cel(g,'M-252 4L-252 -10L-245 -18L249 -18L255 -4L249 8Z','#498b72')
 cel(g,'M-252 -5L-241 -19H248L255 -3Z','#8ddc91')
 cel(g,'M-238 -16L238 -15',null,2,'#d1ec9f')
 for(const s of [-1,1]){
  g.save();g.scale(s,1)
  cel(g,'M140 -14V-36Q137 -48 156 -47L167 -48',null,6)
  cel(g,'M140 -14V-36Q137 -48 156 -47L167 -48',null,3,'#b6c9de')
  cel(g,'M148 -50L170 -51V-43L148 -44Z','#ed7157')
  g.restore()
 }
 oval(g,0,2,6,6,'#a8b3c5',2)
 g.restore()
}
function mound(g,offset){
 g.save();g.translate(4180+offset,0)
 function band(y,c){
  g.beginPath();g.moveTo(0,y)
  for(let k=0;k<=1510;k+=10)g.lineTo(k,y-hill(4180+k))
  g.lineTo(1510,510);g.lineTo(0,510);g.closePath()
  g.fillStyle=c;g.fill();g.strokeStyle='#326657';g.lineWidth=1.4;g.stroke()
 }
 band(322,'#90ddbb');band(335,'#66cbb2')
 band(465,'#53b29e');band(498,'#458e83')
 for(let x=40;x<1500;x+=120){
  const y=484-hill(4180+x)
  oval(g,x,y,9,6,'#326657')
  oval(g,x-1,y-2,8.5,5.5,'#81d3be')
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
function picture(g,m,r){
 const {d,t,team,y,a}=m
 const dx=anchor-d,roles=[]
 const add=(z,fn)=>roles.push([z,fn])
 const visible=(x,margin=90)=>x+dx>-margin&&x+dx<960+margin
 const mark=x=>trail(x,team)
 g.lineCap='round';g.lineJoin='round'
 background(g,r.assets,d)
 if(d>3440&&d<5940)mound(g,dx)
 for(const b of beams)if(visible(b,260)){
  seesaw(g,b+dx,mark(b),tilt(d,b))
 }
 // Short poles sit either side of the shallow, staggered balance walk.
 for(let i=0;i<17;i++){
  const x=8610+i*119
  if(!visible(x))continue
  const sx=x+dx,sy=mark(x)
  if(x<10600){
   oval(g,sx,sy+13,59,23,shade)
   g.save();g.translate(sx,sy+22);g.scale(1,.33)
   prop(g,'post',0,0,117)
   g.restore()
  }
 }
 for(let k=Math.floor((d-anchor)/77);k*77<d+760;k++){
  const x=k*77
  if(x<0||x>finish)continue
  pathMark(g,x+dx,mark(x)-rise(x,d),team,(k&1)?-1:1,x>d-70)
 }
 for(const x of [0,...ends]){
  if(visible(x)){
   flags(g,x+dx,313,team)
   if(x===finish||x===0){
    g.beginPath();g.moveTo(x+dx,316);g.lineTo(x+dx,507)
    g.lineWidth=6;g.strokeStyle='#fff7d7';g.stroke()
    add(507,()=>flags(g,x+dx,507,team))
   }
  }
 }
 for(const x of posts){
  if(!visible(x))continue
  const y=opposing(x,team),w=y>400?78:61
  add(y,()=>{oval(g,x+dx,y,w*.54,w*.11,shade);prop(g,team?'cone':'post',x+dx,y,w)})
 }
 prams.forEach((x,i)=>{
  if(visible(x,150)){const y=opposing(x,team);add(y,()=>pram(g,x+dx,y,t,i))}
 })
 for(const b of balls){
  if(!visible(b,122))continue
  const y=closingBall(b,d,team)
  const lift=abs(sin((d-b)/64))*63,x=b+dx+clamp((b-d)/4,-45,100)
  add(y,()=>{
   oval(g,x,y,26-lift*.1,6,shade)
   prop(g,'ball',x,y-lift,53,1.7-d/56)
  })
 }
 for(const [b,kind] of [[880,'kazama'],[1150,'girl'],[11550,'girl'],[13030,'kazama'],[15180,'aunt'],[16740,'lady']]){
  if(!visible(b))continue
  const h=kind==='aunt'||kind==='lady'?205:112
  add(312,()=>{oval(g,b+dx,312,h*.26,6,shade);neighbour(g,kind,b+dx,312,h,t,{face:b>d?-1:1,react:abs(b-d)<325,pumpkin:false})})
 }
 const lead=team?212:179
 for(let i=0;i<(team?3:1);i++){
  const w=d+lead+96*i+11*sin(d/146+i),x=w+dx
  const z=mark(w),y=z-rise(w,d)
  const h=(team?202:69)+(z-360)*(team?.16:.14)
  const moving=m.velocity>8
  add(z,()=>{
   oval(g,x,y,h*(team?.245:.61),7,shade)
   neighbour(g,team?'runner':'dog',x,y,h,moving?d/(team?221:194)+i*.31:t,
    {walk:moving,face:moving?1:-1,react:m.help>0||!moving,talk:m.blocked,variant:i})
  })
 }
 const h=m.height,foot=y-rise(d,d,y,team)
 add(y,()=>{
  oval(g,anchor,foot,h*.34,9,shade)
  if(m.velocity>220){
   for(let j=0;j<3;j++){
    const q=(d/140+j*.33)%1
    oval(g,anchor-24-84*q,foot+4-13*q,2+9*q,1+5*q,'rgba(255,245,205,'+(.7*(1-q))+')')
   }
  }
  const danger=m.stumble>0||m.blocked
  if(r.assets.dash12&&m.velocity>174&&!danger&&!(m.help>0&&m.stage===3))dash(g,r.assets.dash12,anchor,foot,h,1,d)
  else drawKid(g,{x:anchor,y:foot},a,h,t,{
   rush:a.pace*(.78+.31*sin(.0032*d)),steady:m.help>0&&m.stage===3?.9:danger?.69:0,
   speaking:m.sub ? .45 : 0,shoes:true,carry:'full',slosh:m.slosh,danger:danger?.99:abs(m.slosh),
   mood:danger?'wow':m.help>.25?'smile':t%5>3.47?'impish':'idle',
   tilt:danger?-.12:m.slosh*.11,look:1
  })
  if(m.help>0){
   g.save();g.translate(anchor+58,foot-h*.25)
   cel(g,'M-2 -4Q21 -13 43 -3 M4 -12Q26 -20 42 -11',null,2.8,'#fffbe3')
   g.restore()
  }
  if(m.stumble>0){
   const k=1-m.stumble/.91
   for(let i=0;i<5;i++)oval(g,anchor+42+(i-2)*45*k,foot-h*.41+40*k-63*sin(k*PI)*(1-(i%2)*.4),3,5,'#88dde4',1,.5*(i-2))
  }
 })
 for(const [,fn] of roles.sort((a,b)=>a[0]-b[0]))fn()
 const cue=m.hint
 if(cue){
  const yy=mark(cue)-rise(cue,d)
  g.save();g.translate(cue+dx,yy)
  g.scale(1,.5)
  const k=31+sin(t*9)*4
  oval(g,0,0,k,k,m.help>0?'#8ceabc8f':'#ffe28293')
  g.beginPath();g.arc(0,0,k,0,PI*2)
  g.lineWidth=4;g.strokeStyle='#fff8d9';g.stroke()
  g.restore()
 }
 if(m.goal!==null){
  oval(g,anchor-5,m.goal-rise(d,d),12,4,'#fffef1c9')
 }
}

const stages=[
 ['向右跑，跟着跑步隊轉彎','向右跑，沿小白的腳印走'],
 ['上下走位，讓開嬰兒車'],
 ['沿斜坡上去，保持水盆平穩'],
 ['踩到黃圈時按「穩住」'],
 ['沿着圓木走，跟緊腳印'],
 ['看清皮球落點，上下避開'],
 ['跟上腳印，繞過最後一彎'],
 ['跟緊隊伍，衝過白線','跟緊小白，衝過白線']
]
const chatter=[
 ['等等我呀！','小白，帶路呀！'],
 ['借借，唔該借借！'],['嘩，成座山咁高！'],
 ['豆腐呀，坐穩喇。'],['左腳……右腳……'],
 ['喂！呢邊唔係龍門呀！'],['仲有幾遠呀？'],['見到出口喇！']
]

export function park(r,saved){
 const team=r.flags.park==='team'
 const valid=saved?.team===team&&Number.isFinite(saved.d)&&Number.isFinite(saved.y)
 const start=valid?clamp(saved.d,0,finish):0
 const m={
  d:start,y:valid?clamp(saved.y,327,491):middle,velocity:0,t:0,team,goal:null,
  a:new Acting(1),vy:0,slosh:0,stumble:0,help:0,ready:0,lastFoot:0,blocked:false,
  info:'',speech:0,auto:false,
  get progress(){return this.d/finish},
  get height(){return 134+(this.y-360)*.16},
  get stage(){return section(this.d)},
  get label(){return this.stage===3?'穩住':this.stage===5?'閃避':team?'跟隊':'跟小白'},
  get hint(){return beams.find(b=>b>=this.d&&b-this.d<415)},
  get task(){
   if(this.blocked)return this.y<trail(this.d+100,team)?'向下走，繞過嬰兒車':'向上走，繞過嬰兒車'
   if(this.d<65)return team?'向右推，沿鞋印跟緊隊伍':'向右推，沿腳印跟緊小白'
   if(this.stumble>.15)return '靠近腳印，讓水面回穩'
   if(this.d>finish-350)return team?'跑過白線，追上前面的隊伍':'跟緊小白，跑過白線'
   const a=stages[this.stage]
   return !team&&a[1]?a[1]:a[0]
  },
  get sub(){return this.t<this.speech?this.info:''},
  say(s,duration=1.78){this.info=s;this.speech=this.t+duration},
  save(){return {d:this.d,y:this.y,team}},
  lineAt(d){return trail(d,team)},
  tap(x,y){
   this.auto=x>anchor-61
   this.goal=this.auto?clamp(y+rise(this.d,this.d),327,491):null
   if(!this.auto)this.help=0
  },
  drag(x,y){this.tap(x,y)},
  answer(){
   if(this.ready>0)return
   this.help=1.08;this.ready=1.3
   if(this.velocity<1)this.auto=true
   this.stumble=0;this.goal=null
   r.sound(this.stage===3?'wooden':'swish')
  },
  spill(){
   if(this.stumble>0||this.help>0)return
   this.stumble=.91;this.slosh=1
   r.sound('splash');r.flags.spills=(r.flags.spills||0)+1
   this.say('哎呀，濺咗少少！',1.1)
  },
  tick(dt,x=0,y=0){
   if(this.d>=finish)return true
   if(!(dt>0))return false
   const assisted=r.flags.support!==false
   this.t+=dt
   for(const key of ['help','ready','stumble'])this[key]=max(0,this[key]-dt)
   const old=this.d,oldY=this.y,sectionBefore=this.stage
   const stick=abs(x)>.12||abs(y)>.12
   if(stick){this.auto=false;this.goal=null}
   if(x<-.1){this.help=0;this.auto=false}
   const guide=trail(old+42,team)
   const running=this.auto||x>.12||abs(y)>.12&&x>=-.12
   const target=this.help>0?guide:this.goal
   const sy=target!==null?clamp((target-this.y)/16,-1,1):y
   this.vy+=(sy*180-this.vy)*(1-Math.exp(-dt*23))
   this.y=clamp(this.y+this.vy*dt,327,491)
   const miss=abs(this.y-guide)
   const steer=1-.41*smooth((miss-(assisted?33:23))/63)
   const forward=running&&x>-.12?clamp(this.auto?1:Math.hypot(x,y)*1.1,0,1):0
   const targetSpeed=forward*pace*steer*(this.stumble>0?.56:1)
   this.velocity+=(targetSpeed-this.velocity)*(1-Math.exp(-dt*(forward?15:34)))
   if(this.velocity<.15)this.velocity=0
   let next=min(finish,old+this.velocity*dt)
   this.blocked=false
   // Children cannot run through a pushchair. Preserve lateral movement
   // and enough approach space for a thumb, even in the assisted mode.
   for(const x of prams){
    if(old>x+59||next<x-83)continue
    const side=opposing(x,team)
    if(abs(this.y-side)<(assisted?63:74)){
     if(old<=x-83){
      next=x-83;this.velocity=0;this.blocked=true
     }else this.y=side+(side<middle?1:-1)*(assisted?63:74)
    }
   }
   this.d=next
   const dx=next-old,dy=this.y-oldY
   const travel=Math.hypot(dx,dy/.55)
   const p={x:next,y:this.y,speed:travel/dt,vx:dx/dt,vy:dy/dt,drive:pace}
   if(this.a.update(dt,p,travel,this.height,1)&&this.t>this.lastFoot+.25){
    this.lastFoot=this.t;r.sound(this.stage===4?'wooden':'step')
   }
   if(next>=finish)return true
   if(sectionBefore!==this.stage||old===0&&next>0){
    const words=chatter[this.stage]
    this.say(!team&&words[1]?words[1]:words[0])
    if(this.stage===6)r.sound('birds')
   }
   if(dx>0){
    for(const x of posts)if(x>old&&x<=next&&abs(opposing(x,team)-this.y)<(assisted?48:59))this.spill()
    for(const b of balls)if(b>old&&b<=next){
     r.sound('bounce')
     if(abs(opposing(b,team)-this.y)<(assisted?58:66))this.spill()
    }
    for(const b of beams)if(old<b&&next>=b){
     if(this.help>0||abs(this.y-trail(b,team))<(assisted?20:11)){
      r.sound('wooden');this.say('嘿，冇跌到！',1)
     }else this.spill()
    }
    for(const b of stones)if(old<b&&next>=b&&abs(this.y-trail(b,team))>(assisted?42:32))this.spill()
   }
   const wobble=this.help>0?0:clamp((p.vy*.0029+sin(this.t*13)*this.stumble+.4*sin(next/41)*smooth(miss/90)*this.velocity/pace),-1,1)
   this.slosh+=(wobble-this.slosh)*(1-Math.exp(-dt*14))
   return false
  },
  render(g){picture(g,this,r)}
 }
 return m
}
