// 243-A — take a toy, invent a code and see how two people read it.
import {baby} from '../endingC.js'
import {neighbour} from '../neighbours.js'
import {rect,oval,txt,path,shadow,icon} from './home.js'
import {adult} from './moving.js'
const {sin,cos,abs,hypot,min,max}=Math
const clamp=(n,a,b)=>min(b,max(a,n))
const ink='#412e27',red='#ce4a36',teal='#317367',cream='#fff2ce',navy='#38567b'
const rooms=['客廳','廚房','庭院','樓上','玄關'],places=['','雪櫃旁的紙盒','樹下的泥土','被褥櫃'],symbols=['箭嘴','圓圈','匙形']
const names=['','誰拿了我的玩具？','妹妹找不到的地方','蠟筆藏寶圖','誰看得懂？','意外的收穫','誰拿着車匙？']
function at(g,x,y,k,f){g.save();g.translate(x,y);g.scale(k,k);f();g.restore()}
function toy(g,x,y,id,k=1){
 at(g,x,y,k,()=>{
  if(id===1){
   path(g,'M-38 -6L-31 -16L-21 -17L-10 -32L14 -33L24 -18L36 -15L41 -2L31 3H-35Z','#efba36',2.3)
   path(g,'M-14 -18L-8 -28H0V-18ZM6 -28L13 -29L20 -18H6Z','#a9d1dd',1.4)
   for(let u of [-22,24]){oval(g,u,1,10,10,ink);oval(g,u,1,5,5,cream)}
   oval(g,34,-10,4,4,cream,1)
  }else{
   path(g,'M-16 -2V-32L-27 -23L-31 -38L-18 -48L16 -48L30 -37L26 -23L16 -34L17 -3L4 -2L1 -20L-5 -1Z','#427ba5',2)
   rect(g,-16,-68,32,24,6,'#da5544',2);path(g,'M-17 -64L-26 -73L-20 -54H20L25 -74L12 -62Z','#ffce52')
   path(g,'M-12 -57L-5 -52L-11 -51ZM12 -57L6 -52L12 -51Z',ink)
   path(g,'M-15 -40L0 -35L15 -40L1 -25Z','#ffce52')
   for(let u of [-13,12])rect(g,u-9,-10,19,11,3,red,2)
  }
 })
}
function key(g,x,y,k=1){
 at(g,x,y,k,()=>{
  g.rotate(.41)
  path(g,'M-6 -14L-7 19L-3 24L4 19L1 16L5 12L1 9L5 5L4 -14Z','#b8bdbf',2)
  rect(g,-13,-33,26,22,6,'#434857',2);oval(g,0,-27,5,2.6,cream)
  oval(g,13,-33,14,12,'#ffeeac80',2);oval(g,25,-31,7,9,red,1.5)
 })
}
function roomArt(g,api,s,t){
 const n=s.room
 if(n===0){api.bg(g,'tatami');return}
 if(n===4){api.bg(g,'entry');return}
 if(n===2){
  api.bg(g,'park')
  for(let i=0;i<8;i++){
   oval(g,i*132,348,92,30,'#77934c')
   oval(g,i*132,336,82,26,'#91ae57')
  }
  path(g,'M0 355Q202 331 391 368T960 336V540H0Z','#c1cb74',1.5,'#82975c')
  path(g,'M0 379Q248 411 446 380T960 414V540H0Z','#e6c788',1.4,'#b59865')
  path(g,'M565 383Q637 325 612 212L566 122L600 108L643 184L703 94L727 118Q637 208 677 332L726 372L668 356L641 386L634 363Z','#9c7552',2)
  path(g,'M581 375Q631 314 618 223L634 302L644 219L661 350L641 382L634 362Z','#7e5d47',0)
  for(let [x,y] of [[483,81],[790,57],[710,89],[591,74],[669,29]]){
   oval(g,x,y,125,90,'#678747',1);oval(g,x-14,y-23,114,88,'#84a451');oval(g,x-6,y-39,100,64,'#9fbc68')
  }
  for(let i=0;i<25;i++){let x=i*39,y=387+sin(i*57)*20;path(g,'M'+x+' '+y+'l-4 -10l8 8l3 -12',null,2,'#8eac62')}
  oval(g,616,391,75,17,'#b58a59')
  if(s.hide===2&&!s.got)path(g,'M559 387Q582 353 625 359Q655 362 679 389Q620 402 559 387','#bf9768',1.8,'#815a42')
  return
 }
 path(g,'M0 0H960V540H0Z',n===1?'#ffefcb':'#eed8a5',0)
 rect(g,-5,335,975,225,0,n===1?'#dfb37c':'#c9c182')
 for(let i=0;i<7;i++){
  const x=i*160
  path(g,'M'+x+' 335l'+((x-480)*.35)+' 215',null,1.3,'#866e495a')
 }
 for(let y of [337,378,429,495])path(g,'M0 '+y+'h960',null,1.3,'#88604477')
 rect(g,0,309,960,25,0,'#ae7949',2)
 rect(g,16,33,179,306,0,'#885842',2);rect(g,29,42,151,293,0,'#85999e',2)
 rect(g,36,44,134,238,0,'#c8decf',1)
 if(n===1){
  rect(g,206,54,382,185,3,'#b2d1cf',2)
  for(let i=0;i<7;i++){rect(g,215+i*53,62,47,136,0,i%2?'#e7f4e5':'#d8eada',1)}
  rect(g,195,224,425,119,2,'#df9b68',2)
  for(let i=0;i<3;i++){rect(g,208+i*126,238,113,95,1,'#ecc190',1);rect(g,240+i*126,245,48,6,3,'#99664b',1)}
  rect(g,193,207,428,26,4,'#c7d8cf',2)
  path(g,'M264 207v-52q2 -22 35 -15v15h-10v-6h-14v58Z','#a7b7b7',2)
  for(let i=0;i<4;i++){rect(g,365+i*37,167-i%2*13,31,40+i%2*13,6,['#eac254','#d18363','#99a86b','#fbf3cd'][i],1.6);oval(g,380+i*37,167-i%2*13,16,4,cream,1.5)}
  rect(g,631,28,237,323,12,'#a5b9b9',2);rect(g,640,31,215,315,10,'#e2e7d6',2)
  rect(g,640,141,216,8,2,'#8b9e9d',2)
  for(let y of [70,174])rect(g,653,y,12,54,5,'#94b7ad',1.8)
  at(g,746,207,.8,()=>{g.rotate(-.11);rect(g,-42,-46,84,94,0,cream,1.3);oval(g,-7,-39,8,7,red,1.4);txt(g,'牛奶',0,-3,19);txt(g,'雞蛋',2,24,18)})
  path(g,'M452 306L507 289L609 293L569 309Z','#ac7749',2)
  path(g,'M569 309L609 293V365L566 384Z','#bc8c58',2);rect(g,452,305,117,79,1,'#dbad6b',2)
  txt(g,'みかん',510,357,19,'#a14a32')
  if(s.hide===1&&!s.got)path(g,'M452 306L508 288L606 292L576 312Z','#e8bf84',2)
 }else{
  rect(g,224,0,674,342,0,'#986341',3)
  rect(g,251,19,618,302,0,'#765342',2)
  for(let j=0;j<2;j++)for(let i=0;i<3;i++){
   let x=475+i%2*12,y=275-i*39-j*150
   rect(g,x,y,349,50,24,['#98bfc4','#f2d9af','#e7a696','#e9d3a6'][(i+j)%4],2)
   for(let l=0;l<7;l++)oval(g,x+36+l*46,y+21,6,6,'#fff9dc80')
   path(g,'M'+(x+297)+' '+(y+36)+'q24 -14 32 -9',null,1.7)
  }
  rect(g,244,162,638,17,0,'#c18955',2)
  rect(g,243,0,226,333,0,'#edd4ac',2);oval(g,444,161,11,15,'#694432',2)
  rect(g,305,320,100,45,7,'#ae7265',2);rect(g,295,303,117,27,5,'#c48d7a',2)
 }
}
function scribble(g,m,x,y,k){
 at(g,x,y,k,()=>{
  g.rotate(-.12)
  for(let n=0;n<2;n++){
   let d=['M-25 21L24 -14L3 -13M23 -14L18 9','M-2 -21C-43 -25 -26 24 -2 21C35 24 29 -22 -7 -23','M-3 4C-43 2 -37 -33 -13 -24Q8 -19 -3 3L23 22L29 15M17 17L21 10'][m]
   path(g,d,null,3.3,n?'#cb4935c9':'#c37746');g.translate(2,-1)
  }
 })
}
const blocks=[[1,257,287],[3,459,169],[2,670,288],[0,461,320]]
const findBlock=i=>blocks.find(b=>b[0]===i)
function paper(g,s,t,cursor){
 rect(g,0,0,960,540,0,'#281b1988')
 path(g,'M131 82L792 74L837 93L820 464L120 481Z','#a56b44',2)
 path(g,'M123 75L789 67L828 85L812 461L115 472Z','#fff5cf',2)
 for(let i=0;i<13;i++)path(g,'M129 '+(96+28*i)+'l675 -9',null,1,'#8cb9c13b')
 txt(g,'小新的秘密地圖',159,113,24,ink,900,'left')
 txt(g,s.dots.length?'可再標一處，或交給家人':'先點房間，再選記號',779,111,18,teal,700,'right')
 for(const [r,x,y] of blocks){
  let active=r===cursor
  if(r===0){
   path(g,'M374 266L545 263L548 362L370 367Z','#e6c88e80',2.5,teal)
   txt(g,'兩邊之間',x,y+5,18)
  }else{
   rect(g,x-82,y-43,164,r===3?102:122,12,active?'#ffdf8c8c':'#fff9db99',active?3:1.5)
   txt(g,rooms[r]+(s.visited.includes(r)?'':' ？'),x,y-16,19,navy)
   if(r===1){rect(g,x-36,y,32,50,4,'#c6d9c9',1.5);path(g,'M'+(x-36)+' '+(y+21)+'h32',null,2)}
   if(r===3)for(let j=0;j<3;j++)rect(g,x-59,y+2+11*j,60,13,6,j===1?'#da957d':'#99bac2',1.4)
   if(r===2){rect(g,x-32,y+16,9,30,0,'#a17447',1.8);oval(g,x-27,y+7,24,22,'#a2c468',1.7)}
  }
  if(active)path(g,'M'+(x-67)+' '+(y-32)+'l-10 5l2 -13',null,4,red)
 }
 for(let [i,m] of s.dots.entries()){
  let [,x,y]=findBlock(m.r)
  scribble(g,m.pen,x+(m.r?37:0),y+(m.r?24:24),.91)
  txt(g,String(i+1),x+59,y+48,15,red)
 }
 if(s.line.length>1){g.beginPath();for(let p of s.line)g.lineTo(...p);g.strokeStyle='#305586b8';g.lineWidth=3.1;g.stroke()}
 for(let [x,k,v] of [[229,'擦一筆',0],[403,'給小白看',1],[630,'畫好了',2]]){
  rect(g,x-77,387,154,48,10,v===2?'#ffdb66':'#fffbe9',2);txt(g,k,x,418,21)
 }
}
export default function create(api,save){
 const s=save||{n:1,room:0,x:474,y:427,dir:-1,item:0,trial:0,hide:0,visited:[0],dots:[],line:[],finds:[],board:false,reader:'',got:false,ending:0,walked:0}
 let t=0,goal=null,walking=0,flash=0,cursor=s.hide||1,wait=0,drag=null,peep=0,done=false
 const item=()=>s.item===1?'小車':'機械人',dad=()=>s.reader==='爸',who=()=>dad()?'廣志':'美冴'
 const mood=()=>api.music(['','calm','warm','quiet','joke','mystery','warm'][s.n])
 mood()
 function stage(n){s.n=n;goal=null;api.save();mood()}
 function go(r,x=210){
  s.room=r;s.x=x;s.y=415;s.dir=x>510?-1:1;goal=null
  if(!s.visited.includes(r))s.visited.push(r)
  api.fx(r===2?'grass':'wood');flash=.22;api.save()
 }
 function interpret(){
  const m=s.dots.at(-1),both=s.dots.length===2,actual=m.r||s.dots[0].r
  let where=actual||1,what='box'
  if(dad()&&m.pen!==0&&!both){
   where=m.pen===1?1:3;what=m.pen===1?'cup':'scoop'
  }else if(!actual){where=dad()?3:1;what=dad()?'scoop':'cup'}
  else if(s.watch&&s.hide===2&&where!==2&&s.reader==='媽'){where=2}
  return {where,what}
 }
 function destination(){
  const {where,what}=interpret()
  return what==='cup'?'廚房的杯':what==='scoop'?'樓上的針線盒':places[where]
 }
 function task(){
  if(s.ending)return '大家可以出門了'
  if(s.board)return s.dots.length?'再加一個記號，或按「畫好了」':'點選房間，標上你選的圖案'
  if(s.n===1)return s.item?'試放玩具，或者直接找地方藏起來':'挑一件玩具，別讓小葵拿走'
  if(s.n===2)return s.room===0?'到廚房、樓上或庭院找個秘密角落':s.room===4?'回到客廳找地方藏玩具':'找地方藏好'+item()+'，也可回客廳再挑'
  if(s.n===3)return '找蠟筆畫圖，或把玩具取回另藏'
  if(s.n===4)return s.reader?who()+'正走向'+destination():'給爸爸或媽媽看地圖，幫忙找車匙'
  if(s.n===5)return s.room===0?'可換人看圖，或到'+rooms[s.hide]+'帶路':s.room===s.target?'看看'+who()+'發現甚麼，或自己揭曉':'到'+rooms[s.target]+'找'+who()+'，或自己帶路'
  return s.room===4?'看看媽媽手上拿着甚麼':'車匙呢？到玄關看看媽媽'
 }
 function hint(){
  if(s.board)return '箭嘴指向房間。爸爸容易被匙形和圓圈騙倒。畫線也可以連起兩個地方。'
  if(s.n===1)return s.item?'按「藏起來」，或試試矮櫃和高架。':'點黃色小車或藍色機械人。'
  if(s.n===2)return s.room===0?'試試左邊的廚房、中間的樓梯或右邊的庭院。':'按紙盒、樹下或被褥櫃，按「藏在這裏」。'
  if(s.n===3)return '點蠟筆打開藏寶圖，無須走回客廳。'
  if(s.n===4)return '爸爸先看形狀，媽媽先看房間。也可直接到玄關。'
  if(s.n===5)return '回客廳可改圖。玩具一直藏在'+places[s.hide]+'，車匙就在玄關。'
  return '回到客廳，走到後面的玄關，指出媽媽握着的車匙。'
 }
 function spots(){
  const p=[],r=s.room,n=s.n
  const add=(key,label,x,y,top,body=0)=>p.push({key,label,x,y,top,body})
  if(r===0){
   if(n===1){
    if(s.item!==1)add('car','小車',236,436,355,53)
    if(s.item!==2)add('bot','機械人',378,406,303,83)
    if(s.item){add('low','矮櫃',644,373,237,96);add('high','高架',799,356,136,139);add('hide','藏起來',540,460,373)}
   }else{
    if(n<6){
     add('r1','廚房',99,374,217,141)
     add('r3','上樓',363,354,167,145)
     add('r2','庭院',855,367,219,130)
    }
    if(n>=4){
     add('r4','玄關',n===6?355:497,370,n===6?168:258,83)
     if(n<6){
      add('father','給爸爸看',232,423,132,245)
      add('mother','給媽媽看',692,405,113,245)
     }else if(!s.call)add('call','叫爸爸',651,425,142,248)
    }
    if(n===2)add('swap','換玩具',555,428,335)
    if(n===3||n===4||n===5)add('map',s.dots.length?'改地圖':'拿蠟筆',549,464,382)
   }
  }else{
   add('r0',r===3?'下樓':'回客廳',109,372,224,127)
   if(r===4){
    add('keys','看她的手',661,423,161,248)
    if(!s.call)add('call','叫爸爸',312,387,263,113)
    add('rack','鞋櫃',442,432,324,80)
   }else{
    const px=[0,511,616,693][r]
    const names=['','紙盒','樹下','被褥櫃']
    if(n===2||s.hide===r&&!s.got||n===5&&s.target===r&&s.what==='box'&&!s.checked)
     add('box',n===2?names[r]:r===s.hide?(n===3?'取回':n===5&&s.target===r&&s.what==='box'&&!s.checked?'一起打開':'揭曉'):'找一找',px,407,r===3?206:296,95)
    if(n===3)add('map','拿蠟筆',307,435,343,77)
    if(n===5&&!s.checked&&s.target===r&&s.what!=='box')add('search',s.what==='cup'?'看看杯底':'針線盒',360,381,191,147)
    else if(r===1)add('fridge','開雪櫃',764,362,127,188)
    else if(r===2)add('dog',s.watch?'摸小白':'請小白守着',360,393,252,113)
    else add('cloth','翻被褥',359,370,216,102)
    if(n===5&&s.checked&&s.hide!==r)add('guide','我帶路',749,432,344)
   }
  }
  return p
 }
 function finish(){
  if(s.ending)return
  s.ending=2.9;s.early=!s.got;stage(6);api.music('quiet');api.fx('key')
  api.say(s.call?'咦？搵咗咁耐，一直都喺你手上！':'嗱！齊人就快啲出門啦。',2.8,s.call?'廣志':'美冴')
 }
 function showBoard(){s.board=true;cursor=s.hide;s.reader='';s.checked=false;stage(3);api.fx('rustle')}
 function stamp(r){
  cursor=r
  api.choose('在'+(r?rooms[r]:'兩間房之間')+'畫甚麼？',[['箭嘴','位置很清楚'],['圓圈','會不會是一隻杯？'],['匙形','好像藏了車匙'],['不畫了','保留原圖']],i=>{
   if(i===3)return
   s.dots=s.dots.filter(d=>d.r!==r);s.dots.push({r,pen:i});s.dots=s.dots.slice(-2)
   api.fx('pencil');api.say(symbols[i]+'畫好了。'+(s.dots.length===2?'第二個記號是終點。':'還可以加一個地標。'),2)
  })
 }
 function tool(i){
  if(i===0){if(s.line.length)s.line=[];else s.dots.pop();api.fx('rustle');return}
  if(i===1){peep=1.9;api.fx('bark');api.say('小白只聞到蠟筆的味道。',1.8);return}
  if(!s.dots.length){api.say('先點一間房，畫個記號。');return}
  s.board=false;go(0,538);stage(4);peep=-1.7;api.fx('whistle');api.say('小新！出門喇，見唔見車匙呀？',3,'美冴')
 }
 function boardMenu(){
  api.choose('藏寶圖',[['畫在這裏',cursor?rooms[cursor]:'兩間房之間'],['擦一筆','先擦線，再擦圖案'],['給小白看'],['畫好了','拿給家人']],i=>i===0?stamp(cursor):tool(i-1))
 }
 function lead(){
  s.checked=true;s.got=true;stage(6);api.fx('ting')
  api.say('係我嘅'+item()+'呀！邊個話係車匙啫？',3.2,'小新')
 }
 function investigate(){
  if(s.what==='box'&&s.room===s.hide)return lead()
  s.checked=true
  const f=s.what==='cup'?'杯底的硬幣':s.what==='scoop'?'耳挖':s.room===1?'私己錢':s.room===2?'小白的骨頭':'私己錢'
  const again=s.finds.includes(f)
  if(!again)s.finds.push(f)
  api.fx(f==='私己錢'?'paper':'ting');api.music('joke')
  api.say(again?'又係呢度？幅圖係咪要改一改呀？':f==='私己錢'?'呢筆錢……係留嚟幫屋企買餸㗎！':f==='耳挖'?'咁似車匙，原來係我支耳挖！':'咦？搵到'+f+'喎！',3.2,f==='私己錢'?'廣志':who())
 }
 function use(k){
  if(s.ending||!k)return
  goal=null;api.fx('sock')
  if(k.startsWith('r')&&k.length===2){let r=+k[1];if(r===4)stage(6);else if(s.n===4&&s.reader)stage(5);go(r,r?210:[0,176,763,377,454][s.room]);return}
  if(k==='car'||k==='bot'){
   s.item=k==='car'?1:2;s.trial=0;api.fx(k==='car'?'wheel':'snap')
   api.say(s.item===1?'妹妹，架車借我玩一陣好唔好？':'你玩架車啦！呢個畀我。',2.5,'小新')
  }
  if(k==='low'||k==='high'){
   s.trial=k==='low'?1:2;s.timer=1.75;api.fx(s.item===1?'wheel':'knock')
   api.say(s.trial===2?'糟糕，我自己都攞唔到！':s.item===1?'架車自己碌返落嚟喎！':'個頭露咗出嚟，小葵見到喇！')
  }
  if(k==='hide'){stage(2);s.timer=0;api.say('有冇一個淨係我識去嘅地方呢？')}
  if(k==='swap'){s.item=3-s.item;api.say('換咗'+item()+'，另一件畀妹妹玩。')}
  if(k==='box'){
   if(s.n===2){
    api.choose('把'+item()+'藏在'+places[s.room]+'？',[['藏在這裏','記住附近的地標'],['再找找','可以隨時回來']],i=>{
     if(i)return
     s.hide=s.room;api.fx(s.room===2?'grass':'rustle');stage(3);api.say('嘿，連我都差啲搵唔返！畫低先。')
    })
   }else if(s.n===3){s.hide=0;stage(2);api.say('換一處藏吧。')}
   else if(s.n===5&&s.target===s.room&&s.what==='box'&&!s.checked)investigate()
   else lead()
  }
  if(k==='fridge'){s.chill=!s.chill;api.fx('squeak');api.say(s.chill?'如果機械人變咗雪條……':'好凍，閂返門先。')}
  if(k==='dog'){s.watch=true;api.fx('bark');api.say('小白坐在泥堆前。媽媽可能會看出來。')}
  if(k==='cloth'){s.bed=!s.bed;api.fx('cloth');api.say(s.bed?'咦，呢對係爸爸嘅襪……好臭！':'執好先，唔好畀人發現。')}
  if(k==='map')showBoard()
  if(k==='father'||k==='mother'){
   s.reader=k==='father'?'爸':'媽';s.checked=false;stage(4)
   const {where,what}=interpret();s.target=where;s.what=what;s.plan=4
   api.fx('paper');api.say((dad()?'呢個形狀似':'睇位置，應該係')+destination()+'。',3.5,who())
  }
  if(k==='search')investigate()
  if(k==='guide'){go(s.hide,278);s.checked=true;api.say('你帶路吧，我不再猜了。',2,who())}
  if(k==='rack'){s.shoe=true;api.say('沒有車匙。剛才的金屬聲好像隨着媽媽移動。');api.fx('key')}
  if(k==='call'){s.call=true;api.say('爸爸行過來了，跟你一起望向媽媽。');api.fx('wood')}
  if(k==='keys')finish()
 }
 function nearest(){
  let p=spots()
  return p.sort((a,b)=>hypot(a.x-s.x,a.y-s.y)-hypot(b.x-s.x,b.y-s.y))[0]
 }
 function tap(x,y){
  if(s.ending)return
  if(peep<0)peep=0
  if(s.board){
   if(y>376){let i=[229,403,630].findIndex(v=>abs(x-v)<82);if(i>=0)tool(i);return}
   if(x<130||x>810||y<113)return
   let b=blocks.slice().sort((a,b)=>hypot(a[1]-x,a[2]-y)-hypot(b[1]-x,b[2]-y))[0]
   cursor=b[0];drag={x,y,r:cursor,old:s.line,moved:false};return
  }
  let list=spots().map(p=>[p,min(hypot(x-p.x,y-p.top),hypot(x-p.x,y-clamp(y,p.y-p.body,p.y)))])
  let best=list.sort((a,b)=>a[1]-b[1])[0]
  goal=best&&best[1]<56?best[0]:{x:clamp(x,76,881),y:clamp(y,355,488)}
  if(s.n===4&&s.reader&&goal.key?.startsWith('r')&&goal.key!=='r4')stageBeforeMoving()
 }
 function stageBeforeMoving(){let g=goal;stage(5);goal=g}
 function tick(dt,u,v){
  t+=dt;flash=max(0,flash-dt)
  if(s.ending){
   s.ending=max(.01,s.ending-dt)
   if(s.ending<.02&&!done){
    done=true
    const title=s.call?'父子心照不宣':s.early?'一眼看穿':'媽媽若無其事'
    api.finish(title,(s.call?'兩父子交換了一個眼神。':'美冴一握緊手，車匙便響了。')+(s.got?item()+'已經找回。':item()+'還在'+places[s.hide]+'。')+(s.finds.length?'意外找到'+s.finds.join('、')+'。':''))
   }
   return
  }
  if(peep!==0)peep=Math.sign(peep)*max(0,abs(peep)-dt)
  if(s.board){
   if((u||v)&&wait<=0){
    let order=[1,3,2,0],i=order.indexOf(cursor)
    cursor=order[(i+(u+v>0?1:3))%4];wait=.27;api.fx('pencil')
   }
   wait=(u||v)?wait-dt:0;return
  }
  if(s.timer>0)s.timer=max(0,s.timer-dt)
  if(u||v){goal=null;peep=0}
  if(s.n===4&&s.reader&&!goal){
   s.plan=max(0,s.plan-dt)
   if(!s.plan){stage(5);go(s.target,224);api.say('地圖帶我們來到'+rooms[s.target]+'。一起看看吧。')}
  }
  if(goal){
   let dx=goal.x-s.x,dy=goal.y-s.y,d=hypot(dx,dy)
   if(d<4){let k=goal.key;goal=null;walking=0;use(k);return}
   u=dx/d;v=dy/d
  }
  walking=!!(u||v);if(u)s.dir=Math.sign(u)
  s.x=clamp(s.x+u*dt*236,76,881);s.y=clamp(s.y+v*dt*182,349,492)
 }
 function draw(g){
  const r=s.room,n=s.n
  roomArt(g,api,s,t)
  let actors=[]
  const later=(y,f)=>actors.push([y,f])
  if(r===0&&n<4){
   let bx=n===1&&s.timer>0?607:s.item===1?313:s.item?269:622
   let by=n===1?441:417
   if(s.item!==1)toy(g,237,430,1,1.15)
   if(s.item!==2)toy(g,377,413,2,1.13)
   if(n===1&&s.item&&s.timer>0){
    let k=min(1,1.75-s.timer)
    toy(g,661+114*(s.trial-1)-(s.trial===1&&s.item===1?135*k:0),s.trial===2?186:287+(s.item===1?115*k*k:0),s.item,.8)
   }
   later(by,()=>baby(g,bx,by,105,t,{joy:true,reach:.68+sin(t*6)*.29,face:s.item?1:-1,walk:s.timer>0}))
  }
  if(r===0&&n>=4){
   let step=n===4&&s.reader?clamp((2.35-s.plan)/2.35,0,1):0
   let target=[0,111,836,374][s.target]||400
   if(n!==6||!s.call){
    let dx=n===6?651:232+(dad()?step*(target-232):0)
    later(417,()=>adult(g,'dad',dx,417,dad()&&target<230?-1:1,t,s.reader&&dad()?'look':'',step>0&&dad(),dad()&&s.plan>2.35))
   }
   if(n<6){
    let mx=692+(!dad()?step*(target-692):0)
    later(391,()=>api.mom(g,mx,391,251,!dad()&&target>692?1:-1,'idle'))
   }
  }
  if(r===2)later(398,()=>neighbour(g,'dog',s.watch?542:358,398,86,t,{face:s.watch?-1:1,react:s.watch}))
  if(r===1&&s.chill){
   rect(g,645,152,203,191,4,'#b0c8d3',2)
   for(let i=0;i<3;i++){rect(g,650,201+i*54,193,8,2,'#e4f8fa',1);for(let j=0;j<3;j++)rect(g,665+j*51,165+i*54,38,36,7,['#e7ce9b','#a8c974','#f39675'][(i+j)%3],1.6)}
   toy(g,756,249,2,.78)
   path(g,'M849 152L897 128L900 356L849 342Z','#e0ede0',2)
  }
  if(r===3&&s.bed)path(g,'M345 312L369 311L374 338L397 342Q403 351 394 359L348 359Z','#a5bf82',2)
  if(r===1&&s.what==='cup')path(g,'M332 170H364V205H332ZM364 176Q390 177 365 194','#fff7d9',2)
  if(r===4){
   later(422,()=>{
    api.mom(g,671,422,264,-1,s.ending?'surprise':'idle')
    key(g,623+sin(t*3)*3,348,s.ending?1.63:.61)
   })
   if(s.call)later(393,()=>adult(g,'dad',347,393,1,t,'look',false,!!s.ending))
   if(s.shoe)path(g,'M393 378Q428 371 459 381L457 392H392Z','#588592',2)
  }else if(n===5&&r>0&&(s.target===r||s.checked)){
   let dx=s.what==='box'?423:493
   later(407,()=>dad()?adult(g,'dad',dx,407,s.what==='box'?1:-1,t,'look',false,!s.checked):api.mom(g,dx,407,246,1,'idle'))
   if(s.checked&&s.finds.length){
    const item=s.finds.at(-1)
    rect(g,415,83,226,70,11,cream,2)
    txt(g,item,553,124,18)
    at(g,456,119,1,()=>{
     if(item==='私己錢'){g.rotate(-.2);rect(g,-34,-15,68,30,1,'#c2cc99',2);oval(g,17,0,8,10,'#8e9b6c');txt(g,'1000',-10,3,11)}
     else if(item==='耳挖'){path(g,'M-19 -21L20 19',null,5,'#a67046');oval(g,-19,-21,6,4,'#cd945d',1)}
     else if(item.includes('骨'))path(g,'M-16 -6Q-29 -24 -26 -4Q-41 16 -16 8H16Q38 17 27 1Q31 -20 16 -6Z','#fff',2)
     else oval(g,0,0,15,15,'#d6b25e',2)
    })
   }
  }
  if(n===3||(n===4||n===5)&&r===0)icon(g,2,r?307:548,r?423:451,.75,t)
  later(s.y,()=>{
   let raised=n===1&&s.timer>0&&s.trial===2
   let x=s.x,y=s.y-(raised?abs(sin(t*8))*13:0)
   api.kid(g,x,y,139,s.dir,walking,s.ending?'surprise':n===3||s.got?'grin':'smile')
   if(s.item&&(n===2||n===1&&!s.timer||s.got))toy(g,x+s.dir*36,y-30,s.item,.63)
  })
  actors.sort((a,b)=>a[0]-b[0]).forEach(p=>p[1]())
  if(s.ending){
   rect(g,381,105,205,110,18,cream,2);key(g,412,176,1.45);txt(g,'在這裏！',515,172,18,red)
  }else{
   let near=nearest()
   for(let p of spots())api.marker(g,p.x,p.top,p.label,p.key===(goal?.key||near?.key))
   if(s.hide&&n>=4&&r!==4){
    rect(g,673,13,167,43,9,cream,1.8)
    if(s.got)txt(g,'找到'+item(),758,41,17)
    else{txt(g,'我的圖',710,41,17);for(let [i,m] of s.dots.entries())scribble(g,m.pen,764+44*i,34,.52)}
   }
  }
  if(s.board){
   paper(g,s,t,cursor)
   if(peep>0)neighbour(g,'dog',778,418,131,t,{react:true,face:-1})
  }else if(peep<0){
   g.fillStyle='#2e3758aa';g.fillRect(0,0,960,540)
   at(g,460,306+sin(t*6)*6,1,()=>{
    path(g,'M-258 24L242 4L168 111L-174 100Z','#b07943',3)
    for(let x=-141;x<=150;x+=70)oval(g,x,57,14,14,navy,3)
    path(g,'M-145 17V-188M-146 -169L-39 -131L-146 -91Z','#2d273b',5)
    path(g,'M-137 -145L-90 -123M-89 -148L-132 -121',null,6,cream)
    api.kid(g,1,6,173,1,0,'grin')
    path(g,'M-86 -146Q-39 -155 -26 -184Q8 -219 38 -182L82 -145L64 -123L-77 -119Z','#352d38',3)
    oval(g,1,-160,15,13,cream);oval(g,-5,-160,3,4,ink);oval(g,6,-160,3,4,ink)
    icon(g,2,68,-47,1,t)
   })
  }
  if(flash>0)rect(g,0,0,960,540,0,'rgba(255,247,218,'+flash*2+')')
 }
 return {
  get environment(){return ['room','dining','gate','room','entry'][s.room]},get scene(){return s.n},get title(){return names[s.n]},get task(){return task()},get hint(){return hint()},
  get action(){return s.ending?'出門':s.board?'畫圖':nearest()?.label||'查看'},
  get inputOwner(){return s.board?'map':'floor'},
  get byPad(){return s.x<170||s.x>790},
  snapshot(){return structuredClone(s)},tick,draw,tap,
  act(){
   if(s.ending){s.ending=.01;return}
   if(s.board){boardMenu();return}
   let p=nearest();if(!p)return
   if(hypot(p.x-s.x,p.y-s.y)<76)use(p.key)
   else goal=p
  },
  drag(x,y){
   if(!s.board||!drag||hypot(x-drag.x,y-drag.y)<9&&!drag.moved)return
   if(!drag.moved){s.line=[[drag.x,drag.y]];drag.moved=true;api.fx('pencil')}
   if(s.line.length<240)s.line.push([Math.round(clamp(x,142,797)),Math.round(clamp(y,123,370))])
  },
  release(cancelled){
   if(!drag)return
   const d=drag;drag=null
   if(cancelled){s.line=d.old;return}
   if(!d.moved)stamp(d.r)
   else api.say('路線畫好了。點一下房間，標出寶藏。',2.2)
  }
 }
}
