// Feet travel in floor coordinates. A shoe on the ground is not attached
// to the moving pelvis. Only the opposite shoe follows a flight path.
const Z=.55
const lerp=(a,b,q)=>a+(b-a)*q
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
const ease=v=>v<=0?0:v>=1?1:v*v*(3-2*v)
// Between two contacts there is a squash, a quick tucked passing pose,
// a long reach and then a short catch. Sample the same drawings at any
// refresh rate. Duplicate end tangents keep the loop smooth at contact.
function exposure(keys,p){
 const x=clamp(p)*6,i=Math.min(5,Math.floor(x)),t=x-i
 const a=keys[i],b=keys[i+1]
 const u=(b-keys[i?i-1:5])*.5,v=(keys[i===5?1:i+2]-a)*.5
 return a+t*(u+t*(3*(b-a)-2*u-v+t*(u+v-2*(b-a))))
}
const rise=[0,-.41,-.12,.62,1,.69,0]
const fold=[0,.5,.92,1,.75,.29,0]
const strideFor=(speed,v,z)=>(147+52*clamp((speed/z-380)/830))*(1-.16*Math.abs(v))*z
function foot(s,x,y,lift=0){return {s,x,y,lift}}
const restFeet=()=>[foot(-1,-52,0),foot(1,55,0)]
const absolute=(f,w,z)=>foot(f.s,w.x+z*f.x,w.y+z*f.y,z*f.lift)
const local=(f,w,z)=>foot(f.s,(f.x-w.x)/z,(f.y-w.y)/z,f.lift/z)
export class Acting {
 constructor(face=1){
  this.face=face;this.sector=this.shown=face>0?2:-2;this.clock=0;this.rest=1
  this.step=this.stride=this.phase=this.bob=this.swing=this.lean=this.shift=0
  this.walk=this.running=false;this.u=face;this.v=0;this.hips=50
  this.pace=this.reach=0
  this.feet=restFeet()
 }
 turn(dt,go,faceWhenIdle){
  let dir=this.sector
  if(go){
   const angle=Math.atan2(this.u,this.v)*4/Math.PI
   const diff=((angle-dir+12)%8)-4
   if(Math.abs(diff)>.655)dir=Math.round(angle)
   if(Math.abs(this.u)>Math.abs(this.v)*.28)this.face=Math.sign(this.u)
  }else if(faceWhenIdle){
   this.face=faceWhenIdle
   dir=faceWhenIdle*2
  }
  if(dir!==this.sector){
   this.sector=dir
   if(this.clock>=(this.next??0))this.next=this.clock
  }
  const d=((dir-this.shown+12)%8)-4
  if(!d){this.shown=dir;return}
  if(this.clock+1e-7<(this.next||0))return
  const sign=Math.abs(d)===4&&Math.abs(this.shown)===2?-Math.sign(this.shown):Math.sign(d)
  this.shown+=sign
  if(this.shown>4)this.shown-=8
  if(this.shown< -4)this.shown+=8
  this.next=this.clock+(go?.041:.055)
 }
 // Resolve the last contact from the last drawing. The floor position
 // stops on release, while the ankle, shoulders and head settle in turn.
 stop(dt,w,z){
  if(this.walk){
   this.landing=this.absoluteFeet.map(f=>local(f,w,z)).sort((a,b)=>a.x-b.x)
   // First catch on the travelling foot, then collect the support foot.
   // If both heels are down, move the one farther from its rest mark first.
   const [l,r]=this.landing
   this.firstDown=l.lift===r.lift?Number(Math.abs(l.x+52)<Math.abs(r.x-55)):Number(l.lift<r.lift)
   this.end={hips:this.hips,bob:this.bob,lean:this.lean,swing:this.swing,shift:this.shift,pace:this.pace,reach:this.reach,phase:this.phase}
   this.rest=0
  }
  this.walk=false;this.running=false;this.phase=this.stride=0
  this.rest+=dt
  if(this.end){
   const q=ease(this.rest/.168)
   this.feet=this.landing.map((f,i)=>{
    const s=i?1:-1
    const k=i===this.firstDown?ease(this.rest/.092):ease((this.rest-.092)/.076)
    const target=s>0?55:-52
    const rise=Math.min(7,Math.hypot(f.x-target,f.y)*.13)
    return foot(s,lerp(f.x,target,k),f.y*(1-k),f.lift*(1-k)+rise*Math.sin(k*Math.PI))
   })
   this.hips=lerp(this.end.hips,50,q)
   this.bob=this.end.bob*(1-q)-4.8*Math.sin(q*Math.PI)
   this.pace=this.end.pace*(1-q);this.reach=this.end.reach*(1-q)
   this.lean=this.end.lean*(1-q);this.swing=this.end.swing*(1-q);this.shift=this.end.shift*(1-q)
   if(q===1){
    this.feet=restFeet()
    this.bob=0
    this.end=null
   }
  }
  return false
 }
 begin(w,z,sign,standing,swinging,first){
  this.left=sign<0
  this.phase=0;this.step++
  this.plantedX=standing.x;this.plantedY=standing.y
  this.from=swinging
  this.anchor={u:this.u,v:this.v}
  this.width=10+38*Math.abs(this.v)
  const speed=clamp((w.speed/z-380)/830)
  this.stride=strideFor(w.speed,this.v,z)
  if(first)this.stride*=.74
  this.lift=26+16*speed
 }
 update(dt,w,travel,h,faceWhenIdle){
  this.clock+=dt
  const z=h/452
  const dx=w.vx,dy=w.vy/Z,norm=Math.hypot(dx,dy)
  const go=travel>1e-5&&norm>Math.min(18,w.drive*.35)
  if(go){this.u=dx/norm;this.v=dy/norm}
  this.turn(dt,go,faceWhenIdle)
  if(!go)return this.stop(dt,w,z)
  const start=!this.walk
  if(start){
   const sign=this.u<0?-1:1
   const base={x:w.x-travel*this.u,y:w.y-Z*travel*this.v}
   const feet=this.feet.map(f=>absolute(f,base,z))
   this.begin(w,z,sign,feet.find(f=>f.s===sign),feet.find(f=>f.s!==sign),true)
   this.striding=0
  }
  this.rest=0;this.walk=true;this.end=null;this.striding+=dt
  this.running=w.speed>295
  const q=ease(this.striding/.087)
  this.pace=lerp(this.pace,ease((w.speed-186)/166)*q,1-Math.exp(-dt*28))
  let contact=false
  const dot=this.u*this.anchor.u+this.v*this.anchor.v
  const excessX=Math.abs(w.x-this.plantedX)>123*z
  const excessY=Math.abs(w.y-this.plantedY)>57*z
  // At a sharp reversal, transfer weight to the closer foot. Never
  // project an airborne heel to the opposite end of the new stride.
  // At high speed the trailing shoe can legitimately exceed the limit
  // on the very frame it is about to come off the ground. Cutting that
  // step short used to restart one leg every other stride at full tilt.
  const premature=(excessX||excessY)&&this.phase+travel/this.stride<.8
  if(!start&&(premature||dot<-.38)&&this.phase>.04){
   const support={...this.absoluteFeet.find(f=>f.s===(this.left?1:-1))}
   // Roll the lifted ankle down before planting it at a corner.
   support.y-=Math.min(support.lift*.42,8*z)
   const old=foot(-support.s,this.plantedX,this.plantedY)
   this.begin(w,z,support.s,support,old,true)
   contact=true
  }
  this.phase+=travel/this.stride
  // Commit to a landing as the foot comes down. When the player
  // brushes a wall, the next step can take the new direction.
  const aim=1-Math.exp(-dt*25*(1-ease(this.phase)))
  this.anchor.u=lerp(this.anchor.u,this.u,aim)
  this.anchor.v=lerp(this.anchor.v,this.v,aim)
  const x=w.x,y=w.y,u=this.anchor.u,v=this.anchor.v
  // The short push-off must aim for the start of a *normal* stride.
  // Using the previous step length here caused alternating short/long
  // strides, most visibly at 30 Hz when running across the whole street.
  const lead=strideFor(w.speed,this.v,z)*.46
  if(this.phase>=1){
   const over=(this.phase-1)*this.stride
   const sign=this.left?1:-1
   const plant=foot(sign,x+sign*this.width*z+u*(lead-over),y+v*(lead-over)*Z)
   const old=foot(-sign,this.plantedX,this.plantedY)
   this.begin(w,z,sign,plant,old,false)
   this.phase=over/this.stride
   contact=true
  }
  const p=clamp(this.phase),sign=this.left?-1:1
  const dist=this.stride*(1-p)+lead
  const flight=ease(p)
  const lift=lerp(Math.sin(Math.PI*p),Math.max(0,exposure(fold,p)),this.pace)
  const reach=1-.24*Math.abs(v)
  const landX=x-sign*this.width*z+u*dist
  const landY=y+v*dist*Z
  const shoe=foot(-sign,lerp(this.from.x,landX,flight),lerp(this.from.y,landY,flight),
     (this.from.lift||0)*(1-flight)+lift*reach*this.lift*z)
  this.absoluteFeet=[foot(sign,this.plantedX,this.plantedY),shoe]
  this.feet=this.absoluteFeet.map(f=>local(f,w,z))
  const response=1-Math.exp(-dt*37)
  const speed=clamp((w.speed-60)/315)
  this.reach=exposure(rise,p)*this.pace
  this.hips=lerp(this.hips,10+36*v*v,response)
  this.lean=lerp(this.lean,(4+15*speed)*u,response)
  const spring=lerp((4.5+5*speed)*(lift*lift-.24),14*exposure(rise,p),this.pace)
  this.bob=lerp(this.bob,spring*q,response)
  this.shift=lerp(this.shift,sign*(3+6*Math.abs(v))*lift*q,response)
  this.swing=lerp(this.swing,-sign*Math.cos(p*Math.PI)*(.58+.42*speed)*q,response)
  return contact
 }
}
