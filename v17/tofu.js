import {Feature} from '../feature.js'
import {decisions} from '../route.js'
import {makeReel} from '../reel12.js'
import {neighbour} from '../neighbours.js'
import {drawKid,Acting} from '../shin.js'
import {Water} from '../water.js'
import {drawBasin} from '../basin.js'
import {drawTable,drawRug} from '../table.js'
import {baby} from '../endingC.js'
import {prop} from '../propsC.js'
import {rect,oval,txt,shadow,path} from './home.js'
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
// Keep the classic album and manual checkpoints independent of the anthology.
class Journey extends Feature {
 save(){
  this.savedAt=this.t
  if(this.mini){this.flags.play={id:this.eventId,state:this.mini.save?.()||{}};this.lastSave=this.miniAge}
 }
}
const ch=['','媽媽的差事','追上單車','一百日圓','遇見風間','公園的近路','回到家了']
export function createTofu(a,save,assets,audio,prefs){
 const film=makeReel(),decoder=document.body.firstElementChild
 film.sound(prefs.on)
 const r=new Journey(assets,audio,save?.core||null,film)
 r.albumKey='kasukabe.v17.album'
 let extra=save?.extra||null,end=false,visit=save?.visit||{},last=r.step
 let pose=new Acting(1),t=0,goal=null,water=new Water(),busy=false,flash=0
 function start(id){
  extra={id,x:id===1?310:118,y:410,dir:1,coin:false,bowl:false,bag:0,route:'',caught:false,acted:false}
  goal=null;t=0;pose=new Acting(1);water.reset()
  r.stopLine();audio.environment(id===1?'room':'alley');audio.phrase(id===1?'second':'third')
  a.say(id===1?'咦，媽媽話要攞邊兩樣嘢話？':'帶住豆腐點過呢條街呢？',2.3)
 }
 function exits(){
  const s=extra
  if(s.id===1)return [
   ...(!s.coin?[[171,433,s.bag?'找零錢':'坐墊','money']]:[]),
   ...(!s.bowl?[[490,361,'藍盆','bowl']]:[]),
   [724,378,'問媽媽','ask'],[850,457,'探小白','dog'],[358,317,'去玄關','leave']]
  return [[208,336,'問路','ask'],[461,324,'招呼','yield'],[758,338,'大路','street'],[778,465,'小徑','path']]
 }
 function nearest(){return exits().sort((u,v)=>Math.hypot(u[0]-extra.x,u[1]-extra.y)-Math.hypot(v[0]-extra.x,v[1]-extra.y))[0]}
 function arrival(id){
  const s=extra
  if(!s||!id)return
  if(id==='ask'){
   s.dir=-s.dir
   if(s.id===1)a.say(!s.coin?'一百日圓呀！好似壓咗喺坐墊下面。':!s.bowl?'攞埋枱上個盆呀！':'好喇，唔好倒瀉呀。',3,'美冴')
   else{visit.told=true;a.say('過咗人群，上面通菜檔，下面嗰條路直達工地。',4,'街坊')}
  }
  if(id==='dog'){visit.dog=true;a.fx('bark');a.say(s.bowl?'呢個唔係你個飯兜呀！':'小白，幫我搵硬幣呀！');if(!s.coin)s.bag=1}
  if(id==='money'){if(s.bag){s.coin=true;a.fx('coin');a.say(s.bowl?'哎呀，冇手添！夾住先。':'收好，唔可以用嚟買餅乾。')}else{s.bag=1;a.fx('cloth');a.say('有嘢閃閃吓喎！再點一下拾起。')}}
  if(id==='bowl'){s.bowl=true;visit.bowlFirst=!s.coin;a.fx('ting');a.say(s.coin?'個盆好輕咋。':'戴住先，咁就有手搵錢。')}
  if(id==='leave'){
   if(!s.coin||!s.bowl){a.say(!s.coin?'一百日圓喺邊呢？問吓媽媽。':'冇個盆，點裝豆腐呀？');return}
   visit.packed=true;extra=null;audio.stopMusic(.25);r.act('door');a.save()
  }
  if(id==='yield'){s.yield=5;a.say('唔該借一借，呢位係豆腐先生！');a.fx('bell')}
  if(id==='street'||id==='path'){
   visit.square=true;visit.road=id;extra=null;audio.stopMusic(.25)
   if(id==='path'){r.act('short');a.say('前面就係工程，唔使兜去菜檔。')}
   else{r.flags.steps=3;r.enter('way',true);a.say(visit.told?'照街坊講，睇住個路口。':'我記得呢度！')}
   a.save()
  }
 }
 function runner(i){
  const s=extra;return [395+99*i,345+(s.yield>0?0:(Math.sin(t*1.5+i*2.3)+1)*61)]
 }
 function advance(dt,u,v){
  t+=dt;const s=extra;s.yield=Math.max(0,(s.yield||0)-dt);flash=Math.max(0,flash-dt)
  if(u||v)goal=null
  if(goal){
   const dx=goal[0]-s.x,dy=goal[1]-s.y,l=Math.hypot(dx,dy)
   if(l<5){let id=goal[3];goal=null;arrival(id);return}
   u=dx/l;v=dy/l
  }
  let speed=s.id===1?240:212,X=clamp(s.x+dt*u*speed,75,895),Y=clamp(s.y+dt*v*speed,318,485)
  if(s.id===2)for(let i=0;i<3;i++){
   const [px,py]=runner(i)
   if(Math.abs(X-px)<47&&Math.abs(Y-py)<40&&Math.abs(X-px)<Math.abs(s.x-px)&&!s.yield){
    if(flash<=0){a.say('讓一讓，或按「借過」叫住佢。',2);a.fx('drip');water.impulse(5);flash=1.7}
    X=s.x;goal=null
   }
  }
  let dx=X-s.x,dy=Y-s.y,d=Math.hypot(dx,dy/.55)
  if(dx)s.dir=Math.sign(dx)
  Object.assign(s,{x:X,y:Y,vx:dx/dt,vy:dy/dt,speed:d/dt,drive:245})
  if(pose.update(dt,s,d,s.id===1?147:131,s.dir))a.fx(s.id===1?'sock':'step')
  if(s.id===2){const slip=water.tick(dt,s);if(slip){a.fx(slip);if(slip==='spill'){visit.splash=true;a.say('好彩，救得返！下一個彎行慢少少。')}}}
 }
 function action(){
  const s=extra
  if(!s)return r.answer()
  if(s.id===2&&s.x>296&&s.x<630&&!s.yield)return arrival('yield')
  let z=nearest()
  if(Math.hypot(s.x-z[0],s.y-z[1])<92)arrival(z[3]);else goal=z
 }
 function paint(g){
  const s=extra,h=s.id===1?147:131
  a.bg(g,s.id===1?'tatami':'alley')
  const actor=()=>{
   shadow(g,s.x,s.y,h*.35)
   drawKid(g,s,pose,h,t,{shoes:s.id===2,mood:s.id===1?(s.coin?'grin':'smile'):flash?'wow':'idle',carry:s.id===2?'full':s.bowl&&s.coin?'empty':s.coin?'coin':'',slosh:water.level,curd:water.curd,danger:water.danger})
   if(s.id===1&&s.bowl&&!s.coin){g.save();g.translate(s.x,s.y-h+14);g.rotate(Math.PI+.15);drawBasin(g,0,0,114);g.restore()}
  }
  if(s.id===1){
   drawRug(g,t,true);drawRug(g,t,false,{withoutSnack:true,lift:s.bag})
   if(!s.coin&&s.bag){oval(g,173,447,12,8,'#e3e6d6',1.8);txt(g,'100',173,450,8);if(t%1<.53)txt(g,'✦',192,438,20,'#fffce7')}
   a.mom(g,729,390,255,-1,'idle');baby(g,655,405,82,t,{reach:.65,joy:true})
   neighbour(g,'dog',851,457,76,t,{face:-1,react:visit.dog})
   if(s.y<403)actor()
   drawTable(g,t,{withoutPaper:true,withoutOrange:true,withoutTea:true})
   if(!s.bowl)drawBasin(g,493,355,100)
   if(s.y>=403)actor()
  }else{
   neighbour(g,'aunt',183,348,187,t,{face:1})
   for(let i=0;i<3;i++){const [x,y]=runner(i);shadow(g,x,y,36);neighbour(g,['lady','girl','man'][i],x,y,i===1?121:196,t,{walk:!s.yield,face:i===2?1:-1})}
   prop(g,'pot',817,384,55);actor()
   if(s.yield>0)txt(g,'請先過！',477,121,20,'#41322d')
  }
  const near=nearest()
  for(const z of exits()){
   if(z[3]==='yield'&&s.yield>0)continue
   a.marker(g,z[0],z[1]-({ask:218,dog:97,money:64,leave:96,bowl:83,yield:212}[z[3]]||64),z[2],z[3]===near[3])
  }
 }
 function pickTap(x,y){
  if(!extra){r.tap(x,y);return}
  const list=exits().map(z=>[z,Math.hypot(x-z[0],y-z[1]+({ask:218,dog:97,money:64,leave:96,bowl:83,yield:212}[z[3]]||64)),Math.hypot(x-z[0],y-z[1]+14)])
  let hit=list.sort((a,b)=>Math.min(a[1],a[2])-Math.min(b[1],b[2]))[0]
  goal=Math.min(hit[1],hit[2])<68?hit[0]:[clamp(x,75,895),clamp(y,318,485)]
 }
 const scenes=()=>extra?.id===1?1:extra?3:r.step==='gate'?6:[1,1,2,3,4,4,5,5,6][r.chapter]
 return {
  get scene(){return scenes()},get title(){return extra?extra.id===1?'錢放在哪裏？':'人來人往':r.mini?r.name:ch[scenes()]},
  get task(){return extra?extra.id===1?extra.coin&&extra.bowl?'從後面的趟門到玄關':'找出一百日圓和藍盆':'捧穩豆腐，穿過人群選一條路':r.task},
  get hint(){return extra?extra.id===1?'翻開坐墊，拾起硬幣。拿了盆再到趟門。':'按「借過」讓街坊停步，再往右走。':r.hint||r.task},
  get action(){return extra?extra.id===2&&extra.x>296&&extra.x<630&&!extra.yield?'借過':nearest()[2]:r.nearest[1]},
  get cinema(){return !extra&&!!(r.cut||r.reel||['placed','splash','hug'].includes(r.step))},
  get sub(){return extra?'':r.mini?.sub||(!r.mini&&r.text)||(!r.mini&&r.hint!==r.task?r.hint:'')},
  get byPad(){return !extra&&r.p?.y>387&&(r.p.x<165||r.p.x>795)},
  get roam(){return !extra&&!r.mini&&!this.cinema&&!r.choice&&!r.ended&&r.step!=='deliver'?()=>r.beginActivity('wander'):null},
  get inputOwner(){return r.mini||extra||r.step},get exploring(){return ['wander','toys','doorstep'].includes(r.eventId)},
  navigate(k){return !!r.mini?.navigate?.(k)},
  tick(dt,u,v){
   if(end)return
   if(extra){advance(dt,u,v);return}
   r.tick(dt,u,v)
   if(r.choice){const k=r.choice;a.choose(r.task,decisions[k].map(x=>x.slice(1)),i=>r.pick(i));return}
   if(!r.reel&&!r.mini&&!r.cut){
    if(r.step==='leave'&&!visit.packed)start(1)
    if(r.step==='lost'&&!visit.square)start(2)
    if(r.step==='gate'&&last!=='gate'&&visit.dog)a.say('喂小白，我個盆今次真係有嘢食！')
    if(r.ended){end=true;a.finish(r.branch==='hug'?'兩隻手都忙着':'飛來的豆腐','豆腐完整送到家了！'+(visit.splash?'雖然沿途弄濕了衣袖…':'')+(r.branch==='hug'?'妹妹也安全了。':'最後一刻，媽媽就慘了。'))}
   }
   last=r.step
  },
  act:action,tap:pickTap,help(){if(!extra)r.noteAim()},
  skip(){if(r.reel)r.finishFilm();else r.skip()},
  release(c){if(!extra)r.release(c)},drag(x,y){r.mini?.drag?.(x,y)},
  pause(v){film.freeze(v)},sound(p){film.sound(p.on);film.dub(p.lang)},
  dispose(){film.stop();if(decoder?.tagName==='VIDEO'){decoder.removeAttribute('src');decoder.load();decoder.remove()}},
  draw(g){if(extra)paint(g);else r.render(g)},
  snapshot(){
   r.save()
   const step=r.step==='opening'?'comic':['photo','splash','hug','decide'].includes(r.step)?'placed':r.step
   return structuredClone({core:{v:2,step,flags:r.flags,time:r.elapsed},extra,visit})
  },get story(){return r}
 }
}
