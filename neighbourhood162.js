// V16.2 — original interactive interludes and linked neighbourhood.
// Reuses the project's existing scenic plates and animation system. No new
// show footage, dialogue recordings or soundtrack files are embedded.
import {Walker} from './move.js'
import {drawKid,Acting} from './shin.js'
import {neighbour} from './neighbours.js'
import {prop} from './propsC.js'
import {Water} from './water.js'
import {hasStory,storyInterlude} from './story163.js'

const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.35)
const ink='#493c37',paper='#fff8e5',dark='#293c44',green='#527f68',amber='#d89446'
const names={room:'客廳',entry:'玄關',gate:'家門前',lane:'住宅街',alley:'後巷',estate:'豆腐檔',market:'菜檔',cafe:'露天茶座',works:'工程路段',park:'公園'}
const links={room:['entry'],entry:['room','gate'],gate:['entry','lane','park'],lane:['gate','alley','estate'],alley:['lane','estate'],estate:['alley','lane','market'],market:['estate','cafe'],cafe:['market','works'],works:['cafe','park'],park:['works','gate']}
const spots={
 room:{x:425,y:390,npc:null,caption:'矮桌'},entry:{x:420,y:456,npc:null,caption:'鞋櫃'},
 gate:{x:210,y:386,npc:'dog',caption:'小狗'},lane:{x:590,y:385,npc:'lady',caption:'街坊'},
 alley:{x:320,y:405,npc:'aunt',caption:'街坊'},estate:{x:530,y:402,npc:'vendor',caption:'小販'},
 market:{x:560,y:393,npc:'kazama',caption:'朋友'},cafe:{x:380,y:394,npc:'man',caption:'客人'},
 works:{x:460,y:430,npc:'lady',caption:'街坊'},park:{x:610,y:407,npc:'dog',caption:'小狗'}
}
const notes={room:'今天的差事已經完成。',entry:'鞋子要擺好才不會絆倒人。',gate:'門口的狗狗也想出去散步。',lane:'紅色信箱旁有一條較寬的街。',alley:'晾衣服的方向可以幫你認路。',estate:'小販正在整理空盆。',market:'別擋着別人買菜。',cafe:'坐一會兒，看看其他人在做甚麼。',works:'聽清楚提示，才走到前面。',park:'原來公園可以兜回家門前。'}
const rules={
 outbound:{title:'追蹤小販',start:'gate',required:['bell','memory'],zones:['gate','lane','alley','estate'],finish:'lane',carry:'empty'},
 return162:{title:'豆腐的回程',start:'estate',required:['balance'],zones:['estate','alley','lane','gate'],finish:'lane',carry:'full'},
 market162:{title:'菜檔小插曲',start:'market',required:['market'],zones:['market','estate','cafe'],finish:'market',carry:'full'},
 cafe162:{title:'茶座的笑話',start:'cafe',required:['story'],zones:['cafe','market'],finish:'cafe',carry:'full'},
 works162:{title:'路面有變',start:'works',required:['plan'],zones:['works','cafe','park'],finish:'works',carry:'full'},
 park162:{title:'公園小挑戰',start:'park',required:['ball'],zones:['park','gate'],finish:'park',carry:'full'},
 wander:{title:'自由探索',start:'room',required:[],zones:Object.keys(names),finish:'room',carry:''}
}
const goals={bell:'在住宅街辨認車鈴',memory:'在後巷記住地標',balance:'在豆腐檔試捧穩藍盆',directions:'在後巷找回正確路向',market:'幫朋友截住滾動的南瓜',story:'在茶座觀察客人',plan:'沿工程路段找安全空位',ball:'與小狗玩腳下傳球'}
const taskZone={bell:'lane',memory:'alley',balance:'estate',directions:'alley',market:'market',story:'cafe',plan:'works',ball:'park'}
const freeActivities={lane:'bell',alley:'memory',estate:'balance',market:'market',cafe:'story',works:'plan',park:'ball'}
function box(g,x,y,w,h,c=paper,stroke=ink,r=14){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()
 if(stroke){g.lineWidth=2;g.strokeStyle=stroke;g.stroke()}
}
function txt(g,s,x,y,size=20,align='left',color=ink,weight=600){
 g.font=weight+' '+size+'px "PingFang HK","Noto Sans CJK HK","Microsoft JhengHei",sans-serif'
 g.fillStyle=color;g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y)
}
function oval(g,x,y,w,h,col,stroke=null){
 g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fillStyle=col;g.fill()
 if(stroke){g.strokeStyle=stroke;g.lineWidth=2;g.stroke()}
}
function btn(g,b,selected=false,muted=false){
 box(g,b.x,b.y,b.w,b.h,selected?'#f6d998':muted?'#ded9c8':paper,selected?'#93643b':ink,12)
 txt(g,b.label,b.x+b.w/2,b.y+b.h/2,b.size||22,'center',ink,700)
}
function hit(b,x,y){return x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h}
const button=(id,label,x,y,w,h=52,size=22)=>({id,label,x,y,w,h,size})
const landmarks=['紅信箱','黃衣服','花盆','木箱','路牌','單車']
const icons=['#c65d4c','#e4b94b','#78a57f','#b48a66','#6d91ae','#c088a2']
const sequences=[[0,2,1],[4,1,3,0],[5,2,0,4],[1,3,5,4,2],[2,0,3,1,5,4]]
const bell=[0,2,1,0,1,2,2,0,1,2]
const produce=['南瓜','番茄','青椒','蘿蔔','洋蔥','粟米']
const orders=[[0,2],[4,1,3],[5,0,4],[2,3,1,5],[1,4,2,0],[3,5,0,2]]
const conversations=[
 ['客人說：「我的茶不夠甜。」','他指着桌上的甚麼？',['糖罐','杯墊','餐牌'],0],
 ['另一位客人說：「今天很熱。」','他最可能想要甚麼？',['熱毛巾','冰水','大衣'],1],
 ['客人把兩杯茶調轉，忘了哪杯是自己的。','哪個辦法最合適？',['兩杯都喝','叫人重買','先問清楚'],2],
 ['客人找不到小匙，望向桌下。','你如何幫忙？',['看看椅旁','敲桌子','把茶倒掉'],0],
 ['有人準備離開，還在找東西。','他應該先檢查甚麼？',['天空','自己的座位','隔壁桌的包'],1],
 ['小朋友準備帶着豆腐走。','哪個動作最穩妥？',['轉身飛跑','單手舉起','雙手托住'],2]]
const boards=[
 {cells:[0,1,5,6,10,11,15,16,17,18,19],blocked:[2,3,7,8,12,13],start:0,end:19},
 {cells:[0,5,10,15,16,17,12,7,8,9,14,19],blocked:[1,2,6,11,13,18],start:0,end:19},
 {cells:[0,1,2,7,8,13,12,11,16,17,18,19],blocked:[3,4,5,6,9,10,14,15],start:0,end:19},
 {cells:[0,1,6,7,12,17,18,19],blocked:[2,3,5,8,10,11,13,14,16],start:0,end:19}
]
const directionQs=[
 ['小販在你面向紅信箱的左邊，回家要轉向紅信箱。','跟着信箱','離開信箱','走回豆腐檔',0],
 ['你走到黃衣服露台，而小販在身後。哪條路可通往住宅街？','回到小販','沿露台旁小巷','一直走向死巷',1],
 ['兩條路都能過，左面有斜坡，右面平坦。你手上有豆腐。','跑下斜坡','閉眼過去','走平坦路',2],
 ['前面有街坊，旁邊有很窄的空位。','慢下來借過','撞開他們','跳過去',0],
 ['辨認回程地標：紅信箱、黃衣服、花盆。你已見過前兩個。','再找信箱','找花盆','回到小販',1],
 ['靠近家門時，盆中的水向前晃。','急轉彎','跑快一點','先減速',2]]
function caption(g,title,sub){
 box(g,125,88,710,345,paper,ink,19)
 txt(g,title,480,121,29,'center',ink,800)
 txt(g,sub,480,156,18,'center','#725f50',500)
}
function progressBar(g,n,total,x=252,y=418,w=456){
 box(g,x,y,w,8,'#dfd5bd',null,4)
 box(g,x,y,Math.max(3,w*clamp(n/total)),8,green,null,4)
}
function tiny(g,s,x,y){txt(g,s,x,y,17,'center','#73584b',500)}
export function makeGame(kind,state=null,r=null){
 let round=Math.max(0, Number(state?.round)||0), phase='ready',timer=0, cursor=0, msg='',highlight=0, mistakes=0, played=0, score=0
 let path=[],selected=[], ballX=0, power=.5, charge=0, aim=480, result=0
 const max={bell:bell.length,memory:sequences.length,market:orders.length,directions:directionQs.length,story:conversations.length,plan:boards.length,ball:9}[kind]||1
 round=clamp(round,0,max)
 const gme={kind,done:false, get progress(){return round/max}, get label(){return phase==='ready'?'開始':phase==='show'?'觀察':kind==='ball'?'踢球':kind==='plan'?'下一格':kind==='memory'||kind==='market'?'選取':'確認'},
  get task(){return goals[kind]||'自由小活動'},get feedback(){return msg},get state(){return {round}},
  get buttons(){return buttons()},
  tick(dt,x,y){
   timer+=dt;played+=dt
   if(phase==='show'){
    const list=kind==='memory'?sequences[round]:kind==='market'?orders[round]:null
    if(kind==='bell'&&timer>=2.8||list&&timer>=list.length*1.0+1.25){phase='input';timer=0;cursor=0;msg=''}
   }else if(phase==='feedback'&&timer>=1.25){
    if(round>=max){gme.done=true;return}
    phase='ready';timer=0;cursor=0;path=[];selected=[];msg=''
   }
   if(phase==='input'){
    if(kind==='ball'){
     if(Math.abs(x)>.12)aim=clamp(aim+x*dt*380,245,715)
     power=.5+.48*Math.sin(timer*2.7)
    } else if(Math.abs(x)>.35&&highlight<=0){cursor=(cursor+(x>0?1:-1)+buttons().length)%buttons().length;highlight=.24}
    else if(Math.abs(y)>.35&&highlight<=0&&kind==='plan'){cursor=clamp(cursor+(y>0?5:-5),0,19);highlight=.24}
   }
   highlight=Math.max(0,highlight-dt)
  },
  answer(){if(phase==='ready')return begin();if(phase==='input'){if(kind==='ball')return kick();const b=buttons()[cursor];if(b)choose(b.id)}},
  tap(x,y){if(phase==='ready'){begin();return}if(phase!=='input')return;if(kind==='ball'){aim=clamp(x,245,715);kick();return}const b=buttons().find(b=>hit(b,x,y));if(b)choose(b.id)},
  render:render
 }
 if(round>=max){gme.done=true;return gme}
 function begin(){phase=['bell','memory'].includes(kind)?'show':'input';timer=0;msg='';selected=[];path=[boards[round]?.start??0];score=0;cursor=0;aim=480;ballX=0;if(kind==='bell')r?.cue('bell',0,(bell[round]-1)*.7)}
 function pass(text){round++;phase='feedback';timer=0;msg=text}
 function retry(text){mistakes++;msg=text;timer=0}
 function choose(id){
  const n=Number(id)
  if(kind==='bell'){if(n===bell[round])pass('方向正確！');else retry('再看看車鈴出現的位置。')}
  if(kind==='memory'||kind==='market'){
   const list=kind==='memory'?sequences[round]:orders[round]
   if(kind==='memory'?n===list[selected.length]:list.includes(n)&&!selected.includes(n)){
    selected.push(n);msg='';if(selected.length===list.length)pass('記得一清二楚！')
   }else if(kind==='market'){msg=selected.includes(n)?'這件貨品已經選了。':'這件貨品不在貨單上。'}else{selected=[];phase='show';timer=0;msg='再觀察一次，不用趕。'}
  }
  if(kind==='directions'||kind==='story'){
   const q=kind==='directions'?directionQs[round]:conversations[round]
   const ok=kind==='directions'?q[4]:q[3]
   if(kind==='story'){pass(n===ok?'客人笑着點頭。':'客人愣了一下，忍不住笑了。');r?.sound('chuckle')}
   else if(n===ok)pass('選對了！')
   else retry('想想剛才聽到的線索，再試。')
  }
  if(kind==='plan'){
   const q=boards[round],last=path.at(-1)
   if(n===path.at(-2)){path.pop();msg='可以改道';return}
   if(n===last)return
   if(Math.abs(n%5-last%5)+Math.abs(Math.floor(n/5)-Math.floor(last/5))!==1){retry('只能沿相鄰格行走。');return}
   if(q.blocked.includes(n)){retry('這格有工程，繞開吧。');return}
   path.push(n);msg=''
   if(n===q.end)pass('路線通了！')
  }
 }
 function kick(){
  const target=480+205*Math.sin(timer*1.15+round*.85)
  const delta=Math.abs(aim-target),force=Math.abs(power-.55)
  if(delta<72&&force<.31){result=1;pass('好球！')}
  else{result=-1;retry('等力度合適，再把球踢向空位。')}
 }
 function buttons(){
  if(phase!=='input')return []
  if(kind==='bell')return ['左面','中間','右面'].map((s,i)=>button(i,s,220+i*175,278,165,62))
  if(kind==='memory'||kind==='market')return (kind==='memory'?landmarks:produce).map((s,i)=>button(i,s,191+(i%3)*194,205+Math.floor(i/3)*79,184,68))
  if(kind==='story'||kind==='directions'){
   const q=kind==='story'?conversations[round]:directionQs[round],opts=kind==='story'?q[2]:q.slice(1,4)
   return opts.map((s,i)=>button(i,s,208,246+i*50,544,45,20))
  }
  if(kind==='plan')return Array.from({length:20},(_,i)=>button(i,'',280+(i%5)*80,175+Math.floor(i/5)*51,75,46))
  return []
 }
 function render(g){
  if(gme.done)return
  caption(g,goals[kind],round<max?'第 '+(round+1)+' / '+max+' 關':'完成')
  if(phase==='ready'){
   const tips={bell:'先看車鈴從哪邊響起，然後選出方向。',memory:'記住依次出現的地標，再按相同次序。',market:'按照貨單指認貨品，不用放下藍盆。',directions:'看清街景線索，選擇最合適的走法。',story:'聽一段對話，再做出自然反應。',plan:'從入口逐格鋪出一條安全路線。',ball:'移動準星，力度適中時把球踢進空位。'}
   txt(g,tips[kind],480,239,22,'center')
   btn(g,button('start','開始',355,290,250,67),true);tiny(g,'按互動鍵或點擊開始',480,379)
  }else if(phase==='show'){
   if(kind==='bell'){
    const x=270+bell[round]*210
    for(let i=0;i<3;i++)box(g,210+i*180,198,165,124,'#e0e8de',null,15)
    const a=.7+.3*Math.sin(timer*8)
    oval(g,x,258,29*a,29*a,amber,ink)
    for(let i=1;i<=3;i++){g.strokeStyle='#b88a4b';g.lineWidth=3;g.beginPath();g.arc(x,258,28+i*10,-1.1,1.1);g.stroke();g.beginPath();g.arc(x,258,28+i*10,2.04,4.24);g.stroke()}
    txt(g,'叮！',x,200,28,'center',dark)
   }else{
    const list=kind==='memory'?sequences[round]:orders[round]
    const i=Math.min(list.length-1,Math.floor(timer)),n=list[i]
    box(g,364,194,232,130,icons[n],ink,16);txt(g,(kind==='memory'?landmarks:produce)[n],480,259,37,'center','#fff',800)
    txt(g,(i+1)+' / '+list.length,480,350,22,'center')
   }
  }else if(phase==='feedback'){
   txt(g,msg,480,242,34,'center',green,800)
   tiny(g,round===max?'全部完成':'繼續下一關',480,310)
  }else if(kind==='ball'){
   const target=480+205*Math.sin(timer*1.15+round*.85)
   box(g,215,200,530,92,'#c1d1af',null,14);box(g,target-57,207,114,77,'#7ca18b',green,10)
   oval(g,aim,285,13,13,'#f8f6e4',ink);g.strokeStyle=ink;g.lineWidth=3;g.beginPath();g.moveTo(aim,285);g.lineTo(aim,229);g.stroke()
   box(g,263,329,434,22,'#e4d4af',ink,7);box(g,366,331,230,18,'#86ad87',null,5)
   oval(g,263+434*power,340,8,18,'#b65c46',ink)
   tiny(g,'點目標或用控制桿瞄準；按互動踢球',480,383)
  }else if(kind==='plan'){
   const q=boards[round]
   for(const b of buttons()){
    const i=Number(b.id);box(g,b.x,b.y,b.w,b.h,q.blocked.includes(i)?'#bc8d78':path.includes(i)?'#80ac8c':'#e9dfc5',i===cursor?dark:'#c6b59e',7)
    if(i===q.start||i===q.end)txt(g,i===q.start?'入口':'出口',b.x+b.w/2,b.y+23,17,'center')
    else if(q.blocked.includes(i))txt(g,'×',b.x+b.w/2,b.y+23,25,'center','#fff4dc')
   }
   tiny(g,'選擇相鄰格，亦可按上一格退回',480,392)
  }else{
   if(kind==='directions'||kind==='story'){
    const q=kind==='story'?conversations[round]:directionQs[round]
    txt(g,q[0],480,187,20,'center',ink)
    if(kind==='story')txt(g,q[1],480,217,18,'center')
    else tiny(g,'哪個選擇比較好？',480,218)
   }
   if(kind==='market')tiny(g,'貨單：'+orders[round].map(i=>produce[i]).join('、')+'　已選 '+selected.length+'/'+orders[round].length,480,185)
   if(kind==='memory')tiny(g,'已選 '+selected.length+' / '+sequences[round].length,480,185)
   for(const b of buttons())btn(g,b,Number(b.id)===cursor||selected.includes(Number(b.id)))
  }
  if(msg&&phase==='input')tiny(g,msg,480,404)
  progressBar(g,round,max)
 }
 return gme
}

// An outing consists of real navigable plates; each has its own exits, NPC
// reaction and activity. Unvisited areas remain accessible and the story
// resumes at the exact joint, not by restarting a scene.
export function neighbourhood(r,kind,save){
 const rule=kind==='wander'?{...rules.wander,carry:r.step==='free'?'':r.carry==='full'?'full':r.carry==='empty'?'empty':''}:rules[kind], permitted=new Set(Object.keys(names))
 const done=new Set((save?.done||[]).filter(x=>Object.hasOwn(goals,x)))
 const visited=new Set((save?.visited||[]).filter(x=>permitted.has(x)))
 const attempts=save?.attempts&&typeof save.attempts==='object'?{...save.attempts}:{}
 let zone=permitted.has(save?.zone)?save.zone:rule.start
 let p,a,water=new Water(),xTarget=null,t=0,stepAt=0,sub='',subAt=0,map=false,menuCursor=0,menuGate=0
 let game=null,world=null,gameId='',pending='',balance=null,finish=false,scoreAt=0,scorePart=0
 const daily=[['second',8.2],['third',11.67],['retort',1.07],['cafe',12.78]]
 function classic(){const [id,len]=daily[scorePart++%daily.length];r.audio.phrase?.(id);scoreAt=t+len+1.4}
 const sceneButtons=()=>links[zone].filter(x=>permitted.has(x)).map((z,i)=>button(z,names[z],165+i*202,449,190,48,19))
 const ready=()=>rule.required.every(x=>done.has(x))
 const active=()=>kind==='wander'?(zone==='park'?'ball':undefined):rule.required.find(x=>taskZone[x]===zone&&!done.has(x))||(!rule.required.includes(freeActivities[zone])&&!done.has(freeActivities[zone])&&(rule.carry==='full'||freeActivities[zone]!=='balance')?freeActivities[zone]:undefined)
 const assets=r.assets
 function say(s){sub=s;subAt=t+3.5}
 function open(z,initial=false){
  zone=z;visited.add(z);water.reset();map=false;menuCursor=0;pending='';balance=null
  const s=spots[z],entry=z==='entry',room=z==='room'
  p=new Walker(zone==='gate'?700:zone==='room'?285:zone==='lane'?200:150,entry?456:430,entry?[210,395,850,497]:room?[85,335,862,506]:[65,350,900,458])
  a=new Acting(1);r.audio.environment?.(z);if(initial)classic()
  if(!initial){r.sound('door');say(names[z]+' · '+notes[z])}
 }
 open(zone,true)
 if(save?.game&&save.game===active())start(save.game,save.gameState)
 function start(id,state){
  state=state||attempts[id];gameId=id;map=false;pending='';p.stop()
  if(id==='balance'){
   balance={at:clamp(Number(state?.at)||0,0,7),holds:0,settled:0,age:0,route:[{x:740,y:420},{x:435,y:365},{x:135,y:442},{x:760,y:442},{x:400,y:367},{x:145,y:410},{x:700,y:380},{x:520,y:445}],drips:0}
   water.reset();say('沿地上的圓圈走，停步讓水面回穩。');return
  }
  if(kind==='wander'&&id==='ball'&&hasStory(id)){world=storyInterlude(id,r,p,state);return}
  game=makeGame(id,state,r)
 }
 function finishTask(id){
  done.add(id);delete attempts[id];game=null;world=null;gameId='';balance=null;r.audio.phrase?.('winLap');scoreAt=t+3;r.sound('chuckle');say('完成：'+goals[id]);r.save()
 }
 function interact(){
  const id=active()
  if(id&&(!done.has(id)||kind==='wander'))start(id)
  else{r.sound('click');say(notes[zone])}
 }
 function headAction(){
  if(map){map=false;return}
  if(world){world.answer();return}
  if(game){game.answer();return}
  if(balance){const q=balance.route[balance.at];if(q)p.target(q.x,q.y);return}
  if(pending){pending='';p.stop();return}
  const s=spots[zone];if(dist(p,s)<55)interact()
  else{p.target(s.x,s.y);pending='npc'}
 }
 const mapNodes={room:[190,200],entry:[319,200],gate:[448,200],lane:[577,200],alley:[706,200],estate:[706,278],market:[577,350],cafe:[448,350],works:[319,350],park:[190,350]}
 const mapBtns=()=>Object.entries(mapNodes).filter(([z])=>permitted.has(z)).map(([z,[x,y]])=>button(z,names[z],x-58,y-22,116,44,17))
 const endBtn=()=>button('finish',kind==='wander'?(r.step==='free'?'回到客廳':'返回故事'):'繼續故事',742,81,190,46,19)
 const infoBtn=()=>button('map','街區地圖',28,81,154,46,19)
 const closeBtn=()=>button('close','返回散步',718,378,105,40,16)
 const skipBtn=()=>button('skip','稍後再玩',698,431,138,43,17)
 const mini={
  get p(){return p},get h(){return 135+(p.y-350)*.37},get progress(){return rule.required.length?rule.required.filter(x=>done.has(x)).length/rule.required.length:visited.size/permitted.size},
  get label(){return map?'返回':world?world.label:game?game.label:balance?'下一點':active()?'互動':'看看'},
  get isOuting(){return true},get inGame(){return !!game||!!world||!!balance},get storyEvent(){return world},get task(){if(map)return '地圖：相鄰地點可通行';if(world)return world.task;if(game)return game.task;if(balance)return '穩穩走到標記，停步等水面回穩';if(ready())return kind==='wander'?'自由散步，隨時返回原處':'到'+names[rule.finish]+'繼續故事，或先探索其他地方';return rule.required.filter(x=>!done.has(x)).map(x=>goals[x]).join('　／　')},
  get sub(){return t<subAt?sub:world?.sub||''},
  get scoreKind(){return gameId||zone},
  get zone(){return zone},get canFinish(){return ready()},
  save:()=>({zone,done:[...done],visited:[...visited],attempts,game:gameId,gameState:world?.state||game?.state||(balance?{at:balance.at}:null)}),
  answer:headAction,
  navigate(key){
   if(key==='KeyF'&&!game&&!world&&!balance){map=!map;p.stop();return true}
   if(key==='KeyQ'&&!game&&!world&&!balance&&!map){this.tap(820,100);return true}
   if(key==='KeyX'&&(game||world||balance)){this.tap(760,450);return true}
   const num=/^Digit([1-3])$/.exec(key)
   if(num&&!game&&!world&&!balance&&!map){const b=sceneButtons()[Number(num[1])-1];if(b)this.tap(b.x+10,b.y+10);return true}
   return false
  },
  tap(x,y){
   if(world){if(hit(skipBtn(),x,y)){attempts[gameId]=world.state;world=null;gameId='';say('已保留進度，稍後可以再來。');r.save();return}world.tap(x,y);return}
   if(game){if(hit(skipBtn(),x,y)){attempts[gameId]=game.state;game=null;gameId='';say('已保留小活動進度，稍後可以再來。');r.save();return}game.tap(x,y);return}
   if(balance){if(hit(skipBtn(),x,y)){attempts[gameId]={at:balance.at};balance=null;gameId='';say('已保留小活動進度，稍後可以再來。');r.save();return}p.target(x,y);return}
   if(map){
    if(hit(closeBtn(),x,y)){map=false;return}
    const b=mapBtns().find(v=>hit(v,x,y));if(b){
     if(b.id===zone){map=false;return}
     if(links[zone].includes(b.id))open(b.id)
     else say('沿相鄰街道前往這裏。')
    }return
   }
   if(hit(infoBtn(),x,y)){map=true;p.stop();return}
   if(hit(endBtn(),x,y)){if(ready()&&(zone===rule.finish||kind==='wander'))finish=true;else if(ready())say('請先走到'+names[rule.finish]);else say('先完成本段街區任務，再繼續。');return}
   const b=sceneButtons().find(b=>hit(b,x,y));if(b){open(b.id);r.save();return}
   const s=spots[zone]
   if(Math.abs(x-s.x)<105&&Math.abs(y-(s.y-85))<130){p.target(s.x,s.y);pending='npc';return}
   if(kind==='wander'&&y<320){say(notes[zone]);r.sound('click');return}
   p.target(x,y);pending=''
  },
  tick(dt,x=0,y=0){
   t+=dt;menuGate=Math.max(0,menuGate-dt)
   if(finish)return true
   if(t>=scoreAt)classic()
   if(map){if(Math.abs(x)>.35&&menuGate<=0){const adj=links[zone].filter(z=>permitted.has(z));if(adj.length)open(adj[x<0?0:adj.length-1]);menuGate=.3}return false}
   if(game){game.tick(dt,x,y);if(game.done)finishTask(gameId);return false}
   const travel=p.tick(dt,x,y,rule.carry==='full'?205:330)
   if(a.update(dt,p,travel,this.h,1)&&t-stepAt>.13){stepAt=t;r.sound(zone==='room'?'sock':'step')}
   if(manual(x,y))pending=''
   if(rule.carry==='full'||balance){const state=water.tick(dt,p,true);if(state==='spill'){say('水晃得太厲害，先停步。');p.stop();pending=''}else if(state==='drip')say('慢一點，保持盆內平衡。')}
   if(world){if(world.tick(dt))finishTask(gameId);return false}
   if(balance){
    const q=balance.route[balance.at];balance.age+=dt
    if(q&&dist(p,q)<42&&p.speed<30&&water.danger<.35){
     balance.settled+=dt
     if(balance.settled>=.8){balance.at++;balance.settled=0;r.sound('click');if(balance.at>=balance.route.length){finishTask('balance');return false}say('水面穩了，去下一個位置。')}
    }else balance.settled=0
    return false
   }
   if(pending==='npc'&&!p.goal){pending='';if(dist(p,spots[zone])<70)interact()}
   return false
  },
  render(g){
   const plate=assets[zone==='room'?'bg':zone]
   if(plate)g.drawImage(plate,0,0,960,540);else{g.fillStyle='#e5d6b4';g.fillRect(0,0,960,540)}
   const s=spots[zone],h=this.h
   const people=[]
   if(s.npc)people.push([s.y,()=>{oval(g,s.x,s.y,35,9,'#44393633');neighbour(g,s.npc,s.x,s.y,s.npc==='dog'?88:s.npc==='vendor'?240:s.npc==='kazama'?155:211,t,{face:p.x<s.x?-1:1,react:dist(p,s)<100,talk:false})}])
   people.push([p.y,()=>{oval(g,p.x,p.y,h*.30,9,'#44393633');drawKid(g,p,a,h,t,{shoes:zone!=='room'&&zone!=='entry',carry:balance?'full':rule.carry,mood:world?.stage==='reaction'?'smile':p.moving?'idle':'impish',look:p.x<s.x?1:-1,slosh:water.level,curd:water.curd,danger:water.danger})}])
   for(const [,paint] of people.sort((a,b)=>a[0]-b[0]))paint()
   if(world){world.render(g);btn(g,skipBtn());return}
   if(balance){
    const q=balance.route[balance.at]
    if(q){oval(g,q.x,q.y,35,13,'#f5d277aa',ink);txt(g,String(balance.at+1),q.x,q.y-25,25,'center',dark,800)}
    box(g,260,73,440,65,paper,ink,12);txt(g,'捧穩豆腐　'+(balance.at+1)+' / '+balance.route.length,480,94,22,'center')
    progressBar(g,balance.at+Math.min(1,balance.settled/.8),balance.route.length,280,120,400)
    btn(g,skipBtn());return
   }
   if(game){g.fillStyle='#29282b53';g.fillRect(0,0,960,540);game.render(g);btn(g,skipBtn());return}
   btn(g,infoBtn());btn(g,endBtn(),ready()&&(zone===rule.finish||kind==='wander'),!ready())
   box(g,315,73,330,41,paper,ink,13)
   txt(g,names[zone],480,94,23,'center',dark,800)
   const action=active()
   const desc=action&&!done.has(action)?goals[action]:ready()?'可繼續故事，亦可自由探索':this.task
   if(kind!=='wander')txt(g,desc.length>36?desc.slice(0,34)+'…':desc,460,120,17,'center','#685c4f',500)
   if(action&&!done.has(action)&&kind!=='wander'){
    const y=s.y-(s.npc==='dog'?112:s.npc?230:85)
    oval(g,s.x,y+Math.sin(t*6)*3,18,18,'#f5d372',ink);txt(g,'!',s.x,y+Math.sin(t*6)*3,24,'center',dark,800)
   }
   for(const b of sceneButtons())btn(g,b,false)
   if(map){
    g.fillStyle='#252a30a7';g.fillRect(0,0,960,540);caption(g,'街區地圖','亮起的地點可由目前位置直接前往')
    for(const [z,[xx,yy]] of Object.entries(mapNodes))if(permitted.has(z))for(const v of links[z])if(permitted.has(v)){
     const [ex,ey]=mapNodes[v];g.lineWidth=5;g.strokeStyle='#c4b49a';g.beginPath();g.moveTo(xx,yy);g.lineTo(ex,ey);g.stroke()
    }
    for(const b of mapBtns()){
     const target=rule.required.some(id=>taskZone[id]===b.id&&!done.has(id))
     btn(g,b,b.id===zone,!(b.id===zone||links[zone].includes(b.id)))
     if(target){oval(g,b.x+b.w-8,b.y+4,9,9,'#c8793f',ink);txt(g,'!',b.x+b.w-8,b.y+4,13,'center','#fff',800)}
    }
    btn(g,closeBtn())
   }
  }
 }
 function manual(x,y){return Math.hypot(x,y)>.15}
 return mini
}
