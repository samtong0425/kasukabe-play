// Compose each shot from the same registered actor, prop and room drawings.
// The low table is painted between the torso and both wrists during contact.
import {Acting,drawKid} from './shin.js'
import {drawTable} from './table.js'
import {drawBasin} from './basin.js'
import {drawMom} from './mom.js'
import {baby} from './endingC.js'
const standing=new Acting(1)
const clamp=x=>Math.min(1,Math.max(0,x))
function fade(start,end,t){
 const x=clamp((t-start)/(end-start))
 return x*x*(3-2*x)
}
function shadow(g,x,y,w,h,alpha=.23){
 g.fillStyle='rgba(68,42,26,'+alpha+')'
 g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill()
}
const tableOpts={withoutPaper:true,withoutTea:true}
function view(g,r,zoom,x,y){
 g.translate(480,270);g.scale(zoom,zoom);g.translate(-x,-y)
 g.drawImage(r.assets.bg,0,0,960,540)
}
export function renderLanding(g,r,t){
 view(g,r,1.92,410,302)
 const progress=clamp((t-.14)/.72)
 const release=clamp((t-.96)/.43)
 const hit=Math.max(0,t-.86)
 const ripple=.36*Math.sin(hit*14)*Math.exp(-3.6*hit)
 const glance=fade(1.18,1.49,t)
 const table=ctx=>{
  drawTable(ctx,r.t,tableOpts)
  shadow(ctx,440,385,41,6.5,.23*fade(.39,.86,t))
 }
 drawKid(g,{x:375,y:408},standing,210,r.t,{
  carry:'full',mood:t>1.34?'grin':'idle',chin:glance*.57,look:.43+.57*glance,
  slosh:r.water.level*(1-progress)+ripple,curd:ripple*.57,
  setDown:{x:440,y:359,w:100,progress,release,table}
 })
}
export function renderDelivery(g,r){
 // Once the bowl is down the eye line moves to Mum, then to the small hand.
 const choosing=r.step==='decide',t=choosing?4.88+r.age:r.age
 const glance=fade(.03,.22,t),chin=fade(.12,.57,t)*(1-fade(3.95,4.26,t))
 const notice=fade(3.91,4.29,t),toward=fade(4.18,4.65,t)
 const crawl=fade(1.08,4.02,t),reach=fade(3.88,4.73,t)
 const hug=choosing&&r.selection===1
 const lift=fade(.64,.96,t)*(1-fade(2.84,3.24,t))
 const mood=hug?'grin':notice>.45?'wow':t>1.86&&t<2.45?'smile':'grin'
 g.save()
 view(g,r,1.32,505,265)
 shadow(g,690,411,50,10)
 drawMom(g,690,411,282,r.t+22,{emotion:notice>.77?'wait':'happy',look:-1,glance:notice*5})
 const posture=choosing?(hug?'spread':'point'):lift>.01?'boast':''
 drawKid(g,{x:354,y:398},standing,186,r.t,{
  mood,gesture:posture,boast:.42+.58*lift,reach:.8,open:.8,
  look:.19+.81*glance,chin,tilt:-.1*chin+.26*notice,
  lean:8*toward,speaking:r.speaking('shin')
 })
 drawTable(g,r.t,tableOpts)
 shadow(g,440,385,42,7)
 drawBasin(g,440,359,100,{full:true,t:r.t,slosh:.045*Math.exp(-4*t)*Math.sin(t*14)})
 const bx=701-117*crawl,by=453-7*crawl
 shadow(g,bx,by,45,8)
 baby(g,bx,by,139,r.t,{face:-1,walk:crawl>0&&crawl<1,
  joy:hug,tilt:-.17*reach,reach,up:reach*(.93+.07*Math.sin(r.t*5))})
 if(choosing){
  const x=hug?604:478,y=hug?334:320
  g.translate(x,y);g.rotate(.11*Math.sin(t*5))
  const lines=new Path2D('M-1 -5L1 -16M7 -2L18 -13M12 4L23 3')
  for(const [color,width] of [['#fff9df',6],['#9e4125',2]]){
   g.strokeStyle=color;g.lineWidth=width;g.stroke(lines)
  }
 }
 g.restore()
}
