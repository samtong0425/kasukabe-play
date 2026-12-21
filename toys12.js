// 246-C. Toy-height view of the green carpet, after the comic is put down.
// The yellow car is a set of inked panels, projected in the direction of
// travel. Body movement and tyre rotation are separate from steering.
import {drawKidHead} from './shin.js'
import {shinPaint as s} from './cels.js'
import {baby} from './endingC.js'
import {drawComic} from './basin.js'
import {prop} from './propsC.js'
import {Walker} from './move.js'

const {sin,cos,PI,abs,hypot,atan2,min,max}=Math
const clamp=(x,a=0,b=1)=>max(a,min(b,x))
const gap=(a,b)=>hypot(a.x-b.x,(a.y-b.y)/.55)
const ink=s.ink, paths=new Map()
function cel(g,d,fill,w=1.65,pen=ink){
 let p=paths.get(d)
 if(!p){p=new Path2D(d);paths.set(d,p)}
 if(fill){g.fillStyle=fill;g.fill(p)}
 if(w){g.strokeStyle=pen;g.lineWidth=w;g.stroke(p)}
}
function oval(g,x,y,a,b,c,w=0,angle=0,pen=ink){
 g.beginPath();g.ellipse(x,y,a,b,angle,0,PI*2)
 if(c){g.fillStyle=c;g.fill()}
 if(w){g.strokeStyle=pen;g.lineWidth=w;g.stroke()}
}
function position(g,x,y,k=1,a=0){
 g.save();g.translate(x,y);g.rotate(a);g.scale(k,k)
}
function shade(g,x,y,a,b){
 oval(g,x,y,a,b,'#214d433e')
}
// Prone, looking from the book to the car. A lifted heel gets to the
// top of its arc before the other one comes down.
function child(g,x,y,t,look,beat,mood,talking){
 position(g,x,y,.85)
 shade(g,-10,1,128,18)
 for(const side of [-1,1]){
  const swing=.31+.48*cos(t*5+side*1.65)
  position(g,-116+side*22,-57+side*7,1,-.7+swing*.48)
  cel(g,'M-10 4L-8 -33L4 -36L10 -2Z',s.skin)
  cel(g,'M-9 -28L-12 -54Q-26 -64 -14 -65L4 -60L6 -28Z',s.sock)
  g.restore()
 }
 cel(g,'M-144 -27L-157 -55L-125 -60L-124 -48L-112 -72L-77 -78L-65 -45L-36 -15Z',s.shorts,2)
 cel(g,'M-88 -57Q-52 -65 -23 -54L54 -52L73 -8L-20 0Q-80 8 -114 -25L-105 -58Z',s.red,2)
 cel(g,'M-98 -25L-112 -16L-78 1L-50 -6L-64 -38Z',s.red,1.9)
 cel(g,'M79 -30L114 -15L100 7L64 3Z',s.red,1.9)
 cel(g,'M-88 -14L-49 -4L18 -12L40 -3Q29 5 18 5L-54 11Q-94 7 -88 -14Z',s.skin,1.85)
 cel(g,'M101 -9Q109 1 89 7L43 16L19 11L33 -1L74 -7L86 -16Z',s.skin,1.85)
 cel(g,'M31 11Q19 18 7 9Q-1 9 2 3L14 -3L31 -4Q43 0 40 8Z',s.skin,1.55)
 cel(g,'M9 7L12 5M17 10L19 6M27 10L28 6',null,1.1,s.detail)
 const face=look<-.28?-1:1
 g.save();g.translate(12+look*8,-5-beat*6+1.4*sin(t*3));g.rotate(.046*look)
 g.scale(face*.54,.54);g.translate(-169,-231)
 drawKidHead(g,abs(look)<.28?1:2,mood,(t+.4)%3.27<.118,talking?.54+.38*sin(t*21):0,face*look)
 g.restore();g.restore()
}
const wash=['#ffe56c','#4596d9','#f05b47','#53b492','#5e8cd3','#f2b146']
const tone=['#c99238','#326096','#b43844','#36735e','#31528b','#c27c36']
const top=['#ffefb1','#81caf0','#ff9a6f','#83d6bb','#8ec1e6','#ffda76']
function block(g,x,y,i,a=0,k=1){
 position(g,x,y,k,a)
 const c=i%6
 cel(g,'M-22 -29L-10 -39L23 -37L14 -26Z',top[c])
 cel(g,'M14 -26L23 -37L23 -9L14 1Z',tone[c])
 cel(g,'M-22 -29L14 -26V1L-22 -1Z',wash[c])
 cel(g,'M-19 -26L11 -23',null,1.45,top[c])
 g.restore()
}
const arch=[
 [467,305,0],[501,305,1],[467,380,2],[501,380,3],[467,278,4],[501,278,5]
]
function portal(g,x,y,layer,finished){
 position(g,x,y)
 if(layer==='floor'){
  cel(g,'M-48 -39L44 -39L53 46L-50 46Z','#25544035',0)
  cel(g,'M-49 -21H41M-47 22H39',null,2,'#c3d78e')
  for(let j=-2;j<=2;j++)oval(g,16*j,0,4,1.4,'#ecf2bd')
 }else if(layer==='back'){
  block(g,-15,-34,0);block(g,18,-34,1)
  block(g,-15,-61,4);block(g,18,-61,5)
 }else{
  block(g,-15,43,2);block(g,18,43,3)
  block(g,-15,16,1);block(g,18,16,0)
  cel(g,'M-45 -78L43 -77L49 -7L-41 -8Z','#70c1ad',1.8)
  cel(g,'M-45 -78L-41 -8L-41 0L-45 -69Z','#3e7766')
  cel(g,'M-41 -8L49 -7L48 0L-41 0Z','#27786b')
  cel(g,'M-43 -78L4 -106L46 -77L48 -7L4 -37L-40 -8Z','#c73945',2)
  cel(g,'M-43 -78L4 -106L4 -37L-40 -8Z','#ff7452',1.6)
  cel(g,'M-40 -8L4 -37L48 -7Z','#ed5342',1.8)
  cel(g,'M-31 -10L4 -32L38 -9',null,1.8,'#ffab78')
  if(finished){
   oval(g,3,-15,8,7,'#fff5c8',1.15)
   cel(g,'M0 -16L3 -13L7 -18',null,1.8,'#34765e')
  }
 }
 g.restore()
}
function drawFlag(g,x,y,k,t){
 position(g,x,y,k)
 shade(g,0,1,12,4)
 cel(g,'M-9 1L-6 -8L6 -8L9 1Z','#da6042')
 cel(g,'M0 -6V-58',null,4)
 cel(g,'M0 -6V-58',null,1.7,'#fff6c7')
 oval(g,0,-59,3,3,'#ffbb55',1.3)
 g.save();g.translate(0,-54);g.transform(1,.068*sin(9*t+x),0,1,0,0)
 cel(g,'M1 0H33V20H1Z','#fff3d7',1.5)
 g.fillStyle='#332e45'
 for(let i=0;i<4;i++)g.fillRect(i*8+1,(i%2)*10,8,10)
 g.restore();g.restore()
}
function prize(g,k,x,y,t,z=1){
 position(g,x,y,z,.035*sin(t*4))
 if(k==='duck'){
  cel(g,'M-9 -26C-20 -40 -3 -52 10 -41Q20 -36 12 -24C25 -11 15 2 0 0C-18 -1 -26 -10 -27 -24Q-16 -19 -9 -26Z','#ffe262',2)
  cel(g,'M9 -35Q28 -36 26 -29Q20 -24 10 -28Z','#fb8c3b')
  cel(g,'M-17 -18Q0 -23 3 -13Q-4 -5 -14 -10Z','#f2b449',1.4)
  oval(g,3,-35,2.7,3,'#302426')
 }else{
  for(const f of [-1,1]){
   oval(g,14*f,-44,8.6,8.6,'#bb7447',1.65)
   oval(g,14*f,-44,4.5,4.5,'#fbd49e')
  }
  oval(g,0,-16,14,15,'#d99864',1.75)
  for(const f of [-1,1]){
   oval(g,12*f,-8,9,8,'#c88753',1.65)
   oval(g,16*f,-19,6,7,'#d99864',1.65)
  }
  cel(g,'M-12 -28L13 -26L12 -20L2 -21L-7 -14L-9 -23Z','#e44749')
  oval(g,0,-34,19,15,'#d99864',1.7)
  oval(g,0,-30,7.5,5.5,'#fee4bf')
  oval(g,0,-32,3,2,ink);oval(g,-8,-37,2.1,2.5,ink);oval(g,8,-37,2.1,2.5,ink)
 }
 g.restore()
}
// Compact 1990s toy saloon. The windscreen and headlamps swap with
// the back window and tail lamps when the toy is facing away.
function motor(g,x,y,k,a,travel,blue=false,load=''){
 const u=cos(a),v=sin(a),near=u<0?-1:1,end=v<0?-1:1
 position(g,x,y,k)
 oval(g,-1,0,27+15*abs(u),17+2*abs(u),'#1a472c58',0,atan2(v*.51,u))
 const paint=blue?'#539ad7':'#f3c043',lit=blue?'#8bc9e7':'#ffdf66',dark=blue?'#366294':'#d59123'
 const q=(xx,yy,z)=>[u*xx-v*yy,(v*xx+u*yy)*.51-z*.91]
 function poly(c,pts,w=1.85){
  g.beginPath();let first=true
  for(const pt of pts){
   const [x,y]=q(...pt)
   if(first){g.moveTo(x,y);first=false}else g.lineTo(x,y)
  }
  g.closePath();if(c){g.fillStyle=c;g.fill()}
  if(w){g.lineJoin='round';g.lineWidth=w;g.strokeStyle=ink;g.stroke()}
 }
 function tyre(ax,side){
  const [wx,wy]=q(ax,20*side,8)
  const r=6.7*abs(u)+2.2
  oval(g,wx,wy,r,9,'#323142',1.5)
  oval(g,wx,wy,r*.55,5.2,'#b1bdc7',1.15)
  oval(g,wx+cos(travel/7)*r*.31,wy+sin(travel/7)*3,1.2,1.3,'#4f5261')
 }
 for(const b of [-25,25])tyre(b,-near)
 const lo=21*near,hi=16*near
 poly(paint,[[-39,-20,17],[35,-21,17],[43,-16,17],[43,16,17],[35,21,17],[-39,20,17],[-43,15,17],[-43,-15,17]])
 poly(paint,[[-41,lo,17],[32,lo,18],[42,18*near,16],[42,18*near,6],[-40,lo,6]])
 poly(dark,[[-40,lo,10],[42,18*near,10],[42,18*near,6],[-40,lo,6]],0)
 poly(lit,[[-37,lo,17],[-24,hi,34],[9,hi,34],[28,lo,17]])
 poly('#90cbdb',[[-32,lo,18],[-22,hi,32],[-11,hi,32],[-11,lo,18]],1.2)
 poly('#a1d8e9',[[-8,lo,18],[-8,hi,32],[8,hi,32],[22,lo,18]],1.2)
 poly('#e3f7ec',[[0,lo,19],[6,hi,31],[8,hi,30],[6,lo,19]],0)
 const e=end,topX=e>0?9:-24,baseX=e>0?28:-37
 poly('#9bceda',[[topX,-16,34],[topX,16,34],[baseX,21,17],[baseX,-21,17]],1.6)
 poly('#ddf4ed',[[topX,-9,33],[topX,-3,33],[baseX,-7,18],[baseX,-14,18]],0)
 poly(lit,[[-24,16,34],[9,16,34],[9,-16,34],[-24,-16,34]])
 poly(paint,[[43*e,-17,17],[43*e,17,17],[43*e,17,5],[43*e,-17,5]])
 const bumper=e>0?'#d6e4df':'#b3c8c8'
 poly(bumper,[[45*e,-19,10],[45*e,19,10],[45*e,19,5],[45*e,-19,5]],1.4)
 for(const f of [-1,1]){
  const [bx,by]=q(e*43,f*12,14)
  oval(g,bx,by,1+3.1*abs(v),3.1,e>0?'#fffbdc':'#df4143',1.1)
 }
 for(const b of [-25,25])tyre(b,near)
 if(load)prize(g,load,-8*u,-34+1.2*sin(travel/11),travel/45,.78)
 g.restore()
}

const start={x:225,y:320}
const route=[
 [406,215],[752,232],[823,338],[646,463],[315,458],[158,348],
 [352,341],[618,341],[828,286],[609,216],[297,219],[123,335],
 [303,456],[648,463],[820,341],[336,341],
 [214,447],[749,220],[576,467],[226,232],[152,335],[755,220],
 [818,337],[667,460],[284,453],[150,323],[475,339]
].map(([x,y])=>({x,y}))
const built=6,lap=16,total=route.length
const sayings={
 0:'最後一圈，真係最後一圈。',2:'呢架係我嘅超級戰車！',5:'爭一嚿就砌好喇！',
 6:'開車喇！',8:'咦？邊個畀你爬頭㗎？',11:'媽媽，等我一陣呀！',
 14:'衝線呀！',16:'小葵，唔好喊！有客上車呀！',17:'啤啤熊，請你坐穩。',18:'咦，仲有乘客？',
 19:'鴨仔喺邊度呢？',21:'小葵站，到喇！',22:'要收埋啲玩具，唔係又畀媽媽話。',
 25:'泊車，熄匙。',26:'好喇，今次真係唔玩喇。'
}
const bounds=[92,211,862,481]
// Pillar footprints only. The centre line is open until the car is parked.
const pillars=[[429,261,543,313],[429,367,543,405]]
function vehicle(n,pt){return new Walker(pt.x,pt.y,bounds,n>=built?pillars:[])}
const angleTo=(a,b)=>atan2((b.y-a.y)/.55,b.x-a.x)
const approach=(a,b,k)=>a+clamp(atan2(sin(b-a),cos(b-a)),-k,k)
function signal(g,x,y,t){
 position(g,x,y+3*sin(5*t))
 const d='M-14 -16Q-15 -20 -8 -17L0 -12L9 -17Q14 -20 14 -15L3 -1Q0 2 -3 -1Z'
 cel(g,d,'#fff5d9',7,'#fff5d9');cel(g,d,'#ffa832',2.1)
 g.restore()
}
function chalk(g,x,y,park=false){
 g.save();g.translate(x,y);g.setLineDash([9,6]);g.lineWidth=2.8
 g.strokeStyle='#fffce3'
 if(park)g.strokeRect(-57,-23,114,46)
 else {g.beginPath();g.ellipse(0,0,47,20,0,0,PI*2);g.fillStyle='#fff08759';g.fill();g.stroke()}
 g.restore()
}
function guide(g,p,dest,t){
 // The dotted road follows the same corners tap navigation uses.
 if(!dest)return
 g.save();g.lineWidth=3.2;g.lineDashOffset=-t*20;g.setLineDash([4,10])
 g.strokeStyle='#fff5c5';g.beginPath();g.moveTo(p.x,p.y)
 for(const q of dest)g.lineTo(q.x,q.y)
 g.stroke();g.restore()
}
const checkpoint=(i)=>route[i-1]||start
export function toys(r,saved){
 let i=Number.isInteger(saved?.i)&&saved.i>=0&&saved.i<total?saved.i:0
 const complete=()=>i>=total
 let p=vehicle(i,checkpoint(i))
 let t=0,angle=angleTo(p,route[i]),age=0,dist=0,note=0,speech='',hit=null
 let bump=-9,take=-9,bell=-9,look=0,still=0
 let ghost=null,otherAngle=0,opponent=0
 let courier=i===17?'bear':i===21?'duck':''
 let savedRun=!!saved?.won
 let score=Number.isInteger(saved?.score)?clamp(saved.score,0,12):0
 const speak=(str,life=1.9)=>{speech=str;note=t+life}
 const task=()=>{
  if(i<built)return '開黃車拾積木，砌車房　'+(i+1)+'／6'
  if(i===6)return '車房砌好了，駛到起步旗'
  if(i===7)return '穿過車房，跟藍車比賽'
  if(i<15)return '繞過皮球，駛到格仔旗　'+(i-6)+'／9'
  if(i===15)return '駛過車房，衝過終點'
  if(i===16)return '接啤啤熊上車，送給小葵'
  if(i===17||i===21)return '把乘客送到小葵面前'
  if(i===18)return '找鴨仔，跟着小腳印走'
  if(i===19)return '避開皮球，再找一排腳印'
  if(i===20)return '找到鴨仔了，接牠上車'
  if(i===26)return '駛入積木車房，泊好黃車'
  return '沿路拾回積木，再泊車　'+(i-21)+'／4'
 }
 function setLeg(){
  if(complete())return
  age=0
  if(sayings[i])speak(sayings[i])
  if(i>=built&&i<lap){
   if(!ghost)ghost=vehicle(i,{x:p.x,y:min(481,p.y+34)})
   const dest=route[i]
   otherAngle=angleTo(ghost,dest)
   ghost.target(dest.x,dest.y)
   opponent=0
  }else ghost=null
 }
 setLeg()
 function point(){
  if(complete())return
  const q=route[i]
  p.target(q.x,q.y)
 }
 function step(){
  const q=route[i]
  hit={at:t,x:q.x,y:q.y,i};take=t
  if(i<built){
   r.sound('wooden')
  }else if(i<lap){
   if(!opponent&&i>=7)score++
   if(i===15){
    savedRun=score>=5
    r.audio?.phrase?.(savedRun?'winLap':'loseLap')
   }else if(i===6)r.cue('rolling')
   else r.sound(i%2===0?'click':'double')
  }else if(i===16||i===20){
   courier=i===16?'bear':'duck'
   if(i===20)r.cue('glint')
   else r.sound('bop')
  }else if(i===17||i===21){
   courier='';r.sound('chuckle')
  }else if(i===26)r.sound('double')
  else r.sound(i<21?'trot':'wooden')
  i++
  if(p.goal)p.stop()
  if(i===built)p=vehicle(i,p)
  setLeg()
  if(i===lap)speak(savedRun?'第一名！獎品係……幫小葵搵玩具？':'你贏啦，我要去接乘客喇！',2.3)
 }
 function ball(){
  const f=(t*.245+.06)%1
  return {x:161+638*(.5-.5*cos(PI*2*f)),y:327+82*sin(PI*2*f),z:45*abs(sin(f*PI*4))}
 }
 function drive(d,x,y){
  t+=d;age+=d
  const cautious=t-bump<.42
  const speed=cautious?112:courier?173:i>=built&&i<lap?252:213
  const cap=speed>=120?.25+(speed-120)/660:.12+speed*.13/120
  const factor=min(1,cap/max(.0001,hypot(x,y)))
  const moved=p.tick(d,x*factor,y*factor,speed)
  dist+=moved
  if(moved>.0001){
   const desired=atan2(p.vy/.55,p.vx)
   angle=approach(angle,desired,d*10)
   if(still>.65&&t-bell>1.35){r.sound('swish');bell=t}
   still=0
  }else still+=d
  look+=(clamp((p.x-347)/275,-1,1)-look)*(1-Math.exp(-d*7))
  if(ghost){
   const len=ghost.tick(d,0,0,i===6?168:216)
   if(len>.0001)otherAngle=approach(otherAngle,atan2(ghost.vy/.55,ghost.vx),d*9)
   if(gap(ghost,route[i])<34&&!opponent)opponent=t
  }
  if(i>=8&&i<22){
   const orb=ball()
   if(t-bump>1.5&&orb.z<23&&gap(p,orb)<62){
    bump=t;r.sound('bounce')
    if(t>note)speak(courier?'乘客，冇事吖嘛？':'哎呀，撞親個波！',1.16)
   }
  }
  if(gap(p,route[i])<(i===26?18:42))step()
 }
 const game={
  get label(){return i<built?'拾積木':i<lap?'過旗':i===26?'泊車':i>=22?'收拾':courier?'送去':i===18||i===19?'搵鴨仔':'接上車'},
  get task(){return task()},
  get sub(){return t<note?speech:''},
  get progress(){return min(1,i/total)},
  get goal(){return route[i]},
  get car(){return p},
  get index(){return i},
  save(){return {i:min(i,total-1),won:savedRun,score}},
  answer:point,
  tap(x,y){
   if(complete()||!Number.isFinite(x)||!Number.isFinite(y))return
   if(hypot(x-route[i].x,y-route[i].y)<86||courier&&x>610&&y<212){point();return}
   p.target(x,y)
  },
  tick(dt,x=0,y=0){
   if(complete())return true
   if(!(dt>0)||!Number.isFinite(dt))return false
   const n=Math.ceil(dt*60)
   for(let j=0;j<n&&!complete();j++)drive(dt/n,x,y)
   return complete()
  },
  render(g){render(g)}
 }
 function render(g){
  g.save();g.lineJoin='round';g.lineCap='round'
  const bg=r.assets.bg,w=bg.naturalWidth||bg.width,h=bg.naturalHeight||bg.height
  // The lens is down on the green carpet. Keep the same sliding door,
  // cabinet and plinth as the parent room. No independent backplate.
  g.drawImage(bg,w*224/960,h*252/540,w*594/960,h*288/540,0,0,960,540)
  const ax=482,ay=339,last=t-take,dent=t-bump
  const roles=[],put=(y,draw)=>roles.push([y,draw])
  const happy=last<.47
  const close=i>=16&&i<=21
  const mood=dent<.61?'wow':happy?'smile':p.moving?'impish':still>2?'sheepish':'idle'
  child(g,282,188,t,look,clamp(1-last/.62),mood,t<note&&i!==17)
  g.save();g.translate(111,186);g.rotate(-.16);drawComic(g,0,0,115);g.restore()
  const reach=clamp((278-gap(p,{x:750,y:183}))/172)
  shade(g,750,181,63,13)
  baby(g,747,183,129,t,{face:p.x<736?-1:1,reach:close?reach:.11,joy:(i===18||i===22)&&age<1.8,tilt:.046*sin(t*3)})
  if(i>17)prize(g,'bear',682,181,t,.86)
  if(i>21)prize(g,'duck',805,181,t,.86)
  if(i<=16)prize(g,'bear',214,447,t,1.1)
  if(i>=18&&i<=20)prize(g,'duck',152,335,t,1.1)
  const boxProgress=max(0,min(4,i-22)-(hit&&hit.i>=22&&hit.i<=25&&last<.62?1:0))
  // A little blue toy case. The loose pieces land inside in pairs.
  position(g,898,224,.85)
  shade(g,2,1,60,10)
  cel(g,'M-56 -42L-44 -68H52L59 -39L-54 -25Z','#326b9b')
  cel(g,'M-50 -41L-39 -62H45L52 -40Z','#273f62')
  for(let j=0;j<boxProgress;j++)block(g,-32+j*20,-34-(j%2)*9,j+2,.18,.67)
  cel(g,'M-56 -44L59 -44L50 0L-51 -1Z','#53a7d8',2)
  cel(g,'M-60 -46H62V-36H-60Z','#7bc5e8')
  cel(g,'M-14 -31L14 -30L12 -21L-11 -21Z','#23668b')
  g.restore()
  if(i<6){
   for(let j=i;j<6;j++){
    const {x,y}=route[j]
    put(y,()=>{shade(g,x,y,26,6);block(g,x,y,j,.18*sin(j*16))})
   }
   for(let j=0;j<i;++j){
    if(hit&&hit.i===j&&last<.52)continue
    block(g,...arch[j])
   }
   if(hit&&last<.52){
    const u=clamp(last/.52),[x,y,c]=arch[hit.i]
    put(490,()=>block(g,hit.x+(x-hit.x)*u,hit.y+(y-hit.y)*u-97*sin(u*PI),c,-PI*2*u))
   }
  }else{
   portal(g,ax,ay,'floor')
   put(302,()=>portal(g,ax,ay,'back'))
   put(377,()=>{
    g.save()
    const passing=clamp((99-abs(p.x-ax))/39)*clamp((88-abs(p.y-ay))/25)
    g.globalAlpha=1-.62*passing
    portal(g,ax,ay,'front',complete())
    g.restore()
   })
  }
  if(i>=built&&i<lap){
   const k=max(6,i)
   for(let j=k;j<min(i+3,lap);j++){
    const pt=route[j]
    const poleX=j===10?pt.x+90:pt.x+(pt.x>490?33:-32)
    put(pt.y,()=>{
     g.save();g.globalAlpha=j===k?1:.6
     drawFlag(g,poleX,pt.y+1,j===k?.95:.72,t);g.restore()
    })
   }
  }
  if(i>=8&&i<22){
   const orb=ball()
   put(orb.y,()=>{
    shade(g,orb.x,orb.y,20-orb.z*.1,6)
    prop(g,'ball',orb.x,orb.y-orb.z,42,t*3.5)
   })
  }
  if(i>=18&&i<21){
   for(const j of [18,19]){
    if(i>j)continue
    position(g,route[j].x,route[j].y,.8,j===18?-.9:-1.5)
    for(let f=0;f<3;f++){
     g.translate(f%2?25:-24,-19)
     cel(g,'M-9 -7L-3 -4L0 -11L4 -4L11 -7L4 5L-3 5Z','#ffdf72',1.5)
    }
    g.restore()
   }
  }
  if(i>=22){
   for(let j=i;j<=25;j++){
    const {x,y}=route[j]
    put(y,()=>{shade(g,x,y,25,6);block(g,x,y,(j-20)%6,.24*sin(j))})
   }
   if(hit&&hit.i>=22&&hit.i<26&&last<.62){
    const u=clamp(last/.62)
    put(520,()=>block(g,hit.x+(896-hit.x)*u,hit.y+(188-hit.y)*u-122*sin(u*PI),(hit.i-20)%6,PI*2*u,.95-.21*u))
   }
  }
  if(!complete()){
   const dest=route[i]
   chalk(g,dest.x,dest.y,i===26)
   guide(g,p,p.path.length?p.path:[dest],t)
   put(531,()=>{
    if(dest.y<235&&i>=built){
     position(g,dest.x,dest.y+28,1,PI)
     signal(g,0,0,t)
     g.restore()
    }else signal(g,dest.x,dest.y-(i===26?120:i===16||i===20?68:51),t)
   })
  }
  if(ghost){
   put(ghost.y,()=>{
    const close=gap(ghost,p)<78
    g.save();g.globalAlpha=close?.56:.96
    motor(g,ghost.x,ghost.y,.73,otherAngle,ghost.dist,true)
    g.restore()
   })
  }
  put(p.y,()=>{
   if(p.moving){
    for(let j=0;j<3;j++){
     const f=(dist/104+j*.335)%1
     g.save();g.globalAlpha=.7*(1-f)
     oval(g,p.x-(42+31*f)*cos(angle),p.y-3-(24+17*f)*sin(angle)-9*f,2+7*f,2+5*f,'#fff6d9',.8,0,'#bdcb93')
     g.restore()
    }
   }
   const bounce=dent<.32?12*sin(PI*dent/.32):abs(sin(dist/13))*.9
   motor(g,p.x,p.y-bounce,.87+.0005*(p.y-270),angle,dist,false,courier)
  })
  roles.sort((a,b)=>a[0]-b[0])
  for(const [depth,draw] of roles)draw()
  if(hit&&last<.34){
   position(g,hit.x,hit.y-46,.8+last)
   g.globalAlpha=1-last/.34
   const d='M-13 -3L-26 -19M-3 -9L-6 -28M11 -5L23 -23'
   cel(g,d,null,6,'#fff8dc');cel(g,d,null,2.6,'#923d26');g.restore()
  }
  g.restore()
 }
 return game
}
