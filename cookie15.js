// One paper packet, one owner. Only settled prop states survive a cut or reload.
// The hand pose and towel timing are local to this visit to the room.
import {placeProp} from './table.js'
const ease=u=>u<=0?0:u>=1?1:u*u*(3-2*u)
const before=step=>step==='comic'||step==='ask'
const later=step=>step==='deliver'||step==='placed'||step==='decide'||step==='free'
const owners=new Set(['mat','hand','hidden','mom','eaten'])
const mat=(label)=>({id:'snack',label,x:153,y:462,fx:195,fy:514,rx:54,ry:33})
const biteTime=.46,caughtAt=3.35,release=.245,catchTime=1.04

export class Cookie {
 constructor(room,save){
  this.room=room
  const flags=room.chapter.flags,old=save?.flags?.cookie||flags.cookie
  const state=old?.v===1&&owners.has(old.at)?{...old}:{v:1,at:flags.snack?'eaten':'mat',noticed:'none'}
  // A reload mid-reach restores the packet and never replays the rustle.
  if(state.at==='hand')state.at='mat'
  flags.cookie=this.state=state
  this.reset()
 }
 reset(){
  this.beat='';this.time=0;this.fold=0;this.hush=0
  this.flight=null;this.showReturn=false
 }
 get game(){return this.room.chapter}
 get target(){
  const s=this.state,step=this.game.step
  if(before(step)){
   if(s.at==='mat')return mat('拎餅乾')
   if(s.at==='hand')return {...mat('收埋'),fx:this.room.p.x,fy:this.room.p.y}
  }
  if(step==='deliver'&&s.at==='hidden'&&!s.covered)return mat('遮一遮')
  if(step==='free'){
   if(s.at==='hidden'||s.at==='mat')return mat('食餅乾')
   if(s.at==='mom')return {id:'snack',label:'攞返餅乾',x:this.room.mx-77,y:this.room.my-155,
    fx:this.room.mx-90,fy:this.room.my-20,rx:35,ry:35}
  }
  return null
 }
 get action(){return this.state.at==='hand'?this.target:null}
 get bite(){
  if(!this.action)return null
  const {p,h}=this.room
  return {id:'biteCookie',label:'食一啖',x:p.x-20,y:p.y-h*.70,fx:p.x,fy:p.y,rx:56,ry:40}
 }
 get hint(){
  if(this.action)return '再點坐墊收埋，點小新食一啖，行開就放低'
  if(this.game.step==='deliver'&&this.state.at==='hidden'&&!this.state.covered)
   return '坐墊露咗一角！用腳遮住，定係先放低盆？'
  return ''
 }
 start(beat){this.beat=beat;this.time=0}
 commit(at,noticed){
  const s=this.state
  s.at=at
  if(noticed)s.noticed=noticed
  this.game.save()
 }
 touch(bite=false){
  const g=this.game,s=this.state,r=this.room
  if(!this.target)return
  r.until=0;r.selected=null;r.marker=null
  if(g.step==='deliver'){
   this.start('cover');s.covered=true
   g.sound('cloth');g.line('我……我幫手壓平個坐墊啫。',2.25)
   g.save();return
  }
  if(g.step==='free'){
   const offered=s.at==='mom'
   this.start(offered?'treat':'eat')
   this.commit('eaten')
   g.sound('paper');g.line(offered?'今次騰到隻手喇！':'終於可以慢慢食喇。',2)
   return
  }
  if(s.at==='mat'){
   if(bite)return
   g.flags.book=true
   this.start('reach')
   this.commit('hand','heard')
   g.sound('paper')
   return
  }
  if(s.at==='hand'){
   this.start(bite?'eat':'hide')
   this.commit(bite?'eaten':'hidden')
   if(!bite)g.sound('cloth')
  }
 }
 end(id){
  const s=this.state
  this.flight=null
  if(s.at==='hand'){
   this.start('');this.commit('mat')
  }
  if(id==='deliver'&&s.at==='hidden'&&!s.covered)this.start('glance')
 }
 tick(dt,walking){
  const g=this.game,s=this.state
  if(!before(g.step)&&!later(g.step))return
  const t=this.time+=dt
  const crossed=at=>t>=at&&t-dt<at
  this.hush=Math.max(0,this.hush-dt)
  if(s.at==='hand'){
   if(walking){
    this.start('cancel');this.commit('mat')
    return
   }
   if(crossed(1.54)){g.sound('paper');this.hush=1.9}
   if(t>=caughtAt){
    const {x,y}=this.room.p
    this.flight={x,y}
    this.start('caught')
    this.commit('mom','seen')
    g.line('「食完飯先！」……我淨係睇吓咋。',2.15)
   }
  }
  if(this.beat==='caught'&&crossed(catchTime)){
   this.flight=null;g.sound('cloth')
  }
  if((this.beat==='eat'||this.beat==='treat')&&crossed(biteTime))g.sound('bite')
  if(!this.hush)this.fold+=dt
  if(g.step==='deliver'&&!this.showReturn&&g.age>.48){
   this.showReturn=true
   if(!s.returned&&(s.at==='hidden'||s.at==='mom')){
    s.returned=true
    if(s.at==='hidden'&&!s.covered){
     g.sound('paper');this.start('peek')
    }else if(s.at==='mom'){
     g.line('餅乾畀返我？……我邊有手呀！',2)
     this.start('offer')
    }
    g.save()
   }
  }
 }
 get facing(){
  if(this.state.at==='hand')return -1
  if(this.beat==='eat'&&this.time<1.2||this.beat==='hide'&&this.time<.35||this.beat==='cover'&&this.time<1.3)return -1
  if(this.beat==='glance')return this.time<.88?-1:1
  if(this.beat==='caught'||this.beat==='hide'||this.beat==='treat')return this.time<2.15?1:0
  return 0
 }
 pose(base){
  const s=this.state,t=this.time,beat=this.beat,r=this.room
  if(!before(this.game.step)&&!later(this.game.step)||r.a.walk)return base
  if(s.at==='hand'){
   const pick=ease((t-.18)/.4),warning=t>=1.54
   return {...base,gesture:'packet',carry:'',packetVisible:t>=.18,lift:pick,
    rustle:Math.sin((t-1.54)*38)*ease((t-1.54)/.09)*(1-ease((t-1.64)/.25)),look:warning?1.9:-1.25,
    mood:warning?'sneak':t<.55?'idle':'impish',lean:19*(1-pick)+4,
    tilt:warning?-.18:.34*(1-pick),accent:2.5*(1-pick)}
  }
  if(beat==='hide'&&t<1.9){
   if(t<.31)return {...base,gesture:'packet',lift:1-ease(t/.31),tilt:.29,lean:17,look:1.8,mood:'sneak'}
   return {...base,gesture:'thinking',think:ease((t-.39)/.28),mood:t<1.27?'sneak':'impish',look:t<1.1?-1.7:1,tilt:t<1.18?-.05:-.19}
  }
  if((beat==='eat'||beat==='treat')&&t<1.42){
   return {...base,gesture:t<.83?'bite':'',raise:1-ease((t-.62)/.21),bite:ease(t/.38),tilt:t<.44?.04:-.16,
    accent:t<.46?0:Math.sin(t*24),mood:t<.53?'impish':'smile',look:1}
  }
  if(beat==='caught'&&t<2.1)return {...base,gesture:t<.6?'spread':'thinking',open:ease(t/release)*(1-ease((t-.38)/.22)),
   think:ease((t-.6)/.23),look:1.75,tilt:t<.67?-.26:.05,mood:t<.77?'wow':'sheepish'}
  if(beat==='glance'&&t<1.35)return {...base,mood:'sneak',look:t<.64?-1.65:1.72}
  if(beat==='cancel'&&t<.84)return {...base,mood:'sneak',look:-1.65}
  if(beat==='cover'&&t<2.2)return {...base,tilt:-.19,look:t<.72?-1:1.8,mood:'sneak',lean:12}
  if(beat==='offer'&&t<2.5||beat==='peek'&&t<2.2)return {...base,look:beat==='peek'&&t<1?-1.8:1.8,
   mood:t<.72?'wow':'sheepish',tilt:-.14}
  return base
 }
 get mother(){
  const s=this.state,t=this.time,b=this.beat
  if(s.at==='mom')return {packet:!this.flight,offering:this.flight?ease(t/.32):1,emotion:b==='caught'&&t<2?'dry':later(this.game.step)?'happy':'wait'}
  if(s.at==='hand')return {foldClock:this.fold,emotion:t<1.54?'idle':t<2.63?'wait':'dry',glance:t>.82?6:0}
  if(b==='glance'&&t<1.36||b==='hide'&&t<1.35||b==='eat'&&t<1.05||b==='cover'&&t<2||b==='peek'&&t<1.5)
   return {emotion:'wait',glance:5,foldClock:this.fold}
  if(b==='treat'&&t<1.7)return {emotion:'happy'}
  return {foldClock:this.fold}
 }
 get rug(){
  const s=this.state,t=this.time
  const tucked=s.at==='hidden'
  const peek=tucked&&later(this.game.step)&&!s.covered
  const lift=this.beat==='hide'?Math.sin(Math.PI*Math.min(t/.5,1)):
   this.beat==='cover'?1-ease(t/.31):peek?ease((this.game.age-.42)/.53):0
  return {withoutSnack:s.at!=='mat'&&!(s.at==='hand'&&t<.18),tucked,lift,
   reveal:peek?this.game.step==='deliver'?ease((this.game.age-.42)/.53):1:this.beat==='cover'?1-ease(t/.31):0}
 }
 airborne(g){
  if(!this.flight)return
  // While the arm opens he pulls the packet across his shirt. Release
  // it only after the turn, so it never cuts across his own eyes.
  const q=Math.max(0,Math.min(1,(this.time-release)/(catchTime-release))),r=this.room
  const wrist=ease(this.time/release)
  const startX=this.flight.x-20+84*wrist,startY=this.flight.y-63-22*wrist
  const x=startX+(r.mx-85-startX)*q
  const y=startY+(r.my-159-startY)*q-4*q*(1-q)*120
  g.save();g.translate(x,y);g.rotate(q*2*Math.PI)
  placeProp(g,'snack',0,0,1.18-.21*q,0,1.33)
  g.restore()
 }
}
