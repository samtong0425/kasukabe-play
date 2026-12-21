import {view,renderView,pick} from './views.js'
import {tv} from './crt.js'
import {interiors,roomZone} from './hall.js'
import {Acting,drawKid} from './shin.js'
import {drawMom,loadMom,momPosition} from './mom.js'
import {drawTable,drawRug} from './table.js'
import {Cookie} from './cookie15.js'
import {Floor} from './floor.js'

export const lines={
 ja:['小新，幫我買嚿豆腐呀！','我都騰唔出手呀！','你咁都叫騰唔出手？','你咪又係鬆咗手！'],
 zh:['小新，拜託你幫我去買豆腐！','我現在也很忙。','做這種事不叫很忙！','那你自己還不是走開呢。']
}
export const stamp=[.48,5.32,9.03,13.42]
const lengths={ja:[4.137,2.062,2.903,2.382],zh:[4.255,1.99,1.940,2.189]}
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
// The TV is on a near plane. Panning the view along the room moves
// the foreground faster than the back wall. Taps use this same transform.
const floorView=Object.freeze({cx:480,cy:270,k:1,nearX:0})
function hallView(openness){
 const pan=1-smooth(openness)
 return {cx:480-pan*20,cy:270,k:1+pan*.045,nearX:pan*111}
}
const marks=[
 [3.55,195,440,166],
 [7.63,308,376,211],
 [11.98,230,424,193],
 [17.37,383,314,203]
]
const ramp=(t,start,end,inTime=.19,outTime=.18)=>
 smooth((t-start)/inTime)*smooth((end-t)/outTime)
function between(keys,frame){
 const n=Math.max(0,Math.floor(frame))
 const a=keys[n]??keys.at(-1),b=keys[n+1]??a
 return a+(b-a)*smooth(frame-n)
}
const props=[
 ['door','去走廊',441,194,127,128,383,314,'entry'],
 ['dining','去飯廳',114,210,92,167,91,367,'cloth'],
 ['garden','望出面',887,165,76,144,787,379,'birds'],
 ['books','睇漫畫',583,281,42,52,591,362,'paper'],
 ['vase','睇盆栽',611,193,29,33,610,362,'splash'],
 ['letter','睇信',656,206,21,18,648,383,'paper'],
 ['tea','茶罐',491,363,18,18,474,357,'tea'],
 ['news','睇報紙',517,392,49,18,635,407,'paper'],
 ['fish','數魚仔',698,90,57,46,694,372,'click'],
 ['tv','轉台',891,411,73,92,723,489,'tv'],
 ['clock','睇時間',583,21,35,26,575,363,'click']
]
const extras=[
 ['block','積木',708,445,50,37,684,471,'wooden'],
 ['snack','食餅',154,464,51,30,155,493,'bite'],
 ['orange','拎橙',413,354,33,22,353,380,'pop'],
 ['remote','遙控器',332,401,32,23,273,423,'tv']
]
const objects=props.concat(extras)
const storyProps=objects.filter(o=>o[0]!=='snack')
const outOfHall=['return','返客廳',328,373,0,0,310,378,'cloth']
const outOfDining=['return','返客廳',185,430,0,0,189,438,'cloth']
const quips={dining:['好香呀！係咪開飯喇？','得白飯？我去買豆腐先。'],clock:['仲有幾多分鐘先開飯呀？','個鐘係咪行得特別慢㗎？'],tea:['咦，呢罐係茶葉嚟㗎！','仲以為收埋咗朱古力餅添。'],tv:['咦？今日播緊兔仔台。','靜雞雞熄咗佢先。'],garden:['小白！一陣陪我落街呀！','外面好曬呀……'],books:['頭先睇到邊一頁呢？','睇多一頁就出門口！'],letter:['咦？有封信畀爸爸喎。','銀行又寄信嚟喇！'],vase:['今日到邊個淋花呀？','唔好話畀媽媽知我掂過呀。'],block:['睇吓我間豪宅！','客廳要再大少少。'],orange:['呢個留畀小葵。','唔好碌走呀！'],news:['嘿嘿……原來呢度都有漫畫。','爸爸話睇報紙唔可以催㗎。'],snack:['最後一啖，食完就去。','真係最後一啖喇！'],fish:['一條、兩條……咦，兩條都唔理我！','兩條魚都唔使去買豆腐。'],door:['行過走廊就出到去喇！','我出門……鞋呢？'],mom:['買豆腐呀，記住喇。','我知啦，豆腐呀嘛。']}
function shadow(g,x,y,rx,ry,a){
 g.fillStyle='rgba(77,49,15,'+a+')';g.beginPath();g.ellipse(x,y,rx,ry,0,0,2*Math.PI);g.fill()
}
function garden(g,t){
 // A tiny paper butterfly passing behind the glass.
 const x=875+28*Math.cos(t*.68),y=152+43*Math.sin(t*.86)+4*Math.cos(t*2.1)
 g.save();g.translate(x,y);g.rotate(Math.cos(t*.74)*.9)
 g.fillStyle='#fff9d2';g.strokeStyle='#b99258';g.lineWidth=.7
 const m=1.2+Math.abs(Math.sin(t*9))*3.4
 for(let i of [-1,1]){g.beginPath();g.ellipse(i*m,-1,m,4,i*.43,0,7);g.fill();g.stroke()}
 g.restore()

}
export class Room {
 constructor(bg,audio){
  this.audio=audio;this.bg=bg
  this.reset(true)
 }
 reset(title=false){
  this.cookie?.reset()
  this.title=title
  this.t=0;this.cue=-1;this.p=new Floor(244,409);this.a=new Acting(1)
  this.startedMoving=false;this.selected=null;this.until=0;this.reaction='';this.phrase='';this.tv=1;this.marker=null;this.clicks={};this.gaze=1;this.lastStep=0;this.still=0
  this.openingPan=0;this.reveal=0;this.makeSpace=0;this.fold=0;this.pink=0;this.zone='';this.mx=728;this.my=406;this.dx=0;this.maface=-1
  this.viaRemote=false
  this.free=false;this.used=false;this.bit=false;this.response=0;this.nextMotion=0;this.giggleAt=Infinity;this.lastTune=-10;this.laughAt=Infinity;this.pace=365
  loadMom()
 }
 get h(){return 103+(this.p.y-310)*.39}
 get interactive(){return this.free||this.startedMoving}
 get items(){return this.interactive?(this.chapter?storyProps:objects):props}
 initCookie(save){this.cookie=new Cookie(this,save)}
 get cookieTarget(){return this.cookie?.target}
 get cookieAction(){return this.cookie?.action}
 get cookieBite(){return this.cookie?.bite}
 get cookieHint(){return this.cookie?.hint}
 touchCookie(bite=false){this.cookie?.touch(bite)}
 endCookie(id){this.cookie?.end(id)}
 get who(){
  const d=this.t-stamp[this.cue]
  if(this.cue<0||d<0||d>=lengths[this.audio.language][this.cue])return null
  return [this.cue+1,d]
 }
 get text(){
  const call=this.who
  if(call){
   if(this.cue===0&&call[1]>=(this.audio.language==='ja'?2.58:2.85))return this.audio.language==='zh'?'我現在正在忙嘛！':'媽媽騰唔出手呀！'
   return lines[this.audio.language][this.cue]
  }
  return this.t<this.until?this.phrase:''
 }
 get mom(){
  return ['mom','媽媽',this.mx,this.my-124,75,134,this.mx+(this.p.x>this.mx?69:-85),this.my+44,'cloth']
 }
 get nearest(){
  if(this.zone)return this.zone==='dining'?outOfDining:outOfHall
  let best=null,r=149
  for(const o of [this.mom,...this.items]){
   const d=Math.hypot(this.p.x-o[6],(this.p.y-o[7])*1.2)
   if(d<r){r=d;best=o}
  }
  return best||this.mom
 }
 respond(o){
  this.viaRemote=o[0]==='remote'
  let k=o[0]==='remote'?'tv':o[0]
  if(k==='return'){this.until=0;this.used=true;return}
  if(k==='tv')this.tv=this.tv===1?2:this.tv===2?0:1
  this.reaction=k;this.until=this.t+1.75
  const n=this.clicks[k]||0
  this.phrase=k==='tv'&&this.tv===2?'咦？轉咗做小熊台。':quips[k][k==='tv'?Number(!this.tv):n%2]
  this.clicks[k]=n+1
  this.gaze=k==='mom'?Math.sign(this.mx-this.p.x)||1:k==='tv'?1:(k==='door'||k==='dining')?1:Math.sign(o[2]-this.p.x)||this.a.face
  if(k!=='door'&&k!=='dining')this.audio.fx(o[8]);this.used=true
  this.giggleAt=(k==='news'||k==='books')&&this.free?this.t+.49:Infinity
  if(k==='tv'&&this.free&&!this.tv){
   this.audio.stopMusic?.();this.lastTune=-10
  }
  if(k==='tv'&&this.free&&this.tv&&this.t-this.lastTune>7.56){
   this.audio.fx('reprise');this.lastTune=this.t
  }
 }
 choose(o){
  this.startedMoving=true;this.selected=o;this.until=0
  const ok=this.p.target(o[6],o[7])
  const entry=o[0]==='door'||o[0]==='dining'||o[0]==='return'
  if(!ok||Math.hypot(this.p.x-o[6],this.p.y-o[7])<(entry?3:31)){this.p.stop();this.selected=null;this.respond(o)}
  this.indicate()
 }
 answer(){
  this.used=true
  // The same contextual action can answer her during the first line, without cutting her off.
  if(!this.title&&this.t<5.3){
   this.audio.fx('cloth');this.startedMoving=true;this.p.stop();this.response=this.t+1.38
   this.gaze=Math.sign(this.mx-this.p.x)||1
   return
  }
  this.choose(this.nearest)
 }
 indicate(){
  this.marker=this.p.goal?{...this.p.goal,at:this.t}:null
 }
 tap(x,y){
  if(this.title)return
  const shot=this.shot
  if(shot){
   const hit=pick(shot,x,y,this.free)
   if(hit==='self'){this.answer();return}
   if(hit==='return'){this.choose(outOfDining);return}
   if(hit==='mom'){this.choose(this.mom);return}
   const item=this.items.find(o=>o[0]===hit)
   if(item){this.choose(item);return}
   // A tap away from a prop returns control without accidentally
   // selecting something hidden in the master view.
   this.startedMoving=true;this.until=0;this.p.stop()
   this.selected=null;this.marker=null
   if(hit){this.p.target(hit.x,hit.y);this.indicate()}
   return
  }
  const {cx,cy,k,nearX=0}=this.camera
  x=cx+(x-480)/k;y=cy+(y-270)/k
  const insideMom=Math.abs(x-this.mx)<(y<this.my-185?45:32)&&y>this.my-280&&y<this.my+3
  const item=insideMom?this.mom:this.items.find(o=>{
   const offset=o[0]==='tv'?nearX:0
   return Math.abs(x-o[2]-offset)<o[4]&&Math.abs(y-o[3])<o[5]
  })
  if(!item&&Math.hypot(x-this.p.x,(y-this.p.y+this.h*.5)*.7)<this.h*.36){this.answer();return}
  if(item){this.choose(item[0]===this.zone?this.nearest:item);return}
  this.selected=null;this.until=0;this.startedMoving=true;this.p.target(x,y);this.indicate()
 }
 tick(dt,x=0,y=0){
  this.t+=dt
  const t=this.t
  if(this.title)return
  const crossed=at=>t>=at&&t-dt<at
  const reply=stamp[1]+lengths[this.audio.language||'ja'][1]+.22
  if(!this.catchingUp&&!this.startedMoving&&Math.hypot(x,y)<=.12&&crossed(reply))
   this.audio.phrase?.('retort',t-reply)
  if(!this.catchingUp&&crossed(15.94)&&!this.startedMoving&&Math.hypot(x,y)<=.12){
   this.audio.fx('laugh',t-15.94);this.laughAt=15.94
  }
  if(!this.catchingUp){
   if(!this.startedMoving&&crossed(2.74))this.audio.fx('cloth')
   if(crossed(this.giggleAt)&&this.until>t&&!this.a.walk&&Math.hypot(x,y)<=.12)this.audio.fx('chuckle')
  }
  if(!this.catchingUp&&this.audio.language==='zh'&&crossed(9.15))this.audio.fx('cloth')
  if(t>=20&&!this.free){this.free=true}
  if(Math.hypot(x,y)>.12){
   this.selected=null;this.marker=null;this.startedMoving=true;this.until=0
  }
  if(this.interactive){
   this.reveal=Math.min(1,this.reveal+dt*4.9)
   this.openingPan=Math.min(1,this.openingPan+dt/.60)
  }
  while(this.cue<3&&t>=stamp[this.cue+1]){
   this.cue++;if(!this.catchingUp)this.audio.say(this.cue+1)
  }
  if(!this.bit&&t>1.23){this.bit=true;if(!this.startedMoving&&!this.catchingUp)this.audio.fx('bite')}
  // If left to play out, he tiptoes away from the cushion and round the tea table.
  // Touch, tap or key movement takes ownership for the remainder of this take.
  if(!this.startedMoving){
   const next=marks[this.nextMotion]
   if(next&&t>=next[0]){
    if(next[1]===383){
     // Round the corner once, then face into the corridor without a
     // stop-start at each mark. Manual play still owns the full speed range.
     this.p.follow([{x:312,y:375},{x:359,y:350},{x:376,y:345},{x:383,y:314}])
    }else this.p.target(next[1],next[2])
    this.pace=next[3]
    this.nextMotion++
   }
  }
  const walk=this.p.tick(dt,x,y,this.startedMoving?365:this.pace)
  this.cookie?.tick(dt,walk>0||!!this.p.goal)
  const zone=roomZone(this.p)
  const nearHall=this.p.x>=313&&this.p.x<=466&&this.p.y<=376
  const nearDining=this.p.x<172&&this.p.y<420
  this.fold=Math.max(0,Math.min(1,this.fold+dt*(nearHall?3.2:-2.1)))
  this.pink=Math.max(0,Math.min(1,this.pink+dt*(nearDining?3.1:-1.8)))
  if(zone!==this.zone&&zone&&!this.catchingUp)this.audio.fx(zone==='door'?'entry':'cloth')
  this.zone=zone
  if(!this.catchingUp)this.audio.environment?.(zone||'room')
  if(this.selected&&!this.p.goal){this.respond(this.selected);this.selected=null}
  this.still=walk>0?0:this.still+dt
  const old=this.mx
  // Leave space in front of the screen as he comes over to turn the dial.
  const bySet=this.free&&(this.selected?.[0]==='tv'||(this.p.x>677&&this.p.y>432))
  this.makeSpace=Math.max(0,Math.min(1,this.makeSpace+dt*(bySet?1.24:-1.05)))
  const mp=momPosition(t,this.makeSpace)
  this.mx=mp.x;this.my=mp.y
  this.dx=(this.mx-old)/dt
  if(Math.abs(this.mx-this.p.x)>44)this.maface=this.mx>this.p.x?-1:1
  const watch=this.mx>this.p.x?1:-1
  let face=0
  if(this.until>t)face=this.gaze
  else if(!this.startedMoving&&((t>=3.45&&t<3.57)||(t>11.88&&t<12)))face=-1
  else if((this.still>.18&&t<17.31&&t>=2.05)||this.response>t)face=watch
  else if(!this.startedMoving&&t>18.85)face=1
  else if(!this.startedMoving&&t<2.05)face=1
  else if(this.still>2.4&&t>20)face=watch
  face=this.cookie?.facing||face
  if(this.a.update(dt,this.p,walk,this.h,face)&&t-this.lastStep>.088){
   if(!this.catchingUp)this.audio.fx(zone?'step':'sock');this.lastStep=t
  }
 }
 mouth(who){
  const q=this.who
  const j=this.audio.language==='ja'
  if(who==='mom'&&q){
   const [line,d]=q
   if(line===1&&((j&&((d>1.25&&d<1.43)||d>3.98))||(!j&&((d>.72&&d<.97)||(d>2.63&&d<2.88)||d>4.08))))return 0
   if(line===3){
    if(j&&((d>1.04&&d<1.13)||(d>2&&d<2.08)||d>2.74))return 0
    if(!j&&(d<.11||(d>.74&&d<.83)||(d>1.34&&d<1.47)||d>1.74))return 0
    if(j&&d>=2.60)return .18
   }
  }
  if(this.audio.speaker===who)return this.audio.mouth
  return (q&&(q[0]%2?'mom':'shin')===who)?this.audio.lip?.(...q)||0:0
 }
 pose(){
  const t=this.t
  let mood='idle',gesture='',tilt=0,look=0
  if(this.title){
   gesture=t%6>3.65?'snack':'';mood=t%6>2.1&&t%6<3.55?'idle':'impish';tilt=-.038;look=t%6>4.8?0:1
  }else if(t<2.1){
   gesture=t<1.02?'snack':'bite';mood=t>1.16&&t<1.82?'smile':'idle';look=t>1.65?-1:1
  }else if(t<3.7){
   gesture=t<2.74?'bite':'hide';mood=t<2.34?'wow':t<2.99?'idle':'impish';tilt=t<2.7?-.08:0;look=t<2.93?1:0
  }else if(t<5.32){
   gesture=t<4.75?'hide':'thinking';tilt=t<4.6?-.145:0
  }else if(t<7.62){
   mood=t<6.28?'idle':'impish';gesture='spread';tilt=-.075;look=t<5.92?1:t<6.58?0:1
  }else if(t<9.7){
   mood='idle';look=1
  }else if(t<12.42){
   mood=t<10.58?'idle':t<10.89?'wow':t<11.25?'idle':t<11.66?'sheepish':'impish';tilt=t<11.24?-.08:-.17;look=1
  }else if(t<13.44){mood='idle';gesture='thinking';look=t<12.94?0:1}
  else if(t<15.99){
   mood=t<14.04?'idle':t<14.44?'annoyed':'impish'
   gesture=t>14.04?'point':'';look=1;tilt=t<14.12?.022:-.048
  }else if(t<18.4)mood=t<17.32?'impish':'idle'
  else if(t<20.1){mood=t<19.25?'idle':'impish';tilt=t<19.25?-.05:0}
  else if(this.still>2){
   const glance=t%7
   gesture=glance>5.22&&glance<5.88?'thinking':'';mood=(glance>1.7&&glance<3.35)||glance>5.87?'impish':'idle'
   look=glance>4.7?Math.sign(this.mx-this.p.x):0
  }
  if(this.startedMoving&&!this.free){
   gesture='';mood=this.a.walk?'idle':t<1.5?'idle':'impish'
   look=this.a.walk?0:Math.sign(this.mx-this.p.x);tilt=0
  }
  if(this.response>t){mood='wow';gesture='spread'}
  if(this.until>t){
   gesture=({orange:'orange',snack:'bite',news:'paper',tv:'point',mom:'spread',door:'',dining:'',clock:'thinking',books:'point',garden:'spread',block:'spread',vase:'thinking',fish:'point',tea:'thinking',letter:'thinking'})[this.reaction]||''
   mood=['mom','books','news','letter','dining','door'].includes(this.reaction)?'impish':['fish','tea'].includes(this.reaction)?'wow':this.reaction==='snack'?'smile':'idle'
  }
  if((this.a.walk||Math.abs(this.a.shown)>2)&&!['orange','bite','snack','paper','hide'].includes(gesture))gesture=''
  if(this.a.walk&&mood==='sheepish')mood='idle'
  if(this.a.walk&&mood==='annoyed')mood='idle'
  let reach=1,open=1,think=1,raise,bite
  if(t<this.until||t<this.response){
   const end=t<this.until?this.until:this.response
   const dur=t<this.until?1.75:1.38
   const lift=ramp(t,end-dur,end,.23,.22)
   reach=open=think=raise=lift
   bite=ramp(t,end-dur+.2,end-.14,.2,.26)
  }else if(!this.title&&!this.startedMoving&&t<20){
   think=t<8?ramp(t,4.75,5.32,.17,.15):ramp(t,12.42,13.44)
   reach=ramp(t,14.04,15.96,.2,.16)
   open=ramp(t,5.32,7.62,.16,.18)
  }else if(gesture==='thinking')think=ramp(t%7,5.22,5.88)
  const speaking=this.mouth('shin')
  const beats=t<8?[5.36,5.65,6.69]:[13.48,14.14,15.18]
  let accent=0
  if(!this.title&&!this.a.walk)for(const e of beats){
   const i=(t-e)*17
   if(i>=0&&i<=5)accent=between([0,-.9,-.7,.86,.42,0],i)
  }
  // Time the laugh drawings off the attack of each recorded syllable.
  if(!this.a.walk&&Math.abs(this.a.shown)===2){
   const age=t-this.laughAt,zh=this.audio.language==='zh'
   if(!this.startedMoving&&age>-.001&&age<(zh?1.118:1.296)){
    const i=age*16*(zh?1.16:1)
    const jaw=between([.2,.3,.37,.45,.63,1,1,.8,.36,.34,1,.88,.53,.25,.98,.91,.45,.34,.96,.95,.62,.32],i)
    return {mood:'laugh',gesture:'boast',boast:ramp(age,0,zh?1.118:1.296,.15,.14),look:0,speaking:jaw,tilt:.044-.105*jaw,accent:1.6-3*jaw,lean:-6-9*jaw}
   }
   const a=t-this.giggleAt
   if(a>=0&&a<.66&&t<this.until){
    const jaw=between([.3,.88,.94,.49,.35,.94,.79,.52,.82,.73,.29],a*16)
    return {mood:'chuckle',gesture:this.reaction==='news'?'paper':'',look:0,speaking:jaw,tilt:.01-.09*jaw,accent:1-2*jaw}
   }
  }
  return {mood,gesture,tilt,look,speaking,accent,open,reach,think,raise,bite}
 }
 get shot(){return view(this)}
 get camera(){
  const t=this.t
  if(this.title)return hallView(0)
  if(this.free&&this.tv&&!this.viaRemote&&this.reaction==='tv'&&t>=this.until-1.55&&t<this.until-.57&&!this.a.walk){
   return {cx:701,cy:382,k:1.86}
  }
  if(this.free&&this.reaction==='news'&&t<this.until-.12&&t>=this.giggleAt-.22&&!this.a.walk){
   return {cx:613,cy:352,k:2.48}
  }
  if(!this.title&&!this.startedMoving){
   // Cuts, not a tracking camera. The first steer immediately restores the full floor.
   if(t<4.76||t>=17.31)return hallView(this.openingPan)
   if(t>=4.76&&t<7.61)return {cx:239,cy:367,k:2.34}
   if(t>=10.62&&t<11.96)return {cx:336,cy:309,k:3.04}
   if(t>=8.91&&t<10.62)return {cx:589,cy:189,k:2.46}
   if(t>=12.86&&t<17.31)return {cx:282,cy:352,k:2.48}
  }
  return floorView
 }
 emotion(){
  const t=this.t
  let emotion=this.title?'idle':t<.36?'idle':t<4.84?'call':t<8.96?'wait':t<12?'surprised':t<15.71?'wait':t<16.48?'call':t<18?'happy':'idle'
  if(this.title&&this.audio.speaker==='mom')emotion='surprised'
  if(emotion==='surprised'&&this.audio.language==='ja')emotion='dry'
  if(!this.title&&this.audio.language==='zh'&&t>=11.12&&t<12)emotion='wait'
  if(t>20&&this.until>t)emotion=this.reaction==='mom'?'happy':'wait'
  return emotion
 }
 render(g){
  const t=this.t,p=this.p
  const shot=this.shot
  if(shot)return renderView(g,shot,this,this.emotion())
  const {cx,cy,k,nearX=0}=this.camera
  g.save();g.translate(480,270);g.scale(k,k);g.translate(-cx,-cy)
  g.drawImage(this.bg,0,0,960,540)
  const pink=smooth(this.pink)
  interiors(g,this.bg,smooth(this.fold),pink,t)
  garden(g,t)
  const options=this.pose(),pose=this.cookie?.pose(options)||options
  const reveal=(fn)=>{if(this.reveal){g.save();g.globalAlpha*=smooth(this.reveal);fn();g.restore()}}
  reveal(()=>drawRug(g,t,false,this.cookie?.rug||{withoutSnack:pose.gesture==='bite'}))
  if(this.marker&&t-this.marker.at<.66){
   const age=(t-this.marker.at)/.66
   g.save();g.globalAlpha=1-age;g.strokeStyle='white';g.lineWidth=2.4;g.beginPath()
   g.ellipse(this.marker.x,this.marker.y,12+age*23,4+age*9,0,0,7);g.stroke();g.restore()
  }
  const emotion=this.emotion()
  const ht=263+(this.my-390)*.84
  const kid=()=>{shadow(g,p.x-1,p.y-1,this.h*.31,this.h*.066,.21);drawKid(g,p,this.a,this.h,t,pose)}
  const mother=()=>{
   shadow(g,this.mx,this.my-2,49,10,.19)
   drawMom(g,this.mx,this.my,ht,t,{look:this.maface,emotion,dx:this.dx,speaking:this.mouth('mom'),...this.cookie?.mother})
  }
  const drawDesk=()=>drawTable(g,t,{extras:this.chapter?.chapter===8?0:smooth(this.reveal),withoutTea:this.chapter?.chapter===8,tvOn:!!this.tv,withoutPaper:pose.gesture==='paper',withoutOrange:pose.gesture==='orange'})
  const crt=()=>{
   if(nearX+821>cx+480/k)return
   g.save();g.translate(nearX,0)
   // Let the far side of the floor stay playable behind the cabinet.
   if(p.x>773+nearX&&p.y<451)g.globalAlpha*=1-.73*smooth((p.x-773-nearX)/58)
   tv(g,t,this.tv);g.restore()
  }
  // The near edge projects further down than the top. The right-hand
  // aisle is open, so the actor passes in front of the narrow table end.
  const desktop=p.x>585?368:502
  const roles=[[p.y,kid],[this.my,mother],[504,crt],[desktop,drawDesk]]
  roles.push([452,()=>reveal(()=>drawRug(g,t,true))])
  this.layerHook?.(g,roles,desktop)
  roles.sort((a,b)=>a[0]-b[0])
  for(const [,draw] of roles)draw()
  this.cookie?.airborne(g)
  g.restore()
 }
}
