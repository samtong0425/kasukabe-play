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

// The alley cuts straight across. On the main road there is one corner.
// Steering, tapping the road and asking to follow the bike share one path.
const laneY=[352,417,487],mid=239,pace=284
const forkLength=580
export function chase(r,saved){
 const small=r.flags.road==='alley'
 const lengths=small?[1930]:[2040,1810]
 const obstacles=small?[[[970,0]]]:[[[690,2],[1530,0]],[[705,1],[1410,2]]]
 const total=lengths.reduce((a,b)=>a+b)+forkLength*(lengths.length-1)
 const last=lengths.length-1
 // V14 saves carry the old 3 x 7040 road checkpoints. Convert by fraction.
 const fresh=saved?.version===15
 const oldPart=Number.isInteger(saved?.part)?clamp(saved.part,0,3):0
 const oldDist=Number.isFinite(saved?.dist)?max(0,saved.dist):0
 const oldProgress=clamp((oldPart+oldDist/7040)/3,0,1)
 let part=fresh?min(last,oldPart):min(last,Math.floor(oldProgress*lengths.length))
 let dist=fresh?min(lengths[part],oldDist):lengths[part]*(oldProgress*lengths.length-part)
 let turn=part<last&&dist>=lengths[part]?1:0
 let y=fresh&&Number.isFinite(saved?.y)?clamp(saved.y,352,487):417
 let go=false,follow=false,aim=null,hit=0,phase=0,chosen=0,confirm=0
 let t=0,foot=0,note='',until=-1,honk=0,guide=0,waiting=0,blocked=false
 const a=new Acting(1)
 const stride={x:mid,y,vx:0,vy:0,speed:0,drive:0}
 const beam=i=>obstacles[part][i][0]
 const gap=i=>laneY[obstacles[part][i][1]]
 const near=()=>obstacles[part].findIndex(([x])=>x>dist-30)
 const expected=()=>1
 const cyclist=()=>small?min(1100,1240-dist*.42):644+58*sin(dist*.0028)+(part?0:136*max(0,1-dist/870))
 function info(msg,life=1.78){note=msg;until=t+life}
 function select(direction){
  if(turn<1)return
  if(direction!==expected()){
   guide=2.2;info('咦？小白望住另一邊喎。');chosen=0;confirm=0
  }else{
   r.cue('wheel');part++;turn=dist=hit=waiting=0;go=true;chosen=0;y=417
   aim=null;honk=0;guide=0;until=-1;blocked=false
  }
 }
 function touch(x,py){
  if(!Number.isFinite(x+py))return
  if(turn>=1){select(x<448?-1:1);return}
  if(turn>0)return
  if(x<mid-50){go=follow=false;aim=null;return}
  go=true
  follow=py<343&&abs(x-cyclist())<154
  aim=follow?null:clamp(py,352,487)
 }
 const m={
  get task(){
   if(turn>=1)return chosen?'鬆手轉彎，或點路口':'剛才單車往哪邊走？點路口'
   if(turn>0)return '留意單車轉彎的方向'
   if(blocked)return '上下移動，或按「讓路」穿過空位'
   if(!go)return small?'穿過後巷，向右推或按「帶路」':'向右推起跑，或點單車跟着走'
   if(follow)return '跟着單車，向左推可停步'
   if(part)return '快追上了，穿過前面的空位'
   return small?'沿着晾黃衫的後巷抄近路':'上下移動或點路上的空位'
  },
  get label(){return turn>=1?(chosen<0?'向左':chosen>0?'向右':'聽聲'):turn>0?'望清楚':blocked?'讓路':follow?'收步':!go&&small?'帶路':'追車'},
  get sub(){return until>t?note:''},
  get progress(){return min(1,((part?lengths[0]+forkLength:0)+dist+turn*forkLength)/total)},
  get target(){const i=near();return turn>=1?expected():i<0?417:gap(i)},
  get leg(){return part},
  get h(){return turn?167-66*turn:117+(y-352)*.185},
  get screenX(){return turn?447:mid},get screenY(){return turn?513-turn*137:y},
  get running(){return go&&!blocked&&!turn},
  get fork(){return turn>=1},get stopped(){return !go},get y(){return y},
  save(){return {version:15,part,dist,y}},
  tap:touch,drag(x,y){if(!turn)touch(x,y)},
  answer(){
   if(turn>=1){
    if(chosen)select(chosen)
    else{guide=3;chosen=expected();r.cue('bell',0,chosen*.64)}
    return
   }
   if(turn>0){guide=2;return}
   follow=go=blocked||!follow;aim=null
  },
  tick(dt,x=0,v=0){
   if(!(dt>0))return false
   t+=dt;hit=max(0,hit-dt);guide-=dt
   if(turn>=1){
    // Carry an existing direction into the preview. Release accepts, an
    // opposite input changes the preview. No need to re-flick at a fork.
    const dir=abs(x)>.35?Math.sign(x):0
    if(dir){
     if(chosen!==dir){confirm=0;chosen=dir}
     confirm+=dt
     if(confirm>.52)select(dir)
    }else if(chosen)select(chosen)
    else if(follow){confirm+=dt;if(confirm>.68)select(expected())}
    return false
   }
   if(turn>0){
    turn=min(1,turn+dt*pace/forkLength)
    if(turn===1){
     chosen=abs(x)>.35?Math.sign(x):0;guide=1.6;confirm=0
     r.cue('bell',0,.58)
    }
    return false
   }
   if(x>.14)go=true
   if(x<-.4){go=follow=false;aim=null}
   const priorY=y,i=near()
   if(abs(v)>.12){follow=false;aim=null;y+=dt*270*v}
   else if(follow&&i>=0)y+=clamp(gap(i)-y,-229*dt,229*dt)
   else if(aim!==null)y+=clamp(aim-y,-255*dt,255*dt)
   y=clamp(y,352,487)
   blocked=i>=0&&dist>=beam(i)-69&&dist<beam(i)+29&&abs(gap(i)-y)>33
   if(blocked){
    if(hit<=0&&go){r.cue('skid');hit=1.6}
    waiting+=dt
    if(waiting>1.1)guide=1
    // A straight run can be helped through a missed gap, without teleporting.
    if(go&&waiting>.8&&r.flags.support!==false&&abs(v)<.12)aim=gap(i)
   }else waiting=0
   if(!go||blocked){
    stride.vy=(y-priorY)/dt;stride.drive=stride.speed=abs(stride.vy)/.55;stride.y=y
    a.update(dt,stride,abs(y-priorY)/.55,117+(y-352)*.185,1)
    return false
   }
   const d=dt*pace,prev=dist
   dist=min(lengths[part],dist+d);phase+=d/217
   const h=Math.floor(phase*2)
   if(h!==foot){foot=h;r.sound(h%2?'runL':'runR')}
   if(prev<32&&dist>=32){
    if(small){info('嗰件黃衫……同我條褲一樣色！',2.3);r.cue('horn',0,.62);honk=t+2.28}
    else if(!part){info('紅色信箱！返嚟就靠你喇。',2.2);r.cue('wheel')}
   }
   if(!small&&!part&&prev<1470&&dist>=1470){r.cue('horn',0,.52);honk=t+2.28}
   if(small&&prev<995&&dist>=995)info('嘿！我行後巷仲快過你呀！')
   if(dist>=lengths[part]){
    if(part===last)return true
    turn=.001;chosen=0
   }
   return false
  },
  render(g){
   const am=r.assets
   if(turn>0){
    g.drawImage(am.turn12,0,-121,960,720)
    const e=turn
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
      const hot=chosen===s||(!chosen&&expected()===s&&(guide>0||t%3.4<.85))
      arrow(g,447+s*(154+(hot?9*sin(t*10):0)),302,s<0?PI:0,hot?1.55:.93,hot?'#ffce50':'#ffffde')
     }
     if(guide>0)neighbour(g,'dog',452+expected()*119,365,53,t,{walk:true,face:expected()})
    }
    return
   }
   // The original pan is reconstructed from matching strips of frames 43–50s.
   const sheet=am.street12,side=am[small?'alley':'lane']
   const panels=part?[am.estate,sheet,side]:small?[am.gate,side,sheet]:[side,sheet,am.gate]
   const sizes=panels.map(img=>img===sheet?img.width*.661:960),span=sizes.reduce((a,b)=>a+b,0)
   g.fillStyle='#c3cde8';g.fillRect(0,0,960,540)
   let left=-((dist+(small?510:0))%span)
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
     }else if(small&&img===side){
      // Leave the washing clear of the mobile controls at the top.
      g.fillStyle='#bfd3ca';g.fillRect(0,0,w+1,82)
      g.fillStyle='#728f8a';g.fillRect(0,63,w+1,12)
      g.fillStyle='#39484b';g.fillRect(0,72,w+1,5)
      g.drawImage(img,0,76,w+1,485)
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
   const vx=cyclist()
   add(329,()=>{
    ellipse(g,vx,329,111,16)
    neighbour(g,'vendor',vx,329,220,t,{walk:go&&!blocked,horn:honk>t})
    if(honk>t){
     g.save();g.translate(min(916,vx+61),151);g.strokeStyle='#6a4727';g.lineWidth=5
     g.beginPath()
     for(let j=-1;j<2;j++){g.moveTo(15,j*9);g.lineTo(29+sin(t*15)*4,j*19)}
     g.stroke();g.lineWidth=2.8;g.strokeStyle='#fff3ad';g.stroke();g.restore()
    }
   })
   for(let i=0;i<obstacles[part].length;i++){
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
