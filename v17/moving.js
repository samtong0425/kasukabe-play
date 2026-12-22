// SP17-F. One unbroken cutaway keeps both sides of the doorway in sight.
const {sin,cos,PI,abs,hypot,min,max}=Math
const clamp=(n,a=0,b=1)=>min(b,max(a,n))
const ink='#432d29',skin='#f6c893',pink='#ea5b76',paper='#fff4d6',blue='#6181a4'
const paths=new Map()
function cel(g,d,c,w=1.7,s=ink){
 let p=paths.get(d)
 if(!p){p=new Path2D(d);if(!d.includes('.')&&paths.size<260)paths.set(d,p)}
 if(c){g.fillStyle=c;g.fill(p)}
 if(w){g.lineWidth=w;g.strokeStyle=s;g.stroke(p)}
}
function oval(g,x,y,a,b,c,w=0){
 g.beginPath();g.ellipse(x,y,a,b,0,0,2*PI);g.fillStyle=c;g.fill()
 if(w){g.strokeStyle=ink;g.lineWidth=w;g.stroke()}
}
function at(g,x,y,k,f){g.save();g.translate(x,y);g.scale(k,k);f();g.restore()}
function tag(g,x,y,t,s,c=ink){
 g.font='bold '+s+'px "Noto Sans TC",sans-serif';g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)
}
function shade(g,x,y,w){oval(g,x,y,w,w*.21,'#3d293036')}
function heart(g,x,y,k){
 at(g,x,y,k,()=>cel(g,'M0 -8C-18 -31 -37 -3 0 18C38 -5 15 -31 0 -8Z',pink,1.1,'#bd475a'))
}
export function adult(g,who,x,y,dir,t,pose,walk,chat){
 const dad=who==='dad',mom=who==='mom',her=who==='mi',load=pose==='lift'||pose==='stuck',alone=pose==='stuck'
 const pants=mom?'#f5e8bb':dad?'#9baf9f':her?'#be4e4f':'#526998',top=mom?'#273735':dad?'#ee853c':'#aece60'
 let stride=walk?sin(t*11):0,bend=load?(alone?13:6):0
 shade(g,x,y,42)
 at(g,x,y,dad?1.06:her?.93:1,()=>{
  g.scale(dir,1)
  for(const side of [-1,1]){
   g.save();g.translate(side*(12+bend)+stride*side*18,-max(0,side*stride*9))
   cel(g,'M-9 -8L-6 -15L8 -12Q27 -6 21 -1L-10 0Z','#593f39')
   g.translate(-side*bend,0);g.rotate(-stride*side*.19)
   cel(g,'M-15 -101L13 -98L10 -9L-11 -7L-15 -49Z',pants);g.restore()
  }
  g.translate(alone?1.6*sin(t*28):0,bend-abs(stride*4)+1.3*sin(t*3+x*.01))
  g.rotate(load?.105:pose==='look'?.12:0)
  const arm=(xx,u,v)=>{
   cel(g,'M'+xx+' -144L'+(xx+u)*.54+' '+(v-99)*.5+'L'+u+' '+v,null,17)
   cel(g,'M'+xx+' -144L'+(xx+u)*.54+' '+(v-99)*.5+'L'+u+' '+v,null,13,top)
   oval(g,u,v,8,7,skin,1.4)
  }
  arm(20,load?51:31+stride*20,load?-109:-75)
  cel(g,'M-32 -85L-27 -144Q-25 -163 4 -164Q28 -162 29 -138L34 -87Q11 -78 -32 -85Z',top)
  cel(g,'M-29 -88Q-5 -83 32 -89M-17 -155Q-3 -138 14 -155',null,1.3)
  if(!dad&&!mom)heart(g,5,-119,1)
  at(g,1,-185,1,()=>{
   g.rotate(chat?.052*sin(t*16):pose==='look'?.18:0)
   cel(g,'M-13 15L-12 29Q1 38 12 27L11 11Z',skin)
   if(her)cel(g,'M-30 19Q-45 -33 -5 -37Q40 -43 34 21L11 16L-18 22Z','#873e27')
   if(mom)cel(g,'M-28 28Q-53 37 -46 15L-57 12Q-38 5 -49 -8Q-54 -18 -35 -19L-42 -26Q-31 -23 -22 -36Q-17 -47 -1 -35Q10 -52 24 -38L34 -42L31 -34Q42 -32 37 -17L47 -16Q37 -11 48 7Q52 27 18 25L-1 21Z','#613022')
   cel(g,dad?'M-21 -21L18 -25L23 -5L36 6L26 9L21 33L-11 27L-19 8Q-34 7 -31 -5Q-30 -10 -23 -7Z':mom?'M-24 -8L-15 -19L-5 -15L4 -24L20 -16L32 1L29 10L10 36L-19 11Q-33 10 -29 -4L-24 -3Z':'M-25 -20Q-1 -40 25 -21L26 -4L30 7L5 31L-20 10Q-34 7 -28 -4L-24 -4Z',skin)
   if(mom){
    for(const a of [-6,17]){
     oval(g,a,2,7,10,ink);oval(g,a+.8,2,3.3,5,paper);oval(g,a+1,3,2.1,3.6,ink)
     cel(g,'M'+(a-6)+' -10q6 -6 11 0',null,1.6)
    }
    if(chat)oval(g,9,20,6,4+3*sin(t*18),'#9a4141',1.3)
    else cel(g,'M5 19L12 19',null,1.5)
    return
   }
   if(dad){
    cel(g,'M-24 -1L-32 -23L-26 -24L-32 -32L-18 -31L-17 -37L-7 -33L0 -39L7 -34L23 -34L19 -28L28 -26L19 -20L-10 -19L-14 -5Z','#2b2422')
    cel(g,'M-9 18L-4 22L-2 19L4 23L9 21L15 23L23 17L21 32L-10 27Z','#b88876',0)
    cel(g,'M-6 22L-6 24M1 25V27M8 24V26M16 25L17 27',null,1)
   }else cel(g,her?'M-29 9L-32 -19Q-19 -44 13 -34Q36 -29 32 -3L18 -23L16 -13L7 -23L-12 -11L-20 4Z':'M-25 0L-36 -18L-29 -16L-38 -31L-21 -27L-23 -38L-5 -32L5 -41L9 -32L28 -35L24 -26L36 -22L19 -16L11 -22L3 -15L-7 -19L-15 -7L-17 2Z',her?'#873e27':'#352623')
   const blink=(t+(dad?.9:her?1.5:0))%3.8<.1
   for(const a of [-5,17]){
    if(blink||load)cel(g,'M'+(a-5)+' -1l8 2',null,2)
    else if(her)oval(g,a,0,4.2,6,ink)
    else oval(g,a,0,2.5,3.7,ink)
    cel(g,'M'+(a-6)+' -9q5 '+(alone?6:-5)+' 10 0',null,dad?3:1.6)
   }
   if(chat||load)oval(g,10,14,alone?9:5,chat?4+3*sin(19*t):3,'#a0413b',1.5)
   else cel(g,'M4 12Q9 19 15 12',null,1.6)
   if(alone)cel(g,'M-20 -5Q-33 13 -21 12Q-14 12 -20 -5Z','#a0d8e0')
  })
  if(load)arm(-19,53,-70)
  else if(pose==='point')arm(-21,54,-139+sin(t*5)*4)
  else if(pose==='look')arm(-20,33,-89)
  else arm(-24,-30-stride*23,-78)
 })
}
function carton(g,x,y,k,label='',opened=false){
 shade(g,x,y,54*k)
 at(g,x,y,k,()=>{
  cel(g,'M-47 -59L-24 -76L50 -74L35 -56Z',opened?'#724728':'#efd799')
  cel(g,'M34 -56L50 -74L51 -17L35 -1Z','#b37b45')
  cel(g,'M-47 -59L35 -56L35 -1L-46 -4Z','#dda664')
  cel(g,'M-44 -54L32 -51M-44 -9L31 -6',null,1,'#f8cd95')
  if(opened)cel(g,'M-46 -59L-58 -73L22 -71L35 -56ZM35 -56L50 -74L66 -66L50 -48Z','#ecd391')
  else cel(g,'M-15 -58L6 -75L18 -75L-1 -57L0 -44L-14 -45Z','#fee0a9',.8)
  if(label){
   cel(g,'M-36 -43L21 -42L23 -14L-37 -16Z',paper,1)
   if(label==='heart')heart(g,-7,-28,.68)
   else tag(g,-7,-28,label,16)
  }
 })
}
function toy(g,x,y,k,side){
 at(g,x,y,k,()=>{
  if(side===1){
   cel(g,'M-12 -18L-20 -28L-15 -32L-5 -23L6 -24L17 -33L22 -30L12 -15L14 -2L6 -2L1 -10L-5 -1L-14 -2Z',blue)
   cel(g,'M-7 -38L-13 -52M4 -39L13 -52',null,2)
   oval(g,0,-33,15,14,'#50ab92',1.5)
   for(const a of [-6,7])oval(g,a,-33,5,7,'#e95137',1.4)
   cel(g,'M-9 -20L-26 -15L-30 -19L-9 -23H10L7 -18Z','#df4939')
  }else{
   cel(g,'M-23 -8L-36 -26L-19 -22L-16 -46L-5 -39L8 -54L20 -42L21 -9Z','#9978b2')
   oval(g,0,-20,24,20,'#8abd70',1.9)
   for(const a of [-11,9]){
    oval(g,a,-34,10,12,paper,1.5);oval(g,a+2,-32,3,5,ink)
    oval(g,a,-3,10,4,'#749858',1.6)
   }
   cel(g,'M-19 -19Q-5 -9 18 -18Q-3 2 -19 -19Z','#9c4256')
  }
 })
}
function album(g,x,y,page,k){
 at(g,x,y,k,()=>{
  cel(g,'M-103 -46L-4 -47L100 -51L104 41H-98Z','#be4555')
  cel(g,'M-96 -47Q-38 -58 0 -45Q38 -57 94 -53L98 33Q32 28 2 39Q-33 28 -96 36Z',paper)
  cel(g,'M0 -45L2 39',null,1)
  for(const a of [-47,48]){
   at(g,a,-13,.9,()=>{
    g.rotate(a/900)
    cel(g,'M-41 -29H41V26H-41Z',page===1?'#ffb16d':'#64c8da',1)
    cel(g,'M-40 6L40 0V25H-40Z','#5d92b1',0)
    cel(g,'M-40 16L40 12V25H-40Z','#f5cc88',0)
    oval(g,26,-17,7,7,'#fff7af')
    cel(g,'M-34 17Q-38 -9 -29 -17',null,3)
    cel(g,'M-29 -17L-41 -10Q-39 -20 -30 -21Q-27 -30 -22 -24Q-14 -25 -12 -13Z','#438261',1)
    for(const n of [-1,1]){
     at(g,(page===2?17:8)*n,6,1,()=>{
      cel(g,'M-6 11L-5 -3H4L7 11Z','#b6dc59',1)
      oval(g,0,-7,7,8,skin,1)
      cel(g,'M-8 -6Q-8 -23 8 -14L7 -7L0 -12Z',n===1?ink:'#954827',1)
      cel(g,'M-4 -7q1 -2 2 0 M2 -7q1 -2 2 0 M-1 -5q1 2 2 0',null,.7)
      if(!(a>0&&n===1&&page===1))heart(g,0,5,.24)
     })
    }
   })
  }
  tag(g,1,25,['HAWAII','夕陽','又是我倆'][page],12)
 })
}
function van(g,x,y){
 at(g,x,y,.91,()=>{
  shade(g,13,0,183)
  for(let a of [-110,132]){oval(g,a,-22,29,29,ink);oval(g,a,-22,17,17,'#a7a8a5');oval(g,a,-22,9,9,'#525659')}
  cel(g,'M-193 -43L-194 -182L68 -181L69 -42Z','#fbefd6',2.4)
  cel(g,'M-188 -176H60V-50H-187ZM-180 -52L-181 -173',null,2,'#949892')
  cel(g,'M-192 -71L66 -69V-54H-192Z','#52ab8b',0)
  tag(g,-57,-111,'お引越し',28,'#357964')
  cel(g,'M69 -38V-154L142 -151L172 -87L184 -78L186 -29L159 -28Q131 -80 104 -29L67 -30Z','#84c9ad')
  cel(g,'M81 -142L135 -140L152 -90L81 -91Z','#73a8bd')
  cel(g,'M112 -138L125 -138L92 -93L83 -94Z','#bee4e0',0)
  cel(g,'M80 -76H98V-71H80ZM174 -72L184 -70V-56L174 -57Z',paper)
 })
}
function room(g,door){
 cel(g,'M502 0H960V540H502Z','#f2deaf')
 cel(g,'M501 278L961 282V542H506Z','#deaf76')
 cel(g,'M511 278L965 278L966 303L511 301Z','#8d5535')
 cel(g,'M514 304H966L968 540H514Z','#c7d091')
 cel(g,'M512 310L552 540M834 306L919 540M960 395L529 392M690 392L670 305',null,4,'#698873')
 cel(g,'M523 0V290M952 0V290M516 69H961',null,10,'#a76e41')
 cel(g,'M575 92H804V259H574Z','#b5804c')
 cel(g,'M583 99H796V250H582Z','#a7e0ed')
 cel(g,'M583 173L615 145L665 168L717 131L796 174V248H583Z','#7395b6',0)
 cel(g,'M583 186Q615 153 655 201Q712 171 736 196Q781 152 796 193V249H583Z','#65a578',0)
 cel(g,'M690 96L690 253M582 182H796M582 216H796',null,5,'#765846')
 cel(g,'M557 80L635 81L604 173L623 261L552 263L563 180ZM748 80H816L807 163L826 259H761L780 178Z','#efb684')
 cel(g,'M565 90L577 171L568 244M588 92L596 171M787 98L790 164L799 254',null,2,'#d68c67')
 cel(g,'M849 113L918 112V185L849 186Z',paper)
 tag(g,883,131,'10月',17,'#a94029');tag(g,883,161,'日',24,'#a94029')
 carton(g,907,321,.85,'食器');carton(g,902,258,.76)
 cel(g,'M487 0H526V309L490 328Z','#91572e')
 cel(g,'M497 0H517V310L497 319Z','#c69662')
 at(g,505,326-57*door,1,()=>{
  cel(g,'M-10 -240L26 -232V30L-10 48Z','#a66c42')
  cel(g,'M-6 -235L18 -226V23L-6 36Z','#d29c66')
  oval(g,0,-63,6,5,'#dad4ba',1.4)
 })
 cel(g,'M494 450L527 436V540H494Z','#b47c46')
}
function fridge(g,x,y,tilt){
 shade(g,x+2,y+8,83)
 at(g,x,y,1,()=>{
  g.rotate(tilt)
  cel(g,'M-57 1L-57 -187L35 -184L36 1Z','#d6e6dd',2)
  cel(g,'M37 0L63 -19L62 -200L35 -184Z','#99b2b4')
  cel(g,'M-57 -187L-31 -203L62 -200L35 -184Z','#ecf2d9')
  cel(g,'M-56 -117L36 -116L62 -131M-56 -34L36 -32L62 -46',null,3,'#536573')
  cel(g,'M-50 -175V-141H-44V-174ZM-50 -107V-69H-44V-107ZM-52 -10H30V0H-52Z','#5e727b',1)
  cel(g,'M-32 -190L-19 -187L-16 -166L-29 -165ZM8 -188L20 -187L19 -165L10 -164Z','#dfc78e',.8)
  cel(g,'M-22 -77L15 -93L19 -60L-21 -51Z',paper,1)
  heart(g,-3,-72,.6)
 })
}
const titles=['','星期日的貨車','騰出一個轉角','最急着打開的一箱','兩箱秘密收藏','抬雪櫃的人','一聲尖叫之後']
const names={mi:'蜜琪',yo:'席林',dad:'廣志',mom:'美冴',kid:'小新'}
const moods=['','calm','calm','warm','joke','quiet','quiet']
export default function create(api,save){
 const s={n:1,x:334,y:414,d:1,home:true,receipt:false,yard:false,asked:'',door:false,box:0,
  carried:false,open:0,page:0,spotted:false,first:0,show:0,duet:false,guest:false,
  held:false,px:480,py:395,photo:false,noticed:false,windowToys:false,visit:false,
  lead:false,clear:false,pair:false,lift:0,view:0,final:0,fan:false,called:false,...save}
 let t=0,still=0,walking=false,target=null,voice='',chat=0,last=0,ended=false
 let door=s.door?1:0,tilt=0,flap=0,pushTo=null,bump=0
 const dist=o=>hypot(s.x-o.x,(s.y-o.y)*1.2)
 const say=(k,str,sfx='click')=>{voice=k;chat=2;api.fx(sfx);api.say(str,3.1,names[k])}
 function next(n){s.n=n;api.music(moods[n]);still=0}
 api.music(moods[s.n])
 function cast(){
  const outer=s.open===508,closing=s.n>=5
  let d=[325,336],m=[772,356],y=[621,329],a=[875,350]
  if(s.n===1&&s.asked==='mi'){m=[619,358];y=[417,345]}
  if(s.n===2){d=[305,337];y=[398,334]}
  if(s.n===3){
   d=s.open?[205,343]:[316,343]
   if(s.carried){y=[546,335];m=[707,345]}
   else if(!s.open&&still>9){y=[268,351];m=[411,343]}
   if(s.open){y=[s.spotted?311:outer?409:604,340];m=[outer?624:804,355];a=[outer?722:900,363]}
  }
  if(s.n===4){
   y=[s.show&&!s.duet&&s.first===1?402:s.first&&s.guest&&!s.show&&s.first===1?326:573,346]
   m=[s.show&&!s.duet&&s.first===2?795:s.first&&s.guest&&!s.show&&s.first===2?802:731,340]
   a=[906,320];d=[236,335]
  }
  if(closing){
   d=[190,364];a=[882,349]
   m=[s.n===6?755:s.clear?792:565,342]
   y=[s.n===6&&s.final>.52?(s.called&&t-last<1?556:649):s.pair?404:s.lead?clamp(s.x+62,404,718):s.spotted&&!s.duet?442:711,362]
  }
  return {dad:d,mi:m,yo:y,mom:a}
 }
 const people=cast()
 function task(){
  switch(s.n){
   case 1:return s.home?'門外很嘈，看看誰來了':s.asked?'帶他們到右邊新居的木門':'弄清楚紙箱要送給誰'
   case 2:return s.held?'推到白框內，放手便可離開':!s.box?'挪開門口的空箱':!s.door?'拉開木門，讓兩人通過':'請爸爸試走一次'
   case 3:return s.photo?'兩張相片哪一張少了一顆心？':!s.open?s.carried?'挑個地方，打開心形箱':'看看兩人急着找哪一箱':s.page===0?'和他們一起翻相簿':'留意門外，誰還在搬箱？'
   case 4:return s.display?'讓兩位物主站到同一邊':!s.first?'打開其中一人的收藏箱':!s.show?'拿給另一人看，或打開另一箱':'決定兩件收藏怎樣放'
   case 5:return !s.lead?'叫席林來幫爸爸':!s.pair?'帶席林走到雪櫃右邊':!s.clear?'騰出門邊的空位':!s.lift?'站在旁邊，示意一起抬':'走到想看搬運的位置'
   default:return s.final<2?'誰放開了雪櫃？':s.final<10?'留在街上，或入屋看看':'爸爸還在外面！'
  }
 }
 const watch=[['街上',239,423],['扶門',504,397],['屋內',772,390]]
 function spots(){
  const all=[]
  const add=(x,y,label,run,h=70,priority=true)=>all.push({x,y,label,run,h,priority})
  const actor=(k,label,run,p=true)=>add(people[k][0],people[k][1],label,run,222,p)
  function goOut(){
   s.home=false;s.x=394;s.y=421
   say('dad',s.receipt?'鄰座 101 室？這又不是我們的地址！':'我沒有訂這麼多東西啊！','horn')
  }
  if(s.home){
   add(678,355,s.receipt?'帶單出門':'看看貨車',goOut,172)
   add(236,368,'看送貨單',()=>{s.receipt=true;say('kid','101 室，收件人是……蜜琪和席林？','paper')},73,!s.receipt)
   add(481,330,'從院子繞出',()=>{goOut();s.yard=true;s.asked='yard';say('kid','從兩個箱子中間，看到隔壁的 101 室了！','rustle')},119,false)
   return all
  }
  if(s.n===1){
   const ask=k=>()=>{s.asked=k;say(k,k==='dad'?'簽收？等等！他們住在右邊那扇木門後面。':'新居還未收拾好。先寄放在你們門口吧！',k==='dad'?'paper':'double')}
   if(s.asked)add(506,375,'往新居',()=>{next(2);say('dad','兩個人一起搬，轉角要留闊一點。','wood')},155)
   actor('dad',s.receipt?'遞單給爸爸':'問爸爸',ask('dad'),!s.asked)
   actor('mi','問新鄰居',ask('mi'),!s.asked)
   add(137,352,'看地址',()=>{s.asked='tag';s.receipt=true;say('kid','隔壁 101 室。爸爸，這些箱全是別人的！','paper')},90,!s.asked)
  }
  if(s.n===2){
   if(s.held)return all
   add(s.px,s.py,'推空箱',()=>{
    s.held=true;s.box=0;s.x=s.px-48;s.y=s.py+12;s.d=1;tilt=.4
    say('kid','推着走，或者點地面。到白框裏按放手。','rustle')
   },83,!s.box)
   if(s.box&&!s.tunnel)add(s.box===194?105:786,357,'鑽紙箱',()=>{
    s.x=s.box===194?290:562;s.y=414;s.tunnel=true
    say('kid','隧道通車！只限五歲以下。','whoosh')
   },108,false)
   add(519,316,s.door?'關上木門':'拉開木門',()=>{s.door=!s.door;api.fx(s.door?'wood':'knock')},122,!s.door)
   actor('dad',s.door&&s.box?'示意通過':'叫爸爸停步',()=>{
    if(!s.door||!s.box){say('dad',!s.box?'扁箱還在門檻上，左右都可以推。':'我手上有東西，幫我拉開門。','knock');return}
    next(3);say('yo','最重要那箱呢？我們倆都在上面畫了心！','double')
   },!!s.box&&s.door)
  }
  if(s.n===3){
   if(s.photo)return all
   if(!s.open&&!s.carried)add(675,324,'看看新房',()=>{s.visit=true;say('mi','床還沒搬來，今晚倒有很多箱子可以睡。','rustle')},129,false)
   if(!s.open){
    if(!s.carried){
     add(170,366,'揭開紅印箱',()=>{s.carried=true;say('mi','就是它！可以帶進來，或者在門邊拆。','rustle')})
     add(358,409,'搖一搖',()=>say('kid','叮噹響的，原來是湯匙。','ting'),75,false)
     actor('yo','看他的手勢',()=>say('yo','左邊！有一顆紅心的那箱。','swish'),false)
    }else{
     const open=x=>()=>{s.carried=false;s.open=x;flap=.48;say('mi','我們的夏威夷蜜月相簿！','paper')}
     add(508,385,'門邊開箱',open(508))
     add(713,404,'放在屋裏',open(713))
    }
   }else{
    add(s.open,401,'翻看相簿',()=>{
     if(!s.page){s.page=1;s.photo=true;s.cursor=0;say('mi','兩張相片看似一樣……仔細看看我們的衣服。','paper')}
     else{s.page=s.page===1?2:1;flap=.5;say('mi','這一張的分別？我們換了站位呀。','paper')}
    },84,!s.page)
    if(s.page&&s.open===508&&!s.spotted)actor('yo','提醒席林',()=>{s.spotted=true;say('yo','啊，廣志先生一個人搬？我就來！','snap')},true)
    if(s.page&&s.open===713&&!s.spotted)actor('mi','讓蜜琪翻頁',()=>{
     s.open=508
     say('mi','站在門邊光線真好！席林，你順便看看外面。','paper')
    },false)
   }
   actor('dad',s.page?'幫爸爸找人':'看看爸爸',()=>{
    if(!s.page){say('dad','剛才幫我的人呢？','thud');return}
    next(4);say('dad',s.spotted?'還好叫住了他。這兩箱又寫着誰的名字？':'只剩我一個！這兩箱「私人」又是誰的？','crate')
   },s.page>0)
  }
  if(s.n===4){
   if(s.display){
    const place=(i,x,k)=>add(x,400,(i===1?'人偶':'怪物')+'換邊',()=>{
     s.display[i-1]=1-s.display[i-1]
     if(s.display[0]===s.display[1]){
      s.duet=true
      s.clear=s.display[0]===1&&s.box===194
      s.windowToys=s.display[0]===1
      s.display=null
      next(5);say('dad',s.clear?'兩個都移到窗前，門終於通了。':'兩個都擠在門邊看展覽！誰來幫我？','wood')
     }else say(k,'還是放在一起吧！','click')
    },86)
    place(1,577,'yo');place(2,796,'mi');return all
   }
   const box=(i,x,k)=>add(x,405,s.first===i?'放回收藏':s.first?'一起展示':'看'+names[k]+'的箱',()=>{
    if(s.first===i){s.first=0;s.show=0;s.duet=false;say('kid','蓋好！我甚麼也沒看見。','crate');return}
    if(s.first){s.show=3;s.duet=true;say('yo','這些都是小時候最要好的朋友啊！','bounce');return}
    api.choose(names[k]+'的私人箱',[['掀開蓋子','讓物主自己拿出來'],['拿出來看看','帶給對方欣賞']],v=>{
     s.first=i;s.guest=!v
     say(v?'kid':k,i===1?'有一大箱英雄人偶！':'這隻怪物有三排牙齒！','snap')
    })
   },80,!s.show)
   box(1,342,'yo');box(2,825,'mi')
   if(s.first&&!s.show){
    const k=s.first===1?'mi':'yo'
    actor(k,'給'+names[k]+'看',()=>{s.show=3;say(k,s.first===1?'你還留着人偶？咦，別拿我的怪物出來！':'這些怪物才嚇人吧？我的人偶多可愛！','bop')})
   }
   if(s.show){
    add(586,414,'安排收藏',()=>api.choose('兩位都捨不得丟。',[['分開收好','先讓出轉角'],['排在一起','請兩人一起看展覽']],i=>{
     if(i){s.display=[0,1];say('kid','挪動其中一件，讓兩個玩具站在一起！','click');return}
     s.duet=false;s.clear=s.box===194;next(5)
     say('dad','只差雪櫃了。席林，你在哪裏？','wood')
    }),76)
   }
  }
  if(s.n===5){
   if(!s.lead)actor('yo','請席林幫忙',()=>{s.lead=true;say('yo','帶我到街上吧，我扶右邊。','stepL')})
   else if(!s.pair)add(399,375,'在這裏扶穩',()=>{s.pair=true;say('yo',s.clear?'我準備好了。小新，幫我們喊一二三。':'蜜琪在轉角，先請她退一步。','wood')},130)
   else if(!s.clear){
    actor('mi','請她退一步',()=>{s.clear=true;say('mi','這裏夠闊了吧？','stepR')})
    if(s.duet)add(639,410,'移到窗前',()=>{s.clear=true;s.windowToys=true;say('mi','挪到窗前，光線也好得多！','rustle')})
   }
   else if(!s.lift)add(290,398,'一起抬',()=>{s.lift=.01;say('kid','一、二……三！','squeak')},190)
   else if(s.lift>1.12)watch.forEach(([l,x,y],i)=>add(x,y,l,()=>{
    s.view=i+1;next(6);s.final=.01;say('mi','啊——！席林！快過來！','whistle')
   }))
   if(!s.lift)actor('dad','聽爸爸說',()=>say('dad','小新只需要幫我們看路，雪櫃由大人抬。','knock'),false)
  }
  if(s.n===6&&s.final>=2&&s.final<20){
   const end=()=>{s.final=20;say('dad',s.fan?'謝謝你……但誰來接手？':'喂……我還在這邊呀！','squeak')}
   if(s.final>=10)actor('dad','回看爸爸',end)
   else{
    actor('dad','幫爸爸撥風',()=>{s.fan=true;s.final=10;say('kid','爸爸，你怎麼流這麼多汗？','swish')})
    if(!s.called)actor('yo','叫席林回頭',()=>{s.called=true;last=t;say('yo','我馬上回……蜜琪？你又怎麼了？','whoosh')},false)
    add(793,406,'看看地上',()=>{s.final=10;say('mom','一隻曱甴而已。你們兩個，雪櫃呢？','smack')},70)
   }
  }
  return all
 }
 const nearest=(all=spots())=>all.sort((a,b)=>dist(a)-dist(b))[0]
 const close=()=>{const o=nearest();return o&&dist(o)<83?o:null}
 const best=()=>nearest(spots().filter(o=>o.priority))
 const yTag=o=>max(84,o.y-o.h-19)
 function activate(o){
  if(!o)return
  target=null;still=0;walking=false;s.d=o.x>=s.x?1:-1
  o.run()
 }
 function steer(o){
  if(!o)return
  const off=o.x>=s.x?-49:49
  target={x:o.x+off,y:o.y+12,hit:o};still=0
 }
 function tap(x,y){
  if(s.final>=20)return
  if(s.photo){if(y>120&&y<380&&x>345&&x<910){s.cursor=x>633?1:0;photo()}else if(y>=380)leavePhoto();return}
  if(s.held){
   if(abs(x-s.px)<49&&abs(y-s.py)<60){drop();return}
   if(!s.door&&abs(x-510)<52&&y<271){s.door=true;api.fx('wood');return}
   pushTo={x:clamp(x,170,816),y:clamp(y,319,445)}
   if(x<272&&y<375)pushTo={x:194,y:344}
   else if(x>590&&x<754&&y>269)pushTo={x:655,y:397}
   return
  }
  const score=o=>{
   const dx=abs(o.x-x)
   if(dx<62&&abs(y-yTag(o))<23)return dx*.2
   if(dx>58||y<o.y-o.h-6||y>o.y+20)return 999
   return 14+dx+abs(o.y-o.h*.42-y)*.3
  }
  let o=spots().sort((a,b)=>score(a)-score(b))[0]
  if(o&&score(o)<200){if(dist(o)<85)activate(o);else steer(o);return}
  target={x:clamp(x,65,906),y:clamp(y,318,463)}
 }
 function act(){
  if(s.held){drop();return}
  if(s.photo){photo();return}
  const here=close()
  if(here)activate(here);else steer(best())
 }
 function leavePhoto(){
  s.photo=false;s.page=2;flap=.36;still=0
  say('dad',s.open===508?'席林，趁你還在門口，過來幫個忙！':'坐着看相片真好……誰來接我手上的箱？','paper')
 }
 function photo(){
  if(s.cursor){s.noticed=true;leavePhoto()}
  else if(s.checked)leavePhoto()
  else{s.checked=true;s.cursor=1;say('kid','左邊有兩顆。右邊那件綠衣服呢？','paper')}
 }
 function landing(){
  if(abs(s.px-194)<58&&abs(s.py-344)<33)return 194
  if(abs(s.px-655)<63&&abs(s.py-397)<39)return 655
  return 0
 }
 function drop(){
  s.box=landing();s.held=false;s.clear=s.box===194;tilt=.33;walking=false;pushTo=null
  if(s.box){s.px=s.box;s.py=s.clear?344:397}
  say('dad',s.clear?'靠牆放，兩個人並肩也能過。':s.box?'門前夠闊了，屋裏要讓開一點。':'這裏仍擋路，可以由另一邊再拉回來。','crate')
 }
 function push(dt,x,y){
  bump=max(0,bump-dt)
  const v=137*dt
  if(abs(x)+abs(y)>.15)pushTo=null
  if(pushTo){
   const dx=pushTo.x-s.px,dy=pushTo.y-s.py
   if(abs(dx)<2&&abs(dy)<2){pushTo=null;if(landing())drop();return}
   if(abs(dx)>1.5){x=clamp(dx/v,-1,1);y=0}else{y=clamp(dy/v,-1,1);x=0}
  }
  if(abs(y)>abs(x))x=0;else y=0
  walking=abs(x)+abs(y)>.06
  const blocked=!s.door&&s.px<=484&&s.px+x*v>483
  if(blocked){
   x=0;pushTo=null
   if(!bump){say('dad','木門擋住了！先放手拉開門，或把箱推向左邊。','knock');bump=2.6}
  }
  s.px=clamp(s.px+v*x,170,816);s.py=clamp(s.py+v*y,319,445)
  s.x=s.px-55;s.y=s.py+9;s.d=1
 }
 function tick(dt,x=0,y=0){
  t+=dt;still+=dt;chat=max(0,chat-dt);tilt=max(0,tilt-dt);flap=max(0,flap-dt)
  if(s.lift)s.lift=min(5,s.lift+dt)
  if(s.final&&s.final<4){
   s.final=min(4,s.final+dt)
   if(s.final>=.52&&s.final-dt<.52)api.fx('whoosh')
   if(s.final>=1.86&&s.final-dt<1.86){
    api.fx('smack')
    say('mom',s.view===1?'曱甴已經跑進屋了！':'拿拖鞋來！原來是一隻曱甴！','wood')
   }
  }
  if(s.final>=20){
   s.final+=dt
   if(!ended&&s.final>23.4){
    ended=true
    api.finish(['','街上的爸爸','門裏門外','一隻曱甴'][s.view],
     (s.fan?'小新在旁撥風，':s.called?'席林回頭看了一眼，':s.duet?'兩件收藏終於放在一起，':'大家都在屋內，')+'廣志還在街上獨力撐着雪櫃。')
   }
   return
  }
  door+=(Number(s.door)-door)*min(1,dt*10)
  if(s.held){push(dt,x,y);return}
  if(s.photo){if(abs(x)>.35)s.cursor=x>0?1:0;return}
  let speed=(s.carried?165:218)*dt
  if(abs(x)+abs(y)>.12)target=null
  if(target){
   const dx=target.x-s.x,dy=target.y-s.y
   if(abs(dx)<2&&abs(dy)<2){
    const hit=target.hit;target=null
    if(hit)activate(hit)
   }else if(abs(dx)>1.8){x=clamp(dx/speed,-1,1);y=0}
   else{x=0;y=clamp(dy/(speed*.78),-1,1)}
  }
  if(abs(y)>abs(x))x=0;else y=0
  walking=abs(x)+abs(y)>.01
  if(x)s.d=Math.sign(x)
  if(walking){
   s.x=clamp(s.x+x*speed,60,920);s.y=clamp(s.y+y*speed*.78,312,466)

  }
  for(const [k,v] of Object.entries(cast())){
   const a=people[k],dx=v[0]-a[0],dy=v[1]-a[1],ds=hypot(dx,dy)
   const rate=min(1,dt*(s.final?482:239)/max(.01,ds))
   a[0]+=dx*rate;a[1]+=dy*rate;a[2]=ds>3?Math.sign(dx):0
  }
 }
 function draw(g){
  g.save();g.lineJoin='round';g.lineCap='round'
  const n=s.n,lift=clamp((s.lift-.22)*2),f=s.final,stuck=f>.52
  if(s.home){
   api.bg(g,'entry')
   g.save();g.beginPath();g.rect(594,102,159,220);g.clip();van(g,635,297);g.restore()
   at(g,232,340,1,()=>{
    cel(g,'M-33 -12L19 -21L41 23L-9 38Z',paper)
    tag(g,2,4,'101',16)
    cel(g,'M-4 20L28 13',null,1.8)
   })
   if(t%3<1.3)cel(g,'M781 116l13 -16M788 133l28 -3M782 152l22 12',null,5,'#fce595')
  }else{
   api.bg(g,'gate')
   if(n<5)van(g,n===1?130:28,287)
   if(n===1)carton(g,130,348,1.1,'101')
   room(g,door)
   if(n>=2&&n<5){
    carton(g,69,337,.83);carton(g,77,284,.78,'衣物')
    if(n===2&&!s.held)carton(g,s.px,s.py+sin(tilt*9)*6,.93,'空箱',true)
    if(n===3){
     if(!s.open&&!s.carried)carton(g,170,365,.94,'heart')
     carton(g,355,408,.87,'廚房')
    }
   }
   if(n===5&&!s.clear)carton(g,624,372,.85,'空箱')
   if(n===5&&s.duet){toy(g,s.windowToys?794:603,382,.94,1);toy(g,s.windowToys?852:658,391,.9,2)}
   for(const k of ['mom','mi','yo','dad']){
    const [x,y,w]=people[k],speaking=voice===k&&chat>0
    if(k==='mom'){
     adult(g,k,x,y,-1,t,f>0?'look':'',w,speaking)
     continue
    }
    let face=w||((k==='mi'||k==='yo'&&!s.open)?-1:1)
    if(s.n===4&&s.show)face=k==='yo'?1:k==='mi'?-1:1
    if(n>=5&&k==='yo')face=s.called&&t-last<1?-1:stuck?1:-1
    let pose=s.open&&n===3&&k!=='dad'?'look':n===3&&!s.open&&k!=='dad'||n===2&&k==='dad'||n===4&&s.show?'point':''
    if(n>=5&&k==='dad'&&s.lift)pose=stuck?'stuck':'lift'
    if(k==='yo'&&s.lift&&!stuck)pose='lift'
    adult(g,k,x,y,face,t,pose,w,speaking)
    if(n===3&&k==='dad')carton(g,x+(s.spotted?54:16),y-72,.84,'雜物')
    if(n===4&&s.show&&!s.display&&k!=='dad')toy(g,x+face*32,y-100,1,k==='yo'?1:2)
    if(f&&f<1.75&&k!=='dad')cel(g,'M'+(x+26)+' '+(y-208)+'l12 -18m-6 27l21 -9',null,4,'#fff1ab')
   }
   if(n===3&&s.open){
    album(g,s.open,360,s.page,.91)
    if(flap)at(g,s.open,353,1,()=>{
     g.scale(cos(flap*PI*2),1);cel(g,'M0 -36L75 -47L82 21L0 39Z',paper)
    })
   }
   if(n===4){
    carton(g,342,405,1,'席林',s.first===1||!!s.show)
    if(s.display){
     cel(g,'M529 377L828 378L864 420L517 419Z','#f2b8a4')
     toy(g,577,406,1.44,1);toy(g,796,406,1.45,2)
    }else carton(g,825,405,1,'蜜琪',s.first===2||!!s.show)
    if(s.first&&!s.show&&s.guest){
     const [x,y]=people[s.first===1?'yo':'mi'];toy(g,x-34,y-79,1.1,s.first)
    }
   }
   if(n>=5){
    const q=stuck?min(1,(f-.52)*2):0
    fridge(g,292,372-lift*24+q*9,stuck?.113+sin(t*13)*.012:sin(lift*PI)*.03)
    if(s.lift){
     for(const a of stuck?[-1]:[-1,1]){
      oval(g,292+a*53,300+(a<0?8:0),10,7,skin,1.6)
      cel(g,'M'+(292+a*53)+' 300l'+(-a*7)+' -1',null,1)
     }
    }
    if(f>0){
     const bx=833-max(0,1.82-f)*54+sin(t*13)*3
     if(f<10)at(g,bx,389,1,()=>{
      cel(g,'M-6 -4L-13 -14M-8 -3L-23 -5M-3 3L-14 9M2 4L11 11M4 -2L15 -12M-2 -4L-6 -12',null,1.7)
      oval(g,0,0,10,5,'#5b3325',1.5)
     })
     const down=f>=10?1:clamp((f-1.59)*4)
     at(g,851,261+down*120,1,()=>{
      g.rotate(-.4+down*.66)
      cel(g,'M-37 -13Q-55 0 -37 14L22 13Q38 -1 23 -13Z','#c55056')
      cel(g,'M-26 -14L-4 -13L-5 13L-26 13Z','#ed9b96')
     })
    }
   }
  }
  const height=103+.16*(s.y-315)
  api.kid(g,s.x,s.y,height,s.d,walking?1:0,f&&f<2?'surprise':s.carried?'smile':s.first?'grin':'idle')
  if(s.held){
   g.save()
   for(const [x,y] of [[194,344],[655,397]]){
    g.fillStyle=x===landing()?'#fcef8390':'#fffbd735'
    g.fillRect(x-62,y-53,124,72);g.strokeStyle=paper;g.lineWidth=3
    g.setLineDash([9,6]);g.strokeRect(x-62,y-53,124,72)
   }
   g.restore()
   carton(g,s.px,s.py+sin(t*18)*(walking?1.5:0),.94,'空箱',true)
   oval(g,s.px-40,s.py-38,7,6,skin,1.4)
   api.marker(g,194,249,'靠牆',landing()===194)
   api.marker(g,655,300,'放在屋內',landing()===655)
   if(!s.door)api.marker(g,510,167,'拉開木門')
  }
  if(s.photo){
   g.fillStyle='#46242055';g.fillRect(327,68,633,472)
   album(g,633,276,1,2.85)
   g.strokeStyle='#ffdf61';g.lineWidth=5
   g.strokeRect(s.cursor?651:378,153,238,166)
   api.marker(g,498,123,'左邊',!s.cursor)
   api.marker(g,767,123,'右邊',!!s.cursor)
  }
  if(s.carried)carton(g,s.x+s.d*28,s.y-27,.55,'heart')
  if(n===4&&s.first&&!s.guest&&!s.show)toy(g,s.x+s.d*33,s.y-30,.82,s.first)
  if(s.fan)at(g,s.x-32,s.y-47,1,()=>{
   g.rotate(-.48+sin(t*16)*.73)
   cel(g,'M0 0V-22',null,4);oval(g,0,-34,22,21,paper,1.8);heart(g,1,-33,.79)
  })
  // Where Shin stands decides which half of the joke is revealed first.
  if(f>0&&f<2.6&&s.view!==2){
   const strength=clamp(f*4)*clamp((2.6-f)*1.6)
   g.fillStyle='rgba(50,33,30,'+(.57*strength)+')'
   if(s.view===1)g.fillRect(506,0,454,540)
   else g.fillRect(0,0,506,540)
  }
  if(f>=20){
   g.fillStyle='#4931345b';g.fillRect(500,0,460,540)
   cel(g,'M128 132l-18 -19M121 147l-24 -7M121 161l-20 8',null,5,'#ffea82')
  }
  if(target){oval(g,target.x,target.y,13,5,'#fff3aaa0',1)}
  const near=close()
  for(const o of spots()){
   const active=near?.label===o.label
   if(active||o.priority)api.marker(g,o.x,yTag(o),o.label,active)
   else oval(g,o.x,yTag(o)+sin(4*t)*3,5,5,paper,1.4)
  }
  g.restore()
 }
 return {
  get environment(){return s.home?'entry':s.n<3?'lane':'room'},get scene(){return s.n},get title(){return titles[s.n]},get task(){return task()},
  get action(){return s.held?'放手':s.photo?(s.cursor?'選右邊':'選左邊'):close()?.label||(best()?'走近':'看看')},
  get hint(){
   if(s.held)return '把箱推到左上或右下白框。木門未開便先放手，開門再推。'
   if(s.photo)return '比較兩人的綠衣。點選右邊相片，或按向右再按動作鍵。'
   const o=best()
   if(!o)return s.n===5?'等兩人把雪櫃抬起。':'望向門外，看看誰還扶着雪櫃。'
   return (o.x<480?'往左邊':o.x>550?'往右邊':'走到門口')+'「'+o.label+'」。點一下標記便會走過去。'
  },
  snapshot(){return {...s}},tick,tap,act,draw
 }
}
