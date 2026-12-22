// The three setups are separate cels. The rim, fingers and shoulder use shared
// registration points so a cut can also be sampled directly for the album.
import { shinPaint as s, misaePaint as m, wood } from './cels.js'
import { drawKidHead } from './shin.js'
import { drawMom } from './mom.js'
import { drawBasin } from './basin.js'

const ink = s.ink, yellow='#f2e66a', chestnut='#bd6e35', hairline='#743716'
const clamp=x=>Math.max(0,Math.min(1,x))
const fade=(a,b,t)=>{const q=clamp((t-a)/(b-a));return q*q*(3-2*q)}
const mix=(a,b,q)=>a+(b-a)*q
const cache=new Map()
function line(g,d,c,w=2.35,stroke=ink){
 let p=cache.get(d)
 if(!p){p=new Path2D(d);if(cache.size<180&&!/\.\d\d/.test(d))cache.set(d,p)}
 if(c){g.fillStyle=c;g.fill(p)}
 if(w){g.lineWidth=w;g.strokeStyle=stroke;g.stroke(p)}
}
function oval(g,x,y,rx,ry,c,r=0,w=0){
 g.beginPath();g.ellipse(x,y,rx,ry,r,0,2*Math.PI);g.fillStyle=c;g.fill()
 if(w){g.lineWidth=w;g.strokeStyle=ink;g.stroke()}
}
function pose(g,x,y,z=1,r=0){
 g.save();g.translate(x,y);g.rotate(r);g.scale(z,z)
 g.lineJoin='round';g.lineCap='round'
}
function limb(g,sx,sy,ex,ey,hx,hy,w,fill=s.skin){
 g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.lineTo(hx,hy)
 g.lineWidth=w+4.4;g.strokeStyle=ink;g.stroke()
 g.lineWidth=w;g.strokeStyle=fill;g.stroke()
}
function hand(g,x,y,z=1,r=0,open=false){
 pose(g,x,y,z,r)
 line(g,open?
 'M-6 -5 Q1 -10 8 -14 Q14 -16 11 -11 L8 -6 L21 -12 Q27 -13 24 -8 L17 -2 Q31 -6 30 -1 L17 4 Q25 7 22 10 L7 9 Q0 10 -6 5':
 'M-6 -6 Q-3 -12 4 -11 Q7 -15 11 -11 Q19 -14 20 -6 L20 0 C21 5 18 7 15 6 Q15 10 9 9 Q7 13 2 9 L-6 6',s.skin,2.1)
 if(!open)line(g,'M15 6L13 1 M9 9L7 4',null,1.5,s.detail)
 g.restore()
}
function curls(g){
 // The wave at her temple joins all three rolled locks.
 line(g,'M-86 -16 Q-88 -71 -34 -86 Q18 -109 68 -80 L62 -50 Q45 -45 29 -63 Q20 -46 -6 -49 Q-31 -53 -35 -69 Q-39 -49 -69 -45 L-78 -12Z',chestnut,2.1)
 line(g,'M-80 -50 L-70 -44 L-77 -38 L-72 -32 M-59 -68 L-64 -58 Q-47 -41 -35 -69 Q-44 -62 -43 -72 Q-42 -84 -32 -81 M-26 -57 Q-7 -76 1 -67 Q10 -59 -5 -55 M10 -64 Q17 -80 29 -63',null,1.6,hairline)
}
function flower(g,t,tilt,joy,blink,focus){
 pose(g,0,0,1,tilt)
 line(g,'M-77 -13 Q-89 -66 -23 -82 Q26 -95 62 -68 Q66 -42 72 -36 C102 -31 114 -5 106 23 Q99 51 56 55 Q-4 56 -76 33 Q-108 48 -107 31 C-107 18 -93 -49 -77 -13Z','#f3d6b7')
 curls(g)
 // Leading curl hesitates one drawing on the upstroke.
 pose(g,54,-74,1,.08*Math.sin(6*t)+.12*tilt)
 line(g,'M-17 9 Q-33 -13 -14 -14 Q-2 -16 3 -7 C12 -27 26 -42 40 -33 Q57 -22 49 -1 Q42 20 22 18 Q8 15 4 4 Q-3 17 -17 9',chestnut,2.2)
 line(g,'M4 4 Q-2 -4 3 -7 M20 6 Q8 -7 20 -15 Q31 -20 34 -8 Q34 7 14 7 M-16 8 Q-6 6 -10 -3 L-21 0',null,1.8,hairline)
 g.restore()
 line(g,'M-50 -21 Q-22 -61 -3 -27 M13 -28 Q38 -65 56 -35',null,1.7,s.detail)
 if(joy){
  line(g,'M-43 2 Q-25 -21 -6 -4 M15 -6 Q30 -26 50 -13 M-45 3 L-52 1 M16 -6L9 -9',null,3)
  line(g,'M17 23 Q37 17 51 18 Q59 22 48 35 Q38 46 29 42 Q20 38 17 23Z',s.mouth,2)
  line(g,'M-53 17L-55 25 M-45 18L-47 26 M-37 20L-39 26',null,2,s.blush)
 }else{
  for(const side of [-1,1]){
   pose(g,side===1?33:-24,side===1?-6:0,1,-.29)
   if(blink)line(g,'M-18 0 Q-1 13 19 0 M-14 4L-20 4',null,2.4)
   else{
    line(g,'M-23 -3 C-15 -20 14 -22 20 -10 Q27 4 11 13 Q0 18 -17 14 Q-24 12 -23 -3Z',s.black,0)
    line(g,'M-18 12L-24 9 M-15 15 L-20 14',null,2)
    oval(g,2+4*focus,2,7.5,6.4,s.glint,-.34)
   }
   g.restore()
  }
  oval(g,58,44,focus>.72?7.7:4.1,focus>.72?4.4:2.9,s.mouth,-.6,1.7)
 }
 g.restore()
}
export function baby(g,x,y,h,t,{reach=0,walk=false,face=1,joy=false,held=false,tilt=0,grip=false,up=0}={}){
 pose(g,x,y,h/240)
 if(face<0)g.scale(-1,1)
 const reachK=clamp(Number(reach)||0),crawl=walk?1:0,step=walk?Math.sin(t*13):0
 const bob=Math.sin(t*3)*1.55+step*step*5
 const sway=held?Math.sin(t*10)*.21:0
 const front=-6+reachK*4
 if(walk){
  for(const d of [-1,1]){
   const leg=step*d
   pose(g,-80+leg*13,-34+Math.min(0,leg)*8,1,-.09+leg*.16)
   line(g,'M-23 -12 L-41 2 Q-48 1 -50 -8 Q-57 -14 -60 -4 Q-61 5 -55 13 Q-50 21 -42 18 L-14 11Z',s.skin,2)
   line(g,'M24 -21 Q-18 -30 -38 -11 L-28 15 Q-2 20 17 9Z',yellow,2)
   g.restore()
  }
  line(g,'M26 -83 C-20 -130 -97 -111 -101 -70 Q-121 -24 -56 -23 L17 -20 L48 -77Z',yellow)
 }else{
  for(const d of [-1,1]){
   pose(g,front+37*d,-35,1,held?d*.25+sway:.47*d)
   line(g,'M-11 3 L-10 16 Q-14 22 -3 25 Q12 29 17 24 Q21 19 13 16 L8 6Z',s.skin,2.1)
   line(g,'M-16 -13 Q-13 -19 13 -15 L14 8 L-16 12Z',yellow,2)
   g.restore()
  }
  line(g,'M-48 -94 Q-100 -70 -75 -31 Q-50 -1 35 -18 Q81 -30 57 -79 L47 -95Z',yellow)
  line(g,'M-58 -34L-50 -38 M54 -38 L49 -45',null,1.5,hairline)
 }
 // Extended forearms follow the recoil of the head. Crawl contacts alternate.
 for(const d of [1,-1]){
  if(d<0&&reachK>0)continue
  const stepK=step*d
  const ex=d*61+reachK*17+11*crawl+up*27,ey=-41+reachK*5+stepK*8-up*6
  const hx=d*46+62*reachK+stepK*19+24*crawl+up*40
  const hy=-13-37*reachK-Math.max(0,stepK)*13-(held?20:0)-up*55
  limb(g,d*42,-72-bob,ex,ey,hx,hy,11)
  pose(g,d*47,-67-bob,1,d*-.33+reachK*.33)
  line(g,'M-20 -23 C-26 -4 -19 11 -12 17 Q-2 13 15 15 C23 -14 14 -30 -20 -23Z',yellow,2.2)
  line(g,'M8 4L12 1 M-11 -2 L-10 -6',null,1.3,hairline)
  g.restore()
  hand(g,hx,hy,.68,1.27-reachK*1.48+d*.09-up*.39,reachK>.4)
 }
 line(g,'M-40 -81 L38 -83 Q52 -74 44 -61 Q51 -43 28 -40 Q21 -26 9 -34 Q-5 -24 -14 -36 Q-32 -30 -36 -45 Q-54 -45 -46 -62 Q-55 -73 -40 -81Z','#f8f7de',2.1)
 line(g,'M-1 -56 Q9 -65 20 -54 L15 -45 Q10 -40 4 -45Z','#b6d3a9',1.2,'#738268')
 const blink=(t+.45)%3.5<.096
 g.save();g.translate(3+reachK*12+step*3+crawl*9,-125+reachK*7+crawl*22-bob)
 flower(g,t,tilt+Math.sin(3*t)*.019+step*.053+reachK*.24,joy,blink,reachK)
 g.restore()
 if(reachK>0){
  const ex=mix(-65,-24,reachK)+up*12,ey=mix(-41,grip?-52:-48,reachK)+up*11
  const hx=mix(-48,grip?54:36,reachK)+up*39,hy=mix(-13,grip?-48:-43,reachK)-up*5
  limb(g,-52,-64,ex,ey,hx,hy,10)
  line(g,'M-65 -45Q-82 -58 -63 -76Q-51 -87 -36 -67L-44 -51 Q-56 -47 -65 -45Z',yellow,2)
  if(!grip)hand(g,hx,hy,.66,1.24-reachK*1.37-up*.45,reachK>.42)
 }
 g.restore()
}

function back(g,assets,k=1,x=0,y=0){
 let plate=assets?.partition||assets?.bg||assets
 if(plate?.width)g.drawImage(plate,x,y,960*k,540*k)
 else {g.fillStyle='#87d3aa';g.fillRect(0,0,960,540)}
}
function table(g,y){
 line(g,`M-20 ${y} L994 ${y+16} L994 596 H-20Z`,wood.middle,2.5)
 line(g,`M0 ${y+5} L965 ${y+21}`,null,2,wood.rim)
 line(g,`M60 ${y+63}l6 2 M82 ${y+67}l1 -1`,null,3,'#654f30')
}
function shoulder(g,sx,sy,ex,ey,hx,hy,open=false){
 const r=Math.atan2(ey-sy,ex-sx)
 limb(g,sx+Math.cos(r)*25,sy+Math.sin(r)*25,ex,ey,hx,hy,19)
 pose(g,sx,sy,1,r)
 line(g,'M-6 -27 Q21 -30 54 -24 L57 23 Q26 25 -7 24',s.red,2.6)
 g.restore()
 hand(g,hx,hy,1,Math.atan2(hy-ey,hx-ex),open)
}
function head(g,x,y,z,angle,mood,say,blink=false,face=-1,side=0){
 pose(g,x,y,z,angle)
 g.scale(face,1)
 g.translate(-171,-128)
 drawKidHead(g,side,mood,blink,say,.59)
 if(mood==='wow'||mood==='idle'){
  line(g,'M63 109Q41 146 61 146Q76 147 63 109Z','#fcf7e3',1.6,'#955e47')
 }
 g.restore()
}
function halfBody(g,x,y,z){
 pose(g,x,y,z)
 line(g,'M-82 74 Q-102 84 -100 126 L-95 258 L92 251 Q111 101 76 64Z',s.red,2.7)
 line(g,'M-98 252 Q-45 255 92 244 L91 284 L-92 285Z',s.shorts,2.7)
 g.restore()
}
function launch(g,assets,t){
 back(g,assets,1.35,-20,-96)
 const swoop=fade(.14,.57,t),pull=fade(.68,.99,t)
 const x=645-146*swoop+12*pull,y=180+54*swoop-59*pull
 const bx=343+10*swoop+311*pull,by=416-5*swoop-30*pull
 const roll=.08*swoop-.54*pull
 const rx=bx+109*Math.cos(roll)+25*Math.sin(roll)
 const ry=by+109*Math.sin(roll)-25*Math.cos(roll)
 const reach=fade(.15,.44,t)
 const gripX=mix(x-188,bx-95,reach)
 const gripY=mix(203,by-18,reach)
 shoulder(g,x-42,y+118,x-137+20*pull,y+112-76*(1-reach),gripX,gripY,reach<.92)
 halfBody(g,x+32,y,.93)
 baby(g,165-14*pull,441+18*pull,262,t,{reach:1-pull,tilt:-.09*pull,grip:t<.61})
 table(g,400)
 oval(g,bx,470,113-pull*35,13,'#563c2738')
 pose(g,bx,by,1,roll)
 drawBasin(g,0,0,242,{full:t<.876,t,slosh:.94*pull-.24*swoop})
 g.restore()
 if(t<.61)hand(g,225,389,.76,.16)
 shoulder(g,x+75,y+113,x+51+86*pull,y+182-29*(1-reach),mix(x-88,rx,reach),mix(y+88,ry,reach),reach<.79)
 head(g,x,y,1,-.36+.49*swoop-.56*pull,'wow',t<.44?.9:.19,t>.54&&t<.63)
 if(t>=.876){
  const f=clamp((t-.876)/.37)
  // The far edge rises first, the curd leaves the low rim a beat later.
  missile(g,629+355*f,352-310*f-195*f*(1-f),1.1,-.2+f*2)
 }
}
function missile(g,x,y,z,ang){
 pose(g,x,y,z,ang)
 line(g,'M-57 -27 L-4 -41 L55 -22 L55 24 L-2 40 L-60 22Z','#d2e9cb',2.2,'#557d66')
 line(g,'M-57 -27L-4 -41L55 -22L-3 -8Z','#fffdeb',2.1,'#7a9e82')
 line(g,'M-57 -27L-3 -8L-2 40L-60 22Z','#e6f6db',1.8,'#81a889')
 line(g,'M-38 -24L-21 -27 M-12 -30L-5 -31',null,2.7,'#d1dbba')
 oval(g,23,7,3,2,'#afcbb2')
 oval(g,17,12,1.6,1.6,'#afcbb2')
 for(const [a,b,c] of [[-84,23,.77],[-48,56,.56],[-72,61,1],[-83,-11,.63],[39,53,.52]]){
  oval(g,a,b,6*c,10*c,'#b2efdf',.8,1)
 }
 g.restore()
}
function cream(g,t){
 // Two different exposures at the impact, followed by an almost still hold.
 const age=t-1.66
 if(age<0)return
 const rise=.65+.35*fade(0,.08,age)
 const kick=1+Math.sin(Math.PI*fade(.01,.22,age))*.18
 const drop=clamp((t-5.29)/1.31)
 const y=40*drop+245*drop*drop*drop
 const spread=(.35+.65*rise)*kick
 if(t<6.6){
  pose(g,0,y,spread,-drop*.25)
  line(g,'M-48 -32 Q-58 -48 -36 -42 Q-41 -64 -25 -58 Q-21 -75 -12 -54 Q-4 -66 5 -53 Q15 -62 18 -52 Q29 -48 30 -34 Q56 -47 47 -27 Q65 -24 41 -14 Q59 -11 51 -3 Q57 11 32 11 Q54 25 36 29 Q37 46 23 41 Q14 62 3 47 Q-11 52 -16 39 Q-28 57 -34 42 Q-54 54 -51 34 Q-67 30 -49 13 Q-75 2 -47 -4 Q-58 -11 -47 -17 Q-69 -30 -48 -32Z','#eef7d9',.8,'#ccdcbf')
  line(g,'M-37 -29Q-33 -38 -26 -34 M-19 22Q-30 20 -30 15 M29 -8Q35 -7 31 2 M-6 -40L-2 -37',null,3,'#fcffec')
  g.restore()
 }
 // Hand-placed curds on the shoulder and across the crown.
 const specks=[[-43,-68,5],[-26,-66,3],[40,-32,6],[44,8,6],[19,42,5],[-58,-19,3],[1,63,4],[-2,80,3],[8,-68,3]]
 for(const [x,y,r] of specks){
  if(age>.08)oval(g,x,y,r,r*.65,'#eef5de',x)
 }
 if(age>.6&&age<3.8){
  for(const [x,start] of [[-17,.63],[14,1.34],[-26,2.23]]){
   const q=clamp((age-start)/1.25),stretch=fade(0,.45,q)
   if(q>0&&q<1){
    const y=39+19*stretch+122*fade(.46,1,q)
    oval(g,x,y,3.6+1.5*stretch,3.6+5*stretch,'#edf6da')
    if(q<.46)oval(g,x,39+9*stretch,3,9+5*stretch,'#edf6da')
   }
  }
 }
 const spray=clamp(age/.39)
 if(spray<1){
  for(let i=0;i<18;i++){
   const a=i*2.41,dist=(52+56*spray)*(i%3===0?1.4:1)
   const px=Math.cos(a)*dist,py=Math.sin(a)*dist+spray*spray*37
   oval(g,px,py,(7+i%5)*(1-spray),5*(1-spray),'#eef6dd',a)
  }
 }
}
function stillMom(g,t){
 // Drawn as the angular side view in the last shot. Her shoulders stay up
 // and her hands remain at her sides until the curd finally slips.
 const jolt=Math.sin(Math.PI*fade(1.64,1.94,t))
 const shake=t>=6.6?5*Math.sin((t-6.6)*40)*Math.exp(-11*(t-6.6)):0
 line(g,'M-55 184Q-67 276 -66 412L76 418Q75 257 51 182Z',m.skirt,2.1)
 for(const d of [-1,1]){
  pose(g,d*68,132)
  line(g,'M-13 -25 Q-16 47 -13 84 L-13 125 L-18 131 Q-22 143 -11 146 Q-7 154 3 150 Q12 149 14 139 L9 119 Q7 56 16 -27Z',m.skin,2)
  line(g,'M-12 146L-9 140 M-6 150L-3 144',null,1.3,s.detail)
  g.restore()
 }
 line(g,'M-100 51Q-95 43 -64 46 L-14 52 L49 48 Q100 36 106 48 L99 112 L66 114 L57 193 L-57 193 L-65 110 L-96 112Z',m.blouse,2.2)
 line(g,'M-66 68 L-65 110 M66 114 L75 73',null,1.8)
 line(g,'M-17 22 L-18 50 L-39 48 L-20 90 Q-17 94 -13 91 L27 50 L14 48 L14 10Z',m.skin,2)
 pose(g,jolt*13+shake,-4*jolt,1,jolt*.06)
 line(g,'M-67 -32Q-80 -43 -114 -30 Q-86 -52 -49 -45 L-25 -89 Q-23 -94 -17 -86 L20 -63 Q45 -45 62 -71 Q68 -68 59 -55 Q89 -69 94 -65 L90 -53 Q140 -75 154 -21 Q167 57 119 44 Q109 27 99 38 Q87 52 77 41 Q70 27 55 45 Q46 51 39 39 L19 41 L-54 0 L-88 -16 L-123 -14 Q-131 -19 -120 -23Z',m.hair,2.1)
 line(g,'M-55 -20 L-31 -61 L-38 -30 L-17 -61 L-3 -30 L2 -55 L32 -19 Q61 -30 62 -17 Q65 1 32 2 L-29 49 L-50 21 Q-41 0 -57 -5 Q-72 -10 -55 -20Z',m.skin,2)
 line(g,'M-55 -24 L-81 -13 M-49 -27L-40 -16 M-2 -32L12 -44',null,1.8)
 line(g,'M-41 -1Q-25 -24 -11 -4 M-6 -5Q7 -26 19 -7 M-24 9L-32 22',null,1.95)
 if(t<1.66)oval(g,-29,32,6,3.6,s.mouth,-.56,1.3)
 else{
  line(g,'M-44 -1L-15 8 M-11 6L17 -5 M-38 6Q-30 8 -24 6 M-3 10L13 2 M-34 30L-21 30',null,1.6,s.lid)
  line(g,'M-42 -3L-26 6 M-45 1 L-29 9 M-7 10 L8 1 M-6 6L5 -1 M-30 26 L-22 26',null,2.3,'#dc7966')
 }
 cream(g,t)
 g.restore()
}
function impact(g,assets,t){
 const kick=Math.sin(Math.PI*fade(1.66,1.88,t))
 back(g,assets,2.06,-536+5*kick,-140+3*kick)
 pose(g,562+8*kick,252-8*kick,3.6)
 stillMom(g,t)
 g.restore()
 if(t<1.66){
  const u=clamp((t-1.23)/.43)
  missile(g,-150+700*u,402-169*u-166*u*(1-u),2.55,1.94+1.52*u)
 }
}
function tableau(g,assets,t){
 // Change to the child's low eyeline and hold on the entire family.
 back(g,assets,1.16,-45,-3)
 pose(g,731,141,1.15)
 stillMom(g,t)
 g.restore()
 const slip=fade(5.26,6.63,t)
 const blink=t>6.58&&t<6.82
 baby(g,121,488,225,t,{reach:.22,tilt:-.33+.18*slip})
 halfBody(g,349,323,.72)
 shoulder(g,314,414,366,416,452,393)
 head(g,345,326,.72,-.48+.22*slip,'idle',.05,blink,1)
 table(g,423)
 const p=fade(6.58,6.79,t)
 oval(g,503,458,77,11,'#533d3040')
 pose(g,511,393,1,-.07+p*.13)
 // The tub now rests on its side. Its underside catches the light.
 line(g,'M-76 36C-88 -5 -47 -67 21 -73Q80 -76 89 -19 Q103 45 39 61 Q-53 79 -76 36Z','#73cabc',2.6)
 oval(g,-43,21,29,38,'#6abbb4',.49,2.1)
 oval(g,34,-46,14,8,'#c2edde',.37)
 oval(g,8,-50,5,3,'#c2edde',.11)
 hand(g,-74,1,.82,-.42)
 g.restore()
 if(t>=6.58){
  const q=clamp((t-6.58)/.44)
  oval(g,706,473,63+32*q,9+4*q,'#7f593652')
  pose(g,701,456,.78+q*.3)
  line(g,'M-82 2 Q-90 -13 -53 -14 Q-67 -28 -25 -20 Q-19 -39 2 -21 Q28 -36 34 -17 Q72 -27 66 -13 Q102 -6 79 6 Q66 17 43 12 Q16 28 -15 14 Q-38 20 -45 12 Q-79 14 -82 2Z','#f4f9d8',1.3,'#8b936c')
  for(let i=0;i<8;i++)oval(g,(i%2?-1:1)*(51+77*q+i*3),-3-(48+i*7)*4*q*(1-q),6-i*.38,3.6,'#f4f9d8',i)
  g.restore()
 }
}
function hug(g,assets,t,packet){
 const wide=t>=1.48
 const dip=fade(.07,.51,t),lift=fade(.53,1.27,t)
 const settle=Math.sin(Math.PI*fade(1.01,1.48,t))
 const giggle=t>2.44&&t<4.84
 const nod=giggle?Math.sin((t-2.44)*Math.PI*5):0
 const snuggle=fade(4.7,5.54,t)
 if(wide){
  const zoom=1+.066*fade(1.48,5.64,t)
  pose(g,480,285,zoom)
  g.translate(-480,-285)
  back(g,assets,1.08,-39,-33)
  // His hands are busy. Mum notices the unguarded cushion before he can turn.
  const exposed=packet?.at==='hidden'&&!packet.covered
  const sees=exposed&&t>=3.18
  drawMom(g,700,814,766,t+32,{look:-1,
   emotion:sees?'dry':t<2.03?'idle':t<3.48||t>6.28?'happy':'idle',
   offering:sees?fade(3.18,3.67,t):0,glance:sees?6:0})
  pose(g,0,137,.78)
 }else back(g,assets,1.35,-20,-96)
 const x=588-131*dip+55*lift-5*snuggle
 const y=153+64*dip-84*lift+6*nod+22*snuggle
 const bx=165+48*dip+87*lift-11*snuggle,by=441-99*lift-20*settle-7*nod
 const catchup=fade(.12,.47,t)
 const face=t<.66?'wow':t<1.37?'impish':giggle||snuggle>.76?'smile':'proud'
 shoulder(g,x-75,y+116,x-154,y+186+lift*18,mix(x-142,bx-18,catchup),mix(201,by-24,catchup),t<.45)
 halfBody(g,x+19,y,1.16)
 head(g,x,y,.99,-.18+.28*dip-.20*lift-.07*snuggle,face,t<.32?.42:0,t>.44&&t<.58,-1,t>1.27?2:0)
 baby(g,bx,by,256,t,{reach:1-lift,joy:giggle||snuggle>.55,held:lift>.55,tilt:-.08-.21*snuggle})
 shoulder(g,x+48,y+134,x-28*lift,y+202-19*lift,mix(x+35,bx+71,catchup),mix(y+233,by-51,catchup))
 if(wide){g.restore();table(g,415)}else table(g,400)
 const trayX=wide?449:343,trayY=wide?443:416,w=wide?183:242
 oval(g,trayX,trayY+w*.23,w*.45,11,'#54382142')
 drawBasin(g,trayX,trayY,w,{full:true,t,slosh:.11*Math.sin(t*12)*(1-lift)})
 if(wide)g.restore()
}
export function finale(g,assets,branch,t,packet){
 t=Math.max(0,Math.min(7.1,t))
 g.save()
 g.lineCap='round';g.lineJoin='round'
 if(branch==='hug')hug(g,assets,t,packet)
 else if(t<1.23)launch(g,assets,t)
 else if(t<2.23)impact(g,assets,t)
 else tableau(g,assets,t)
 g.restore()
}
