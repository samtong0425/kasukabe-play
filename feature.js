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
import {home} from './home12.js'

const games={toys,run:chase,vendor,map:mapWalk,market,cafe,bridge:bridgeRun,park,home}
const arrival={ask:'toys',sprint:'run',take:'vendor',turn:'map',through:'market',sitting:'cafe',rested:'cafe',around:'bridge',plank:'bridge',path:'park',team:'park',deliver:'home'}
const leadIn={run:'chase',market:'pumpkin',cafe:'cafe',bridge:'works',park:'park',home:'home'}
const nextShot={comic:'errand',ask:'errand',leave:'chase',sprint:'stop',join:'queue',next:'take',take:'take',lost:'lost',turn:'kazama',market:'kazama',dodge:'pumpkin',through:'cafe',cafe:'cafe',sitting:'works',rested:'works',works:'works',around:'park',plank:'park',passed:'park',park:'park',team:'home',path:'home',deliver:'proud',placed:'grab',decide:'grab'}
const baseCues={errand:'errand',stop:'call',queue:'line',take:'take',lost:'lost',kazama:'kazama',cafe:'couple',home:'home',proud:'proud',grab:'grab'}
export const activityNames={toys:'小車入庫',run:'追上單車',vendor:'豆腐小幫手',map:'迷路了',market:'南瓜大逃亡',cafe:'隔籬枱的秘密',bridge:'道路工程',park:'公園衝刺',home:'客廳大作戰'}
export class Feature extends Episode{
 constructor(assets,audio,save=null,movie=null){
  super(assets,audio,save)
  this.films=movie;this.music=new ActionMusic(audio)
  this.mini=null;this.reel=null;this.eventId='';this.wired=true
  this.flags.plays??={}
  if(!save)this.watch('horn',()=>this.prime('comic'))
  else this.onArrival(true)
 }
 get name(){return this.mini?activityNames[this.eventId]:super.name}
 get nearest(){return this.mini?['',this.mini.label]:this.reel?['','接手']:super.nearest}
 get task(){return this.mini?.task||super.task}
 get hint(){
  if(this.reel)return this.films?.prompt||''
  return this.mini?this.mini.task:super.hint
 }
 get text(){
  if(this.reel){
   const s=shots[this.reel.id]
   return s.sub.find(([a,b])=>this.reel.t>=a&&this.reel.t<b)?.[2]||''
  }
  if(this.mini)return this.mini.sub||''
  return super.text
 }
 get shot(){return this.reel||(!this.mini&&super.shot)}
 get plate(){return this.mini?activityNames[this.eventId]:super.plate}
 prime(step){
  const key=nextShot[step]
  if(key&&!this.reel)this.films?.prime(key,this.audio.language)
 }
 watch(id,after,fallback){
  this.stopLine();this.audio.stopMusic()
  this.music.clear();this.audio.environment?.('film')
  this.reel={id,after,fallback,t:0}
  this.films?.show(id,this.audio.language)
 }
 finishFilm(failed=false){
  const q=this.reel
  if(!q)return
  this.films?.stop();this.reel=null;this.audio.environment?.(this.place)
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
  this.mini=games[id](this,prior)
  this.save()
  this.prime(this.step)
 }
 save(){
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
  if(id==='cafe')this.flags.chat=1
  if(id==='home'){this.cue('reply');this.reply=true}
  if(id==='run')this.cue('wheel')
  if(id==='map')this.line('認得喇！頭先就係喺呢度轉彎。')
  this.save();this.prime(this.step)
 }
 enter(step,force=false,resumed=false){
  // A visitor who walks past the café can still hear the exchange outside.
  if(step==='works'&&this.step==='cafe'&&!this.flags.plays?.cafe){
   this.flags.seat='pass';step='rested'
  }
  if(step==='photo')this.flags.finishTime??=Math.floor(this.elapsed)
  super.enter(step,force,resumed)
  if(this.wired)this.onArrival(resumed)
 }
 onArrival(resumed=false){
  const eventId=arrival[this.step]
  if(eventId&&!this.flags.plays[eventId]){
   const prev=this.flags.play?.id===eventId?this.flags.play.state:null
   const start=()=>this.beginActivity(eventId,prev)
   const film=leadIn[eventId]
   if(film&&!resumed)this.watch(film,start)
   else start()
   return
  }
  if(!resumed&&this.step==='lost'){
   this.watch('lost',()=>this.prime('turn'),()=>this.cue('lost'));return
  }
  if(!resumed&&this.step==='placed'){
   this.watch('proud',()=>this.prime('placed'),()=>this.cue('proud'));return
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
  if(id==='listen'&&this.flags.plays.cafe){
   this.line('我想知豆腐加蛋黃醬得唔得喎。');this.sound('chuckle');return
  }
  super.act(id)
 }
 noteAim(){if(!this.mini)super.noteAim()}
 answer(){
  if(this.reel)return this.finishFilm()
  if(this.mini){this.mini.answer();return}
  super.answer()
 }
 tap(x,y){
  if(this.reel)return this.finishFilm()
  if(this.mini){this.mini.tap(x,y);return}
  super.tap(x,y)
 }
 tick(dt,x=0,y=0){
  if(!this.mini&&!this.reel)return super.tick(dt,x,y)
  this.elapsed+=dt;this.t+=dt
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
  this.music.activity(dt,this.eventId,a)
 }
 render(g){
  if(this.reel&&this.films?.render(g))return
  if(!this.mini){super.render(g);return}
  g.save()
  g.lineCap='round';g.lineJoin='round'
  this.mini.render(g)
  g.restore()
 }
}
