// Sitting is optional. Listening to the table, getting caught, and
// leaving are independent actions. A completed gag never locks the exit.
import {drawKidHead} from './shin.js'
import {shinPaint} from './cels.js'
import {info} from './cueC.js'
import {drawBasin} from './basin.js'

const {sin,PI,abs,max,min}=Math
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
function heart(g,x,y,size,a,c){
 g.save();g.translate(x,y);g.rotate(a);g.scale(size/32,size/32)
 const d='M0 -7C-19 -49 -53 -15 -26 10Q-16 19 0 30Q12 22 22 12C57 -18 17 -46 0 -7Z'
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
 const peek=m.rang&&m.mode==='listen'&&m.ring<(him?.56:.78)
 const shut=!alarm&&!peek&&(m.t+(him?.8:0))%3.3<.12
 const k=alarm?1:peek?.74:open?.5:0
 g.save();g.translate(-2,-10*k)
 cel(g,'M-33 3Q-20 -12 -5 1M18 0Q30 -13 38 0',null,2,him?ink:'#99514a')
 g.restore()
 for(const side of [-1,1]){
  const x=side<0?-15:28,y=him?17:19
  if(shut||(!peek&&!alarm&&him)){
   g.save();g.translate(x,y)
   cel(g,'M-11 3Q0 -6 11 0Q0 3 -11 3Z','#2c1d20',1.5)
   g.restore()
  }else{
   const h=alarm?14:peek?10:7.5
   oval(g,x,y,12,h,'#2a1a20',1,-.12)
   oval(g,x+(alarm||peek?5:3),y+(alarm||peek?3:-1),3.1,3,'#fffbe7')
   g.save();g.translate(x,y-(alarm?9:5))
   cel(g,'M-14 -2Q0 -18 12 -2',null,1.35)
   g.restore()
  }
 }
 blush(g,-21,39,alarm?.28:.95)
 if(alarm){
  oval(g,32,84,9,12,lip,1.8,-.22)
  cel(g,'M-44 10Q-58 27 -48 29Q-41 30 -44 10Z','#d7faf4',1.3)
 }else if(talk)oval(g,him?34:37,him?84:82,him?7.3:6.3,3+8*talk,lip,1.8,-.18)
 else cel(g,'M23 79Q32 86 41 80Q40 90 33 91Z','#a34a50',1.7)
}
function person(g,m,him){
 const sign=him?1:-1,active=m.speaker===-sign
 const tissue=him?'#e6b99b':'#f4d8bd',blouse=him?'#9be46a':'#abe863'
 const startled=m.startle(him)
 const jolt=m.shock(him)
 const tilt=(active?.022*sin(m.t*9):.02*sin(m.t*2+sign))-jolt*.115+m.pull*.047
 g.save();g.translate(him?109:851,353);g.scale(sign,1)
 g.save();g.translate(0,87);g.rotate(tilt);g.translate(0,-87)
 cel(g,'M-70 -57Q-21 -103 25 -94L90 -73Q133 -58 145 8L138 28L116 39L148 207L-139 204L-136 -25Z',blouse,2.3)
 cel(g,'M8 -165L61 -159L63 -101L92 -79L73 -32L-1 -84L21 -90Z',tissue)
 cel(g,'M67 -33L30 -9L-7 -74M67 -33L107 -39L93 -74M81 157L89 173',null,1.8)
 heart(g,78,83,46,-.18,'#dc367f')
 g.save()
 g.translate(55+11*m.pull,-170+3*sin(m.t*2.5+sign))
 g.rotate((him?-.11:.06)+jolt*.12)
 g.scale(1.04,1.04)
 face(g,m,him,active,startled,active&&m.mouth)
 g.restore();g.restore()
 if(startled&&jolt>.72){
  cel(g,'M179 -241L203 -268M186 -219L221 -227M172 -253L178 -276',null,7,'#fffbe6')
  cel(g,'M179 -241L203 -268M186 -219L221 -227M172 -253L178 -276',null,3.5,'#9b4739')
 }
 g.restore()
}
// Each arm ends on a fixed registration. His fingertips follow the glass;
// her hand draws back separately, a little after she notices the basin.
function hand(g,m,him){
 const tissue=him?'#e6b99b':'#f4d8bd'
 g.save();g.translate(him?94:866,404);g.scale(him?1:-1,1)
 const x=him?m.cupX-94-21:866-(519+110*m.withdraw)
 const y=him?66-41*m.reach:72-15*m.withdraw
 const ex=him?58-18*m.reach:63+34*m.withdraw
 g.fillStyle=tissue;g.lineWidth=2.3;g.strokeStyle=ink
 g.beginPath()
 g.moveTo(-35,-25);g.lineTo(47,-29);g.lineTo(ex+25,y-19)
 g.lineTo(x+4,y-16);g.lineTo(x+6,y+20);g.lineTo(ex+7,y+36)
 g.quadraticCurveTo(ex-17,y+36,ex-23,y+20);g.closePath()
 g.fill();g.stroke()
 g.save();g.translate(x,y)
 if(him)g.rotate(-.34*m.reach)
 cel(g,'M-9 -16 Q3 -28 15 -20 Q25 -23 30 -11 Q42 -10 38 1 Q48 18 29 20 Q5 29 -9 20',tissue,2.2)
 cel(g,'M-4 -15 Q5 -25 15 -20 L25 -11 M29 20 Q33 7 28 4 M19 22 Q22 13 17 8 M7 22 Q9 14 4 9',null,1.6)
 g.restore()
 cel(g,'M-74 -92Q-48 -129 -17 -125L31 -116Q52 -96 72 -11L-39 19L-68 -34',him?'#9be46a':'#abe863',2.5)
 cel(g,'M-46 6L65 -21M21 -98L28 -81',null,1.6,'#629952')
 g.restore()
}
function cafeTable(g){
 cel(g,'M-31 474C78 355 219 362 509 362Q852 364 984 466L985 566L-25 558Z','#e6f4df',2.35)
 cel(g,'M102 409Q383 329 835 403',null,3.7,'#fffce7')
}
function drink(g,m){
 const x=m.cupX
 oval(g,x,445,57,9,shadow)
 g.save();g.translate(x,438)
 oval(g,0,0,53,9,'#f9f5df',1.8)
 oval(g,0,-2,41,5,'#d9e0d1',1.3)
 // A little ice and a trace of tea remain in the couple's shared glass.
 cel(g,'M-41 -74L41 -74L26 -2Q3 8 -26 -2Z','#dceddf',2.35)
 cel(g,'M-30 -23Q-11 -26 30 -23L26 -5Q-1 4 -26 -4Z','#b88657',0)
 oval(g,0,-23,30,5,'#dda972',1.2)
 oval(g,0,-74,41,9,'#f6ead1',2.3)
 oval(g,0,-74,36,6,'#c5d4cf',1.4)
 g.save();g.rotate(-m.shake*.115)
 for(const s of [1,-1]){
  g.save();g.scale(s,1)
  cel(g,'M2 -14L30 -113L57 -118',null,7.4)
  cel(g,'M2 -14L30 -113L57 -118',null,4.5,s>0?'#df4b5f':'#4597b9')
  g.restore()
 }
 g.restore()
 cel(g,'M-19 -27L-4 -32L2 -22L-8 -15L-18 -16Z M3 -18L8 -29L21 -24L18 -13L9 -12Z','#fff5dd',1.4)
 cel(g,'M-31 -61L-27 -41 M-25 -34L-24 -29M30 -64L29 -56',null,4,'#fffdf6')
 if(m.ring>0){
  g.save();g.globalAlpha*=m.ring
  g.translate(-31,-81);g.rotate(-.26)
  cel(g,'M-9 -3L-25 -15 M-6 -14L-8 -34 M-14 5L-32 5',null,7,'#fff7d5')
  cel(g,'M-9 -3L-25 -15 M-6 -14L-8 -34 M-14 5L-32 5',null,3,'#a34831')
  g.restore()
 }
 g.restore()
}
function wrist(g,s,x,y,w){
 g.save();g.translate(x,y);g.scale(s,1);g.scale(w/172,w/172)
 cel(g,'M-8 -6Q-1 -18 7 -11Q15 -10 16 0Q21 5 15 11Q13 19 5 16Q-12 16 -11 7Q-15 0 -8 -6Z',shinPaint.skin,2,shinPaint.ink)
 cel(g,'M-9 -4 Q-8 -9 1 -5 M-11 2 Q-7 -2 -1 1 M-11 7Q-7 4 -2 7',null,1.35,shinPaint.ink)
 g.restore()
}
function player(g,m){
 const {t,lean,lift,focus,flinch}=m
 const bx=527-20*lean-26*lift, by=370-47*lift+3*flinch+1.55*sin(t*3)
 const w=158+35*lift,tx=527-14*lean
 const hx=tx-31*lean+11*flinch-10*lift
 const hy=265-17*lean-42*lift+2.4*sin(t*3)-12*flinch
 const angle=.02*sin(t*3)+.043*m.shake
 const base=hy-4
 // Chair, sleeves, then bent arms. The two palms are registered to the rim.
 cel(g,'M429 255Q429 234 446 234L609 232Q628 234 628 257L628 377L429 380Z','#b5d6be',2)
 cel(g,'M440 248L616 246',null,4,'#f3f0d6')
 g.save();g.translate(tx,base)
 cel(g,'M-45 -14Q-70 -11 -74 22L-64 164L72 158L69 17Q64 -11 47 -13Z',shinPaint.red,2,shinPaint.ink)
 cel(g,'M-21 72L-28 84 M31 61L46 69',null,2,'#9b2127')
 g.restore()
 for(const s of [-1,1]){
  const sx=tx+57*s,sy=base+19
  const ex=tx+s*(99+6*lift),ey=by-18-5*lift
  const gx=bx+s*.47*w,gy=by-.09*w+s*w*.47*angle
  // Round elbow: painterly outline and skin strip share one stroke path.
  g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.lineTo(gx,gy)
  g.strokeStyle=shinPaint.ink;g.lineWidth=23;g.stroke()
  g.strokeStyle=shinPaint.skin;g.lineWidth=19;g.stroke()
  g.save();g.translate(sx,sy);g.scale(s,1)
  cel(g,'M-20 -25Q10 -31 19 -11L45 39L6 59L-10 29',shinPaint.red,2,shinPaint.ink)
  cel(g,'M9 49L39 35',null,1.5,'#a52127')
  g.restore()
 }
 // Let the eyes lead. Only turn the head cel once the glance has settled.
 const shy=m.mode==='innocent'
 const surprised=m.mode==='serve'&&m.age>1.05&&m.age<1.86
 const mood=surprised?'wow':shy?'sheepish':lift>.36?'smile':lean>.2||m.seen?'impish':'idle'
 const blink=(t+.3)%3.65<.095||abs(focus)<.5&&m.mode==='listen'&&lean>.35
 const sign=focus<-.4?-1:1
 g.save();g.translate(hx,hy)
 g.rotate(-.14*lean+.21*flinch-.06*lift)
 g.scale(sign*(.635+.052*lean),.635+.052*lean)
 g.translate(-171,-222)
 drawKidHead(g,abs(focus)>.48?2:1,mood,blink,m.mode==='serve'&&m.age<.98?.45+.39*sin(t*17):0,focus*sign)
 g.restore()
 cafeTable(g)
 oval(g,bx+2,390,78+10*lift,9-3*lift,shadow)
 g.save();g.translate(bx,by);g.rotate(angle)
 drawBasin(g,0,0,w,{full:true,t,slosh:m.wave,danger:abs(m.wave)})
 for(const s of [-1,1])wrist(g,s,s*w*.47,-.09*w,w)
 g.restore()
}
function street(g){
 // The painted table sign doubles as a large, stationary touch target.
 g.save();g.translate(715,403);g.rotate(.018)
 oval(g,0,23,70,6,shadow)
 cel(g,'M-57 -24L51 -23L67 1L52 23L-57 25Q-66 21 -62 -15Z','#fff4cf',2.6)
 cel(g,'M20 -5L34 -5L34 -13L51 0L34 14L34 5L20 5Z','#c45432',1.6)
 g.fillStyle='#4a332e';g.font='bold 26px "PingFang HK", "Noto Sans CJK HK", sans-serif';g.textAlign='center';g.textBaseline='middle'
 g.fillText('離座',-20,1)
 g.restore()
}
function picture(g,m,r){
 g.save();g.lineCap='round';g.lineJoin='round'
 g.drawImage(r.assets.cafe,480-2.7*185,-151,2592,1458)
 g.fillStyle='#def8f429';g.fillRect(0,0,960,540)
 person(g,m,true);person(g,m,false)
 player(g,m);drink(g,m)
 hand(g,m,true);hand(g,m,false)
 street(g)
 g.restore()
}
// Active time only. A peek can be abandoned right up to the double take.
// Returning to a previously heard table never restarts its dialogue or score.
export function cafe(r,saved){
 saved??=r.flags.cafeMemory
 const valid=saved?.v===15&&saved.sit===true
 const seen=valid?clamp(saved.seen|0,0,2):0
 const prior=valid&&(saved.tried===true||seen>0)
 const m={
  t:0,age:0,mode:r.flags.seat==='pass'?'exit':'rest',seen,tried:prior,
  lean:0,lift:0,focus:0,flinch:0,withdraw:0,reach:0,move:0,
  shake:0,ring:0,wave:0,pressedAt:null,heard:valid&&saved.heard===true,
  start:-100,warningAt:0,rang:false,music:false,
  get cupX(){return 393-109*this.move},
  get target(){return 1}, // street exit, on the right
  get pull(){return .48+.13*sin(this.t*1.85)-.44*this.withdraw},
  get progress(){
   if(this.mode==='exit'||this.seen)return 1
   return this.mode==='listen'?clamp(this.age/(this.warningAt+.68)):0
  },
  get label(){return this.mode==='listen'?'縮返':this.tried?'離座':'偷聽'},
  get task(){
   if(this.mode==='listen'){
    if(this.rang)return '佢哋望過嚟喇！'
    return this.pressedAt!=null?'放手扮冇事，按住繼續聽':'再點一下扮冇事'
   }
   if(this.mode==='serve')return '推桿或點「離座」離開'
   if(this.tried)return '點客人再試，推桿離座'
   return '點客人或按住偷聽，推桿離座'
  },
  get duet(){return info('couple',r.audio?.language)},
  get elapsed(){return this.t-this.start},
  get speaker(){
   const q=this.elapsed/this.duet.duration
   return q<0||q>.94?0:q<.438?1:-1
  },
  get mouth(){
   return r.audio?.speaker==='couple'?r.audio.mouth:(.48+.4*sin(this.t*18))
  },
  get sub(){
   if(this.elapsed<this.duet.duration){
    const words=this.duet.text.split('　')
    return words[this.elapsed/this.duet.duration<.46?0:1]||''
   }
   if(this.mode==='serve'&&this.age>.18&&this.age<1.51)return this.seen>1?'又係我呀。':'兩位，邊個叫咗豆腐？'
   return ''
  },
  startle(him){
   const wait=him?.09:0
   return this.mode==='serve'&&this.age>wait&&this.age<2.07||
    this.mode==='innocent'&&this.rang&&this.age>wait&&this.age<.83
  },
  shock(him){
   if(!this.startle(him))return 0
   const q=this.age-(him?.09:0)
   return smooth(q/.115)*(1-smooth((q-.23)/.34))
  },
  save(){
   return {v:15,sit:true,heard:this.heard,tried:this.tried,seen:this.seen}
  },
  transition(mode){
   this.mode=mode;this.age=0;this.pressedAt=null
  },
  listen(){
   if(this.mode==='exit'||this.mode==='serve')return
   if(this.mode==='listen'){
    this.transition('innocent');this.tried=true
    return
   }
   this.transition('listen');this.rang=false
   if(!this.heard){
    this.heard=true;this.start=this.t
    r.cue?.('couple')
   }
   this.warningAt=max(this.seen?.74:1.28,this.duet.duration-this.elapsed)
  },
  tap(x,y){
   if(x>=635&&x<=797&&y>=353&&y<=452)this.transition('exit')
   else this.listen()
  },
  answer(){
   if(this.tried&&this.mode!=='listen'){this.transition('exit');return}
   this.listen()
   if(this.mode==='listen')this.pressedAt=this.t
  },
  release(cancelled=false){
   if(this.mode!=='listen')return
   if(cancelled){this.rang=false;this.transition('rest');return}
   if(this.pressedAt==null)return
   const duration=this.t-this.pressedAt
   this.pressedAt=null
   if(duration>=.24)this.listen()
  },
  tick(dt,x=0,y=0){
   if(Math.hypot(x,y)>.32)this.transition('exit')
   if(this.mode==='exit'){
    // The street can lead back to this same table. Save the settled
    // state, never the pressed finger or a half-completed arm movement.
    if(r.flags.seat!=='pass')r.flags.cafeMemory=this.save()
    return true
   }
   if(!(dt>0))return false
   this.t+=dt;this.age+=dt
   const listen=this.mode==='listen'
   if(listen&&!this.rang&&this.age>=this.warningAt){
    this.rang=true;r.sound?.('tea')
   }
   if(listen&&this.age>=this.warningAt+.68){
    this.cupStart=this.move;this.transition('serve')
    this.tried=true;this.seen=min(2,this.seen+1)
    if(this.seen===1)r.cue?.('croak')
   }
   const giving=this.mode==='serve',shy=this.mode==='innocent'
   const t=this.age,wait=this.seen>1?.18:.65
   const slide=giving?smooth((t-wait)/.4):0
   const give=giving?smooth((t-.09)/.37)*(1-smooth((t-1.53)/.33)):0
   if(giving&&slide>0&&this.seen===1)this.music=true
   const ease=(k,v,speed=13)=>{this[k]+=(v-this[k])*(1-Math.exp(-dt*speed))}
   ease('lean',this.mode==='listen'?1:0,shy?21:8)
   ease('flinch',shy&&t<.74?1:0,18)
   ease('lift',give,24)
   ease('focus',shy?-1:giving?t<1.23?1:-1:this.speaker||(!this.tried&&this.t%5<2.5?1:-1),13)
   ease('withdraw',giving&&t>.22?1:0,12)
   ease('reach',giving&&t>wait-.18&&t<wait+.75?1:0,23)
   // A second offer makes him snatch the glass a little farther,
   // rather than resetting it under the same elbow.
   const resting=this.seen>1?1.46:this.seen?1:0
   ease('move',giving?this.cupStart+(resting-this.cupStart)*slide:resting,20)
   this.ring=this.rang&&this.mode==='listen'?clamp(1-(t-this.warningAt)/.68):0
   this.shake=this.ring*sin(35*t)-sin(PI*slide)
   this.wave=.1*sin(this.t*4)-this.shake*.24-.31*sin(PI*give)
   if(shy&&t>=1.18||giving&&t>=2.42)this.transition('rest')
   return false
  },
  render(g){picture(g,this,r)}
 }
 if(seen)m.move=seen>1?1.46:1
 return m
}
