// C4, after the display tips over. Keeping the basin in both hands
// makes this a game of footwork. All marks are on the ground plane.
import {Walker} from './move.js'
import {drawKid,Acting} from './shin.js'
import {neighbour} from './neighbours.js'
import {prop} from './propsC.js'
import {Water} from './water.js'
const {abs,hypot,max,min,sin,cos,PI,sign}=Math
const clamp=x=>max(0,min(1,x)), mix=(a,b,u)=>a+(b-a)*u
const distance=(a,b)=>hypot(a.x-b.x,(a.y-b.y)/.55)
const spot=(x,y)=>({x,y})
const bounds=[119,334,844,486]
const baskets=[spot(174,349),spot(788,349)]
// The first footprint is the predicted landing point. A missed pumpkin
// slows to rest against the kerb and remains playable without a retry.
const drops=[
 [190,410,443,50],[771,360,336,53],[232,461,538,47],[739,457,287,56]
]
// [fruit, recovery position, recipient]. Locations are registered to the
// vegetable stand and deliberately avoid both virtual controllers.
const sorts=[
 ['tomato',192,406,1],['aubergine',757,466,0],['pumpkin',744,411,0],
 ['aubergine',180,363,1],['tomato',213,450,1]
]
// The last crate has wheels. Steer it over each remaining cluster, then
// guide it into its bay in the stand. The two lanes converge at the end.
const sweep=[
 ['pumpkin',183,438],['tomato',778,463],['aubergine',194,350],
 ['pumpkin',780,364],['aubergine',213,469],['tomato',718,418],['bay',341,345]
]
const A=drops.length,B=A+sorts.length,N=B+sweep.length
const names={tomato:'番茄',aubergine:'茄子',pumpkin:'南瓜'}
const ink='#3a2926'
function oval(g,x,y,a,b,c,k=null,l=1.4){
 g.beginPath();g.ellipse(x,y,a,b,0,0,PI*2);g.fillStyle=c;g.fill()
 if(k){g.strokeStyle=k;g.lineWidth=l;g.stroke()}
}
const paths=new Map()
function cel(g,d,c,w=1.5,col=ink){
 let p=paths.get(d)
 if(!p){p=new Path2D(d);paths.set(d,p)}
 if(c){g.fillStyle=c;g.fill(p)}
 if(w){g.strokeStyle=col;g.lineWidth=w;g.stroke(p)}
}
const shadow=(g,x,y,a)=>oval(g,x,y,a,a*.23,'#25234232')
function fruit(g,k,x,y,size,angle=0,hop=0){
 shadow(g,x,y,size*(.51-.18*clamp(hop/65)))
 if(k==='pumpkin'){prop(g,k,x,y-hop,size,angle);return}
 g.save();g.translate(x,y-hop-size*.42);g.rotate(angle);g.scale(size/50,size/50)
 if(k==='tomato'){
  cel(g,'M-1 -18C10 -27 25 -15 24 2C23 19 8 24 -2 21C-16 23 -26 12 -24 0Q-20 -24 -1 -18Z','#f25139')
  cel(g,'M-19 10Q2 19 15 9Q21 5 22 -6Q28 12 9 19Q-9 24 -19 10Z','#c12b28',0)
  cel(g,'M-1 -19L-5 -25L1 -25L4 -20L14 -22L7 -17L13 -11L2 -14L-1 -9L-6 -14L-15 -14L-9 -18L-13 -21Z','#689442',1.3)
  oval(g,-13,-5,4,3,'#ffe7b5');oval(g,-17,1,1.5,1.6,'#ffcf90')
 }else{
  cel(g,'M9 -18C0 -17 -6 -7 -14 -6C-37 -2 -26 28 -6 20Q16 13 19 -9Z','#684072')
  cel(g,'M-24 5Q-12 24 11 3Q6 20 -11 20Q-24 21 -24 5Z','#362651',0)
  cel(g,'M2 -14Q6 -21 15 -21L19 -27L22 -24L20 -18Q26 -10 17 -3L14 -10L8 -5L8 -12L1 -9Z','#7a9649',1.6)
  cel(g,'M-18 3Q-16 0 -10 -1',null,4,'#e2b9d9')
 }
 g.restore()
}
function bin(g,x,y,big,items){
 const w=big?1:.84
 shadow(g,x,y,w*57)
 g.save();g.translate(x,y);g.scale(w,w)
 if(big){
  for(const s of [-33,34]){
   oval(g,s,-9,9,9,'#534c53',ink);oval(g,s,-9,4,4,'#c4cccf',ink)
  }
  cel(g,'M-58 -19L56 -19L54 -11L-58 -11Z','#537f87',1.9)
  g.translate(0,-12)
 }
 cel(g,'M-55 -34L-45 -57L44 -57L54 -35Z','#d09a5f',1.8)
 cel(g,'M-48 -34L-41 -52H41L46 -33Z','#91603f',1.4)
 items.forEach((k,j)=>{
  const row=j<3?0:1
  fruit(g,k,(j%3-1)*27+(row?9:0),-26-row*12,30,(j%3-1)*.6)
 })
 cel(g,'M-53 -39Q-6 -38 53 -39L51 -3L-51 -2Z',big?'#efa640':'#db9351',1.9)
 cel(g,'M-54 -39L55 -39L55 -32H-54Z',big?'#ffd77b':'#fdb960')
 cel(g,'M-15 -28H15L14 -20H-15Z','#805339',1.2)
 cel(g,'M-50 -14H50M-41 -31L-40 -3M41 -31V-4',null,1.35,'#874a31')
 for(const x of [-46,46])oval(g,x,-23,1.7,1.7,'#784329')
 g.restore()
}
function stamp(g,x,y,t,completed=false){
 g.save();g.translate(x,y)
 g.strokeStyle='#80533a';g.lineWidth=2
 g.beginPath();g.ellipse(0,0,42+sin(t*6)*2,13,0,0,PI*2)
 g.fillStyle=completed?'#9ceca475':'#fff29c9c';g.fill()
 g.strokeStyle='#4b3726';g.stroke()
 g.setLineDash([10,8]);g.lineDashOffset=-t*20;g.lineWidth=3;g.strokeStyle='#fff8df';g.stroke()
 g.restore()
}
function mark(g,x,y,t){
 g.save();g.translate(x,y-6+4*sin(t*5))
 const d='M-13 -15Q-13 -19 -9 -17L0 -12L10 -17Q15 -18 13 -13L3 -1Q0 3 -3 -1Z'
 cel(g,d,'#fff8d7',7,'#fff8d7');cel(g,d,'#ffd448',2.2)
 g.restore()
}
function flash(g,x,y,s){
 g.save();g.translate(x,y);g.scale(s,s)
 const d='M-13 -2L-24 -19 M0 -7L-1 -30 M13 -4L26 -20'
 cel(g,d,null,7,'#fff8d2');cel(g,d,null,3.1,'#d55b2c');g.restore()
}
function arc(g,x,y,q,z,amount){
 g.save();g.strokeStyle='#fffdf0ed';g.lineWidth=3
 g.setLineDash([3,11]);g.lineDashOffset=-amount*24
 g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+q)/2,(y+z)/2-18,q,z);g.stroke();g.restore()
}
const scales={pumpkin:45,tomato:41,aubergine:44}
const deck=[
 '風間，買南瓜送足球賽㗎？','右邊嗰個都滾咗出嚟！','借對鞋用吓先。','睇住！最後一個！',
 '你捧住豆腐，點樣執呀？','唔使出手，用腳就得啦！','風間，今次到你接喇。','茄子都走得咁快？','好彩碌出嚟嗰啲唔係青椒。',
 '風間，幫手推車仔呀！','喂，邊個話我唔識幫手？','','唔好一齊向左呀！','','仲有個番茄呀！','埋位！豆腐都坐順風車。'
]
export function market(r,saved){
 let i=Number.isInteger(saved?.i)&&saved.i>=0&&saved.i<N?saved.i:0
 const p=new Walker(...(i===0?[274,407]:i<A?[drops[i-1][0],drops[i-1][1]]:i<B?i===A?[731,457]:[sorts[i-A-1][3]?732:230,361]:i===B?[731,359]:[sweep[i-B-1][1],sweep[i-B-1][2]]),bounds)
 const act=new Acting(i===0?-1:1),water=new Water()
 let clock=0,age=0,carrying=false,tip='',tipUntil=0,owner=0
 let kick=-5,flashX=0,flashY=0,shake=-2,lastStep=-1
 let ground=spot(0,0),goal=spot(0,0),item=null,flight=null,fruitK='',cradle=1
 let actorX=p.x-(i>=B?73:0),actorY=p.y,footAngle=0,trail=0
 let teamX=i>=B?p.x+73:224,teamY=i>=B?p.y-5:316
 const bins=[[],[]],passed=[],win=()=>i===N
 function say(s,dur=1.7){tip=s;tipUntil=clock+dur}
 function start(){
  age=0;carrying=false
  if(win())return
  if(i<A){
   const [x,y,s,w]=drops[i]
   item={k:'pumpkin',x:s,y:313,w,hop:55,a:0};ground=spot(x,y)
   goal=ground
  }else if(i<B){
   const [k,x,y,to]=sorts[i-A]
   owner=to;fruitK=k;cradle=to?1:-1;ground=spot(x,y)
   goal=spot(x-cradle*34,y-1)
   item={k,x,y,w:scales[k],hop:0,a:0}
  }else{
   item=null
   const [k,x,y]=sweep[i-B];fruitK=k;ground=spot(x,y)
   goal=spot(x,y)
  }
  if(deck[i])say(deck[i],i===A?2.4:1.72)
 }
 function sorted(j){
  const [k,,,side]=sorts[j-A]
  bins[side].push(k)
 }
 for(let j=0;j<min(A,i);++j)bins[j%2].push('pumpkin')
 for(let j=A;j<min(B,i);++j)sorted(j)
 for(let j=B;j<i;++j)passed.push(sweep[j-B][0])
 start()
 function point(){
  if(win())return
  p.target(goal.x,goal.y)
 }
 function stickStop(){
  p.stop()
 }
 function spark(x,y){kick=clock;flashX=x;flashY=y}
 function finish(){
  stickStop()
  if(i>=A&&i<B)sorted(i)
  else if(i>=B)passed.push(fruitK)
  if(i===B-1){actorX=p.x;actorY=p.y}
  i++;start()
 }
 function shield(dt){
  const [x,y,s]=drops[i]
  const u=clamp(age/(2.04+abs(s-x)/710)),v=1-(1-u)**1.45
  item.x=mix(s,x,v);item.y=mix(313,y,u)
  item.hop=max(0,48*max(0,1-3*u)+55*abs(sin(u*PI*3))*(1-u))
  item.a=(item.x-s)/24
  const before=clamp((age-dt)/(2.04+abs(s-x)/710))
  if(Math.floor(u*3)>Math.floor(before*3)&&u<1)r.sound('bounce')
  if(distance(p,item)<49&&item.hop<8&&u>.54){
   const dir=x<480?0:1
   const bin=baskets[dir]
   flight={at:clock,from:spot(item.x,item.y),to:bin,spin:item.a,w:item.w,dir}
   r.sound('bop');spark(item.x,item.y-32)
   finish()
  }
 }
 function tag(){
  if(!carrying){
   if(distance(p,ground)>49)return
   // The inside of the shoe meets the vegetable, then rolls it in front.
   stickStop();carrying=true
   goal=spot(baskets[owner].x-cradle*45,361)
   spark(item.x,item.y-26);r.sound('bounce')
   return
  }
  const dis=distance(item,baskets[owner])
  if(dis<55&&distance(p,goal)<43){
   r.cue('bell');spark(baskets[owner].x,baskets[owner].y-40);finish()
  }
 }
 function handle(dt){
  if(!carrying)return
  const prev=item.x,k=1-Math.exp(-dt*20)
  item.x=mix(item.x,p.x+cradle*(43+4*sin(trail*.047)),k)
  item.y=mix(item.y,p.y+1,k)
  item.a+=(item.x-prev)/(item.w*.5)
  item.hop=(p.moving?abs(sin(trail*.047))*4:0)
 }
 function scoop(){
  if(distance(p,goal)>44)return
  spark(goal.x,goal.y-34)
  r.sound(i===N-1?'double':'bop')
  finish()
 }
 function knock(x,y){
  if(clock-shake<1.45||distance({x,y},p)>46)return
  shake=clock;water.impulse(Math.sign(p.x-x)*8,4);r.sound('swish')
  say('哎呀！托穩個盆先。',1.28)
 }
 function visitor(){
  const u=(clock*.19)%1
  return {x:1120-u*1280,y:388+sin(u*PI*4)*38}
 }
 const game={
  get task(){
   if(win())return '菜檔收拾好了，繼續回家'
   if(i<A)return '走到黃圈，用腳截住南瓜　'+(i+1)+'／'+A
   if(i<B)return carrying?'把'+names[fruitK]+'推到'+(owner?'右':'左')+'邊的木箱':'走近'+names[fruitK]+'，用腳慢慢推'
   return i===N-1?'把小車推回菜檔前的黃圈':'推車到黃圈，一起收拾蔬菜'
  },
  get label(){return i<A?'截住':i<B?carrying?'推入箱':'追上去':i===N-1?'泊好':'推車'},
  get sub(){return clock<tipUntil?tip:''},
  get progress(){return i/N},
  get goal(){return {...goal}},
  get player(){return p},
  get chasing(){return i<A},
  get carrying(){return carrying},
  get index(){return i},
  save(){return {i:min(i,N-1)}},
  tap(x,y){
   if(win()||!Number.isFinite(x)||!Number.isFinite(y))return
   if(hypot(x-ground.x,y-ground.y)<82||hypot(x-goal.x,y-goal.y)<84||
     item&&!carrying&&hypot(x-item.x,y-item.y+item.hop+22)<75||
     carrying&&hypot(x-baskets[owner].x,y-baskets[owner].y+39)<95){point();return}
   p.target(x,y)
  },
  answer:point,
  tick(dt,x=0,y=0){
   if(win())return true
   if(!(dt>0)||!Number.isFinite(dt))return false
   // Substep contacts for taps carried through a slow frame.
   for(let n=Math.ceil(dt*60);n>0;n--){
    const d=dt/n;dt-=d;clock+=d;age+=d
    const maxSpeed=clock-shake<.35?88:i>=B?147:carrying?154:415
    const cap=maxSpeed>285?1:maxSpeed>120?.25+(maxSpeed-120)/660:.12+.13*maxSpeed/120
    const scale=cap/max(.0001,hypot(x,y))
    const dist=p.tick(d,x*min(1,scale),y*min(1,scale),maxSpeed)
    trail+=dist
    const dir=i>=A&&i<B&&carrying?cradle:sign(goal.x-p.x)||act.face
    if(act.update(d,p,dist,123+(p.y-332)*.338,dir)&&clock-lastStep>.126){
     lastStep=clock;r.sound(i>=B?'wooden':'step')
    }
    const w=water.tick(d,p,!!r.flags.support&&r.flags.spills>=2)
    if(w==='spill'){
     shake=clock;r.flags.spills=(r.flags.spills||0)+1
     r.cue('spill');say('呼……豆腐冇事。')
    }
    if(w==='drip')r.cue('drip')
    if(flight&&clock-flight.at>.72){bins[flight.dir].push('pumpkin');flight=null;r.sound('double')}
    if(i<A)shield(d)
    else if(i<B){
     handle(d);tag()
     if(i>A){const q=visitor();knock(q.x,q.y)}
    }else{
     const k=1-Math.exp(-d*10)
     actorX=mix(actorX,p.x-73,k);actorY=mix(actorY,p.y-6,k)
     teamX=mix(teamX,p.x+73,min(1,442*d/max(1,abs(p.x+73-teamX))))
     teamY=mix(teamY,p.y-6,k)
     footAngle+=dist*.1
     scoop()
    }
    if(win())return true
   }
   return false
  },
  render(g){draw(g)}
 }
 function draw(g){
  g.save();g.lineCap='round';g.lineJoin='round'
  const roles=[]
  const add=(z,fn)=>roles.push([z,fn])
  const npc=(who,x,y,h,options,off=0)=>add(y,()=>{
   shadow(g,x,y,h*(who==='dog'?.49:.19))
   neighbour(g,who,x,y,h,clock+off,options)
  })
  const t=clock, q=clock-kick
  const stand=i>=B
  g.drawImage(r.assets.market,0,0,960,540)
  // Broken display. Only the supplier's lid and the paper wrapper flutter.
  const k=clamp((t-.08)*5)
  add(322,()=>{
   shadow(g,402,324,40)
   g.save();g.translate(410,325);g.rotate(-.12-.14*k)
   prop(g,'crate',0,0,71)
   g.restore()
   for(let j=0;j<2;j++){
    const x=363+86*j
    g.save();g.translate(x,320);g.rotate((j?1:-1)*.67+sin(t*3)*.09)
    cel(g,'M-2 -1Q-20 -9 -13 -24Q-4 -25 0 -16Q4 -28 10 -24Q18 -10 -2 -1Z','#73a741',1.1)
    cel(g,'M0 1L0 -16',null,1.2,'#385c32');g.restore()
   }
  })
  if(!stand){
   const greet=q<.7
   const x0=224+sin(t*1.3)*7,x1=737+sin(t*1.45)*7
   npc('kazama',x0,316,143,{face:1,talk:t<1.2,react:greet||i<A},.3)
   npc('girl',x1,311,133,{face:-1,react:greet,talk:i===A&&!carrying},1.4)
   if(i>=A&&carrying){
    const dest=baskets[owner]
    stamp(g,dest.x,dest.y+6,t)
    arc(g,item.x,item.y,dest.x,dest.y,t)
    mark(g,dest.x,dest.y-65,t)
   }
   for(let n=0;n<2;n++){
    const b=baskets[n]
    add(b.y,()=>bin(g,b.x,b.y,false,bins[n]))
   }
  }else{
   npc('girl',732,321,138,{face:-1,react:q<.76,talk:win()},2)
   const catching=teamX<p.x+61
   npc('kazama',teamX,teamY,144+(teamY-380)*.23,{face:catching?1:-1,walk:p.moving||catching,react:q<.4},1)
  }
  if(i>A&&i<B){
   const visitorPos=visitor()
   npc('dog',visitorPos.x,visitorPos.y,67,{walk:true,face:-1})
  }
  const h=123+(p.y-332)*.338,pos=stand?{x:actorX,y:actorY}:p
  add(pos.y,()=>{
   shadow(g,pos.x,pos.y,h*.32)
   const kickOut=clamp(1-q/.36)
   const stance=kickOut>0&&!act.walk?{...act,feet:act.feet.map((f,j)=>j===(act.face>0?1:0)?
    {...f,x:f.x+act.face*48*sin(kickOut*PI),lift:f.lift+32*sin(kickOut*PI)}:f)}:act
   drawKid(g,pos,stance,h,t,{carry:'full',shoes:true,mood:clock-shake<.8?'wow':q<.84?'impish':i<A?'wow':'idle',
    look:stand?1:sign(goal.x-p.x),tilt:clock-shake<.72?-.09:q<.39?.06:0,
    slosh:water.level,danger:water.danger,speaking:t<1.6?.5+.41*sin(t*18):0})
  })
  if(!win()){
   if(!carrying){
    stamp(g,ground.x,ground.y,t)
    if(i<A){
     if(item.hop>8)arc(g,item.x,item.y,ground.x,ground.y,t)
     mark(g,ground.x,ground.y-53,t)
    }else mark(g,ground.x,ground.y-54,t)
   }
   if(i<B){
    const o=item
    if(i<A&&o.hop>12){
     g.save();g.translate(o.x,o.y-o.hop-o.w*.45);g.scale(-sign(o.x-drops[i][2])||1,1)
     cel(g,'M28 -1H62M31 7H49',null,2,'#fff6dc');g.restore()
    }
    add(o.y+(carrying?5:0),()=>fruit(g,o.k,o.x,o.y,o.w,o.a,o.hop))
   }
   if(stand){
    for(let j=N-2;j>=i;--j){
     // Only the next spill rolls out of the tipping stand. The player
     // never has to pass over stationary fruit that cannot be collected.
     if(j!==i)continue
     const [k,x,y]=sweep[j-B],f=clamp(age/1.93),u=1-(1-f)**1.5
     const vx=mix(410,x,u),vy=mix(318,y,u)
     add(vy,()=>fruit(g,k,vx,vy,scales[k],(vx-410)/22,30*abs(sin(f*PI*3))*(1-f)))
    }
    const bay=sweep.at(-1)
    g.save();g.setLineDash([7,7]);g.strokeStyle='#fff9de';g.lineWidth=2.6
    g.strokeRect(bay[1]-52,bay[2]-16,104,30);g.restore()
   }
  }
  if(stand)add(p.y+8,()=>bin(g,p.x,p.y+9-1.3*abs(sin(footAngle)),true,passed.filter(k=>k!=='bay')))
  if(flight){
   const u=clamp((clock-flight.at)/.72)
   if(u<1){
    const x=mix(flight.from.x,flight.to.x,u),y=mix(flight.from.y,flight.to.y,u)
    add(510,()=>fruit(g,'pumpkin',x,y,flight.w-u*20,flight.spin+5*u,62*sin(PI*u)+36*u))
   }
  }
  roles.sort((a,b)=>a[0]-b[0])
  for(const [z,fn] of roles)fn()
  if(q<.43)flash(g,flashX,flashY,(1-q/.43)*.92)
  if(clock-shake<.52)flash(g,pos.x+31,pos.y-h+7,.85)
  g.restore()
 }
 return game
}
