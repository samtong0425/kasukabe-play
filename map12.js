// A living version of the paper street plan in the middle of 246-C.
// Each lane is a graph edge. The skyline peeks through the paper at the stops.
import {neighbour} from './neighbours.js'
import {drawKid} from './shin.js'
import {Acting} from './steps.js'
import {clamp,ellipse,arrow} from './run12.js'
const {sin,cos,abs,PI,hypot,min,max}=Math
const brown='#503532',dark='#344454',paper='#fff4ca'

// One neighbourhood with two plausible exits. The correct one is visible
// on the outgoing run. Yellow laundry faces the shortcut, red box the road.
const color=['#e97553','#edb756','#559ba3','#8c9abb','#e18787']
const rows=['1010111','1111101','0111011','1101110','11011101','10100111','01111011']
const origin=24,box=7,shirt=30
const X=i=>162+(i%8)*91,Y=i=>145+Math.floor(i/8)*84
const graph=Array.from({length:32},()=>[])
function join(a,b){graph[a].push(b);graph[b].push(a)}
for(let i=0;i<32;i++){
 if(rows[Math.floor(i/8)][i%8]==='1')join(i,i+1)
 if(i<24&&rows[4+Math.floor(i/8)][i%8]==='1')join(i,i+8)
}
function from(n){
 const steps=Array(32).fill(Infinity),q=[n];steps[n]=0
 for(const a of q)for(const b of graph[a])if(steps[b]===Infinity){
  steps[b]=steps[a]+1;q.push(b)
 }
 return steps
}
const distances=graph.map((_,i)=>from(i))
export const lengths=[distances[box][origin],distances[shirt][origin]]
const stride=.78
function path(g,p,c,w=0,b=brown){
 g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
 if(c){g.closePath();g.fillStyle=c;g.fill()}
 if(w){g.lineWidth=w;g.strokeStyle=b;g.stroke()}
}
function rect(g,x,y,w,h,c,b=brown,d=1.4){
 g.fillStyle=c;g.fillRect(x,y,w,h);if(b){g.strokeStyle=b;g.lineWidth=d;g.strokeRect(x,y,w,h)}
}
function tree(g,x,y,size=1){
 g.save();g.translate(x,y);g.scale(size,size)
 ellipse(g,3,3,13,4,'#3e71574a')
 rect(g,-2,-15,4,15,'#bc8050')
 ellipse(g,0,-16,12,11,'#5ca778','#32644f')
 ellipse(g,-2,-21,9,8,'#91cd75')
 ellipse(g,-5,-23,3,2,'#d2e986')
 g.restore()
}
function house(g,x,y,i,h=1){
 g.save();g.translate(x,y);g.scale(h,h)
 rect(g,-18,-26,36,26,'#ffedbd')
 rect(g,3,-17,10,17,'#bd855c');rect(g,-13,-16,10,10,'#97cfdd')
 
 path(g,[-23,-24,-11,-39,11,-39,23,-24],color[i%5],1.45)
 path(g,[-18,-25,-9,-36,9,-36],null,1.4,'#ffe8a3')
 g.restore()
}

function landmark(g,x,y,t,alley){
 g.save();g.translate(x,y)
 if(alley){
  house(g,0,7,0,1.6)
  path(g,[-38,-44,34,-42],null,2.3,brown);g.translate(0,-43);g.rotate(.09*sin(t*3));g.translate(0,43)
  path(g,[-11,-43,10,-43,21,-32,14,-27,10,-32,10,-12,-10,-12,-10,-32,-15,-27,-22,-32],'#ffde42',2)
 }else{
  rect(g,-30,-32,60,40,'#bbd6d5');rect(g,-20,-42,40,34,'#d53d39')
  path(g,[-26,-40,0,-56,25,-40],'#ee6250',2)
  rect(g,-13,-36,26,5,dark);rect(g,-6,-26,12,6,paper,false)
 }
 g.restore()
}

function landscape(g,t){
 g.fillStyle='#c5e0da';g.fillRect(0,0,960,540)
 for(let i=0;i<54;i++){
  const x=13+i%9*107+(i%3)*9,y=68+Math.floor(i/9)*90
  if(i%4===2)tree(g,x,y,.7)
 }
 for(let i=0;i<27;i++){
  const x=117+(i%9)*91,y=192+Math.floor(i/9)*91
  if(i%6===0){tree(g,x+14,y,1.15);tree(g,x-13,y+6,.94)}
  else if(i%5===2){rect(g,x-24,y-34,51,42,'#90c681','#458955');tree(g,x,y+2,1.2)}
  else {house(g,x,y,i*3+2,.91);if(i%2)tree(g,x-22,y+7,.74)}
 }
 {
  for(let i=0;i<37;i++)rect(g,i*27,246,10,40,'#ad805f',brown,1)
  rect(g,0,250,960,4,'#959aa2');rect(g,0,278,960,4,'#959aa2')
 }
 for(const [c,w]of [[dark,32],['#f7ebc5',27]]){
  for(let i=0;i<32;i++)for(const j of graph[i])if(i<j)path(g,[X(i),Y(i),X(j),Y(j)],null,w,c)
 }
 {
  const x=(t*77)%1600-350
  for(let i=0;i<3;i++){
   rect(g,x+109*i,244,104,40,'#f4ca4e')
   rect(g,x+109*i,275,104,5,'#c94c3d',null)
   for(let j=0;j<5;j++)rect(g,x+109*i+6+19*j,253,15,13,'#a5cfe3')
  }
 }
 for(let i=0;i<32;i++)if(graph[i].length){
  ellipse(g,X(i),Y(i),6,6,'#ead4a7')
 }

 // Match the square mailbox mounted on the lane wall, not a pillar box.
 landmark(g,X(box),Y(box),t,false)
 landmark(g,X(shirt),Y(shirt),t,true)
}
function valid(i){return Number.isInteger(i)&&i>=0&&i<32}
export function mapWalk(r,saved){
 const alley=r.flags.road==='alley',a=new Acting(1)
 const goal=alley?shirt:box,wrong=alley?box:shirt,dist=distances[goal]
 const restore=saved?.s===2&&valid(saved.node)
 let node=restore?saved.node:origin
 let history=restore&&Array.isArray(saved.history)?saved.history.filter(valid).slice(-48):[node]
 if(history.at(-1)!==node)history=[node]
 let next=-1,u=0,t=0,line='',until=0,help=0,route=-1,stop=false,foot=0
 let previous=history.at(-2)??-1,asked=false,facing=2,sidestep=0
 if(restore&&graph[node].includes(saved.next)&&Number.isFinite(saved.u)){
  step(saved.next);u=clamp(saved.u,0,1)
 }
 function best(dest=goal){
  const d=distances[dest]
  return graph[node].reduce((a,b)=>d[a]<d[b]?a:b)
 }
 function cue(v){line=v;until=t+2.1}
 function direct(x,y){
  const v=abs(x)>abs(y)?Math.sign(x):8*Math.sign(y)
  if(graph[node].includes(node+v)){step(node+v);return true}
  return false
 }
 function step(b){
  next=b;u=0;stop=false
  facing=X(b)<X(node)?-2:X(b)>X(node)?2:Y(b)<Y(node)?4:0
 }
 function travelTo(id){
  route=id;stop=id===node&&next<0
  if(stop)route=-1
  else if(next<0)step(best(id))
 }
 function to(x,y){
  if(!Number.isFinite(x+y))return
  // Either tap can target the illustrated object above its ground point.
  for(const i of [box,shirt]){
   if(hypot(x-X(i),y-Y(i)+17)<47){travelTo(i);return}
  }
  const px=X(node)+((next<0?X(node):X(next))-X(node))*u
  const py=Y(node)+((next<0?Y(node):Y(next))-Y(node))*u
  if(hypot(x-px,y-py)<40){route=-1;stop=true;return}
  const near=graph.findIndex((_,i)=>hypot(x-X(i),y-Y(i))<44)
  if(near>=0){travelTo(near);return}
  if(next<0){route=-1;direct(x-X(node),y-Y(node))}
 }
 return {
  get task(){
   if(route>=0)return '跟着橙線走，點自己可停步'
   if(node===wrong)return alley?'街坊指向晾黃衫的露台':'街坊指向紅色信箱'
   return alley?'點晾黃衫的露台，或推桿認路':'點紅色信箱，或推桿認路'
  },
  get label(){return route===goal?'停步':'問路'},get sub(){return t<until?line:''},
  get progress(){return clamp(1-(dist[node]+(next<0?0:u*(dist[next]-dist[node])))/dist[origin],0,1)},
  get h(){return 64},
  get screenX(){return X(node)+((next<0?X(node):X(next))-X(node))*u},
  get screenY(){return Y(node)+((next<0?Y(node):Y(next))-Y(node))*u},
  get target(){return node===goal?null:best()},get moving(){return next>=0},get start(){return node},
  save(){return {s:2,node,next,u,history:history.slice(-48)}},
  answer(){
   if(route===goal){route=-1;stop=true;return}
   help=t+4
   if(!asked){r.cue('bell');asked=true}
   cue(alley?'睇到件黃衫喇！':'紅色信箱就喺嗰邊！')
   travelTo(goal)
  },
  tap:to,drag:to,
  tick(dt,x=0,y=0){
   if(node===goal)return true
   if(!(dt>0))return false
   t+=dt
   const held=hypot(x,y)>.18
   if(held){route=-1;stop=false}
   if(next<0){
    if(route===node){route=-1;stop=true}
    if(route>=0)step(best(route))
    else if(!held||!direct(x,y)){
     // Walk round a bend when it is the only forward way. Stop at real forks.
     const exits=graph[node].filter(i=>i!==previous)
     if(!stop&&previous>=0&&exits.length===1)step(exits[0])
     else if(held&&help<t-.3){help=t+1.23;cue('呢度行唔通，試吓另一邊。')}
    }
   }
   if(next<0)return false
   const was=foot
   u=min(1,u+dt/stride)
   foot+=dt/stride*3
   if(Math.floor(foot)!==Math.floor(was))r.sound('step')
   if(u<1)return false
   if(dist[node]<dist[next])help=t+2
   previous=node;node=next;next=-1;u=0;history.push(node)
   if(history.length>48)history.shift()
   if(node===wrong){
    help=t+5;sidestep=t+3;r.sound('paper')
    cue(alley?'「落返下面，睇吓邊間晾衫。」':'「向上行，信箱喺門口。」')
   }
   if(node===goal){r.cue('bell');return true}
   if(route===node){route=-1;stop=node===wrong}
   return false
  },
  render(g){
   landscape(g,t)
   const i=next<0?node:next
   const x=this.screenX,y=this.screenY
   const points=history.flatMap(k=>[X(k),Y(k)])
   path(g,[...points,x,y],null,4,'#af805d')
   if(route>=0&&route!==i){
    // Draw only the route the player actually requested.
    const pathPoints=[x,y,X(i),Y(i)],d=distances[route]
    let n=i
    while(n!==route){
     n=graph[n].find(j=>d[j]<d[n])
     pathPoints.push(X(n),Y(n))
    }
    g.save();g.setLineDash([8,8]);g.lineDashOffset=-t*33
    path(g,pathPoints,null,5,'#de732a');g.restore()
   }
   if(sidestep>t){
    neighbour(g,'aunt',X(wrong)-51,Y(wrong)+9,85,t,{face:1,react:true,talk:true})
   }
   if(next<0&&node!==goal){
    for(const b of graph[node]){
     const guided=b===best()&&help>t
     const ang=Math.atan2(Y(b)-y,X(b)-x)
     arrow(g,x+cos(ang)*62,y+sin(ang)*62,ang,guided?1.15+.09*sin(t*8):.64,guided?'#ffd129':'#ebfaff')
    }
   }
   ellipse(g,x,y,30,11,'#46363451')
   a.shown=facing;a.walk=i!==node;a.phase=foot%1
   const bounce=sin(foot*PI)
   a.bob=a.walk?10*abs(bounce):0
   a.feet[0].lift=a.walk?max(0,48*bounce):0;a.feet[1].lift=a.walk?max(0,-48*bounce):0
   drawKid(g,{x,y},a,64,t,{shoes:true,carry:'full',mood:help>t?'impish':'idle',slosh:sin(t*7)*.13})
   if(help>t)arrow(g,X(goal)+49,Y(goal)-23,PI,.88)
  }
 }
}
