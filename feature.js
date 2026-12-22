import {neighbourhood} from './neighbourhood162.js'
import {doorstep} from './doorstep16.js'
import {ActionMusic} from './soundtrack.js'
import {Episode} from './episode.js'
import {shots} from './shotsC.js'
import {toys} from './toys12.js'
import {chase} from './run12.js'
import {vendor} from './vendor12.js'
import {mapWalk} from './map12.js'
import {market} from './market12.js'
import {cafe} from './cafe12.js'
import {bridgeRun} from './bridge12.js'
import {park} from './park12.js'

const games={wander:(r,s)=>neighbourhood(r,'wander',s),doorstep,toys,run:chase,vendor,map:mapWalk,market,cafe,bridge:bridgeRun,park}
// Reaching a place no longer forces a detour. Only sitting down actually
// starts the café, and a completed handoff never opens the till again.
const arrival={sprint:'run',next:'vendor',pay:'vendor',take:'vendor',turn:'map',
 dodge:'market',through:'market',sitting:'cafe',around:'bridge',plank:'bridge',path:'park',team:'park'}
const leadIn={run:'chase',market:'pumpkin',bridge:'works',park:'park'}
const nextShot={comic:'errand',ask:'errand',leave:'chase',sprint:'stop',join:'queue',
 next:'lost',pay:'lost',take:'lost',turn:'kazama',market:'kazama',cafe:'works',
 sitting:'works',rested:'works',works:'works',around:'park',plank:'park',passed:'park',
 park:'park',team:'home',path:'home',gate:'home',indoor:'home',deliver:'grab',placed:'grab',decide:'grab'}
const baseCues={errand:'errand',stop:'call',queue:'line',take:'take',lost:'lost',kazama:'kazama',cafe:'couple',home:'home',proud:'proud',grab:'grab'}
export const activityNames={wander:'自由散步',doorstep:'小白的皮球',toys:'小車入庫',run:'追上單車',vendor:'豆腐小幫手',map:'迷路了',market:'南瓜大逃亡',cafe:'隔籬枱的秘密',bridge:'道路工程',park:'公園衝刺',home:'客廳大作戰'}
export class Feature extends Episode{
 constructor(assets,audio,save=null,movie=null){
  super(assets,audio,save)
  this.films=movie;this.music=new ActionMusic(audio)
  this.mini=null;this.reel=null;this.eventId='';this.wired=true
  this.flags.plays??={}
  this.flags.stageTimes??={}
  this.dailyNext=this.t+.6;this.dailyPart=0
  if(!save){
   this.watch('horn',()=>{
    this.enter('comic',true)
    // Let the player take the first step while the request is spoken.
    this.callAt=this.t
    this.audio.say(1)
   })
  }else{
   const old=this.flags.play?.id
   if(old==='wander'&&!this.flags.trial&&!['placed','decide','photo'].includes(this.step))this.beginActivity('wander',this.flags.play.state)
   else if(old==='toys'&&['comic','ask'].includes(this.step))this.beginActivity('toys',this.flags.play.state)
   else{
    if(old&&old!==this.arrivalId){delete this.flags.play;this.save()}
    if(this.step==='rested'&&this.flags.seat==='pass')this.spawn(754,419)
    this.onArrival(true)
   }
  }
 }
 get arrivalId(){return (this.flags.trial||this.flags.play?.id==='doorstep')&&this.step==='gate'?'doorstep':arrival[this.step]}
 get name(){return this.mini?activityNames[this.eventId]:this.step==='free'?'午後的客廳':super.name}
 get who(){
  if(this.callAt!=null&&this.step==='comic'&&this.t-this.callAt<(this.audio.language==='zh'?4.255:4.137))
   return [1,this.t-this.callAt]
  return super.who
 }
 stopLine(){this.callAt=null;super.stopLine()}
 speaking(kind){return kind==='mom'&&this.who?.[0]===1?this.audio.mouth||0:super.speaking(kind)}
 get nearest(){
  if(!this.reel&&!this.mini&&this.step==='gate'&&this.p.x<238&&!this.flags.plays.doorstep)return ['','傳波']
  return this.mini?['',this.mini.label]:this.reel?['','接手']:super.nearest
 }
 get task(){return this.mini?.task||super.task}
 get hint(){
  if(this.reel)return this.films?.prompt||''
  if(!this.mini&&this.step==='gate'&&!this.flags.plays.doorstep&&this.still>2.7)return '點門口回家，或點小白玩傳球'
  return this.mini?this.mini.task:super.hint
 }
 get text(){
  if(this.reel){
   const s=shots[this.reel.id]
   return s.sub.find(([a,b])=>this.reel.t>=a&&this.reel.t<b)?.[2]||''
  }
  if(this.mini)return this.mini.sub||''
  if(this.who&&this.step==='comic'&&!(this.bubbleEnd>this.t))
   return this.t-this.callAt<(this.audio.language==='zh'?2.85:2.58)?'小新，幫我買嚿豆腐呀！':'媽媽騰唔出手呀！'
  return super.text
 }
 get shot(){return this.reel||(!this.mini&&super.shot)}
 get plate(){return this.mini?activityNames[this.eventId]:super.plate}
 prime(step){
  const key=this.flags.trial&&step==='next'?'home':nextShot[step]
  if(key&&!this.reel)this.films?.prime(key,this.audio.language)
 }
 watch(id,after,fallback){
  this.stopLine();this.audio.stopMusic()
  this.music.clear();this.audio.environment?.('film');this.dailyNext=this.t+2
  this.reel={id,after,fallback,t:0}
  this.films?.show(id,this.audio.language)
 }
 finishFilm(failed=false){
  const q=this.reel
  if(!q)return
  this.films?.stop();this.reel=null;this.audio.environment?.(this.place);this.dailyNext=this.t+.8
  this.axisBlock=this.axisHeld
  if(failed&&q.fallback){q.fallback();return}
  q.after()
 }
 beginActivity(id,prior){
  this.stopLine();this.audio.stopMusic()
  this.music.clear()
  this.eventId=id;this.miniAge=0;this.lastSave=-1
  this.audio.environment?.(id==='vendor'||id==='map'?id:this.place)
  this.axisBlock=this.axisHeld;this.p.stop();this.selected=null
  this.mini=games[id](this,id==='wander'?(prior||{zone:this.place}):prior);this.dailyNext=this.t+.9
  this.save()
  this.prime(this.step)
 }
 save(){
  if(this.mini&&this.step==='free'){this.lastSave=this.miniAge;return}
  if(this.mini){
   const state=this.mini.save?.()||{}
   this.flags.play={id:this.eventId,state}
   this.lastSave=this.miniAge
  }
  super.save()
 }
 complete(){
  const id=this.eventId
  this.flags.plays[id]=true;delete this.flags.play
  this.mini=null;this.eventId='';this.axisBlock=this.axisHeld
  this.stopLine();this.audio.stopMusic()
  this.music.clear();this.audio.environment?.(this.place)
  this.age=0;this.still=0;this.fadeAt=this.t
  switch(id){
   case 'wander':
    if(this.step==='free'){this.enter('free',true);return}
    this.message('回到剛才的差事');this.save();return
   case 'vendor':
    this.flags.steps=3
    this.enter(this.flags.trial?'gate':'lost',true)
    return
   case 'doorstep':
    this.cue('door');this.enter('indoor',true)
    return
   case 'map':
    this.enter('backstreet',true);this.line('認得喇！頭先就係喺呢度轉彎。')
    return
   case 'market':this.enter('cafe',true);return
   case 'cafe':this.flags.chat=1;this.enter('rested',true);return
   case 'bridge':this.enter('passed',true);return
   case 'park':this.enter('gate',true);return
   case 'run':
    this.bikeX=719
    this.spawn(507,433)
    this.hornTime=2.4
    this.cue('wheel')
    break
   case 'toys':this.line('泊好車，輪到我出發喇！');break
  }
  this.save();this.prime(this.step)
 }
 enter(step,force=false,resumed=false){
  if(step==='works'&&this.step==='cafe')this.flags.seat='pass'
  if(step==='rested')force=true
  if(step==='photo')this.flags.finishTime??=Math.floor(this.elapsed)
  super.enter(step,force,resumed)
  if(step==='rested'&&this.flags.seat==='pass')this.spawn(754,419)
  if(this.wired)this.onArrival(resumed)
 }
 onArrival(resumed=false){
  const eventId=this.arrivalId
  if(eventId&&!this.flags.plays[eventId]){
   const prev=this.flags.play?.id===eventId?this.flags.play.state:null
   const start=()=>this.beginActivity(eventId,prev)
   const film=leadIn[eventId]
   if(film&&!resumed)this.watch(film,start)
   else start()
   return
  }
  if(!resumed&&this.step==='deliver'){
   this.watch('home',()=>{this.reply=true;this.cue('reply');this.prime('deliver')},()=>this.cue('home'));return
  }
  if(!resumed&&this.step==='lost'){
   this.watch('lost',()=>this.prime('turn'),()=>super.cue('lost'));return
  }
  if(this.step==='splash'){
   this.watch('grab',()=>this.enter('photo'),()=>this.cue('grab'));return
  }
  this.prime(this.step)
 }
 moment(id,duration,after){
  let film=({coin:'errand',stop:'stop',queue:'queue',first:'take'})[id]
  if(id==='friend'&&this.flags.market==='hello')film='kazama'
  if(!film)return super.moment(id,duration,after)
  this.p.stop();this.selected=null;this.circle=null
  this.watch(film,after,()=>{
   this.cue(baseCues[film])
   super.moment(id,duration,after)
  })
 }
 cue(id,offset=0,pan=0){
  if(this.wired&&id==='lost'&&this.step==='lost'&&this.flags.steps===3)return
  return super.cue(id,offset,pan)
 }
 act(id){
  if(this.mini||this.reel)return
  if(id==='passBall'&&this.step==='gate'&&!this.flags.plays.doorstep){this.beginActivity('doorstep');return}
  if(id==='wander'&&this.step==='free'&&!this.flags.trial){this.beginActivity('wander');return}
  if(id==='toy'){
   this.room.endCookie?.('toy');this.flags.book=true;this.beginActivity('toys');return
  }
  if(id==='listen'&&this.flags.plays.cafe){
   this.line('我想知豆腐加蛋黃醬得唔得喎。');this.sound('chuckle');return
  }
  super.act(id)
 }
 noteAim(){if(!this.mini)super.noteAim()}
 release(cancelled=false){this.mini?.release?.(cancelled)}
 answer(){
  if(this.reel)return this.finishFilm()
  if(this.mini){this.mini.answer();return}
  if(this.step==='gate'&&this.p.x<238&&!this.flags.plays.doorstep){this.act('passBall');return}
  super.answer()
 }
 tap(x,y){
  if(this.reel)return this.finishFilm()
  if(!this.mini&&this.step==='gate'&&!this.flags.plays.doorstep&&Math.hypot(x-149-26*Math.sin(this.t*1.8),y-299)<85){
   this.act('passBall');return
  }
  if(this.mini){
   if(this.eventId==='toys'&&x>=759&&x<=952&&y>=77&&y<=146){
    this.complete();this.line('啲積木留返陣間先砌。');return
   }
   this.mini.tap(x,y);return
  }
  super.tap(x,y)
 }
 tick(dt,x=0,y=0){
  const before=this.elapsed,chapter=this.chapter
  this.advanceMission(dt,x,y)
  if(!this.flags.trial&&this.elapsed>before){
   this.flags.stageTimes??={}
   this.flags.stageTimes[chapter]=(this.flags.stageTimes[chapter]||0)+(this.elapsed-before)
  }
  // No background music over films, decisive actions, or the purpose-built
  // chase/café/market/park cues. The original daily score fills calm play.
  const dedicated=['run','market','cafe','park','wander'].includes(this.eventId)
  if(!this.reel&&!this.cut&&!this.choice&&!dedicated&&!['opening','placed','decide','splash','hug','photo'].includes(this.step)&&this.t>=this.dailyNext){
   const parts=[['second',8.2],['third',11.67],['retort',1.07],['cafe',12.78]]
   const [part,len]=parts[this.dailyPart++%parts.length]
   this.audio.phrase?.(part);this.dailyNext=this.t+len+2.0
  }
 }
 advanceMission(dt,x=0,y=0){
  if(!this.mini&&!this.reel)return super.tick(dt,x,y)
  if(this.step!=='free')this.elapsed+=dt
  this.t+=dt
  const held=Math.hypot(x,y)>.12,fresh=held&&!this.axisHeld
  this.axisHeld=held
  if(!held)this.axisBlock=false
  if(this.reel){
   if(fresh){this.finishFilm();return}
   const m=this.reel
   if(this.films){
    const state=this.films.update(dt)
    m.t=this.films.time
    if(state)this.finishFilm(state<0)
   }else{
    m.t+=dt
    if(m.t>=shots[m.id].duration)this.finishFilm()
   }
   return
  }
  if(this.axisBlock)x=y=0
  const a=this.mini
  this.miniAge+=dt
  if(a.tick(dt,x,y)){this.complete();return}
  if(this.miniAge-this.lastSave>=1.25)this.save()
  if(!a.isOuting)this.music.activity(dt,this.eventId,a)
 }
 render(g){
  if(this.reel&&this.films?.render(g))return
  if(!this.mini){super.render(g);return}
  g.save()
  g.lineCap='round';g.lineJoin='round'
  this.mini.render(g)
  if(this.eventId==='toys'){
   g.fillStyle='#34271de8';g.beginPath();g.roundRect(778,88,158,46,10);g.fill()
   g.fillStyle='#fff8dd';g.font='bold 22px sans-serif';g.textAlign='center';g.textBaseline='middle'
   g.fillText('返回客廳',857,112)
  }
  g.restore()
 }
}
