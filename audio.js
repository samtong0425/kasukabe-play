import {rooms,parts} from './soundtrack.js'
import {dialogue,paths,event,mix,lipLevel} from './recordings.js'
import {sheets,cues,sampleRate,info} from './cueC.js'
// Pre-read the provided PCM16 clips; apply no extra decoding latency at first touch.
export function pcm16(ctx,bytes){
  if(!bytes||bytes.byteLength<44)return null
  const v=new DataView(bytes)
  if(v.getUint32(0)!==0x52494646||v.getUint32(8)!==0x57415645||v.getUint32(12)!==0x666d7420||
     v.getUint16(20,true)!==1||v.getUint16(22,true)!==1||v.getUint16(34,true)!==16)return null
  let off=12
  while(off+8<=bytes.byteLength){
    const size=v.getUint32(off+4,true)
    if(v.getUint32(off)===0x64617461){
      const n=Math.min(size,bytes.byteLength-off-8)>>1,rate=v.getUint32(24,true)
      if(!n||rate<8000||rate>96000||n>rate*30)return null
      const audio=ctx.createBuffer(1,n,rate)
      const src=new Int16Array(bytes,off+8,n),dst=audio.getChannelData(0)
      for(let i=0;i<n;i++)dst[i]=src[i]/32768
      return audio
    }
    off+=size+8+(size&1)
  }
  return null
}

// Decode the previews first, then warm each scene on demand. No browser speech,
// external requests, scheduled score loops or autoplay before a gesture.
export function createAudio({takes=dialogue,language='ja'}={}){
  const sources=Array.isArray(takes)?Object.fromEntries(takes.map(k=>[k,'./voices/'+k+'.wav'])):takes
  const bank=new Map(), missing=new Set(), clipLoads=new Map()
  const loads=new Map()
  let touring=false,suspendedCue=null,place='',musicOn=true
  const jobs=new Set(), listeners=[]
  let lang=language==='zh'?'zh':'ja', step=0,loaded=false, enabled=false,disposed=false
  let paused=false,preview=false,muted=false,pageOut=false,failed=false
  let ctx,master,world,score,air,analyser,session=0,frames=0,requestTime=-Infinity
  const samples=new Float32Array(256)
  const now=()=>performance.now()/1000
  const hidden=()=>document.hidden||pageOut
  const held=()=>paused||preview||hidden()
  // Muting advances the scene silently. Pause, a hidden page, and auditioning
  // a line in the menu all leave the scene playhead unchanged.
  let origin=now(),heldAt=held()?origin:null
  const clock=()=>(heldAt??now())-origin
  const quiet=()=>muted||paused||hidden()||disposed
  const audible=()=>enabled&&!quiet()&&ctx?.state==='running'
  const state=()=>muted?'muted':paused||hidden()?'paused':audible()?'running':'blocked'
  const alloc={createBuffer(_,length,sampleRate){
    if(typeof AudioBuffer==='function')return new AudioBuffer({numberOfChannels:1,length,sampleRate})
    const a=new Float32Array(length)
    return {length,sampleRate,duration:length/sampleRate,getChannelData:()=>a}
  }}
  async function read(key,path,signal){
    try{
      const url=new URL(path,import.meta.url)
      if(url.origin!==location.origin)throw Error('Cross-origin recording')
      const res=await fetch(url,{signal})
      if(!res.ok)throw Error('Recording not found')
      const b=pcm16(alloc,await res.arrayBuffer())
      if(!b)throw Error('Invalid mono PCM recording')
      if(disposed)return
      bank.set(key,b)
    }catch{
      if(!disposed)missing.add(key)
    }
    if(!disposed)sync()
  }
  const clips={...sources,...paths}
  function loadClip(key,path=Object.hasOwn(clips,key)?clips[key]:null){
    if(disposed||!path)return
    if(clipLoads.has(key))return clipLoads.get(key)
    // Every deferred request gets its own deadline, including a language
    // selected long after the title screen was opened.
    const ctrl=new AbortController()
    const timeout=setTimeout(()=>ctrl.abort(),12000)
    const job=read(key,path,ctrl.signal).finally(()=>clearTimeout(timeout))
    job.cancel=()=>ctrl.abort()
    clipLoads.set(key,job)
    return job
  }
  const loadBed=key=>loadClip(key,'./foley/'+key+'.wav')
  const previews=['ja3','zh3',lang+'1']
  const ready=Promise.all(previews.map(k=>loadClip(k))).then(()=>{
    loaded=true
    return previews.filter(k=>bank.has(k)).length
  })
  for(const key of ['click','paper','swish','sockL','sockR'])loadClip(key)
  function warmRoom(){
    return Promise.all([lang+'1',lang+'2',lang+'4',lang+'Laugh','reprise','chuckle'].map(k=>loadClip(k)))
  }
  // Keep the 20-second V10 opening independent of the outdoor soundtrack.
  // These are short, indexed mono WAV banks. Fetch once per bank, copy
  // precisely the selected samples and discard the backing PCM allocation.
  function loadSheet(group){
    if(disposed||!Object.hasOwn(sheets,group))return Promise.resolve(false)
    if(loads.has(group))return loads.get(group)
    const ctrl=new AbortController()
    const cuts=Object.entries(sheets[group])
    const timeout=setTimeout(()=>ctrl.abort(),18000)
    const job=fetch(new URL('./soundC/'+group+'.wav',import.meta.url),{signal:ctrl.signal})
      .then(async res=>{
        if(!res.ok)throw Error('Missing episode audio')
        const b=pcm16(alloc,await res.arrayBuffer())
        if(disposed)return false
        if(!b||b.sampleRate!==sampleRate||cuts.some(([, [start,n]])=>start+n>b.length))
          throw Error('Invalid cue sheet')
        const pcm=b.getChannelData(0)
        for(const [key,[start,n]] of cuts){
          const clip=alloc.createBuffer(1,n,sampleRate)
          clip.getChannelData(0).set(pcm.subarray(start,start+n))
          bank.set(key,clip)
          missing.delete(key)
        }
        return true
      })
      .catch(()=>{
        if(!disposed)for(const [key] of cuts)missing.add(key)
        loads.delete(group)
        return false
      })
      .finally(()=>{clearTimeout(timeout);sync()})
    job.cancel=()=>ctrl.abort()
    loads.set(group,job)
    return job
  }
  function warmC(){
    if(disposed)return
    touring=true
    const episode=['street',lang+'1','accents','score',lang+'2',lang+'3'].map(loadSheet)
    const beds=['fan','summer','road','shop','leaves'].map(loadBed)
    const effects=Object.keys(paths).filter(k=>!k.endsWith('Laugh')).map(k=>loadClip(k))
    return Promise.all([...episode,...beds,warmRoom(),...effects]).then(all=>all.slice(0,episode.length))
  }
  function change(node,value,tau){
    if(!node||ctx.state==='closed')return
    const p=node.gain,t=ctx.currentTime
    p.cancelScheduledValues(t)
    if(ctx.state==='running')p.setTargetAtTime(value,t,tau)
    else p.setValueAtTime(value,t)
  }
  const age=j=>Math.max(0,(j.preview?now():clock())-j.start)
  function find(kind){for(const j of jobs)if(j.kind===kind)return j}
  function duck(){
    const active=find('voice')?.src||find('laugh')?.src
    const signal=[...jobs].some(j=>j.src&&j.priority)
    const fast=active||signal
    change(score,musicOn?(signal ? .22 : active ? mix.duck : 1):0,fast?mix.attack:mix.release)
    change(world,active ? .72 : 1,active?mix.attack:mix.release)
    change(air,fast ? .64 : 1,fast?mix.attack:mix.release)
  }
  function stop(j,retain=false,fade=false){
    if(!retain)jobs.delete(j)
    if(!j.src)return
    const {src,gain}=j
    j.src=j.gain=null
    src.onended=null
    try{
      if(fade&&ctx.state==='running'){
        const t=ctx.currentTime
        const current=gain.gain.value
        gain.gain.cancelScheduledValues(t)
        gain.gain.setValueAtTime(current,t)
        const length=typeof fade==='number'?fade:.009
        gain.gain.linearRampToValueAtTime(0,t+length)
        src.stop(t+length+.001)
      }else src.stop()
    }catch{}
  }
  function output(j){
    if(j.src||!audible()||(preview&&!j.preview))return
    if(missing.has(j.key)){
      if(j.kind==='voice')failed=true
      jobs.delete(j);return
    }
    let clip=bank.get(j.key)
    if(!clip)return
    const bed=j.kind==='ambient'
    const offset=bed?age(j)%clip.duration:age(j)
    const length=(j.until??clip.duration)-(j.from||0)-offset
    if(length<=0){jobs.delete(j);return}
    // Older WebKit builds may only construct an AudioBuffer via the context.
    if(typeof clip.copyFromChannel!=='function'){
      const b=ctx.createBuffer(1,clip.length,clip.sampleRate)
      b.getChannelData(0).set(clip.getChannelData(0));clip=b;bank.set(j.key,b)
    }
    const src=ctx.createBufferSource(),gain=ctx.createGain()
    src.buffer=clip;src.loop=bed
    src.connect(gain)
    const bus=bed?air:j.kind==='music'?score:j.kind==='effect'?world:master
    if(j.pan&&ctx.createStereoPanner){
      const pan=ctx.createStereoPanner();pan.pan.value=j.pan
      gain.connect(pan);pan.connect(bus)
    }else gain.connect(bus)
    const t=ctx.currentTime
    gain.gain.setValueAtTime(0,t)
    const intro=bed ? .36 : Math.min(j.kind==='music'?(offset>.04 ? .09 : .025):.006,length/3)
    gain.gain.linearRampToValueAtTime(j.volume,t+intro)
    if(j.kind==='music'){
      const release=Math.min(length*.42,length>3 ? .33 : .105)
      gain.gain.setValueAtTime(j.volume,t+length-release)
      gain.gain.linearRampToValueAtTime(0,t+length)
    }
    j.src=src;j.gain=gain;j.began=t-offset
    src.onended=()=>{
      if(j.src!==src)return
      jobs.delete(j);j.src=j.gain=null
      if(j.kind==='voice'||j.kind==='laugh'||j.priority)duck()
    }
    if(bed)src.start(t,offset)
    else src.start(t,(j.from||0)+offset,length)
    if(j.kind==='voice'||j.kind==='laugh'||j.priority)duck()
  }
  function sync(){
    if(!ctx||disposed||ctx.state==='closed')return
    change(master,audible()?mix.master:0,.006)
    if(audible())for(const j of jobs)output(j)
  }
  function prepare(){
    const Ctx=window.AudioContext||window.webkitAudioContext
    const ac=ctx=new Ctx({latencyHint:'interactive'})
    master=ac.createGain();world=ac.createGain();master.gain.value=0
    score=ac.createGain();air=ac.createGain()
    score.gain.value=musicOn?1:0
    score.connect(master);air.connect(master)
    analyser=ac.createAnalyser();analyser.fftSize=samples.length
    world.connect(master);master.connect(analyser);analyser.connect(ac.destination)
    ++session;requestTime=-Infinity
    ac.onstatechange=()=>{
      if(disposed||ctx!==ac)return
      if(ac.state!=='running'){
        for(const j of jobs)stop(j,j.kind!=='effect')
      }
      sync()
    }
    // A single silent sample unlocks the output route on older mobile Safari.
    const tick=ac.createBufferSource()
    tick.buffer=ac.createBuffer(1,1,ac.sampleRate);tick.connect(master);tick.start()
  }
  function unlock(){
    if(disposed)return false
    enabled=true
    if(quiet())return false
    try{
      if(!ctx||ctx.state==='closed'){
        for(const j of jobs)stop(j,true)
        prepare()
      }
      if(ctx.state!=='running'&&now()-requestTime>.015){
        const ac=ctx;requestTime=now()
        ac.resume().then(()=>{if(ac===ctx)sync()},()=>{requestTime=-Infinity})
      }
      sync()
    }catch{requestTime=-Infinity}
    return audible()
  }
  function queue(spec,offset=0,test=false){
    // Individual theatre sounds and custom takes can be requested before
    // the episode bank has ever been warmed. Keep the original playhead.
    if(!bank.has(spec.key))loadClip(spec.key)
    const job={...spec,preview:test,start:(test?now():clock())-Math.max(0,Number(offset)||0)}
    jobs.add(job)
    output(job)
  }
  function stopMusic(fade=.055){
    const j=find('music')
    if(j)stop(j,false,fade)
  }
  function musicEnabled(on){
    musicOn=!!on
    duck()
  }
  function phrase(id,offset=0){
    if(!enabled||held()||!parts[id]||place==='film')return
    const [key,from,until,volume]=parts[id]
    if(offset>=until-from)return
    if(!bank.has(key)&&cues[key])loadSheet(cues[key].group)
    stopMusic(.045)
    queue({kind:'music',key,from,until,volume},offset)
  }
  function environment(next){
    if(disposed||next===place||!Object.hasOwn(rooms,next))return
    place=next
    if(next==='room')warmRoom()
    const target=rooms[next],existing=new Set()
    if(next==='film'){
      // The film has its own complete mono mix. Do not double the horn,
      // dialogue or impact when switching to its inline decoder.
      for(const j of jobs)stop(j,false,.025)
      suspendedCue=null;duck();return
    }
    for(const j of jobs){
      if(j.kind==='ambient'){
        if(!target[j.key])stop(j,false,.32)
        else{
          existing.add(j.key)
          j.volume=target[j.key]
          change(j.gain,j.volume,.12)
        }
      }else if(j.key==='reprise'&&j.kind==='music'&&j.from===undefined){
        // The TV is playing in the living room, behind the open partition.
        j.volume=next==='room' ? .31 : .095
        change(j.gain,j.volume,.13)
      }
    }
    for(const [key,volume] of Object.entries(target)){
      if(existing.has(key))continue
      loadBed(key)
      const pan={fan:-.19,summer:.24,leaves:.18,shop:-.15,road:-.1}[key]
      const job={key,kind:'ambient',start:0,volume,pan}
      jobs.add(job);output(job)
    }
  }
  function voicing(key){
    const line=find('voice')
    return !!line&&line.key===key&&!line.preview
  }
  function stopReaction(){
    const laugh=find('laugh')
    if(laugh){stop(laugh,false,.04);duck()}
  }
  function stopVoice(){
    for(const j of jobs)if(j.kind==='voice')stop(j,false,true)
    duck()
  }
  function cue(key,offset=0,pan=0){
    const item=cues[key]
    if(!item||disposed||offset>=item.duration)return
    if(!bank.has(key)){
      missing.delete(key)
      loadSheet(item.group)
    }
    if(item.kind==='voice'){
      stopVoice();suspendedCue=null;failed=false
    }
    if(item.kind==='music')stopMusic()
    if(!enabled||quiet()||held())return
    // Some cuts contain the original score. Do not stack an unrelated
    // phrase on these musical scenes or play the final impact twice.
    if(['grab','rush','couple'].includes(item.id))stopMusic()
    if(item.kind==='effect'){
      for(const j of jobs)if(j.key===key)stop(j,false,true)
    }
    const priority=['horn','bell','wrong'].includes(item.id)
    const volume=item.id==='horn'&&place==='gate' ? .46 : item.id==='place' ? .40 : item.volume
    queue({...item,volume,pan,priority},offset)
  }
  function resumeCue(){
    if(!suspendedCue||quiet()||held())return
    const {id,start}=suspendedCue
    suspendedCue=null
    const next=info(id,lang)
    if(next)cue(next.key,Math.max(0,clock()-start))
  }
  function say(id,offset=0){
    if(disposed)return
    stopVoice()
    const key=/^[1-4]$/.test(String(id))?lang+id:id
    failed=!Object.hasOwn(sources,key)||missing.has(key)
    if(!failed&&enabled&&!quiet())queue({key,kind:'voice',volume:mix.dialogue},offset,preview)
  }
  function fx(id,offset=0){
    if(disposed||!enabled||held())return
    const spec=event(id,lang,step)
    if(!spec)return
    if(id==='step'||id==='walk'||id==='sock'||id==='running')step++
    if(spec.kind==='music'||spec.kind==='laugh'){
      const prior=find(spec.kind)
      if(prior){
        // A second callback for the same cue must never double the bed.
        if(prior.key===spec.key&&age(prior)<(bank.get(prior.key)?.duration??Infinity))return
        stop(prior)
      }
    }else if(quiet())return
    queue(spec,offset)
  }
  function settle(){
    if(held()&&heldAt===null)heldAt=now()
    if(!held()&&heldAt!==null){origin+=now()-heldAt;heldAt=null}
    if(quiet()||preview){
      const active=find('voice')
      if(active?.id&&!active.preview)suspendedCue={id:active.id,start:active.start}
      for(const j of jobs)stop(j,j.kind==='music'||j.kind==='laugh'||j.kind==='ambient')
      duck()
    }
    if(quiet()){
      requestTime=-Infinity
      change(master,0,.003)
      if(ctx?.state==='running')ctx.suspend().catch(()=>{})
    }else if(enabled)unlock()
  }
  function pause(value,test=false){
    const a=!!value,b=!a&&!!test
    if(a===paused&&b===preview)return
    if(preview)stopVoice()
    paused=a;preview=b;settle()
  }
  function mute(value){if(muted!==!!value){muted=!!value;settle()}}
  function reset(){
    for(const j of jobs)stop(j)
    suspendedCue=null
    place='';failed=false;step=0;origin=now();heldAt=held()?origin:null
    duck()
  }
  function setLanguage(value){
    const next=value==='zh'?'zh':'ja'
    if(lang===next)return
    lang=next
    if(touring)warmC()
    else if(place)warmRoom()
    else loadClip(lang+'1')
    const active=find('voice')
    if(active?.id&&!active.preview){
      const replacement=info(active.id,lang),offset=age(active)
      stopVoice()
      if(replacement)cue(replacement.key,offset)
    }
    const j=find('laugh')
    if(j&&j.key.endsWith('Laugh')){
      const offset=age(j)
      stop(j);queue(event('laugh',lang),offset);duck()
    }
  }
  function listen(el,name,fn){
    el.addEventListener(name,fn,{capture:true,passive:true})
    listeners.push(()=>el.removeEventListener(name,fn,true))
  }
  const retry=e=>{if(enabled&&!quiet()&&!audible()&&e.isTrusted!==false&&!e.repeat)unlock()}
  for(const e of ['pointerdown','touchend','pointerup','keydown','click'])listen(document,e,retry)
  listen(window,'pagehide',()=>{pageOut=true;settle()})
  listen(window,'pageshow',()=>{pageOut=false;settle()})
  listen(document,'visibilitychange',settle)
  function destroy(){
    if(disposed)return
    disposed=true;reset()
    for(const job of clipLoads.values())job.cancel()
    clipLoads.clear()
    for(const job of loads.values())job.cancel()
    loads.clear()
    for(const off of listeners)off()
    if(ctx&&ctx.state!=='closed')ctx.close().catch(()=>{})
    bank.clear()
  }
  function current(){
    if(!audible())return null
    const j=find('voice')||find('laugh')
    return j?.src?j:null
  }
  function diagnostics(){
    let peak=0
    if(analyser&&audible()){
      analyser.getFloatTimeDomainData(samples)
      for(const s of samples)peak=Math.max(peak,Math.abs(s))
      frames++
    }
    const playing=[...jobs].filter(j=>j.src).map(j=>j.key)
    const bed=find('music')
    const takes=Object.keys(sources).filter(k=>bank.has(k))
    return {state:state(),context:ctx?.state,t:ctx?.currentTime,session,peak,frames,language:lang,
      place,musicOn,active:playing.length,playing,takes,missing:[...missing],musicTime:bed?age(bed):null}
  }
  return {ready,setLanguage,unlock,mute,pause,reset,stopMusic,stopVoice,fx,say,diagnostics,destroy,
    cue,warmC,resumeCue,environment,musicEnabled,phrase,voicing,stopReaction,
    lip:(id,t)=>lipLevel(bank.get(lang+id),t),
    get language(){return lang},
    get status(){return state()},
    get mouth(){
      const j=current()
      return j?lipLevel(bank.get(j.key),ctx.currentTime-j.began-(ctx.outputLatency||0)):0
    },
    get speaker(){
      const j=current()
      if(j?.speaker)return j.speaker
      return j?/[13]$/.test(j.key)?'mom':'shin':null
    },
    get voiceStatus(){
      if(find('voice'))return current()?'speaking':'loading'
      if(failed)return 'error'
      if(!loaded)return 'loading'
      return Object.keys(sources).some(k=>k.startsWith(lang)&&bank.has(k))?'ready':'unavailable'
    }
  }
}
