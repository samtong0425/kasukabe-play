// Two loose boards or one awkward encounter. A board only flexes once;
// the carrier's actual velocity still drives the water after he lets go.
import {drawKid,Acting} from './shin.js'
import {Water} from './water.js'
import {neighbour} from './neighbours.js'
import {prop} from './propsC.js'

const {min,max,abs,hypot,sin,cos,PI}=Math
const clamp=(v,lo=0,hi=1)=>max(lo,min(v,hi))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const mid=411
const finite=(v,fallback=0)=>Number.isFinite(v)?v:fallback
const between=(v,lo,hi)=>v>=lo&&v<=hi
// Use one gate for the prompt, input and pose. A tap can protect the bowl
// before this window, but it should never ask for an impossible release.
const openAt=.55,closeAt=1.24,landAt=1.69
const canLift=c=>c?.idx===1&&!c.landed&&between(c.age,openAt,closeAt)
const timed=c=>c?.method==='lift'||c?.method==='release'
const lift=(age,start,duration)=>between(age,start,start+duration)?sin(PI*(age-start)/duration)**2:0
function boardOffset(c,x){
 if(!c||c.age<0)return 0
 const phase=c.age,where=clamp((x-c.entry)/(c.end-c.entry))
 if(!c.idx)return (8*lift(phase,0,.75)-2*lift(phase,.75,.45))*sin(PI*where)
 // Rear wheel crosses the end support. The loose edge rises before the
 // downward stroke, then rocks back in the opposite direction.
 return (-13*lift(phase,.27,.61)+12*lift(phase,.88,.46)-4*lift(phase,1.34,.38))*(1-where)
}
export function bridgeRun(r,saved={}){
 const timber=r.flags.roadwork==='plank'
 const length=timber?2250:1610
 const stages=(timber?[[590,218],[1500,287]]:[[784,178]]).map(([x,w],idx)=>({
  x,w,idx,y:mid,entry:x-w,end:x+w,kind:timber?'full':'lady',
  age:-1,clear:false,called:false,side:0,startY:mid,opened:-1,braced:false,releaseAt:-1,method:'',catch:false,landed:false
 }))
 const compatible=saved?.plank===timber&&Number.isInteger(saved.index)
 const modern=compatible&&saved.v===15
 const resume=compatible?clamp(modern?saved.index:Math.floor(saved.index*stages.length/16),0,stages.length):0
 const minX=stages[resume-1]?.end??0,limit=stages[resume]?.end??length
 const startX=modern?clamp(finite(saved.x,minX),minX,limit):minX
 const startY=modern?clamp(finite(saved.y,mid),333,486):mid
 const water=new Water(),p={x:startX,y:startY,vx:0,vy:0,speed:0,drive:0}
 const act=new Acting(1)
 for(const c of stages.slice(0,resume)){c.age=15;c.clear=true;c.opened=0;c.landed=true}
 if(modern&&stages[resume]){
  const c=stages[resume]
  c.age=clamp(finite(saved.age,-1),-1,15)
  c.side=Math.sign(finite(saved.side))
  c.startY=clamp(finite(saved.startY,mid),333,486)
  c.called=!!saved.called
  c.clear=!!saved.clear
  c.braced=!!saved.braced
  c.releaseAt=finite(saved.releaseAt,-1)
  if(c.releaseAt>=0)c.method=['lift','release','stop'].includes(saved.method)?saved.method:''
  c.opened=finite(saved.opened,-1)
  c.catch=!!saved.caught
  c.landed=!!saved.landed
 }
 const m={
  timber,length,t:0,p,act,water,index:resume,done:false,tip:'',tipEnd:0,goal:null,
  blocked:false,foot:-4,press:-1,grip:0,strain:0,shock:0,heel:0,
  get progress(){return clamp(p.x/length)},
  get current(){return stages[this.index]},
  get cam(){return p.x-267},
  get held(){return !!this.current?.braced},
  get near(){return !!this.current&&this.current.entry-p.x<(timber?315:345)},
  get sub(){return this.t<this.tipEnd?this.tip:''},
  get canRelease(){
   return canLift(this.current)&&this.press>=0&&this.t-this.press>.14&&this.current.braced
  },
  get label(){
   const c=this.current
   if(!c||!this.near)return '向前'
   if(!timber)return c.clear?'行過':c.called?'你先行':'借過'
   if(c.landed||c.releaseAt>=0||c.idx&&c.age>closeAt)return '向前'
   if(this.canRelease)return '鬆手'
   if(canLift(c))return '托起'
   if(c.idx&&this.press>=0)return '按住'
   return this.held?'向前':'扶穩'
  },
  get task(){
   const c=this.current
   if(!c)return '向右走，前面就是公園'
   if(!this.near)return timber?'沿木板向右走，留意板邊':'向右走，跟街坊打個招呼'
   if(!timber){
    if(c.clear)return '趁有空位行過去'
    if(c.age>=0)return c.side>0?'停一停，或從上面過':'停一停，或從下面過'
    return '按「借過」，或走近讓街坊先行'
   }
   if(c.landed)return '繼續向右走'
   if(c.idx){
    if(c.releaseAt>=0)return c.method==='stop'?'腳步穩了，向右走':'托穩了，看着水珠'
    if(c.age>closeAt)return '留意水珠的落點'
    if(this.canRelease)return '現在鬆手接水！'
    if(canLift(c))return '按「托起」或停步接水'
    if(this.press>=0)return '先按住，等板尾回彈'
    if(c.braced)return '已扶穩，留意板尾'
    return '板尾會彈，按「扶穩」或停步'
   }
   if(c.braced)return '雙手托穩，向右走'
   return '鬆桿讓木板回穩，或按「扶穩」'
  },
  save(){
   const c=this.current
   return {v:15,index:this.index,plank:timber,x:p.x,y:p.y,age:c?.age,side:c?.side,startY:c?.startY,
    called:c?.called,clear:c?.clear,braced:c?.braced,releaseAt:c?.releaseAt,opened:c?.opened,
    caught:c?.catch,landed:c?.landed,method:c?.method}
  },
  say(line,d=1.52){this.tip=line;this.tipEnd=this.t+d},
  tap(x,y){
   if(!Number.isFinite(x+y))return
   const c=this.current
   const to=clamp(this.cam+x,0,length)
   if(c&&this.near&&abs(c.x-to)<c.w+62&&(timber||!c.clear)){
    this.answer();return
   }
   this.goal={x:to,y:clamp(y,333,486)}
  },
  answer(){
   const c=this.current
   if(!c||!this.near){
    this.goal={x:c?c.entry-115:length,y:p.y};return
   }
   if(!timber){
    if(!c.called&&!c.clear){
     c.called=true;this.say('唔該，借借！',1.18);r.sound('cloth')
    }else if(c.age>=.46&&!c.clear)this.open(c)
   }else if(!c.landed&&c.releaseAt<0&&(!c.idx||c.age<=closeAt)){
    if(!c.braced){
     c.braced=true;water.u*=.38;water.v*=.38;r.sound('cloth')
    }
    if(canLift(c)){c.releaseAt=c.age;c.method='lift'}
    this.press=this.t
   }
   this.goal={x:c.end+73,y:p.y}
  },
  release(cancel=false){
   const c=this.current
   if(!cancel&&timber&&this.canRelease&&c.releaseAt<0){
    c.releaseAt=c.age;c.method='release'
   }
   this.press=-1
  },
  open(c){
   c.clear=true;c.opened=c.age
   this.say(c.called?'你先啦！我唔趕時間……':'我哋諗埋一樣㖭！')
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
   const c=this.current
   const steering=hypot(x,y)>.12
   if(steering){this.goal=null;x=clamp(x,-1,1);y=clamp(y,-1,1)}
   else{
    x=y=0
    const g=this.goal
    if(g){
     const dx=g.x-p.x,dy=g.y-p.y
     if(abs(dx)<2.6&&abs(dy)<2.6)this.goal=null
     else {x=clamp(dx/18,-1,1);y=clamp(dy/15,-1,1)}
    }
   }
   const speed=timber?(this.held?172:222):234
   const damp=1-Math.exp(-dt*24)
   const vx=p.vx+(x*speed-p.vx)*damp,vy=p.vy+(y*145-p.vy)*damp
   const floor=stages[this.index-1]?.end??0
   let nx=clamp(p.x+vx*dt,floor,length),ny=clamp(p.y+vy*dt,333,486)
   this.blocked=false
   if(c){
    if(c.age<0&&nx>=c.entry){
     c.age=0
     if(timber){
      r.sound('wooden')
      if(c.idx)r.cue('truck')
      else this.say('咦？塊板識得鞠躬㗎？')
     }else{
      c.startY=p.y
      c.side=p.y>mid+7?1:p.y<mid-7?-1:y<0?-1:1
      if(!c.called)this.say('左邊……定係右邊？',.89)
     }
    }
    if(c.age>=0){
     const a=c.age
     c.age+=dt
     if(!timber){
      // They sidestep in the same direction once. A fresh sideways input
      // wins straight away; otherwise she politely walks around him.
      if(!c.clear){
       if(a>.3&&((ny-mid)*c.side< -24||a>(c.called?.96:1.39)||!x&&a>.71))this.open(c)
       else if(!steering||abs(y)<.12){
        // Interpolate a location, not an impulse added to last frame's
        // velocity. Otherwise a faster display exaggerates the sidestep.
        const dest=c.startY+(mid+c.side*48-c.startY)*smooth(c.age/.42)
        if(a<.42)ny=p.y+clamp(dest-p.y,-dt*170,dt*170)
        else if(a<.52)ny=p.y
       }
      }
      if(c.clear){
       const target=mid-c.side*31
       if(c.side*(ny-target)>0)ny=p.y+clamp(target-p.y,-dt*177,dt*177)
       else if(c.side*(p.y-target)>0&&abs(y)<.12)ny=target
       if(this.goal)this.goal.y=target
      }
      if(!c.clear||c.age-c.opened<.48){
       if(nx>=c.entry){nx=c.entry;this.blocked=true}
      }
     }else if(!c.idx){
      if(a<.27&&c.age>=.27)water.impulse(c.braced?1.5:4.8)
      if(c.age>.95)c.landed=true
     }else{
      if(a<.48&&c.age>=.48){water.impulse(c.braced?-1.8:-4.6);r.sound('wooden')}
      if(a<.9&&c.age>=.9)water.impulse(c.braced?2.35:6.1)
      if(c.releaseAt<0&&between(c.age,.49,closeAt)&&abs(x)<.25&&abs(vx)<72){
       c.releaseAt=c.age;c.method='stop'
      }
      if(!c.landed&&c.age>=closeAt)c.catch=c.releaseAt>=0||c.braced
      if(!c.landed&&c.age>=landAt){
       c.landed=true
       r.cue('drip')
       if(c.catch){
        water.impulse(timed(c)?-1.7:-2.8)
        this.say(timed(c)?'睇到冇？一滴都冇少！':c.method==='stop'?'企穩就接得住！':'好彩一早扶穩咗！')
       }else{
        this.say('右腳飲咗一啖。')
        this.heel=.43
       }
      }
     }
    }
   }
   const dx=nx-p.x,dy=ny-p.y
   p.vx=dx/dt;p.vy=dy/dt;p.x=nx;p.y=ny
   const travel=hypot(dx,dy/.55)
   p.drive=p.speed=travel/dt
   if(act.update(dt,p,travel,139+(ny-331)*.25,1)&&this.t-this.foot>.164){
    this.foot=this.t;r.sound('step')
   }
   // One physical pose family throughout the tracking shot, even through
   // the old 184 px/s cutoff. The arms absorb the stop before the water.
   const grab=!!(timber&&c?.idx&&c.releaseAt>=0&&!c.landed)
   const gripTarget=grab?(timed(c)?.97:.7):this.held&&!c.landed?.48:0
   this.grip+=(gripTarget-this.grip)*(1-Math.exp(-dt*(grab?17:10)))
   this.strain+=(clamp(p.speed/300)-this.strain)*(1-Math.exp(-dt*7.2))
   this.shock=timber?boardOffset(c,nx):0
   this.heel=max(0,this.heel-dt)
   if(water.tick(dt,p,!!r.flags.support)==='spill'){
    // No rewinding the sale or the board on a sudden reversal.
    this.heel=.43;r.cue('drip')
   }
   if(c&&nx>=c.end){
    this.index++;this.press=-1
    if(this.goal)this.goal.y=p.y
    if(!this.current)r.cue('bird')
   }
   if(nx>=length-2.6)p.x=length
   return (this.done=p.x>=length)
  },
  render(g){paint(g,r,this,stages)}
 }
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
 // One continuous reversing truck. The wheels reach the joint just
 // before the plank lifts; after that the vehicle leaves the frame.
 const c=stages[1],travel=max(c.age,0)*423
 const lx=c.x+432-cam-travel
 if(lx> -270&&lx<1230){
  g.save();g.translate(lx,300);g.scale(-1,1);lorry(g,max(c.age,0));g.restore()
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
function flex(g,m,c){
 const x=c.entry-m.cam,w=2*c.w
 if(x>970||x+w< -10)return
 const hinge=boardOffset(c,c.entry),middle=boardOffset(c,c.x)
 g.save();g.translate(x,321)
 shape(g,'M0 0H'+w+'V192H0Z','#705444',1)
 // First board bows in the middle. The second pivots about its far nail.
 for(let part=0;part<2;part++){
  const left=part?middle:hinge,right=part?0:middle
  g.save();g.translate(part*w/2,left)
  g.transform(w/2/228,(right-left)/228,0,1,0,0)
  for(let j=0;j<4;j++){
   g.save();g.translate(0,j*48)
   shape(g,'M-.5 0L229 0V48H-.5Z',j%2?'#c9985f':'#d6a45f',0)
   lines(g,'M0 1L228 1M0 47H228','#755133',1.7)
   lines(g,'M1 4L228 4 M42 31L95 32L113 30 M138 38L161 36L201 36','#f6ce91',1.4)
   lines(g,'M8 20L61 19L70 22L85 21 M95 15L125 13 M188 27L218 25 M147 30L162 28L186 28','#86582d',1.4)
   if(j===part+1)oval(g,114,27,11,4,'#ba8042',1.3,'#805431')
   g.restore()
  }
  g.restore()
 }
 for(const left of [true,false]){
  g.save();g.translate(left?2:w-20,left?hinge:0)
  shape(g,'M1 0H17L18 190H0Z','#f7cd5e')
  for(let n=0;n<7;n++){
   shape(g,'M1 16L17 4V16L1 28Z','#44342b',0)
   g.translate(0,26)
  }
  g.restore()
 }
 const active=c===m.current&&m.near
 if(active&&!c.landed){
  const amp=c.age<0?1:clamp(abs(hinge+middle)/5)
  g.save();g.globalAlpha*=amp
  blips(g,14,hinge+3*sin(m.t*6))
  if(c.idx)blips(g,6,180+hinge)
  g.restore()
 }
 g.restore()
}
// The market customer is carrying a second shopping bag with long onions.
// It follows the wrist of the existing side-on walk drawing.
function marketBag(g,x,y,h,t,walk){
 const bob=walk?-abs(sin(t*6.8)*18)*.2:1.4*sin(2.2*t)
 g.save();g.translate(x,y);g.scale(-h/300,h/300);g.translate(25,-136+bob)
 g.rotate(walk?.1*sin(6.8*t):.03*sin(t*2))
 shape(g,'M15 34L26 -27L32 -27L29 -5L36 -17L43 -15L25 37Z','#4d8853',1.5)
 shape(g,'M9 37L18 -21L24 -23L22 1L28 -9L29 -5L18 41Z','#83b14e',1.5)
 shape(g,'M17 46L25 7L31 8L25 48Z','#e2ebb8',1.15)
 oval(g,4,36,14,15,'#f1a845',1.45);oval(g,-8,35,10,11,'#cf6847',1.4)
 shape(g,'M-18 28L-11 14L-3 29L12 33L20 18L28 30L29 77Q8 85 -17 76Z','#fcf2d6',1.6)
 lines(g,'M-11 18Q2 -10 19 21 M-12 67L-10 42 M21 44L23 72','#9a7563',1.9)
 shape(g,'M-14 46L24 49V59L-14 56Z','#ec8d75',0)
 g.restore()
}
function passer(g,m,c){
 const age=max(0,c.age),walk=c.clear
 const go=walk?max(0,age-c.opened):0
 const move=c.side*55*smooth(age/.42)
 const x=c.x-m.cam-7*smooth(age/.41)-go*126
 const y=mid+move+c.side*14*smooth(go/.46)
 if(x< -100||x>1050)return
 const h=262+(y-mid)*.3
 const time=m.t+1.15
 const shuffle=c.age>=0&&age<.44
 g.save()
 shadow(g,x,y,h*.19)
 neighbour(g,'aunt',x,y,h,time-.69,{face:-1,react:age>0&&go<.65,talk:age>.28&&age<.82,walk:walk||shuffle})
 marketBag(g,x,y,h,time,walk||shuffle)
 if(c===m.current&&m.near&&!walk)blips(g,x+7,y-h+5*sin(6*m.t))
 g.restore()
}
function drop(g,m,c){
 // The droplet starts and ends at the projected rim, independently of the
 // frame rate. With no brace the last part of the trajectory hits a shoe.
 const t=c.age,p=m.p,h=139+(p.y-331)*.25
 if(t<openAt||t>landAt+.34)return
 const rim=267+h*(.405+.11*m.strain-.028*m.grip)
 const lip=p.y+m.shock-h*(.425+.027*m.strain+.04*m.grip)
 if(canLift(c)&&c.releaseAt<0){
  // The rim and the action label cue the same upward movement even on mute.
  const u=clamp((t-openAt)/.37)
  g.save();g.translate(rim+.19*h,lip-5-19*u);g.globalAlpha*=sin(PI*u)
  lines(g,'M-10 2L-1 -9L8 1 M0 -7L0 12','#2c615a',7)
  lines(g,'M-10 2L-1 -9L8 1 M0 -7L0 12','#fcffed',3.5)
  g.restore()
 }
 if(t<.92)return
 if(t>=landAt){
  if(c.catch){
   const u=clamp((t-landAt)/.34)
   g.save();g.translate(rim,lip-1)
   g.globalAlpha*=1-u
   g.beginPath();g.ellipse(0,0,(.04+.16*u)*h,2+u*3,0,0,2*PI)
   g.strokeStyle='#3f7b74';g.lineWidth=4;g.stroke()
   g.strokeStyle='#effff7';g.lineWidth=2;g.stroke()
   g.restore()
  }
  return
 }
 const k=clamp((t-.92)/(landAt-.92))
 const misses=t>=closeAt?!c.catch:c.releaseAt<0&&!c.braced
 const down=misses?smooth((k-.68)/.32):0
 const x=rim+30*sin(k*PI)-down*(h*.43-24)
 const y=lip-94*4*k*(1-k)+down*(p.y+m.shock-lip-4)
 g.save();g.translate(x,y);g.rotate(.22+2.8*k)
 const size=.52+.48*sin(PI*k)
 g.scale(size,size)
 shape(g,'M0 -15C-4 -8 -10 -2 -9 3Q-9 12 0 12Q9 11 9 2Q8 -4 0 -15Z','#9eeade',2,'#286375')
 lines(g,'M-4 -1 Q-7 4 -2 6','#fffef1',2.6)
 g.restore()
}
function paint(g,r,m,stages){
 const {cam,t,p,water}=m
 g.save();g.lineCap='round';g.lineJoin='round'
 background(g,r,m,stages)
 if(m.timber){
  boards(g,m)
  for(const c of stages)flex(g,m,c)
 }
 const exit=m.length-cam
 if(exit<1130){
  shadow(g,exit,340,33);prop(g,'pot',exit,340,75)
  shadow(g,exit+95,402,54)
  neighbour(g,'dog',exit+95,402,85,t,{face:-1,react:true})
 }
 const street=!m.timber,behind=stages[0].side<0
 if(street&&behind)passer(g,m,stages[0])
 const h=139+(p.y-331)*.25,wet=m.heel>0
 const a=Object.create(m.act)
 // He sidesteps with his chest turned towards the exit. Keeping both
 // elbows on one registration removes the atlas/slow-pose discontinuity.
 a.shown=2
 if(wet){
  const heel=sin(m.heel/.43*PI)
  a.feet=m.act.feet.map((f,i)=>i?{...f,lift:f.lift+29*heel}:f)
 }
 const risk=water.danger,foot=p.y+m.shock
 // Squint on each short burst of effort, then open his eye to watch the
 // loose end. The half-open puff cel does not animate a speaking mouth.
 const effort=m.timber&&m.current?.age<0&&!m.near||wet
 const pace=m.strain*(effort?.93:.72)
 shadow(g,267,foot,h*.32)
 drawKid(g,{x:267,y:foot},a,h,t,{
  profile:true,shoes:true,carry:'full',rush:pace,slosh:water.level,danger:risk,
  proudCatch:m.timber&&timed(stages[1])&&between(stages[1].age,landAt+.07,landAt+.87),
  steady:m.grip,look:1,speaking:t<m.tipEnd?.45+.33*sin(t*20):m.blocked?.3:.21
 })
 if(wet){
  const k=1-m.heel/.43
  for(let i=0;i<3;i++)oval(g,290+(-16+i*22)*k,foot-6-(i===1?26:14)*sin(PI*k),3.2*(1-k),5*(1-k),'#a3f3e9',1.2,'#437482')
 }
 if(street&&!behind)passer(g,m,stages[0])
 if(m.blocked||risk>.64)blips(g,314,foot-h+8)
 if(m.timber)drop(g,m,stages[1])
 g.restore()
}
