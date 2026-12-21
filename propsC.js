// The bottom centre is the collision anchor. Paint cast shadows with the actors.
const ink='#3d2921',paths=new Map()
function brush(g,scale=1){
 g.lineJoin='round'; g.lineCap='round'
 function paint(p,colour,weight,pen){
  if(colour){g.fillStyle=colour;g.fill(p)}
  if(weight){g.lineWidth=weight*scale;g.strokeStyle=pen;g.stroke(p)}
 }
 function cel(d,c,w=2.2,pen=ink){
  let p=paths.get(d)
  if(!p){p=new Path2D(d);if(paths.size<256)paths.set(d,p)}
  paint(p,c,w,pen)
 }
 function oval(x,y,a,b,col,w=0,r=0,pen=ink){
  g.beginPath();g.ellipse(x,y,a,b,r,0,Math.PI*2)
  if(col){g.fillStyle=col;g.fill()}
  if(w){g.lineWidth=w*scale;g.strokeStyle=pen;g.stroke()}
 }
 return {cel,oval,line:(d,c=ink,w=1.55)=>cel(d,null,w,c)}
}
function crate(g,{cel,oval,line}){
 cel('M-49 -43L-35 -58L49 -54L40 -39Z','#ad5623')
 cel('M-43 -44L-34 -54L42 -51L35 -43Z','#653728',1.4)
 for(let i=0;i<3;i++){
  g.save();g.translate(-28+i*20,-44);g.rotate(-.36+i*.32)
  cel('M0 -4Q-20 -14 -12 -24Q-10 -26 -6 -23Q-6 -37 1 -33Q6 -31 6 -23Q13 -30 14 -23Q16 -14 0 -4Z',i===1?'#75ac40':'#44995c',1.9)
  line('M0 -7L1 -27 M1 -13L9 -20M0 -15L-8 -21','#275634',1.3)
  cel('M-6 -12Q-1 -15 5 -13Q12 -7 3 8L-1 15Q-14 -2 -6 -12Z','#ff922e',1.8)
  line('M-5 -6H-1 M2 -3H5','#a54026',1)
  g.restore()
 }
 for(const [x,y] of [[31,-49],[15,-42],[33,-38],[-23,-36],[-4,-37]]){
  oval(x,y,10,10,'#e64532',1.7)
  oval(x-4,y-4,2.5,1.6,'#ffcec0',0,-.5)
  g.save();g.translate(x,y);cel('M-6 -10L0 -10L1 -14L3 -10L7 -9L3 -8L1 -5L-1 -8Z','#4a8729',1.15);g.restore()
 }
 cel('M35 -32L47 -45L46 -12L34 -1Z','#c46728')
 cel('M-47 -34L35 -32L34 -1L-46 -4Z','#e58932')
 line('M-42 -33V-7M-33 -31V-8M-24 -31V-7M15 -30V-6M25 -31V-5M31 -30V-5 M40 -29V-9','#ae5227',1.65)
 cel('M-16 -26L9 -25L8 -18L-16 -19Z','#723b22',1.4)
 cel('M-49 -42L36 -39L49 -54L49 -45L36 -31L-49 -34Z','#ffae3d')
 line('M-46 -40L34 -37M36 -37V-32','#ffe292',1.9)
 line('M-44 -7L32 -4','#f5aa38')
}
function cone(g,{cel,line,oval}){
 cel('M-49 -19L-31 -34L36 -32L49 -17L48 -5L-48 -1Z','#323342',2.6)
 cel('M-49 -19L-33 -34L36 -32L49 -17L36 -12L-42 -9Z','#4f4c5c',2.2)
 cel('M-34 -24L-6 -131Q-5 -136 0 -136Q6 -136 7 -131L33 -24C33 -12 -34 -12 -34 -24Z','#ed452d',2.9)
 cel('M0 -134Q5 -135 6 -130L32 -25Q34 -20 15 -18L4 -114Z','#b32c2a',0)
 cel('M-17 -89Q0 -84 17 -89L22 -68Q0 -62 -22 -68Z','#fff7dd',1.8)
 cel('M10 -87L16 -88L21 -69L12 -67Z','#d6d8d5',0)
 cel('M-25 -55Q0 -49 25 -55L30 -36Q2 -29 -30 -36Z','#fff7dd',1.8)
 cel('M14 -52L24 -54L29 -37L16 -35Z','#d6d8d5',0)
 line('M-5 -119L-11 -95 M-18 -61L-17 -63','#ffb470',3.5)
 oval(0,-132,5,2,'#903124',1.2)
}
function pot(g,{cel,line,oval}){
 cel('M-33 -48L34 -47L24 -6Q1 4 -24 -6Z','#cc7447')
 cel('M-33 -48L30 -46L29 -41L-16 -39L-11 -4Q-22 -5 -24 -7Z','#a54c38',0)
 line('M22 -34L18 -14','#e89955',4)
 cel('M-38 -59Q0 -68 38 -59L36 -46Q-2 -37 -36 -45Z','#e3904f')
 oval(0,-58,38,7,'#f6b16c',1.8)
 oval(0,-58,32,4.5,'#573625')
 line('M-3 -57L-8 -97M-2 -58L22 -87M-3 -57L-22 -84','#36442d',3.4)
 for(const [x,y,a,s] of [[-3,-74,-.38,.96],[-8,-83,-1.09,.86],[0,-80,.78,1],[13,-71,1.25,.94],[-19,-70,-1.02,1.1],[5,-66,1.83,1.05],[-1,-58,-1.65,.95],[1,-61,.25,.9]]){
  g.save();g.translate(x,y);g.rotate(a);g.scale(s,s)
  cel('M0 0Q-14 -1 -12 -15Q-12 -24 0 -29Q14 -23 12 -10Q10 0 0 0',a>.1?'#4aa766':'#388f55',1.8)
  line('M0 1L0 -21M0 -5L-6 -13M0 -10L6 -16','#306239',1.65);g.restore()
 }
 for(const [x,y] of [[-8,-101],[22,-88],[-28,-82]]){
  g.save();g.translate(x,y)
  cel('M-4 -9Q-3 -19 5 -15Q9 -14 9 -9Q18 -10 16 -2Q15 2 11 3Q16 13 7 14Q3 15 0 11Q-6 17 -11 11Q-14 8 -11 4Q-20 1 -15 -7Q-10 -13 -4 -9Z','#f68a96',1.85)
  line('M-11 -5L-6 -4 M-7 7L-4 4M6 -5L8 -7','#ffdaba',2.6)
  oval(1,-1,4.6,4.3,'#ffd65c',1);g.restore()
 }
}
function stump(g,{cel,line,oval}){
 cel('M-46 -61Q-44 -40 -49 -14Q-42 -4 -17 -3L4 -1L32 -5L48 -14Q42 -42 45 -65Z','#b16f3a',2.3)
 cel('M-45 -58Q-44 -29 -47 -14L-34 -8L-34 -18L-26 -15L-24 -6L-13 -5L-15 -49L-27 -54Z','#885036',0)
 cel('M27 -54L31 -7L38 -10L37 -57Z','#d5954f',0)
 line('M-30 -48L-32 -33L-29 -29 M-9 -39L-10 -13M-7 -17L-9 -21M3 -5L1 -10L5 -22M13 -47L15 -38M39 -42L38 -25','#693c2d')
 oval(21,-23,5.5,7,'#875437',1.5,-.32)
 line('M22 -26L20 -23L22 -19','#6b412c')
 cel('M-46 -62C-50 -75 -34 -82 -8 -82C19 -84 46 -79 46 -65Q50 -50 24 -47Q-9 -39 -36 -50Q-46 -54 -46 -62Z','#fed78b')
 oval(-1,-63,36,13.5,null,1.4,.025,'#b97746')
 oval(-2,-63,23,8.5,null,1.5,.045,'#c9844d')
 oval(-2,-63,10,4,'#e8af68',1.3,0,'#c9844d')
 line('M-40 -72L-22 -66L-28 -66L-20 -61M26 -46L22 -55L21 -51L13 -57M13 -81L9 -75','#65422c',1.6)
}
function shoes(g,{cel,line,oval}){
 for(const [x,y,a] of [[-46,-21,-.12],[-25,-3,-.04]]){
  g.save();g.translate(x,y);g.rotate(a)
  cel('M1 -15Q-1 -6 3 -2Q31 3 56 1Q68 1 70 -6L69 -12Z','#fff1c5',2)
  cel('M0 -23Q1 -32 7 -32L22 -29L30 -35Q35 -35 38 -26Q42 -18 56 -18Q69 -18 70 -9Q68 -3 52 -4L7 -7Q-5 -7 0 -23Z','#f2b92b',2.15)
  cel('M2 -22Q8 -18 13 -21L10 -7L5 -8Q-1 -9 2 -22','#df8332',0)
  oval(14,-28,11,4,'#814736',1.6,.1)
  cel('M22 -25L30 -32L46 -22L38 -16Z','#ffe984',1.8)
  line('M51 -14Q59 -16 64 -12','#fff6b4',2.1)
  line('M2 -13L10 -13M16 -9L23 -18L27 -14L34 -17','#b76626',1.5);g.restore()
 }
}
function beach(g,{cel,line,oval}){
 oval(0,0,49,49,'#fff8d9',2.2)
 cel('M-39 -29Q-10 -38 9 -3Q27 -24 19 -45Q-12 -58 -39 -29Z','#ed5044',1.7)
 cel('M-48 9Q-43 39 -13 47Q-7 26 9 -3Q-20 -14 -48 9Z','#478bd4',1.7)
 cel('M9 -3Q34 -14 43 -23Q59 6 33 36Q34 12 9 -3Z','#4b90d3',1.7)
 cel('M9 -3Q7 29 12 47Q21 46 32 37Q31 17 9 -3Z','#e9574d',1.5)
 oval(9,-3,9,9,'#f6c44e',1.9)
 oval(-23,-29,8,4,'#fff6e6',0,-.68)
 oval(-32,-18,2,3,'#fff6e6')
}
function squash(g,{cel,line,oval}){
 cel('M-8 -31L-13 -47L-6 -50L2 -44L0 -31Z','#b8ab56',2.2)
 for(const [x,a,col] of [[-29,-.18,'#526e39'],[29,.18,'#537543'],[-16,-.08,'#45653d'],[16,.08,'#45653d'],[0,0,'#648348']]){
  g.save();g.translate(x,4);g.rotate(a)
  const h=42-Math.abs(x)*.16
  oval(0,0,19,h,col,1.9)
  cel('M-6 -27L-1 -32L1 -27L4 -29L3 -19L1 -21L-1 -14Z','#a4b560',0)
  line('M0 14L6 11L1 26M-5 3L-7 -3','#a6b15d',3.6);g.restore()
 }
}
const objects={crate,cone,pot,post:stump,shoes,ball:beach,pumpkin:squash}
export function prop(g,kind,x,y,width,t=0){
 const fn=objects[kind]
 if(!fn||width<=0)return
 g.save();g.translate(x,y)
 g.scale(width/100,width/100)
 if(kind==='ball'||kind==='pumpkin'){g.translate(0,kind==='ball'?-50:-47);g.rotate(t)}
 fn(g,brush(g,Math.max(.85,Math.min(1.48,Math.sqrt(57/width)))))
 g.restore()
}

export function bridge(g,t=0,shaking=false){
 g.save()
 const {cel,line,oval}=brush(g,.52)
 // Broken tarmac visible just beyond the temporary timbers.
 cel('M254 326L292 321L304 324L446 321L458 325L510 323L595 325L664 322L700 325L711 401L692 408L652 406L606 410L521 405L476 411L355 409L323 411L294 406L249 406Z','#45404a',2.2)
 cel('M270 325L300 323L302 327L405 324L415 327L560 325L657 326L686 324L692 336L273 339Z','#85634e',1)
 for(const x of [268,388,491,581,686]){
  g.save();g.translate(x,404)
  cel('M-10 -82L7 -83L10 2L9 5L-9 5L-11 1Z','#81543c',1.7);g.restore()
 }
 g.save()
 if(shaking)g.translate(1.3*Math.sin(44*t),1.35*Math.cos(55*t))
 for(let i=0;i<4;i++){
  g.save();g.translate(244-i,330+i*17);g.scale(1+i*.005,1)
  cel('M0 10L469 12L469 18L370 20L207 19L94 20L0 19Z','#7f5034',1.7)
  cel('M1 0L139 1L227 0L386 1L470 0L469 15L436 16L342 15L208 16L111 15L-1 16Z',['#c8925b','#edbd7a','#dfac69','#e7b76f'][i],2.1)
  line('M4 2L200 2 M210 2L372 3 M380 2L466 2','#ffe0a1',1.85)
  if(i%2)line('M0 7L43 9L28 9 M43 6L94 7L119 5L134 6 M193 12L217 10L237 12L247 11 M298 7L327 6M369 12L410 9L453 11 M470 5L455 6L464 8L447 9','#a46847',1.34)
  else line('M18 12L75 10M78 6L157 8L172 6L191 7M124 13L170 11M241 8L270 7L289 9L306 8M359 12L427 10M405 6L434 6M470 7L451 7L459 9L428 12','#a46847',1.55)
  for(const x of [24,145,247,335,442])oval(x,8.5,2.6,1.75,'#676061',1.25)
  g.save();g.translate([214,355,96,172][i],8)
  oval(0,0,14,3.4,null,1.15,.009,'#a36943');oval(-.3,-.3,7,1.9,'#a36943')
  g.restore();g.restore()
 }
 g.restore()
 // Rope at the front of the crossing hangs slack between safety cones.
 for(const x of [263,480]){
  g.save();g.translate(x,383)
  const rope='M0 0 Q98 32 217 0'
  line(rope,'#44332a',7);line(rope,'#ffce45',4)
  g.save();g.setLineDash([4.2,7.5]);line(rope,'#6c4833',3.2);g.restore()
  g.restore()
 }
 for(const x of [263,480,697])prop(g,'cone',x,414,26)
 if(shaking){
  const stroke=t*18%2<1
  line(stroke?'M234 346L230 353L234 362M229 341L224 353L228 364 M724 337L730 348L726 356 M730 335L735 348L732 358':'M233 362L228 371L232 378 M227 360L223 372L226 381M728 355L731 366L728 377 M734 353L737 365L734 375','#756252',2.7)
  for(let j=0;j<6;j++){
   const u=(t*2.4+j*.31)%1,x=[275,301,425,509,608,687][j]
   g.save();g.globalAlpha*=1-u;g.translate(x+Math.sin(j*4)*u*15,328-26*u)
   g.scale(.54+u,.54+u);cel('M-6 1Q-13 -5 -4 -6Q0 -14 5 -6Q11 -5 9 0Q9 4 3 3Q0 7 -6 1Z','#fff3c8',1.3,'#bb9268');g.restore()
  }
 }
 g.restore()
}
