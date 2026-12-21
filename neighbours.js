// Registration: each cel is 300 units from floor to crown. Positive x faces right.
// The turnaround and sales poses use separate head drawings (246-C, 00:44 and 02:17).
import {shinPaint as paint} from './cels.js'
const {ink,black,mouth,pale}=paint
const tau=Math.PI*2, {sin,cos,PI}=Math
const cache=new Map()
function line(g,d,fill,w=1.35,c=ink){
 let p=cache.get(d)
 if(!p){p=new Path2D(d);if(cache.size<300&&!/\d\.\d\d\d/.test(d))cache.set(d,p)}
 if(fill){g.fillStyle=fill;g.fill(p)}
 if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke(p)}
}
function oval(g,x,y,a,b,f,w=0,t=0,c=ink){
 g.beginPath();g.ellipse(x,y,a,b,t,0,tau)
 if(f){g.fillStyle=f;g.fill()}
 if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}
}
function stroke(g,d,w,c=ink){line(g,d,null,w,c)}
function tube(g,d,w,f,b=1.3){stroke(g,d,w+2*b);stroke(g,d,w,f)}
function hand(g,x,y,color,angle=0,open=false){
 g.save();g.translate(x,y);g.rotate(angle)
 if(open){
  line(g,'M-4 -3 L-8 -7Q-10 -10 -8 -10L-3 -7L-3 -14Q-2 -17 0 -14L1 -8L3 -15Q5 -17 6 -15L5 -7L9 -12Q12 -13 11 -10L7 -4L11 -5Q14 -4 12 -2L5 3L2 6L-4 6Z',color,1.15)
 }else{
  line(g,'M-4 -2 Q-3 -6 1 -6 Q6 -6 6 -1 L5 3 Q3 7 -3 5 Q-6 4 -5 1 Q-8 -1 -4 -2Z',color,1.2)
  stroke(g,'M-5 -1 Q0 -4 0 -2 L-1 0',.9)
 }
 g.restore()
}
function drop(g,x,y,a=1){
 g.save();g.translate(x,y);g.scale(a,a)
 line(g,'M0 0Q-4 13 -4 17 C-5 24 4 24 4 18 Q4 13 0 0Z','#d9f5ef',0)
 g.restore()
}
function blink(t,period){return (t%period)<.095}
const tyre='#3b4146',steel='#96b2ae',enamel='#447975',bamboo='#c2af70',man='#ddaf92',jacket='#91bc90',slacks='#414445',navy='#1b2635'
function wheel(g,x,t){
 g.save();g.translate(x,245)
 oval(g,0,0,51,51,null,8.6,0,ink)
 oval(g,0,0,51,51,null,6.4,0,tyre)
 oval(g,0,0,46.5,46.5,null,2,0,steel)
 g.rotate(t)
 g.beginPath()
 for(let i=0;i<9;i++){
  const X=46*cos(PI*i/9),Y=46*sin(PI*i/9)
  g.moveTo(X,Y);g.lineTo(-X,-Y)
 }
 g.lineWidth=1.15;g.strokeStyle='#475c65';g.stroke()
 stroke(g,'M43 0L46 0',2)
 oval(g,0,0,5,5,steel,1.7)
 g.restore()
}
function carrier(g){
 // Bamboo cooler, two leather luggage straps, tied-on cotton towel.
 line(g,'M-141 105 L-58 104 L-58 179 L-140 180Z',bamboo)
 line(g,'M-140 108L-59 107L-59 133L-140 134Z','#cabd82',0)
 line(g,'M-142 101L-56 100L-56 108L-142 109ZM-141 131L-56 130L-56 137L-141 138Z','#d9d9a5')
 stroke(g,'M-125 102L-124 178M-74 102L-73 178',3.5)
 line(g,'M-145 181L-42 180L-38 184L-145 185Z',steel)
 line(g,'M-59 175Q-57 160 -46 141Q-44 136 -37 140L-30 145Q-23 152 -34 181L-48 182L-54 178Z',pale)
 stroke(g,'M-53 168Q-49 153 -41 144M-41 179L-38 165',1,'#61796f')
}
function cycle(g,t,ride){
 wheel(g,-84,t);wheel(g,84,t)
 // Rear mudguard, step-through tubes, fork, chaincase and stand.
 tube(g,'M-144 236C-132 161 -31 168 -24 241 M24 234C34 171 131 164 145 227',6,enamel)
 tube(g,'M-84 245L-23 204L64 178M-84 245L-22 241L69 194M-29 171L-15 245M63 144Q70 226 84 245',5.7,enamel)
 tube(g,'M62 163L60 126L35 118',4,steel)
 line(g,'M-14 225L-85 235Q-100 239 -90 253L-15 262C11 262 9 225 -14 225Z','#4c8685')
 oval(g,-84,245,5,5,steel,1.4)
 oval(g,-14,243,7.5,7.5,'#739891',1.3)
 tube(g,'M-110 184 L-84 245',3.2,steel)
 tube(g,ride?'M-84 245 L-129 257L-141 257':'M-84 245 L-110 298L-120 298',3,steel)
 line(g,'M-49 176Q-49 169 -43 169L-15 174Q-7 174 -9 181L-41 184Q-49 185 -49 176Z',navy)
 // Empty wire basket. Its open top and the front hub stay visible at game scale.
 stroke(g,'M70 132L145 132L139 178L75 178Z M73 151L142 151 M71 136L143 136',1.8,navy)
 stroke(g,'M71 131L63 135M76 177L66 179M79 178L84 245L132 178',1.5,navy)
 for(let i=0;i<8;i++)stroke(g,'M'+(78+8*i)+' 135L'+(81+7.5*i)+' 178',1.1,navy)
 stroke(g,'M39 119L24 115',7,navy)
 oval(g,63,127,5,4,steel,1.3)
 oval(g,84,245,4,4,steel,1)
 carrier(g)
}
function pedal(g,t,near,ride){
 const a=t+(near?0:PI),rx=-14+22*cos(a),ry=243+22*sin(a)
 const footDown=!ride&&near, x=footDown?-35:rx-4, y=footDown?292:ry-7
 // Two rigid links, crank registered under the ball of the foot.
 const dx=x+23, dy=y-161, l=Math.max(.01,Math.hypot(dx,dy))
 const projection=(l*l+62*62-70*70)/(2*l)
 const bend=Math.sqrt(Math.max(0,62*62-projection*projection))
 const kx=-23+(dx*projection+dy*bend)/l,ky=161+(dy*projection-dx*bend)/l
 tube(g,`M-14 243L${rx} ${ry}`,3.3,steel)
 stroke(g,`M${rx-9} ${ry+2}h18`,4.5,navy)
 g.save();g.translate(x,y);g.rotate(footDown?0:-.15*cos(a))
 line(g,'M-11 -13L8 -12L7 -4Q23 -1 20 5L-10 7Z',navy)
 stroke(g,'M-8 4L18 3',1.4,steel)
 g.restore()
 const c=near?slacks:'#303034'
 line(g,`M-41 145 Q-46 161 -35 173 L${kx-11} ${ky+6} L${x-11} ${y-8}L${x+9} ${y-5} L${kx+10} ${ky+12} Q${kx+20} ${ky-4} ${kx+7} ${ky-10}L-7 138Z`,c)
 stroke(g,`M${kx-11} ${ky+6}l9 -3m-9 3l8 4`,1.05)
}
function cap(g,front){
 const grey='#7ca6a0',mint='#a6cfc5'
 if(front){
  line(g,'M-21 23 L-18 4Q-1 -4 22 4L23 24Z',grey)
  line(g,'M-8 20Q-10 5 1 1Q21 1 23 4L23 20Z',mint,1)
  line(g,'M-20 23Q-7 16 23 19Q35 20 47 28Q29 23 -2 25Z',grey)
 }else{
  line(g,'M-17 27L-18 9Q-7 1 11 0Q16 0 21 18Z',grey)
  line(g,'M4 20Q1 4 12 2Q16 1 21 17Z',mint,1)
  line(g,'M-7 23Q13 14 47 13Q40 15 21 21Z',grey,1.1)
 }
}
function hawker(g,t,o,playing){
 g.save();g.translate(12,o.walk?2:4)
 if(o.react||!o.walk){
  g.rotate(o.talk ? 0.064*sin(t*8):.04*sin(t*2))
  line(g,'M-19 52Q-27 44 -22 39Q-26 34 -22 32Q-27 28 -18 19L1 13L0 44Z','#221910')
  line(g,'M-16 36Q-22 27 -25 43Q-25 51 -16 47L-13 63Q1 81 9 75Q21 63 24 17L-13 19Z',man)
  stroke(g,'M-12 34Q-3 25 0 34M8 34Q16 24 19 32M5 42L7 54L2 49M-10 56L-5 46',1.05)
  stroke(g,'M-12 31Q-8 23 -2 26M8 29Q16 21 18 26',1.35)
  if(o.react&&!blink(t+.2,3.2)){
   oval(g,-4,39,2.1,2.8,black);oval(g,12,39,2,2.7,black)
  }else stroke(g,'M-9 38Q-5 37 -2 39M9 39Q12 37 16 38',1.7)
  stroke(g,'M-2 56l-1 4M1 56l0 3M4 55v3M7 56l1 3M10 56l2 3',1)
  if(o.talk||o.react)oval(g,4,64,5,o.react?6:2.6+1.6*sin(t*22),mouth,1.1)
  else stroke(g,'M0 62Q3 65 8 62',1)
  cap(g,true)
 }else{
  line(g,'M-17 26Q-22 34 -17 35Q-20 42 -14 43Q-16 48 -8 49L-8 56Q-2 58 6 42L5 17Z','#221910')
  line(g,'M1 49Q-10 57 -7 41Q-5 34 1 40L1 31L5 20L22 18L23 38Q31 49 25 47L24 46Q26 69 18 76L8 70Z',man)
  stroke(g,'M11 64Q13 54 18 49 M13 33Q17 25 20 37 M13 29Q16 19 21 27M11 25L10 30M20 51L19 55M23 51L22 56M25 52L25 55',1.1)
  if(!blink(t+.25,2.6))oval(g,21,39,1.3,1.8,black)
  stroke(g,'M16 38L20 39',1)
  if(playing)oval(g,24,59,2,1.6,mouth,.9)
  else stroke(g,'M20 60L24 59',1)
  cap(g,false)
 }
 g.restore()
}
function brass(g,x,y,angle){
 g.save();g.translate(x,y);g.rotate(angle)
 line(g,'M0 -2Q37 0 55 -15L57 12Q37 2 0 2Z','#c29d44',1.15)
 oval(g,56,-2,3.5,14,'#947037',1.25,-.12)
 oval(g,56,-2,2,11,'#8b542b',0,-.12)
 stroke(g,'M23 -1Q36 -2 51 -10',1.7,'#f9e99c')
 line(g,'M0 -3H6L6 3H0Z','#ede4af',1)
 oval(g,28,-6,3,3,null,1.7,0,'#82611b')
 g.restore()
}
function vendor(g,t,o){
 const ride=o.walk,theta=ride?7.1*t:1.28
 const playing=ride&&(o.horn??(t%3.6<2.2))&&!o.react
 pedal(g,theta,false,ride);cycle(g,ride?10.2*t:0,ride);pedal(g,theta,true,ride)
 const lift=ride?1.5*sin(2*theta):1.2*sin(t*2.1)
 // The hand remains on the grip as the shoulder rolls.
 tube(g,'M6 90L17 126L33 117',10.7,man)
 hand(g,34,117,man,-.2)
 g.save();g.translate(0,lift)
 line(g,'M-39 142Q-34 109 -21 86Q-11 67 4 66L19 69Q25 78 9 122L-9 155Q-20 147 -39 142Z',jacket)
 line(g,'M-4 67L10 47L23 47L18 88L13 76Z',man)
 stroke(g,'M-3 68L13 76L18 92L23 82M-30 134l14 -10',1.15)
 hawker(g,t,o,playing)
 // Moving arm articulates at elbow. Reach opens toward the customer, never through the basket.
 const hX=playing?53:ride?51:70,hY=playing?56:ride?91:o.talk?96+3*sin(t*9):105
 const ex=playing?15:ride?9:21,ey=playing?99:ride?119:117
 tube(g,`M-9 90L${ex} ${ey}L${hX-3} ${hY+1}`,11.2,man)
 line(g,playing?'M0 74 Q-13 63 -25 86L-5 104L9 87':'M2 74 Q-18 64 -24 98L1 103L6 86',jacket)
 if(ride){
  brass(g,playing?36:35,playing?61:99,playing?-.35:-.4)
  hand(g,hX,hY,man,.73)
 }else hand(g,hX,hY,man,1.26,true)
 g.restore()
}

const school='#27315a',sweater='#72c9ba',skin='#e8bb9c',tan='#ba8965',hair='#40141c',dress='#4742b1'
function kidLegs(g,t,o,girl){
 for(const side of [1,-1]){
  const phase=t*9.2+(side===1?0:PI)
  const x=side*23+(o.walk?33*sin(phase):0),lift=o.walk?18*Math.max(0,cos(phase)):0
  const y=296-lift
  const xx=side*24,dx=(x+xx)*.5+lift*.6
  line(g,`M${xx-14} 235L${xx+14} 235 L${dx+10} ${y-26} L${x+6} ${y-8}L${x-7} ${y-8}L${dx-8} ${y-22}Z`,girl?tan:skin,1.5)
  g.save();g.translate(x,y);g.rotate(lift*-0.024)
  line(g,'M-8 -18Q-1 -17 7 -18L7 -5L0 1L-6 -5Z',pale,1.4)
  line(g,'M-8 -9L0 -1L10 -6Q23 -12 21 -7L-4 4L-12 4Z',school,1.3)
  g.restore()
 }
}
function bag(g,x,y,girl,a){
 g.save();g.translate(x,y);g.rotate(a)
 line(g,'M-28 18L26 16L29 18L28 61L-29 62Z',girl?'#df3f8e':'#4565b7',1.65)
 stroke(g,'M-11 22L-6 0L5 0L11 21 M26 17L24 59L28 61',1.6)
 oval(g,-11,21,2,2,ink);oval(g,11,21,2,2,ink)
 g.restore()
}
function boyFace(g,t,o){
 g.save();g.translate(0,146);g.rotate(o.react?-.14:.035*sin(t*2.8));g.translate(0,-146)
 line(g,'M-77 102Q-98 69 -116 48L-42 38L-9 0Q10 -8 57 60L91 38L78 65L109 47Q82 101 67 95L-64 136Z',school,1.7)
 line(g,'M-64 126Q-83 95 -88 125L-92 147Q-95 164 -85 160L-64 152Q-12 157 52 171C89 179 94 111 62 111L66 94Q21 80 -41 50Q-56 74 -64 126Z',skin,1.65)
 stroke(g,o.react?'M-53 65Q-42 36 -25 68L-11 76M9 69Q34 23 48 62':'M-49 82Q-23 27 0 76 M15 70Q29 24 53 62',1.45)
 stroke(g,'M-55 104Q-30 44 -9 94M11 95Q34 48 53 89',1.3)
 if(blink(t+.8,3.25)||(!o.react&&t%5>4.4)){
  stroke(g,'M-48 108Q-29 82 -9 107M13 101Q31 73 50 99',2.4)
 }else{
  line(g,'M-45 118C-45 90 -10 76 -6 108Q-6 122 -35 125Q-46 128 -45 118Z',black,1.1)
  line(g,'M9 107C17 82 39 73 44 101Q43 117 18 118Q7 118 9 107Z',black,1)
 }
 stroke(g,'M21 127L34 133',1.4)
 if(o.react){
  oval(g,44,149,31,20,mouth,1.6,.34)
  drop(g,-66,55,1.36)
  stroke(g,'M-4 61L-5 76M1 65L1 79M7 62L5 75',1.3,'#b67867')
 }else if(o.talk||t%5>4.4){
  g.save();g.translate(50,151);g.scale(1,o.talk ? 0.75+.31*sin(t*24):1)
  line(g,'M-15 -5Q-10 -12 1 -2Q14 -16 17 -8Q17 7 6 10Q-7 12 -15 -5Z',mouth,1.3)
  g.restore()
 }else stroke(g,'M37 148Q53 168 65 143',1.85)
 stroke(g,'M-53 128l-7 6M-46 129l-8 6M-40 130l-6 5M58 122l-7 6M64 122l-7 6',1.6,'#d98778')
 g.restore()
}
function girlFace(g,t,o){
 g.save();g.translate(0,140);g.rotate(o.react ? 0.065:.018*cos(t*3));g.translate(0,-140)
 line(g,'M-80 40L89 53L88 165L-91 172Z',hair,1.6)
 line(g,'M-61 28L73 27L91 128Q90 169 61 167L-56 164Q-84 165 -82 136Z',tan,1.7)
 line(g,'M-76 174L-87 151L-85 174L-92 159L-91 180L-101 161L-101 174L-107 99L-93 17Q-90 1 -78 2 Q-15 15 65 0Q84 -4 86 18L98 102L89 174L83 160L80 174L75 161L71 174L69 161L64 174L61 160L56 170L72 118L59 135L71 91L67 39L56 59L55 39L45 57L42 38L33 56L30 38L21 55L18 37L10 55L5 36L-1 50L-7 36L-16 55L-21 35L-28 53L-35 34L-43 53L-49 36L-56 54L-63 38L-69 94L-63 135L-76 119L-66 171L-75 157Z',hair,1.5)
 stroke(g,'M-57 70Q-34 23 -14 62M7 63Q32 18 54 66 M-55 89Q-34 49 -10 90M11 91Q40 47 56 90',1.4)
 if(blink(t+.1,3.8))stroke(g,'M-53 104Q-36 115 -12 104M13 104Q34 117 56 103',2.8)
 else{
  line(g,'M-58 105C-52 73 -17 69 -14 101Q-10 119 -34 119Q-58 119 -58 105Z',black,1)
  line(g,'M8 106C14 76 46 73 52 106Q54 122 30 122Q9 122 8 106Z',black,1)
 }
 if(o.react||o.talk)oval(g,28,148,7,o.react?8:7+4*sin(23*t),mouth,1.3,-.42)
 else stroke(g,'M13 149Q21 167 35 144',1.55)
 if(o.react)drop(g,-87,83,1.5)
 g.restore()
}
function pumpkin(g,t,o){
 g.save();g.translate(56,178);g.rotate(o.react?-.12:.032*sin(t*2.8))
 line(g,'M-9 -46L-14 -68L-4 -71L4 -65L1 -48Z','#a3a15a')
 for(let k=-2;k<=2;k++){
  const c=k===0?'#627e40':k%2?'#3e623a':'#537543'
  oval(g,k*17,0,24-Math.abs(k),52-Math.abs(k)*4,c,1.5,-k*.12)
  stroke(g,`M${k*17-7} -22l3 -8l4 1l2 11 M${k*17+2} 14l6 -3l-2 13`,4,'#a2ac59')
 }
 g.restore()
 tube(g,'M-60 194L-48 223L26 201',10,skin)
 line(g,'M-69 164L-75 206L-41 205L-41 181',sweater,1.5)
 hand(g,29,199,skin,.71,true);hand(g,105,188,skin,-.55,true)
}
function child(g,t,o,girl){
 const colour=girl?dress:sweater,flesh=girl?tan:skin
 const step=o.walk?sin(t*9.2):0
 kidLegs(g,t,o,girl)
 g.save();g.translate(0,o.walk?-4*Math.abs(step):1.1*sin(3*t))
 const palm=61+step*23
 if(girl||!o.pumpkin){
  tube(g,`M47 176L55 206L${palm} 230`,10,flesh)
  hand(g,palm,230,flesh,PI,o.react)
 }
 if(!girl)line(g,'M-62 222L64 222L65 261Q18 258 4 265L-62 262Z','#df9f55',1.6)
 line(g,girl?'M-62 156L51 151L64 198L57 200L66 256L-67 256L-57 203L-71 203Z':'M-53 130L59 142L65 194L58 193L64 233Q15 231 -61 235L-61 191L-70 194Z',colour,1.55)
 line(g,'M-19 150L4 181L23 163L37 182L50 155Z',pale,1.35)
 if(!o.pumpkin){
  const swing=-step*19+sin(t*2)*2,handX=-61+swing
  tube(g,`M-58 186Q-57 207 ${handX} 232`,10,flesh)
  line(g,'M-69 155L-73 198L-37 199L-37 177',colour,1.55)
  bag(g,handX,233,girl,-.035-.18*step+.025*sin(t*3))
  hand(g,handX,232,flesh)
 }
 if(girl)girlFace(g,t,o)
 else boyFace(g,t,o)
 if(!girl&&o.pumpkin)pumpkin(g,t,o)
 g.restore()
}

// Two customers from the queue. One carries a bowl in both hands, the other a cloth tote.
function adultFace(g,t,o,aunt){
 const flesh=aunt?'#e7c1a5':'#e9ceae',colour=aunt?'#301a24':'#643828'
 g.save();g.translate(5,59);g.rotate(o.react?-.08:.035*sin(t*3.7));g.translate(-5,-59)
 if(aunt){
  line(g,'M-23 48Q-46 34 -33 21Q-36 4 -15 8Q-10 -3 3 4Q18 -3 26 13Q35 15 31 31L18 43L-8 63Z',colour)
  line(g,'M-6 44C-21 26 -27 54 -10 56Q11 77 27 56Q33 46 22 34L21 22Q4 21 -3 34Z',flesh)
  stroke(g,'M-13 45Q-17 42 -14 49 M1 33Q5 27 10 30 M15 29Q20 24 22 29M16 42L20 46L15 46',1.1)
  if(blink(t+.3,3.4))stroke(g,'M3 39q4 3 8 0M16 39q4 3 7 0',1.4)
  else for(const x of [7,19]){
   oval(g,x,38,4,4.7,black)
   oval(g,x+1,38,1.6,2,pale)
  }
  if(o.talk||o.react)oval(g,12,55,5,4+2.7*sin(t*21),mouth,1.2)
  else stroke(g,'M4 51Q11 58 19 51',1.2)
 }else{
  line(g,'M-13 42Q-29 29 -23 15Q-31 10 -25 4C-21 -1 -13 -1 -12 7Q16 -6 24 26L18 42Z',colour)
  line(g,'M-23 14Q-54 52 -37 94L-30 86L-33 97Q-11 91 -21 58Q-28 34 -23 14Z',colour)
  line(g,'M-8 39Q-21 29 -18 47Q-17 53 -10 50L12 68Q18 69 21 50L28 47L20 41L18 22L6 32L9 19L-4 31L-5 24Z',flesh)
  stroke(g,'M-14 40L-12 46M-2 34Q4 29 8 34M13 32Q17 29 19 32',1)
  if(blink(t+.9,3.1))stroke(g,'M0 42Q6 45 9 40M13 40Q16 44 20 39',1.3)
  else for(const x of [5,17]){
   oval(g,x,40,3.6,5,black)
   oval(g,x+.8,40,1.6,2,pale)
  }
  if(o.talk||o.react)oval(g,13,55,3,4+1.7*sin(t*24),mouth,1.2)
  else stroke(g,'M6 52Q14 59 18 53',1.2)
 }
 if(o.react)drop(g,-20,24,.6)
 g.restore()
}
function women(g,t,o,aunt){
 if(aunt)t+=.69
 const flesh=aunt?'#e7c1a5':'#e9ceae',top=aunt?'#f0e78c':'#b2d67c',skirt=aunt?'#d29bbd':'#a8e3ca',shoe=aunt?'#8c3035':'#e8a046'
 for(const side of [1,-1]){
  const a=t*6.8+(side===1?PI:0)
  const x=side*12+(o.walk?32*sin(a):0),y=296-(o.walk?15*Math.max(0,cos(a)):0)
  line(g,`M${side*13-10} 176H${side*13+12}L${x+3} ${y-8}L${x+4} ${y-2}L${x-4} ${y}Z`,flesh)
  g.save();g.translate(x,y);g.rotate((y-296)*.021)
  line(g,'M-5 -8Q0 -1 5 -4L16 0Q18 3 14 3L-6 3Z',shoe)
  g.restore()
 }
 const swing=o.walk?sin(6.8*t)*18:0
 g.save();g.translate(0,o.walk?-Math.abs(swing)*.2:1.4*sin(2.2*t))
 tube(g,aunt?'M21 91L37 139L24 164':'M15 94L31 135L58 121',10,flesh)
 hand(g,aunt?24:59,aunt?163:120,flesh)
 line(g,aunt?'M-31 141L26 138Q43 159 41 215L-40 217Q-51 181 -31 141Z':'M-19 136L23 130Q39 157 36 206L-32 210Q-32 160 -19 136Z',skirt)
 stroke(g,'M-18 151L-22 198M17 150L21 168',.9,'#765d71')
 line(g,aunt?'M-31 142L-30 106L-37 107L-35 78Q-32 70 -14 68L8 69Q29 71 33 87L36 101L29 104Q41 116 29 129L32 148Q-5 154 -35 148Z':'M-24 142L-19 107L-32 106L-30 80Q-26 68 -9 68L6 67L24 72L33 96L24 101Q34 113 24 123L27 148L-27 150Z',top)
 line(g,'M-10 47L7 45L8 66L17 72L10 85L-15 69L-9 65Z',flesh)
 stroke(g,'M-6 143L-14 139M24 101L21 92',1)
 adultFace(g,t,o,aunt)
 if(aunt){
  const x=-31+swing
  tube(g,`M-27 97L-37 133L${x} 168`,10,flesh)
  g.save();g.translate(x,164);g.rotate(.05+sin(t*2)*.05-swing*.009)
  line(g,'M-21 27L19 26L22 62Q3 67 -20 62Z','#bf5957')
  stroke(g,'M-13 31Q1 -19 13 31',2.1,'#753834')
  line(g,'M-4 48Q-1 39 6 42L4 47L9 51L4 56L-3 55L-7 50Z','#edd6a3',0)
  g.restore()
  hand(g,x,168,flesh)
 }else{
  const p=sin(t*3)*2
  g.save();g.translate(0,p)
  line(g,'M8 114Q13 140 34 142Q59 142 64 114Z','#ee9141')
  oval(g,36,114,28,6,'#ffd48b',1.35)
  oval(g,46,127,6,3,'#fbebc9',0,-.48)
  tube(g,'M-21 99L-15 138L21 128',10.4,flesh)
  hand(g,19,127,flesh,.92)
  g.restore()
 }
 line(g,aunt?'M-35 81L-41 111L-18 115L-12 94':'M-30 83L-32 107L-10 106L-9 90',top)
 g.restore()
}

function dog(g,t,o){
 const fur='#f8f6e7'
 // Tail, alternating paws, body, collar, head, ears.
 g.save();g.translate(-112,187);g.rotate(.52*sin(t*(o.react?26:14)))
 line(g,'M-2 15C-66 11 -77 -33 -52 -42C-32 -50 -46 -23 11 -18Z',fur,3.6)
 g.restore()
 for(const s of [-1,1])for(const k of [-1,1]){
  const a=t*13.4+(s===k?PI:0)
  const x=s*68+(k*23)+(o.walk?32*sin(a):0),y=296-(o.walk?26*Math.max(0,cos(a)):0)
  line(g,`M${s*68+k*23-12} 202L${x-14} ${y-19}Q${x-17} ${y} ${x} ${y}L${x+21} ${y}Q${x+30} ${y-14} ${x+12} ${y-20}L${s*68+k*23+10} 207Z`,k===1?'#d0d2cb':fur,3.4)
 }
 g.save();g.translate(0,o.walk?-7*Math.abs(sin(t*13.4)):3*sin(3*t))
 line(g,'M-105 239C-176 201 -124 136 -56 141L55 135L127 157Q143 215 71 241Q7 269 -105 239Z',fur,3.6)
 line(g,'M27 153Q74 212 137 159L125 190Q60 230 21 166Z','#42649d',3.2)
 g.translate(82,126);g.rotate(o.react?-.19:.06*sin(t*3))
 line(g,'M-20 -69C22 -142 116 -107 119 -52C179 -8 126 77 27 64Q-73 72 -88 17Q-106 -58 -20 -69Z',fur,3.7)
 g.save();g.translate(-49,-47);g.rotate(.12*sin(t*6))
 line(g,'M7 0C-4 -28 -46 -32 -55 -9Q-95 22 -74 47Q-41 74 -21 26Q-5 13 0 3',fur,3.6)
 g.restore()
 line(g,'M82 -73C112 -82 145 -64 149 -34Q166 8 141 13Q118 23 117 -9Q104 -34 90 -42',fur,3.4)
 stroke(g,'M0 -52Q8 -81 24 -62M62 -62Q77 -81 85 -61',3.5)
 if(o.react||o.talk)oval(g,63,22,15,o.talk?14+6*sin(t*20):17,mouth,3)
 else stroke(g,'M45 18Q62 31 72 16',3.4)
 if(blink(t+.5,2.4))stroke(g,'M3 -31Q15 -19 25 -31M69 -32Q77 -23 87 -31',3.5)
 else{
  oval(g,14,-29,6,11,black)
  oval(g,78,-31,5,10,black)
 }
 oval(g,57,0,22,12,black,0,-.22)
 g.restore()
}

// Couple at the outdoor café. In the seated drawing hands meet at (141,159).
function dateHead(g,t,o,isMan,flesh){
 const colour=isMan?'#452b33':'#701825'
 g.save();g.translate(-3,55);g.rotate(o.react?-.18:.024*sin(t*2.4));g.translate(3,-55)
 if(isMan){
  line(g,'M-23 40Q-40 26 -36 19L-11 1Q-7 -1 6 7L25 10L33 36L18 37L-16 52Z',colour)
  line(g,'M-9 45Q-17 51 -18 44Q-20 35 -11 34L-9 38L7 22L6 31L18 15L28 29L23 37L24 53L22 54L25 73L2 57L1 50',flesh)
  stroke(g,'M7 32Q15 28 18 31M15 34L13 36 M9 39Q14 39 21 38M21 62L23 63',1.1)
  if(o.react)oval(g,16,37,2.3,3.4,black)
 }else{
  line(g,'M-14 52L-35 48L-31 11Q-30 5 -4 7Q2 -3 21 1L30 31Q34 47 33 52L18 49Z',colour)
  line(g,'M-12 40Q-11 30 -6 34L-4 38L8 17L6 10L24 12Q17 19 22 27L14 39L24 51L20 52L23 65L-1 49Q-10 51 -12 40Z',flesh)
  stroke(g,'M3 26Q9 17 16 30M4 33Q11 24 14 35M3 32L14 36M17 56L20 55',1.1)
  if(o.react)oval(g,11,34,3.2,4.5,black)
  else stroke(g,'M10 34L10 37',2.5)
 }
 if(o.react||o.talk)oval(g,18,isMan?61:56,3,o.react?4.1:2+1.5*sin(21*t),mouth,1.1)
 else {
  oval(g,7,44,8,3,'#e39484')
  stroke(g,'M3 42l-2 4M8 42l-2 4M13 42l-2 4',.8,'#bd6c66')
 }
 if(o.react)drop(g,-18,19,.73)
 g.restore()
}
function date(g,t,o,isMan){
 const flesh=isMan?'#e6b799':'#e6d3b4',base=isMan?'#e2e9bb':'#537ec2',lime='#a2df65'
 if(isMan)t+=.63
 const seated=o.seated,lean=seated&&!o.react?1:0
 if(seated){
  if(o.chair!==false){
   tube(g,'M-37 137L-36 198L-48 298M28 200L35 298',4,pale)
   line(g,'M-54 130Q-40 109 -26 128L-23 161Q-36 170 -49 160Z M-50 198L33 198Q39 200 36 206L-49 207Z','#d4efe3')
  }
  if(o.table){
   line(g,'M135 162L148 162L150 286L179 289Q194 301 142 300Q82 300 104 289L133 285Z','#83989e')
   line(g,'M36 158Q138 145 246 158L246 167Q151 191 36 167Z','#bac5a9')
   oval(g,141,158,106,14,'#e9e7c8',1.45)
   oval(g,141,152,15,3,'#838780',1.2)
   line(g,'M129 121H153L148 147Q142 154 134 147Z','#9c5946')
   line(g,'M129 121H153L152 127H130Z','#dca067')
   stroke(g,'M134 125L119 100L112 100 M148 125L163 100L170 100',2.3,'#443236')
   stroke(g,'M132 129L134 138',1.8,pale)
  }
  for(const offset of [11,-3]){
   g.save();g.translate(offset,0)
   line(g,'M-18 159 Q19 161 76 176Q90 179 85 196L74 289L61 291L61 201L-5 199Q-27 198 -18 159Z',isMan?base:flesh)
   line(g,'M62 286L74 286Q92 292 92 299L59 299Z',isMan?'#65413d':'#a43455')
   g.restore()
  }
  line(g,'M-23 150L21 151L20 167L41 169L39 202L-18 201Q-31 198 -23 150Z',base)
  stroke(g,'M15 187L19 168L25 180',1)
 }else{
  for(const side of [1,-1]){
   g.save();g.translate(side*13,0)
   line(g,'M-13 176L13 171L8 289L-6 290Z',isMan?base:flesh)
   line(g,'M-6 286L8 285Q25 294 24 299L-8 299Z','#64433c')
   g.restore()
  }
  line(g,'M-24 141H22L31 206L-31 206Z',base)
 }
 g.save();g.translate(0,1.4*sin(t*1.8));g.translate(0,144);g.rotate(lean*.24);g.translate(0,-144)
 tube(g,'M19 92L32 123L15 141',11,flesh)
 line(g,'M-29 161 Q-34 100 -18 73 Q-4 58 18 72L31 103L22 105Q24 117 17 123L26 165 Q-14 174 -29 161Z',lime)
 line(g,'M-11 45L5 42L13 68L5 79L-13 68Z',flesh)
 dateHead(g,t,o,isMan,flesh)
 g.restore()
 if(seated){
  const x=lean?15:-8,y=lean?162:151
  line(g,`M${x-6} 105L${x+9} 103L46 ${y-5}L132 155L136 162L42 ${y+10}Q39 ${y+10} 36 ${y+6}Z`,flesh)
  hand(g,137,158,flesh,1.2)
 }else{
  tube(g,'M-16 101L-31 142L-22 169',11,flesh)
  hand(g,-22,169,flesh)
 }
 g.save();g.translate(0,1.4*sin(t*1.8));g.translate(0,144);g.rotate(lean*.24);g.translate(0,-144)
 line(g,'M-7 71Q-14 69 -22 87L-29 112L11 116L5 91',lime)
 g.restore()
}
function runner(g,t,o){
 const v=(o.variant||0)%3
 const colour=['#231921','#663728','#4a2620'][v],flesh='#e9d3ac',gym='#d5f4dd',stripe='#6fb588'
 const a=o.walk?t*11.4+v*2.13:0
 const move=o.walk?1:0,hop=move*6*sin(a)**2
 function arm(side){
  const x=-10+side*9,y=94-hop
  const swing=move*side*sin(a)
  const ex=x-10+swing*29,ey=y+40-Math.abs(swing)*5,wx=ex+29+6*cos(swing),wy=ey-7-swing*28
  tube(g,`M${x} ${y}L${ex} ${ey}L${wx} ${wy}`,10.5,flesh)
  hand(g,wx,wy,flesh,1.3)
 }
 for(const s of [1,-1]){
  const theta=a+(s>0?PI:0),swing=move*sin(theta),lift=move*Math.max(0,cos(theta))
  const hx=9*s-6,hy=158-hop
  const kx=hx+swing*40+14+lift*9,ky=hy+60-23*Math.max(0,swing)
  const x=hx+swing*50-lift*67,y=290-lift*44-Math.abs(swing)*12
  line(g,`M${hx-11} ${hy}L${hx+14} ${hy}L${kx+8} ${ky}Q${kx+9} ${ky+4} ${kx+6} ${ky+7}L${x+5} ${y}L${x-5} ${y}L${kx-9} ${ky+3}Z`,flesh)
  g.save();g.translate(x,y);g.rotate(lift*1.24-swing*.32)
  line(g,'M-6 -28L5 -28L5 2L-6 3Z',pale,1.1)
  stroke(g,'M-5 -24H4M-5 -21H4',1.3,stripe)
  line(g,'M-8 -2L5 -5L20 4 Q25 11 9 9L-11 9Z','#a5c0b4',1.2)
  stroke(g,'M-9 6L17 7',1.2,pale)
  g.restore()
 }
 arm(1)
 g.save();g.translate(0,-hop)
 line(g,'M-27 143L13 140L21 170Q8 164 -4 177L-31 172Z',school)
 stroke(g,'M-17 146L-21 173',3,stripe)
 line(g,'M-26 143Q-18 80 -8 72L10 67Q22 70 21 101Q27 111 16 118L16 148Z',gym)
 line(g,'M-2 50L13 43L13 72L6 75L-4 70Z',flesh)
 if(v===2)line(g,`M-11 25Q-29 5 -48 ${30+4*sin(a)}Q-24 21 -23 44Z`,colour)
 line(g,'M-3 57Q-27 60 -21 25Q-16 2 4 6Q21 -2 33 15Q46 15 44 21Q42 27 25 31L17 53Z',colour)
 line(g,'M6 44Q-4 41 -3 54Q-2 61 9 56L31 72L31 53L35 51L29 35L27 21L18 27L17 24Z',flesh)
 stroke(g,'M18 32Q23 27 27 29M22 36L26 35 M30 62L27 62',1.15)
 if(o.react||o.talk)oval(g,29,63,3,4+1.8*sin(20*t),mouth,1.15)
 if(v===1)drop(g,-9,37,.64)
 g.restore()
 arm(-1)
 g.save();g.translate(-8,84-hop);g.rotate(-sin(a)*.58*move)
 line(g,'M6 -7Q-12 -13 -19 13L-19 25L8 28L11 9',gym)
 stroke(g,'M-17 21L8 24',3,stripe)
 g.restore()
}

const actors={
 vendor, dog, runner,
 kazama:(g,t,o)=>child(g,t,o,false),
 girl:(g,t,o)=>child(g,t,o,true),
 aunt:(g,t,o)=>women(g,t,o,true),
 lady:(g,t,o)=>women(g,t,o,false),
 man:(g,t,o)=>date(g,t,o,true),
 date:(g,t,o)=>date(g,t,o,false)
}
// Temporary gestures are orthogonal to travel. No shared clocks or per-actor state.
export function neighbour(g,kind,x,y,h,t,opts={}){
 const draw=actors[kind]
 if(!draw||!(h>0))return
 g.save()
 g.lineJoin='round';g.lineCap='round'
 g.translate(x,y);g.scale((opts.face<0?-1:1)*h/300,h/300);g.translate(0,-300)
 draw(g,t,opts)
 g.restore()
}

