import {drawKid,Acting} from '../shin.js'
import {drawMom,loadMom} from '../mom.js'
import {loadProps} from '../table.js'
import {loadViews} from '../views.js'
import {createAudio} from '../audio.js'
import {parts} from '../soundtrack.js'
import {cover,room,names,short,rect,txt,path,shadow} from './home.js'
import {createTofu} from './tofu.js'
const $=s=>document.querySelector(s),canvas=$('#game'),g=canvas.getContext('2d',{alpha:false}),ui=$('#paper'),dialog=$('#modal')
const clamp=(n,a,b)=>Math.min(b,Math.max(n,a))
const held=new Set(),root='kasukabe.v17.',assets={},records=[],modules=[null,'shiro','treasure','forest','moving']
let blocked=false
function read(key,d){try{return JSON.parse(localStorage.getItem(root+key))??d}catch{return d}}
function write(key,data){try{localStorage.setItem(root+key,JSON.stringify(data))}catch{blocked=true}}
for(let i=0;i<5;i++)records.push(read(i,{}))
const prefs=read('sound',{on:true,music:true,lang:'ja'})
const audio=createAudio({language:prefs.lang})
let index=-1,play=null,time=0,part=0,since=0,clock=[],pick=0,modal='',pendingSave=false
let sayText='',sayEnd=0,locked=false,pressed=null,pid=null,X=0,Y=0,focus=0,prev=0,lapse=0,fade=0,reel=null
let watchTime=0,extraTime=0,travel=false
let kidState=null,mood='',track=0,scheduled=0,hinted=false,idle=0
const tag=$('#goal small'),caption=$('#goal strong'),objective=$('#goal span'),sub=$('#sub'),act=$('#act'),pad=$('#pad')
const music={calm:['second','cafe','third'],chase:['first','runners','lastDash'],mystery:['train','pumpkin','retort'],joke:['retort','winLap','errand'],warm:['cafe','third','second']}
const effects={grass:'sock',wood:'wooden',leaf:'paper',rustle:'swish',whoosh:'swish',crate:'thud',pencil:'paper',knock:'double',squeak:'bounce',bark:'bop',snap:'click'}
const cues={bell:'bell',key:'clink',horn:'horn',whistle:'whistle',ting:'glint',wheel:'wheel',coin:'coin',crash:'crash',drip:'drip',spill:'spill'}
const icons={pause:'M8 5V19M16 5V19',menu:'M4 6H20M4 12H20M4 18H20',on:'M2 9H6L12 4V20L6 15H2ZM15 9Q18 12 15 15M18 5Q25 12 18 19',off:'M2 9H6L12 4V20L6 15H2ZM16 9L22 15M16 15L22 9'}
function icon(name){return '<svg viewBox="0 0 24 24"><path d="'+icons[name]+'"/></svg>'}
function sounds(){
 audio.mute(!prefs.on);audio.musicEnabled(prefs.music);audio.setLanguage(prefs.lang);play?.sound?.(prefs)
 $('#sound').innerHTML=icon(prefs.on?'on':'off');$('#sound').setAttribute('aria-label',prefs.on?'靜音':'開啟聲音')
 write('sound',prefs)
}
function fx(id){if(cues[id])audio.cue('fxC_'+cues[id]);else audio.fx(effects[id]||id)}
function score(id){
 if(index===0)return
 if(!id||!music[id])id='quiet'
 if(mood===id)return
 mood=id;scheduled=time+.13;track=0;audio.stopMusic(.15)
}
function spin(){
 if(travel||index===0||!prefs.music||!music[mood]||time<scheduled||!prefs.on)return
 const list=music[mood],name=list[track++%list.length],p=parts[name]
 audio.phrase(name);scheduled=time+p[2]-p[1]+(mood==='mystery'?9:mood==='joke'?6:3.8)
}
function say(s,seconds=2.8,who=''){sayText=who?who+'　'+s:s;sayEnd=time+seconds}
function marker(g,x,y,label,active=false){
 g.save();g.font='bold 17px system-ui,"Noto Sans CJK HK",sans-serif';let w=g.measureText(label).width+23
 x=clamp(x,w/2+4,956-w/2);y=clamp(y,78,503)
 g.translate(x,y+(active?Math.sin(time*5)*2:0))
 const color=active?'#ffe275':'#fff9e8'
 rect(g,-w/2,-16,w,32,11,color,1.9)
 path(g,'M-6 15L0 22L6 15',color,1.9)
 txt(g,label,0,6,17);g.restore()
}
function kid(g,x,y,h,dir=1,walk=0,emotion='idle'){
 const sign=dir<0?-1:1
 if(!kidState||time-kidState.t>.18||Math.hypot(x-kidState.x,y-kidState.y)>47)
   kidState={a:new Acting(sign),x,y,t:time}
 let {a}=kidState,delta=clamp(time-kidState.t,.001,.08),dx=x-kidState.x,dy=y-kidState.y
 const distance=Math.hypot(dx,dy/.55),w={x,y,drive:285,vx:dx/delta,vy:dy/delta,speed:distance/delta}
 if(!walk||distance<.01){w.vx=0;w.vy=0}
 const contact=a.update(delta,w,walk?distance:0,h,sign)
 if(contact&&index!==-1&&time-lapse>.11){fx(index===3?'grass':index===2||index===5?'sock':'step');lapse=time}
 Object.assign(kidState,{x,y,t:time})
 shadow(g,x,y,h*.32)
 drawKid(g,w,a,h,time,{shoes:[3,4,-1].includes(index),mood:({surprise:'wow',worry:'sheepish',happy:'smile'})[emotion]||emotion,gesture:index===-1?'spread':''})
}
const api={fx,music:score,say,marker,kid,save(){pendingSave=true},finish,choose,
 bg(g,n){g.drawImage(assets[n]||assets.tatami,0,0,960,540)},
 mom(g,x,y,h,dir=-1,emotion='idle'){drawMom(g,x,y,h,time,{look:dir,emotion})}}
function clear(){
 if(pressed)play?.release?.(true)
 held.clear();pressed=null;pid=null;X=Y=0;pad.firstElementChild.style.transform=''
}
function changed(){idle=0;hinted=false}
function save(){
 if(travel&&play?.story?.mini)write('street',play.story.mini.save())
 if(!play||index<0||index>4||modal==='end'||modal==='choice'||!play.snapshot)return
 const state=play.snapshot();if(!state)return
 const r=records[index];r.state=state;r.scene=play.scene;r.clock=clock.slice();r.watch=watchTime;r.extra=extraTime
 r.marks??={};if(!r.marks[r.scene])r.marks[r.scene]=structuredClone(state)
 write(index,r);pendingSave=false;since=0
}
function times(){return '操作 '+duration(stamp())+(extraTime>1?'　自由活動 '+duration(extraTime):'')+(watchTime>1?'　過場 '+duration(watchTime):'')}
function stamp(){return Math.round(clock.reduce((a,b)=>a+b,0))}
function duration(n){n=Math.round(n);return Math.floor(n/60)+' 分 '+String(n%60).padStart(2,'0')+' 秒'}
const buttons=()=>[...ui.querySelectorAll('button')]
function highlight(n){let b=buttons();focus=(n+b.length)%b.length;b.forEach((el,i)=>el.classList.toggle('active',i===focus))}
function close(){
 clear();dialog.hidden=true;modal='';ui.replaceChildren();audio.pause(false);audio.unlock();play?.pause?.(false);changed();prev=performance.now()
}
function el(type,s,parent=ui){const e=document.createElement(type);e.textContent=s;parent.append(e);return e}
function panel(type,tag,title,line,rows){
 clear();audio.pause(true);play?.pause?.(true);modal=type;dialog.hidden=false;ui.replaceChildren()
 if(tag)el('p',tag).className='tag'
 el('h2',title)
 if(line)el('p',line)
 rows.forEach(list=>{
  const row=el('div','');row.className=list.length>2?'row small':'row'
  list.forEach(([label,cb,note])=>{
   const btn=el('button',label,row);if(note)el('small',note,btn)
   // A touch ending on the canvas can produce a compatibility click on a
   // newly opened sheet. Require a new press on that button, except for
   // keyboard / assistive activation.
   let armed=false
   btn.onpointerdown=()=>{armed=true}
   btn.onpointercancel=()=>{armed=false}
   btn.onclick=e=>{if(locked||(e.isTrusted&&(e.detail||e.pointerType)&&!armed))return;armed=false;cb()}
  })
 })
 ui.scrollTop=0;highlight(0)
}
function choose(title,opts,fn){
 if(modal)return
 const all=opts.map((opt,i)=>[typeof opt==='string'?opt:opt[0],()=>{close();fx('select');fn(i);save()},typeof opt==='string'?'':opt[1]])
 panel('choice',short[index],title,'',all.length>2?[all.slice(0,2),all.slice(2)]:[all])
}
function confirm(n){
 if(!records[n].state)return begin(n,true)
 panel('reset',names[n],'重新開始這一篇？','目前的進度將會重設，已看過的結局仍會保留。',[[['保留進度',pause],['重新開始',()=>begin(n,true)]]])
}
function replay(){
 const marks=records[index].marks||{},ops=Object.keys(marks).map(i=>['第 '+i+' 場',()=>begin(index,false,Number(i))])
 const groups=[];while(ops.length)groups.push(ops.splice(0,3))
 panel('replay',names[index],'從哪一場重玩？','返回已到過的場景將取代當前進度。', [...groups,[['返回',()=>records[index].state?pause():finishPanel()]]])
}
function settings(){
 const actions=[
  ['配樂 '+(prefs.music?'開':'關'),()=>{prefs.music=!prefs.music;scheduled=time;sounds();settings()}],
  ['豆腐篇 '+(prefs.lang==='ja'?'日語':'國語'),()=>{prefs.lang=prefs.lang==='ja'?'zh':'ja';sounds();settings()}]]
 panel('settings','春日部的午後   ·   V17','操作與聲音','推動左下角控制桿，或點一下地面。靠近物件後按右邊的動作鍵，也可以直接點物件。\n鍵盤可用方向鍵或 WASD，空白鍵互動，H 提示，Esc 暫停。'+(blocked?'\n此瀏覽器暫時無法保存進度。':''),[actions,[['返回',()=>play?pause():close()]]])
 const old=el('a','打開舊版 V16.3');old.href='classic.html'
}
function pause(){
 if(!play)return settings()
 save()
 const rows=[[['繼續玩',close],['查看提示',()=>{close();giveHint()}]]]
 if(index<5){
  const repeat=()=>confirm(index)
  rows.push([['重選場次',replay],['本篇重來',repeat],['操作與聲音',settings]])
  if(play.roam)rows.push([['去街上走走',()=>{close();play.roam()}]])
 }else rows.push([[travel?'回到客廳':'出街散步',travel?lobby:stroll],['操作與聲音',settings]])
 rows.push([['回到選篇',()=>menu()],...(index===5?[]:[['去客廳',()=>lobby()]])])
 panel('pause',index===5?(travel?'自由散步':'野原家'):times(),'休息一下',play.task,rows)
}
function finish(label,detail){
 if(modal==='end'||!play)return
 const r=records[index]
 r.clock=clock.slice();r.done=true;r.ends=[...new Set([...(r.ends||[]),label])];r.last=[label,detail,times()];r.state=null
 write(index,r);finishPanel()
}
function finishPanel(){
 const r=records[index], [name,desc,tm]=r.last
 panel('end','第 '+(index+1)+' 篇完   ·   '+tm,name,desc,
  [[[index===4?'回到客廳':'下一篇  ·  '+short[index+1],()=>index===4?lobby():open(index+1)]],
  [['重選場次',replay],['再玩一次',()=>begin(index,true)],['回到選篇',()=>menu()]]])
}
function giveHint(){play?.help?.();say(play?.hint||play?.task||'',5);hinted=true}
function stop(){
 travel=false;clear();play?.dispose?.();play=null;reel=null;time=0;since=0;kidState=null;part=0;lapse=-1;fade=.25;pendingSave=false;changed();sayEnd=0;audio.reset();mood='';close()
}
function menu(){stop();index=-1;audio.environment('room');score('calm')}
function lobby(){stop();index=5;play=room(api,open,records,stroll);audio.environment('room');score('warm');say('點選物件，或走近後按右下角。')}
function stroll(){
 stop();index=5;travel=true;audio.warmC()
 const start={core:{step:'free',flags:{play:{id:'wander',state:read('street',{zone:'gate'})}}}}
 play=createTofu(api,start,assets,audio,prefs)
 say('點「街區地圖」看看附近，或到公園找小白。',3)
}
function open(n){
 if(locked)return
 pick=n
 const r=records[n]
 if(!r.state){
  if(!r.done||!r.last||!Object.keys(r.marks||{}).length)return begin(n,true)
  const route=Object.keys(r.marks).map(Number).filter(s=>s>1)
  const at=route.includes([6,2,4,2,3][n])?[6,2,4,2,3][n]:route.at(-1)
  const actions=[['再玩一次',()=>begin(n,true)]]
  if(at)actions.push([['換個反應','換位置救援','改一筆地圖','換一位隊友','改變搬屋次序'][n],()=>begin(n,false,at),'由第 '+at+' 場開始'])
  return panel('card',names[n],'上次的結局',r.ends.join('　／　'),[actions,[['返回',()=>play&&index<5&&!records[index]?.state?finishPanel():close()]]])
 }
 panel('card','第 '+(n+1)+' 篇',names[n],'已保存到第 '+r.scene+' 場。',[[['繼續故事',()=>begin(n)],['重新開始',()=>begin(n,true)]],[['返回',()=>modal==='card'&&play&&index<5&&records[index]?.last&&!records[index]?.state?finishPanel():close()]]])
}
async function begin(n,fresh=false,scene=0){
 if(locked)return
 locked=true
 try{
  const r=records[n];let state=scene?r.marks[scene]:fresh?null:r.state
  audio.unlock();$('#load').hidden=false
  let mod=n?await import('./'+modules[n]+'.js?v=17.0'):null
  stop();index=pick=n
  watchTime=scene||fresh?0:r.watch||0;extraTime=scene||fresh?0:r.extra||0
  clock=!scene&&!fresh&&r.clock?r.clock.slice():Array(6).fill(0)
  audio.warmC();audio.environment(['room','gate','room','park','entry'][n]);score('calm')
  if(fresh){r.marks={};r.state=null}
  if(scene){for(let s of Object.keys(r.marks))if(+s>scene)delete r.marks[s]}
  play=n?mod.default(api,state?structuredClone(state):null):createTofu(api,state?structuredClone(state):null,assets,audio,prefs)
  part=play.scene;save()
  if(n&&!sayEnd)say(play.task,2.2)
 }catch(e){console.error(e);menu();panel('error','載入中斷','未能開啟這一篇','請檢查連線後重試。',[[['再試一次',()=>begin(n,fresh,scene)],['選篇',close]]])}
 finally{$('#load').hidden=true;locked=false}
}
function point(e){const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*960/b.width,(e.clientY-b.top)*540/b.height]}
function coverHit(x,y,go){
 if(y>349&&y<520&&x>23&&x<937){pick=clamp(Math.floor((x-20)/184),0,4);if(go)open(pick)}
 else if(go&&((y>210&&y<287&&x<364)||(x>510&&y>66&&y<350)))lobby()
}
function interact(){changed();if(!play)open(pick);else play.act()}
function movePad(e){
 const b=pad.getBoundingClientRect()
 X=(e.clientX-b.left-b.width/2)/(b.width*.38);Y=(e.clientY-b.top-b.height/2)/(b.height*.38)
 const l=Math.hypot(X,Y)
 if(l<.14)X=Y=0;else {X/=Math.max(1,l);Y/=Math.max(1,l)}
 pad.firstElementChild.style.transform='translate('+X*73+'%,'+Y*73+'%)'
}
function hold(el,e){el.setPointerCapture(e.pointerId);e.preventDefault();audio.unlock();changed()}
pad.onpointerdown=e=>{if(modal||pid!==null)return;hold(pad,e);pid=e.pointerId;movePad(e)}
pad.onpointermove=e=>{if(e.pointerId===pid)movePad(e)}
pad.onlostpointercapture=()=>{pid=null;X=Y=0;pad.firstElementChild.style.transform=''}
function release(e){if(e.pointerId===pressed?.id){if(pressed.owner===play&&pressed.mini===play?.inputOwner)play?.release?.(e.type==='pointercancel');pressed=null}}
act.onpointerdown=e=>{if(modal||!play)return;hold(act,e);pressed={id:e.pointerId,owner:play,mini:play.inputOwner};interact()}
act.onpointerup=act.onpointercancel=act.onlostpointercapture=release
canvas.onpointerdown=e=>{
 if(modal||locked||pressed)return
 const [x,y]=point(e);hold(canvas,e)
 if(!play){coverHit(x,y,true);return}
 pressed={id:e.pointerId,owner:play,mini:play.inputOwner}
 play.tap(x,y)
}
canvas.onpointermove=e=>{if(modal)return;if(!play&&e.pointerType==='mouse')coverHit(...point(e),false)
 if(play&&pressed?.id===e.pointerId&&pressed.mini===play.inputOwner)play.drag?.(...point(e))}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=release
$('#goal').onclick=()=>{if(!modal)giveHint()}
$('#skip').onclick=()=>{play?.skip?.()}
$('#pause').onclick=pause
$('#sound').onclick=()=>{prefs.on=!prefs.on;sounds();audio.unlock();if(prefs.on){scheduled=time;fx('select')}}
window.addEventListener('keydown',e=>{
 const k=e.code
 if(!/^(Key[WASDHPQFX]|Arrow.+|Space|Enter|Escape|Digit[1-5])$/.test(k)||e.metaKey||e.ctrlKey||e.altKey||locked)return
 e.preventDefault()
 if(e.repeat)return
 audio.unlock();changed()
 const n=k.startsWith('Digit')?Number(k.slice(5))-1:-1
 if(modal){
  if(n>=0)buttons()[n]?.click()
  else if(k==='Escape'&&modal!=='choice')modal==='end'||(play&&index<5&&!records[index]?.state&&records[index]?.last)?menu():close()
  else if(k==='Enter'||k==='Space')buttons()[focus]?.click()
  else if(k.startsWith('Arrow'))highlight(focus+(['ArrowLeft','ArrowUp'].includes(k)?-1:1))
  return
 }
 if(['Escape','KeyP'].includes(k)){pause();return}
 if(!play){
  if(n>=0)open(n)
  else if(k==='Space'||k==='Enter')open(pick)
  else if(k==='KeyH'||k==='ArrowUp')lobby()
  else if(k.startsWith('Arrow'))pick=(pick+(k==='ArrowLeft'?-1:1)+5)%5
  return
 }
 if(k==='KeyH'){giveHint();return}
 if(play.navigate?.(k))return
 if(k==='Enter'||k==='Space'){pressed={id:k,owner:play,mini:play.inputOwner};interact()}
 else held.add(k)
})
window.addEventListener('keyup',e=>{held.delete(e.code);release({pointerId:e.code})})
const suspend=()=>{if(!modal&&!locked&&play)pause();else clear()}
window.addEventListener('blur',suspend)
window.addEventListener('pagehide',suspend)
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()})
document.oncontextmenu=e=>e.preventDefault()
function assign(el,v){v=v||'';if(el.textContent!==v)el.textContent=v}
let navMode
function paint(){
 const hide=!!modal
 if(navMode!==!!play){navMode=!!play;$('#pause').innerHTML=icon(play?'pause':'menu')}
 $('#nav').hidden=hide;$('#top').hidden=!play||hide;$('#controls').hidden=!play||hide||!!play?.cinema
 if(play){
  const cine=play.cinema
  $('#goal').hidden=!!cine;$('#skip').hidden=!cine
  assign(tag,index===5?(travel?'散步':'客廳'):short[index]+'  '+play.scene+'/6')
  assign(caption,play.title);assign(objective,play.task)
  assign(act,play.action||'互動');act.classList.toggle('long',(play.action||'').length>=4)
  $('#controls').classList.toggle('faded',!!play.byPad)
 }
 const message=time<sayEnd?sayText:play?.sub||''
 sub.hidden=hide||!message;sub.style.bottom=play?.story?.eventId==='wander'?'21%':'';assign(sub,message)
 g.save();g.setTransform(canvas.width/960,0,0,canvas.height/540,0,0);g.lineCap='round';g.lineJoin='round'
 if(play)play.draw(g);else cover(g,api,time,pick,records)
 if(fade>0){g.fillStyle='rgba(255,248,218,'+Math.min(.5,fade*2)+')';g.fillRect(0,0,960,540)}
 g.restore()
}
const dir=(a,b)=>+(held.has('Arrow'+a)||held.has('Key'+b))
function frame(now){
 const dt=clamp((now-(prev||now))/1000,0,.1);prev=now
 if(!document.hidden&&!locked){
  if(!modal){
   time+=dt;fade=Math.max(0,fade-dt);spin()
   if(play){
    let u=X+dir('Right','D')-dir('Left','A'),v=Y+dir('Down','S')-dir('Up','W')
    if(u||v)changed()
    if(index>0){if(Math.abs(u)>=Math.abs(v))v=0;else u=0}
    const l=Math.max(1,Math.hypot(u,v));u/=l;v/=l
    if(index<5){
     if(play.cinema)watchTime+=dt
     else if(play.exploring)extraTime+=dt
     else clock[play.scene-1]=(clock[play.scene-1]||0)+dt
     if(play.environment)audio.environment(play.environment)
    }
    const n=Math.max(1,Math.ceil(dt*90)),active=play
    for(let j=0;j<n&&active===play&&!modal&&!locked;j++)play.tick(dt/n,u,v)
    if(travel&&play&&!play.exploring){write('street',{zone:'gate'});lobby()}
    if(play&&play===active&&!modal){
     if(part!==play.scene){part=play.scene;changed();pendingSave=true}
     since+=dt;idle+=dt;if(pendingSave||since>2.4){
      if(travel){write('street',play.story.mini.save());since=0}
      else save()
     }
     if(index!==5&&idle>24&&!hinted&&!play.cinema)giveHint()
    }
   }
  }
  paint()
 }
 requestAnimationFrame(frame)
}
async function decode(src){const im=new Image();im.src=src;await im.decode();return im}
try{
 const keys=['tatami','partition','run12','dash12','gate','entry','lane','estate','works','market','alley','park','cafe','turn12','street12']
 await Promise.all([loadMom(),loadProps(),loadViews(),...keys.map(async(k,i)=>assets[k]=await decode((i<4?'':'places/')+k+'.webp'))])
 assets.bg=assets.tatami;assets.waitForScene=()=>true
 sounds();$('#load').hidden=true;score('calm');audio.environment('room');requestAnimationFrame(frame)
 if(location.hostname==='127.0.0.1'||location.hostname==='localhost')window.inspectGame=()=>({play,records,open,begin,menu,index,modal,audio,part,clock})
}catch(e){console.error(e);$('#load').textContent='畫面載入中斷。點此重試';$('#load').onclick=()=>location.reload()}
