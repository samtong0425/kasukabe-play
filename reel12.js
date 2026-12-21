import {shots} from './shotsC.js'

// Use one inline decoder for successive shots. The element is reused so
// touching Play unlocks the soundtrack on mobile. No frame seeking loop.
export function makeReel(){
 const v=document.createElement('video')
 v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','')
 v.preload='auto';v.disablePictureInPicture=true;v.controls=false
 v.setAttribute('aria-hidden','true');v.tabIndex=-1
 Object.assign(v.style,{position:'fixed',width:'2px',height:'2px',left:'0px',top:'0px',opacity:'.001',pointerEvents:'none'})
 document.body.prepend(v)
 let generation=0,playing=false,held=false,audible=true,blocked=false,failed=false
 let at=-1,stall=0,ever=false,id='',language='ja',source=''
 const supported=!!v.canPlayType('video/mp4')
 function setSource(path){
  if(path===source)return
  source=path;v.src=path;v.load()
 }
 function prime(key,lang){
  if(!playing&&supported&&shots[key])setSource(shots[key][lang])
 }
 function start(){
  if(!playing||held||failed)return
  const token=generation
  v.muted=!audible
  v.play()?.catch(()=>{
   if(generation!==token||held||!playing)return
   // A denied audible autoplay still permits inline muted playback.
   blocked=audible;v.muted=true
   v.play()?.catch(()=>{if(token===generation&&!held)failed=true})
  })
 }
 function show(key,lang,offset=0){
  const spec=shots[key]
  generation++;playing=true;id=key;language=lang
  blocked=false;failed=!supported;at=-1;ever=false;stall=0
  if(failed)return
  v.pause();setSource(spec[lang])
  try{v.currentTime=offset}catch{}
  start()
 }
 function stop(){
  generation++;playing=false;v.pause()
 }
 return {
  show,prime,stop,
  freeze(pause){
   held=pause
   if(!playing)return
   if(pause)v.pause()
   else start()
  },
  sound(on){audible=on;v.muted=!on;if(on&&blocked){blocked=false;start()}},
  dub(lang){if(playing&&lang!==language)show(id,lang,v.currentTime||0)},
  update(dt){
   if(failed||v.error)return -1
   if(held)return 0
   if(v.ended)return 1
   if(v.readyState>=2&&v.currentTime>at){at=v.currentTime;ever=true;stall=0}
   else stall+=dt
   if(stall>(ever?2.6:3.8))return -1
   return 0
  },
  get time(){return Math.max(0,at)},
  get blocked(){return blocked},
  get prompt(){return blocked?'這段暫時靜音，點喇叭重開聲音':stall>.55?'正在載入動畫⋯⋯':''},
  render(g){
   if(!ever||v.readyState<2)return false
   // Preserve the entire 4:3 cel, including the mouth and toe contact.
   g.fillStyle='#141517';g.fillRect(0,0,960,540)
   g.drawImage(v,120,0,720,540)
   return true
  }
 }
}

