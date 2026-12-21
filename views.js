import {wood} from './cels.js'
// The master looks toward the hall. The dialogue alternates between the
// dining partition and the glazing. Every plate is staged at 960 x 540.
import {drawKid} from './shin.js'
import {drawMom} from './mom.js'
import {shoulder} from './shoulder.js'
import {reverseKid} from './reverseKid.js'
import {placeProp} from './table.js'
import {onAir} from './crt.js'

let pair,low
export async function loadViews(decode=async file=>{
 const im=new Image()
 im.src=file
 await im.decode()
 return im
}){
 const [a,b]=await Promise.allSettled(['angles.webp','partition.webp'].map(decode))
 pair=a.value
 low=b.value
}
export function view(r){
 const t=r.t
 if(r.title)return ''
 if(!r.startedMoving&&!r.free){
  if(pair&&t>=4.76&&t<7.61)return 'overhead'
  if(pair&&t>=8.91&&t<10.62)return 'reverse'
  if(low&&t>=12.86&&t<17.31)return t>=15.94?'laugh':'shoulder'
 }
 if(!r.free||r.a.walk||r.p.goal||t>=r.until-.12)return ''
 const age=t-r.until+1.75
 if(pair&&r.reaction==='tv')return r.viaRemote?'remote':'tune'
 if(age<.12)return ''
 if(pair&&r.reaction==='dining'&&r.zone==='dining')return 'doorway'
 if(low&&r.reaction==='mom')return 'shoulder'
 return ''
}

const paths=new Map()
function shape(g,d,fill=null,stroke=null,weight=1.7){
 if(!paths.has(d))paths.set(d,new Path2D(d))
 const p=paths.get(d)
 if(fill){g.fillStyle=fill;g.fill(p)}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=weight;g.stroke(p)}
}
function floorShadow(g,x,y,rx,ry){
 g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2)
 g.fillStyle='#14373033';g.fill()
}
const line='#39211a'
function acrossTable(g,extras){
 // At her eye level the tabletop runs almost horizontally across the shot.
 shape(g,'M176 506L765 503L825 537L814 553H165Z','#34301d58')
 shape(g,'M207 462L238 467L236 575H207ZM729 460L760 469L759 564L728 561Z','#53200f',line)
 shape(g,'M196 469L769 467L765 532L201 535Z','#562410',line)
 shape(g,'M177 488L784 489L783 507L177 505Z','#783010',line,2.3)
 shape(g,'M179 490L785 490L695 351L276 353Z',wood.middle,line,2.1)
 shape(g,'M183 488L277 354H341L261 488Z',wood.far)
 shape(g,'M185 487L778 488M280 356L694 354L777 484',null,wood.rim,1.9)
 shape(g,'M277 354L580 353L464 367L286 368L239 431Z','#f2e1a811')
 if(extras){
  placeProp(g,'remote',305,387,1.36,.64,1.15)
  placeProp(g,'bowl',645,393,1.55)
  placeProp(g,'orange',645,393,1.55)
 }
 placeProp(g,'paper',407,434,1.92,.55,1.7)
 placeProp(g,'tea',539,411,1.87)
}
function sideTable(g){
 shape(g,'M70 458L200 361L574 373L646 532L601 558H0Z','#64311d56')
 shape(g,'M568 372L589 371L589 447L569 446Z','#6c2d12',line)
 shape(g,'M650 509L647 565L622 565L622 481Z','#491b0c',line)
 shape(g,'M33 507L665 523L662 541L35 524Z','#5a230d',line)
 shape(g,'M665 523L660 541L571 375L575 354Z','#7d3815',line)
 shape(g,'M34 507L205 347L575 354L665 523Z',wood.middle,line,2)
 shape(g,'M38 506L207 349L249 350L101 507Z',wood.far)
 shape(g,'M40 505L207 350L573 357M45 505L658 520',null,wood.rim)
 shape(g,'M86 468L209 350L550 357L474 364L215 360Z','#ffe29e38')
 placeProp(g,'paper',510,446,1.73,.53,1.32)
 placeProp(g,'tea',412,411,1.64)
}
function nearTable(g){
 shape(g,'M101 572L205 406L692 405L953 568Z',wood.middle,line,2.32)
 shape(g,'M105 571L207 408L278 408L186 571Z',wood.far)
 shape(g,'M180 453L209 410L693 408',null,wood.rim,1.9)
 shape(g,'M216 412L614 410L576 419L246 422L171 497Z','#ffe8bf24')
 placeProp(g,'paper',345,496,2.5,1.2,1.37)
 placeProp(g,'tea',527,484,2.38)
}
function windows(g,t,channel){
 g.drawImage(pair,0,667,1182,663,0,0,960,540)
 onAir(g,t,channel)
}
function high(g){
 g.drawImage(pair,0,0,1182,663,0,0,960,540)
}
function steam(g,t){
 g.save()
 g.lineCap='round';g.strokeStyle='#fbffeed9';g.lineWidth=1.6
 for(let i=0;i<2;i++){
  const n=(t*.62+i*.5)%1
  const x=555+Math.sin(t*1.8+i*4)*3,y=204-n*26
  g.globalAlpha=Math.sin(n*Math.PI)*.82
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x-8,y-6,x+7,y-10,x-2,y-19);g.stroke()
 }
 g.restore()
}
function player(g,r,x,y,h,dir,pose){
 floorShadow(g,x,y-1,h*.32,h*.061)
 drawKid(g,{x,y},{shown:dir,rest:1,phase:0},h,r.t,pose)
}
export function renderView(g,shot,r,emotion){
 const t=r.t,pose=r.pose(),age=t-r.until+1.75
 g.save()
 g.lineJoin='round';g.lineCap='round'
 if(shot==='overhead'||shot==='doorway'){
  high(g)
  if(shot==='doorway'){
   // The open half of the partition is on the right. Keep both shoes on the threshold.
   player(g,r,543,230,186,1,{...pose,look:0,tilt:-.08})
  }else{
   player(g,r,486,324,245,t<5.16?1:0,{...pose,look:0})
  }
  acrossTable(g,r.free)
 }else if(shot==='reverse'){
  windows(g,t,r.tv)
  floorShadow(g,769,487,76,13)
  drawMom(g,769,489,461,t,{look:-1,emotion,speaking:r.mouth('mom')})
  sideTable(g)
  g.translate(216,443);g.scale(1.31,1.31)
  reverseKid(g,t)
 }else if(shot==='remote'){
  windows(g,t,r.tv)
  // Across the room, the remote is in his hand instead of on the table.
  floorShadow(g,721,456,67,12)
  g.save();g.translate(721,346);g.scale(-.62,.62)
  reverseKid(g,t,{tv:true,age,remote:true})
  g.restore()
  sideTable(g)
  placeProp(g,'bowl',498,378,1.43)
  placeProp(g,'orange',498,378,1.43)
  g.translate(159,391);g.scale(1.11,1.11)
  shoulder(g,t,{start:r.until-1.75})
 }else if(shot==='tune'){
  g.translate(-238,-21);g.scale(1.52,1.52)
  windows(g,t,r.tv)
  g.translate(334,306);g.scale(.93,.93)
  reverseKid(g,t,{tv:true,age})
 }else{
  // Cut tighter on the laugh without crossing the mother/son eyeline.
  if(shot==='laugh'){g.translate(449,280);g.scale(1.54,1.54);g.translate(-340,-236)}
  else if(r.free){g.translate(450,244);g.scale(1.34,1.34);g.translate(-425,-255)}
  g.drawImage(low,0,0,960,540)
  steam(g,t)
  player(g,r,333,434,342,2,{...pose,look:1})
  nearTable(g)
  g.translate(838,336);g.scale(-1.02,1.02)
  shoulder(g,t,{start:r.free?r.until-1.63:12.86})
 }
 g.restore()
}

// The cut-in cels have their own registration, independent of the
// perspective used by the walkable master. The first input ends the cut.
export function pick(shot,x,y,free=false){
 if(shot==='laugh'){
  x=(x-449)/1.54+340;y=(y-280)/1.54+236
 }else if(shot==='shoulder'&&free){
  x=(x-450)/1.34+425;y=(y-244)/1.34+255
 }
 switch(shot){
  case 'remote':
   if(x>594&&x<832&&y>235&&y<480)return 'remote'
   if(x>421&&x<682&&y<338)return 'remote'
   if(x<405&&y>90)return 'mom'
   if(x>443&&x<551&&y>320&&y<403)return 'orange'
   if(x>380&&x<451&&y>351&&y<421)return 'tea'
   if(x>407&&x<609&&y>406)return 'news'
   if(y<357)return 'garden'
   break
  case 'tune':
   if(x>408&&x<802&&y<500)return 'tv'
   if(x<420&&y<400)return 'garden'
   break
  case 'reverse':
   if(x>684&&x<875&&y>25&&y<496)return 'mom'
   if(x>379&&x<446&&y>350&&y<418)return 'tea'
   if(x<391&&y>240)return 'self'
   if(x>427&&x<680&&y>26&&y<341)return 'tv'
   if(x<406&&y<320)return 'garden'
   if(x>418&&x<596&&y>411&&y<489)return 'news'
   if(x>858&&y<300)return 'garden'
   if(x>652&&y>338)return {x:720+(y-408)*.94,y:416+(x-720)*.34}
   break
  case 'overhead':
  case 'doorway':
   if(free&&x>588&&x<712&&y>313&&y<412)return 'orange'
   if(free&&x>260&&x<340&&y>355&&y<411)return 'remote'
   if(x>511&&x<574&&y>340&&y<424)return 'tea'
   if(x>314&&x<507&&y>388&&y<478)return 'news'
   if(x>375&&x<613&&y>44&&y<340)return shot==='doorway'?'return':'self'
   if(x>294&&x<659&&y<238)return 'dining'
   if(x>784&&y<311)return 'door'
   if(x>857&&y>320)return 'books'
   if(y>238)return {x:90+(y-230)*1.72,y:398-(x-480)*.23+(y-230)*.26}
   break
  case 'shoulder':
  case 'laugh':
   if(x>586&&y>53)return 'mom'
   if(x>483&&x<568&&y>396&&y<493)return 'tea'
   if(x>219&&x<479&&y>444)return 'news'
   if(x>188&&x<508&&y>78&&y<417)return 'self'
   if(x>306&&x<770&&y<390)return 'dining'
   if(y>388)return {x:170+(y-388)*1.1,y:410-(x-340)*.15}
 }
 return null
}
