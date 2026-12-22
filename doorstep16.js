// The last stretch home. The player keeps the bowl while a familiar dog
// offers a ball. Feet, the ball and the doorway use the same floor plane.
import {Walker} from './move.js'
import {drawKid,Acting} from './shin.js'
import {neighbour} from './neighbours.js'
import {prop} from './propsC.js'
import {Water} from './water.js'
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
const mix=(a,b,u)=>a+(b-a)*u
const gap=(p,x,y)=>Math.hypot(p.x-x,(p.y-y)*1.45)
const gate=[379,354]
function shade(g,x,y,w){
 g.fillStyle='#3c34463b';g.beginPath();g.ellipse(x,y,w,w*.18,0,0,Math.PI*2);g.fill()
}
function arrow(g,x,y,t){
 g.save();g.translate(x,y+4*Math.sin(t*4.8))
 const p=new Path2D('M-15 -12 Q-18 -21 -11 -18 L0 -14 L13 -19 Q19 -20 16 -12 L3 3 Q0 6 -3 3Z')
 g.lineWidth=6;g.strokeStyle='#fff9de';g.stroke(p);g.fillStyle='#ffd459';g.fill(p);g.strokeStyle='#522827';g.lineWidth=2;g.stroke(p);g.restore()
}
export function doorstep(r,s){
 const delivered=['kick','pause','detour','bump'].includes(s?.result)
 const p=new Walker(delivered?538:797,delivered?412:439,[72,331,875,500])
 const a=new Acting(-1),water=new Water()
 let t=0,phase=delivered?'clear':'wait',age=0,order='',result=delivered?s.result:''
 let lastStep=-1,stop=0,shock=0,kick=0
 let dogX=delivered?236:312,dogY=delivered?372:401,ballX=delivered?282:384,ballY=delivered?388:410
 let lift=0,spin=0,fromX=ballX,fromY=ballY,dx=dogX,dy=dogY,face=1
 const go=(id,x,y)=>{
  // A direct tap on the house takes the clear strip near the kerb.
  if(id==='gate'&&!result&&p.x>650)p.follow([{x:634,y:358},{x,y}])
  else p.target(x,y)
  order=id
 }
 function decide(outcome){
  if(result)return
  result=outcome;phase='return';age=0
  fromX=ballX;fromY=ballY;dx=dogX;dy=dogY
  if(outcome==='kick'){kick=.43;water.impulse(-4,1);r.sound('bounce')}
  if(outcome==='bump'){shock=.78;water.impulse(12,-3);r.cue('drip')}
  if(outcome==='pause')r.sound('chuckle')
  if(order==='pass'||order==='stop'){order='';p.stop()}
  r.flags.doorstep=outcome
  r.save()
 }
 function answer(){
  if(result)go('gate',...gate)
  else if(phase==='roll'&&p.x<728){p.stop();order='stop'}
  else go('pass',623,427)
 }
 return {
  p,save:()=>({result}),
  get snapshot(){return phase==='return'&&age>.12&&age<.46?result:''},
  get h(){return 162+(p.y-360)*.37},
  get progress(){return result ? .66+.34*clamp((620-p.x)/242):.3*clamp((797-p.x)/165)},
  get label(){return result?'入屋':phase==='roll'&&p.x<728?'收步':'回傳'},
  get task(){
   if(result)return '點紅屋頂下的大門回家'
   return phase==='roll'?'收步等小白，或點皮球踢回去':'雙手捧着豆腐，試用腳傳球'
  },
  get sub(){
   if(!result)return t<2.1?'小白！我兩隻手都唔得閒呀！':''
   if(age>2.3||phase==='clear')return ''
   return {kick:'嘿！仲有隻腳嘛！',pause:'小白，自己執返喇！',detour:'行呢邊，你咪追住我喎。',bump:'冇事，豆腐仲喺度！'}[result]
  },
  answer,tap(x,y){
   if(!result&&(gap({x,y},ballX,ballY-22)<107||gap({x,y},dogX,dogY-50)<117)){
    go('pass',623,427)
   }else if(x>235&&x<489&&y<=364)go('gate',...gate)
   else if(!result&&gap(p,x,y+this.h*.5)<95){order='stop';p.stop()}
   else go('floor',x,y)
  },
  tick(dt,x,y){
   t+=dt;age+=dt;kick=Math.max(0,kick-dt);shock=Math.max(0,shock-dt)
   const manual=Math.hypot(x,y)>.12
   if(manual)order=''
   const travel=p.tick(dt,x*.63,y*.63,order==='pass'?164:216)
   if(a.update(dt,p,travel,this.h,p.x>gate[0]?-1:1)&&t-lastStep>.13){lastStep=t;r.sound('step')}
   water.grace=1;water.tick(dt,p,false)
   if(phase==='wait'&&(p.x<762||order==='pass'||p.y<403)){
    phase='roll';age=0;r.sound('bounce')
   }
   if(phase==='roll'){
    const u=clamp(age/1.18),v=u*(1.65-.65*u)
    ballX=384+193*v;ballY=410+17*v;spin=v*7.1
    lift=28*Math.sin(Math.PI*((u*2)%1))*(1-u)**1.3
    dogX=312+95*ease(u);dogY=401+4*v
    stop=!p.moving&&p.x<775?stop+dt:0
    if(order==='pass'&&u>.55&&gap(p,ballX,ballY)<68)decide('kick')
    else if(gap(p,ballX,ballY)<49)decide(p.speed>220?'bump':'kick')
    else if(p.x<518)decide('detour')
    else if(stop>.31&&age>.72)decide('pause')
   }else if(phase==='return'){
    const u=clamp(age/1.24),chase=clamp((age-.14)/1.1)
    face=-1
    const v=result==='pause'||result==='detour'?ease((age-.42)/.78):u*(1.66-.66*u)
    ballX=mix(fromX,282,v);ballY=mix(fromY,388,v)
    spin=(ballX-384)/26
    lift=(result==='kick'?84:18)*Math.abs(Math.sin(Math.PI*v*1.9))*(1-v)**.68
    if(result==='pause'||result==='detour'){
     face=age<.41?1:-1
     dogX=age<.41?mix(dx,fromX-53,ease(age/.41)):mix(fromX-53,236,ease((age-.41)/.83))
    }else dogX=mix(dx,236,ease(chase))
    dogY=mix(dy,372,ease(chase))
    if(u===1){phase='clear';face=1}
   }
   if(!result&&gap(p,...gate)<65)decide('detour')
   return !!result&&gap(p,...gate)<49&&(order==='gate'||y<-.12||p.y<350)
  },
  render(g){
   g.drawImage(r.assets.gate,0,0,960,540)
   const h=this.h,foot=Math.sin(Math.PI*kick/.43)
   const pose=foot?{...a,feet:a.feet.map(f=>f.s===-1?{...f,x:f.x-48*foot,lift:f.lift+34*foot}:f),lean:-8*foot}:a
   const bodies=[
    [dogY,()=>{shade(g,dogX,dogY,51);neighbour(g,'dog',dogX,dogY,92,t,{face,walk:phase==='return'||phase==='roll'&&age<1.1,react:!!kick||phase==='wait'})}],
    [p.y,()=>{shade(g,p.x,p.y,h*.32);drawKid(g,p,pose,h,t,{shoes:true,carry:'full',slosh:water.level,curd:water.curd,
     danger:Math.max(water.danger,shock),mood:shock?'wow':result&&age<1.6?'grin':'idle',chin:result&&age<1.4?.6:0,
     look:Math.sign((result?gate[0]:ballX)-p.x),tilt:kick?-.10*foot:0})}],
    [ballY+6,()=>{shade(g,ballX,ballY,24-lift*.14);prop(g,'ball',ballX,ballY-lift,51,spin)}]
   ]
   for(const [,draw] of bodies.sort((a,b)=>a[0]-b[0]))draw()
   if(result)arrow(g,377,202,t)
   else if(t>.56&&order!=='pass')arrow(g,ballX,ballY-lift-61,t)
  }
 }
}
