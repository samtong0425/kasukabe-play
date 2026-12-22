// One rolling pumpkin, three ways to pass. The child never lets go of the
// basin. The runner and the pumpkin meet on the same ground plane.
import {Walker} from './move.js'
import {drawKid,Acting} from './shin.js'
import {neighbour} from './neighbours.js'
import {prop} from './propsC.js'
import {Water} from './water.js'
const {abs,hypot,max,min,sin,PI,sign}=Math
const clamp=x=>max(0,min(1,x)), mix=(a,b,u)=>a+(b-a)*u
const distance=(a,b)=>hypot(a.x-b.x,(a.y-b.y)/.55)
const spot=(x,y)=>({x,y})
const ink='#3a2926'
function oval(g,x,y,a,b,c,k=null,l=1.4){
 g.beginPath();g.ellipse(x,y,a,b,0,0,PI*2);g.fillStyle=c;g.fill()
 if(k){g.strokeStyle=k;g.lineWidth=l;g.stroke()}
}
const paths=new Map()
function cel(g,d,c,w=1.5,col=ink){
 let p=paths.get(d)
 if(!p){p=new Path2D(d);paths.set(d,p)}
 if(c){g.fillStyle=c;g.fill(p)}
 if(w){g.strokeStyle=col;g.lineWidth=w;g.stroke(p)}
}
const shadow=(g,x,y,a)=>oval(g,x,y,a,a*.23,'#25234232')
function fruit(g,k,x,y,size,angle=0,hop=0){
 shadow(g,x,y,size*(.51-.18*clamp(hop/65)))
 prop(g,k,x,y-hop,size,angle)
}
function stamp(g,x,y,t){
 g.save();g.translate(x,y)
 g.strokeStyle='#80533a';g.lineWidth=2
 g.beginPath();g.ellipse(0,0,42+sin(t*6)*2,13,0,0,PI*2)
 g.fillStyle='#fff29c9c';g.fill()
 g.strokeStyle='#4b3726';g.stroke()
 g.setLineDash([10,8]);g.lineDashOffset=-t*20;g.lineWidth=3;g.strokeStyle='#fff8df';g.stroke()
 g.restore()
}
function mark(g,x,y,t){
 g.save();g.translate(x,y-6+4*sin(t*5))
 const d='M-13 -15Q-13 -19 -9 -17L0 -12L10 -17Q15 -18 13 -13L3 -1Q0 3 -3 -1Z'
 cel(g,d,'#fff8d7',7,'#fff8d7');cel(g,d,'#ffd448',2.2)
 g.restore()
}
function flash(g,x,y,s){
 g.save();g.translate(x,y);g.scale(s,s)
 const d='M-13 -2L-24 -19 M0 -7L-1 -30 M13 -4L26 -20'
 cel(g,d,null,7,'#fff8d2');cel(g,d,null,3.1,'#d55b2c');g.restore()
}
function arc(g,x,y,q,z,amount){
 g.save();g.strokeStyle='#fffdf0ed';g.lineWidth=3
 g.setLineDash([3,11]);g.lineDashOffset=-amount*24
 g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+q)/2,(y+z)/2-18,q,z);g.stroke();g.restore()
}
const shield=spot(466,356),exit=spot(831,427)
const ease=x=>clamp(x)**2*(3-2*clamp(x))
const roll=t=>{
 const u=clamp((t-.53)/3.42)
 return {x:348+292*u,y:308+75*u,hop:32*(1-clamp(u*4))+abs(sin(PI*4*u))*24*(1-u),spin:u*10}
}
export function market(r,saved){
 const s=saved?.version===15?saved:null
 const resume=!!s&&Number.isFinite(s.x)&&Number.isFinite(s.y)
 const p=new Walker(resume?s.x:222,resume?s.y:r.flags.market==='wall'?402:429,[119,333,857,480])
 const act=new Acting(1),water=new Water()
 let t=resume&&Number.isFinite(s.t)?max(0,s.t):0
 let called=resume?s.called:r.flags.market==='hello'
 let hit=resume&&['foot','walk','call'].includes(s.hit)&&Number.isFinite(s.touch)&&[s.origin?.x,s.origin?.y,s.origin?.hop,s.origin?.spin].every(Number.isFinite)?s.hit:''
 let touch=hit?s.touch:0
 let origin=hit?s.origin:null
 let tip='',until=-1,lastStep=-1,won=false
 if(saved?.i>0&&!s){
  // Players already past the old recovery task need only walk out.
  t=6;hit=called?'call':'walk';touch=3.95;origin=roll(t)
 }
 function say(text,duration=1.65){tip=text;until=t+duration}
 function call(){
  if(called||hit)return
  called=true;say('風間，後面呀！',1.22)
  r.sound('swish')
  r.save?.()
 }
 function catchAt(kind,o){
  hit=kind;touch=t;origin=o
  if(kind==='foot'){
   p.stop();r.sound('bop');water.impulse(-4.8)
   say('風間！腳都可以幫手㗎。',1.64)
  }else if(kind==='call'){
   r.cue('oops');say('我、我一早就見到啦！')
  }else{
   r.sound('bounce');say('差啲跟埋我返屋企添。')
  }
  r.save?.()
 }
 function finish(){
  won=true
  r.flags.pumpkin=hit||(called?'call':'walk')
  return true
 }
 const game={
  get task(){
   if(hit)return '繼續往右走，到茶座'
   return called?'點南瓜用腳截停，或繼續往右走':'叫風間、點南瓜，或直接往右走'
  },
  get label(){return hit||called?'往右走':'叫風間'},
  get sub(){return t<until?tip:''},
  get progress(){return won?1:hit ? .74 : clamp(t/3.96)*.66},
  get goal(){return hit?exit:shield},
  get player(){return p},
  get p(){return p},
  get chasing(){return !hit},
  get index(){return won?2:hit?1:0},
  save(){return {version:15,t,x:p.x,y:p.y,called,hit,touch,origin}},
  answer(){
   if(!hit&&!called)call()
   else p.target(exit.x,exit.y)
  },
  tap(x,y){
   if(!Number.isFinite(x)||!Number.isFinite(y))return
   if(!hit){
    const o=roll(t)
    if(hypot(x-shield.x,y-shield.y)<62||hypot(x-o.x,y-o.y+o.hop+25)<62){
     // Predict a meeting position instead of aiming at a receding object.
     const intercept=roll(max(1.92,t+distance(p,o)/312+.12))
     p.target(intercept.x,intercept.y)
     return
    }
    if(abs(x-693)<72&&y<388){call();return}
   }
   p.target(x>772?exit.x:x,x>772?exit.y:y)
  },
  tick(dt,x=0,y=0){
   if(won)return true
   if(!(dt>0)||!Number.isFinite(dt))return false
   for(let n=Math.ceil(dt*60);n>0;n--){
    const d=dt/n;dt-=d;t+=d
    const o=roll(t),age=t-touch
    const dir=hit==='foot'&&age<.4?-1:hit?1:sign(o.x-p.x)||act.face
    const travel=p.tick(d,x,y,316)
    if(act.update(d,p,travel,123+(p.y-332)*.338,dir)&&t-lastStep>.15){
     lastStep=t;r.sound('step')
    }
    water.grace=1;water.tick(d,p)
    if(!hit){
     if(t-d<.53&&t>=.53)r.cue('rolling')
     if(t-d<1.39&&t>=1.39)r.sound('bounce')
     if(t>.84&&distance(p,o)<43&&o.hop<9)catchAt('foot',o)
     else if(t>=3.95)catchAt(called?'call':'walk',o)
    }else if(age-d<.64&&age>=.64)r.sound('double')
    if(p.x>=798)return finish()
   }
   return false
  },
  render(g){
   g.save();g.lineCap='round';g.lineJoin='round'
   const roles=[],add=(z,fn)=>roles.push([z,fn])
   const npc=(who,x,y,h,options,off=0)=>add(y,()=>{
    shadow(g,x,y,h*.23)
    neighbour(g,who,x,y,h,t+off,options)
   })
   g.drawImage(r.assets.market,0,0,960,540)
   const age=hit?t-touch:-1
   const f=ease(age/.64),delivered=f===1
   const reaction=called&&t>2.1||!!hit
   const shake=hit==='call'?sin(PI*clamp(age/.38))*9:0
   const kx=695+shake,ky=380
   const greet=called&&t<2.1
   npc('kazama',kx,ky,157,{face:called||hit?-1:1,talk:greet||hit==='call'&&age<1,react:reaction&&age<.9,pumpkin:delivered&&hit!=='walk'},.3)
   npc('aunt',796-59*ease((t-3)/.9)*(called||hit==='foot'?0:1),315,217,{face:-1,react:hit==='walk'&&age<1,walk:!called&&!hit&&t>3},1.1)
   add(311,()=>{
    shadow(g,345,311,45)
    g.save();g.translate(343,309);g.rotate(.06+.32*ease((t-.25)/.45))
    prop(g,'crate',0,0,78)
    g.restore()
   })
   const intercept=!hit&&t<1.97
   if(intercept){
    const o=roll(t)
    stamp(g,shield.x,shield.y,t);arc(g,o.x,o.y,shield.x,shield.y,t)
   }
   if(!hit&&!called)mark(g,695,209,t)
   if(!hit||!delivered){
    const o=origin||roll(t)
    const dest=hit==='walk'?spot(748,321):spot(kx-30,315)
    const bx=mix(o.x,dest.x,f),by=mix(o.y,dest.y,f)
    const height=(1-f)*o.hop+sin(PI*f)*(hit==='foot'?79:37)
    add(hit?456:o.y+4,()=>fruit(g,'pumpkin',bx,by,mix(55,60,f),o.spin+5.6*f,height))
   }else if(hit==='walk'){
    add(336,()=>fruit(g,'pumpkin',750,320,53,.02))
   }
   const h=123+(p.y-332)*.338
   add(p.y,()=>{
    shadow(g,p.x,p.y,h*.32)
    const kick=hit==='foot'&&age<.35&&!act.walk?sin(PI*age/.35):0
    const stance=kick?{...act,feet:act.feet.map((f,i)=>i===(act.face>0?1:0)?
     {...f,x:f.x+act.face*56*kick,lift:f.lift+36*kick}:f)}:act
    drawKid(g,p,stance,h,t,{carry:'full',shoes:true,mood:hit?'impish':t>.53?'wow':'idle',
     look:hit?1:sign(roll(t).x-p.x),tilt:.09*kick,curd:water.curd,slosh:water.level,danger:water.danger,
     speaking:t<until&&hit!=='call'?.49+.39*sin(t*18):0})
   })
   roles.sort((a,b)=>a[0]-b[0])
   for(const [,fn] of roles)fn()
   if(hit&&age<.36)flash(g,origin.x,origin.y-41,1-age/.36)
   if(called&&!hit&&t>2.1&&t<2.59)flash(g,kx-48,ky-123,.9)
   if(hit||t>1.32){
    g.save();g.translate(891+4*sin(t*4),335);g.rotate(-PI/2)
    mark(g,0,0,t);g.restore()
   }
   g.restore()
  }
 }
 return game
}
