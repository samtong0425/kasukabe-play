import {Room} from './play.js'
import {Walker} from './move.js'
import {Acting} from './steps.js'
import {Water} from './water.js'
import {warm,play} from './cueC.js'
import {beats,defaultSpawns,decisions,layout,targets,ends,labels,saveKey,albumKey,readLocal,storeLocal,validSave} from './route.js'
import {renderStreet,roomLayers,renderMoment,markTarget} from './paintC.js'
import {renderDelivery} from './delivery16.js'
import {finale} from './endingC.js'
const {min,max}=Math,limit=(a,b,x)=>max(a,min(x,b))
const length=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.45)
const nextTo=(w,x,y,r=58)=>Math.hypot(w.x-x,(w.y-y)*1.24)<r
const streetNames={entry:'玄關',gate:'野原家門前',lane:'住宅街',alley:'後巷',estate:'屋邨',market:'菜檔',cafe:'露天茶座',works:'工程路段',park:'公園',room:'客廳'}
const prompts={fork:'從哪裏追？',greet:'風間好像不想被認出來⋯⋯',seat:'坐一會才走？',crossing:'木板在震，怎樣走？',race:'哪一條路回家？',finish:'小葵，等一等！'}

class Interior extends Room {
 get shot(){return ['opening','free'].includes(this.chapter?.step)?super.shot:''}
 pose(){
  const options=super.pose(),ch=this.chapter
  if(!ch)return options
  if(ch.step==='free')return options
  if(ch.step==='opening')return this.t<4.73?{...options,carry:'comic'}:options
  return ch.carry||ch.chapter===8?{...options,...ch.pose()}:options
 }
 get camera(){return this.chapter?.step==='opening'?super.camera:{cx:480,cy:270,k:1}}
 mouth(who){
  if(!this.chapter||this.chapter.step==='opening')return super.mouth(who)
  return this.chapter.speaking(who)
 }
 emotion(){
  if(this.chapter?.step==='placed')return 'happy'
  if(this.chapter?.speaking('mom'))return 'call'
  return super.emotion()
 }
}
// The short rehearsal has its own journey, endings and photographs.
export const trialSave=saveKey+'.trial16'
export function checkpoint(trial=false){
 const s=readLocal(trial?trialSave:saveKey)
 if(!validSave(s)||!!s.flags.trial!==trial)return null
 if(trial&&!['next','gate','indoor','deliver','placed'].includes(s.step))return null
 return s
}
export function newTrial(){return {v:2,step:'next',time:0,
 flags:{trial:true,book:true,cookie:{v:1,at:'hidden',noticed:'heard'}}}}

export class Episode {
 constructor(assets,audio,save=null){
  this.assets=assets;this.audio=audio;this.title=false;this.t=0;this.free=false
  this.room=new Interior(assets.bg,audio);this.room.chapter=this
  this.room.layerHook=(g,roles)=>roomLayers(g,this,roles)
  this.camera={k:1};this.water=new Water()
  this.flags={support:true,paid:false,spills:0,steps:0,chat:0,scenes:[],...save?.flags}
  if(!Array.isArray(this.flags.scenes))this.flags.scenes=[]
  this.room.initCookie?.(save)
  this.branch=this.flags.ending||''
  this.storage=true;this.elapsed=save?.time||0;this.albumKey=this.flags.trial?albumKey+'.trial16':albumKey
  this.album=readLocal(this.albumKey)||{}
  if(typeof this.album!=='object'||Array.isArray(this.album))this.album={}
  this.pulse=0;this.lastStep=-1;this.voice=null;this.bubble=''
  this.recover=0;this.axisHeld=false;this.heldChoice=false;this.selection=0
  this.callFails=0;this.bikeX=492;this.dangerAt=-2;this.savedAt=-20;this.passing=0
  warm(audio)
  this.enter(save?.step||'opening',true,!!save)
 }
 get chapter(){return beats[this.step][0]}
 get name(){return labels[this.chapter-1]}
 get plate(){return streetNames[this.place]}
 get task(){
  if(this.room.cookieHint)return this.room.cookieHint
  if(this.step==='comic'&&this.flags.cookie?.at!=='mat')return '點媽媽接差事，或點積木玩小車'
  if(this.step==='turn')return this.flags.road==='alley'?'找出晾着黃衫的露台':'找出大門旁的紅色信箱'
  return prompts[this.choice]||beats[this.step][2]}
 get speech(){return this.voice&&this.t<this.voice.end?this.voice:null}
 get text(){
  if(this.step==='opening')return this.room.text
  if(this.step==='deliver'&&this.t<this.bubbleEnd&&['cover','offer'].includes(this.room.cookie?.beat))return this.bubble
  if(this.speech&&this.t<this.voice.subEnd)return this.voice.text
  if(this.t<this.bubbleEnd)return this.bubble
  if(this.step==='free'&&this.room.t<this.room.until){
   const line={mom:'今日辛苦你喇。食飯前記得洗手呀！',dining:'嘩，原來今晚食麻婆豆腐！',door:'今日行咗咁遠，留喺屋企歎吓先。',books:'嗱，依家可以睇埋嗰頁喇。',garden:'小白，頭先多謝你帶路呀！'}
   if(this.room.reaction==='garden'&&!this.flags.waited&&this.flags.park!=='path')return '小白，開飯喇！'
   return line[this.room.reaction]||this.room.text
  }
  return this.place==='room'?this.room.text:''
 }
 get shot(){return this.cut||this.step==='opening'&&this.room.shot||ends.has(this.step)||this.choice}
 get who(){return this.step==='opening'?this.room.who:null}
 get h(){return this.place==='room'?this.room.h:(this.place==='entry'?170:123)+(this.p.y-332)*.338}
 get carry(){
  if(this.step==='comic')return this.flags.book?'':'comic'
  if(this.step==='pay')return 'coin'
  if(['leave','shoes','exit','chase','sprint','join','next'].includes(this.step))return 'empty'
  if(this.flags.paid&&!['take','sitting','placed','decide','free'].includes(this.step)&&!ends.has(this.step))return 'full'
  return ''
 }
 get hint(){
  if(this.choice||ends.has(this.step)||this.cut)return ''
  if(this.hintUntil>this.t)return this.tip
  if(this.room.cookieHint)return this.room.cookieHint
  if(this.step==='sprint')return this.hornOn?'喇叭未停，先追近他':this.window?'現在叫他！':'等多一聲喇叭'
  if(this.step==='plank')return this.shaking?'木板在震，先停一停':'木板停了，現在過！'
  if(this.step==='lost'&&this.flags.steps<3)return '穩穩走三步，直行可以跑'
  if(this.step==='around'&&!this.flags.aunt)return '走近街坊，按「借過」'
  if(this.step==='placed')return this.age<2.86?'豆腐完整送達！':''
  if(this.step==='comic'&&!this.room.cookieAction&&this.still>5&&this.still%12<5)return '點積木玩小車，或者找媽媽拎藍盆'
  if(this.step==='opening')return this.age>1.25?'推控制桿，或輕點畫面接手':''
  return this.age<4.2||this.still>5||this.pulse>this.t?this.task:''
 }
 get focus(){
  if(this.step==='around'&&!this.flags.aunt)return {id:'excuse',label:'借過',x:477,y:302,fx:344,fy:467,rx:108,ry:161}
  const list=targets(this)
  if(this.step==='sitting'&&this.flags.chat>=1)return list[1]
  if(this.step==='cafe'&&this.p.x>675)return list[1]
  if(['comic','ask','deliver','free'].includes(this.step)){
   if(this.room.cookieAction)return this.room.cookieAction
   if(this.step!=='free'&&this.p.x<220&&this.p.y>434&&this.room.cookieTarget)return this.room.cookieTarget
  }
  if(this.step==='chase'&&this.p.x<227)return list[1]
  if(this.step==='market'&&this.p.x>659)return list[1]
  if(this.step==='lost'&&this.p.x>828)return list[1]
  if(this.step==='passed'&&this.p.x<223)return list[1]
  return list[0]
 }
 get nearest(){
  if(this.choice)return ['','揀選']
  if(this.cut||this.step==='opening')return ['','接手']
  if(this.step==='placed')return ['','接手']
  if(this.step==='sprint'&&this.p.x<this.bikeX-267)return ['','追近啲']
  return ['',this.focus?.label||'看看']
 }
 get hornOn(){return this.hornTime>=0&&this.hornTime<2.28}
 get window(){return this.hornTime>=2.28&&this.hornTime<3.48}
 get shaking(){return (this.age%4.85)<2.12}
 get dog(){return {x:min(825,345+this.age*95),y:343+40*Math.sin(this.age*3)}}
 get pumpkin(){
  const f=limit(0,1,(this.age-.27)/2.1)
  return {x:475-f*558,y:282+195*f+Math.sin(f*3.14)*45-16*Math.abs(Math.sin(f*13)),spin:11*f}
 }
 get ball(){const f=(this.age%3)/3;return {x:790-768*f,y:345+f*143,dy:73*Math.abs(Math.sin(f*Math.PI*3))}}
 get difficulty(){return this.flags.support&&this.flags.spills>=2}
 save(){
  const step=ends.has(this.step)||['free','decide'].includes(this.step)?'placed':this.step
  this.storage=storeLocal(this.flags.trial?trialSave:saveKey,{v:2,step,flags:this.flags,time:Math.round(this.elapsed)})
  this.savedAt=this.t
 }
 message(msg,seconds=2.7){this.tip=msg;this.hintUntil=this.t+seconds}
 line(msg,seconds=2.4){this.bubble=msg;this.bubbleEnd=this.t+seconds}
 cue(id,offset=0,pan=0){
  const z=play(this.audio,id,offset,pan)
  if(z.speaker||z.text)this.voice={...z,id,at:this.t-offset,subEnd:this.t-offset+z.subDuration,end:this.t-offset+z.duration}
  return z
 }
 sound(id){this.audio.fx(id)}
 speakAgain(){
  const line=this.who,spoken=this.speech
  if(line){
   if(!this.audio.voicing?.(this.audio.language+line[0]))this.audio.say(...line)
  }else if(spoken&&!this.audio.voicing?.(this.audio.language+'C_'+spoken.id)){
   this.cue(spoken.id,this.t-spoken.at)
  }
 }
 speaking(kind){return this.speech?.speaker===kind?(this.audio.mouth||.4+.28*Math.sin(this.t*19)):0}
 stopLine(){this.audio.stopVoice();this.voice=null;this.bubbleEnd=0}
 spawn(x,y){
  if(this.place==='room'){
   this.room.reset(false)
   if(this.step!=='opening'){
    const q=this.room
    Object.assign(q,{free:true,t:22,startedMoving:true,cue:3,openingPan:1,reveal:1,bit:true})
    q.p.x=x;q.p.y=y;q.tick(.001)
   }
   this.p=this.room.p;this.a=this.room.a
  }else{
   const {box,obstacles}=layout(this.step,this.flags)
   this.p=new Walker(x,y,box,obstacles);this.a=new Acting(['gate','indoor','turn','backstreet'].includes(this.step)?-1:1)
  }
  this.holdX=this.p.x;this.holdY=this.p.y
 }
 enter(step,force=false,resumed=false){
  const old=this.place
  this.step=step;this.age=0;this.still=0;this.hintUntil=0
  this.place=layout(step,this.flags).place
  if(old!==this.place){
   this.audio.environment?.(this.place)
   if(old==='room')this.audio.stopMusic(.16)
  }
  this.selected=null;this.circle=null;this.choice='';this.cut=null;this.bubbleEnd=0
  this.p?.stop();this.axisBlock=this.axisHeld
  if(old!==this.place||force){
   this.spawn(...defaultSpawns[step]);this.water.reset()
  }else if(step==='comic'){
   Object.assign(this.room,{startedMoving:true,free:true,t:22,cue:3,reveal:1,openingPan:1})
  }else if(this.place==='works'||this.place==='park')this.spawn(this.p.x,this.p.y)
  if(old&&old!==this.place)this.fadeAt=this.t
  if(!this.flags.scenes.includes(this.place))this.flags.scenes.push(this.place)
  this.errandPending=step==='leave'&&!resumed
  if(step==='chase'){this.bikeX=583;this.cue('wheel')}
  if(step==='sprint'){
   this.bikeX=this.flags.road==='alley'?420:465;this.hornTime=-.15;this.laps=0;this.callFails=0
  }
  if(step==='join'){this.audio.stopMusic();this.cue('queue')}
  
  if(step==='lost'){
   this.water.grace=1.75;this.startDist=this.p.dist;this.lostFlag=false
   if(!resumed)this.flags.steps=this.flags.plays?.vendor?3:0
  }
  if(step==='dodge')this.pumpkinHit=false
  if(step==='cafe')this.flags.chat=0
  if(step==='sitting'){
   this.water.reset()
   this.seated=true
   if(!resumed&&!this.wired)this.cue('rest')
  }
  
  if(step==='around'){if(!resumed)this.flags.aunt=this.difficulty;this.passing=resumed?-3:0}
  if(step==='park'){this.audio.stopMusic();this.cue('runners')}
  if(!this.wired&&(step==='team'||step==='path')){if(step==='team')this.cue('cheer');else this.sound('birds')}
  if(step==='gate'){this.audio.stopMusic();this.cue('bird')}
  if(step==='deliver'){if(!resumed&&!this.wired)this.cue('home');this.reply=!!resumed}
  if(step==='placed'){
   this.flags.delivered=true;this.stopLine()
   this.room.cookie?.reset()
  }
  if(step==='decide'){this.offer('finish');this.cue('gasp')}
  if(step==='hug'||step==='splash'){
   this.stopLine();this.branch=step
   if(step==='splash'){if(!this.wired)this.cue('grab')}
   else {this.sound('cloth');this.line('危險呀，小葵！',1.8)}
  }
  if(step==='free'){this.stopLine();this.audio.stopMusic();this.audio.environment?.('room')}
  if(step==='photo'){
   this.flags.ending=this.branch
   this.album[this.branch]=true;this.album.last=this.branch
   storeLocal(this.albumKey,this.album)
  }
  if(step!=='opening')this.save()
 }
 offer(id){
  this.choice=id;this.selection=0;this.selected=null;this.p.stop()
  this.heldChoice=this.axisHeld;this.choiceFrom=this.t
 }
 pick(i){
  const k=this.choice
  if(!k||!decisions[k][i])return
  const id=decisions[k][i][0]
  this.choice='';this.axisBlock=this.axisHeld;this.sound('click')
  switch(k){
   case 'fork':this.flags.road=id;this.enter('sprint');break
   case 'greet':this.flags.market=id
    if(id==='hello'){this.cue('kazama');this.moment('friend',3.4,()=>this.enter('dodge'))}
    else {this.line('唔好意思，借借！');this.moment('friend',1.5,()=>this.enter('dodge'))}
    break
   case 'seat':
    this.flags.seat=id
    if(id==='sit'){if(this.flags.plays)delete this.flags.plays.cafe;this.enter('sitting')}
    else this.enter('rested')
    break
   case 'crossing':this.flags.roadwork=id;this.enter(id);break
   case 'race':this.flags.park=id;this.enter(id);break
   case 'finish':this.enter(id);break
  }
 }
 moment(id,duration,complete){
  this.selected=null;this.p.stop();this.cut={id,duration,complete,t:0};this.circle=null
 }
 finishCut(skip=false){
  const c=this.cut;if(!c)return
  this.cut=null
  if(skip){this.stopLine();this.axisBlock=this.axisHeld}
  c.complete()
 }
 skip(){
  if(this.cut){
   if(this.cut.id==='landing'&&this.cut.t<.86)this.cue('place')
   this.finishCut(true);return true
  }
  if(this.step==='opening'){
   this.stopLine();this.audio.stopReaction?.();this.audio.stopMusic();this.room.startedMoving=true;this.enter('comic');return true
  }
  if(this.step==='placed'){this.stopLine();this.enter('decide');return true}
  if(this.step==='splash'||this.step==='hug'){this.stopLine();this.audio.stopReaction?.();this.audio.stopMusic(.08);this.enter('photo');return true}
  return false
 }
 tape(branch){
  if(!this.album[branch])return
  this.audio.reset();this.enter(branch,true)
 }
 get ended(){return this.step==='photo'}
 noteAim(){
  const pt=this.focus
  if(pt)this.circle={x:pt.fx,y:pt.fy,at:this.t}
  this.pulse=this.t+4
 }
 answer(){
  if(this.ended)return
  if(this.choice){this.pick(this.selection);return}
  if(this.skip())return
  this.go(this.focus)
 }
 go(mark){
  if(!mark||this.recover>0)return
  if(mark.id==='album'||mark.id==='biteCookie'){this.act(mark.id);return}
  if(this.step==='sitting'&&this.seated&&['listen','lift','works'].includes(mark.id)){
   this.act(mark.id);return
  }
  if(mark.id==='call'&&this.p.x>=this.bikeX-267){this.act('call');return}
  if(mark.id==='call')mark={...mark,fx:min(856,this.bikeX+160),fy:399,id:'closer'}
  if(mark.id==='over'&&this.step==='plank'&&this.shaking&&this.p.x<=238){
   this.message('等木板停一停，然後再按一次',1);this.sound('wooden');return
  }
  if(mark.id==='over'&&this.step==='around'&&!this.flags.aunt)return this.go(this.focus)
  this.selected=mark;this.room.selected=null
  if(nextTo(this.p,mark.fx,mark.fy,mark.id==='door'?11:39)){this.p.stop();this.selected=null;this.act(mark.id);return}
  if(!this.p.target(mark.fx,mark.fy)){this.selected=null;return}
  // An action pressed with the other thumb takes precedence until stick release.
  this.axisBlock=this.axisHeld
  this.circle={x:this.p.goal?.x??mark.fx,y:this.p.goal?.y??mark.fy,at:this.t}
 }
 tap(x,y){
  if(this.choice==='finish'){
   if(x>=298&&x<480&&y>336&&y<465)this.pick(0)
   else if(x>=480&&x<700&&y>348&&y<535)this.pick(1)
   return
  }
  if(this.ended||this.choice||this.recover>0)return
  if(this.step==='free'&&this.room.shot){this.room.tap(x,y);return}
  if(this.skip())return
  const focus=this.focus
  for(const m of [focus,...targets(this)]){
   if(m&&Math.abs(x-m.x)<=m.rx&&Math.abs(y-m.y)<=m.ry){this.go(m);return}
  }
  if(this.step==='sitting'&&this.seated&&y>286){
   this.enter('rested');this.sound('tea');this.line('爭啲唔記得個盆呀！')
  }
  if(nextTo(this.p,x,y+this.h*.47,this.h*.37)){this.answer();return}
  this.selected=null
  if(this.place==='room'){
   if(['comic','ask','free'].includes(this.step)){this.room.tap(x,y);return}
   if(y<315){this.line('兩隻手都忙緊，遲啲先啦！');return}
  }
  if(y<295&&this.inspect(x,y))return
  this.p.target(x,y)
  if(this.p.goal)this.circle={...this.p.goal,at:this.t}
 }
 inspect(x,y){
  const bits={
   entry:['爸爸對鞋⋯⋯都係行遠啲先。','出面咁好天，小白去咗邊呢？'],
   gate:['小白，今次我自己去！','爸爸架車今日又唔喺度。'],
   lane:['繡球花，唔知可唔可以食㗎呢？','唔好認錯隔籬屋呀！'],
   alley:['有風⋯⋯條衫差啲冚住我！','抄近路真係快好多。'],
   estate:['借個位唞吓先。','咦？呢個郵筒頭先見過！'],
   market:['媽媽話唔好買青椒。其實係我話嘅。','南瓜好似風間個頭。'],
   cafe:['我都想飲凍檸茶⋯⋯','可唔可以用豆腐找數呀？'],
   works:['啲喉管好似恐龍條尾巴。','地面震，連豆腐都跳舞。'],
   park:['盪完鞦韆，豆腐會唔會暈浪？','紅色屋頂！認得返喇！']
  }
  if(!bits[this.place])return false
  this.sound('click');this.line(bits[this.place][x<475?0:1]);this.lookAt=x;this.lookEnd=this.t+1.9
  return true
 }
 act(id){
  const done=step=>()=>this.enter(step),fx=a=>this.sound(a)
  switch(id){
   case 'snack':this.room.touchCookie();break
   case 'biteCookie':this.room.touchCookie(true);break
   case 'album':this.branch=this.flags.ending||this.album.last||'hug';this.enter('photo');break
   case 'baby':this.giggleUntil=this.t+2;fx('chuckle');this.line('小葵，今次唔好伸手喇！');break
   case 'wait':this.flags.road='main';this.flags.waited=true;this.enter('join',true);this.line('小白，原來你認得佢停車嘅地方！');break
   case 'short':this.flags.express=true;this.enter('works');this.line('沿住紅郵筒轉彎，行少一截！');break
   case 'shortcut':this.flags.shortcut=true;this.enter('gate');this.line('唔該晒！見到屋企喇。');break
   case 'book':this.flags.book=true;fx('paper');this.moment('book',.85,done('ask'));break
   case 'mother':this.room.endCookie('mother');this.flags.book=true;this.stopLine();this.cue('errand');this.moment('coin',4.55,done('leave'));break
   case 'door':
    if(this.assets.waitForScene?.('shoes',this.flags)===false){
     this.message('街景載入中，稍後再試。可以先在客廳走走。');return
    }
    this.cue('door');this.enter('shoes');this.cue('careful');break
   case 'shoes':fx('double');this.moment('shoes',1.14,done('exit'));break
   case 'exit':if(this.assets.waitForScene?.('chase',this.flags)===false){this.message('街景載入中，請稍後再試');return}this.stopLine();this.cue('okay');this.enter('chase');break
   case 'fork':this.offer('fork');break
   case 'closer':this.message(this.hornOn?'喇叭聲太大了！':'把握機會叫住佢',1);break
   case 'call':
    if(!this.window&&this.callFails<2&&this.laps<3){
     this.callFails++;this.cue('wrong')
     this.message('畀喇叭聲蓋住咗，再試一次',1.4)
     this.line('咦，佢聽唔到？',1.4)
     this.dangerAt=this.t
     if(!this.hornOn)this.hornTime=-.65
    }else{
     this.flags.quick=!this.callFails&&this.laps<=1
     this.cue('call');this.moment('stop',2.33,done('join'))
    }
    break
   case 'line':this.cue('line');this.moment('queue',3.75,done('next'));break
   case 'give':this.cue('clink');this.moment('handover',1.24,done('pay'));break
   case 'pay':
    if(!this.flags.paid){this.flags.paid=true;this.cue('coin')}
    this.enter('take');this.audio.phrase?.('paid');this.message('已付一百日圓');break
   case 'take':this.stopLine();this.cue('take');this.moment('first',3.3,done('lost'));break
   case 'ask':
    if(this.flags.steps<3){this.message('先試行幾步，讓水面穩下來');return}
    this.stopLine();this.line(this.flags.road==='alley'?'行返去晾住黃衫嗰度，再向左轉。':'搵返紅色信箱，向左轉就到菜檔。',2.4);this.moment('aunt',2.48,done('way'));break
   case 'market':this.enter('turn');break
   case 'remember':fx('click');this.enter('backstreet');this.line('係呢度喇！我頭先都冇蕩失路。');break
   case 'corner':this.enter('market');break
   case 'greet':this.offer('greet');break
   case 'safe':
    if(this.age<1.96){this.message('小心南瓜！',1);return}
    this.enter('through');break
   case 'cafe':this.enter('cafe');break
   case 'seat':this.offer('seat');break
   case 'listen':
    if(!(this.flags.chat%2)){this.audio.stopMusic();this.cue('couple');this.moment('couple',3.62,()=>{this.line('咁豆腐加蛋黃醬又得唔得呢？',2.1);this.flags.chat++;this.save()})}
    else {this.line('兩位繼續吖，我當睇唔到。');fx('chuckle');this.flags.chat++;this.save()}
    break
   case 'lift':fx('tea');this.enter('rested');break
   case 'works':
    if(this.step==='sitting'){this.enter('rested');this.line('爭啲唔記得個盆呀！');this.go(this.focus);return}
    this.enter('works');break
   case 'crossing':this.offer('crossing');break
   case 'excuse':
    this.flags.aunt=true;this.passing=this.age;this.line('唔該，借借！豆腐要趕住返屋企。')
    this.moment('excuse',1.33,()=>{this.message('可以沿下方繞過去喇！');this.save()})
    break
   case 'over':this.enter('passed');break
   case 'park':this.enter('park');break
   case 'race':this.offer('race');break
   case 'gate':this.enter('gate');break
   case 'indoor':this.cue('door');this.enter('indoor');break
   case 'indoors':fx('double');this.enter('deliver');break
   case 'deliver':
    this.room.endCookie('deliver');this.stopLine();this.cue('breath')
    this.moment('landing',1.62,done('placed'));break
  }
 }
 restore(){
  this.stopLine()
  this.recover=.95;this.water.reset();this.water.grace=1.4;this.flags.spills++
  this.cue('spill');this.p.stop();this.selected=null;this.circle=null
  const sx=this.step==='plank'?[205,360]:[this.holdX,this.holdY]
  this.spawn(...sx);this.axisBlock=this.axisHeld
  if(this.difficulty&&this.step==='around'){this.flags.aunt=true;this.passing=this.age-2}
  this.message(this.difficulty?'轉彎時水面會較穩':'抖一抖，豆腐還在！',2)
 }
 outside(dt,x,y){
  const p=this.p,step=this.step,f=this.flags
  if(step==='around'&&!f.aunt&&p.x>340&&(x>0||p.goal?.x>350)){
   x=0;p.stop();this.selected=null;this.message('按「借過」，請街坊讓路',.8)
  }
  const auto=p.goal&&p.path.length>1&&length(p,p.path[0])<62
  const travel=p.tick(dt,x,y,auto?152:step==='plank'?269:357)
  if(Math.hypot(x,y)>.12)this.circle=null
  const face=['gate','indoor','turn','backstreet'].includes(step)||(step==='lost'&&this.lostFlag)?-1:1
  if(this.a.update(dt,p,travel,this.h,this.still>.45?face:0)&&this.t-this.lastStep>.088){
   this.lastStep=this.t;this.sound(step==='plank'?'wooden':p.speed>255&&this.place!=='entry'?'running':'step')
  }
  if(this.carry==='full'){
   if(step==='lost'&&f.steps<3)this.water.grace=.28
   if(step==='lost')f.steps=max(f.steps||0,min(3,Math.floor((p.dist-this.startDist)/43)))
   const hazard=step==='plank'&&p.x>245&&p.x<711&&this.shaking
   const shock=hazard?(195+11*Math.sin(this.age*44))*Math.cos(this.age*12):0
   const risk=this.water.tick(dt,p,this.difficulty,shock)
   if(risk==='spill'){this.restore();return}
   if(risk==='drip'){this.cue('drip');this.message('放鬆控制桿，讓水面回穩',1.15)}
   if(!hazard&&this.water.danger<.44&&!p.moving){this.holdX=p.x;this.holdY=p.y}
   if(step==='plank'&&hazard&&p.speed>170&&!this.difficulty){
    if(this.t-this.dangerAt>.55){this.cue('truck');this.dangerAt=this.t}
    if(this.water.risk>.98){this.restore();return}
   }
  }
  if(step==='chase'){
   this.bikeX=min(1180,583+this.age*169)
   if(this.age>=.4&&this.age-dt<.4)this.cue('horn',0,.48)
  }
  if(step==='sprint'){
   this.hornTime+=dt
   if(this.hornTime>=4.6)this.hornTime=0
   if(this.hornTime>=0&&this.hornTime<dt){
    if(this.laps<4)this.cue('horn',0,limit(-.56,.56,(this.bikeX-p.x)/510))
    this.laps++
   }
   const v=f.road==='alley'?59:97
   this.bikeX=min(813,this.bikeX+dt*v)
   if(this.laps>=3||this.callFails>=2){
    if(this.laps<4)this.message('小販在前面等你，現在叫他',1.1)
   }
   if(this.laps>=4)this.hornTime=2.54
  }
  if(step==='lost'&&f.steps===3&&!this.lostFlag){
   this.lostFlag=true;this.cue('lost');this.message('問街坊，或點右邊的紅郵筒抄近路')
  }
  if(step==='dodge'){
   const o=this.pumpkin
   if(!this.pumpkinHit&&this.age>.58&&this.age<2.45&&nextTo(p,o.x,o.y,65)){
    this.pumpkinHit=f.mishap=true;this.cue('oops');this.water.impulse(13,3);this.dangerAt=this.t
    this.message('接穩！放慢一點',1.4)
   }
   if(this.age>2.56&&p.x>620){this.enter('through');return}
  }
  if(step==='team'&&nextTo(p,this.ball.x,this.ball.y,45)&&this.ball.dy<46&&this.t-this.dangerAt>1.36){
   this.water.impulse(13,-2);this.sound('bounce');this.dangerAt=this.t;f.bumped=true
   this.message('睇住個波呀！',1.3)
  }
  if(step==='path'&&this.age>=.77&&this.age-dt<.77)this.line('小白！等埋我！')
  if(step==='plank'&&this.shaking&&p.x>724&&!f.nearMiss){f.nearMiss=true;this.line('差啲變咗豆腐花。')}
  if(step==='sitting'&&p.x>620){this.enter('rested');this.line('唔好漏低個盆呀！');return}
  if(step==='sitting'&&this.age>3.5&&this.age-dt<=3.5&&!f.chat)this.line('兩位，介唔介意我搭枱呀？')
  if(step==='next'&&this.age>=4.7&&this.age-dt<4.7)this.cue('found')
  if(step==='around'&&f.aunt&&p.x>745){this.enter('passed');return}
  if(step==='plank'&&p.x>749){this.enter('passed');return}
  if(p.x>864&&x>.15&&!this.selected&&step==='market'){this.act('cafe');return}
  if(p.x>864&&x>.15&&!this.selected&&step==='lost'&&f.steps>=3){this.act('short');return}
  if(p.x<96&&x<-.15&&!this.selected&&step==='backstreet'){this.act('corner');return}
  if(p.x>864&&x>.15&&!this.selected&&['chase','way','through','rested','passed','path','team','cafe'].includes(step)){
   this.act(step==='cafe'?'works':this.focus.id);return
  }
 }
 tick(dt,x=0,y=0){
  this.t+=dt;this.age+=dt
  if(!this.ended&&this.step!=='free')this.elapsed+=dt
  const key=Math.hypot(x,y)>.12,hit=key&&!this.axisHeld
  this.axisHeld=key
  if(!key)this.axisBlock=false
  if(this.axisBlock){x=0;y=0}
  if(this.ended)return
  if(this.choice||this.cut||this.step==='placed')this.a.update(dt,this.p,0,this.h,1)
  if(this.choice){
   if(!key)this.heldChoice=false
   else if(!this.heldChoice&&Math.abs(x)>.35){
    const index=x<0?0:1
    if(index!==this.selection){this.selection=index;this.choiceFrom=this.t;this.sound('click')}
   }
   
   return
  }
  if(this.cut){
   if(hit){this.skip();return}
   this.cut.t+=dt
   if(this.cut.id==='landing'&&this.cut.t>=.86&&this.cut.t-dt<.86)this.cue('place')
   if(this.cut.t>=this.cut.duration)this.finishCut()
   return
  }
  if(this.step==='splash'||this.step==='hug'){
   if(hit){this.skip();return}
   if(this.step==='hug'&&this.age>=2.41&&this.age-dt<2.41){
    this.sound('laugh')
    const packet=this.flags.cookie
    this.line(packet?.at==='hidden'?(packet.covered?'好彩頭先用腳遮咗包餅乾！':'糟糕！邊隻手遮住包餅乾呀？'):'媽媽，我依家真係騰唔出手喇！',2.75)
   }
   if(this.step==='hug'&&this.age>=3.18&&this.age-dt<3.18&&this.flags.cookie?.at==='hidden'&&!this.flags.cookie.covered)this.sound('paper')
   // On the second ending, leave the laugh alone before the final chord.
   // The splash film already has this chord on its native soundtrack.
   if(this.step==='hug'&&this.age>=4.45&&this.age-dt<4.45)this.audio.phrase?.('curtain')
   if(this.age>=7.16)this.enter('photo')
   return
  }
  if(this.step==='placed'){
   if(!hit&&this.age>=.67&&this.age-dt<.67)this.cue('proud')
   if(hit||this.age>=4.88){this.stopLine();this.enter('decide')}
   return
  }
  if(this.recover>0){this.recover-=dt;return}
  if(this.step==='opening'){
   if(hit){this.skip();this.axisBlock=false}
   else{
    this.room.tick(dt)
    if(this.age>=16.98)this.enter('comic',true)
    return
   }
  }
  if(Math.hypot(x,y)>.12){
   this.selected=null;this.circle=null
   if(this.step==='sitting'&&this.seated){
    this.enter('rested');this.axisBlock=false;this.sound('tea');this.line('爭啲唔記得個盆呀！')
   }
  }
  this.still=this.p.moving?0:this.still+dt
  if(this.place==='room'){
   this.room.tick(dt,x,y)
   if(this.errandPending&&this.p.moving){
    this.errandPending=false
    this.audio.phrase?.('errand')
   }
   if(this.step==='deliver'&&this.age>2.34&&!this.reply){this.reply=true;this.cue('reply')}
   if(this.step==='leave'&&this.room.zone==='door'&&!this.selected&&y<-.2){
    if(this.t>=(this.retryDoorAt||0)){this.retryDoorAt=this.t+.65;this.act('door')}
    return
   }
   if(this.step==='deliver')this.water.tick(dt,this.p,true)
  }else this.outside(dt,x,y)
  if(this.selected&&!this.p.goal){
   const m=this.selected;this.selected=null;this.circle=null
   if(nextTo(this.p,m.fx,m.fy,44))this.act(m.id)
  }
 }
 pose(){
  const t=this.t,calm=this.water.danger<.51
  const cut=this.cut?.id
  let mood=this.dangerAt+1>t||this.recover>0||!calm?'wow':(t%5.8>3.28&&t%5.8<4.45?'impish':'idle')
  if(this.step==='sitting'||cut==='friend'||this.step==='placed')mood='impish'
  if(this.step==='decide'||cut==='stop'||cut==='aunt')mood='wow'
  if(this.step==='decide'&&this.selection===1)mood='smile'
  const carry=this.carry
  return {carry,mood,look:this.step==='decide'?(this.selection?1:.34):this.lookEnd>t?Math.sign(this.lookAt-this.p.x):this.step==='sprint'?1:0,
   speaking:this.speaking('shin'),gesture:this.step==='placed'?'boast':this.step==='decide'?(this.selection?'spread':'point'):'',
   shoes:this.place!=='room'&&this.step!=='shoes',tilt:!calm?-.14:this.step==='lost'?.09:0,
   slosh:this.water.level,curd:this.water.curd,danger:max(this.water.danger,this.water.splash>0?.91:0)}
 }
 render(g){
  g.save();g.lineJoin='round';g.lineCap='round'
  if(ends.has(this.step))finale(g,this.assets,this.branch||this.step,min(this.age,7.1)*(this.step==='photo'?0:1)+(this.step==='photo'?7.1:0),this.flags.cookie)
  else if(this.cut)renderMoment(g,this)
  else if(this.step==='placed'||this.step==='decide')renderDelivery(g,this)
  else{
   if(this.place==='room')this.room.render(g)
   else renderStreet(g,this)
   if(!this.choice&&!['placed','decide','opening','free'].includes(this.step))markTarget(g,this)
   if(this.fadeAt!=null&&this.t-this.fadeAt<.19){
    g.fillStyle='rgba(38,29,29,'+(.48*(1-(this.t-this.fadeAt)/.19))+')';g.fillRect(0,0,960,540)
   }
  }
  g.restore()
 }
}
