import {loadViews} from './views.js'
import {checkpoint} from './episode.js'
import {Feature,activityNames} from './feature.js'
import {makeReel} from './reel12.js'
import {places,labels,beats,decisions} from './route.js'
import {info} from './cueC.js'
import {Room} from './play.js'
import {loadProps} from './table.js'
import {createAudio} from './audio.js'
const $=s=>document.querySelector(s)
const stage=$('#stage'),c=$('canvas'),g=c.getContext('2d',{alpha:false})
const bg=new Image(),menu=$('#menu'),begin=$('#begin'),pad=$('#pad'),thumb=$('#thumb')
let r=null,prev=0,cut=0,H=540,muted=false,hold=false,testing=false,pausedByRotation=false
let ax=0,ay=0,drag=null,finger=null,contextLabel='',showUntil=-1,message=''
const held=new Set(), assets={bg}
const movie=makeReel()
const theatre=$('#theatre'),objective=$('#objective'),choices=$('#choices'),credits=$('#credits')
const options=[...choices.querySelectorAll('button')]
const tapes=[...credits.querySelectorAll('[data-tape]')]
let mode='title',askAgain=false,lastChoice='',lastCredit='',artReady=false
function ready(){
 const s=checkpoint()
 $('#fresh').hidden=!s?.flags.delivered
 label('#begin',s?(s.flags.delivered?'重看結局':'繼續買豆腐'):'開始買豆腐')
 label('#help',s?(s.flags.delivered?'已送達豆腐，可重玩最後一幕或重新出發':'第 '+beats[s.step][0]+' 幕　'+(activityNames[s.flags.play?.id]||beats[s.step][2])):'第 246 集 C　八幕故事，九項挑戰　·　推控制桿或點畫面走動')
}
function episodeTime(){
 const sec=Math.floor(r.flags.finishTime??r.elapsed)
 return Math.floor(sec/60)+' 分 '+String(sec%60).padStart(2,'0')+' 秒'
}
function chapterUI(){
 const ep=mode==='story'
 $('#timer').hidden=ep
 objective.hidden=!ep||!!r.shot
 credits.hidden=!ep||!r.ended
 choices.hidden=!ep||!r.choice
 stage.classList.toggle('question',!choices.hidden)
 stage.classList.toggle('completed',!credits.hidden)
 stage.classList.toggle('filming',ep&&(!!r.cut||!!r.reel||['splash','hug'].includes(r.step)))
 stage.classList.toggle('activity',ep&&!!r.mini)
 stage.classList.toggle('map',ep&&r.eventId==='map')
 stage.classList.toggle('onfilm',ep&&!!r.reel)
 if(ep&&r.mini){
  const q=Math.max(0,Math.min(1,Number(r.mini.progress)||0))
  objective.style.setProperty('--complete',String(q))
 }
 if(!ep)return
 label('#num',r.chapter+' / 8')
 label('#objective b',r.name)
 objective.title=r.task
 if(r.choice){
  if(lastChoice!==r.choice){
   const pair=decisions[r.choice]
   label('#choices strong',r.task)
   options.forEach((b,i)=>{
    b.querySelector('span').textContent=pair[i][1]
    b.querySelector('small').textContent=pair[i][2]
   })
   choices.classList.toggle('timed',r.choice==='finish')
   choices.setAttribute('aria-label',r.task)
  }
  options.forEach((b,i)=>b.classList.toggle('selected',i===r.selection))
  if(r.choice==='finish')$('#choices i').style.transform='scaleX('+Math.max(0,1-(r.t-r.choiceFrom)/4)+')'
 }
 lastChoice=r.choice
 if(r.ended&&lastCredit!==r.branch){
  lastCredit=r.branch
  const both=r.album.splash&&r.album.hug
  for(const b of tapes){
   const key=b.dataset.tape
   b.disabled=!r.album[key]
   b.textContent=b.disabled?'未解鎖':key==='splash'?'飛來的豆腐':'忙碌的雙手'
   b.classList.toggle('active',key===r.branch)
  }
  label('.success span', (both?'兩個結局都看過了':'結局相簿　1 / 2')+'　·　'+episodeTime())
 }
}
function showMenu(){
 if(!r)return
 const ep=mode==='story'
 label('#goal',ep?r.plate+'　'+r.task:'左邊是飯廳，正後方是走廊')
 label('#tip',ep&&r.mini?'用控制桿或直接點畫面。右下角按鈕會隨情況改變。':ep&&r.carry==='full'?'直路可以跑，轉彎前收慢，停步讓水面回穩。':'推控制桿或點地面移動，按右下角手掌互動。')
 $('#progress').hidden=!ep
 $('#assist').hidden=!ep
 if(ep){
  label('#assist','協助　'+(r.flags.support?'自動':'關閉'))
  $('#progress').replaceChildren(...labels.map((v,i)=>{
   const dot=document.createElement('span')
   dot.className=i<r.chapter-1?'past':i===r.chapter-1?'now':''
   dot.textContent=i+1;dot.title=v;return dot
  }))
 }
 askAgain=false;label('#repeat','由頭再玩')
}
function titleScreen(){
 movie.stop();movie.freeze(false);clearPad();audio.reset();audio.pause(false);testing=false;hold=false
 if(menu.open)menu.close()
 mode='title';r=new Room(bg,audio);stage.className='title'
 lastCredit='';lastChoice='';contextLabel=''
 ready();chapterUI();paint();prev=performance.now()
}

let preferred='ja'
try{ if(localStorage.getItem('kasukabe.living.voice')==='zh')preferred='zh' }catch{}
const audio=createAudio({language:preferred})
let musicOn=true
try{musicOn=localStorage.getItem('kasukabe.score')!=='off'}catch{}
function applyMusic(){
 audio.musicEnabled(musicOn)
 label('#music',musicOn?'配樂　開':'配樂　關')
 $('#music').setAttribute('aria-pressed',String(musicOn))
}
applyMusic()
$('#music').onclick=()=>{
 musicOn=!musicOn;applyMusic()
 try{localStorage.setItem('kasukabe.score',musicOn?'on':'off')}catch{}
 label('#feedback',musicOn?'配樂會跟隨動作響起':'保留對白、環境聲及過場原聲')
}
const voiceBtns=Array.from(document.querySelectorAll('[data-voice]'))
function sayNotice(msg,secs=1.8){message=msg;showUntil=r.t+secs}
function size(){
 if(!c.clientWidth||!c.clientHeight)return
 const cw=c.clientWidth,ch=c.clientHeight
 H=540;cut=0
 if(r)r.crop=Math.max(0,cut)
 const scale=Math.min(devicePixelRatio||1,2,1920/cw)
 c.width=Math.round(cw*scale);c.height=Math.round(ch*scale)
 g.setTransform(c.width/960,0,0,c.height/H,0,-cut*c.height/H)
 g.imageSmoothingEnabled=true
 if(r)paint()
}
function paint(){
 r.render(g)
 if(r.title){stage.classList.toggle('listening',audio.speaker==='mom');return}
 chapterUI();stage.classList.toggle('done',r.free)
 stage.classList.toggle('shot',!!r.shot||r.camera.k>1.35)
 const left=Math.ceil(Math.max(0,20-r.t))
 label('#film time','0:'+String(left).padStart(2,'0'))
 $('#film i').style.transform='scaleX('+Math.max(0,1-r.t/20)+')'
 label('#sub',r.text)
 const activeActor=r.mini?.p||r.p
 const fadePad=activeActor.x<204&&activeActor.y>369,fadeAct=activeActor.x>760&&activeActor.y>355
 stage.classList.toggle('byPad',fadePad)
 stage.classList.toggle('byAct',fadeAct)
 const blocked=!muted&&audio.status!=='running'&&!hold&&r.t>.31
 let msg=mode==='story'&&r.reel?r.hint:mode==='story'?(blocked?'輕點一下開啟聲音':showUntil>r.t?message:r.hint):blocked?'輕點一下開啟聲音':showUntil>r.t?message:r.t<4.68&&!r.startedMoving?'推控制桿，或輕點地面走動':r.t>=20&&r.t<24.2?'左邊是飯廳，正後方是走廊':''
 label('#notice',msg)
 const action=mode==='story'?r.nearest[1]:r.t<5.3?'回應':r.nearest[1]
 if(contextLabel!==action){
  label('#action span',action)
  $('#action').setAttribute('aria-label',action)
  contextLabel=action
 }
}
function label(s,txt){
 const e=$(s)
 if(e.textContent!==txt)e.textContent=txt
}
function axis(){
 let x=(+held.has('ArrowRight')||+held.has('KeyD'))-(+held.has('ArrowLeft')||+held.has('KeyA'))
 let y=(+held.has('ArrowDown')||+held.has('KeyS'))-(+held.has('ArrowUp')||+held.has('KeyW'))
 return [x||ax,y||ay]
}
let lastRender=-1000,sampleNo=0
const stamps=[]
let lastFrame=null
function resetMeter(){stamps.length=0;lastFrame=null}
function sampleFrame(now){
 if(r.title||r.free&&!(r.p.moving||r.t<r.until)) {lastFrame=null;return}
 if(lastFrame===null)stamps.length=0
 lastFrame=now
 stamps.push(now)
 while(stamps.length>2&&now-stamps[0]>5000)stamps.shift()
}
function fps(){
 const d=(stamps.at(-1)||0)-(stamps[0]||0)
 if(d<600)return ''
 return '最近 '+(d/1000).toFixed(1)+' 秒平均 '+Math.round((stamps.length-1)*1000/d)+' FPS'
}
function advance(){
 const now=performance.now(),elapsed=prev?(now-prev)/1000:0
 prev=now
 if(!r||hold||document.hidden||portrait.matches||elapsed<=0)return
 if(r.title){r.t+=elapsed;return}
 const [x,y]=axis()
 const n=Math.min(600,Math.ceil(elapsed*120))
 const slow=elapsed>.18
 // When a frame is late, discard stale Foley but keep the last 180 ms
 // audible. The story and theatre run the same interior timeline.
 const room=r.room||r
 for(let j=0;j<n;j++){
  if(slow)room.catchingUp=(n-1-j)*elapsed/n>.18
  r.tick(elapsed/n,x,y)
 }
 if(slow){room.catchingUp=false;restoreLine()}
}
function frame(){
 const now=performance.now()
 if(!hold&&!document.hidden&&!portrait.matches){
  advance()
  const active=r.p.moving||r.a.rest<.45||r.t<r.until+.45||r.a.shown!==r.a.sector||
    [r.makeSpace,r.pink,r.fold].some(value=>value>0&&value<1)
  if((!r.title&&(!r.free||active))||now-lastRender>39){paint();sampleFrame(now);lastRender=now}
 }
 requestAnimationFrame(frame)
}
function clearPad(){
 held.clear();drag=null;finger=null;ax=ay=0;thumb.style.transform='';pad.classList.remove('drag')
}
function beginPlay(kind='story',save=null){
 if(!r||portrait.matches)return
 clearPad();resetMeter();prev=performance.now();hold=false;testing=false;showUntil=-1
 if(menu.open)menu.close()
 audio.reset();audio.stopVoice();audio.pause(false);audio.unlock()
 movie.stop();movie.freeze(false);movie.sound(!muted)
 mode=kind;lastChoice='';lastCredit='';askAgain=false
 if(kind==='story')r=new Feature(assets,audio,save,movie)
 else {r=new Room(bg,audio);r.reset(false)}
 stage.className='';begin.blur();theatre.blur();c.focus({preventScroll:true});paint()
 if(audio.voiceStatus==='unavailable')sayNotice('對白未能載入，已開啟字幕')
}
function restoreLine(){
 if(mode==='story'){if(!r.reel&&!r.mini)r.speakAgain();return}
 const a=r.who
 if(a&&!muted&&!audio.voicing(audio.language+a[0]))audio.say(a[0],a[1])
}
function pause(reason=''){
 if(!r||r.title||hold)return
 advance();r.mini?.release?.()
 if(mode==='story'&&r.mini)r.save()
 movie.freeze(true);clearPad();hold=true;audio.pause(true)
 showMenu();label('#feedback',reason||(mode==='story'?(r.storage?'已玩 '+episodeTime()+'　進度儲存在此瀏覽器':'此瀏覽器未能儲存進度'):fps()||'可切換配音或試聽'))
 menu.showModal()
}
function resume(){
 if(!hold||portrait.matches)return
 testing=false;hold=false;resetMeter();prev=performance.now();menu.close();audio.stopVoice();audio.pause(false);audio.unlock();movie.freeze(false);restoreLine()
}
function setMute(on){
 muted=on;movie.sound(!muted);audio.mute(muted)
 $('#mute use').setAttribute('href',muted?'#off':'#sound')
 $('#mute').setAttribute('aria-label',muted?'開聲':'靜音');$('#mute').title=muted?'開聲':'靜音'
 if(!muted){audio.unlock();if(r&&!r.title&&!hold)restoreLine();if(!hold)audio.fx('click')}
}
function showLang(){
 const lang=audio.language==='ja'?'日語':'國語'
 label('#lang',lang);label('#toggleLang','配音　'+lang)
 for(const el of voiceBtns)el.setAttribute('aria-pressed',String(el.dataset.voice===audio.language))
 return lang
}
function selectLang(next){
 audio.setLanguage(next);movie.dub(next);if(mode==='story'&&r?.speech){const q=info(r.speech.id,next);if(q)Object.assign(r.voice,q,{end:r.voice.at+q.duration,subEnd:r.voice.at+q.subDuration})}
 try{localStorage.setItem('kasukabe.living.voice',next)}catch{}
 return showLang()
}
showLang()
for(const el of voiceBtns)el.onclick=()=>{
 if(!r||!r.title||portrait.matches)return
 selectLang(el.dataset.voice)
 if(muted)setMute(false)
 audio.unlock();audio.say(3)
}
function chooseLang(){
 const lang=selectLang(audio.language==='ja'?'zh':'ja')
 if(hold){if(testing){testing=false;audio.pause(true);audio.stopVoice()}label('#feedback','已選擇'+lang);return}
 if(!r||r.title)return
 audio.unlock();if(mode!=='story'||!r.speech){audio.stopVoice();restoreLine()}sayNotice(lang+'配音')
}
const portrait=matchMedia('(max-aspect-ratio:1/1)')
window.addEventListener('resize',()=>{size();if(portrait.matches)pause('橫放手機後可繼續')})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause('已暫停，進度保留在這一刻');else prev=0})
window.addEventListener('blur',clearPad)
window.addEventListener('pagehide',()=>pause())
function start(){if(artReady)beginPlay('story',checkpoint())}
begin.onclick=start
function freshRun(){
 if(!artReady||portrait.matches)return
 try{localStorage.removeItem('kasukabe.246C.1')}catch{}
 beginPlay('story')
}
$('#fresh').onclick=$('#allAgain').onclick=freshRun
theatre.onclick=()=>beginPlay('theatre')
objective.onclick=()=>{r.noteAim();paint()}
options.forEach((b,i)=>b.onclick=()=>{if(!hold&&r.choice){clearPad();r.pick(i);c.focus({preventScroll:true});paint()}})
for(const b of tapes)b.onclick=()=>{if(!hold&&r.ended){lastCredit='';r.tape(b.dataset.tape);paint()}}
$('#other').onclick=()=>{lastCredit='';r.enter('placed',true);paint()}
$('#home').onclick=$('#finishHome').onclick=titleScreen
$('#assist').onclick=()=>{r.flags.support=!r.flags.support;r.save();showMenu();label('#feedback',r.flags.support?'連續失衡兩次後，減弱震動。':'保留原有震動幅度。')}

$('#again').onclick=()=>beginPlay('theatre')
$('#lang').onclick=$('#toggleLang').onclick=chooseLang
$('#mute').onclick=()=>setMute(movie.blocked?false:!muted)
$('#hold').onclick=()=>pause()
$('#resume').onclick=resume
$('#repeat').onclick=()=>{
 if(mode==='story'&&!askAgain){askAgain=true;label('#repeat','確定重玩');label('#feedback','今次進度會重設，已收集的結局會保留。');return}
 if(mode==='story')freshRun()
 else beginPlay(mode)
}
$('#test').onclick=()=>{
 testing=true
 if(muted)setMute(false)
 audio.pause(false,true);audio.unlock();audio.say(1)
 label('#feedback','正在試聽媽媽的聲音')
 const sample=++sampleNo
 setTimeout(()=>{if(hold&&testing&&sample===sampleNo){testing=false;const ok=audio.status==='running'&&audio.voiceStatus!=='error';audio.pause(true);label('#feedback',ok?'試聽完畢':'請檢查音量，然後再試')}},4550)
 setTimeout(()=>{if(hold&&testing&&sample===sampleNo)label('#feedback',audio.status==='running'&&audio.speaker?'正在試聽媽媽的聲音':'請檢查手機音量或重新試聽')},500)
}
menu.oncancel=e=>{e.preventDefault();resume()}
function interact(){
 if(hold||!r||r.title)return
 audio.unlock();advance();r.answer()
}
$('#action').onclick=interact
function track(e){
 if(e.pointerId!==drag)return
 advance()
 const b=pad.getBoundingClientRect(),rad=b.width*.302
 let x=(e.clientX-b.left-b.width*.5)/rad,y=(e.clientY-b.top-b.height*.5)/rad
 if(Math.abs(x)<Math.abs(y)*.105)x=0
 if(Math.abs(y)<Math.abs(x)*.105)y=0
 const m=Math.max(1,Math.hypot(x,y))
 ax=x/m;ay=y/m
 thumb.style.transform='translate('+(ax*rad)+'px,'+(ay*rad)+'px)'
}
pad.onpointerdown=e=>{
 if(hold||!r||r.title||drag!=null)return
 e.preventDefault();drag=e.pointerId;pad.setPointerCapture(drag);pad.classList.add('drag');track(e)
}
pad.onpointermove=track
pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{
 if(e.pointerId!==drag)return
 advance()
 ax=ay=0;drag=null;thumb.style.transform='';pad.classList.remove('drag')
}
function toWorld(e){
 const b=c.getBoundingClientRect()
 return [(e.clientX-b.left)*960/b.width,(e.clientY-b.top)*H/b.height+cut]
}
c.onpointerdown=e=>{
 if(!r||hold||r.title||finger!==null)return
 advance();finger=e.pointerId;c.setPointerCapture(finger);r.tap(...toWorld(e))
}
c.onpointermove=e=>{
 if(!hold&&e.pointerId===finger&&r?.mini?.drag){
  advance();r.mini?.drag?.(...toWorld(e))
 }
}
c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{
 if(e.pointerId===finger){finger=null;r.mini?.release?.()}
}
window.onkeydown=e=>{
 if(!r||portrait.matches||e.altKey||e.metaKey||e.ctrlKey)return
 const k=e.code
 if(e.target.tagName==='BUTTON'&&(k==='Space'||k==='Enter')&&e.target.matches(':focus-visible'))return
 if(k==='Escape'||k==='KeyP'){
  e.preventDefault();if(!e.repeat){if(hold)resume();else pause()}
  return
 }
 if(hold)return
 if(k==='KeyM'&&!e.repeat){setMute(!muted);return}
 if(mode==='story'&&r.choice&&['Digit1','Digit2'].includes(k)&&!e.repeat){r.pick(k==='Digit1'?0:1);return}
 if(k==='KeyR'&&!e.repeat){if(mode==='theatre')beginPlay('theatre');else pause();return}
 if(/^Arrow|^Key[WASD]$/.test(k)){
  e.preventDefault()
  if(r.title)start()
  advance();held.add(k)
 }else if(['Enter','Space','KeyE'].includes(k)){
  e.preventDefault()
  if(!e.repeat){if(r.title)start();else interact()}
 }
}
window.onkeyup=e=>{advance();held.delete(e.code)}
document.oncontextmenu=e=>e.preventDefault()
async function readPlate(key){
 const im=new Image()
 im.src=['partition','run12','dash12'].includes(key)?key+'.webp':'places/'+key+'.webp'
 await im.decode();assets[key]=im
}
bg.src='./tatami.webp'
try{
 await Promise.all([bg.decode(),loadProps(),loadViews()])
 r=new Room(bg,audio);size();requestAnimationFrame(frame)
 theatre.disabled=false
 await Promise.all([audio.ready,...[...places,'partition','run12','dash12','turn12','street12'].map(readPlate)])
 for(const el of voiceBtns)el.disabled=false
 artReady=true;begin.disabled=false;ready();movie.prime('horn',audio.language)
}catch(err){
 console.error(err);begin.textContent='重新載入';begin.disabled=false;begin.onclick=()=>location.reload()
}
