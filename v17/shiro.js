// 235-A · the camera stays at the dog's height. All coordinates refer to floor contacts.
import {baby} from '../endingC.js'
import {neighbour} from '../neighbours.js'

const {sin,cos,PI,min,max,abs,hypot}=Math
const ink='#513935', cream='#fff9e6', wood='#ad704c', fur='#fcf9ed'
const unit=x=>min(1,max(0,x)),ease=x=>unit(x)**2*(3-2*unit(x)),lerp=(a,b,p)=>a+(b-a)*p
function path(g,d,fill,w=1.6,c=ink){
 const p=new Path2D(d)
 if(fill){g.fillStyle=fill;g.fill(p)}
 if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke(p)}
}
function oval(g,x,y,rx,ry,c,w=0,r=0){
 g.beginPath();g.ellipse(x,y,rx,ry,r,0,2*PI)
 if(c){g.fillStyle=c;g.fill()}
 if(w){g.lineWidth=w;g.strokeStyle=ink;g.stroke()}
}
function rect(g,x,y,w,h,c,b=0){
 g.fillStyle=c;g.fillRect(x,y,w,h)
 if(b){g.strokeStyle=ink;g.lineWidth=b;g.strokeRect(x,y,w,h)}
}
function pose(g,x,y,z=1,r=0){g.save();g.translate(x,y);g.rotate(r);g.scale(z,z)}
function shadow(g,x,y,r){oval(g,x,y,r,.205*r,'#4236353a')}
function hedge(g,x,y,z=1,flowers=false){
 pose(g,x,y,z)
 path(g,'M-90 0 Q-111-40-77-52 Q-83-85-41-78 Q-18-126 18-96 Q53-103 58-73 Q98-70 81-35 Q108-10 87 1Z','#446745',1,'#486247')
 path(g,'M-89-22 Q-99-55-66-54 Q-79-81-38-71 Q-21-110 10-89 Q33-100 50-64 Q87-69 78-41 Q47-23 32-33 Q5-2-19-21 Q-54-5-64-29Z','#769250',0)
 for(let i=0;i<32;i++){
  const a=i*2.4, r=11* Math.sqrt(i),u=cos(a)*r*1.16,v=-52+sin(a)*r*.57
  oval(g,u,v,8-i%3,3+i%2,i%2?'#a0af62':'#587e4c',0,a)
  if(flowers&&i%4===1){
   for(let k=0;k<5;k++)oval(g,u+6*cos(1.257*k),v+6*sin(1.257*k),5,5,i%8===1?'#ef9785':'#ffe5cf')
   oval(g,u,v,3,3,'#ffdd67')
  }
 }
 g.restore()
}
function house(g){
 shadow(g,138,344,178)
 path(g,'M-10 166L113 99L252 165L254 338L-8 343Z','#e2dfca',2)
 path(g,'M-20 165L115 74L277 166L267 181L114 99L-15 186Z','#435377',2)
 path(g,'M-15 164L115 78L270 166',null,4,'#7686a3')
 path(g,'M27 341L29 246C35 164 196 155 203 248L206 340Z','#3b333b')
 path(g,'M40 341Q78 317 151 318L203 321L206 340Z','#9b7960')
 pose(g,114,148,1,-.018)
 rect(g,-47,-17,94,35,'#fff5d8',1)
 path(g,'M-32-10L-24-6M-34-1L-26 2M-28 12Q-14 8-8-8 M5 10L5-9L26-9L26 11M6 8H26',null,3)
 g.restore()
}
function yard(g){
 rect(g,0,0,960,540,'#bac37d')
 rect(g,0,0,960,160,'#a0c6db')
 hedge(g,275,145,1.5)
 rect(g,0,128,960,162,'#e2cb90',1)
 rect(g,0,125,960,13,'#b48a68',1)
 path(g,'M0 280L471 270L495 290H0Z','#c0af75',0)
 for(let i=0;i<125;i++){
  const x=(i*241+17*i*i)%960,y=289+(i*527)%249
  pose(g,x,y,.58+(y-289)/260)
  path(g,'M-5 0L-9-4M-1-1V-6M3 0L6-3',null,1.5,i%2?'#79925c':'#dbd191')
  g.restore()
 }
 hedge(g,325,305,.83)
 house(g)
 // The porch is a single continuous edge, not a vertical wall in the walking lane.
 rect(g,390,0,570,298,'#c2ad75',1)
 rect(g,417,0,551,213,'#f6dfac')
 rect(g,412,172,548,63,'#9ca869')
 rect(g,426,0,544,171,'#e5cfb1',1)
 rect(g,410,0,23,244,'#926142',1)
 rect(g,851,0,19,245,wood,1)
 rect(g,871,0,95,244,'#abbfc1',1)
 path(g,'M871 112L960 34V69L871 156ZM871 168L960 87V97L871 183Z','#e3eee66e',0)
 rect(g,435,164,417,9,wood,1)
 rect(g,621,0,7,164,'#b68159',1)
 oval(g,642,83,6,9,'#624640')
 rect(g,420,212,540,10,'#7a6854',1)
 path(g,'M381 247L959 240L970 317L383 321Z','#623e37')
 rect(g,405,269,28,69,'#835439',1.5)
 rect(g,815,265,30,69,'#835439',1.5)
 path(g,'M382 220L971 220V266L371 269Z','#e5b776')
 for(let i=0;i<10;i++){
  const x=384+i*62
  path(g,'M'+x+' 222l'+(i*4-15)+' 46',null,1,'#926d4c')
  oval(g,x+24,260,2,1.5,'#80694f')
  oval(g,x+26,240,16,1,'#d59d61',0,.08)
 }
 path(g,'M371 269L971 266V284L370 288Z','#bb8054')
 hedge(g,934,358,.89,true)
 shadow(g,217,393,60)
 path(g,'M169 372Q162 398 217 398Q272 398 265 372Z','#578fc7')
 oval(g,217,372,48,15,'#accce2',1.4)
 oval(g,217,374,39,10,'#6187a2',1.1)
 path(g,'M196 375q14 4 27 1',null,2,'#dee8e7')
}
function room(g,chair){
 rect(g,0,0,960,540,chair?'#cb8b76':'#a2b67b')
 rect(g,0,0,960,264,'#f0d5b8')
 rect(g,0,245,960,27,'#995b43',1)
 rect(g,0,246,960,5,'#c67e51')
 rect(g,0,0,266,260,'#a1c5d3',2)
 rect(g,0,140,266,127,'#e5cc92',1)
 hedge(g,175,265,.78,true)
 rect(g,0,235,260,30,'#a9ba6e')
 rect(g,0,260,271,12,'#b6915a',1)
 rect(g,256,0,23,271,wood,2)
 rect(g,0,0,81,260,'#b2c5c0',1)
 rect(g,80,0,11,264,'#96694c',1)
 path(g,'M-8 119L80 36V58L-8 145ZM-8 160L80 75V83L-8 170Z','#ffffff54',0)
 path(g,'M91 272L253 272L78 540H0V390Z','#fce69652',0)
 for(let j=1;j<6;j++)rect(g,274+j*126,0,4,245,'#ddb99b')
 if(!chair){
  path(g,'M381 270L69 541M799 271L940 541M0 416H960',null,5,'#758d61')
  for(let y=280;y<540;y+=6)rect(g,0,y,960,1,'#ffffe11c')
  // Wainscot, picture and off-set drawer fronts, seen from below the handles.
  rect(g,335,57,113,139,wood,1.8)
  rect(g,344,66,95,121,'#ffffe8',1)
  path(g,'M391 174 Q379 132 408 97 M387 146Q342 141 356 122Q388 133 387 146 M389 164Q393 139 420 146Q411 163 389 164','#83965f',1,'#686445')
  path(g,'M400 119Q375 109 383 85L397 96L410 83L415 97L425 92Q426 116 400 119Z','#dd815c',1)
  g.save();g.translate(0,48);g.scale(1,.855)
  path(g,'M526 93L543 81L967 76V296L531 329Z','#965439',2)
  path(g,'M529 98L937 95L936 331L527 329Z','#b57250')
  for(let i=0;i<3;i++){
   const y=109+i*70
   rect(g,540,y,381,65,i===0?'#c28459':'#c68961',1.5)
   rect(g,543,y+2,375,4,'#de9f72')
   for(const x of [611,836]){
    oval(g,x,y+33,24,4,'#895143')
    rect(g,x-18,y+26,36,6,'#563834',1)
   }
   for(let j=0;j<4;j++)oval(g,569+j*90,y+9+(19*j+13*i)%50,25,1,'#b57853')
  }
  rect(g,515,87,452,14,wood,2)
  rect(g,516,88,450,3,'#da9d76')
  for(let i=0;i<5;i++){
   const x=750+i*38,y=42+(18*i%28)
   rect(g,x,y,28,86-y,['#d28c8d','#e7b067','#88afa4','#a7cbdb','#ecc188'][i],1)
   rect(g,x+5,y-11,18,11,cream,1)
   rect(g,x+3,y+8,22,12,'#fcf1d9')
  }
  g.restore()
 }else{
  rect(g,751,0,209,270,'#a66f4e',1)
  for (let i=0;i<3;i++){
   rect(g,764,18+80*i,186,73,'#c48461',1.4)
   oval(g,856,51+i*80,13,6,'#6c3d37')
  }
  path(g,'M278 232L872 237L948 329L204 317Z','#7b453329',0)
  path(g,'M315 15L321 304H346L347 14ZM799 11L799 307H827L834 11Z','#9d6743')
  path(g,'M449 0L447 165L464 169L468 0ZM671 0L669 172L684 169L691 0Z','#b57b49')
  path(g,'M448 90L685 94L695 107L451 105Z','#de9f64')
  path(g,'M451 162H688L681 347H661L662 181H470L473 347H454Z','#ab734d')
  path(g,'M449 151L688 154L752 217L378 211Z','#cc8395')
  path(g,'M389 208L755 214V234L386 228Z','#e3a85c')
  path(g,'M0 31L960 22V53L0 61Z','#cb935d')
  // Uneven nap around the edge of the rug.
  path(g,'M259 272L0 374M0 390L276 272M718 272L960 386M744 272L960 368',null,4,'#dca28d')
  for(let i=0;i<170;i++)oval(g,((i*77+i*i*9)%955),278+((i*179)%262),1+i%4,1,'#ffd2ac35',0,i*.68)
 }
}
function lip(g,x,y,a=0){
 pose(g,x,y,1,a)
 rect(g,-24,-9,28,18,'#52578b',1.4)
 rect(g,4,-8,9,16,'#ffc856',1)
 path(g,'M13-6H29L23 6H13Z','#d93654',1)
 rect(g,-21,-6,20,3,'#a3acd0')
 g.restore()
}
function pot(g,x,y,a=0){
 pose(g,x,y,1,a)
 path(g,'M-24-15H24V14Q25 21 0 21Q-24 21-24 14Z','#9bd7d8')
 rect(g,-25,-18,50,10,'#5c7c9e',1)
 oval(g,0,-18,25,6,'#d4ece7',1.3)
 rect(g,-20,-4,40,13,'#fdf7df')
 path(g,'M-11 2H8',null,1.7,'#ab5750')
 g.restore()
}
function ball(g,x,y,t){
 shadow(g,x,y,31)
 pose(g,x,y-24,1,t)
 oval(g,0,0,25,25,'#fff4d9',1.5)
 path(g,'M-24-1Q-11-18 18-17Q27-7 24 5Q9-6-23 9Z','#db5845',1)
 path(g,'M-19 15Q3 4 23 11Q15 28-7 24Z','#4278a3',1)
 oval(g,-9,-12,6,3,'#fff9e7',0,-.6)
 g.restore()
}
function cloth(g,x,y,r=0){
 pose(g,x,y,1,r)
 path(g,'M-28-13Q-12-8 9-15L30-8Q28 8 17 10Q-2 6-29 14L-25 5Z','#fcf1cd')
 path(g,'M-20-9L-19 8M-14-10L-13 8M18-11L11 7',null,2.3,'#c86461')
 g.restore()
}

// Special flattened cel. The paws stay planted while the spine and ears sink.
function down(g,x,y,t,face,sink){
 pose(g,x,y,1)
 g.scale(face,1-.39*sink)
 path(g,'M-40-17Q-83-9-92-39Q-99-64-85-51Q-67-31-40-35Z',fur)
 path(g,'M-51-6Q-66-3-75-8Q-82-17-55-23Q-42-59 2-50L45-32L40-11Q26-3-51-6Z',fur)
 path(g,'M10-12Q24-2 56-5L78-12Q93-12 87-5Q86 0 50 0L18-1Q6-4 10-12',fur)
 path(g,'M6-48Q-9-24 18-16L23-22L14-46Z','#40609d')
 pose(g,48,-27+1.5*sin(t*5),1,-.04)
 path(g,'M-33-21C-67-43-57-8-79-5Q-78 7-61 4L-34-2 M24-20Q57-37 63 0L29 2',fur)
 path(g,'M-38-10C-33-43 31-49 40-13Q60 26 8 22Q-57 26-38-10Z',fur)
 path(g,'M-17-17q7-8 12 0M11-17q9-6 14 0M-17-5l11 3-11 3M25-6L15-2l11 3',null,1.8)
 oval(g,6,5,8,4,'#422c2b')
 path(g,'M-27-5l-4 9M-21-4l-4 10M30-5l-2 9M36-6l-3 10',null,2,'#e89a84')
 g.restore();g.restore()
}
function forelegs(g){
 path(g,'M380 224L414 225L407 397L380 396ZM717 230H751L757 398L730 399Z','#b77b4c',2)
 path(g,'M383 231L382 390M721 237L733 389',null,3,'#dda768')
}
const titles=['狗屋前的動靜','櫃上的小罐子','搶在小葵前面','尾巴闖禍','木廊下的救兵','最後一次伏下']
const music=['calm','mystery','chase','joke','chase','warm']
export default function create(api,save){
 const s={n:1,p:0,x:118,y:344,f:1,age:0,t:0,...save}
 const {fx,say}=api
 let dest=s.destination,walking=false,stride=0,signal=0,finished=false
 delete s.destination
 const porch=()=>s.flower?713:491
 const lx=()=>s.flower?823:450
 // Her first reach is towards the lipstick. A ball, or a hidden paw through the
 // hedge, can turn her on the last few boards. She holds the lip until assisted.
 const target=()=>s.cut?porch()-93:s.ball?porch()+84:porch()+(s.flower?-111:124)
 const dark=()=>s.side?448:634
 const chairPath=()=>s.outer?488:649
 const drive=()=>s.n===2&&s.p===2||s.n===3&&s.p===2||s.n===5&&s.p===2
 function reach(){
  if(s.n===2)return [dark(),369]
  if(s.n===3)return [chairPath(),s.outer?423:332]
  return [target(),343]
 }
 const ready=()=>near(...reach(),s.n===2?44:58)
 function intercept(){
  const [X,Y]=reach()
  if(!ready()){
   dest={x:X,y:Y,id:'brace'};return
  }
  if(s.n===2){
   s.x=X-45;s.y=Y;s.f=1;s.lunge=s.age>2.6
   s.bump=!s.towel
   if(s.towel)say('幸好有小手巾墊着，頭頂沒有腫起來！',2.5)
   else if(s.lunge)say('呼！小白用鼻子頂了最後一下。',2)
  }else if(s.n===3){
   s.late=s.age>(s.bump?4.3:3.3)
   s.f=s.outer?1:-1
   if(!s.late&&!s.bumpChair)s.clean=true
   if(s.late)say('小葵停下來看了小白一眼，剛好趕上。',2.4)
  }else{
   s.quick=s.age<3.5;s.f=s.x>X?-1:1;s.x=X;s.y=354
   if(!s.quick)say('小葵抓緊了木板。小白，接住！',2)
  }
  change(1,s.n===2?'knock':'whoosh','quiet')
 }
 const grass=()=>s.n===1||s.n>=5
 const low=()=>grass()?333:300
 const near=(x,y,r=66)=>hypot(s.x-x,(s.y-y)*1.15)<r
 const change=(p,sound,mood)=>{
  s.p=p;s.age=0;dest=null;walking=false;signal=0
  if(mood)api.music(mood)
  if(sound)fx(sound)
 }
 function stage(n,x,y,f){
  s.n=n;s.x=x;s.y=y;s.f=f
  change(0,null,music[n-1])
 }
 api.music(music[s.n-1])
 function film(){return [[1],[1],[1],[2],[1],[3,5]][s.n-1].includes(s.p)}
 function cues(){
  const {n,p}=s, a=[]
  const add=(id,x,y,name,r=64,dy=-26,extra=false)=>a.push({id,x,y,name,r,dy,extra})
  if(film())return a
  if(drive()){
   const [X,Y]=reach()
   add('brace',X,Y,s.n===2?'頂住':s.n===3?'撲前':'接住',s.n===2?44:58,s.n===5?-222:-132)
   return a
  }
  if(n===1){
   add('edge',514,337,'探頭',76,-68)
   add('side',785,337,'踮腳看',74,-66)
   add('dish',217,392,'聞一聞',56,-63,true)
   add('sniff',341,335,'聞草叢',54,-68,true)
   if(s.find&&!s.towel)add('towel',352,423,'叼手巾',65,-65,true)
  }else if(n===2){
   add('catch',550,348,'接罐子',65,-4)
   add('block',697,401,'用背擋',66,24)
   add('look',815,326,'看櫃腳',60,-21,true)
  }else if(n===3){
   add('under',554,335,'鑽進去',73,-59)
   add('slide',655,435,'側身滑入',74,23)
   add('leg',865,303,'看椅背',63,-15,true)
  }else if(n===4){
   add('door',181,320,'退回木廊',72,-68)
   if(p===0)add('fetch',s.block?318:480,375,'叼起小罐',65,-56)
   else add('explain',420,358,'交給小新',76,-81)
   add('wink',814,418,'哄妹妹',72,-150,true)
  }else if(n===5){
   add('save',porch(),345,s.ball?'引她過來':'側身靠近',68,-144)
   if(!s.ball)add('ball',porch()-40,413,'推開球',53,32)
   add('shortcut',337,337,'穿過灌木',55,-85,true)
   add('rest',170,352,'歇一會',62,-92,true)
  }else if(p===0){
   add('lip',lx(),396,'叼起唇膏',72,-51)
   add('play',600,377,'搖尾巴',58,-122,true)
  }else if(p===1){
   add('near',489,332,'放在門邊',71,-83)
   add('far',742,332,'放進屋內',76,-96)
  }else if(p===2&&!s.wait)add('down',s.far?706:515,338,'伏下',68,-153)
  else if(p===4){
   add('home',175,348,'回狗屋',80,-105)
   if(!s.waved)add('wave',s.far?706:515,342,'回頭看',85,37)
  }
  return a
 }
 const dist=q=>hypot(s.x-q.x,(s.y-q.y)*1.12)
 const close=()=>cues().sort((a,b)=>dist(a)-dist(b)).find(q=>dist(q)<q.r)
 const aim=()=>cues().filter(q=>!q.extra).sort((a,b)=>dist(a)-dist(b))[0]
 function task(){
  if(film())return ['小葵望向化妝櫃……','小白趕得上嗎？','呼，趕得上！','咦？有東西飛了出去！','小葵安全了。','小白，辛苦你了。'][s.n-1]
  if(s.wait)return '鬆開方向鍵，等妹妹把手搭在背上'
  if(drive())return s.n===2?'罐子傾斜了！走到影子下方頂住':s.n===3?'唇膏反彈了！搶在妹妹前面撲低':'她轉身了！看她的小手，站在正下方'
  return ['從木廊探頭，看看小葵在找甚麼','走到罐子下方接住，或在妹妹前面用背擋','鑽進椅底，還是從椅腳外側包抄？',s.p?'把罐子交給小新，或退回木廊':'小新剛進來！退到門口，還是叼起小罐？',s.ball?'球滾開了，靠近木廊引她過來':'從側面靠近小葵，或先推開球',
   ['叼起草地上的唇膏','把唇膏放回木廊','站到妹妹與木廊之間，伏下來','','回狗屋休息，或先回頭看看妹妹'][s.p]][s.n-1]
 }
 function hint(){
  if(film())return '按動作鍵或輕觸畫面，可略過演出。'
  if(s.wait)return '別動，她的手快碰到小白的背了。'
  if(drive())return s.n===2?'留意地上的深色橢圓，走到中間按「頂住」。':s.n===3?(s.outer?'沿着地毯向左，截住反彈回來的唇膏。':'往右邊椅腳走，到唇膏前面按「撲前」。'):'手指掛在木板邊。走到她腳下，按「接住」。'
  return ['沿草地向右走，到木廊邊按「探頭」。','走到櫃前的陰影接住罐子，或站到小葵左邊用背擋開。','椅子中間有空隙。也可以繞過椅腳，從右下方滑入。',s.p?'把罐子交到小新手上，他就知道發生甚麼事了嗎？':'左邊趟門是出口。也可先叼起地上的罐子給小新看。',s.flower?'妹妹往右邊花叢爬！先推球，或從右邊繞過。':'妹妹往左邊草地爬！先推球，或貼着木廊側身進去。',
   ['唇膏的金色邊在草地上閃光。','靠近門邊或右邊的木板，將唇膏放下。','停在妹妹面前，按「伏下」，讓她踩着背爬上去。','','往左邊的狗屋走，到屋前按「回狗屋」。'][s.p]][s.n-1]
 }
 function use(id){
  const {x,y}=s
  switch(id){
   case 'brace':intercept();break
   case 'dish':s.sniff=s.t+1.3;fx('bubbles');s.find=true;say('食盆旁有妹妹的氣味。草地上有甚麼？');break
   case 'sniff':s.sniff=s.t+1;fx('leaf');s.find=true;say('小小一條手巾，還有牛奶的香味。');break
   case 'towel':s.towel=true;fx('cloth');say('是小葵的手巾。順道還給她吧。');break
   case 'side':
   case 'edge':s.side=id==='side';s.f=1;s.x=s.side?785:514;s.y=337;change(1,'wood','quiet');say(s.side?'櫃頂那支唇膏，正在往外滑。':'妹妹仰起頭，眼睛一直盯着紅色的東西。');break
   case 'look':fx('knock');say('小葵的手碰着櫃門。一鬆手，罐子便會跌下來！');break
   case 'block':s.block=true;s.bump=false;s.f=-1;s.x=670;s.y=395;change(1,'knock','quiet');break
   case 'catch':s.block=false;s.f=s.side?-1:1;change(2,'knock');break
   case 'leg':fx('squeak');say('兩隻椅腳之間剛好容得下小白。');break
   case 'slide':
   case 'under':s.outer=id==='slide';s.f=s.outer?-1:1;s.x=s.outer?656:554;s.y=s.outer?424:346;change(2,'swish');break
   case 'fetch':change(1,'wood');say('小白，你連媽媽的東西也拿來玩？',2.5,'小新');break
   case 'wink':fx('chuckle');s.smile=s.t+1.5;s.f=1;say('小葵沒事。偏偏小新只看見小白在屋內。');break
   case 'door':
   case 'explain':s.flower=id==='explain';s.x=s.flower?413:201;s.y=334;s.f=-1;change(2,'squeak','quiet');say('小白！你又偷偷跑進屋？',2,'小新');break
   case 'ball':s.ball=true;s.roll=s.t;fx('bounce');s.f=1;say('落腳的位置空出來了。',1.65);break
   case 'shortcut':s.cut=true;fx('leaf');dest={x:porch(),y:335,id:'save'};break
   case 'rest':s.sniff=s.t+1.4;fx('bark');say(s.flower?'門縫裏露出一隻小手，往花叢那邊伸！':'小葵正往草地上的唇膏爬！');break
   case 'save':s.f=x>porch()?-1:1;s.x=porch();s.y=354;change(2,'rustle');break
   case 'play':fx('chuckle');s.smile=s.t+1.5;s.f=x>600?-1:1;say('小葵也學着小白搖屁股。');break
   case 'lip':s.f=x>lx()?-1:1;change(1,'rustle');break
   case 'far':
   case 'near':s.far=id==='far';s.f=1;s.x=s.far?742:489;s.y=334;change(2,'wood');break
   case 'down':s.x=s.far?706:515;s.y=341;s.f=-1;s.wait=s.t;dest=null;walking=false;fx('cloth');break
   case 'wave':s.waved=true;s.f=1;fx('chuckle');say('小葵也伏了下來，靜靜看着小白。');break
   case 'home':s.x=123;s.y=343;s.f=1;change(5,'grass','quiet');break
  }
 }
 function advance(){
  switch(s.n){
   case 1:stage(2,178,358,1);break
   case 2:stage(3,118,337,1);break
   case 3:stage(4,622,385,-1);say('小白？你怎會在這裏？',2.6,'小新');break
   case 4:stage(5,231,357,1);break
   case 5:stage(6,target()-28,356,1);break
   case 6:
    if(s.p===3){s.x-=73;change(4,'chuckle','joke');say('小新！你不是說會好好看着妹妹的嗎？',3,'美冴')}
    else if(!finished){
     finished=true
     api.finish(s.waved?'妹妹學會了伏下':s.towel&&!s.block?'一條小手巾的功勞':s.clean&&s.quick?'快一步的保鑣':'沒人看見的保鑣',(s.flower?'唇膏飛到花叢旁。':'唇膏落在草地。')+(s.waved?'小葵學會了小白的伏下。':'小葵爬回屋裏，小白終於可以睡了。'))
    }
  }
 }
 function act(){
  dest=null
  if(film())return advance()
  if(s.wait)return
  const q=close()
  if(q)use(q.id)
  else{signal=s.t+3;say(hint(),3.1);fx('bark')}
 }
 function tap(x,y){
  if(film())return advance()
  if(s.wait&&near(x,y,85))return
  if(s.wait)s.wait=0
  if(drive()&&abs(x-reach()[0])<63&&y>130&&y<465)return intercept()
  const d=q=>min(hypot(q.x-x,q.y+q.dy-y),hypot(q.x-x,(q.y-y)*1.2),dist(q)<q.r?hypot(q.x-x,q.y-143-y):Infinity)
  const q=cues().sort((a,b)=>d(a)-d(b))[0]
  if(q&&d(q)<60){
   if(dist(q)<q.r)return use(q.id)
   dest=q
  }else dest={x:min(886,max(85,x)),y:min(463,max(low(),y))}
 }
 const duration=()=>[2.65,2.6,2.4,3.4,2.6,s.p===3?3.7:2.2][s.n-1]
 function tick(dt,dx,dy){
  s.t+=dt;s.age+=dt
  if(film()){
   const mark=(a,key)=>{if(s.age>=a&&s.age-dt<a)fx(key)}
   if(s.n===1)mark(1.4,'ting')
   if(s.n===2){mark(.82,'bop');mark(1.4,'rustle')}
   if(s.n===3){mark(.6,'squeak');mark(1.45,'chuckle')}
   if(s.n===4){mark(.58,'swish');if(s.flower)mark(1.06,'wood');mark(1.87,'grass')}
   if(s.n===5){mark(.78,'grass');mark(1.65,'chuckle')}
   if(s.n===6&&s.p===3){mark(.9,'squeak');mark(1.71,'wood');mark(2.9,'snap')}
   if(s.age>duration())advance()
   return
  }
  if(abs(dx)+abs(dy)>.08)dest=null
  if(s.wait){
   if(s.t-s.wait>.28&&abs(dx)+abs(dy)>.08){
    s.wait=0;say('小葵的手還碰不到。伏下後，鬆開方向鍵。',2.3)
   }else{
    if(s.t-s.wait>(s.far?1.3:.96)){
     s.wait=0;change(3,'cloth','quiet')
    }
    return
   }
  }
  if(drive()){
   // Automatic catches reward the player who is already in position. The action
   // key lets them lunge a little earlier or wider, with no penalty for missing.
   if(ready()&&s.age>.8&&(abs(dx)+abs(dy)<.08||s.n===3&&s.age>1.2)){
    intercept();return
   }
   if(s.age>=.75&&s.age-dt<.75)fx(s.n===2?'knock':s.n===3?'bounce':'wood')
   if(s.age>3.4&&s.age-dt<=3.4){signal=s.t+4;fx('squeak')}
  }
  const speed=dt*(s.n===3||s.n===5?247:192),to=dest
  if(to){
   dx=to.x-s.x;dy=to.y-s.y
   if(hypot(dx,dy)<6){
    dest=null;walking=false
    if(to.id)use(to.id)
    return
   }
  }
  const d=hypot(dx,dy)
  walking=d>.08
  if(!walking)return
  const step=to?min(speed,d):speed*min(1,d)
  const vx=dx/d*step,vy=dy/d*step
  const ax=s.x,ay=s.y
  s.x=max(85,min(886,s.x+vx));s.y=max(low(),min(463,s.y+vy))
  if(s.n===5&&!s.ball&&s.p===0){
   const bx=porch()-40
   if(near(bx,413,40)&&to?.id!=='ball'){
    if(s.y<418)s.y=368
    else s.y=455
    if(to&&!to.id)dest=null
    if(to?.id==='save')s.y=368
   }
  }
  if(s.n===3&&s.y<410&&s.y>367&&min(abs(s.x-394),abs(s.x-739))<25){
   if(!s.bumpChair||s.t-s.bumpChair>2){s.bumpChair=s.t;fx('squeak')}
   if(to&&to.y>365&&to.y<406){s.x=to.x<500?428:706;s.y=to.y}
   else if(to)s.y=to.y<400?360:414
   else s.y=ay<=387?361:415
  }
  if(abs(vx)>.04)s.f=vx<0?-1:1
  stride+=hypot(s.x-ax,s.y-ay)
  if(stride>44){stride=0;fx(grass()?'grass':'sock')}
 }
 function draw(g){
  const {x,y,f,t,n,p,age:a}=s, anim=film()
  const q=(start,duration)=>ease((a-start)/duration)
  const babyPose=(X,Y,H,F,opts={},r=0)=>{
   pose(g,X,Y,1,r);baby(g,0,0,H,t,{face:F,...opts});g.restore()
  }
  function gleam(x,y){
   pose(g,x,y,.85+.29*sin(t*6),sin(t)*.3)
   path(g,'M0-15L3-4L11 0L3 3L0 14L-3 3L-10 0L-3-4Z','#fff9c6',1,'#bd863b')
   g.restore()
  }
  function dog(X=x,Y=y,F=f,flat=0,bob=0,react=false,roll=0){
   const H=108+(Y-344)*.16
   shadow(g,X,Y,64)
   const sniff=s.sniff>t&&!walking, dizzy=n===3&&s.bumpChair&&t-s.bumpChair<.52
   pose(g,X,Y-bob,1,roll)
   if(flat||sniff||dizzy)down(g,0,0,t,F,flat||.23)
   else{
    neighbour(g,'dog',0,0,H,t,{walk:walking,react,face:F})
    if(s.bump&&(n!==2||a>.82)){
     oval(g,F*H*.38,-H*.921,10,7,'#e5a494',1)
     path(g,'M'+F*H*.38+' '+(-H*.921-3)+'l-4 4m0-4l4 4',null,1,'#8e5248')
    }
    if(n===4&&p===1)pot(g,F*H*.5,-H*.39,.3)
    if(n===6&&p===1)lip(g,F*H*.51,-H*.44,.18*F)
    if(s.towel&&n<=2){
     if(n===2&&p===1&&!s.block)cloth(g,39,-H*.91)
     else cloth(g,F*H*.5,-H*.42,F*.25)
    }
   }
   g.restore()
  }
  function hero(){
   const high=s.age<2.5&&s.n===1
   dog(x,y,f,0,0,high||signal>t)
  }
  function dash(x,y,dir){
   for(let i=-1;i<=1;i++){
    pose(g,x+dir*(5*sin(7*t)+i*4),y+13*i,1,dir*i*.13)
    path(g,'M0 0l'+(-dir*(i?13:22))+' 0',null,2.5,cream)
    g.restore()
   }
  }
  g.save();g.lineCap='round';g.lineJoin='round'
  if(grass())yard(g);else room(g,n>=3)
  if(n===1){
   const watch=p?q(.4,.8):0
   api.kid(g,496,217,138,-1,0,'smile')
   babyPose(623+53*watch,245,113,watch>.24?1:-1,{reach:.15+.8*watch,tilt:-.52*watch,walk:watch>0&&watch<1})
   if(p){
    shadow(g,x,y,63)
    pose(g,x,y);g.scale(1,1+.29*q(0,.46))
    neighbour(g,'dog',0,0,106,t,{face:1,react:true})
    g.restore()
    if(watch>.26){lip(g,760,142,.13);gleam(792,136)}
    for(const u of [-1,1])oval(g,x+38+18*u,266,9,5,fur,1.3)
   }else hero()
   if(s.find&&!s.towel){cloth(g,352,423,-.33);gleam(375,402)}
   if(!p&&s.age<5&&x<205)path(g,'M162 222l10-19M174 231l18-10M177 243l20 2',null,3,cream)
  }else if(n===2){
   const r=p===1?unit(a/.82):0, b=p===1?q(.82,.88):0
   const tx=s.block?647:dark(),ty=s.block?309:249
   const lamp=p===2?lerp(559,dark(),q(0,.77)):p===1?tx:559+18*sin(t*3)
   const ramp=p===2?q(0,.76):p===1&&!s.block?1:0
   oval(g,lamp,348+ramp*21,27+9*r+9*ramp,8+4*r+4*ramp,ramp?'#3e302d93':'#3e302d65')
   if(p===2)dash(lamp,335,s.side?-1:1)
   const lipDrop=p===1?q(1.17,1):0
   lip(g,694-296*lipDrop,111+256*lipDrop*lipDrop,-.1+8*lipDrop)
   shadow(g,776,387,69)
   babyPose(776,387,149,-1,{reach:.88,tilt:b*.48-.57,up:1-b,joy:b>.5})
   if(p===1)dog(x,y,f,(s.block&&a>.58)?.3:0,0,a<1.5)
   else hero()
   const rim=lerp(593,tx,0.38*ramp)
   pot(g,p===1?lerp(rim,tx,r)-b*(tx-(s.block?318:480)):rim+7*sin(t*3),101+(ty-101)*r*r+(351-ty)*b-44*sin(b*PI),.22*sin(t*3)+r*3+b*8+(s.side?-1:1)*ramp*.51)
   if(p!==1)dash(rim+47,89,1)
  }else if(n===3){
   const entry=p===0?ease(a/5):1, crawl=p===1?1:p===2?ease(a/(s.bump?4.3:3.3)):0
   const r=p===1?q(.08,.56):0,px=lerp(x,chairPath(),r),py=lerp(y,s.outer?412:352,r)
   // Do not merge the two silhouettes while waiting. The baby pauses on her
   // palms when she sees Shiro at the far side, then tumbles onto his back.
   const by=lerp(396,py-13,r)
   const start=237+49*entry+58*crawl
   const bx=lerp(start,chairPath()-99,r)
   const front=s.outer&&p>0
   if(front)forelegs(g)
   if(p===1)dog(px,py,s.outer?1:-1,a>.35?.12+.77*sin(q(.35,1.3)*PI):0)
   else hero()
   shadow(g,bx,by,63)
   babyPose(bx,by-18*r,143,1,{reach:.8,walk:p===2&&crawl<1||p===1&&r<1,joy:p===1&&a>1.3})
   if(!front)forelegs(g)
   const recoil=p===2?ease((a-.45)/.58):p===1?1:0
   const rim=p===2?lerp(476,s.outer?701:416,q(0,.45)):p===1?s.outer?701:416:308+168*entry
   const stick=lerp(rim,chairPath(),recoil)
   lip(g,stick,lerp(399,s.outer?438:363,recoil),-4*entry+6*recoil)
   if(p===2&&recoil>.15)dash(stick,340,s.outer?-1:1)
   if(p===1&&a>.7)dash(px-10,py-61,1)
   if(p===1&&a>1.43)api.kid(g,27+126*q(1.43,.86),313,213,1,true,'surprise')
  }else if(n===4){
   if(p===2){
    // Hold on the tail. Cut only when the lipstick reaches the sliding door.
    const flight=q(.58,.55),air=q(1.13,.74)
    if(a<1.13){
     dog(x-43*q(0,.58),342,-1,0,25*q(.28,.36),true)
     api.kid(g,x-85,330,216,1,0,'surprise')
     babyPose(808,412,143,-1,{joy:true})
     forelegs(g)
     lip(g,lerp(x+45,213,flight),303-79*sin(flight*PI),11*flight)
    }else{
     yard(g)
     api.kid(g,514,217,142,-1,0,'idle')
     babyPose(622,242,112,1,{reach:air})
     lip(g,lerp(418,lx(),air),222+164*air-87*sin(air*PI),17*air)
     if(air===1)gleam(lx()+26,366)
     dog(277,344,-1,0,0,air===1)
    }
   }else{
    api.kid(g,295,322,217,x<295?-1:1,0,'surprise')
    babyPose(813,420,141,-1,{joy:s.smile>t,reach:.54})
    if(!p)pot(g,s.block?318:480,350,.22)
    lip(g,578,378,.05)
    if(y<390)hero()
    forelegs(g)
    if(y>=390)hero()
   }
  }else if(n===5){
   const a1=p?1:ease(a/6),fall=p===1?q(.05,.73):0,roll=p===1?q(.78,.72):0
   const angle=p?(target()>porch()?1:-1):s.flower?1:-1
   const drift=p===1?1:p===2?q(0,.88):0
   const ax=lerp(lerp(601,porch(),a1),target(),drift)+81*roll*angle
   const by=236+34*a1+46*fall+55*roll-18*sin(PI*roll)
   const rr=s.ball?ease((t-s.roll)/.74):0
   lip(g,lx(),386,17)
   if(!p)gleam(lx()+26,366)
   if(p!==1)hero()
   else dog(target()+12*roll,354,s.quick?1:-1,a>.72?.75-.53*roll:0,s.quick?0:14*sin(fall*PI),true)
   babyPose(ax,by,125,angle,{walk:a1<1||p===2&&drift<1,joy:roll===1,reach:.84,tilt:.21},angle*(.23*a1+.78*sin(PI*roll)))
   if(p!==1&&a1===1){
    for(const d of [-1,1])for(let j=0;j<3;j++)oval(g,ax+d*(25+6*j),267+4*sin(t*3+.7*j),4,10,'#f6d8be',.85)
    if(p===2){shadow(g,ax,344,49);dash(ax-61*angle,207,angle)}
   }
   ball(g,lerp(porch()-40,116,rr),413+23*rr-42*sin(PI*rr),-11*rr)
  }else{
   const spot=s.far?706:515
   const up=p>=4?1:p===3?q(.15,1.71):0
   const inRoom=p>=4?1:p===3?q(1.88,.87):0
   const returnX=p===2?lerp(604,spot+59,q(0,.48)):p===3?spot+59:602
   const sx=lerp(returnX,spot,up)+(s.far?65:-23)*inRoom
   const sy=414-up*165-inRoom*21
   if(p===0){lip(g,lx(),386,17);gleam(lx()+26,366)}
   if(p>=2)lip(g,spot+(s.far?65:-23),246-(s.far?34:0),-.2)
   if(inRoom>.64){
    api.kid(g,632,230,135,s.far?-1:1,0,'surprise')
    api.mom(g,s.far?487:797,237,177,s.far?1:-1,'call')
   }
   if(s.wait)dog(x,y,-1,.12)
   else if(p===3)dog(x,y,-1,.12+.82*sin(PI*up))
   else if(p===5)dog(x,y,f,.75)
   else if(p>=4||s.y<385)hero()
   const look=s.wait||p===3||p<2&&x<sx||inRoom>.5
   babyPose(sx,sy,122,look?-1:1,{joy:s.smile>t||inRoom>.77,reach:s.wait?.93:.47,walk:s.waved||(p===2&&a<.5)||p===3&&up<1,tilt:s.waved?.45:0},s.waved?.23:0)
   if(s.wait){
    const last=ease((t-s.wait)/.84)
    const hx=lerp(sx-27,spot+5,last),hy=lerp(378,299,last)
    const d='M'+(sx-21)+' 371Q'+(hx-12)+' 351 '+hx+' '+hy
    path(g,d,null,9,ink);path(g,d,null,7,'#f3d6b7')
    oval(g,hx,hy,8,6,'#f3d6b7',1,-.3)
   }
   if(inRoom>.78){
    pose(g,sx,sy)
    path(g,'M-50-53l8 8-7 3 12 5M12-41l12 7-8 4 9 8M-25-22l12 6-4 5M24-62l12 7M-12-51l4 7',null,3.5,'#d35163')
    g.restore()
   }
   if(p<3&&s.y>=385)hero()
   if(p===5){
    for(let j=0;j<3;j++){
     const u=(t*.55+j/3)%1
     pose(g,160+23*u,291-57*u,.75+.65*u)
     path(g,'M-6-9H7L-4 4H8',null,2.5,cream);g.restore()
    }
   }
  }
  if(!anim){
   const found=close(),next=aim()
   for(const c of cues()){
    const here=c.id===found?.id
    if(c.extra&&!here)continue
    if(drive()&&!here&&signal<=t&&s.age<5)continue
    if(!here){
     const r=3*sin(t*4)
     oval(g,c.x,c.y,32+r,9+r*.23,null)
     g.strokeStyle='#fffbdcdb';g.lineWidth=2.5;g.stroke()
    }
    const tagY=here&&c.id!=='wave'&&!(n===5&&p===2)?c.y-143:c.y+c.dy
    if(here||signal>t||s.age>7||c.id===next?.id)api.marker(g,c.x,tagY,c.name,here)
   }
   if(dest&&!dest.id)oval(g,dest.x,dest.y,13,5,'#fffad4ac')
  }
  g.restore()
 }
 return {get environment(){return s.n===2||s.n===3?'room':'gate'},get scene(){return s.n},get title(){return titles[s.n-1]},
  get cinema(){return film()},skip(){if(film())advance()},help(){signal=s.t+5},
  get hint(){return hint()},get task(){return task()},get action(){return film()?'略過':s.wait?'等等':close()?.name||'汪！'},
  snapshot(){return {...s,destination:dest?{...dest}:null}},act,tap,tick,draw}
}
