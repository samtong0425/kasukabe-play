// Only the game's drawn frame. Never read a film, the DOM, or a device image.
const slots=['snack','street','shop','pumpkin','tea','works','park','back','splash','hug']
const journeyKey='kasukabe.246C.print.'
const titles={
 caught:'「食完飯先！」我淨係睇吓咋。',hide:'噓，坐墊下面最穩陣。',eat:'一啖，真係得一啖。',
 kick:'小白，接住！我仲有隻腳！',pause:'等一等，小白會自己執。',detour:'等你追波，我行另一邊。',bump:'豆腐震一震，仲好好哋。',
 street:'聽到喇！賣豆腐嘅單車！',shop:'一百日圓，連水都畀埋我。',
 pumpkin:'喂，風間！你個南瓜呀！',serve:'兩位，邊個叫咗豆腐？',shy:'我咩都冇聽到喎。',
 wood:'木板彈起，個盆都跟住跳！',foot:'唔該借借，豆腐趕住返屋企。',
 dog:'小白，等埋我呀！',fetch:'小白叼返個波喇！',team:'今日跑步，仲要捧住個盆。',
 cover:'我幫手壓平個坐墊啫。',offer:'依家畀我？我邊有手呀！',
 hug:'小葵，哥哥返嚟喇！',splash:'我嘅豆腐呀！'
}
function frame(r){
 const m=r.mini
 if(m){
  switch(r.eventId){
   case 'doorstep':
    if(m.snapshot)return ['street',m.snapshot]
    break
   case 'vendor':
    if(m.stage==='fill'&&m.age>2.28||m.stage==='take')return ['shop','shop']
    break
   case 'market':
    if(m.progress>.29&&m.progress<.59||m.index===1)return ['pumpkin','pumpkin']
    break
   case 'cafe':
    if(m.mode==='serve'&&m.age>1.09&&m.age<1.7)return ['tea','serve']
    if(m.mode==='innocent'&&m.age>.24&&m.age<.69)return ['tea','shy']
    break
   case 'bridge':{
    const w=m.current
    if(m.timber&&w?.idx===1&&w.age>.94&&w.age<1.45)return ['works','wood']
    if(!m.timber&&w&&w.age>.3&&!w.clear)return ['works','foot']
    break
   }
   case 'park':
    if(m.d>1240&&m.d<1750)return ['park',m.team?'team':m.found?'fetch':'dog']
  }
  return
 }
 if(r.step==='comic'||r.step==='ask'||r.step==='deliver'){
  const {beat,time}=r.room.cookie
  if(beat==='caught'&&time>.42&&time<.74||beat==='hide'&&time>.53&&time<1.06||
    beat==='eat'&&time>.33&&time<.76)return ['snack',beat]
  if((beat==='offer'||beat==='cover')&&time>.39&&time<1.29)return ['back',beat]
 }
 if(r.step==='chase'&&r.age>.52&&r.age<2.3)return ['street','street']
 if(r.step==='photo'&&(r.branch==='hug'||r.branch==='splash'))return [r.branch,r.branch]
}
export function photoBook(button,dialog,turnPage){
 let roll='',index=0,prints=new Map(),key=journeyKey
 const image=dialog.querySelector('img'),caption=dialog.querySelector('figcaption')
 const num=dialog.querySelector('output'),back=dialog.querySelector('[data-prev]'),next=dialog.querySelector('[data-next]')
 function update(){
  button.hidden=!prints.size
  button.textContent='沿途相片 · '+prints.size
 }
 function start(r){
  key=r.flags.trial?journeyKey+'trial16.':journeyKey
  prints=new Map()
  const resume=typeof r.flags.roll==='string'&&/^[a-z0-9]{1,20}$/.test(r.flags.roll)
  if(!resume)r.flags.roll=Date.now().toString(36)
  roll=r.flags.roll
  for(const slot of slots)try{
   const item=resume&&JSON.parse(localStorage.getItem(key+slot))
   if(item&&item.roll===roll&&Object.hasOwn(titles,item.title)&&typeof item.src==='string'&&
    item.src.length<240000&&item.src.startsWith('data:image/jpeg;base64,'))prints.set(slot,item)
   else localStorage.removeItem(key+slot)
  }catch{}
  if(!resume&&r.step!=='opening')r.save()
  update()
 }
 function capture(r,canvas){
  if(r.reel||r.cut||r.step==='free'||dialog.open)return
  if(r.step==='photo'&&prints.has(r.branch))return
  const shot=frame(r)
  if(!shot||prints.has(shot[0]))return
  const [slot,title]=shot
  const sheet=document.createElement('canvas')
  sheet.width=720;sheet.height=405
  try{
   const ctx=sheet.getContext('2d',{alpha:false})
   ctx.drawImage(canvas,0,0,sheet.width,sheet.height)
   const item={title,roll,src:sheet.toDataURL('image/jpeg',.88)}
   prints.set(slot,item);update()
   // Leave space for the actual checkpoint even when browser storage is limited.
   if(item.src.length<240000&&r.storage)localStorage.setItem(key+slot,JSON.stringify(item))
  }catch{}
 }
 function show(n){
  const items=Array.from(prints.values())
  if(!items.length)return
  index=(n+items.length)%items.length
  image.src=items[index].src
  caption.textContent=titles[items[index].title]
  num.textContent=String(index+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0')
  back.hidden=next.hidden=items.length<2
  turnPage()
 }
 button.onclick=()=>{if(prints.size){show(0);dialog.showModal()}}
 back.onclick=()=>show(index-1)
 next.onclick=()=>show(index+1)
 dialog.querySelector('[data-close]').onclick=()=>dialog.close()
 dialog.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}
 }
 let from=null
 image.onpointerdown=e=>{from=e;image.setPointerCapture(e.pointerId)}
 image.onpointercancel=()=>{from=null}
 image.onpointerup=e=>{
  if(from?.pointerId!==e.pointerId)return
  const dx=e.clientX-from.clientX,dy=e.clientY-from.clientY
  from=null
  if(Math.abs(dx)>Math.max(32,Math.abs(dy)*1.5))show(index+(dx<0?1:-1))
 }
 dialog.onclose=()=>{from=null;image.removeAttribute('src')}
 return {start,capture,get open(){return dialog.open},close(){dialog.close()}}
}
