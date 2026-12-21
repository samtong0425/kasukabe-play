import {drawKid,Acting} from './shin.js'
import {drawBasin,drawComic} from './basin.js'
import {drawTable} from './table.js'
import {drawMom} from './mom.js'
import {neighbour} from './neighbours.js'
import {prop,bridge} from './propsC.js'
import {baby} from './endingC.js'

const {sin,cos,min,max,PI}=Math
const clamp=x=>max(0,min(1,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const ink='#382727'
function oval(g,x,y,w,h,col,pen){
 g.beginPath();g.ellipse(x,y,w,h,0,0,2*PI);g.fillStyle=col;g.fill()
 if(pen){g.strokeStyle=pen;g.lineWidth=1.6;g.stroke()}
}
function shadow(g,x,y,w,scale=1){oval(g,x,y,w,w*.18*scale,'#26213b32')}
function line(g,d,col=ink,w=1.6){
 g.strokeStyle=col;g.lineWidth=w;g.stroke(new Path2D(d))
}
function rays(g,x,y,k=1){
 g.save();g.translate(x,y);g.scale(k,k)
 const d='M0 -10L3 -29 M12 -5L24 -23 M18 2L37 -4'
 line(g,d,'#fffbde',7);line(g,d,'#9d3823',3);g.restore()
}
function coin(g,x,y,w){
 g.save();g.translate(x,y);g.rotate(-.14);g.scale(w/50,w/50)
 oval(g,0,0,25,25,'#b9c7c1',ink);oval(g,0,0,21,21,'#dfe0d4','#6e7e81')
 line(g,'M-18 -5L-14 -9V8M-17 8H-11M-8 0C-8 -12 2 -12 2 0C2 12 -8 12 -8 0M6 0C6 -12 16 -12 16 0C16 12 6 12 6 0 M-9 13Q1 16 10 12','#464749',2.1);g.restore()
}
function vignette(g,x,y,k){
 g.translate(480,270);g.scale(k,k)
 g.translate(-max(480/k,min(x,960-480/k)),-max(270/k,min(y,540-270/k)))
}
function arrow(g,x,y,k,side=false,colour='#ffd459'){
 g.save();g.translate(x,y);if(side)g.rotate(x<100?PI/2:-PI/2);g.scale(k,k)
 const p=new Path2D('M-13 -14Q-15 -18 -9 -17L0 -12L10 -17Q15 -19 13 -13L3 -1 Q0 3 -3 -1Z')
 g.lineWidth=6;g.strokeStyle='#fff9de';g.stroke(p);g.fillStyle=colour;g.fill(p);g.strokeStyle='#522827';g.lineWidth=2;g.stroke(p)
 g.restore()
}
export function markTarget(g,r){
 const t=r.t,a=r.focus
 if(!a||r.recover>0||a.id==='snack'&&r.room.cookieAction)return
 const q=r.circle
 if(q&&t-q.at<.6){
  const k=(t-q.at)/.6
  g.save();g.globalAlpha=1-k;g.strokeStyle='#fffbe6';g.lineWidth=2.7
  g.beginPath();g.ellipse(q.x,q.y,19+18*k,7+8*k,0,0,PI*2);g.stroke();g.restore()
 }
 const isHorn=r.step==='sprint'
 if(isHorn){
  if(r.hornOn)rays(g,r.bikeX+87,199,1.18+sin(t*12)*.18)
  if(r.window||r.callFails>=2)rays(g,r.p.x+44,r.p.y-r.h+19,1.16)
  return
 }
 if(r.selected||r.age<.38||r.p.moving&&r.still<1)return
 // The second route is a part of the drawing, not another menu.
 const alternate={chase:[151,244],lost:[916,185],market:[894,381],passed:[113,156]}[r.step]
 if(alternate&&!r.selected&&(r.age<5||r.still>3||r.pulse>t)){
  const [x,y]=alternate
  if(Math.abs(a.x-x)>65)arrow(g,x,y+3*sin(t*4.6),.96,r.step==='market','#fffbca')
 }
 const side=(a.x>850&&a.id!=='short')||a.id==='corner'
 const y=({book:357,deliver:354,mother:98,door:150,snack:430,exit:158,shoes:391,
   give:104,pay:136,take:215,line:375,ask:118,greet:170,seat:145,listen:115,lift:166,
   crossing:293,excuse:119,race:218,indoor:125,indoors:360,wait:244,short:185,shortcut:156})[a.id]??a.y-11
 const x=a.id==='corner'?69:side?891:a.x
 const bump=4*sin(t*4.6)
 if(r.age<4.7||r.still>3||r.pulse>t||r.step==='join'||r.step==='sitting'){
  arrow(g,x+(side?bump:0),y+(side?0:bump),1.18,side)
 }
 if(r.step==='join'||r.step==='lost'){
  g.save();g.setLineDash([8,6]);g.lineWidth=2;g.strokeStyle='#fff9d5';g.beginPath();g.ellipse(a.fx,a.fy,43,13,0,0,PI*2);g.stroke();g.restore()
 }
}
export function roomLayers(g,r,roles){
 const t=r.t
 if(r.step==='opening')return
 // The basin and comic live on the table plane, never in front of an actor
 // crossing the near end of the table.
 const z=r.p.x>585?368.1:502.1
 roles.push([z,()=>{
  if(r.flags.book&&r.chapter===1)drawComic(g,371,382,62)
  if((r.step==='comic'||r.step==='ask')&&r.cut?.id!=='coin'){
   shadow(g,549,368,35);drawBasin(g,549,353,67,{full:false,t});coin(g,521,361,16)
  }
  if(r.step==='placed'||r.step==='decide'||r.step==='free'){
   shadow(g,440,403,55);drawBasin(g,440,383,115,{full:true,slosh:.21*Math.exp(-2*r.age)*sin(12*t),t})
  }
 }])
 if(r.chapter===8){
  const free=r.step==='free',f=r.step==='deliver'?0:r.step==='decide'||free?1:smooth((r.age-.4)/2.5)
  const x=707-171*f,y=499-6*f
  roles.push([513,()=>{
   shadow(g,x,y,48)
   const joyful=free&&r.giggleUntil>r.t
   baby(g,x,y-(joyful?5*Math.abs(sin(t*8)):0),117,t,{walk:f>0&&f<1,face:-1,
    joy:joyful,tilt:joyful?.15*sin(11*t):0,reach:free?.12:f===1?.72+.24*sin(t*5):0})
   if(r.step==='decide'){
    const hug=r.selection===1,blink=.85+.1*sin(t*6)
    if(hug)rays(g,x+32,y-100,blink)
    else rays(g,470,354,blink)
   }else if(f===1&&!free)rays(g,x+32,y-100,.75)
  }])
 }
}
function base(g,r,key=r.place){
 g.drawImage(r.assets[key],0,0,960,540)
}
function player(g,r){
 const p=r.p,h=r.h
 shadow(g,p.x,p.y,h*.32)
 drawKid(g,p,r.a,h,r.t,r.pose())
 if(r.recover>.22){
  rays(g,p.x+45,p.y-h,.9)
  for(let i=0;i<4;i++){
   const k=1-r.recover
   oval(g,p.x+(i<2?-1:1)*(50+i*6+45*k),p.y-47+51*k-48*Math.sin((k+i*.09)*3.8),3,5,'#8adce3','#486e87')
  }
 }
}
export function renderStreet(g,r){
 const t=r.t,step=r.step,age=r.age,where=r.place,k=r.cut
 const roles=[]
 base(g,r)
 function add(y,fn){roles.push([y,fn])}
 function npc(kind,x,y,h,opts={},offset=0){
  add(y,()=>{
   shadow(g,x,y,h*(kind==='vendor'?.48:kind==='dog'?.61:kind==='runner'?.23:.205))
   neighbour(g,kind,x,y,h,t+offset,opts)
  })
 }
 function thing(kind,x,y,w,rotation=0){
  add(y,()=>{shadow(g,x,y,w*.52);prop(g,kind,x,y,w,rotation)})
 }
 if(where==='entry'){
  if(step==='shoes')thing('shoes',462,427,76)
  // Warm sun crosses the tile threshold.
  for(let i=0;i<9;i++){
   const q=(t*.14+.37*i)%1
   oval(g,626+16*i+7*sin(q*7+i),170+q*218,1.2,1.2,'#fffcea80')
  }
 }
 if(where==='gate'){
  npc('dog',149+26*sin(t*1.8),337,81,{face:cos(t*1.8)>0?1:-1,walk:true})
  if(step==='chase'&&r.choice!=='fork')npc('vendor',r.bikeX,373,269,{walk:true,horn:age<2.5})
  else if(!r.choice)npc('lady',69+((t*65)%1205)-163,371,235,{walk:true},1)
 }
 if(where==='lane'||where==='alley'){
  if(where==='alley'){
   thing('crate',312,451,82);thing('crate',310,406,76)
   thing('pot',549,399,80);thing('pot',593,418,51)
  }else{
   thing('pot',343,370,85);thing('cone',613,465,50);thing('cone',661,498,44)
  }
  if(step==='sprint'){
   const go=r.bikeX<811
   npc('vendor',r.bikeX,354,254,{walk:go,horn:r.hornOn,face:go?1:-1})
   if(r.callFails||r.laps>2)npc('aunt',173,333,229,{face:1,react:r.laps>2})
  }else{
   npc('lady',739+24*sin(t*1.3),367,212,{face:-1,walk:false,react:step==='backstreet'})
   npc('dog',820-(t*93)%1120,385,73,{face:-1,walk:true})
  }
 }
 if(where==='estate'){
  const queue=step==='join',f=k?.id==='queue'?k.t:0
  const going=step==='lost'||step==='way'
  if(queue){
   npc('aunt',510+665*smooth(f/2.45),397+49*sin(f),258,{walk:f>.01,talk:f===0})
   npc('lady',369+775*smooth((f-1)/2.55),397,252,{walk:f>1,react:!f},1.5)
  }else if(going)npc('aunt',784,429,267,{face:-1,talk:k?.id==='aunt',react:r.lostFlag})
  npc('vendor',703,379,274,{face:-1,talk:!!r.speaking('vendor')})
  if(step==='pay'||step==='take')add(403,()=>drawBasin(g,605,266,74,{full:step==='take',t}))
  if(step==='lost'&&r.lostFlag)rays(g,r.p.x+37,r.p.y-r.h+11,1)
 }
 if(where==='market'){
  const f=step==='market'?0:step==='through'?1:smooth(age/2.16)
  const hello=r.flags.market==='hello'
  npc('girl',613+85*f,351,141,{face:-1,react:f>.2,walk:f>.02&&f<1},2)
  npc('kazama',479-46*f,355+19*f,157,{face:f>.1?-1:1,pumpkin:!f,react:f>0||hello})
  if(step==='dodge'&&age<2.4){
   const o=r.pumpkin
   thing('pumpkin',o.x,o.y,53,o.spin)
   const j=smooth((age-.12)/.7)
   thing('pumpkin',421+46*j,342+37*j-49*sin(PI*j),35,3*j)
   thing('pumpkin',393-50*j,355+25*j-25*sin(PI*j),30,-4*j)
  }
  if(f>.18&&f<.92)rays(g,473,206)
  thing('crate',654,499,91);thing('crate',391,351,58,f*.39)
  if(step==='through'){thing('pumpkin',467,379,35,3);thing('pumpkin',343,380,30,-4)}
 }
 if(where==='cafe'){
  const talk=r.speech?.speaker==='couple'
  const surprise=step==='sitting'&&((age>1.1&&age<2.9)||r.flags.chat===1&&!talk)
  npc('man',117,287,144,{seated:true,chair:false,talk,react:surprise})
  npc('date',252,287,144,{seated:true,face:-1,chair:false,talk,react:surprise},.3)
  if(step==='sitting'){
   const kicking=sin(t*5)
   const posed=new Acting(-1)
   posed.feet[0].lift=22+18*kicking;posed.feet[1].lift=22-18*kicking
   posed.feet[0].x-=41;posed.feet[1].x-=30
   drawKid(g,{x:489,y:266},posed,107,t,{shoes:true,gesture:surprise?'shy':'thinking',look:-1,tilt:.04*kicking,
    mood:surprise?'impish':'idle',speaking:r.speaking('shin')})
   shadow(g,535,217,25);drawBasin(g,535,207,48,{full:true,t})
   if(surprise)rays(g,255,145,.52)
  }
 }
 if(where==='works'){
  bridge(g,t,step==='plank'?r.shaking:step==='works'&&r.shaking)
  const f=step==='passed'?1:r.flags.aunt?smooth((age-r.passing)/1.31):0
  npc('lady',451-56*f,477-37*f,267,{face:1,walk:f>0&&f<1,talk:!f})
  npc('aunt',557+37*f,490-37*f,272,{face:-1,walk:f>0&&f<1,talk:!f},2)
  if(step==='plank'||step==='passed'){
   // Allow the actors on the lower path to clear the crossing.
   roles.length=0
   npc('lady',113,414,246,{face:1})
   npc('aunt',825,478,243,{face:-1})
  }
 }
 if(where==='park'){
  const f=step==='team'||step==='park'
  if(f){
   for(let i=0;i<3;i++){
    const x=(age*(step==='team'?162:123)+i*115+290)%1390-96
    npc('runner',x,327+(i%2)*38,204+(i%2)*20,{variant:i,walk:true,talk:!!r.speaking('runners')},i*.37)
   }
  }
  if(step==='path'||step==='park'){
   const d=step==='park'?{x:515,y:373}:r.dog
   npc('dog',d.x,d.y,78,{face:step==='path'&&d.x<824?1:-1,walk:step==='path'&&d.x<824})
   if(step==='path'){thing('post',320,376,64);thing('post',475,477,81);thing('post',654,367,56)}
  }
  if(step==='path'||step==='team'){
   npc('kazama',179,309,115,{face:1,react:r.p.x<474,pumpkin:false})
   npc('girl',91,309,105,{face:1,react:r.p.x<387},1.1)
  }
  if(step==='team'){
   thing('post',342,504,65);thing('post',648,363,60)
   const b=r.ball
   add(b.y,()=>{shadow(g,b.x,b.y,23-b.dy*.13);prop(g,'ball',b.x,b.y-b.dy,49,-age*4)})
  }
 }
 if(step!=='sitting')add(r.p.y,()=>player(g,r))
 roles.sort((a,b)=>a[0]-b[0])
 for(const [z,paint] of roles)paint()
}
function closeKid(g,r,x,y,h,face,options){
 const a=new Acting(face);shadow(g,x,y,h*.29)
 drawKid(g,{x,y},a,h,r.t,options)
}
export function renderMoment(g,r){
 const {id,t,duration}=r.cut,f=t/duration,e=smooth(f),time=r.t
 g.save()
 switch(id){
 case 'coin':{
  vignette(g,635,266,1.32);base(g,r,'bg')
  drawMom(g,749,458,367,time,{look:-1,emotion:'call',speaking:r.speaking('mom')})
  closeKid(g,r,535,435,231,1,{mood:f>.72?'impish':'idle',carry:'empty',look:1,tilt:f>.66?-.12:0})
  if(f>.48&&f<.63)rays(g,597,349,.5)
  break
 }
 case 'book':case 'landing':{
  const full=id==='landing',slide=smooth((f-.11)/.66)
  vignette(g,405,308,1.92);base(g,r,'bg')
  closeKid(g,r,343+10*sin(slide*PI),376,162,1,{gesture:slide>.8?'boast':'point',mood:slide>.86?'impish':'idle',tilt:.09*sin(slide*PI)})
  drawTable(g,time,{extras:!full,withoutTea:full})
  const x=373+(full?67:-2)*slide,y=314+(full?69:68)*slide-11*sin(slide*PI)
  if(full){
   if(slide>.75)shadow(g,440,403,55*slide)
   drawBasin(g,x,y,86+29*slide,{full:true,t,slosh:.21*sin(t*14)*(1-slide*.7)})
  }else drawComic(g,x,y,62)
  if(slide>.98&&f<.91)rays(g,x+39,y-26,.6)
  break
 }
 case 'shoes':{
  vignette(g,440,345,1.48);base(g,r,'entry')
  if(e<.51)prop(g,'shoes',460,435,78)
  closeKid(g,r,424+26*e,451-6*sin(e*PI),237,1,{carry:'empty',shoes:e>.5,tilt:.13*sin(e*PI),mood:e>.5?'smile':'idle'})
  break
 }
 case 'stop':{
  if(f<.52){
   vignette(g,r.p.x,r.p.y-72,2.25);base(g,r)
   closeKid(g,r,r.p.x,r.p.y,164,1,{mood:'wow',carry:'empty',shoes:true,speaking:r.speaking('shin'),tilt:-.08})
   rays(g,r.p.x+56,r.p.y-118,.79)
  }else{
   vignette(g,726,225,1.73);base(g,r)
   neighbour(g,'vendor',711+29*smooth((f-.5)*3),394,303,time,{face:-1,react:true})
   if(f<.8)rays(g,683,126,.78)
  }
  break
 }
 case 'friend':{
  vignette(g,481,271,1.77);base(g,r)
  const hello=r.flags.market==='hello'
  neighbour(g,'girl',619,367,158,time,{face:-1,react:hello&&e>.34})
  neighbour(g,'kazama',465+10*sin(f*7),376,179,time,{face:!hello||e<.33?1:-1,react:e>.28,pumpkin:true})
  closeKid(g,r,272,404,158,1,{carry:'full',shoes:true,mood:hello?'impish':'idle',speaking:r.speaking('shin')})
  if(e>.34&&e<.8)rays(g,476,186)
  break
 }
 case 'first':case 'handover':{
  vignette(g,594,254,1.38);base(g,r)
  const a=id==='first',q=smooth((f-.2)/.45)
  neighbour(g,'vendor',709,411,323,time,{face:-1,talk:a})
  closeKid(g,r,450,439,188,1,{carry:a?(q>=.94?'full':''):(q<=.08?'empty':'coin'),mood:a&&q>.64?'wow':'idle',shoes:true})
  if(a&&q<.94||!a&&q>.08){
   const u=a?1-q:q
   drawBasin(g,468+146*u,368-87*u-27*sin(PI*u),102-24*u,{full:a,slosh:.14*sin(PI*f*4),t})
  }
  break
 }
 default:{
  const centers={queue:[476,276,1.05],aunt:[722,271,1.32],couple:[188,218,2.64],excuse:[464,331,1.34]}
  vignette(g,...(centers[id]||[480,270,1]))
  renderStreet(g,r)
 }
 }
 g.restore()
}
