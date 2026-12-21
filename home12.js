// A single reverse shot from the low table. All object positions refer to
// contact with the floor, including the instantaneous contacts of the ball.
import {drawKid,Acting} from './shin.js'
import {baby} from './endingC.js'
import {neighbour} from './neighbours.js'
import {prop} from './propsC.js'
import {drawTable,drawRug} from './table.js'

const {sin,cos,PI,abs,min,max,hypot,sign}=Math
const ink='#462e26',glow='#fff8db'
const clamp=(x,a=0,b=1)=>max(a,min(b,x))
const mix=(a,b,f)=>a+(b-a)*f
const ease=t=>clamp(t)**2*(3-2*clamp(t))
const point=(a,b,f)=>[mix(a[0],b[0],f),mix(a[1],b[1],f)]
const len=(a,b)=>hypot(a[0]-b[0],(a[1]-b[1])/.55)
const path=[[852,335],[355,392],[720,353],[232,360],[198,422],[457,456],[695,438],[744,353],[446,330],[222,343],[209,406],[444,416],[567,483]]
const balls=[[326,397],[687,363],[252,367],[848,382]]
const dogAt=[[418,319],[789,348],[166,335],[908,370]]
const tasks=['追上皮球，輕輕傳給小白','皮球滾回來了，再傳一次','向右傳球，引小白讓路','用腳推火車，引開小葵','慢慢向右推，等小葵追上','沿路推火車，去紅色車站','向上轉彎，別碰到小白','向左行，帶小葵去綠色車站','穿過摺門前的路軌','向下轉彎，帶小葵回坐墊','推到黃色終點，讓小葵玩','小葵坐好了，走到矮桌前']
const lines=['小白，傳波！','喂，唔好追我個盆呀！','小白，去嗰邊！','小葵，想搭火車呀？','嗚——開車喇！','','下個站，飯廳！','','','','坐墊站，到站喇！','好，輪到我送豆腐！']
const dists=path.slice(1).map((b,i)=>len(path[i],b))
const direction=i=>i===6?[.27,-1]:i===9?[-.16,1]:[sign(path[i+1][0]-path[i][0]),0]
const rail=(i,u=0)=>{const [x,y]=point(path[i],path[i+1],u);return [x,y+25]}
function line(g,d,c,w=1.8,k=ink){
 const p=new Path2D(d)
 if(c){g.fillStyle=c;g.fill(p)}
 if(w){g.strokeStyle=k;g.lineWidth=w;g.stroke(p)}
}
function oval(g,x,y,a,b,c,w=0,k=ink){
 g.beginPath();g.ellipse(x,y,a,b,0,0,2*PI)
 if(c){g.fillStyle=c;g.fill()}
 if(w){g.strokeStyle=k;g.lineWidth=w;g.stroke()}
}
function shade(g,x,y,w){oval(g,x,y,w,w*.188,'#25372142')}
function engine(g,x,y,t,face,turn,motion,distance){
 g.save();g.translate(x,y);g.scale(face*(1-.29*turn),1)
 g.translate(0,-(motion?1.4*abs(sin(distance*.095)):0))
 // Blue roof, short brass chimney, lacquered buffers, paired crank rods.
 line(g,'M-37 -18L-35 -51H-4L-1 -19Z','#d24938')
 line(g,'M-41 -49Q-43 -56 -34 -57L-5 -57Q1 -57 1 -50L0 -48Z','#406a9d')
 line(g,'M-30 -44Q-22 -49 -15 -43L-15 -32H-30Z','#f9e8ab',1.5)
 line(g,'M-28 -35V-42L-23 -44',null,2,'#fffce4')
 line(g,'M14 -30L13 -42L9 -45L10 -49L27 -50L28 -46L24 -43L23 -31Z','#dd9540')
 line(g,'M-10 -33L20 -35Q34 -36 34 -17L-10 -15Z','#3a957c')
 line(g,'M-2 -33L7 -34L8 -18H0Z','#efbd43',1.3)
 line(g,'M10 -31L21 -32',null,2,'#8bcba2')
 oval(g,28,-24,7,9,'#e2a437',1.5)
 oval(g,29,-25,4,5,'#fff3bb')
 line(g,'M-43 -18L39 -20L44 -10L-43 -9Z','#c04534')
 line(g,'M-38 -16L30 -17',null,2,'#f6985f')
 const dx=4*cos(distance/10),dy=4*sin(distance/10)
 for(const a of [-26,-1,23]){
  oval(g,a,-10,10,10,'#364965',1.9);oval(g,a,-10,6,6,'#d78237',1.4)
  oval(g,a+dx,-10+dy,2,2,'#fdf2d5')
 }
 g.save();g.translate(dx,dy);line(g,'M-26 -10L23 -10',null,4.5,ink)
 line(g,'M-26 -10L23 -10',null,2.2,'#d7dcd2');g.restore()
 if(motion)for(let n=0;n<3;n++){
  const k=(distance/50+n/3)%1
  g.globalAlpha=.82*(1-k)
  oval(g,18-26*k+sin(t*8+n)*3,-55-k*40,4+10*k,4+9*k,'#fffce8',1,'#baa77b')
 }
 g.restore()
}
function route(g){
 g.save();g.beginPath()
 for(let i=4;i<=10;i++){
  const [x,y]=rail(i);if(i===4)g.moveTo(x,y);else g.lineTo(x,y)
 }
 g.lineTo(...rail(10,1.18))
 g.strokeStyle='#94532797';g.lineWidth=17;g.setLineDash([4,15]);g.stroke()
 g.setLineDash([])
 for(const [w,c] of [[10,'#906137'],[7,'#e1bc76'],[5,'#7fab58']]){
  g.lineWidth=w;g.strokeStyle=c;g.stroke()
 }
 g.restore()
 for(const [i,c] of [[6,'#e35749'],[8,'#40956d'],[11,'#f2bd43']]){
  const [x,y]=rail(i-1,1)
  g.save();g.translate(x+(i===6?76:i===8?0:40),y+(i===6?-25:i===8?-26:46))
  shade(g,0,0,20)
  line(g,'M-19 0L-12 -10L10 -11L19 -3L17 1Z','#be8652',1.4)
  line(g,'M-2 -7L-3 -46L1 -46L2 -7Z','#ffdb8a',1.45)
  line(g,'M1 -47Q8 -43 18 -46Q25 -48 32 -44L33 -23Q26 -27 19 -24Q8 -21 1 -26Z',c,1.5)
  oval(g,15,-35,6,5,glow)
  g.restore()
 }
}
function marker(g,x,y,t,h){
 const a=3*sin(5*t)
 oval(g,x,y+2,36+a,10+.3*a,null,2,'#ffffcb')
 g.save();g.translate(x,y-h-10+a)
 const d='M-13 -12Q-14 -16 -10 -15L0 -11L11 -15Q16 -16 13 -11L2 2Q0 4 -3 1Z'
 line(g,d,null,6,glow);line(g,d,'#ffce49',2)
 g.restore()
}
function room(g,m){
 const {t,p,i,travel}=m,plate=m.r.assets.partition
 g.drawImage(plate,0,-120,960,540)
 const h=plate.height,w=plate.width
 g.drawImage(plate,0,h*.8,w,h*.2,0,420,960,120)
 g.save();g.translate(162,-101);g.scale(1.22,1.11);drawRug(g,t,false,{withoutSnack:true});g.restore()
 route(g)
 g.save();g.translate(81,315);g.scale(1.17,1.17);g.translate(-707,-454)
 drawRug(g,t,true);g.restore()
 const z=[]
 const actor=(x,y,h,draw,depth=y)=>{shade(g,x,y,h);z.push([depth,draw])}
 const [dx,dy]=m.dog
 const wag=sin(PI*clamp((.51-m.jump)*2.1))
 actor(dx,dy,44,()=>neighbour(g,'dog',dx,dy-21*wag,81,t,{face:m.fdog,walk:m.run,react:m.jump>0}))
 const [bx,by]=m.ball
 actor(bx,by,20,()=>prop(g,'ball',bx,by-m.lift,49,m.spin),by+4)
 const [cx,cy]=m.child
 actor(cx,cy,47,()=>baby(g,cx,cy,88+(cy-329)*.15,t,{walk:m.crawl,face:m.fchild,reach:i>3?.57+.25*sin(5*t):.3,joy:i>3&&(i===11||sin(t*2.8)>.68),tilt:sin(t*3)*.08}))
 const [ex,ey]=m.engine
 actor(ex,ey,46,()=>engine(g,ex,ey,t,m.face,m.turn,m.moving&&m.train,travel),ey+8)
 actor(p.x,p.y,m.h*.32,()=>{
  const q=clamp(m.kick/.37),s=sin(PI*q),a=m.a
  const pose=q>0?{...a,lean:-6*s,feet:a.feet.map(f=>f.s===a.face?{...f,x:f.x+36*s*a.face,lift:f.lift+32*s}:f)}:a
  drawKid(g,p,pose,m.h,t,{carry:'full',mood:q>0?'wow':i===11?'impish':'idle',steady:.6,slosh:m.sway})
 })
 for(const [,draw] of z.sort((a,b)=>a[0]-b[0]))draw()
 g.save();g.translate(-77,51);g.scale(1.34,1.29);drawTable(g,t);g.restore()
 if(!m.done){
  const [x,y]=i<3?balls[i]:i===3?m.engine:m.target
  marker(g,x,y+(m.train?25:0),t,m.train?24:i<3?54:i===3?74:18)
 }
}
class Express{
 constructor(r,s){
  this.r=r
  const i=Number.isInteger(s?.i)?clamp(s.i,0,11):0
  this.i=i;this.t=0;this.last=0;this.travel=this.kick=this.lift=this.jump=this.spin=this.sway=this.turn=0
  this.a=new Acting(i===0?-1:1)
  this.dog=dogAt[min(i,3)].slice();this.fdog=i===2?1:-1
  this.child=[142,367];this.fchild=1;this.face=i>=7&&i<10?-1:1
  this.fly=1;this.ball=balls[min(i,3)].slice()
  this.u=clamp(Number(s?.u)||0)
  this.best=this.u
  this.done=false
  let [x,y]=point(path[i],path[i+1],this.u)
  if(!this.train&&Number.isFinite(s?.x)&&Number.isFinite(s?.y)){
   x=clamp(s.x,131,869);y=clamp(s.y,320,490)
   this.best=clamp(Number(s.best)||0)
  }
  this.p={x,y,vx:0,vy:0,drive:0,speed:0}
  if(i>=4)this.child=this.trail()
 }
 save(){return {i:this.i,u:this.u,best:this.best,x:this.p.x,y:this.p.y}}
 get progress(){return this.done?1:(this.i+this.best)/12}
 get train(){return this.i>=4&&this.i<11}
 get task(){return tasks[this.i]}
 get label(){return this.i<3?'傳波':this.i===11?'去矮桌':this.i===3?'開車':'推火車'}
 get sub(){
  if(this.t-this.last<2.05)return lines[this.i]
  if(this.t-(this.idleAt||0)>3.7)return this.train?'跟箭嘴方向行，或者撳「推火車」。':'撳箭嘴就可以行過去。'
  return ''
 }
 get h(){return 172+(this.p.y-315)*.36}
 get target(){return path[this.i+1]}
 get engine(){
  // The buffer leads the shoe through each switch by a half stride.
  if(this.i<4)return rail(4,.15)
  const i=min(10,this.i),q=dists[i]*(this.i>10?1:this.u)+38
  if(q>dists[i]&&i<10)return rail(i+1,(q-dists[i])/dists[i+1])
  return rail(i,q/dists[i])
 }
 trail(){
  if(this.i>=11)return [342,413]
  let i=this.i,d=dists[i]*this.u-103
  while(d<0&&i>4){i--;d+=dists[i]}
  return point(path[i],path[i+1],clamp(d/dists[i]))
 }
 answer(){this.seek=this.target}
 tap(x,y){
  const [a,b]=this.target
  if(this.train||hypot(x-a,y-b)<116||this.i===3&&hypot(x-198,y-435)<100||this.i===11&&y>438)this.answer()
  else this.seek=[clamp(x,132,844),clamp(y,330,464)]
 }
 next(){
  const i=this.i
  if(i<3){this.kick=.37;this.fly=0;this.jump=1.7;this.r.sound('bounce')}
  else if(i===10)this.r.sound('laugh')
  else if(i===3){this.r.sound('click');this.r.audio?.phrase?.('train')}
  else this.r.sound(i===5||i===7?'double':'click')
  this.last=this.t
  this.u=0;this.seek=null;this.best=0
  if(i===11){this.done=true;return}
  this.i++
 }
 tick(dt,x,y){
  if(this.done)return true
  this.t+=dt;this.kick=max(0,this.kick-dt);this.jump=max(0,this.jump-dt)
  const p=this.p,i=this.i,track=this.train,target=this.target
  const x0=p.x,y0=p.y
  const stick=hypot(x,y)
  if(stick>.12)this.seek=null
  let arrived=false
  if(track){
   // Feet follow the rails; a wrong turn stops the car rather than losing
   // all the toddler's progress. Each point can be taken on a separate tap.
   const [u,v]=direction(i)
   const throttle=this.seek?1:clamp((u*x+v*y)*1.32)
   const speed=55*throttle
   const advance=min(dists[i]*(1-this.u),speed*dt)
   this.u=clamp(this.u+advance/dists[i])
   this.travel+=advance
   ;[p.x,p.y]=point(path[i],target,this.u)
   arrived=this.u>=1-1e-6
   this.turn=mix(this.turn,abs(v),1-Math.exp(-dt*13))
   if(u&&abs(u)>.5)this.face=sign(u)
  }else{
   let speed=174
   if(this.seek){
    const d=len([p.x,p.y],this.seek)
    x=(this.seek[0]-p.x)/(d||1);y=(this.seek[1]-p.y)/.55/(d||1)
    speed=min(speed,d/dt);if(d<speed*dt+.01)this.seek=null
   }else{x/=max(1,stick);y/=max(1,stick)}
   p.x=clamp(p.x+x*speed*dt,131,869);p.y=clamp(p.y+y*.55*speed*dt,320,490)
   const d=len([p.x,p.y],target),close=22
   this.u=clamp(1-d/dists[i])
   arrived=d<close
   if(i===3&&d<30){
    const a=min(1,dt*9)
    p.x=mix(p.x,target[0],a);p.y=mix(p.y,target[1],a)
    arrived=len([p.x,p.y],target)<4
   }
  }
  const travel=hypot(p.x-x0,(p.y-y0)/.55)
  this.moving=travel>.045
  if(this.moving)this.idleAt=this.t
  this.sway=clamp(this.sway*Math.exp(-dt*4)+(p.vx-(p.x-x0)/dt)/487,-.85,.85)
  p.vx=(p.x-x0)/dt;p.vy=(p.y-y0)/dt;p.speed=p.drive=travel/dt
  if(this.a.update(dt,p,travel,this.h,track?this.face:sign(target[0]-p.x))&&this.t>(this.step||0)){
   this.step=this.t+.21;this.r.sound('sock')
  }
  this.best=max(this.best,this.u)
  if(arrived)this.next()
  if(this.fly<1){
   const q=this.fly
   this.fly=min(1,this.fly+dt/1.55)
   const f=this.fly,k=f<.54?f/.54:f<.84?(f-.54)/.30:(f-.84)/.16
   const a=balls[min(2,this.i-1)],b=balls[min(3,this.i)]
   this.lift=(f<.54?65:f<.84?24:9)*sin(PI*k)
   this.ball=point(a,b,f*(1.4-.4*f))
   this.spin+=(b[0]-a[0])*(f-q)/24
   if(q<.54&&f>=.54||q<.84&&f>=.84)this.r.sound('bounce')
  }
  const follow=(a,b,v)=>{
   const d=len(a,b)
   if(d<1)return false
   const m=min(1,dt*v/d)
   a[0]=mix(a[0],b[0],m);a[1]=mix(a[1],b[1],m)
   return true
  }
  const dog=dogAt[min(this.i,3)]
  this.run=follow(this.dog,dog,298)
  if(this.run)this.fdog=sign(dog[0]-this.dog[0])||this.fdog
  else this.fdog=sign(dog===dogAt[2]?1:-1)
  if(this.i>=4){
   const c=this.trail()
   if(abs(c[0]-this.child[0])>1)this.fchild=sign(c[0]-this.child[0])
   this.crawl=follow(this.child,c,77)
   if(!this.crawl&&abs(this.child[0]-p.x)>25)this.fchild=sign(p.x-this.child[0])
  }
  return this.done
 }
 render(g){g.save();g.lineCap=g.lineJoin='round';room(g,this);g.restore()}
}
export function home(r,saved){return new Express(r,saved)}
