// 246-C. The gate table gives physical locations, not a cue clock.
// Each obstacle has at least one line that can be taken without stopping.
// x is measured along the street, y at the soles of the shoes.
import {drawKid,Acting} from './shin.js'
import {dash} from './dash12.js'
import {Water} from './water.js'
import {neighbour} from './neighbours.js'
import {prop} from './propsC.js'

const {min,max,abs,hypot,sin,cos,PI}=Math
const clamp=(v,lo=0,hi=1)=>max(lo,min(v,hi))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const up=354,down=470,mid=411
const planks=[
 // Lug the basin over the first loose joints. The intact side alternates.
 ['cone',down],['joint',up],['joint',down],['full',mid],
 // Tyres shake the loose end and the same board bends with each load.
 ['wheel',up],['cone',up],['wheel',down],['joint',up],
 // The excavator strikes in pairs. Its position tells you which end lifts.
 ['bucket',down],['bucket',up],['full',mid],['bucket',down],
 // Final stretch. Step around the braces and hold through the last jolt.
 ['cone',up],['wheel',down],['bucket',up],['full',mid]
]
const pavement=[
 ['pot',up],['crate',down],['lady',up],['pot',down],
 ['talk',down],['dog',up],['talk',up],['aunt',down],
 ['runner',up],['crate',down],['runner',down],['talk',up],
 ['dog',down],['pot',up],['runner',down],['talk',up]
]
const shaken=k=>['wheel','bucket','joint','full'].includes(k)
const persons=k=>['lady','aunt','talk'].includes(k)
const safeWidth=(gate,help)=>gate.kind==='full'?100:(help?62:42)
const bonus=['慢慢嚟……我得嘅。','架車一郁，連豆腐都震埋。','哎吔！仲有一段。','豆腐呀，你要頂住呀！']
const chatter=['借借，我趕住送豆腐！','唔該，畀我過一過吖。','點解個個都跑咁快㗎？','我見到公園喇！']

export function bridgeRun(r,saved={}){
 const timber=r.flags.roadwork==='plank'
 const pitch=timber?1000:1200
 const length=16*pitch
 const topSpeed=timber?261:310
 const stages=(timber?planks:pavement).map(([kind,y],i)=>{
  const x=(i+[.57,.39,.52,.45][i%4])*pitch
  const w=kind==='full'?213:shaken(kind)?158:kind==='talk'?149:kind==='runner'||kind==='dog'?114:79
  return {kind,x,y,w,entry:x-w,end:x+w,idx:i,clear:false,alert:false}
 })
 const resume=saved?.plank===timber&&Number.isInteger(saved?.index)?clamp(saved.index,0,16):0
 const water=new Water()
 const m={
  timber,length,t:0,water,index:resume,done:false,tip:'',tipEnd:0,grip:-1,goal:null,
  blocked:false,foot:-4,noisy:-4,drip:-4,spilled:-1,
  get progress(){return clamp(this.p.x/length)},
  get current(){return stages[this.index]},
  get help(){return r.flags.support&&(r.flags.spills||0)>=2},
  get cam(){return this.p.x-267},
  get held(){return this.grip===this.index},
  get near(){return this.current&&this.current.entry-this.p.x<535},
  get sub(){return this.t<this.tipEnd?this.tip:''},
  get label(){
   const c=this.current
   if(!c||!this.near)return '向前'
   if(persons(c.kind))return c.clear?'行過':'借過'
   if(shaken(c.kind))return this.held?'踏穩':'穩住'
   return c.kind==='dog'?'讓路':'繞過'
  },
  get task(){
   const c=this.current
   if(this.t<this.spilled)return '豆腐還在，重新踏穩再行'
   if(!c)return '向右走，前面就是出口'
   if(!this.near)return timber?'沿木板向右走，留意震動':'向右走，穿過街坊之間的空位'
   if(persons(c.kind)&&!c.clear&&!this.help)return '按「借過」，請街坊讓開'
   if(c.kind==='full'&&!this.held)return '整塊板在震，按「穩住」通過'
   if(this.held)return '雙手托穩了，繼續向右走'
   const side=c.y===up?'上':'下'
   if(c.kind==='runner')return '跑步隊來了，靠'+side+'方走'
   if(c.kind==='dog')return '小狗在追波，從'+side+'方繞過'
   if(shaken(c.kind))return '走'+side+'方的穩板，或按「穩住」'
   return '跟着腳印，從'+side+'方繞過'
  },
  save(){return {index:this.index,plank:timber}},
  say(line,d=1.65){this.tip=line;this.tipEnd=this.t+d},
  relocate(){
   const last=stages[this.index-1]
   this.p={x:last?last.end+33:0,y:last?last.y:mid,vx:0,vy:0,speed:0,drive:0}
   this.act=new Acting(1)
   this.water.reset();this.water.grace=.4
   this.blocked=false;this.goal=null;this.grip=-1
  },
  tap(x,y){
   if(!Number.isFinite(x+y))return
   const c=this.current
   const to=clamp(this.cam+x,0,length)
   if(c&&this.near&&abs(c.x-to)<c.w+61&&(persons(c.kind)&&!c.clear||shaken(c.kind)&&y<308)){
    this.answer();return
   }
   this.goal={x:to,y:clamp(y,331,491)}
  },
  answer(){
   const c=this.current
   if(!c||!this.near){
    this.goal={x:min(c?c.entry-115:length,this.p.x+619),y:c?.y??mid}
    return
   }
   if(persons(c.kind)&&!c.clear){
    c.clear=true;c.called=this.t
    this.say(this.index===10?'借過呀！':'唔該，借借！',1.33)
    r.sound('cloth')
   }else if(shaken(c.kind)&&!this.held){
    this.grip=this.index
    // Take the slack out of the handles once, never add a speed boost.
    water.u*=.32;water.v*=.32;water.risk*=.5
    r.sound('wooden')
   }
   // Tap assistance only covers the current obstacle. A new stick input
   // retakes steering immediately while retaining the two-handed brace.
   const y=this.held?this.p.y:c.y
   this.goal={x:c.end+52,y,align:!this.held}
  },
  tick(dt,x=0,y=0){
   if(this.done)return true
   if(!(dt>0)||!Number.isFinite(dt))return false
   if(dt>1/60+.000001){
    const n=Math.ceil(60*dt)
    for(let i=0;i<n;i++)if(this.tick(dt/n,x,y))return true
    return false
   }
   this.t+=dt
   const p=this.p,c=this.current
   if(c&&!c.alert&&this.near){
    c.alert=true
    if((c.kind==='wheel'||c.kind==='bucket'||c.kind==='full')&&this.t-this.noisy>4.2){
     this.noisy=this.t;r.cue('truck')
    }
    if(c.idx%4===0)this.say((timber?bonus:chatter)[c.idx>>2])
   }
   const held=hypot(x,y)>.12
   x=clamp(x,-1,1);y=clamp(y,-1,1)
   if(held)this.goal=null
   if(!held){
    x=y=0
    const g=this.goal
    if(g){
     const dx=g.x-p.x,dy=g.y-p.y
     if(abs(dx)<2.6&&abs(dy)<2.6)this.goal=null
     else{
      x=clamp(dx/20,-1,1);y=clamp(dy/16,-1,1)
      if(g.align&&abs(dy)>32&&c&&p.x>c.entry-150)x=0
     }
    }
   }
   const grip=this.held&&c&&p.x>c.entry-30
   const cap=grip?204:topSpeed
   const damp=1-Math.exp(-dt*36)
   const vx=p.vx+(x*cap-p.vx)*damp,vy=p.vy+(y*171-p.vy)*damp
   const last=stages[this.index-1]
   const minX=last?last.end+15:0
   let nx=clamp(p.x+vx*dt,minX,length)
   let ny=clamp(p.y+vy*dt,331,491)
   this.blocked=false
   let shake=0
   if(c&&nx>=c.entry&&nx<=c.end+15){
    const width=safeWidth(c,this.help)
    const outside=abs(ny-c.y)>width
    if(shaken(c.kind)){
     // A player may keep moving through rough boards at walking pace.
     // A burst only imparts momentum during the downstroke of the machine.
     if((outside||c.kind==='full')&&!this.held){
      const kick=sin(this.t*12)
      shake=(c.kind==='joint'?175:219)*kick
      if(!this.help&&abs(vx)>184&&abs(kick)>.66)water.risk+=dt*.85
     }
    }else{
     const wait=persons(c.kind)&&!c.clear&&!this.help
     if(wait||(outside&&p.x<=c.entry)){
      nx=c.entry;this.blocked=true
      if(this.goal&&(!this.goal.align||wait))this.goal=null
     }else ny=clamp(ny,max(331,c.y-width),min(491,c.y+width))
    }
   }
   const dx=nx-p.x,dy=ny-p.y
   p.vx=dx/dt;p.vy=dy/dt;p.x=nx;p.y=ny
   const travel=hypot(dx,dy/.55)
   p.drive=p.speed=travel/dt
   if(this.act.update(dt,p,travel,139+(ny-331)*.25,1)&&this.t-this.foot>.125){
    this.foot=this.t;r.sound(timber?'wooden':'step')
   }
   const result=water.tick(dt,p,this.help,shake)
   if(result==='spill'){
    r.flags.spills=(r.flags.spills||0)+1
    r.cue('spill')
    this.relocate();this.spilled=this.t+1.1
    this.say('爭啲就……好彩冇爛！')
    return false
   }
   if(result==='drip'&&this.t-this.drip>.8){
    this.drip=this.t;r.cue('drip')
   }
   if(c&&nx>c.end+15){
    this.index++
    if(this.goal)this.goal.align=false
    if(this.index===16){this.say('就到喇！');r.cue('bird')}
   }
   if(nx>=length-2.6)p.x=length
   return (this.done=p.x>=length)
  },
  render(g){paint(g,r,this,stages)}
 }
 m.relocate()
 return m
}

// The camera stays level with the player. Scenery repeats in depth only,
// while the tools, join lines and other people use the same x as the feet.
const outlines=new Map()
function shape(g,d,c=null,w=1.8,stroke='#352624'){
 let p=outlines.get(d)
 if(!p){p=new Path2D(d);if(outlines.size<144)outlines.set(d,p)}
 if(c){g.fillStyle=c;g.fill(p)}
 if(w){g.lineWidth=w;g.strokeStyle=stroke;g.stroke(p)}
}
function oval(g,x,y,rx,ry,c,w=0,stroke='#352624'){
 g.beginPath();g.ellipse(x,y,rx,ry,0,0,2*PI)
 g.fillStyle=c;g.fill()
 if(w){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
}
function lines(g,path,ink='#523729',w=1.6){shape(g,path,null,w,ink)}
function shadow(g,x,y,w){oval(g,x,y,w,.19*w,'#31274733')}
function blips(g,x,y){
 g.save();g.translate(x,y)
 const d='M-3 -8L-12 -27 M4 -10L10 -29 M11 -4L25 -13'
 lines(g,d,'#fffbe4',6.5);lines(g,d,'#91411e',3);g.restore()
}
function lorry(g,t){
 g.save()
 g.translate(0,1.1*sin(24*t))
 shape(g,'M-230 -130H204V-21H-229Z','#344046')
 shape(g,'M-239 -212L84 -214L84 -73L-235 -73Z','#339685')
 shape(g,'M-228 -209L-214 -213L-214 -85L-228 -85Z M-134 -210L-122 -210L-122 -85L-134 -85Z M-44 -210H-30V-85H-44Z M52 -210H66V-85H52Z','#2b8073',1.2)
 shape(g,'M-241 -220L86 -221L88 -208L-242 -207Z','#5aaf96')
 shape(g,'M95 -224Q95 -233 104 -233L175 -233Q188 -234 192 -220L231 -129L233 -47H206C196 -113 106 -107 111 -43L96 -43Z','#2b9884')
 shape(g,'M110 -218H175Q179 -219 182 -210L211 -134L111 -133Z','#535c75')
 shape(g,'M116 -201L139 -215H164L118 -168Z M147 -136L187 -189L192 -176L166 -136Z','#b4d0dc',0)
 shape(g,'M98 -104L99 -121L233 -120V-103Z','#eedec2')
 shape(g,'M215 -93L236 -93L237 -73L215 -70Z','#ffd86c')
 shape(g,'M-194 -212L-161 -230L-112 -244L-80 -250L-37 -244L-18 -235L12 -229L31 -212Z','#95713d')
 lines(g,'M-173 -218L-157 -223L-140 -224 M-126 -232L-93 -242L-80 -236M-67 -228L-57 -231L-32 -221','#62492f',2.8)
 lines(g,'M213 -128H244V-177','#282234',4)
 shape(g,'M231 -190Q231 -198 240 -200H255V-149H238Q230 -151 231 -160Z','#486170')
 lines(g,'M106 -200L106 -111L107 -65 M103 -96L188 -96','#22665d',1.6)
 shape(g,'M207 -52L241 -52V-32L208 -31ZM-250 -54H-205V-31H-251Z','#93383c')
 lines(g,'M111 -110H133 M-231 -83H81 M-233 -212H82','#1e4541',3)
 for(const x of [-169,-60,158]){
  oval(g,x,-48,46,48,'#283441',2)
  oval(g,x,-48,29,30,'#bc4240',1.8)
  oval(g,x,-48,10,10,'#d15a4c',1.2)
  for(let j=0;j<7;j++)oval(g,x+20*cos(j*.8976),-48+20*sin(j*.8976),3,3,'#9a3734',1)
 }
 g.restore()
}
function digger(g,t){
 g.save()
 shape(g,'M-213 -66Q-246 -33 -215 -6L-178 0H-12Q33 -2 32 -36Q29 -65 -6 -69Z','#384457')
 for(let i=-199;i<7;i+=33)oval(g,i,-32,16,19,'#586075',1.7)
 shape(g,'M-253 -131L-70 -131L-14 -82L-16 -57L-251 -59Z','#eab52e')
 shape(g,'M-187 -131L-189 -213L-121 -214L-98 -130Z','#8eacba')
 shape(g,'M-191 -210L-122 -211L-183 -174Z','#dae9de',0)
 shape(g,'M-209 -223L-108 -223L-86 -129H-99L-121 -211H-196L-194 -130H-211Z','#ffd74d')
 lines(g,'M-242 -113L-186 -113 M-244 -104L-188 -105 M-239 -91L-229 -94 M-98 -91L-68 -104 M-81 -89L-65 -94')
 const lift=clamp(.55+.47*cos(t*3))
 g.translate(-48,-87);g.rotate((lift-.5)*.25)
 shape(g,'M-4 9L-19 -4L27 -153L46 -164L195 -147L189 -125L55 -128Z','#f8d541')
 lines(g,'M-7 -64L39 -146L147 -143','#4f4343',7)
 lines(g,'M-6 -65L38 -146L147 -143','#ada8a1',3)
 oval(g,0,0,8,8,'#b99133',2)
 g.translate(184,-136);g.rotate(.02+lift*.31)
 shape(g,'M-11 -7L20 -11L68 155L41 162Z','#eab82d')
 shape(g,'M38 148L-44 174L-27 194L59 190Q100 163 76 140L58 130Z','#ebbb2c')
 shape(g,'M-47 175L21 178L48 152L29 190L-31 195Z','#fad953')
 oval(g,0,0,8,8,'#b99133',2);oval(g,54,146,10,11,'#edcf64',1.7)
 lines(g,'M23 7L61 113 M15 6L52 118 M62 158L46 180 M49 165L62 176')
 g.restore()
}
function background(g,r,m,stages){
 const {cam,t,timber}=m
 const pano=cam*.42,w=1140
 for(let i=Math.floor(pano/w);i<=Math.floor((pano+960)/w);i++){
  const k=timber?'works':['works','lane','estate','alley','lane','estate','gate','park','works'][Math.max(0,i)]
  g.save()
  g.translate(Math.round(i*w-pano)+(i%2?w+1:0),0);if(i%2)g.scale(-1,1)
  g.drawImage(r.assets[k]||r.assets.works,0,-38,w+2,596)
  g.restore()
 }
 if(!timber){
  // A utility pole hides the join between separate painted backgrounds.
  for(let i=Math.ceil((pano-40)/w);i<=(pano+1000)/w;i++){
   g.save();g.translate(i*w-pano,0)
   shape(g,'M-19 -10L17 -10L20 301Q1 309 -21 300Z','#8aabb2')
   shape(g,'M-14 -6L-8 -6L-9 298H-15Z','#abcace',0)
   shape(g,'M-20 74H20V87H-20Z M-20 106H20V117H-20Z','#506877')
   shape(g,'M-20 208L20 207V271L-20 272Z','#f9ce4f')
   shape(g,'M-20 230L20 208V222L-20 244Z M-20 259L20 236V250L-19 272Z','#383747',0)
   lines(g,'M0 0L-1 53M-12 138L-12 165M10 136L10 196','#546d6c')
   g.restore()
  }
  // Fixed curb and stepping seams lock the scrolling speed to the walk cycle.
  g.fillStyle='#c3cbe6';g.fillRect(0,304,960,236)
  for(let i=Math.floor(cam/342)-1;i<=(cam+960)/342;i++){
   g.save();g.translate(i*342-cam,306)
   g.fillStyle=i%2?'#c9d2eb':'#cbd3ec';g.fillRect(-1,0,344,235)
   lines(g,'M0 2L342 2 M0 5L-3 81L2 89L-4 236 M-10 101L2 85L8 87 M0 12L342 12','#929ebf',1.8)
   lines(g,'M5 5L331 5 M5 98L-1 231','#eaeff8',1.7)
   for(let j=0;j<6;j++){
    const x=36+((i+35)*(65+j*9))%270,y=33+((i+12)*(j*37+52))%177
    oval(g,x,y,2+(j%3)*3,1.5,'#8394be55')
   }
   if(i%5===1){
    g.save();g.translate(168,64)
    oval(g,0,0,47,23,'#7890a6',2,'#546675')
    oval(g,0,0,40,18,'#93a8bb',1.4,'#4e6576')
    lines(g,'M-19 -9L-32 -1M-6 -12L-28 5M11 -12L-16 11M23 -9L3 12M32 -3L19 10','#5d7089',3.4)
    g.restore()
   }
   g.restore()
  }
  return
 }
 // Machinery moves behind the orange work rail, well away from the lane.
 for(const c of stages){
  if(!['wheel','bucket','full'].includes(c.kind))continue
  const x=c.x-cam
  if(x< -347||x>1317)continue
  g.save();g.translate(x,300)
  if(c.kind==='bucket'){g.translate(-63,0);digger(g,t)}
  else lorry(g,t)
  g.restore()
 }
 g.fillStyle='#705444';g.fillRect(0,302,960,238)
 for(let j=Math.floor(cam/240)-1;j<=(cam+960)/240;j++){
  g.save();g.translate(j*240-cam,290)
  shape(g,'M-3 16L42 11L67 20L81 12L172 9L185 15L241 13L241 39L-4 39Z','#987752',1.3)
  lines(g,'M1 18L38 18M88 16L105 13L131 13 M158 26L169 19L193 23', '#72513c')
  lines(g,'M-8 5H250','#422c29',10)
  lines(g,'M-8 5H250','#f5be42',6)
  g.save();g.setLineDash([9,12]);lines(g,'M0 5H236','#46312c',6);g.restore()
  prop(g,'cone',3,29,32)
  g.restore()
 }
}
const woods=['#dfbf79','#d8b771','#dcbc78','#e0c57e']
function boards(g,m){
 const x0=Math.floor(m.cam/384)
 for(let col=x0-1;col<=(m.cam+960)/384;col++){
  for(let row=0;row<4;row++){
   const x=col*384-m.cam+row%2*70,y=320+row*48
   g.save();g.translate(x,y)
   shape(g,'M-1 0L201 1L382 0L384 48H-1Z',woods[(row+col+8)%4],1.9)
   lines(g,'M5 3L204 4 M233 4L374 4','#ffdda0',1.5)
   lines(g,row%2?'M1 34L20 30L44 31M41 16L94 14M138 31L232 32L257 30M371 34L320 32 M230 11L274 12 M238 15L278 16':'M28 9L68 9L126 12 M160 40L236 39 M271 26L311 26L327 24L350 25M359 15L384 13 M64 18L50 19 M7 33L53 33','#9d7642',1.5)
   for(const x of [12,372])oval(g,x,23,3.4,3,'#81715e',1.2)
   if((col+row)%5===0){oval(g,118,29,14,6,'#c59f63',1.1,'#956433');oval(g,118,29,6,3,'#a37848')}
   if(row===3)shape(g,'M0 48L384 48L384 59H0Z','#795637',1.4)
   g.restore()
  }
 }
}
function warning(g,m,c){
 const high=c.y===up,full=c.kind==='full'
 const y=full||!high?321:417
 const x=c.entry-m.cam
 g.save()
 g.translate(x+1.65*sin(58*m.t),y+2*cos(34*m.t))
 g.scale(2*c.w/310,full?2:1)
 shape(g,'M0 0L310 0L310 94L201 92L117 94L0 93Z','#cfa05f',2)
 lines(g,'M0 9L311 9 M0 85L309 85','#ffe19c',1.8)
 lines(g,'M8 38L61 38L70 41L85 41M95 25L125 23 M199 58L264 57 M288 15L310 15M243 67L302 71M65 62L108 63 M109 60L141 60','#896439',1.6)
 for(const k of [7,289]){
  g.save();g.translate(k,3)
  shape(g,'M0 0H14V87H-1Z','#fde16a')
  for(let j=0;j<4;j++){
   g.translate(0,19)
   shape(g,'M0 0L14 -10V-1L0 9Z','#49362a',0)
  }
  g.restore()
 }
 g.restore()
 for(const at of [x+32,x+2*c.w-49]){
  g.save();g.translate(at,y-4+4*sin(m.t*17))
  const d='M-15 -4L-22 -23 M-3 -8L2 -29 M9 -6L20 -20'
  lines(g,d,'#fff8d6',6);lines(g,d,'#a04819',2.7)
  for(let j=0;j<4;j++){
   const q=(m.t*1.8+j*.21)%1
   g.save();g.globalAlpha*=1-q
   oval(g,j*9-12+q*15,-q*25,4+q*6,4+q*3,'#fff1b3',1,'#98714a')
   g.restore()
  }
  g.restore()
 }
}
function prints(g,x,y,t){
 for(let i=0;i<4;i++){
  g.save();g.translate(x-96+35*i,y+(i%2?-10:10))
  const k=.86+.14*cos(t*5-i*1.7)
  g.scale(k,k)
  shape(g,'M-11 -6L-5 -5V5L-11 6Q-16 0 -11 -6Z M-2 -5C8 -12 14 -6 14 0C14 9 5 10 -2 5Z','#fff8ce',1.6,'#986831')
  g.restore()
 }
}
function paint(g,r,m,stages){
 const {cam,t,p,water}=m
 const roles=[]
 g.save()
 g.lineCap='round';g.lineJoin='round'
 background(g,r,m,stages)
 if(m.timber)boards(g,m)
 function on(y,paint){roles.push({y,paint})}
 function thing(k,x,y,w,a=0){
  on(y,()=>{shadow(g,x,y,w*.5);prop(g,k,x,y,w,a)})
 }
 function actor(k,x,y,h,o={},delay=0){
  on(y,()=>{
   g.save()
   // A passer-by in the foreground briefly occludes the player. Preserve
   // the silhouette of the bowl as the two characters pass each other.
   const cover=smooth((90-abs(x-267))/50)*smooth((y-p.y)/60)
   g.globalAlpha*=1-.66*cover
   shadow(g,x,y,h*(k==='dog'?.62:.18))
   neighbour(g,k,x,y,h,t+delay,o);g.restore()
  })
 }
 for(const c of stages){
  const x=c.x-cam,y=c.y===up?463:352
  if(x< -440||x>1430)continue
  const k=c.kind,near=c===m.current&&m.near,opened=c.clear||m.help||c.idx<m.index
  const s=c.clear?smooth((m.t-c.called)/.36):opened?1:0
  if(shaken(k))warning(g,m,c)
  if(k==='cone'){
   thing('cone',x-44,y-7,49);thing('cone',x+37,y+18,54)
   on(y-6,()=>{
    g.save();g.translate(x,y)
    lines(g,'M-43 -64Q-11 -38 37 -47','#3e2c2c',9)
    lines(g,'M-43 -64Q-11 -38 37 -47','#ffe467',5)
    g.setLineDash([6,8]);lines(g,'M-43 -64Q-11 -38 37 -47','#55382a',5);g.restore()
   })
  }else if(k==='crate'||k==='pot'){
   thing(k,x+19,y-17,72)
   thing(k,x-12,y+20,72)
   if(k==='crate')thing('pumpkin',x+45,y+26,36)
  }else if(persons(k)){
   const close=abs(x-267)<240
   const yy=mid+(y-mid)*s
   actor(k==='aunt'?'aunt':'lady',x-36-28*s,yy+5,243,{face:close?-1:1,talk:!s,walk:s>0&&s<1,react:s>0&&close},c.idx*.09)
   if(k==='talk'){
    actor('aunt',x+53+48*s,yy-12,239,{face:-1,talk:s===0,walk:s>0&&s<1,react:s>0&&close},1.7)
   }else thing('pot',x+43,y-4,64)
   if(!opened&&near)on(550,()=>blips(g,x-8,yy-226+4*sin(t*5)))
  }else if(k==='dog'){
   const bx=x-67+35*sin(t*3.1)
   const by=y+12*sin(t*4)
   actor('dog',bx+88,by,91,{face:-1,walk:true,react:true},.25)
   on(by+15,()=>{shadow(g,bx,by+15,19);prop(g,'ball',bx,by+13-29*abs(sin(t*4.2)),42,-t*2)})
  }else if(k==='runner'){
   for(let i=0;i<3;i++){
    const tx=x+(i-1)*99-clamp((p.x-c.x)*.52,-180,180)
    actor('runner',tx,y+(i%2?18:-19),223+i*8,{face:-1,walk:true,variant:i},i*.5)
   }
  }
  if(near&&x>235&&k!=='full'&&!m.held)prints(g,x-c.w+49,c.y,t)
 }
 const h=139+(p.y-331)*.25
 on(p.y,()=>{
  shadow(g,267,p.y,h*.32)
  const shake=m.current&&shaken(m.current.kind)&&p.x>m.current.entry&&
   (m.current.kind==='full'||abs(p.y-m.current.y)>safeWidth(m.current,m.help))
  const risk=max(water.danger,water.splash>0?.93:0)
  g.save();if(shake)g.translate(0,(m.held?.8:2.3)*cos(t*33))
  if(r.assets.dash12&&p.vx>184&&!m.held&&!m.blocked&&risk<.76)dash(g,r.assets.dash12,267,p.y,h,1,p.x)
  else drawKid(g,{x:267,y:p.y},m.act,h,t,{
   shoes:true,carry:'full',slosh:water.level,danger:risk,steady:m.held&&shake?.53:undefined,
   mood:m.blocked||risk>.55?'wow':m.held?'proud':t%5>3.9?'impish':'idle',
   tilt:shake?-.13:m.held?.08:0,look:1,
   speaking:m.t<m.tipEnd?.3+.4*sin(t*20):0
  })
  g.restore()
  if(m.blocked||risk>.64)blips(g,313,p.y-h+8)
 })
 if(!m.current||m.index===15){
  const x=m.length-cam
  if(x<1130){
   thing('pot',x,339,75)
   actor('dog',x+77,411,86,{face:-1,react:true})
  }
 }
 roles.sort((a,b)=>a.y-b.y)
 for(const role of roles)role.paint()
 g.restore()
}
