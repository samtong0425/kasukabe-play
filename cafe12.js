// 246-C, café table. Four directions stand for four different bits of
// acting. The travelling heart crosses the table only while Shin listens.
import {drawKid,Acting} from './shin.js'
import {drawBasin} from './basin.js'

const {sin,cos,PI,abs,max,min}=Math
const clamp=(n,l=0,h=1)=>max(l,min(h,n))
const smooth=n=>clamp(n)**2*(3-2*clamp(n))
const ink='#402827',shadow='#76453239',lip='#9a3642'
const paths=new Map()
function cel(g,s,c,w=2,pen=ink){
 let path=paths.get(s)
 if(!path){path=new Path2D(s);paths.set(s,path)}
 if(c){g.fillStyle=c;g.fill(path)}
 if(w){g.lineWidth=w;g.strokeStyle=pen;g.stroke(path)}
}
function oval(g,x,y,w,h,c,edge=0,angle=0,pen=ink){
 g.beginPath();g.ellipse(x,y,w,h,angle,0,2*PI)
 if(c){g.fillStyle=c;g.fill()}
 if(edge){g.lineWidth=edge;g.strokeStyle=pen;g.stroke()}
}
function heart(g,x,y,size,a=0,c='#ee5880',outlined=false){
 g.save();g.translate(x,y);g.rotate(a);g.scale(size/32,size/32)
 const d='M0 -7C-19 -49 -53 -15 -26 10Q-16 19 0 30Q12 22 22 12C57 -18 17 -46 0 -7Z'
 if(outlined)cel(g,d,'#fff9dd',11,'#fffee7')
 cel(g,d,c,2.3,'#782d3e')
 cel(g,'M-22 -9Q-22 -18 -14 -17',null,4,'#ffd8d7')
 g.restore()
}
function blush(g,x,y,opacity){
 g.save();g.translate(x,y);g.globalAlpha*=opacity
 oval(g,0,0,31,10,'#de6a6f32',0,-.01)
 oval(g,0,-1,23,7,'#e6728738')
 cel(g,'M-14 -4L-20 4M-5 -4L-12 5M2 -4L-5 5M10 -4L4 4M19 -4L12 4',null,1.4,'#c56763')
 g.restore()
}
// Two separate drawings of the café couple, including the distinctive
// pointed chin, bobbed hair, blushing cheek and the small surprised mouth.
function face(g,m,him,open,alarm,talk){
 const flesh=him?'#e6b99b':'#f4d8bd'
 const hair=him?'#41272b':'#841f2d'
 if(him){
  cel(g,'M-37 69L-92 8Q-85 -21 -53 -52L-38 -80L8 -108L54 -80L83 1L58 -9L45 30L11 33Z',hair)
  cel(g,'M-54 13Q-84 0 -75 41Q-70 67 -66 64L-45 51L-40 82L48 121L35 52L46 46L35 -13L19 -54L-4 -28L-15 -39L-33 -15L-33 -26L-49 -4Z',flesh)
  cel(g,'M-63 26Q-72 19 -66 38L-62 43 M-10 12L6 11L11 19 M14 21L31 53L25 58',null,1.8)
  cel(g,'M-47 -5L-24 -66L-19 -42L6 -78L16 -52L46 -74L51 -46L30 -62L18 -20L13 -42L-8 -19L-13 -37L-35 -10L-30 -32Z',hair,1.6,hair)
 }else{
  cel(g,'M-78 67L-91 -19Q-39 -99 11 -106Q51 -103 77 -68L81 28Q45 55 18 67Q-8 36 -35 57Z',hair)
  cel(g,'M-49 18Q-61 -6 -72 16Q-79 37 -55 49L-41 42L-6 67L51 112L41 58L54 40L49 -45L36 -74Q21 -44 -33 -18L-35 -31Z',flesh)
  cel(g,'M-64 19Q-60 28 -62 33M20 33L36 47L28 52',null,1.6)
  cel(g,'M-40 -39L-34 -5Q-11 -37 27 -61L30 -90Z',hair,1.4,hair)
 }
 const shut=(m.t+(him?.8:0))%3.3<.12
 const k=alarm?1:open?.5:0
 g.save();g.translate(-2,-10*k)
 cel(g,'M-33 3Q-20 -12 -5 1M18 0Q30 -13 38 0',null,2,him?ink:'#99514a')
 g.restore()
 for(const side of [-1,1]){
  const x=side<0?-15:28,y=him?17:19
  if(shut||(!alarm&&him)){
   g.save();g.translate(x,y)
   cel(g,'M-11 3Q0 -6 11 0Q0 3 -11 3Z','#2c1d20',1.5)
   g.restore()
  }else{
   const h=alarm?14:7.5
   oval(g,x,y,12,h,'#2a1a20',1,-.12)
   oval(g,x+(alarm?-1:3),y-1,3.1,3,'#fffbe7')
   g.save();g.translate(x,y-(alarm?9:5))
   cel(g,'M-14 -2Q0 -18 12 -2',null,1.35)
   g.restore()
  }
 }
 blush(g,-21,39,alarm?.28:.95)
 if(alarm){
  oval(g,32,84,9,12,lip,1.8,-.22)
  cel(g,'M-44 10Q-58 27 -48 29Q-41 30 -44 10Z','#d7faf4',1.3)
 }else if(talk)oval(g,him?34:37,him?84:82,him?7.3:6.3,6+3.1*sin(m.t*18),lip,1.8,-.18)
 else cel(g,'M23 79Q32 86 41 80Q40 90 33 91Z','#a34a50',1.7)
}
function person(g,m,him){
 const sign=him?1:-1,active=m.target===-sign
 const tissue=him?'#e6b99b':'#f4d8bd',blouse=him?'#9be46a':'#abe863'
 const startled=m.target===-2&&m.part<.74
 const tilt=(active?.022*sin(m.t*9):.02*sin(m.t*2+sign))+(startled?-.15:0)+m.pull*.08
 g.save();g.translate(him?109:851,353);g.scale(sign,1)
 g.save();g.translate(0,87);g.rotate(tilt);g.translate(0,-87)
 cel(g,'M-70 -57Q-21 -103 25 -94L90 -73Q133 -58 145 8L138 28L116 39L148 207L-139 204L-136 -25Z',blouse,2.3)
 cel(g,'M8 -165L61 -159L63 -101L92 -79L73 -32L-1 -84L21 -90Z',tissue)
 cel(g,'M67 -33L30 -9L-7 -74M67 -33L107 -39L93 -74M81 157L89 173',null,1.8)
 heart(g,78,83,46,-.18,'#dc367f')
 g.save()
 g.translate(55+11*m.pull,-170+3*sin(m.t*2.5+sign))
 g.rotate(him?-.11:.06)
 g.scale(1.04,1.04)
 face(g,m,him,active,startled,active&&m.facing===m.target)
 g.restore();g.restore()
 if(startled){
  cel(g,'M179 -241L203 -268M186 -219L221 -227M172 -253L178 -276',null,7,'#fffbe6')
  cel(g,'M179 -241L203 -268M186 -219L221 -227M172 -253L178 -276',null,3.5,'#9b4739')
 }
 g.restore()
}
function hand(g,m,him){
 const tissue=him?'#e6b99b':'#f4d8bd'
 g.save();g.translate(him?94:866,404);g.scale(him?1:-1,1)
 const extension=.82+.175*m.pull
 g.save();g.scale(extension,1)
 cel(g,'M-35 -25L47 -29L95 54L336 57Q352 48 364 54Q372 50 379 62Q387 64 384 74Q392 95 375 96Q354 102 333 95L64 108Q42 107 38 89Z',tissue,2.35)
 cel(g,'M345 57Q355 48 364 54L376 68M377 95Q381 83 376 79M365 97Q370 86 365 80M352 98Q358 84 352 79',null,1.8)
 g.restore()
 cel(g,'M-74 -92Q-48 -129 -17 -125L31 -116Q52 -96 72 -11L-39 19L-68 -34',him?'#9be46a':'#abe863',2.5)
 cel(g,'M-46 6L65 -21M21 -98L28 -81',null,1.6,'#629952')
 g.restore()
}
function cafeTable(g){
 cel(g,'M-31 474C78 355 219 362 509 362Q852 364 984 466L985 566L-25 558Z','#e6f4df',2.35)
 cel(g,'M102 409Q383 329 835 403',null,3.7,'#fffce7')
 oval(g,478,451,58,9,shadow)
 g.save();g.translate(480,439)
 for(const s of [1,-1]){
  g.save();g.scale(s,1)
  cel(g,'M8 -53L60 -125L96 -128',null,9)
  cel(g,'M8 -53L60 -125L96 -128',null,5.5,s>0?'#df4b5f':'#4597b9')
  g.restore()
 }
 cel(g,'M-42 -79L42 -79L26 0Q3 11 -26 -1Z','#8b4935',2.45)
 cel(g,'M-34 -55Q-11 -61 36 -55L27 -7Q-1 1 -26 -6Z','#5d372e',0)
 oval(g,0,-79,42,10,'#f6ead1',2.3)
 oval(g,0,-80,36,7,'#9a5142',1.35)
 for(const i of [-1,0,1]){
  oval(g,i*19,-83,9,4.8,'#fff5dd',1.3,i*.28)
 }
 cel(g,'M-33 -63L-28 -36M-26 -29L-24 -18M31 -68L30 -58',null,4,'#fff6d3')
 g.restore()
}
function player(g,m){
 const {t,sit,duck,focus,sway}=m
 const h=sit?199:220,foot=sit?412:402
 const x=480+focus*(sit?35:60)
 g.save()
 const pose=m.actor
 pose.shown=abs(focus)<.4?0:Math.sign(focus)
 const caught=m.target===-2
 const hold=m.target===2&&m.facing===2
 const speaking=m.sub?0.3+sin(t*14)*.28:0
 if(sit){
  cel(g,'M407 268L417 251L544 256L557 268L557 401L400 394Z','#b5d6be')
  cel(g,'M412 271L546 277',null,4,'#f3f0d6')
 }
 drawKid(g,{x,y:foot+duck*95+sin(t*4)*1.8},pose,h,t,{
  look:Math.sign(focus),shoes:true,tilt:.12*focus,gesture:sit?(caught?'shy':hold?'point':'thinking'):'',reach:.66+.02*sin(t*4),
  carry:sit?null:'full',slosh:sway,danger:abs(sway),speaking,
  mood:caught?'wow':hold?'smile':m.part>.63?'impish':'idle'
 })
 g.restore()
}
// +/-1 are the two speakers. -2 = duck below the tabletop. +2 = stop
// the basin from tipping. A passer-by carries the basin throughout and
// consequently needs both hands more often than a seated listener.
const sitOrder=[-1,1,-1,-2,1,-1,2,1,-2,-1,1,-1,-2,2,1,-1,1,-2,-1,1,2]
const passOrder=[1,-1,2,1,-1,-2,1,2,-1,1,-2,2,-1,1,2,-1,1,-2,1,-1,2]
const beats=[19,21,18,12,18,22,17,18,12,20,21,19,14,18,18,20,21,13,19,19,17]
const total=beats.reduce((a,b)=>a+b,0)
const words=['吓？雞肉撈蛋黃醬？','','','乜都聽唔到！','','','爭啲又漏低個盆！','','','','兩位，介唔介意搭枱呀？','','','我都想食一啖……','','','咦？拖埋手喎！','','','','係喎，仲要趕返屋企！']
const passWords=['行慢少少先……','','小心個盆！','','','路過咋嘛。','','','','咁豆腐撈蛋黃醬呢？','','','','','豆腐呀，企穩呀！','','','我咩都冇睇過！','','','係喎，仲要趕返屋企！']
function point(target,sit){
 if(target===-2)return [480,403]
 if(target===2)return sit?[631,292]:[566,336]
 return target===1?[677,177]:target===-1?[283,177]:[480,333]
}
function decorate(g,m){
 const {target,t,part,q,sit}=m
 const [x,y]=point(target,sit)
 const [prevX,prevY]=point(m.order[q-1],sit)
 const active=m.facing===target
 const special=abs(target)===2
 const k=smooth(part)
 const a=x+(prevX-x)*(1-k),b=y+(prevY-y)*(1-k)-(prevY===y?79:44)*sin(k*PI)
 // A moving paper heart follows the gaze. It leaves a trail only over
 // the distance travelled. On a wrong turn it stops where it was.
 if(!special){
  for(let j=1;j<6;j++){
   const v=max(0,k-j*.035)
   const xx=x+(prevX-x)*(1-v),yy=y+(prevY-y)*(1-v)-(prevY===y?79:44)*sin(v*PI)
   oval(g,xx,yy,5.5-j*.72,5.5-j*.72,'#ffefc7',1.6,0,'#b53d59')
  }
  heart(g,a,b,16+2*sin(t*11),.16*sin(t*7),'#eb4f81',true)
 }
 const radius=30+3*sin(t*6)
 oval(g,x,y,radius,radius,'#fff7c8ac',2.4,0,'#503630')
 g.beginPath();g.arc(x,y,radius-4,-PI*.5,part*2*PI-PI*.5)
 g.strokeStyle='#e75361';g.lineWidth=6;g.stroke()
 g.save();g.translate(x,y)
 if(special){
  g.scale(.85,target===2?-.85:.85)
  cel(g,'M-9 -19L9 -19L9 -3L20 -3L0 20L-20 -3L-9 -3Z','#49c5be',2.3)
 }else{
  g.scale(target,1)
  cel(g,'M-15 -9L0 -9L0 -18L20 0L0 18L0 9L-15 9Z','#ed784b',2.2)
 }
 g.restore()
 if(!active&&m.error>.24){
  g.save();g.translate(x,y);g.rotate(.075*sin(t*30))
  cel(g,'M-32 -17L-48 -27M20 -30L24 -47M31 -13L46 -19',null,4,'#fffde3')
  g.restore()
 }
 if(m.spark>.01){
  const f=1-m.spark/.64
  for(let j=0;j<3;j++){
   g.save();g.globalAlpha=1-f
   heart(g,prevX+(j-1)*(19+40*f),prevY-40*f-sin(PI*f)*(26+j*9),8-j,.25*(j-1))
   g.restore()
  }
 }
}
function picture(g,m,r){
 const {t,sit,sway}=m
 const zoom=2.7
 const img=r.assets.cafe
 const x=480-zoom*(sit?185:548)-m.focus*9
 g.lineCap='round';g.lineJoin='round'
 g.drawImage(img,x,-151,960*zoom,540*zoom)
 // A soft reflection behind the window separates the three silhouettes.
 g.fillStyle='#def8f429';g.fillRect(0,0,960,540)
 if(m.q>=15&&m.q<20){
  for(let i=0;i<8;i++){
   const k=(m.t*.4+i*.173)%1
   const x=472+sin(i*6.98+1)*222+29*sin(k*4+i)
   g.save();g.globalAlpha=.64*sin(k*PI)
   heart(g,x,390-k*313,10+(i%3)*4,sin(i+k)*.36,'#f88595')
   g.restore()
  }
 }

 player(g,m)
 person(g,m,true);person(g,m,false)
 cafeTable(g)
 if(sit){
  oval(g,618,398,60,9,shadow)
  g.save();g.translate(618,373);g.rotate(.14*sway)
  drawBasin(g,0,0,112,{full:true,t,slosh:sway,danger:abs(sway)})
  g.restore()
 }
 hand(g,m,true);hand(g,m,false)
 decorate(g,m)
}
export function cafe(r,saved){
 const sit=r.flags.seat==='sit'
 const order=sit?sitOrder:passOrder
 const valid=saved?.sit===sit&&Number.isInteger(saved.q)&&saved.q>=0&&saved.q<order.length
 const q=valid?saved.q:0
 const part=valid&&Number.isFinite(saved.part)?clamp(saved.part):0
 return {
  t:0,q,part,order,sit,duck:0,sway:0,focus:0,pull:0,error:0,spark:0,actor:new Acting(1),
  facing:0,locked:0,speech:0,
  get target(){return this.order[this.q]||0},
  get progress(){
   if(!this.target)return 1
   let d=this.part*beats[this.q]
   for(let i=0;i<this.q;i++)d+=beats[i]
   return d/total
  },
  get task(){
   if(this.target===-2)return '畀人發現喇，快按「匿埋」'
   if(this.target===2)return this.sit?'水盆就跌，按「扶穩」':'向上推，托穩豆腐盆'
   if(this.error>.5)return this.target<0?'點左邊男仔，聽清楚':'點右邊女仔，聽清楚'
   if(this.q<2)return this.target<0?'向左推或點一下男仔':'向右推或點一下女仔'
   return this.target<0?'轉向左邊，聽男仔講嘢':'望向右邊，聽女仔講嘢'
  },
  get label(){return this.target===-2?'匿埋':this.target===2?'扶穩':this.target>0?'望右':'望左'},
  get sub(){return this.speech>=1.72?'':(this.sit?words:passWords)[this.q]||''},
  save(){return {sit:this.sit,q:this.q,part:this.part}},
  tap(x,y){
   if(this.target===-2&&y>245)this.locked=-2
   else if(this.target===2&&(y>228||abs(x-480)<130))this.locked=2
   else this.locked=x<480?-1:1
  },
  drag(x,y){this.tap(x,y)},
  answer(){this.locked=this.target},
  tick(dt,x=0,y=0){
   if(!this.target)return true
   if(!(dt>0))return false
   this.t+=dt;this.speech+=dt
   const axial=abs(y)>.31&&abs(y)>abs(x)*.8
   const request=axial?-2*Math.sign(y):abs(x)>.17?Math.sign(x):0
   if(request===this.target&&this.locked!==this.target)this.locked=0
   this.facing=this.locked||request
   const correct=this.facing===this.target
   const rate=correct?1:0
   const drift=abs(this.facing)===1?this.facing:this.facing===2&&this.sit?.99:0
   this.focus+=(drift-this.focus)*(1-Math.exp(-dt*9))
   this.duck+=((this.facing===-2?.88:0)-this.duck)*(1-Math.exp(-dt*13))
   this.pull+=((this.target===-2?.08:.58+.4*sin(PI*this.part))-this.pull)*(1-Math.exp(-dt*6))
   this.spark=max(0,this.spark-dt)
   const balance=this.target===2?(correct?.74*(1-this.part):1):.17
   this.sway+=(balance*sin(this.t*7)-this.sway)*(1-Math.exp(-dt*17))
   if(this.facing&&!correct){
    this.error+=dt
    if(this.error>.27&&this.error-dt<=.27)r.sound('bop')
   }else this.error=0
   // Matched input moves the gaze and the heart together. Lost focus
   // freezes that crossing, but the actors continue to move naturally.
   this.part+=rate*dt*10/beats[this.q]
   if(this.part>=1-1e-8){
    // Only the very first double take gets the comic pause and croak.
    const noticed=this.q+1===this.order.indexOf(-2)
    if(this.target===2)r.sound('tea')
    else if(this.target===-2)r.sound('cloth')
    else if(this.q===16)r.sound('chuckle')
    else if(!noticed)r.sound(this.q%3===2?'bubbles':'pop')
    this.q++;this.part=0;this.speech=0;this.locked=0;this.error=0;this.spark=.64
    if(noticed)r.cue?.('croak')
   }
   return !this.target
  },
  render(g){picture(g,this,r)}
 }
}
