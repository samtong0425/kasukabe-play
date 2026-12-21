import {drawKid} from './shin.js'
import {Acting} from './steps.js'
import {neighbour} from './neighbours.js'
import {prop} from './propsC.js'
const {sin,cos,abs,max,min,PI}=Math
export const clamp=(x,l,h)=>max(l,min(h,x))
export function ellipse(g,x,y,w,h,c='#30274337',edge='',thick=1.4){
 g.beginPath();g.ellipse(x,y,w,h,0,0,2*PI);g.fillStyle=c;g.fill()
 if(edge){g.strokeStyle=edge;g.lineWidth=thick;g.stroke()}
}
export function arrow(g,x,y,angle=0,s=1,fill='#ffce50'){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s)
 const path=new Path2D('M-18 -6L0 -6L0 -16L21 0L0 16L0 6H-18Z')
 g.strokeStyle='#ffffed';g.lineWidth=7;g.stroke(path);g.fillStyle=fill;g.fill(path)
 g.strokeStyle='#66341c';g.lineWidth=2;g.stroke(path);g.restore()
}
// Six actual exposures, held 4,4,3,4,4,4 frames at 30fps. Position by
// distance on the ground, independently from the contact drawings.
export function sprintCel(g,atlas,x,y,h,phase,face=1){
 const n=(phase%1)*23,i=n<4?0:n<8?1:n<11?2:n<15?3:n<19?4:5
 const anchors=[144,140,116,187,146,137]
 g.save();g.translate(x,y);g.scale(face*h/207,h/207)
 g.drawImage(atlas,i%3*640,Math.floor(i/3)*480,640,480,-anchors[i],-231,320,240)
 g.restore()
}
const stages=['屋企門口','住宅街','屋邨前面']
const laneY=[352,417,487],mid=239
const beats=[
 [0,2,1,0,2,0,1,2],
 [2,1,0,1,2,1,0,2,1],
 [1,0,2,1,2,0,1,0,2]
]
const talk=['踩咁快，趕住去邊呀？','明明聽到喇叭，點解唔見咗佢？','喂！我個盆準備好喇！']
const pace=284
export function chase(r,saved){
 const small=r.flags.road==='alley'
 const end=7040,stageLength=end+950
 let part=Number.isInteger(saved?.part)?clamp(saved.part,0,3):0
 let dist=Number.isFinite(saved?.dist)&&part<3?clamp(saved.dist,0,end):0
 let y=417,go=false,aim=null,hit=0,phase=0,turn=0,chosen=0
 let t=0,foot=0,note='',until=-1,honk=0,guide=0,waiting=0,seq=dist>4570?3:dist>2250?1:dist>100?0:-1,blocked=false
 const a=new Acting(1)
 const stride={x:mid,y,vx:0,vy:0,speed:0,drive:0}
 const beam=i=>740+i*(end-1110)/(beats[part].length-1)
 const gap=i=>laneY[small?2-beats[part][i]:beats[part][i]]
 const near=()=>part>=3?-1:beats[part].findIndex((_,i)=>beam(i)>dist-30)
 const expected=()=>part===0?(small?-1:1):part===1?(small?1:-1):1
 function info(msg,life=2.1){note=msg;until=t+life}
 function select(direction){
  if(turn<1)return
  if(direction!==expected()){
   guide=2;info('吓？把聲喺另一邊嚟㗎！',1.65);r.sound('wooden')
  }else{
   r.cue('wheel');part++;turn=dist=hit=waiting=0;go=false;chosen=0;y=417;seq=-1
   aim=null;honk=0;guide=0;until=-1;blocked=false
  }
 }
 function touch(x,py){
  if(part>=3||!Number.isFinite(x+py))return
  if(turn>=1){select(x<480?-1:1);return}
  if(turn>0){go=true;return}
  if(x<mid-50&&py<320){go=false;aim=null;return}
  go=true;aim=py<270?null:clamp(py,352,487)
 }
 const m={
  get task(){
   if(part>=3)return '追上了，快叫住小販'
   if(turn>=1)return '單車剛剛轉彎，點它走的方向'
   if(turn>0)return '向前追，留意單車向哪邊轉'
   if(blocked)return '上下移動，對準空位再跑'
   return !go?stages[part]+'，推右起跑或點空位':part===0?'上下移動，穿過空位':part===1?'避開街坊和小狗，追上單車':'跟着車尾，穿過最後一條街'
  },
  get label(){return turn>=1?(chosen<0?'向左':chosen>0?'向右':'聽聲'):!go?'起跑':blocked?'讓路':'收步'},
  get sub(){return until>t?note:''},
  get progress(){return part>=3?1:min(.9999,(part+(dist+turn*950)/stageLength)/3)},
  get target(){const i=near();return turn>=1?expected():i<0?417:gap(i)},
  get leg(){return part},
  get running(){return go&&!blocked&&!turn&&part<3},
  get fork(){return turn>=1},get stopped(){return !go},get y(){return y},
  save(){return {part,dist:max(0,Math.floor((dist+150)/1400)*1400-150)}},
  tap:touch,drag(x,y){if(!turn)touch(x,y)},
  answer(){
   if(turn>=1){if(chosen)select(chosen);else{guide=3;r.cue('bell',0,expected()*.64)}return}
   if(blocked){const i=near();if(i>=0)aim=gap(i);go=true}
   else {go=!go;if(!go)aim=null}
  },
  tick(dt,x=0,v=0){
   if(part>2)return true
   if(!(dt>0))return false
   t+=dt;hit=max(0,hit-dt);guide-=dt
   if(turn>=1){
    if(abs(x)<.35)chosen=0
    else if(Math.sign(x)!==chosen){chosen=Math.sign(x);select(chosen)}
    return part===3
   }
   if(x>.14)go=true
   if(x<-.4&&!turn){go=false;aim=null}
   if(turn>0){
    if(go||v<-.2)turn=min(1,turn+dt*pace/950)
    if(turn===1){chosen=x>.35?1:0;guide=1.8;r.cue('bell');go=true}
    return false
   }
   const priorY=y
   if(abs(v)>.12){aim=null;y+=dt*270*v}
   else if(aim!==null)y+=clamp(aim-y,-255*dt,255*dt)
   y=clamp(y,352,487)
   const i=near()
   blocked=false
   if(i>=0&&dist>=beam(i)-69&&dist<beam(i)+29&&abs(gap(i)-y)>33){
    blocked=true
    if(hit<=0&&go){r.cue('skid');hit=1.6}
    waiting+=dt
    if(waiting>2.8)guide=1
   }else waiting=0
   if(!go||blocked){
    stride.vy=(y-priorY)/dt;stride.drive=stride.speed=abs(stride.vy)/.55;stride.y=y
    a.update(dt,stride,abs(y-priorY)/.55,117+(y-352)*.185,1)
    return false
   }
   const d=dt*pace
   dist+=d;phase+=d/217
   const h=Math.floor(phase*2)
   if(h!==foot){foot=h;r.sound(h%2?'runL':'runR')}
   if(dist>100&&seq<0){seq=0;info(talk[part]);r.cue('wheel')}
   if(dist>2250&&seq===0){seq++;r.cue('horn',0,.32);honk=t+2.3}
   if(dist>4570&&seq===1){seq++;r.cue('bird');info(['有冇慢車道㗎？','借借！我買完豆腐先同你玩。','媽媽，今晚有豆腐食喇！'][part])}
   if(dist>end){dist=end;turn=.001;chosen=0;r.cue('horn',0,expected()*.64)}
   return false
  },
  render(g){
   const am=r.assets
   if(turn>0||part>=3){
    g.drawImage(am.turn12,0,-121,960,720)
    const e=part>=3?1:turn
    const xx=450+expected()*clamp((turn-.41)*1.95,0,1)*154
    if(e<1){
     // The cyclist disappears behind the two nearer walls, never on them.
     g.save();g.beginPath();g.rect(359,0,160,357);g.clip()
     ellipse(g,xx,330,43,5)
     neighbour(g,'vendor',xx,330,86,t,{face:expected(),walk:true,horn:true})
     g.restore()
    }
    const b=new Acting(1);b.shown=4;b.sector=4
    if(e<1){b.walk=true;b.bob=11*abs(sin(t*11));b.feet[0].lift=46*max(0,sin(t*13));b.feet[1].lift=46*max(0,-sin(t*13));b.swing=sin(t*13)}
    const yy=513-e*137,h=167-66*e
    ellipse(g,447,yy,h*.42,h*.1)
    drawKid(g,{x:447,y:yy},b,h,t,{carry:'empty',shoes:true})
    if(turn>=1){
     for(const s of [-1,1]){
      const hot=expected()===s&&(guide>0||t%3.4<.85)
      arrow(g,459+s*(154+(hot?9*sin(t*10):0)),302,s<0?PI:0,hot?1.55:.93)
     }
     if(guide>0)neighbour(g,'dog',452+expected()*119,365,53,t,{walk:true,face:expected()})
    }
    return
   }
   // The original pan is reconstructed from matching strips of frames 43–50s.
   const sheet=am.street12,side=am[small?'alley':'lane']
   const panels=part===0?[sheet,side,sheet,am.gate]:part===1?[side,sheet,am.estate,sheet]:[am.estate,side,sheet,am.estate]
   const sizes=panels.map(img=>img===sheet?img.width*.661:960),span=sizes.reduce((a,b)=>a+b,0)
   g.fillStyle='#c3cde8';g.fillRect(0,0,960,540)
   let left=-(dist%span)
   for(let j=0;left<960;j++){
    const p=j%panels.length,img=panels[p],w=sizes[p],zoom=img===sheet
    if(left+w>0){
     g.save()
     // Return along the opposite frontage on the next pass.
     const flip=(Math.floor(j/panels.length)+Math.floor(p/2))%2
     g.translate(left+(flip?w:0),0)
     if(flip)g.scale(-1,1)
     if(zoom){
      g.drawImage(img,0,-54,w+1,720*.661)
      g.drawImage(img,0,647,img.width,72,0,370,w+1,171)
     }else g.drawImage(img,0,0,w+1,572)
     g.restore()
     for(const xb of [left,left+w]){
      g.fillStyle='#545e64';g.fillRect(xb-10,0,21,336);g.fillStyle='#91a8a7';g.fillRect(xb-8,0,16,334);g.fillStyle='#b5cbbe';g.fillRect(xb-6,0,5,334)
      for(let p=0;p<3;p++){g.fillStyle='#e4c55b';g.fillRect(xb-9,268+p*20,19,9)}
     }
    }
    left+=w
   }
   const road=g.createLinearGradient(0,337,0,420);road.addColorStop(0,'#c7cfea00');road.addColorStop(1,'#c7cfea');g.fillStyle=road;g.fillRect(0,337,960,201)
   g.fillStyle='#f3edce'
   for(let i=-(dist%290);i<960;i+=290)g.fillRect(i,527,132,6)
   const roles=[]
   function add(y,fn){roles.push([y,fn])}
   const vx=658+58*sin(dist*.0028)+94*(part===1?sin(dist*.0021):0)
   add(329,()=>{
    ellipse(g,vx,329,111,16)
    neighbour(g,'vendor',vx,329,220,t,{walk:go&&!blocked,horn:honk>t})
    if(honk>t)arrow(g,vx+84,151,-.3,.74)
   })
   for(let i=0;i<beats[part].length;i++){
    const x=mid+beam(i)-dist
    if(x< -100||x>1040)continue
    const hole=gap(i),pair=laneY.filter(d=>d!==hole)
    for(let j=0;j<2;j++){
     const z=pair[j],kind=['pot','cone','crate','post','dog','aunt','lady'][(i*2+part*3+j)%7]
     const person=kind==='aunt'||kind==='lady',dog=kind==='dog'
     const kx=x+(j?1:-1)*(person?33:14),size=1+(z-417)*.001
     add(z,()=>{
      const w=(person?83:dog?73:62)*size
      g.save()
      // Foreground pedestrians must not hide the runner as he passes behind.
      if(z>y&&abs(kx-mid)<102)g.globalAlpha*=.42+.58*clamp((abs(kx-mid)-12)/90,0,1)
      ellipse(g,kx,z,w*.55,9)
      if(person||dog)neighbour(g,kind,kx,z,(person?195:62)*size,t,{face:kind==='aunt'&&!j?1:-1,react:x<480,walk:dog&&go&&!blocked})
      else prop(g,kind,kx,z,w)
      g.restore()
     })
    }
    if(x>185&&x<875){
     g.save();g.globalAlpha=guide>0?.99:.72;arrow(g,x-86,hole-8,0,.78+.12*sin(8*t));g.restore()
    }
   }
   add(y,()=>{
    const h=117+(y-352)*.185
    ellipse(g,mid,y,h*.40,h*.076)
    if(go&&!blocked)sprintCel(g,am.run12,mid,y,h,phase)
    else drawKid(g,{x:mid,y},a,h,t,{shoes:true,carry:'empty',mood:blocked?'wow':'impish',tilt:blocked?-.15:0})
   })
   roles.sort((a,b)=>a[0]-b[0]);for(const [,fn]of roles)fn()
  }
 }
 return m
}
