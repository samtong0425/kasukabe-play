// A living version of the paper street plan in the middle of 246-C.
// Each lane is a graph edge. The skyline peeks through the paper at the stops.
import {drawKid} from './shin.js'
import {Acting} from './steps.js'
import {clamp,ellipse,arrow} from './run12.js'
const {sin,cos,abs,PI,hypot,min,max}=Math
const brown='#503532',dark='#344454',grass='#7ac0a0',paper='#fff4ca'
const levels=[
 ['屋邨','找噴水池旁的出口','行到咁遠，我都未攰喎！'],
 ['河堤','過橋，跟着鴨仔找麵包店','橋下面有隻鴨仔，仲行得快過我。'],
 ['商店街','繞過路軌，沿原路走','原來嗰邊就係頭先條街！']
]
const color=['#e97553','#edb756','#559ba3','#8c9abb','#e18787']
const rows=[
 // horiz each row 7 links, vertical each row 8 links
 ['1101011','0111110','1010111','1111001','10101101','11010011','01101010'],
 ['0111011','1101010','0111111','1010011','11101011','10010101','11101100'],
 ['1010111','1111101','0111011','1101110','11011101','10100111','01111011']
]
const start=[24,7,24],goal=[7,24,7]
const inv=i=>i===1?-1:1
const X=i=>162+(i%8)*91,Y=i=>123+Math.floor(i/8)*91
const graph=rows.map(row=>{
 const e=Array.from({length:32},()=>[])
 function join(a,b){e[a].push(b);e[b].push(a)}
 for(let i=0;i<32;i++){
  if(row[Math.floor(i/8)][i%8]==='1')join(i,i+1)
  if(i<24&&row[4+Math.floor(i/8)][i%8]==='1')join(i,i+8)
 }
 return e
})
function from(stage,n){
 const steps=Array(32).fill(Infinity),q=[n];steps[n]=0
 for(const a of q)for(const b of graph[stage][a])if(steps[b]===Infinity){
  steps[b]=steps[a]+1;q.push(b)
 }
 return steps
}
export const lengths=goal.map((id,j)=>from(j,id)[start[j]])
const all=lengths.reduce((a,b)=>a+b)
const stride=56/all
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
function bakery(g,x,y){
 house(g,x,y,1,1.45);for(let i=-3;i<=3;i++){
  rect(g,i*8-4,-38,8,12,i%2?'#ef704d':'#fff3cd','#86473b',.9)
  ellipse(g,i*8,-26,4,2,i%2?'#ee7752':'#fffadd')
 }
 ellipse(g,0,-54,20,9,'#dc9540',brown)
 for(let j=-1;j<=1;j++)path(g,[j*9-1,-59,j*9+2,-52],null,2.6,'#ffdf8a')
}
function landmark(g,s,x,y,t,alley){
 g.save();g.translate(x,y)
 if(!s){
  ellipse(g,0,0,36,13,'#79cbd3',brown,2)
  ellipse(g,0,-4,31,8,'#96e8e8','#e6fffd')
  for(let i=-1;i<=1;i++){
   g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(0,-7);g.quadraticCurveTo(i*14,-66+4*sin(t*7),i*23,-6);g.stroke()
  }
  ellipse(g,0,-13,15,4,'#b6d9d2',dark)
 }else if(s===1)bakery(g,0,6)
 else if(alley){
  house(g,0,7,0,1.6)
  path(g,[-38,-44,34,-42],null,2.3,brown)
  path(g,[-11,-43,10,-43,21,-32,14,-27,10,-32,10,-12,-10,-12,-10,-32,-15,-27,-22,-32],'#ffde42',2)
 }else{
  rect(g,-5,-20,10,30,'#b14238');rect(g,-20,-42,40,30,'#d53d39')
  path(g,[-26,-40,0,-56,25,-40],'#ee6250',2)
  rect(g,-13,-36,26,5,dark);rect(g,-6,-26,12,6,paper,false)
 }
 g.restore()
}
function landscape(g,s,t,alley){
 g.fillStyle=['#c2e2cc','#bfe3b6','#c5e0da'][s];g.fillRect(0,0,960,540)
 const links=graph[s]
 for(let i=0;i<54;i++){
  const x=13+i%9*107+(i%3)*9,y=68+Math.floor(i/9)*90
  if((i+s)%4===0)tree(g,x,y,.7)
 }
 if(s===1){
  path(g,[0,174,232,171,328,200,436,192,656,167,960,184,960,227,779,214,532,229,280,241,168,215,0,214],'#79cbdc',2,'#6aae9a')
  for(let i=0;i<24;i++){
   let x=(t*27+41*i)%974-15,y=200+7*sin(i*5)+9*cos(i*1.5)
   path(g,[x,y,x+6,y+1,x+17,y],null,1.8,'#b4f4f2')
  }
 }
 for(let i=0;i<27;i++){
  const x=117+(i%9)*91,y=192+Math.floor(i/9)*91
  if(i%6===0||s===1&&i<9){tree(g,x+14,y,1.15);tree(g,x-13,y+6,.94)}
  else if(i%5===s){rect(g,x-24,y-34,51,42,'#90c681','#458955');tree(g,x,y+2,1.2)}
  else {house(g,x,y,i*3+s,.91);if(i%2)tree(g,x-22,y+7,.74)}
 }
 if(s===2){
  for(let i=0;i<37;i++)rect(g,i*27,246,10,40,'#ad805f',brown,1)
  rect(g,0,250,960,4,'#959aa2');rect(g,0,278,960,4,'#959aa2')
 }
 for(const [c,w]of [[dark,32],['#f7ebc5',27]]){
  for(let i=0;i<32;i++)for(const j of links[i])if(i<j)path(g,[X(i),Y(i),X(j),Y(j)],null,w,c)
 }
 if(s===2){
  const x=(t*77)%1600-350
  for(let i=0;i<3;i++){
   rect(g,x+109*i,244,104,40,'#f4ca4e')
   rect(g,x+109*i,275,104,5,'#c94c3d',null)
   for(let j=0;j<5;j++)rect(g,x+109*i+6+19*j,253,15,13,'#a5cfe3')
  }
 }
 for(let i=0;i<32;i++)if(links[i].length){
  ellipse(g,X(i),Y(i),6,6,'#ead4a7')
 }
 if(s===1){
  for(let i=0;i<3;i++){
   const x=(t*36+407-i*29)%1080-50,y=199+4*sin(t*5-i)
   ellipse(g,x,y,10,6,'#fcd750',brown);ellipse(g,x+6,y-7,6,6,'#ffdf73',brown)
   ellipse(g,x+12,y-6,3,2,'#f59448');ellipse(g,x+7,y-9,1,1,brown)
  }
 }
 const dest=goal[s];landmark(g,s,X(dest),Y(dest),t,alley)
}
export function mapWalk(r,saved){
 const alley=r.flags.road==='alley',a=new Acting(1)
 let s=saved?.s||0,node=saved?.node??start[s],history=saved?.history||[node],next=-1,u=0,t=0,auto=false,line='',until=0,help=0
 let dist=from(s,goal[s]),best=()=>graph[s][node].reduce((a,b)=>dist[a]<dist[b]?a:b)
 function cue(v){line=v;until=t+2.1}
 function direct(x,y){
  if(next>=0||s>=3)return
  const v=abs(x)>abs(y)?Math.sign(x):8*Math.sign(y)
  if(graph[s][node].includes(node+v))step(node+v)
  else if(help<t-.3){help=t+1.23;r.sound('paper');cue('呢度係掘頭路喎！')}
 }
 function step(b){next=b;u=0;help=0;r.sound('step')}
 function to(x,y){
  if(next>=0||s>=3)return
  const near=graph[s][node].find(i=>hypot(x-X(i),y-Y(i))<35)
  if(near!==undefined)step(near)
  else if(hypot(x-X(node),y-Y(node))<44)help=t+2.5
  else direct(x-X(node),y-Y(node))
 }
 return {
  get task(){return ['沿街道走到右上的噴水池','過橋到左下角的麵包店',alley?'找右上角晾黃衫的露台':'找右上角的紅色信箱'][s]||'到街口了'},
  get label(){return '問路'},get sub(){return t<until?line:''},
  get progress(){return s>2?1:clamp((lengths.slice(0,s).reduce((a,b)=>a+b,0)+lengths[s]-dist[node]+(next<0?0:u*(dist[node]-dist[next])))/all,0,1)},
  get target(){return s>=3?null:best()},get moving(){return next>=0},get start(){return node},
  save(){return {s,node,history:history.slice(-48)}},
  answer(){if(next<0){help=t+3.8;r.cue('bell');cue('跟住黃色箭嘴行啦！')}},
  tap:to,drag:to,
  tick(dt,x,y){
   t+=dt
   if(s>=3)return true
   if(next<0&&hypot(x,y)>.18)direct(x,y)
   if(next<0)return false
   const old=u;u=min(1,u+dt/stride)
   if(Math.floor(old*5)!==Math.floor(u*5))r.sound('step')
   if(u<1)return false
   if(dist[node]<dist[next])help=t+2
   node=next;next=-1;history.push(node)
   if(node===goal[s]){
    r.cue('bell');cue(levels[s][2])
    s++;if(s>=3)return true
    dist=from(s,goal[s]);node=start[s];history=[node]
   }
   return false
  },
  render(g){
   if(s>=3)return
   landscape(g,s,t,alley)
   const i=next===-1?node:next
   const x=X(node)+(X(i)-X(node))*u,y=Y(node)+(Y(i)-Y(node))*u
   const points=history.flatMap(k=>[X(k),Y(k)])
   path(g,[...points,x,y],null,5,'#d46e45')
   if(next<0){
    for(const b of graph[s][node]){
     const guided=b===best()&&(help>t||t<3)
     const ang=Math.atan2(Y(b)-y,X(b)-x)
     arrow(g,x+cos(ang)*62,y+sin(ang)*62,ang,guided?1.15+.09*sin(t*8):.64,guided?'#ffd129':'#ebfaff')
    }
   }
   ellipse(g,x,y,30,11,'#46363451')
   a.shown=X(i)<X(node)?-2:X(i)>X(node)?2:Y(i)<Y(node)?4:Y(i)>Y(node)?0:inv(s)*2
   a.walk=i!==node;a.bob=a.walk?10*abs(sin(t*12)):0
   a.feet[0].lift=a.walk?max(0,48*sin(t*12)):0;a.feet[1].lift=a.walk?max(0,-48*sin(t*12)):0
   drawKid(g,{x,y},a,64,t,{shoes:true,carry:'full',mood:help>t?'impish':'idle',slosh:sin(t*7)*.13})
   if(t<2||help>t)arrow(g,X(goal[s])+(goal[s]===7?-49:52),Y(goal[s])-23,goal[s]===7?0:PI,.88)
  }
 }
}
