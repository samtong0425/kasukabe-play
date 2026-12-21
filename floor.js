import {Walker} from './move.js'

// Both polygons describe a point between the shoes. Clearance for the
// shoulders and the projected legs is built into the tabletop footprint.
const room=[[65,366],[105,359],[113,399],[126,404],[208,382],[314,345],
 [350,345],[350,310],[415,310],[415,345],[532,345],[554,358],
 [797,358],[864,407],[810,425],[798,522],[87,522]]
const table=[[187,487],[395,366],[630,366],[578,506],[187,506]]
const Z=.55,eps=1e-8
const corners=[],edges=[]
for(const ring of [room,table]){
 for(let i=0;i<ring.length;i++){
  const [x,y]=ring[i],[x1,y1]=ring[(i+1)%ring.length]
  const dx=x1-x,dy=y1-y,len=Math.hypot(dx,dy/Z)
  corners.push({x,y})
  edges.push({x,y,x1,y1,dx,dy,len,u:dx/len,v:dy/len})
 }
}
// All distance and velocity projections use Walker's ground aspect ratio.
const along=(e,x,y)=>(x-e.x)*e.u+(y-e.y)*e.v/(Z*Z)
const touches=(e,x,y)=>Math.abs((x-e.x)*e.v-(y-e.y)*e.u)<eps*Z&&
  along(e,x,y)>=-eps&&along(e,x,y)<=e.len+eps

function onFloor(x,y){
 let inside=false
 for(const e of edges){
  if(touches(e,x,y))return true
  if((e.y>y)!==(e.y1>y)&&x<e.x+(y-e.y)*e.dx/e.dy)inside=!inside
 }
 return inside
}

// Split only at genuine crossings. Testing open intervals allows grazing a
// corner or walking along a wall without tunnelling across a narrow doorway.
function clearance(x,y,u,v,limit){
 const cut=[0,limit]
 for(const e of edges){
  const d=u*e.dy-v*e.dx
  if(Math.abs(d)<1e-12*e.len)continue
  const ax=e.x-x,ay=e.y-y
  const t=(ax*e.dy-ay*e.dx)/d
  if(t<=eps||t>=limit-eps)continue
  const h=(ax*v-ay*u)/d
  if(h>=-1e-10&&h<=1+1e-10)cut.push(t)
 }
 cut.sort((a,b)=>a-b)
 for(let i=1;i<cut.length;i++){
  if(cut[i]-cut[i-1]<eps)continue
  const t=(cut[i-1]+cut[i])*.5
  if(!onFloor(x+t*u,y+t*v))return cut[i-1]
 }
 return limit
}

export class Floor extends Walker{
 constructor(x,y){
  super(x,y,[52,308,903,522],[])
  // The inherited shortest path search uses visible polygon corners.
  this.corners=corners
 }
 free(x,y){return onFloor(x,y)}
 visible(a,b){
  const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy/Z)
  return len<eps||clearance(a.x,a.y,dx/len,dy/len,len)===len
 }
 positions(x,y){
  const [l,t,r,b]=this.bounds
  x=Math.max(l,Math.min(r,x));y=Math.max(t,Math.min(b,y))
  if(onFloor(x,y))return [{x,y}]
  const dist=p=>Math.hypot(p.x-x,(p.y-y)/Z)
  return edges.map(e=>{
   const a=Math.max(0,Math.min(e.len,along(e,x,y)))
   return {x:e.x+e.u*a,y:e.y+e.v*a}
  }).sort((a,b)=>dist(a)-dist(b))
 }
 steer(s,ax,ay){
  let travelled=0
  for(let i=0;s>eps&&i<edges.length*2;i++){
   const h=clearance(this.x,this.y,ax,ay,s)
   if(h>eps){
    this.x+=ax*h;this.y+=ay*h;s-=h;travelled+=h
    if(s<=eps)break
   }
   // Follow the best inward or tangential direction only until its edge
   // ends. Re-test the original input at that instant, even within one tick.
   let wall=null,velocity=0,limit=0
   for(const e of edges){
    if(!touches(e,this.x,this.y))continue
    const dot=e.u*ax+e.v*ay/(Z*Z)
    if(Math.abs(dot)<=Math.abs(velocity)+eps)continue
    const a=along(e,this.x,this.y)
    const remain=dot>0?e.len-a:a
    if(remain<=eps)continue
    wall=e;velocity=dot;limit=remain
   }
   if(!wall)break
   const speed=Math.abs(velocity)
   if(speed*s>=limit){
    this.x=velocity>0?wall.x1:wall.x
    this.y=velocity>0?wall.y1:wall.y
    travelled+=limit;s-=limit/speed
   }else{
    const a=along(wall,this.x,this.y)+velocity*s
    this.x=wall.x+wall.u*a;this.y=wall.y+wall.v*a
    travelled+=speed*s;break
   }
  }
  return travelled
 }
}
