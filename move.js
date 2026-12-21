// Floor coordinates are measured at the actor's feet. Path weights, velocity
// limits and stride distance all use the *same* unprojected ground metric.
const Z = .55, ACC = 6200, BRAKE = 4400, TAP = 365, EPS = 1e-8
const clamp = (a,x,b) => Math.max(a,Math.min(x,b))
const len = (x,y) => Math.hypot(x,y/Z)
const gap = (a,b) => len(a.x-b.x,a.y-b.y)
const curve = [[.12,0],[.25,120],[.50,285],[.75,385],[.9,455]]

function stickCap(m) {
  if (!(m>.12)) return 0
  for(let i=1;i<curve.length;i++){
    const [x,v]=curve[i], [x0,v0]=curve[i-1]
    if(m<=x) return v0+(v-v0)*(m-x0)/(x-x0)
  }
  return 455
}

// Intersect an entire move against the open interior of each rectangle.
// Walking on an edge is permitted, crossing through it isn't.
function contact(x,y,dx,dy,blocks) {
  let hit=null
  for(const [l,t,r,b] of blocks) {
    if((!dx && (x<=l||x>=r)) || (!dy && (y<=t||y>=b))) continue
    const nx=dx>0?l:r, ny=dy>0?t:b
    const tx=dx?(nx-x)/dx:-Infinity, ty=dy?(ny-y)/dy:-Infinity
    const enter=Math.max(tx,ty,0)
    const exit=Math.min(dx?((dx>0?r:l)-x)/dx:Infinity,dy?((dy>0?b:t)-y)/dy:Infinity,1)
    if(exit-enter<=1e-12 || (hit && hit.f<=enter))continue
    const blockX=tx===ty ? Math.abs(dx)<=Math.abs(dy/Z) : tx>ty
    hit={f:enter,blockX,edge:blockX?nx:ny}
  }
  return hit
}

// Trapezoidal start with exact integration, so 30 and 120 Hz feel alike.
// A tapped destination has an additional triangular braking envelope. Very
// short hops can go from acceleration straight into braking in one update.
function profile(initial,cap,dt,remaining=Infinity) {
  const v=Math.min(initial,cap,Math.sqrt(2*BRAKE*remaining))
  const peak=Math.min(cap,Math.sqrt((2*ACC*remaining+v*v)*BRAKE/(ACC+BRAKE)))
  const ramp=Math.max(0,(peak-v)/ACC)
  const t=Math.min(ramp,dt)
  const s0=t*(v+t*ACC/2)
  if(dt<=ramp)return [s0,v+t*ACC]
  const cruise=Math.max(0,(remaining-s0-peak*peak/(2*BRAKE))/peak)
  if(dt<=ramp+cruise) return [s0+(dt-ramp)*peak,peak]
  const w=Math.max(0,peak-BRAKE*(dt-ramp-cruise))
  return [remaining-w*w/(2*BRAKE),w]
}

export class Walker {
  constructor(x,y,bounds=[60,300,900,510],blocks=[]) {
    this.bounds=[...bounds]
    const [L,T,R,B]=bounds
    // Seal seams against the room perimeter.
    this.blocks=blocks.filter(([l,t,r,b])=>l<r && t<b && l<R && t<B && r>L && b>T)
      .map(([l,t,r,b])=>[l<=L?L-1:l,t<=T?T-1:t,r>=R?R+1:r,b>=B?B+1:b])
    // Where two pieces meet along an edge, forbid routing exactly through
    // their common seam (which has no actual width).
    const seals=[]
    for(const [l,t,r,b] of this.blocks)for(const [q,u,s,v] of this.blocks) {
      if(r===q && Math.min(b,v)>Math.max(t,u))seals.push([l,Math.max(t,u),s,Math.min(b,v)])
      if(b===u && Math.min(r,s)>Math.max(l,q))seals.push([Math.max(l,q),t,Math.min(r,s),v])
    }
    this.blocks.push(...seals)
    this.corners=this.blocks.flatMap(([l,t,r,b])=>[{x:l,y:t},{x:l,y:b},{x:r,y:t},{x:r,y:b}])
      .filter(({x,y})=>this.free(x,y))
    const spawn=this.positions(x,y)[0]
    if(!spawn)throw new Error('No walkable floor')
    this.x=spawn.x
    this.y=spawn.y
    this.dist=0
    this.stop()
  }

  stop(){
    this.vx=this.vy=this.speed=this.drive=0
    this.path=[]
    this.goal=null
    this.moving=false
  }

  free(x,y){
    const [l,t,r,b]=this.bounds
    return x>=l && x<=r && y>=t && y<=b &&
      !this.blocks.some(([a,c,d,e])=>a<x && x<d && c<y && y<e)
  }

  positions(x,y){
    const [l,t,r,b]=this.bounds
    const at={x:clamp(l,x,r),y:clamp(t,y,b)}
    const xs=new Set([at.x,l,r]),ys=new Set([at.y,t,b])
    for(const [a,c,d,e] of this.blocks){xs.add(a).add(d);ys.add(c).add(e)}
    const goals=[]
    for(const px of xs)for(const py of ys){
      if(this.free(px,py))goals.push({x:px,y:py})
    }
    return goals.sort((a,b)=>gap(a,at)-gap(b,at))
  }

  visible(a,b){
    return !contact(a.x,a.y,b.x-a.x,b.y-a.y,this.blocks)
  }

  target(x,y){
    if(!Number.isFinite(x)||!Number.isFinite(y))return false
    const [l,t,r,b]=this.bounds, at={x:clamp(l,x,r),y:clamp(t,y,b)}
    const start={x:this.x,y:this.y}
    if(this.free(at.x,at.y) && this.visible(start,at))return this.follow([at])
    // Shortest paths bend only at exposed corners. A click in furniture
    // selects the nearest reachable point, breaking ties by actual path cost.
    const nodes=[start,...this.corners],cost=nodes.map(()=>Infinity),seen=[],prev=[]
    cost[0]=0
    while(true){
      let k=-1,low=Infinity
      for(let j=0;j<nodes.length;j++)if(!seen[j]&&cost[j]<low){low=cost[j];k=j}
      if(k<0)break
      seen[k]=true
      for(let j=1;j<nodes.length;j++){
        if(seen[j])continue
        const d=low+gap(nodes[k],nodes[j])
        if(d<cost[j]&&this.visible(nodes[k],nodes[j])){cost[j]=d;prev[j]=k}
      }
    }
    let best=Infinity,len=Infinity,end=-1,chosen
    for(const g of this.positions(x,y)){
      const miss=gap(g,at)
      if(miss>best+EPS)break
      for(let i=0;i<nodes.length;i++){
        const d=cost[i]+gap(g,nodes[i])
        if(d<len && this.visible(nodes[i],g)){best=miss;len=d;end=i;chosen=g}
      }
    }
    if(!chosen){this.stop();return false}
    const path=[chosen]
    for(let j=end;j>0;j=prev[j])path.unshift(nodes[j])
    return this.follow(path)
  }

  follow(path){
    if(gap(this,path.at(-1))<EPS){this.stop();return true}
    this.path=path
    this.goal=path.at(-1)
    this.moving=true
    return true
  }

  advance(s){
    let travelled=0
    while(this.path.length){
      const to=this.path[0],d=gap(this,to)
      if(s+EPS<d){
        this.x+=s*(to.x-this.x)/d
        this.y+=s*(to.y-this.y)/d
        return travelled+s
      }
      this.x=to.x;this.y=to.y
      this.path.shift()
      travelled+=d
      s=Math.max(0,s-d)
    }
    this.goal=null
    return travelled
  }

  // Integrate contact and clearance events inside the same tick. Once the
  // moving foot gets past a corner it can walk diagonally again immediately.
  steer(s,ax,ay){
    const [l,t,r,b]=this.bounds
    let travelled=0
    for(let k=0;s>EPS && k<8+this.blocks.length*5;k++){
      const x=this.x,y=this.y
      let u=ax,v=ay,h=s,edgeX=null,edgeY=null
      if((x<=l&&u<0)||(x>=r&&u>0))u=0
      if((y<=t&&v<0)||(y>=b&&v>0))v=0
      for(const [a,c,d,e] of this.blocks) {
        const intoX=(x===a&&u>0)||(x===d&&u<0)
        const intoY=(y===c&&v>0)||(y===e&&v<0)
        const corner=intoX&&intoY
        if(intoX && ((y>c&&y<e) || (corner && Math.abs(u)<=Math.abs(v/Z)))){
          u=0
          if(v){const q=v>0?e:c,dt=(q-y)/v;if(dt<h){h=dt;edgeY=q}}
        }
        else if(intoY && ((x>a&&x<d) || corner)){
          v=0
          if(u){const q=u>0?d:a,dt=(q-x)/u;if(dt<h){h=dt;edgeX=q}}
        }
      }
      if(!u&&!v)break
      if(u){const q=u>0?r:l,dt=(q-x)/u;if(dt<h){h=dt;edgeX=q;edgeY=null}}
      if(v){const q=v>0?b:t,dt=(q-y)/v;if(dt<h){h=dt;edgeY=q;edgeX=null}}
      const hit=contact(x,y,u*h,v*h,this.blocks)
      if(hit){
        h*=hit.f
        edgeX=hit.blockX?hit.edge:null
        edgeY=hit.blockX?null:hit.edge
      }
      this.x=edgeX??(x+u*h)
      this.y=edgeY??(y+v*h)
      travelled+=len(this.x-x,this.y-y)
      s-=h
      if(!h)break
    }
    return travelled
  }

  tick(dt,ax=0,ay=0,pathCap=TAP){
    if(!(dt>0)||!Number.isFinite(dt))return 0
    const magnitude=Math.hypot(ax,ay)
    const cap=Number.isFinite(magnitude)?stickCap(magnitude):0
    const x=this.x,y=this.y
    let travel=0
    if(cap){
      this.goal=null
      this.path.length=0
      const [s,v]=profile(this.drive,cap,dt)
      travel=this.steer(s,ax/magnitude,Z*ay/magnitude)
      this.drive=travel>EPS?v:0
    }else if(this.goal){
      let remaining=gap(this,this.path[0])
      for(let i=1;i<this.path.length;i++)remaining+=gap(this.path[i-1],this.path[i])
      const [s,v]=profile(this.drive,Math.min(TAP,pathCap),dt,remaining)
      travel=this.advance(s)
      this.drive=v
    }else{
      if(this.moving)this.stop()
      return 0
    }
    this.dist+=travel
    if((!cap&&!this.goal)||travel<EPS){
      if(!this.goal && (this.drive||this.moving||this.vx||this.vy))this.stop()
      return travel
    }
    this.vx=(this.x-x)/dt;this.vy=(this.y-y)/dt
    this.speed=travel/dt
    this.moving=true
    return travel
  }
}
