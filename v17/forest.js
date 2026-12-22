// 251-B. The two sides of one clearing share the same broken limb and rings.
// All progression is tied to a sightline, a gesture or a conversation.
import {neighbour} from '../neighbours.js'
import {drawMom} from '../mom.js'
const {PI,min,max,cos,sin,abs,hypot}=Math
const ink='#372b35',skin='#f3c5a0',white='#fff9df'
const clamp=(v,a=0,b=1)=>min(b,max(a,v)), ease=v=>clamp(v)**2*(3-2*clamp(v))
function p(g,d,c,w=1.5,s=ink){
 const a=new Path2D(d)
 if(c){g.fillStyle=c;g.fill(a)}
 if(w){g.lineWidth=w;g.strokeStyle=s;g.stroke(a)}
}
function e(g,x,y,a,b,c,w=0,r=0,s=ink){
 g.beginPath();g.ellipse(x,y,a,b,r,0,PI*2)
 if(c){g.fillStyle=c;g.fill()}
 if(w){g.strokeStyle=s;g.lineWidth=w;g.stroke()}
}
function at(g,x,y,h,draw,dir=1){
 g.save();g.translate(x,y);g.scale(h*dir,h);draw();g.restore()
}
function line(g,x,y,u,v,w,c){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function fade(g,y,b,a,c){const f=g.createLinearGradient(0,y,0,b);f.addColorStop(0,a);f.addColorStop(1,c);return f}
function ground(g,x,y,r=36){e(g,x,y-1,r,r*.2,'#35263c42')}
function plant(g,x,y,s,c,h){
 at(g,x,y,s,()=>{
  p(g,'M-29 0Q-25 -13 -16 -9Q-24 -22 -7 -16Q-9 -27 8 -25Q20 -24 16 -12Q31 -15 29 -6L34 -1Z',c,0)
  p(g,'M-17 -13Q-16 -19 -5 -14Q-8 -23 6 -23Q-3 -21 0 -11L-9 -12L-12 -8Z',h,0)
  p(g,'M-29 -2l-5 -7 12 6m26 2l6 -10 1 9 12 -6',null,1.6,h)
 })
}
function trunk(g,x,b,s,f){
 at(g,x,b,s,()=>{
  p(g,'M-77 6Q-16 -16 -25 -90L-32 -165Q-37 -216 -93 -251L-87 -262Q-56 -245 -36 -228L-47 -470L19 -470L10 -196Q41 -214 97 -289L117 -281Q50 -170 19 -153L24 -42Q25 -9 70 0L38 -2L58 12L17 2L-9 14L-6 3Z',f?'#403d4c':'#5c4653',2,'#322d41')
  p(g,'M-51 1Q-17 -15 -15 -66L-19 -186L-11 -148L-5 -245L-20 -380L-25 -213L-34 -222Q-15 -87 -32 -21Z',f?'#65606b':'#917168',0)
  p(g,'M20 -15Q2 -117 17 -180L12 -90M-10 -6L0 -43L-4 -86M-39 -2Q-20 -10 -24 -44M-8 -260L4 -218M-5 -186L-2 -139M29 -183L72 -234',null,2.4,'#342e40')
  e(g,-8,-103,6,11,'#332e3b',1.4,.17,'#b48266')
  plant(g,30,-1,.8,'#245353','#547969')
 })
}
function stump(g,x,y,scale=1,broken=true,flip=1){
 at(g,x,y,scale,()=>{
  ground(g,0,1,78)
  if(broken)p(g,'M16 -85Q33 -80 54 -113L52 -127L60 -117L74 -122L65 -100L90 -107L86 -97Q75 -97 59 -82L33 -52Z','#a56b4c',2.1)
  p(g,'M-69 3L-45 -14L-37 -91L37 -92L39 -26L64 1L39 -5L32 4L13 -1L-8 8L-4 0L-33 6Z','#895944',2)
  p(g,'M-55 -3L-35 -23L-29 -87L-12 -76L-22 -24L-17 -17L-36 -7M6 -5L13 -84L19 -84L16 -21L24 -8Z','#c38559',0)
  p(g,'M-38 1L-25 -17L-22 -41M-12 -11L-8 -34L-11 -48L-8 -74M24 -79L29 -23L43 -5M-1 -19L3 -51',null,2,'#573d37')
  e(g,0,-89,38,14,'#ecc281',2)
  for(let j=1;j<5;j++)e(g,-3,-90,j*7.3,j*2.7,null,1.2,0,'#a36545')
  p(g,'M7 -88L34 -84L20 -81M-35 -94L-19 -91',null,1.4,'#764734')
  plant(g,41,5,.72,'#2d5956','#729363')
  if(broken){e(g,-34,-11,4,7,white);e(g,-34,-16,9,5,'#c44c35',1);e(g,-36,-17,1.8,1.5,white)}
 },flip)
}
function woodland(g,stage,reverse,dusk){
 let z=251+stage
 const rand=()=>((z=(1664525*z+1013904223)>>>0)/4294967296)
 const lane=stage===1
 g.lineCap=g.lineJoin='round'
 g.fillStyle=fade(g,0,285,dusk?'#966c9c':lane?'#6eb7d5':'#335575',dusk?'#ffa760':lane?'#fffad7':'#a8c99c');g.fillRect(0,0,960,540)
 if(lane||dusk){
  if(dusk)e(g,530,142,51,51,'#ffefae')
  for(let i=0;i<22;i++){
   const x=rand()*950,y=70+rand()*95
   e(g,x,y,20+rand()*86,2+rand()*6,dusk?'#ffcf937f':'#fffde7aa')
  }
  for(let i=0;i<14;i++){
   const x=i*78-20,y=138+rand()*80
   g.fillStyle=dusk?'#77597a':'#6995ab';g.fillRect(x,y,75,137)
   p(g,`M${x-9} ${y}l48 -31 46 31z`,dusk?'#645074':'#6c6d89',0)
   for(let j=0;j<2;j++) {g.fillStyle=dusk?'#edb982':'#8eb8c4';g.fillRect(x+j*24+14,y+8,16,30)}
  }
  for(const x of [118,727]){
   line(g,x,42,x-6,274,9,dusk?'#624461':'#697280')
   line(g,x-34,71,x+31,71,5,'#41425b')
   for(const h of [63,79])p(g,`M${x} ${h}q325 103 609 0`,null,1.6,'#524b68')
  }
 }else{
  for(let i=0;i<50;i++){
   const x=rand()*960,w=5+19*rand(),y=212+rand()*60
   p(g,`M${x} ${y}l${rand()*105-52} -310h${w}L${x+w} ${y}Z`,['#334e5f','#507580','#6b9284','#47606f'][i%4],0)
  }
 }
 for(let i=0;i<44;i++)plant(g,i*23,277+rand()*24,2+rand()*2,lane?'#427964':dusk?'#55435a':'#28565a',lane?'#91b458':dusk?'#cb8363':'#427965')
 g.fillStyle=fade(g,258,540,lane?'#eee0bb':dusk?'#edaa79':'#8eaa74',lane?'#dca887':dusk?'#a46471':'#345662');g.fillRect(0,267,960,273)
 if(lane){
  p(g,'M0 190L776 226L776 275L0 315Z','#b4ba9a',1.8,'#4c6061')
  for(let i=0;i<16;i++){
   const x=i*48;line(g,x,193+x*.046,x,313-x*.052,1,'#868d80')
   for(let j=0;j<4;j++)line(g,x,206+x*.041+j*(24-i*.95),x+47,208+x*.041+j*(24-i*.95),1,'#878d80')
   plant(g,x,203+x*.042,1.8,'#3e7966','#78a252')
  }
  p(g,'M0 316L781 274L776 282L0 343Z','#81908c',1)
  at(g,198,264,1,()=>{
   p(g,'M-50 -65L52 -61L52 12L-50 16Z','#774832')
   p(g,'M-43 -57L44 -55L44 6L-43 10Z','#ffebae')
   g.fillStyle='#7e2d37';g.font='bold 17px sans-serif';g.fillText('小心野犬',-34,-31)
   for(let i=0;i<3;i++)line(g,-33,-21+i*9,30-i*4,-21+i*9,2,'#936751')
  })
  trunk(g,884,256,.89,false)
 }else{
  if(stage===2){
   p(g,'M-50 306Q170 398 336 273Q484 212 747 294L985 330L980 391Q693 346 495 311Q355 310 234 388L-54 439Z','#526e6c',0)
   p(g,'M-54 379Q140 300 312 375Q533 467 755 329L990 314L966 464Q660 423 505 480Q300 470 -12 422Z',fade(g,345,500,'#e0cb88','#a68b65'),0)
  }else{
   p(g,'M-42 340Q181 304 371 316Q643 263 992 298L971 488Q626 435 267 492Q56 514 -42 439Z',fade(g,265,510,dusk?'#f2b375':stage===5?'#bab580':'#d7c188',dusk?'#be7c6e':'#86765e'),0)
  }
  for(let i=0;i<34;i++){
   const x=rand()*960,y=281+rand()*210
   e(g,x,y,6+rand()*70,2+rand()*8,i%2?'#35465429':'#fff1ad29',0,-.09)
  }
  const xs=stage===2?[52,216,570,764,932]:stage===3?[20,265,518,753,917]:reverse?[48,194,597,768,953]:[5,193,345,736,940]
  for(const x of xs)if(!dusk||x<420||x>630)trunk(g,x,263+rand()*22,.6+rand()*.65,true)
  if(stage===2){
   for(let j=0;j<8;j++)plant(g,371+j*38,360-7*sin(j*.5),1.7,'#245752','#639565')
   p(g,'M186 242Q269 290 407 257Q364 282 317 280L353 313L297 281L229 276Z','#694f4a')
  }
  if(stage===3){
   trunk(g,275,347,1.45,false)
   p(g,'M510 343Q593 300 658 272Q780 226 961 289L962 410Q839 357 683 349Z','#7f965f',1.5,'#3e514b')
   p(g,'M612 305Q748 264 886 290L935 306Q764 294 612 323Z','#b2b879',0)
   for(let j=0;j<6;j++)plant(g,590+j*57,351+8*sin(j),.8,'#3f6b52','#91a954')
  }
  if(!dusk){
   for(let i=0;i<10;i++){
    const x=rand()*960
    p(g,`M${x} 0L${x+66} 0L${x-94} 346L${x-214} 347Z`,'#fff8b20a',0)
   }
  }
  if(stage===4)at(g,reverse?765:202,290,.82,()=>{
   p(g,'M-98 -22L98 -32L98 2L-96 18Z','#7c5049')
   p(g,'M-72 -13L80 -19M-30 -6L67 -11',null,2,'#ba8365')
   e(g,-97,-2,10,20,'#ddb383',1)
   plant(g,-26,14,1,'#446650','#85a45b')
  },reverse?-1:1)
  if(stage===6)stump(g,366,307,.85)
 }
 for(let i=0;i<300;i++){
  const x=rand()*960,y=310+rand()*224
  e(g,x,y,1+rand()*5,.5+rand()*1.1,i%3?'#513a4440':'#fff0c078',0,rand()-.5)
 }
 if(!lane){
  for(let i=0;i<27;i++){
   const x=i*40,y=526+rand()*30
   plant(g,x,y,.45+rand()*1.4,dusk?'#543c58':'#234e50',dusk?'#a9595c':'#578657')
  }
 }
 for(let i=0;i<68;i++){
  const x=rand()*975,y=rand()*(lane?52:dusk?85:151)
  if((lane||dusk)&&x>200&&x<750)continue
  e(g,x,y,36+rand()*73,14+rand()*46,lane?'#57905a':dusk?'#543e57':'#204754')
  plant(g,x,y+8,1.4,lane?'#539053':dusk?'#70475d':'#33675e',lane?'#9fb855':dusk?'#ad665f':'#57856c')
 }
 for(const [x,face] of [[16,1],[948,-1]])at(g,x,555,1,()=>{
  p(g,'M-52 11L-28 -610L52 -603Q-16 -169 80 -25L155 -4Z',dusk?'#433348':lane?'#614750':'#253447',0)
  p(g,'M33 -503L17 -297L20 -204L11 -218M20 -101L38 -69L55 -23',null,4,lane?'#9d7360':'#494655')
  plant(g,43,-13,2.4,lane?'#486d54':'#19394a',lane?'#96b246':'#4c7363')
 },face)
}
// The four friends have different profiles, stride lengths and recovery beats.
const names=['風間','正男','妮妮','阿呆']
function friend(g,id,x,y,h,t,dir=1,walk=false,state=''){
 const bo=id===3, mas=id===1, nene=id===2, fear=state==='fear', wave=state==='wave', point=state==='point'
 const phase=t*(bo?7.9:10)+id*1.34,step=walk?sin(phase):0
 const top=['#83b9df','#88bf73','#f28d94','#f1cd66'][id],pants=['#224577','#538299','#dc414b','#407da0'][id],hair=['#202c4b','#464645','#9b3827','#382f34'][id]
 ground(g,x,y,h*.31)
 at(g,x,y,h/100,()=>{
  for(const s of [-1,1]){
   const a=s*9+step*s*13,b=-4-(walk?max(0,cos(phase)*s)*10:0)
   line(g,s*9,-22,a,b,8,ink);line(g,s*9,-22,a,b,6,skin)
   line(g,a,b-4,a,b,6,white)
   e(g,a+2,b,7,3.4,nene?'#be3339':'#303855',1,-s*step*.4)
  }
  g.translate(0,-abs(step)*2+sin(t*2+id)*.8)
  p(g,nene?'M-15 -32L15 -32L20 -16L-19 -16Z':'M-16 -33L17 -33L18 -18L2 -17L1 -21L-1 -18L-17 -18Z',pants,1.2)
  p(g,'M-15 -56L15 -56L19 -29L-18 -29Z',top,1.2)
  if(!bo)p(g,'M-8 -51L-2 -42L2 -46L7 -42L12 -53Z',white,.9)
  for(const s of [-1,1]){
   const a= s===1&&wave?34+4*sin(phase):s===1&&point?39:s*(18+step*8)
   const b= s===1&&wave?-67+3*sin(phase):s===1&&point?-51:fear?-43:-26
   line(g,s*12,-45,a,b,7,ink);line(g,s*12,-45,a,b,5,skin)
   e(g,a,b,3.6,4.1,skin,.9)
   p(g,s===1?'M8 -48L16 -54L24 -44L14 -38':'M-8 -48L-16 -54L-23 -41L-13 -39',top,1)
  }
  g.translate(0,-49);g.rotate(fear?-.16:point?.14:.028*sin(t*2.7+id))
  if(bo)p(g,'M-26 -9Q-29 -54 0 -54Q23 -55 24 -19L25 -2Q17 5 -16 6Q-25 6 -26 -9Z',skin,1.3)
  else e(g,0,-22,30,27,skin,1.3)
  e(g,-27,-12,5,7,skin,1)
  if(mas){
   p(g,'M-29 -17Q-35 -51 1 -50Q25 -49 29 -27Q5 -40 -29 -17Z',hair,.85)
   for(let j=0;j<8;j++)line(g,-19+5*j,-34-sin(j*.46)*8,-17+5*j,-35-sin(j*.46)*8,1,'#9e9184')
  }else if(bo)p(g,'M-26 -11L-28 -35Q-28 -55 -2 -56Q22 -56 24 -40L4 -45L9 -39L-9 -44L-14 -38L-22 -42Z',hair,1)
  else if(nene){
   for(const s of [-1,1]){
    at(g,s*26,-32,1,()=>{
     g.rotate(.12*sin(phase*.58));p(g,'M0 0Q9 -20 19 -3Q26 5 15 15L16 10L7 15L4 6Z',hair,1)
     e(g,2,0,4,6,'#ffcf47',.9)
    },s)
   }
   p(g,'M-28 -14Q-38 -49 -6 -52Q24 -58 30 -26L10 -30L13 -34L-4 -29L-5 -35L-20 -29Z',hair,1.1)
  }else p(g,'M-25 -13L-41 -44L-18 -43L-3 -60L20 -36L36 -47L29 -35L40 -42L28 -22L-13 -38Z',hair,1.3)
  for(const s of [-1,1]){
   const u=5+s*(bo?10:11),v=bo?-17:-16
   p(g,`M${u-7} ${v-8+(mas?s*-2:0)}q7 ${fear?-11:-6} 14 ${mas?s*3:0}`,null,1.25)
   if((t+.53*id)%3.7<.115||state==='relief')p(g,`M${u-5} ${v}q5 -6 10 0`,null,1.5)
   else e(g,u,v,bo?2.4:mas?4:6,fear?8:bo?3.4:5.8,'#211b23')
   if(nene)line(g,u+3,v-3,u+6,v-7,1.2,ink)
   if(fear&&mas)p(g,`M${u} -11q-4 11 1 10q4 -2 -1 -10`,'#a5e7f9',.5)
  }
  if(bo)p(g,'M7 -18L11 -10L6 -9Q1 6 7 6Q12 6 8 -7L13 -8','#e1f1e4',.8)
  if(fear||wave)e(g,10,-2,5,4+sin(t*10),'#973245',1)
  else p(g,mas?'M2 -3Q8 -7 13 -3':bo?'M13 -3h4':'M6 -3Q12 2 16 -5',null,1.2)
 },dir)
}
function shiro(g,x,y,h,t,front,walk,marked=true){
 ground(g,x,y,h*.65)
 if(!front){
  neighbour(g,'dog',x,y,h,t,{walk,face:-1})
  return
 }
 at(g,x,y,h/100,()=>{
  const fur='#fff9ed',b=walk?5*sin(t*14):0
  at(g,26,-31,1,()=>{g.rotate(.6*sin(t*12));p(g,'M0 0Q37 -9 24 -23Q13 -31 13 -11L-4 -9Z',fur,1.9)})
  e(g,0,-23,34,21,fur,2)
  for(const j of [-1,1])e(g,19*j,-10+b*j,8.5,11,fur,1.8)
  g.translate(0,-53+sin(t*3.5)*1.5-abs(b))
  p(g,'M-42 -11Q-44 -43 -1 -43Q39 -47 44 -9Q57 29 0 27Q-61 29 -42 -11Z',fur,2)
  for(const j of [-1,1])at(g,0,0,1,()=>{
   p(g,'M36 -23Q64 -36 67 -4Q63 15 47 8L40 -3',fur,1.9)
   p(g,'M11 -9Q16 -19 23 -9',null,2)
   if(t%2.15<.13)line(g,12,-3,21,-3,2,ink);else e(g,17,-3,2.7,4.4,ink)
  },j)
  e(g,0,8,7,4.5,ink);p(g,'M-7 15Q0 23 6 14',null,1.7)
  // An irregular pen mark, independent of the blink cycle.
  if(marked){p(g,'M-12 -24Q-4 -35 11 -26Q4 -15 -11 -23L-13 -26','#fcf8d7',2.1);e(g,0,-25,4,5,ink)}
 })
}
function elder(g,x,y,h,t,moving,scare){
 ground(g,x,y,h*.24)
 at(g,x,y,h/180,()=>{
  const a=moving?sin(t*10):0
  for(const f of [-1,1]){
   let b=f*27*a,v=-4-max(0,a*f)*12
   line(g,f*10,-69,6+b,-36,13,ink);line(g,f*10,-69,6+b,-36,10,skin)
   line(g,6+b,-36,b-3,v,11,ink);line(g,6+b,-36,b-3,v,8,skin)
   e(g,b,v,10,5,white,1.4)
   line(g,f*19,-101,f*36+b*.42,-78,10,ink);line(g,f*19,-101,f*36+b*.42,-78,7,skin)
   line(g,f*36+b*.42,-78,f*43+b*.45,-103+b*.45,10,ink);line(g,f*36+b*.42,-78,f*43+b*.45,-103+b*.45,7,skin)
  }
  g.translate(0,-3*abs(a))
  p(g,'M-21 -81L23 -81L24 -55L1 -59L-21 -55Z','#29416a')
  p(g,'M-21 -73L-30 -110L-17 -121L14 -122L28 -112L22 -73Z','#faf8e8')
  p(g,'M-24 -94L24 -94L24 -88L-24 -88Z','#da684b',0)
  e(g,0,-145,31,31,white,2)
  p(g,'M-23 -136Q-31 -179 1 -179Q30 -181 23 -133L17 -127L14 -111L-13 -111L-18 -127Z',scare?'#ece9d5':'#deb18f',1.7)
  for(const s of [-1,1]){
   e(g,s*11,-145,8,scare?10:6,'#322937',1,s*.28)
   if(!scare)e(g,s*11,-145,2,2,white)
   p(g,`M${s*4} -156l${s*12} -2`,null,3,white)
  }
  p(g,'M-4 -132L0 -140L5 -132Z',ink)
  p(g,'M-12 -128L12 -128L11 -117L-12 -117Z',white,1.5)
  p(g,'M-12 -123H11M-6 -127V-118M0 -127V-118M5 -127V-118',null,1)
 })
}
function apparition(g,age,kind){
 const alpha=min(ease(age*7),ease((1.65-age)*3))
 g.save();g.globalAlpha=alpha
 g.fillStyle=kind==='bill'?'#443341ae':'#19263ce8';g.fillRect(0,0,960,540)
 if(kind==='bill'){
  at(g,468,255,1,()=>{
   g.rotate(-.06);p(g,'M-157 -134H157V133H-157Z','#fff3d7',3)
   g.fillStyle=ink;g.textAlign='center';g.font='bold 20px sans-serif';g.fillText('松坂老師本月帳單',0,-75)
   g.font='bold 50px sans-serif';g.fillStyle='#b74444';g.fillText('¥78,000',0,-9)
   for(let j=0;j<4;j++)line(g,-110,20+19*j,110,20+19*j,1.6,'#ac957f')
  })
 }else{
  for(let j=0;j<45;j++){
   const a=j*PI*2/45,r=128+(j*76)%117
   line(g,480+cos(a)*r,245+sin(a)*r,480+cos(a)*650,245+sin(a)*650,j%2?2:5,'#84a3b5')
  }
  if(kind==='skull')elder(g,480,985,950,age,false,true)
  else at(g,480,230,1+ease(age)*.2,()=>{
   p(g,'M-90 125L-64 36L-151 -130L-52 -68L51 -68L132 -135L80 44L104 129Z','#142135',3,'#78a5af')
   for(const [x,y] of [[0,-34],[-38,12],[38,12]]){e(g,x,y,19,10,'#ffdf79');e(g,x+1,y,5,10,'#962133')}
  })
 }
 g.restore()
}

function duskMom(g,t,shout){
 ground(g,755,335,55)
 // Reuse her face and legs but give her a different pose than in the laundry room.
 g.save()
 g.beginPath();g.rect(685,98,139,72);g.rect(690,225,126,115);g.clip()
 drawMom(g,758,334,219,t,{look:-1,emotion:'scold',speaking:shout?1:0})
 g.restore()
 at(g,755,166,1,()=>{
  p(g,'M-5 -1L-7 5L2 9L5 0Z','#dfcdb1',1)
  e(g,-2,-7,3.8,shout?4+2*sin(16*t):1,'#9e3945',.7)
  p(g,'M-15 37L17 36L18 66L-18 66Z','#d5f1b2',1)
  p(g,'M-7 0L1 7L11 -1L24 3L20 18L17 46L-18 44L-18 17L-25 4Z','#025d2d',1)
  for(const d of [-1,1])at(g,0,0,1,()=>{
   p(g,'M22 5L42 21L22 41L15 41L12 37L19 34L31 21L16 15Z',skin,1)
   p(g,'M16 -1L30 8L22 20L12 14','#145539',1)
   p(g,'M15 35L20 36M14 38L19 39',null,.9)
  },d)
 })
}
function trailMark(g,x,y,boot,face=1){
 at(g,x,y,1,()=>{
  if(boot){
   p(g,'M-8 -9Q14 -12 17 1Q12 12 -8 10ZM-14 -8L-14 9Q-24 8 -24 0Q-24 -7 -14 -8Z','#6d483e',1)
   p(g,'M-4 -7v14M2 -6V6M9 -4V4',null,1.5,'#cb9769')
  }else{
   p(g,'M-9 -6Q-5 -14 4 0Q-5 16 -9 7Z','#68443a',1)
   for(const k of [-1,0,1])e(g,12-abs(k)*4,k*8,4,3.3,'#6e4e3b')
  }
 },face)
}

const titles=['路邊的傳聞','一條光路，一條暗路','骷髏跑過來了','樹樁的兩邊','白影停下來了','回家的路更可怕']
const party=[[347,355],[513,390],[615,326],[716,394]]
const topics=[
 '聽說，牠額頭上還有一隻眼。三隻眼睛一起盯着你呢！',
 '看見那隻狗的人，回家就會遇上最可怕的事……',
 '那就去看看吧。正男，你怎麼躲在我後面？',
 '剛才……那邊的葉子動了。'
]
const altTopics=[
 '我只聽人說，還沒有親眼見過。', '可怕的事？光是想像，我已經不想回家了。',
 '膽小鬼全站到我後面去！','一、二、三……眼睛好多。'
]
const fxMood=['calm','mystery','mystery','quiet','mystery','warm']
export default function create(api,save){
 const s={n:1,x:101,y:362,d:1,u:0,heard:0,mode:'',timer:0,step:0,progress:0,lead:0,look:0,...save}
 let destination=null,walk=false,foot=0,time=0,back=null,bgKey='',finished=false,focus=null
 const say=(who,msg,seconds=3.3)=>api.say(msg,seconds,who)
 const reverse=()=>s.n===4&&s.step===1
 const atHome=()=>s.n===6&&s.step>=2
 function music(){
  api.music(atHome()&&s.step>=3?'joke':s.n===5&&s.step>=2?'calm':s.n===3&&s.step>0?'calm':fxMood[s.n-1])
 }
 music()
 function place(step,x,y,d=1){
  s.step=step;s.x=x;s.y=y;s.d=d;s.u=0
  walk=false;destination=null;focus=null
 }
 function next(n,x=123,y=366){
  s.n=n;place(0,x,y);music()
  if(n===2)s.ally=s.ally??s.talk??0
  if(n===2)say(names[s.ally]||'風間',s.lead?'你走在前面？別把我們甩下！':['路分開了。我先看看陽光照到的地方。','咦，我聽到樹幹後面有腳步聲。','大家抓緊我的手，別走散了！','這裏的樹……斷了一根樹枝。'][s.ally])
  if(n===3)say('正男',s.path==='bright'?'這些鞋印……怎麼愈來愈大？':'那個白影向我們跑過來了！')
  if(n===4)say('阿呆','妮妮和正男不見了。看，那邊……有年輪。')
  if(n===5)say('妮妮','一、二、三、四、五。咦，怎麼還有第六個？')
  if(n===6)say('風間','我們的影子怎麼拉得這麼長？趕快回家吧。')
 }
 function show(mode,sound){
  s.mode=mode;s.timer=0;walk=false;destination=null;focus=null;api.fx(sound)
 }
 function endShot(){
  const mode=s.mode;s.mode='';s.timer=0
  if(mode==='bill')say('小新','松坂老師最怕的東西，原來是帳單！')
  if(mode==='rumour')say('風間','額頭上有第三隻眼。你也看見了嗎？')
  if(mode==='skull')lookAround(s.view)
  if(mode==='nose'){
   s.step=3;s.u=0;music()
   say('小新','想起來了！那隻眼是我畫上去的。',4)
  }
  if(mode==='home'&&!finished){
   finished=true
   api.finish('最可怕的事',s.together?'正男陪你一起走到門口。三眼狗不可怕，回家太晚才可怕！':'三眼狗是小白。等在門前、雙手叉腰的媽媽，才是最可怕的！')
  }
 }
 const sights={
  bright:['找出往空地去的鞋印','看看鞋跟和鞋尖。鞋跟較窄，鞋尖指着走的方向。','查鞋印'],
  dark:['樹幹之間，甚麼東西在移動？','往右找一找。白衣服會隨着腳步上下移動。','仔細看'],
  hill:['從斜坡上找跑走的兩人','正男和妮妮藏在右方樹叢。留意紅色的辮子。','指方向'],
  tree:['隔着草叢，找白影露出來的腳','向下看。不是四隻腳，還穿了鞋。','撥開草'],
  meet:['正男一組　找出朋友發出的信號','觀察斷樹後面的動靜。阿呆指着樹杈，風間會舉手，倒木上有跳動的葉子。','回應'],
  sniff:['小白哪隻眼一直沒有眨？','移到額頭上的黑色圖案，點一下看看。','摸一摸'],
  return:['想一想，我們從哪條路來？','鞋底一長一短，白影在樹根後面。看看沿途留下來的線索。','帶路']
 }
 function lookAround(kind){
  s.lens=kind;s.ax=kind==='sniff'?490:255;s.ay=kind==='sniff'?307:285;s.u=0;s.extra=''
  destination=null;walk=false;focus=null
  if(kind==='hill'||kind==='tree')api.fx('rustle')
 }
 function objects(){
  const key=s.lens,amp=sin(s.u*2.5)
  const all={
   bright:[[221,238,'這是小動物的腳印。伯伯的鞋會有肉墊嗎？'],[455,338,'這隻鞋尖向左，是剛才我們來時留下的。'],[682,224,'']],
   dark:[[212,243,'樹枝上掛了一條白毛巾，原來是風吹的。'],[462,339,'白菇……一點都不會動。'],[717+29*amp,222,'']],
   tree:[[440,166,'我看到一排牙齒……低一點，再低一點。'],[482,366,''],[759,289,'這裏只有一堆枯枝。']],
   hill:[[312,274,'這是那個伯伯。他身後還有誰？'],[492,329,'草叢還在晃，兩個人往右跑了！'],[702,224,'']],
   meet:[[239,253,s.signal===0?'':'這是阿呆，看看樹後面還有甚麼動靜。'],[480,189,s.signal===1?'':'風間看見我們了。再找找剛才約定的信號。'],[719,314,s.signal===2?'':'倒木這邊沒有聲音。']],
   sniff:[[399,282,'這隻會眨。小白，別動！'],[566,282,'這隻也會眨。小白，你覺得癢嗎？'],[480,172,'']],
   return:[[227,278,''],[479,320,'這些小腳印……原來是我們自己留下的！'],[724,261,'']]
  }
  return all[key]
 }
 function inspect(){
  const targets=objects(),key=s.lens
  let found=-1,dist=key==='sniff'?73:106
  targets.forEach(([x,y],i)=>{const d=hypot(x-s.ax,y-s.ay);if(d<dist){dist=d;found=i}})
  if(found===-1){
   api.fx('leaf');say('小新',key==='sniff'?'小白，你的毛還是很軟。':'這裏看不清，再往旁邊看看。',1.8);return
  }
  const msg=targets[found][2]
  if(msg){
   s.extra=String(found);api.fx(key==='sniff'?'bark':'grass')
   say(key==='meet'?'正男':'小新',msg,2.6);return
  }
  s.lens='';s.u=0;destination=null;focus=null
  if(key==='sniff')return show('nose','pencil')
  if(key==='bright'||key==='dark')return route(key)
  if(key==='meet'){
   place(2,236,357,1);api.fx(s.signal===2?'wood':'whistle')
   say('妮妮','他們看見我們了！就在那根斷枝的另一邊。')
   return
  }
  if(key==='return'){
   s.routeBack=found===0?'dark':'bright';s.newWay=s.routeBack!==s.path
   if(s.newWay){place(1,165,300);say('阿呆','另一條路繞到倒木旁，從那裏也可以回去。')}
   else {place(1,551,339);say('正男','我認得！前面就是我們來時的林口。')}
   return
  }
  s.step=key==='hill'?2:1;s.u=0;music()
  say('小新',key==='hill'?'伯伯在跑步！妮妮和正男往右邊跑了！':'左腳，右腳……原來是跑步的伯伯！')
 }
 function skill(g,key,t){
  const objs=objects()
  const [x,y]=[s.ax,s.ay]
  g.drawImage(back,0,0)
  g.fillStyle='#15273b68';g.fillRect(0,0,960,540)
  if(key==='sniff'){
   shiro(g,480,549,493,t,true,false)
   if(s.extra)e(g,s.extra==='0'?344:615,333,29,13,'#e6977a85')
  }
  if(key==='bright'){
   p(g,'M70 148Q211 106 410 196Q595 70 911 144L872 404Q662 340 530 424Q310 384 71 417Z',fade(g,104,409,'#ffdb95','#c99f66'),2,'#876e52')
   objs.forEach(([a,b],i)=>{
    at(g,a,b,2.2,()=>trailMark(g,0,0,i>0,i===1?-1:1))
    for(let j=1;j<=4;j++)trailMark(g,a-35*j,b+21*j+10*(j%2),i>0,i===1?-1:1)
   })
   if(s.ally===0){friend(g,0,169,393,131,t,1,false,'point');p(g,'M642 188Q693 124 748 202',null,3,white)}
  }
  if(key==='dark'){
   for(const a of [123,340,568,825])trunk(g,a,382,1.26,true)
   at(g,218,233,1,()=>{g.rotate(.13*sin(t*4));p(g,'M-33 -30L28 -32L26 44L-26 36Z',white,2);p(g,'M-22 22L24 26',null,3,'#93b8b6')})
   line(g,124,199,333,205,5,'#59464a')
   e(g,462,354,10,20,white,2);e(g,462,335,29,14,white,2)
   elder(g,objs[2][0],288,114,t,true,false)
   plant(g,692,297,2.67,'#2c5252','#689357')
   if(s.ally===1)friend(g,1,569,364,126,t,1,false,'point')
  }
  if(key==='tree'){
   elder(g,445,394,291,t,true,false)
   for(const [a,b] of [[208,392],[339,396],[687,396],[818,410]])plant(g,a,b,5.9,'#265756','#579258')
   plant(g,475,289,4.1,'#3e675c','#689963')
   p(g,'M714 313l49 -33 26 10 -12 -18 27 -32',null,9,'#bc976b')
   for(const a of [-1,1])trailMark(g,489+a*42,377,true)
  }
  if(key==='hill'){
   elder(g,310,320,142,t,true,false)
   for(let j=0;j<5;j++)plant(g,410+j*48+sin(t*5+j)*4,360,2.2,'#426958','#829d57')
   const k=15*sin(t*2)
   friend(g,1,728+k,256,90,t,1,true,'fear');friend(g,2,663+k,258,91,t,1,true,'fear')
   plant(g,688,278,2.6,'#274e50','#54796b')
   if(s.ally===2)e(g,718,200,61,57,null,2.2,0,'#ffe3a8')
  }
  if(key==='meet'){
   friend(g,3,239,312,134,t,-1,false,s.signal===0?'point':'')
   friend(g,0,480,260,126,t,1,false,s.signal===1?'wave':'')
   stump(g,350,330,1.35,true,-1)
   p(g,'M585 314L854 277L862 340L603 366Z','#825447',2)
   e(g,850,308,15,32,'#cea36d',2)
   for(let i=0;i<5;i++)e(g,653+27*i,301-i*3-(s.signal===2?20*abs(sin(t*6)):0),14,5,'#dfab45',1,.6*i)
   if(s.ally===3)stump(g,133,295,.75,true)
  }
  if(key==='return'){
   trunk(g,183,304,1,true)
   p(g,'M113 292L222 276L313 298L228 290L263 331L208 288Z','#75534d',2)
   for(let i=0;i<6;i++)trailMark(g,381+i*30,301+16*(i%2),true,-1)
   for(let i=0;i<5;i++)trailMark(g,659+i*34,242+32*(i%2),true)
   if(s.together)friend(g,1,481,419,110,t,s.path==='dark'?-1:1,false,'point')
  }
  // Place tips near the hand, never round the correct answer.
  const r=key==='sniff'?29:38
  e(g,x,y,r+1,r+1,null,5,0,'#3b30419c');e(g,x,y,r,r,null,2.6,0,'#fff6ca')
  for(const a of [-1,1]){
   line(g,x+a*(r-5),y,x+a*(r+7),y,3,white)
   line(g,x,y+a*(r-5),x,y+a*(r+7),3,white)
  }
  if(key!=='sniff')api.marker(g,x,y+56,sights[key][2],true)
  if(s.u<4)api.marker(g,478,91,'移動後按動作鍵，或直接點選')
 }
 function task(){
  if(s.detour)return s.n===2?'林中小徑　跟同伴找出白影的來處':'夕陽小徑　正男還記得這裏嗎？'
  if(s.lens)return sights[s.lens][0]
  switch(s.n){
   case 1:return s.heard?'走到右邊的林口，決定誰帶路':'走近朋友，聽聽三眼狗的傳聞'
   case 2:return s.look?'繼續調查，或到右邊的空地會合':'到樹根旁看白影，或沿光路找鞋印'
   case 3:return !s.step?'躲到樹幹後，或上斜坡看清白影':s.step===1?'留意誰跑開了，找出他們的方向':'循晃動的草叢去找朋友'
   case 4:return !s.step?'小新一組　找阿呆所指的斷樹':s.step===1?'正男一組　認出剛才那棵斷樹':'兩組人看見了，互相打個招呼'
   case 5:return !s.step?'看白影的正面、繞到側面，或叫牠':s.step===1?'換個角度，或叫牠走近一點':s.step===2?'伸手看看額頭上的第三隻眼':'找到小白了，帶牠去右邊的林口'
   case 6:return !s.step?'循斷樹折返，選擇和誰回家':s.step===1?'傍晚了，從右邊的林口離開':s.step===2?'看一看門前那道長長的影子':'大家都停下來了，向媽媽打招呼'
  }
 }
 function hint(){
  if(s.detour)return s.n===2?'沿水邊往右走可以到空地。想回到剛才的地方，向左走。':'沿水邊往右走可以回到林口。向左走可以折返。'
  if(s.lens)return sights[s.lens][1]
  switch(s.n){
   case 1:return s.heard?'沿籬笆往右走。想先看看告示也可以。':'風間的頭髮尖尖，正男穿綠衣。走到其中一人身旁交談。'
   case 2:return s.look?'右方兩條小徑通往同一片空地。你也可以回頭查另一條路。':'左上方深色樹根旁能看見白影。下方陽光照到的是一排鞋印。'
   case 3:return !s.step?'左側大樹可以遮身。右方草坡可以看見白影全身。':s.step===1?'走到草坡下，看看草往哪一邊晃動。也可以問伯伯。':'兩個孩子走到最右邊的草叢裏去了。'
   case 4:return !s.step?'阿呆指着帶叉的斷枝，根部還有紅菇。':s.step===1?'你現在是正男。倒木換了方向，紅菇仍然在有分叉的樹旁。':'小新和正男隔着樹幹。走到朋友身旁或揮手吧。'
   case 5:return s.step<2?'走近白影看牠眨眼，從旁邊看尾巴。想起牠的名字，便回左邊叫牠。':s.step===2?'到小白面前，看看那隻不眨的眼睛。':'走到右方明亮的林口。'
   case 6:return !s.step?'到斷樹旁看路，或往前走到正男身邊。':s.step===1?'走向右方。想看小白有沒有跟上，回頭找牠。':'長影一直伸到街道中央。順着影子看看家門。'
  }
 }
 function route(sign){
  s.look|=sign==='bright'?1:2
  if(!s.path)s.path=sign
  s.last=sign;s.u=0
  api.fx(sign==='bright'?'stepL':'rustle')
  if(s.look===3)say('風間','白影移動的方向和鞋印一樣。真的有狗穿鞋嗎？')
  else if(sign==='bright')say('阿呆','一長一短……是鞋底。狗也穿鞋？')
  else say('正男','白影忽高忽低，在樹幹之間跑！')
 }
 function groupChoice(real){
  if(!real){
   s.wrong=true;api.fx('wood')
   say('妮妮','這裏沒有分叉，樹根也沒有紅菇。換一棵看看。')
   return
  }
  if(!s.step){
   s.rings=true;api.fx('leaf')
   api.choose('怎樣讓另一邊認出你們？',[['阿呆指方向','指向樹杈，從開口看來人'],['風間高舉雙手','從樹冠下方找人影'],['我來敲倒木','看倒木哪一邊的葉子跳起來']],i=>{
    s.signal=i
    place(1,808,388,-1)
    say('正男',['阿呆指向那棵歪歪的斷樹！','有一雙手舉得好高！','倒木的另一頭傳來敲擊聲。'][i],4)
   })
  }else{
   lookAround('meet')
  }
 }
 function seeDog(side){
  s.angle=side;s.u=0;s.inspected=(s.inspected||0)|(side?2:1)
  s.step=1;api.fx(side?'leaf':'snap')
  if(s.inspected===3)say('小新','尾巴會搖，兩隻眼會眨。只有額頭那一隻一直不動。')
  else say(side?'阿呆':'正男',side?'白白的尾巴……牠好像很高興。':'有三隻眼！等一下，為甚麼只有兩隻會眨？')
 }
 function callDog(){
  s.early=!s.inspected;s.step=2;s.u=0;s.d=s.x<456?1:-1
  api.fx('bark');music()
  say('小新',s.early?'小白！你又跟着我出來玩？':'小白，過來。讓我看看你的額頭。')
 }
 function goBack(together){
  s.together=together;s.u=0;s.step=1;api.fx('birds');lookAround('return')
  say(together?'正男':'妮妮',together?'慢一點。只要一起走，就沒甚麼好怕。':'看！前面就是我們進來的地方。')
 }
 // A target's anchor is always its ground contact. The label may be raised to
 // clear its head. Touching the object walks to the unobscured side of it.
 function sideRoad(){
  s.detour=true;s.origin=[s.x,s.y,s.d];place(s.step,131,372)
  api.fx('grass');api.music('quiet')
  say(s.n===2?names[s.ally]||'阿呆':'正男',s.n===2?'這條路上……樹葉在追自己的影子。':s.insects?'那個影子又來了！上次明明只是一隻蟬。':'我看見翅膀了！難道三眼狗還會飛？')
 }
 function rejoin(through){
  const home=s.n===6
  s.detour=false
  if(through&&!home)return next(3)
  place(s.step,...(through?[766,346,1]:s.origin));music()
  if(through)say('小新','正男，終於找到林口啦！')
 }
 function points(){
  const out=[]
  const add=(id,label,x,y,h,cb,main=true)=>out.push({id,label,x,y,h,cb,main})
  const speech=(id,label,x,y,h,who,msg)=>add(id,label,x,y,h,()=>say(who,msg),false)
  if(s.detour){
   const night=s.n===6
   add('out','折返',103,354,136,()=>rejoin(false))
   add('pool','看倒影',400,373,48,()=>{
    s.pool=true;s.u=0;api.fx('drip')
    say(night?'正男':'小新',night?'剛才還是藍色的水，現在變成橙色了。':'一、二、三……是兩隻眼睛和太陽的倒影！')
   })
   add('tree','聽樹幹',622,283,132,()=>{
    s.insects=true;s.u=0;api.fx('leaf')
    say(night?'正男':names[s.ally]||'阿呆',night?'這是蟬蛻。原來它已經飛走了。':'蟬停在樹幹上，翅膀被陽光照白了。')
   })
   add('pal',names[s.n===6?1:s.ally===-1?3:s.ally??3],525,399,117,()=>{
    s.dare=true;s.u=0;api.fx('whistle')
    const i=s.n===6?1:s.ally===-1?3:s.ally??3
    say(names[i],['四隻腳踩出兩排腳印，兩隻腳呢？','我喊一聲，你猜猜是誰在對面回答。','我先把影子嚇跑！你們站後一點。','這個方向，和倒木的年輪一樣。'][i])
   },false)
   add('through',night?'林口':'去空地',842,340,92,()=>rejoin(true))
   return out
  }
  switch(s.n){
   case 1:
    party.forEach(([x,y],i)=>add('pal'+i,names[i],x,y,116,()=>{
     const had=s.heard&(1<<i);s.heard|=1<<i
     s.talk=i;s.u=0;s.d=s.x<x?1:-1
     if(i===0&&!had)show('rumour','whoosh')
     else {api.fx(i===3?'rustle':'leaf');say(names[i],had?altTopics[i]:topics[i])}
    },!s.heard))
    add('notice','告示',198,311,123,()=>{s.bill=true;show('bill','paper')},false)
    add('enter','林口',843,326,66,()=>{
     if(!s.heard){s.heard=1;say('風間',topics[0]);return}
     const options=[['跟着風間','辨認真正的跑鞋印',0],['我來帶路','沿途主動回頭看大家',-1]]
     if(s.heard&2)options.push(['陪着正男','聽他分辨附近的動靜',1])
     if(s.heard&8)options.push(['讓阿呆看路','靠他認樹辨方向',3])
     else if(s.heard&4)options.push(['跟着妮妮','她記得正男逃跑的方向',2])
     api.choose('誰走在最前面？',options.map(v=>v.slice(0,2)),i=>{s.lead=i===1;s.ally=options[i][2];next(2)})
    },!!s.heard)
    break
   case 2:
    add('dark','樹根',306,294,59,()=>lookAround('dark'),!s.look)
    add('bright','鞋印',429,428,49,()=>lookAround('bright'),!s.look)
    add('wait','等一等',608,365,68,()=>{
     s.waited=true;s.u=0;api.fx('leaf')
     say('風間',s.lead?'還好你停下來了，剛才我只看見你的背影！':'你看那片葉子，明明沒有風……')
    },false)
    if(s.look){add('join','空地',827,350,65,()=>next(3));add('sidepath','沿水邊走',650,287,126,sideRoad)}
    break
   case 3:
    if(!s.step){
     for(const [id,label,x,y] of [['tree','躲到樹後',244,357],['hill','上斜坡',700,304]])add(id,label,x,y,96,()=>{
      s.view=id;s.fled=id==='hill';show('skull','thud')
     })
     add('hello','打招呼',487,350,104,()=>{
      s.view='wave';s.step=1;s.u=0;api.fx('whistle');music()
      say('小新','伯伯你好！……咦，妮妮和正男呢？')
     },false)
    }else{
     add('runner','問伯伯',462,337,181,()=>{
      s.asked=true;s.step=2;s.u=0;say('伯伯','那兩個小朋友？剛才穿過草叢，跑到倒木那邊去了！')
     },s.step===1)
     add('bush','看草叢',661,359,56,()=>{
      s.step=2;s.u=0;api.fx('rustle')
      say('風間',s.fled?'你在斜坡上看見了吧？他們往右跑了。':'兩排草倒向右邊，是他們跑過的痕跡。')
     },s.step===1)
     if(s.step===2)add('find','穿過草叢',828,366,75,()=>next(4))
    }break
   case 4:
    if(s.step<2){
     const rev=reverse()
     add('fork','看斷枝',rev?325:634,337,144,()=>groupChoice(true))
     add('other','看樹樁',rev?643:314,391,90,()=>groupChoice(false))
     add('log','倒木',rev?767:202,296,60,()=>{
      s.log=true;api.fx('wood')
      say(rev?'妮妮':'阿呆',rev?'倒木的斷口在右邊。這裏是樹樁另一面！':'樹樁有一圈又一圈的年輪。那邊的倒木也有。')
     },false)
     add('yell','呼喚',485,428,55,()=>{
      s.echo=true;s.u=0;api.fx('whistle')
      say(rev?'小新':'正男',rev?'喂！我在長了紅菇的樹下！':'小新！你在哪裏？聽到就揮揮手！')
     },false)
    }else{
     add('wave','揮手',412,374,93,()=>{s.wave=true;next(5)})
     add('gather','走過去',692,342,117,()=>next(5))
    }break
   case 5:
    if(s.step<2){
     add('front','看正面',560,367,112,()=>seeDog(0))
     add('side','看尾巴',744,301,76,()=>seeDog(1))
     add('call','叫小白',290,385,94,callDog)
     if(s.step)add('beckon','招手',453,302,64,callDog)
    }else if(s.step===2){
     add('touch','看看額頭',456,358,140,()=>lookAround('sniff'))
     speech('bo','問阿呆',693,355,115,'阿呆','那隻眼……有條線畫出界了。')
    }else{
     add('leave','回家',818,334,72,()=>next(6))
     speech('masao','正男',578,358,108,'正男','這樣說，看到三眼狗會遇到可怕的事，也是假話嗎？')
    }break
   case 6:
    if(!s.step){
     add('run','先走',366,325,140,()=>goBack(false))
     add('together','等正男',612,375,114,()=>goBack(true))
    }else if(s.step===1){
     add('stream','看看水邊',602,278,132,sideRoad)
     add('exit','走出樹林',821,333,82,()=>{
      place(2,141,374);api.fx('grass');say('小新',s.together?'怎麼突然全都不走了？':'好長的影子！門口的是誰？')
     })
     add('look','回望',223,372,92,()=>{s.d=-1;s.checked=true;api.fx('bark');say('小新','小白也跟上來了，一個都沒少。')},false)
    }else if(s.step===2){
     add('shadow','看長影',513,377,60,()=>{
      s.step=3;s.u=0;api.fx('whoosh');music()
      say('正男','傳聞說的……可怕的事！')
     })
    }else add('mom','我回來了',758,336,231,()=>show('home','bop'))
    break
  }
  return out
 }
 function nearest(list=points()){
  let best=null,r=88
  for(const v of list){
   const d=hypot(s.x-v.x,1.15*(s.y-v.y))
   if(d<r){best=v;r=d}
  }
  return best
 }
 function interact(v){
  walk=false;destination=null;focus=null
  if(v){s.d=s.x>v.x?-1:1;v.cb()}
 }
 function act(){
  if(s.lens)return inspect()
  if(finished)return
  if(s.mode){endShot();return}
  const near=nearest()
  if(near)return interact(near)
  const primary=points().filter(v=>v.main)
  const v=primary.sort((a,b)=>hypot(a.x-s.x,a.y-s.y)-hypot(b.x-s.x,b.y-s.y))[0]
  if(v)approach(v)
 }
 function approach(v){
  if(nearest()===v||hypot(s.x-v.x,s.y-v.y)<81)return interact(v)
  destination={x:v.x+(s.x<v.x?-54:54),y:v.y+6,v};focus=v.id
 }
 function tap(x,y){
  if(s.lens){
   s.ax=clamp(x,80,880);s.ay=clamp(y,115,389)
   inspect();return
  }
  if(finished)return
  if(s.mode){endShot();return}
  let score=Infinity,match=null
  for(const v of points()){
   const dx=abs(x-v.x),dy=y-(v.y-v.h)
   if(dx>max(47,15+v.label.length*8)||dy< -29||dy>v.h+25)continue
   const d=dx+min(abs(dy),abs(dy-v.h/2))*.5
   if(d<score){score=d;match=v}
  }
  if(match)return approach(match)
  focus=null;destination={x:clamp(x,76,887),y:clamp(y,280,456)}
 }
 const durations={rumour:1.65,bill:1.65,skull:1.65,nose:2.1,home:3.8}
 function tick(dt,x=0,y=0){
  if(finished)return
  time+=dt;s.u+=dt
  if(s.lens){
   s.ax=clamp(s.ax+x*dt*250,80,880);s.ay=clamp(s.ay+y*dt*202,115,389)
   return
  }
  if(s.mode){
   const a=s.timer;s.timer+=dt
   if(s.mode==='home'&&a<.52&&s.timer>=.52)say('美冴','新之助！你知道現在幾點了嗎？',3.1)
   if(s.mode==='nose'&&a<1.1&&s.timer>=1.1)api.fx('bark')
   if(s.timer>=durations[s.mode])endShot()
   return
  }
  if(s.n===3&&!s.step&&Math.floor(s.u/.5)!==Math.floor((s.u-dt)/.5)&&s.u<4)api.fx(Math.floor(s.u/.5)%2?'stepR':'stepL')
  if(s.n===2&&!s.detour&&s.u>1.4&&s.u-dt<=1.4)api.fx('rustle')

  let vx=x,vy=y
  const ox=s.x,oy=s.y
  if(hypot(x,y)>.09){destination=null;focus=null}
  else if(destination){
   const a=destination.x-s.x,b=destination.y-s.y,r=hypot(a,b)
   if(r<max(4,dt*180)){
    s.x=destination.x;s.y=destination.y
    return interact(destination.v)
   }
   vx=a/r;vy=b/r
  }else vx=vy=0
  const speed=(s.n===6&&s.together?140:180)*dt/max(1,hypot(vx,vy))
  s.x=clamp(s.x+speed*vx,76,887);s.y=clamp(s.y+speed*vy,280,456)
  if(abs(vx)>.12)s.d=vx<0?-1:1
  if(s.n===2&&!s.detour&&s.x>344&&s.x<644&&s.y<333&&!s.darkLane){
   s.darkLane=true;api.fx('rustle')
   say('風間',s.lead?'慢一點！你從樹叢後面看見甚麼了？':'樹根後好像有個白影……')
  }
  const dist=hypot(s.x-ox,s.y-oy)
  walk=dist>.01
  foot+=dist
  if(foot>54){foot-=54;if(reverse())api.fx('grass')}
 }
 function draw(g){
  g.save();g.lineCap=g.lineJoin='round'
  const t=time,rev=reverse(),home=atHome(),u=s.u,n=s.n
  if(home){
   api.bg(g,'gate')
   g.fillStyle=fade(g,0,540,'#e5574e72','#97456553');g.fillRect(0,0,960,540)
   p(g,'M749 331L775 337L582 438L593 461L544 503L472 477L426 456L447 421L525 410L580 397Z','#412942a8',0)
  }else{
   const key=n+':'+rev+':'+!!s.detour
   if(key!==bgKey){
    back=document.createElement('canvas');back.width=960;back.height=540
    woodland(back.getContext('2d'),s.detour?7:n,rev,n===6)
    bgKey=key
   }
   if(s.lens){skill(g,s.lens,t);g.restore();return}
   g.drawImage(back,0,0)
   for(let k=0;k<10;k++){
    const a=(t*37+k*119)%296
    e(g,(k*147+104+sin(a*.045+k)*33)%960,88+a,5.7,2.1,k%2?'#b9bd66':'#8fbd83',0,a*.048+k)
   }
  }
  const items=[]
  const add=(y,f)=>items.push([y,f])
  function kid(i,x,y,pose='',w=false,h=105,dir=s.x<x?-1:1){
   add(y,()=>friend(g,i,x,y,h,t,dir,w,pose))
  }
  const mx=s.x,my=s.y,dir=s.d
  const height=100+(my-280)*.18
  if(rev)kid(1,mx,my,'',walk,height,dir)
  else add(my+.01,()=>{
   ground(g,mx,my,height*.3)
   api.kid(g,mx,my,height,dir,walk?1:0,s.mode==='home'?'surprise':n===5&&s.step>1?'grin':n===1?'smile':'idle')
  })
  if(s.detour){
   trunk(g,625,286,1.07,false)
   p(g,'M348 263Q551 291 458 356Q361 397 326 419Q279 447 371 513L515 537Q349 462 477 420Q646 304 394 263Z',n===2?'#7fb6ab':'#e8987e',2,'#695144')
   for(let i=0;i<14;i++){
    const a=sin(t*2+i*.73),b=sin(i*2.32)
    line(g,400+a*8+b*28,308+11*i,442+a*8+b*28,308+11*i,2,'#fceec0a8')
   }
   for(const x of [365,405,455,498])e(g,x,389+16*sin(x),34,11,'#8c8174',1.4)
   if(s.pool){
    const a=sin(t*3)*2
    e(g,424,340,36,18,'#e7f4df87')
    for(const x of [410,440])e(g,x,341+a,3,4,ink)
    e(g,422,331,5,4,'#ffdd7c')
   }
   const fly=s.insects&&n===2?ease(u/2):0
   at(g,633-177*fly,211-80*fly,1,()=>{
    e(g,0,3,6,17,'#6d453d',1.5)
    for(const x of [-1,1])e(g,x*(9+fly*7),5,7,16,n===6?'#c69560':'#fffceaab',1,x*(-.35-fly*abs(sin(t*26))))
   })
   if(s.dare&&u<2){
    for(let j=0;j<3;j++)e(g,545,322,30+j*6+u*69,20+j*4+u*40,null,2,0,'#fff4d58c')
   }
   kid(n===6?1:s.ally===-1?3:s.ally??3,525,399,s.dare&&u<2?'wave':'',false,103)
   if(n===6)add(331,()=>shiro(g,741,331,65,t,true,false,false))
   for(let j=0;j<5;j++)trailMark(g,178+j*34,333+15*(j%2),n===2)
  }else if(n===1){
   party.forEach(([x,y],i)=>kid(i,x,y,s.talk===i&&u<2?'wave':i===1?'fear':'',false,i===3?118:106))
  }
  if(n===2&&!s.detour){
   const a=sin(t*2.2)
   if(s.last==='dark'||!s.last&&my<360)elder(g,454+a*82,255,86,t,true,false)
   for(let i=0;i<6;i++){
    const x=355+i*35,y=412+8*sin(i*2.8)
    const on=s.look&1
    at(g,x,y,1,()=>{
     g.rotate(-.14+.23*(i%2))
     e(g,0,0,8,4.7,on?'#784d37':'#987548')
     e(g,-10,0,3,4,on?'#784d37':'#987548')
    })
   }
   for(let i=0;i<4;i++){
    const follow=s.lead?-1:1
    const close=s.waited?ease(u)*.28:0
    const rank=s.ally>0?(i===s.ally?3:i===3?s.ally:i):i
    const separation=82*(1-close)
    const leader=clamp(mx+follow*(96+separation*1.5),91+separation*1.5,869-separation*1.5)
    const xx=leader+follow*(rank-1.5)*separation
    const yy=clamp(my+(rank%2?62:-47),294,419)
    kid(i,xx,yy,u>1.45&&u<2.6?'fear':'',walk,95,rank===3&&!walk?-dir:dir)
   }
   plant(g,551+sin(t*6)*4,356,1.72,'#2d6961','#6e9755')
  }
  if(n===3){
   if(!s.step){
    const r=ease(u/4.8)
    add(269+r*81,()=>elder(g,505-r*18,269+r*81,58+r*91,t,true,true))
   }else{
    const a=ease(u/.82)
    add(337,()=>elder(g,487-25*a,350-13*a,162,t,a<1,false))
    for(let i=1;i<=2;i++){
     const b=ease((u-(i-1)*.22)/1.12)
     if(b<1)kid(i,240+85*i+630*b,377+29*(i-1),'fear',true,102,1)
    }
    for(let i=0;i<3;i++)plant(g,636+i*49+6*sin(t*9+i),364+i*3,1.15,'#3c684b','#a3b764')
   }
   kid(0,208,310,'fear',false,96,1)
   kid(3,358,403,'',false,107,1)
   if(!s.step){kid(1,278,394,'fear',false,98);kid(2,392,352,'fear',false,101)}
  }
  if(n===4){
   add(337,()=>stump(g,rev?325:634,337,1,true,rev?-1:1))
   add(391,()=>stump(g,rev?643:314,391,.78,false))
   if(!s.step){
    kid(0,245,319,'',false,91,1)
    kid(3,487,345,'point',false,109,1)
    if(s.echo)kid(1,786,256,'wave',false,58,-1)
   }else if(rev){
    kid(2,730,345,'point',false,106,-1)
    if(s.echo||s.wrong||s.signal===0||s.signal===1)kid(s.signal===1?0:3,160,268,s.signal===0?'point':'wave',false,66,1)
    if(s.signal===2)for(let i=0;i<3;i++)e(g,705+i*18,255-10*abs(sin(t*5)),8,3,'#eca34a',1,i-2)
   }else{
    const a=ease(u/2.8)
    kid(0,184+135*a,341,'wave',a<1,100,1)
    kid(3,328+72*a,351,'point',a<1,109,1)
    kid(1,774-250*a,374,'wave',a<1,102,-1)
    kid(2,843-228*a,393,'wave',a<1,104,-1)
   }
  }
  if(n===5){
   const x=s.step>=2?560-104*ease(u/.82):560
   const h=s.step>=2?104:86
   add(358,()=>shiro(g,x,358,h,t,s.step>=2||(s.step?s.angle===0:mx<665),s.step===2&&u<.85))
   const loc=s.step<2?[[217,318],[368,345],[803,397],[819,281]]:s.step===2?[[201,341],[316,311],[585,384],[693,355]]:[[215,355],[578,358],[679,334],[307,397]]
   loc.forEach(([a,b],i)=>kid(i,a,b,s.step<2||u<i*.28?'fear':'relief',false,104,a<450?1:-1))
  }
  if(n===6&&!s.detour){
   if(!home){
    for(let i=0;i<4;i++){
     const x=i===1?(s.step===1&&s.together?clamp(mx-78,85,819):612):[448,0,754,522][i]
     kid(i,x,[322,375,326,397][i],!s.step&&i===1?'fear':'',i===1&&s.together&&walk,104,1)
    }
    add(371,()=>shiro(g,223,371,68,t,!!s.checked,false,false))
   }else{
    if(s.step>2)add(334,()=>duskMom(g,t,s.mode==='home'))
    else p(g,'M735 335L744 223L712 203Q697 185 730 170Q707 111 761 120Q803 117 812 166L794 173L828 210L788 229L790 334Z','#483049d9',0)
    for(let i=0;i<4;i++){
     const delay=s.together?.33*i:.24*(3-i),a=s.step>=3?1:ease((u-delay)/.65)
     kid(i,[132,213,292,502][i]+60*a,314+64*(i%2),s.step>=3||a===1?'fear':'',a>0&&a<1,100,1)
    }
    add(404,()=>shiro(g,354,404,64,t,false,false,false))
   }
  }
  items.sort((a,b)=>a[0]-b[0]);items.forEach(([,f])=>f())
  if(s.mode==='nose'){
   g.fillStyle='#263645db';g.fillRect(0,0,960,540)
   shiro(g,500,395,296,t,true,false)
   const a=ease((s.timer-.14)/.86)
   at(g,205+254*a,203-30*a,1,()=>{
    p(g,'M-424 -30L-69 -17Q-42 -50 -24 -17L42 -11Q52 -2 42 5L-8 6Q9 37 -36 36L-63 21L-424 52Z',skin,3)
    p(g,'M-36 1Q-4 -2 -10 18M-40 12Q-19 11 -21 32',null,2)
   })
  }else if(s.mode&&s.mode!=='home')apparition(g,s.timer,s.mode)
  else if(!s.mode){
   const pts=points(),near=nearest(pts)
   for(const v of pts){
    const active=v.id===focus||near===v&&!focus
    if(!v.main&&!active&&abs(v.x-mx)>176&&v.id!=='notice'&&v.id!=='hello')continue
    if(n===1&&!active&&v.id.startsWith('pal')&&abs(v.x-mx)>436)continue
    if(n===5&&v.id==='call'&&!active&&s.step===1)continue
    const label=n===4&&s.step<2&&(v.id==='fork'||v.id==='other')?'看樹樁':v.label
    api.marker(g,v.x,v.y-v.h,label,active)
   }
  }
  if(destination){
   e(g,destination.x,destination.y,14+sin(t*6)*2,5,null,2.5,0,white)
  }
  g.restore()
 }
 return {
  get environment(){return s.n===1?'lane':s.n===6?'gate':'park'},get scene(){return s.n},get title(){return titles[s.n-1]},get task(){return task()},
  get action(){return s.lens?sights[s.lens][2]:s.mode?'略過':nearest()?.label||'走近'},
  get cinema(){return !!s.mode},skip(){if(s.mode&&!finished)endShot()},
  get hint(){return hint()},snapshot(){return {...s}},tick,tap,act,draw
 }
}
