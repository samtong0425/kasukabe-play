// First gravity-wave mode. Accelerating the basin changes the surface,
// while a constant run only moves it across the screen.
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n))
// Enough time for one visible return swing after a stop. Only the drawn
// slope is magnified; the spill test still uses physical displacement.
const spring=121, damp=3.65, omega=Math.sqrt(spring-damp*damp)
const lag=.084
export class Water {
 constructor(){this.mistakes=0;this.reset()}
 reset(){
  this.prevX=this.prevY=this.x=this.y=this.u=this.v=this.risk=this.splash=this.grace=this.cool=0
  this.curd=0;this.jerkAge=.23
 }
 get level(){return Math.tanh(1.48*(this.x+.49*this.y))}
 get danger(){return clamp(Math.max(Math.hypot(this.x,this.y)*.8,this.risk),0,1)}
 impulse(x,y=0){this.u+=x;this.v+=y}
 tick(dt,p,assistance=false,shock=0){
  if(!(dt>0)||!Number.isFinite(dt))return ''
  const vx=p.vx/455,vy=p.vy/(455*.55),aid=assistance ? .6 : 1
  const dx=this.prevX-vx,dy=this.prevY-vy,d=Math.hypot(dx,dy)
  const abrupt=vx*this.prevX+vy*this.prevY<-.22
  const gain=(p.goal?5.5:8.25)*aid
  this.prevX=vx;this.prevY=vy

  // Integrate x'' + 2*damp*x' + spring*x = force over this whole
  // frame. The exact step keeps a quick stop as readable at 30 as at
  // 120 Hz. Bracing in place takes most of the vibration out of a plank.
  const speed=p.speed??(455*Math.hypot(vx,vy))
  const stride=clamp((speed-145)/120,0,1)
  const shake=shock*(.19+.81*stride)*aid*aid
  const baseX=(dx*gain/dt+shake)/spring,baseY=(dy*gain/dt)/spring
  const scale=Math.exp(-damp*dt)
  const c=scale*Math.cos(omega*dt),s=scale*Math.sin(omega*dt)/omega
  const a=c+damp*s,b=c-damp*s
  const old=this.level,x=this.x-baseX,y=this.y-baseY
  this.x=baseX+a*x+s*this.u;this.y=baseY+a*y+s*this.v
  this.u=b*this.u-spring*s*x;this.v=b*this.v-spring*s*y
  // A floating block trails the current rather than sticking to the crest.
  // Integrate a first-order response to the segment between surface samples.
  // Keep this in world space so a change of facing can't flip the momentum.
  const follow=-Math.expm1(-dt/lag)
  this.curd+=(old-this.curd)*follow+(this.level-old)*(1-follow*lag/dt)
  const amp=Math.hypot(this.x,this.y)
  this.splash=Math.max(0,this.splash-dt);this.cool=Math.max(0,this.cool-dt)
  if(this.grace>0){this.grace=Math.max(0,this.grace-dt);return ''}

  // One reversal warns, repeated changes without easing lose balance.
  // Scale very short reversals by the time since the previous turn.
  // A jittering stick then cannot empty a basin on consecutive ticks.
  this.jerkAge+=dt
  const weight=abrupt ? .23 : d>.62&&speed>200 ? .125 : 0
  const knock=weight*d*Math.min(1,this.jerkAge/.23)
  if(knock)this.jerkAge=0
  const vibration=Math.abs(shake)>84&&speed>220?1.9:0
  const balance=speed<38 ? -1.72 : amp>.83 ? .94 : -.67
  this.risk=clamp(this.risk+(balance+vibration)*dt+knock*aid,0,1.65)
  if(this.risk>1.14){
   this.mistakes++;this.reset();this.grace=1.25
   return 'spill'
  }
  if(!this.cool&&(amp>.8||(this.risk>.42&&speed>38))){
   this.splash=.47;this.cool=.57
   return 'drip'
  }
  return ''
 }
}
