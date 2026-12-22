import {photoBook} from './album15.js'
import {frameViewport,actorOnScreen,overlaps,projectedHit,scopeOf,deflect} from './viewport15.js'
import {loadViews} from './views.js'
import {checkpoint,newTrial} from './episode.js'
import {Feature,activityNames} from './feature.js'
import {makeReel} from './reel12.js'
import {places,labels,beats,decisions,saveKey} from './route.js'
import {info} from './cueC.js'
import {Room} from './play.js'
import {loadProps} from './table.js'
import {createAudio} from './audio.js'
const $=s=>document.querySelector(s)
const stage=$('#stage'),c=$('canvas'),g=c.getContext('2d',{alpha:false})
const bg=new Image(),menu=$('#menu'),begin=$('#begin'),pad=$('#pad'),thumb=$('#thumb')
let r=null,prev=0,cut=0,H=540,muted=false,hold=false,testing=false
let ax=0,ay=0,drag=null,finger=null,contextLabel='',showUntil=-1,message=''
const held=new Set(), assets={bg},actionButton=$('#action')
let pressing=null,keyAction=null,perimeter=null
const movie=makeReel()
const trial=$('#trial'),theatre=$('#theatre'),objective=$('#objective'),choices=$('#choices'),credits=$('#credits')
const options=[...choices.querySelectorAll('button')]
const book=photoBook($('#memories'),$('#prints'),()=>audio.fx('paper'))
const tapes=[...credits.querySelectorAll('[data-tape]')]
let mode='title',askAgain=false,lastChoice='',lastCredit='',artReady=false
const tryLabels=['豆腐檔','門前','玄關','客廳']
function trialPart(){
 return r.step==='next'?0:r.step==='gate'?1:r.step==='indoor'?2:3
}
function ready(){
 const s=checkpoint(),sample=checkpoint(true)
 $('#fresh').hidden=!s
 label('#begin',s?(s.flags.delivered?'重看結局':'繼續故事'):'開始豆腐篇')
 label('#trial b',sample&&sample.flags.finishTime==null?'續玩短篇':'短篇')
 label('#help','V16.3　完整豆腐篇｜可於暫停選單自由散步')
}
function episodeTime(){
 const sec=Math.floor(r.flags.finishTime??r.elapsed)
 return Math.floor(sec/60)+' 分 '+String(sec%60).padStart(2,'0')+' 秒'
}
function chapterUI(){
 const ep=mode==='story'
 const preview=ep&&r.flags.trial
 const acting=ep&&r.step==='placed'
 stage.classList.toggle('delivery',acting)
 $('#skip').hidden=!(ep&&(r.cut||r.reel||acting||['splash','hug'].includes(r.step)))
 $('#timer').hidden=ep
 objective.hidden=!ep||!!r.shot||acting||!!r.mini?.isOuting
 credits.hidden=!ep||!r.ended
 choices.hidden=!ep||!r.choice
 stage.classList.toggle('question',!choices.hidden)
 stage.classList.toggle('completed',!credits.hidden)
 stage.classList.toggle('filming',ep&&(!!r.cut||!!r.reel||['splash','hug'].includes(r.step)))
 stage.classList.toggle('activity',ep&&!!r.mini)
 stage.classList.toggle('outing',ep&&!!r.mini?.isOuting)
 stage.classList.toggle('map',ep&&r.eventId==='map')
 stage.classList.toggle('onfilm',ep&&!!r.reel)
 if(ep&&r.mini){
  const q=Math.max(0,Math.min(1,Number(r.mini.progress)||0))
  objective.style.setProperty('--complete',String(q))
 }
 if(!ep)return
 label('#num',preview?tryLabels[trialPart()]:'豆腐篇')
 label('#allAgain',preview?'再試一次':'重新出發')
 $('#wander').hidden=preview
 label('#objective b',preview&&!r.mini?'':r.name)
 objective.title=r.task
 if(r.choice){
  if(lastChoice!==r.choice){
   const pair=decisions[r.choice]
   label('#choices strong',r.task)
   options.forEach((b,i)=>{
    b.querySelector('span').textContent=pair[i][1]
    b.querySelector('small').textContent=pair[i][2]
   })
   choices.classList.toggle('final',r.choice==='finish')
   choices.setAttribute('aria-label',r.task)
  }
  options.forEach((b,i)=>{
   const selected=i===r.selection
   b.classList.toggle('selected',selected)
   if(b.getAttribute('aria-pressed')!==String(selected))b.setAttribute('aria-pressed',String(selected))
  })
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
  label('.success span', (r.branch==='hug'?'另一種收結':'飛來的豆腐')+'　·　'+(both?'2 / 2':'1 / 2')+'　·　'+episodeTime())
  const rows=$('#timingRows');rows.replaceChildren(...labels.map((name,i)=>{const row=document.createElement('div');const sec=Math.round(r.flags.stageTimes?.[i+1]||0);row.textContent=name+'　'+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');return row}));$('#timings').hidden=preview
 }
}
function showMenu(){
 if(!r)return
 const ep=mode==='story'
 label('#goal',ep?r.task:'左邊是飯廳，正後方是走廊')
 label('#tip',ep&&r.mini?.isOuting?'點街口換場景。鍵盤：1–3 去相鄰街道，F 地圖，Q 繼續，X 返回散步。':ep&&r.choice?'點選答案，或推左、右再按「確認」。':ep&&r.mini?'用控制桿或直接點畫面。右下角按鈕會隨情況改變。':ep&&r.carry==='full'?'直路可以跑，轉彎前收慢，停步讓水面回穩。':'推控制桿或點地面移動，按右下角手掌互動。')
 $('#progress').hidden=!ep
 $('#assist').hidden=!ep
 $('#stroll').hidden=!ep||r.flags.trial||!!r.mini||!!r.reel||!!r.cut||!!r.choice||['opening','placed','decide','hug','splash','photo','deliver'].includes(r.step)
 if(ep){
  label('#assist','協助　'+(r.flags.support?'自動':'關閉'))
  const part=r.flags.trial?trialPart():r.chapter-1
  $('#progress').replaceChildren(...(r.flags.trial?tryLabels:labels).map((v,i)=>{
   const dot=document.createElement('span')
   dot.className=i<part?'past':i===part?'now':''
   dot.textContent=i+1;dot.title=v;return dot
  }))
 }
 askAgain=false;label('#repeat',ep&&r.flags.trial?'由豆腐檔再試':'由頭再玩')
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
 label('#music',musicOn?'經典配樂　開':'經典配樂　關')
 $('#music').setAttribute('aria-pressed',String(musicOn))
}
applyMusic()
$('#music').onclick=()=>{
 musicOn=!musicOn;applyMusic()
 try{localStorage.setItem('kasukabe.score',musicOn?'on':'off')}catch{}
 label('#feedback',musicOn?'探索及原有故事段落會播放已內置配樂':'保留對白、環境聲及過場原聲')
}
const voiceBtns=Array.from(document.querySelectorAll('[data-voice]'))
function sayNotice(msg,secs=1.8){message=msg;showUntil=r.t+secs}
function size(){
 perimeter=null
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
 if(mode==='story')book.capture(r,c)
 if(r.title){stage.classList.toggle('listening',audio.speaker==='mom');return}
 chapterUI();stage.classList.toggle('done',r.free)
 stage.classList.toggle('shot',!!r.shot||r.camera.k>1.35)
 const left=Math.ceil(Math.max(0,20-r.t))
 label('#film time','0:'+String(left).padStart(2,'0'))
 $('#film i').style.transform='scaleX('+Math.max(0,1-r.t/20)+')'
 label('#sub',r.text)
 const activeActor=actorOnScreen(r)
 if(!perimeter&&!r.shot&&!r.ended){
  perimeter={pad:projectedHit(pad,c),action:projectedHit(actionButton,c)}
 }
 const fadePad=overlaps(activeActor,perimeter?.pad),fadeAct=overlaps(activeActor,perimeter?.action)
 stage.classList.toggle('byPad',fadePad)
 stage.classList.toggle('byAct',fadeAct)
 const blocked=!muted&&audio.status!=='running'&&!hold&&r.t>.31
 let msg=mode==='story'&&r.reel?r.hint:mode==='story'?(blocked?'輕點一下開啟聲音':showUntil>r.t?message:r.hint):blocked?'輕點一下開啟聲音':showUntil>r.t?message:r.t<4.68&&!r.startedMoving?'推控制桿，或輕點地面走動':r.t>=20&&r.t<24.2?'左邊是飯廳，正後方是走廊':''
 label('#notice',msg)
 const action=r.choice?'確認':mode==='story'?r.nearest[1]:r.t<5.3?'回應':r.nearest[1]
 if(contextLabel!==action){
  label('#action span',action)
  $('#action').setAttribute('aria-label',action)
  actionButton.classList.toggle('long',action.length>3)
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
 let [x,y]=axis()
 const n=Math.min(600,Math.ceil(elapsed*120))
 const slow=elapsed>.18
 // When a frame is late, discard stale Foley but keep the last 180 ms
 // audible. The story and theatre run the same interior timeline.
 const room=r.room||r
 for(let j=0;j<n;j++){
  if(slow)room.catchingUp=(n-1-j)*elapsed/n>.18
  const before=scopeOf(r)
  r.tick(elapsed/n,x,y)
  if(before!==scopeOf(r)){
   clearPad()
   x=y=0
  }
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
function center(){
 drag=null;ax=ay=0;thumb.style.transform='';pad.classList.remove('drag')
}
function releaseInput(input,cancel=false){
 if(input?.owner!==scopeOf(r)||!r?.mini)return
 if(r.release)r.release(cancel)
 else r.mini.release?.(cancel)
}
function clearPad(){
 releaseInput(pressing||keyAction,true)
 if(finger?.owner===r?.mini&&!pressing&&!keyAction)releaseInput(finger,true)
 held.clear();pressing=keyAction=finger=null;center()
 actionButton.classList.remove('pressed')
 // A fresh touch can arrive before the next animation frame.
 if(r&&mode==='story')r.axisHeld=r.axisBlock=r.heldChoice=false
}
function beginPlay(kind='story',save=null){
 if(!r||portrait.matches)return
 clearPad();resetMeter();prev=performance.now();hold=false;testing=false;showUntil=-1
 if(menu.open)menu.close()
 audio.reset();audio.stopVoice();audio.pause(false);audio.unlock()
 movie.stop();movie.freeze(false);movie.sound(!muted)
 mode=kind;lastChoice='';lastCredit='';askAgain=false
 if(kind==='story'){r=new Feature(assets,audio,save,movie);book.start(r)}
 else {r=new Room(bg,audio);r.reset(false)}
 perimeter=null;stage.className='';begin.blur();theatre.blur();c.focus({preventScroll:true});paint()
 if(audio.voiceStatus==='unavailable')sayNotice('對白未能載入，已開啟字幕')
}
function restoreLine(){
 if(mode==='story'){if(!r.reel&&!r.mini)r.speakAgain();return}
 const a=r.who
 if(a&&!muted&&!audio.voicing(audio.language+a[0]))audio.say(a[0],a[1])
}
function pause(reason=''){
 if(book.open)book.close()
 if(!r||r.title||hold)return
 advance();clearPad()
 if(mode==='story')r.save()
 movie.freeze(true);hold=true;audio.pause(true)
 showMenu();label('#feedback',reason||(mode==='story'?(r.storage?'已玩 '+episodeTime()+(r.flags.trial?'　試玩進度獨立儲存':'　進度儲存在此瀏覽器'):'此瀏覽器未能儲存進度'):fps()||'可切換配音或試聽'))
 menu.showModal()
}
function resume(){
 if(!hold||portrait.matches)return
 testing=false;hold=false;resetMeter();prev=performance.now();menu.close();c.focus({preventScroll:true});audio.stopVoice();audio.pause(false);audio.unlock();movie.freeze(false);restoreLine()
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
const {portrait,update:fit}=frameViewport(stage,size,reason=>{clearPad();pause(reason)})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause('已暫停，進度保留在這一刻');else prev=0})
window.addEventListener('blur',()=>{clearPad();pause('已暫停，點「繼續玩」返回')})
window.addEventListener('pagehide',()=>pause())
async function start(){
 if(!artReady||begin.disabled||!r.title)return
 const s=checkpoint()
 if(s&&!assets.waitForScene(s.step,s.flags)){
  begin.disabled=true;label('#begin','載入街景中…')
  const loaded=await preloadStreet()
  begin.disabled=false
  if(!r.title)return
  if(!loaded){label('#begin','再試一次');label('#help','街景暫時未能載入，已保留進度。');return}
  ready()
 }
 beginPlay('story',s)
}
begin.onclick=start
// Resolve the three plates used by the short route without waiting for a
// park, market or café download. Recover in place if a request fails.
let samplePending=false
async function startTrial(){
 if(!artReady||!r.title||trial.disabled||portrait.matches||samplePending)return
 audio.unlock()
 const previous=r
 samplePending=true;trial.disabled=true
 label('#trial b','準備中…')
 try{
  await Promise.all(['estate','gate','entry'].map(readPlate))
  if(r!==previous||!r.title)return
  const s=checkpoint(true)
  beginPlay('story',s&&s.flags.finishTime==null?s:newTrial())
 }catch(err){
  if(r===previous){
   label('#trial b','再試一次')
   label('#help','未能載入街景。請檢查連線，再點「再試一次」。')
  }
 }finally{samplePending=false;trial.disabled=false}
}
trial.onclick=startTrial
$('#skip').onclick=()=>{
 if(!atPlay()||mode!=='story')return
 clearPad()
 if(r.reel)r.finishFilm()
 else r.skip()
 c.focus({preventScroll:true});paint()
}
function freshRun(){
 if(!artReady||portrait.matches)return
 if(mode==='story'&&r.flags.trial){beginPlay('story',newTrial());return}
 try{localStorage.removeItem(saveKey)}catch{}
 beginPlay('story')
}
$('#fresh').onclick=$('#allAgain').onclick=freshRun
theatre.onclick=()=>beginPlay('theatre')
objective.onclick=()=>{r.noteAim();paint()}
options.forEach((b,i)=>b.onclick=()=>{if(!hold&&r.choice){clearPad();r.pick(i);c.focus({preventScroll:true});paint()}})
for(const b of tapes)b.onclick=()=>{if(!hold&&r.ended){lastCredit='';r.tape(b.dataset.tape);paint()}}
$('#wander').onclick=()=>{if(hold||!r.ended||r.flags.trial)return;clearPad();lastCredit='';r.enter('free',true);r.beginActivity('wander');c.focus({preventScroll:true});paint()}
$('#other').onclick=()=>{clearPad();lastCredit='';r.enter('placed',true);paint()}
$('#explore').onclick=()=>{
 if(hold||!r.ended)return
 clearPad();lastCredit='';r.enter('free',true);c.focus({preventScroll:true});paint()
}
$('#stroll').onclick=()=>{if(mode!=='story'||!hold||$('#stroll').hidden)return;resume();r.beginActivity('wander',{zone:r.place});paint()}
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
function atPlay(){return r&&!hold&&!portrait.matches&&!r.title}
function claim(e){
 if(!atPlay()||e.button!==0)return null
 e.preventDefault()
 const owner=scopeOf(r)
 audio.unlock();advance()
 if(owner!==scopeOf(r))return null
 e.currentTarget.setPointerCapture(e.pointerId)
 return {id:e.pointerId,owner,button:e.currentTarget.getBoundingClientRect()}
}
function strike(input){
 r.answer()
 if(input.owner!==scopeOf(r))clearPad()
}
function inside(b,e,pad=0){
 return e.clientX>=b.left-pad&&e.clientX<=b.right+pad&&e.clientY>=b.top-pad&&e.clientY<=b.bottom+pad
}
actionButton.onpointerdown=e=>{
 if(pressing||keyAction)return
 const input=claim(e);if(!input)return
 pressing=input
 actionButton.classList.add('pressed')
 // A held action starts immediately; choice confirmation is cancellable.
 if(!r.choice)strike(input)
}
actionButton.onpointermove=e=>{
 if(pressing?.id===e.pointerId&&!inside(pressing.button,e,13))endAction(e,true)
}
function endAction(e,cancel=false){
 if(e.pointerId!==pressing?.id)return
 advance()
 const input=pressing
 pressing=null;actionButton.classList.remove('pressed')
 if(!input||input.owner!==scopeOf(r))return
 const abort=cancel||e.type!=='pointerup'||!inside(input.button,e,13)
 if(r.choice){if(!abort)strike(input)}
 else releaseInput(input,abort)
}
actionButton.onpointerup=actionButton.onpointercancel=actionButton.onlostpointercapture=endAction
// Keyboard and assistive technology synthesize detail=0 clicks.
actionButton.onclick=e=>{
 if(e.detail!==0||!atPlay()||pressing||keyAction)return
 advance()
 const input={owner:scopeOf(r)}
 strike(input);releaseInput(input)
}
function track(e){
 if(e.pointerId!==drag?.id)return
 advance()
 if(!drag||drag.owner!==scopeOf(r))return center()
 const {x,y,radius}=deflect(drag.button,e.clientX,e.clientY)
 ax=x;ay=y
 thumb.style.transform='translate('+(ax*radius)+'px,'+(ay*radius)+'px)'
}
pad.onpointerdown=e=>{
 if(drag)return
 const input=claim(e);if(!input)return
 drag=input;pad.classList.add('drag');track(e)
}
pad.onpointermove=track
pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{
 if(e.pointerId!==drag?.id)return
 advance();center()
}
function toWorld(e){
 const b=c.getBoundingClientRect()
 return [(e.clientX-b.left)*960/b.width,(e.clientY-b.top)*H/b.height+cut]
}
c.onpointerdown=e=>{
 if(finger)return
 const input=claim(e);if(!input)return
 finger=input
 input.point=toWorld(e)
 if(r.choice)return
 r.tap(...input.point)
 if(input.owner!==scopeOf(r))clearPad()
}
c.onpointermove=e=>{
 if(e.pointerId!==finger?.id||hold)return
 if(r.choice){
  const [x,y]=toWorld(e)
  if(Math.hypot(x-finger.point[0],y-finger.point[1])>24)finger=null
  return
 }
 if(finger.owner===r.mini&&r.mini?.drag){
  advance()
  if(finger&&finger.owner===r.mini)r.mini.drag(...toWorld(e))
 }
}
c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{
 if(e.pointerId!==finger?.id)return
 advance()
 const input=finger;finger=null
 if(!input||input.owner!==scopeOf(r))return
 const cancel=e.type!=='pointerup'||!inside(input.button,e)
 if(r.choice){
  const [x,y]=toWorld(e)
  if(!cancel&&Math.hypot(x-input.point[0],y-input.point[1])<24){
   r.tap(...input.point)
   if(input.owner!==scopeOf(r))clearPad()
  }
 }else if(input.owner===r.mini&&!pressing&&!keyAction)releaseInput(input,cancel)
}
window.onkeydown=e=>{
 if(book.open)return
 if(!r||portrait.matches||e.altKey||e.metaKey||e.ctrlKey)return
 const k=e.code
 if(e.target.tagName==='BUTTON'&&(k==='Space'||k==='Enter')&&e.target.matches(':focus-visible'))return
 if(k==='Escape'||k==='KeyP'){
  e.preventDefault();if(!e.repeat){if(hold)resume();else pause()}
  return
 }
 if(hold)return
 if(k==='KeyM'&&!e.repeat){setMute(!muted);return}
 if(mode==='story'&&r.mini?.navigate?.(k)){e.preventDefault();if(!e.repeat)paint();return}
 if(mode==='story'&&r.choice&&['Digit1','Digit2'].includes(k)&&!e.repeat){clearPad();r.pick(k==='Digit1'?0:1);return}
 if(k==='KeyR'&&!e.repeat){if(mode==='theatre')beginPlay('theatre');else pause();return}
 if(/^Arrow|^Key[WASD]$/.test(k)){
  e.preventDefault()
  if(e.repeat)return
  if(r.title){start();return}
  advance();held.add(k)
 }else if(['Enter','Space','KeyE'].includes(k)){
  e.preventDefault()
  if(!e.repeat&&!pressing&&!keyAction){
   if(r.title){startTrial();return}
   advance();keyAction={owner:scopeOf(r),id:k};strike(keyAction)
  }
 }
}
window.onkeyup=e=>{
 advance();held.delete(e.code)
 if(keyAction?.id===e.code){releaseInput(keyAction);keyAction=null}
}
document.oncontextmenu=e=>e.preventDefault()
let pendingStreet=null
const streetKeys=[...places,'run12','dash12','turn12','street12']
async function image(src){
 const im=new Image();im.src=src
 await im.decode();return im
}
const plateRequests=new Map()
async function readPlate(key){
 if(assets[key])return assets[key]
 if(!plateRequests.has(key)){
  const src=(['partition','run12','dash12'].includes(key)?'':'places/')+key+'.webp'
  const request=image(src).then(im=>assets[key]=im).finally(()=>plateRequests.delete(key))
  plateRequests.set(key,request)
 }
 return plateRequests.get(key)
}
function preloadStreet(){
 if(!pendingStreet)pendingStreet=Promise.allSettled(streetKeys.map(readPlate)).then(()=>{
  pendingStreet=null
  return streetKeys.every(key=>!!assets[key])
 })
 return pendingStreet
}
assets.waitForScene=step=>{
 if(beats[step]?.[1]==='room'||streetKeys.every(key=>!!assets[key]))return true
 preloadStreet();return false
}
bg.src='./tatami.webp'
try{
 await Promise.all([bg.decode(),loadProps(),loadViews(src=>src==='partition.webp'?readPlate('partition'):image(src))])
 r=new Room(bg,audio);fit();requestAnimationFrame(frame)
 theatre.disabled=false
 artReady=true;trial.disabled=false;ready()
 const s=checkpoint()
 const remote=s&&beats[s.step]?.[1]!=='room'
 if(remote)label('#begin','載入街景中…')
 else begin.disabled=false
 audio.ready.then(()=>{for(const el of voiceBtns)el.disabled=false})
 if(!s)movie.prime('horn',audio.language)
 const loaded=await preloadStreet()
 if(remote){
  begin.disabled=false;if(r.title)ready()
  if(!loaded){label('#begin','再試一次');label('#help','街景暫時未能載入，已保留進度。')}
 }
}catch(err){
 console.error(err);begin.textContent='重新載入';begin.disabled=false;begin.onclick=()=>location.reload()
}
