// 246-C, folding laundry in the living room. The V-neck and plain skirt
// stay registered to her torso and hips during the side step.
import {placeProp} from './table.js'
import {misaePaint as cel} from './cels.js'
const {ink:INK,skin,hair,blouse,skirt,mouth,detail:brown,black:pupil}=cel
const paths=new Map(),limit=(n,a,b)=>Math.max(a,Math.min(n,b));
let actor={t:-1,emotion:'idle',face:0};
function path(d){
  if(paths.has(d))return paths.get(d);
  const p=new Path2D(d);
  // Keep the reusable ink drawings only. Changing sleeve/cloth contours are ephemeral.
  if(!/\d\.\d{2}/.test(d)&&paths.size<320)paths.set(d,p);
  return p
}
function paint(g,d,f,w=3.1,c=INK){
  const p=path(d);
  if(f){g.fillStyle=f;g.fill(p)}
  if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke(p)}
}
function pen(g,d,w=2.6,c=INK){paint(g,d,null,w,c)}
function oval(g,x,y,w,h,f,sw=0,angle=0){
  g.fillStyle=f;g.beginPath();g.ellipse(x,y,w,h,angle,0,Math.PI*2);g.fill();
  if(sw){g.lineWidth=sw;g.strokeStyle=INK;g.stroke()}
}
const mix=(a,b,q)=>a+(b-a)*q;

function timeBlend(t,d){let q=limit(t/d,0,1);return q*q*(3-2*q)}
export async function loadMom(){actor={t:-1,emotion:'idle',face:0}}

// The scripted blocking and shoe placements use the same ground path. The
// final move is reversible, driven by her distance from the television.
const marks=[
 {start:3.3,length:.93,dx:-41,dy:6,pairs:2},
 {start:7.73,length:.91,dx:-48,dy:-26,pairs:2},
 {start:16,length:1.5,dx:86,dy:16,pairs:3},
 {start:Infinity,dx:-96,dy:0,pairs:2}
]
function progress(m,t,makeSpace){
 return m.length?timeBlend(t-m.start,m.length):timeBlend(makeSpace,1)
}
export function momPosition(t,makeSpace=0){
 let x=738,y=408
 for(const m of marks){
  const q=progress(m,t,makeSpace)
  x+=m.dx*q
  y+=m.dy*q
 }
 return {x,y}
}
function stance(t,x,height){
 const m=marks.find(s=>s.start<=t&&t<s.start+s.length)??(t>=20?marks[3]:null)
 if(!m||height>350)return null
 // Never play a step on the idle title card or the fixed reverse cels.
 if(m.length?Math.abs(momPosition(t).x-x)>.1:Math.abs(height-274.76)>.1)return null
 const p=m.length?progress(m,t,0):limit((735-x)/96,0,1)
 if(p<=0||p>=1)return null
 // Feet keep an even cadence while the body eases to its marks. Invert
 // the reversible sidestep's cubic instead of integrating frame deltas.
 const clock=m.length?(t-m.start)/m.length:.5-Math.sin(Math.asin(1-2*p)/3)
 const frame=clock*m.pairs,cycle=Math.floor(frame),within=(frame-cycle)*2
 const leading=m.dx<0?1:0
 const dir=m.dx<0?-1:1
 const wave=Math.sin(within*Math.PI),step=wave*wave
 return {
  // The hips anticipate each transfer, while the heel under load stays
  // fixed in room coordinates until the other shoe has touched down.
  sway:-dir*wave*5, step,
  foot(k){
   const swing=limit(k===leading?within:within-1,0,1)
   const target=mix(timeBlend(cycle/m.pairs,1),timeBlend((cycle+1)/m.pairs,1),timeBlend(swing,1))
   const drift=target-p
   const lift=Math.sin(swing*Math.PI)**2
   const scale=765/height
   const j=m.dy*drift
   const ratio=1+j*.84/height
   return {
    x:228+((k?197:254)-228)*ratio+m.dx*drift*scale,
    y:824+j*scale-lift*19,
    bend:lift*dir*11,tilt:-dir*Math.sin(swing*2*Math.PI)*lift*.108
   }
  }
 }
}
// The far foot has a short frontal toe; the near one has an instep.
function legs(g,stance){
  for(const k of [1,0]){
    const h=k?197:254;
    const {x,y,bend,tilt}=stance?.foot(k)??{x:h,y:824,bend:0,tilt:0}
    const knee=mix(h,x,.44)-8+bend;
    paint(g,`M${h-15} 629 L${h+13} 629 Q${knee+11} 709 ${x+5} ${y-17} L${x+7} ${y+8} L${x-15} ${y+9} Q${x-5} ${y-11} ${x-5} ${y-20} Q${knee-9} 716 ${h-15} 629 Z`,skin);
    g.save();g.translate(x,y);g.rotate(tilt);
    // The bare feet are planted at the same world points as the old shoe cels.
    if(k){
      paint(g,'M-6 -18 Q-6 -10 -15 0 L-25 16 Q-28 22 -22 24 Q-12 26 1 25 Q8 24 7 14 L5 0 L4 -18',skin,2.8)
      pen(g,'M-18 19L-19 23 M-13 20L-14 24',1.3,brown)
    }else{
      paint(g,'M-6 -18 Q-4 -8 -12 6 Q-16 13 -6 16 Q9 18 25 27 Q39 32 45 27 Q50 24 42 20 L10 -3 L5 -7 L4 -18',skin,2.8)
      pen(g,'M34 21 L41 26',1.3,brown)
    }
    g.restore()
  }
}

function bottom(g,sway){
  paint(g,`M191 405 C177 478 168 555 ${153+sway} 639 Q215 666 ${297+sway} 647 C310 578 299 476 278 407 Z`,skirt,3.25);
  pen(g,'M198 423 Q203 431 216 432 M272 427 Q281 439 281 454',1.7,cel.crease)
}

function torso(g){
  paint(g,'M168 266 L203 258 L269 251 Q294 251 316 261 L307 318 L299 343 L285 419 L189 424 L181 354 L172 288 Z',blouse,3.25);
  paint(g,'M218 218 C219 242 221 254 201 258 L236 307 Q241 311 246 302 L282 255 Q268 252 263 225 Z',skin,2.6);
  paint(g,'M218 228 L267 245 L266 254 L243 272 L218 250 Z',cel.neck,0);
  pen(g,'M217 214 Q224 252 202 258 M262 225 L267 248',2.4);
  pen(g,'M181 356 L181 312 M299 314 L304 297',2.2)
}

// Her left thumb is behind the top edge. Both thumbs stay registered
// to the two corners when she puts a new fold in the hand towel.
function cloth(g,cx,cy,lift,angle){
  g.save();g.translate(cx,cy);g.rotate(angle);
  paint(g,'M-51 0 L51 0 C48 21 35 57 39 100 Q35 105 10 103 C-8 101 -49 109 -65 101 C-67 94 -53 38 -51 0 Z',cel.towelBack,2.9);
  paint(g,`M-52 0 Q-12 ${lift} 52 0 C53 17 39 60 41 90 Q30 97 6 93 C-16 90 -40 102 -61 92 Q-58 66 -52 0 Z`,cel.towel,3.1);
  pen(g,'M-58 77 C-28 85 -9 74 8 78 Q27 81 40 76',4.6,cel.lightStripe);
  pen(g,'M-59 85 C-35 92 -11 82 10 86 Q30 87 39 84',2.2,cel.stripe);
  pen(g,'M-45 10 Q-32 22 -38 47 M39 10 C29 20 34 37 25 44',1.9,cel.shadow);
  g.restore();
}

function arms(g,cy,cx,tip,crease,point,dir,bob,packet){
  const p=point;
  g.save()
  if(p>0&&dir>0){g.translate(490,0);g.scale(-1,1);cx=490-cx;tip=-tip}
  const radius=52*Math.cos(tip),rise=52*Math.sin(tip);
  const xa=cx-radius,xb=mix(cx+radius,278,p),ya=cy-rise,yb=mix(cy+rise,391+bob*.16,p);
  // The other hand holds the same striped towel by the top corner,
  // letting the loose end fold down as she releases it to point.
  const ex=347+(yb-353)*.15,ey=373+(yb-333)*.44;
  paint(g,`M310 321 L331 312 L${ex+10} ${ey-8} Q${ex+12} ${ey} ${ex+6} ${ey+6} L${ex-5} ${ey+14} Q${ex-14} ${ey+18} ${ex-18} ${ey+10} L${xb-5} ${yb+9} L${xb+2} ${yb-10} L${ex-19} ${ey-19} Z`,skin);
  paint(g,'M309 260 Q333 262 340 263 C353 263 352 278 354 286 Q358 306 358 326 Q336 326 311 338 L302 294',blouse,3.3);
  pen(g,'M301 295 L308 319 M313 330 L310 299',1.7,brown);
  // Shoulder first; the outward impulse briefly straightens her elbow.
  const arc=Math.sin(p*Math.PI);
  const elx=mix(145,103,p)-14*arc,ely=mix(390+(ya-341)*.34,352+bob*.14,p)+6*arc;
  const sx=mix(151,113,p),sy=mix(343,314,p);
  const wristX=mix(xa-3,27,p), wristY=mix(ya+7,373+bob,p)-17*arc;
  function limb(col,w) {
    g.lineWidth=w;g.strokeStyle=col;g.beginPath();g.moveTo(sx+17+10*p,sy-13+6*p);g.lineTo(elx,ely);g.lineTo(wristX,wristY);g.stroke();
  }
  limb(INK,30);limb(skin,24);
  paint(g,`M179 265 Q164 262 ${156-11*p} 278 L${sx-12} ${sy} Q${sx+10} ${sy+4} ${sx+39} ${sy+5+24*p} L202 309`,blouse,3.3);
  pen(g,`M202 294 L201 315 M193 327 L${183-6*p} ${303+9*p}`,2,brown);
  g.save();g.translate(xb,yb);g.rotate(tip*(1-p)-.83*p);g.scale(1-.38*p,1+.2*p);cloth(g,-52,0,crease,0);g.restore();
  g.save();g.translate(wristX,wristY);
  if(packet){
    g.rotate(-.12)
    placeProp(g,'snack',-25,-6,2.65,0,1.36)
    paint(g,'M10 8 Q3 18 -10 16 Q-19 23 -22 13 Q-31 11 -26 4 Q-32 -3 -21 -4 L-8 -4 L-19 -10 Q-24 -16 -16 -19 L2 -12 L9 -6',skin,3.05)
    pen(g,'M-27 4L-14 5 M-22 12L-13 11',1.9,brown)
  }else if(p>.42){
    g.rotate(mix(-.32,-.17-bob*.012,p))
    // Uncurl the first finger gradually. The knuckles stay on the wrist.
    g.scale(.49+.51*timeBlend(p-.42,.41),1)
    paint(g,'M9 -8 Q-1 -17 -16 -14 Q-30 -12 -51 -10 Q-59 -9 -54 -2 Q-52 0 -28 -1 Q-32 5 -27 8 Q-29 15 -22 15 Q-22 21 -14 20 Q-4 18 11 9',skin,3.05);
    pen(g,'M-28 -1 L-21 -3 M-27 8 Q-22 8 -17 5 M-22 15 L-15 12',1.95,brown)
  }else if(p>.14){
    g.rotate(-.18)
    paint(g,'M11 -7 Q7 -17 -5 -18 Q-14 -18 -20 -11 Q-26 -7 -21 0 Q-24 6 -17 9 Q-18 15 -11 16 Q-6 20 0 16 L9 10',skin,3)
    pen(g,'M-21 0 L-13 -1 M-17 9 L-11 6 M-11 16 L-6 11',1.8,brown)
  }else{
    g.rotate(tip);
    paint(g,'M-10 -4 Q-8 -13 -1 -16 Q4 -20 9 -17 L23 -10 Q27 -6 22 -4 Q27 1 21 2 Q23 8 16 7 Q16 11 12 11 L4 10 L-4 17',skin);
    pen(g,'M23 -3 L9 -9 M21 3 L8 -3 M16 7 L8 3',1.85,brown);
  }
  g.restore();
  g.save();g.translate(xb,yb);g.rotate(tip-.24*p);
  paint(g,'M8 -3 Q6 -8 0 -10 L-12 -9 Q-16 -7 -23 -5 Q-28 -2 -22 1 L-12 2 Q-9 6 -12 10 L-17 18 Q-25 26 -28 34 Q-22 37 -17 32 Q-17 38 -8 33 C-4 35 2 28 5 23 L13 17',skin,2.9);
  pen(g,'M-17 32 L-8 20 M-9 33 L-1 22',1.8,brown);
  g.restore();
  g.restore()
}
function eyelids(g,wink,mood,glance){
 const happy=mood==='happy',speaking=mood==='call',wide=mood==='surprised'||mood==='scold',watch=mood==='wait'||mood==='dry';
 if(mood==='dry')pen(g,'M198 169 Q213 170 230 176 M251 173 Q269 162 281 165',2.5);
 else if(mood==='scold')pen(g,'M190 150 Q193 145 205 152 Q218 170 237 178 M249 174 Q268 165 279 146',4.3);
 else if(wide)pen(g,'M190 164 Q207 129 231 157 M257 151 Q269 133 286 156',2.6);
 else if(happy)pen(g,'M196 174 Q208 157 228 167 M257 161 Q278 147 284 164',2.4);
 else if(speaking)pen(g,'M196 168 Q210 157 232 173 M257 170 Q271 159 282 164',2.5);
 else if(watch)pen(g,'M200 168 Q216 169 229 177 M253 170 Q266 158 282 161',2.7);
 else pen(g,'M199 171 Q215 145 229 168 M255 165 Q270 142 284 160',2.1);
 if(wink||happy){
   pen(g,happy?'M206 197 Q217 172 238 193 M249 189 Q264 165 274 185':'M204 191 Q218 206 234 192 M251 190 Q264 203 275 185',3.1);return
 }
 pen(g,wide?'M202 185 Q212 161 236 177 M248 175 Q261 150 282 174':watch?'M205 190 L237 186 M248 184 L274 180':'M203 186 Q218 163 237 184 M249 179 Q264 157 278 178',2.2);
 const r=wide?17:15, height=mood==='dry'?10:watch?6:r,shift=watch?3:0,base=196+shift;
 oval(g,222,base,r,height,pupil,0,.1);
 oval(g,261,base-5,r-2.3,height-.6,pupil,0,.25);
 if(watch){
  paint(g,'M198 185 L240 180 L239 189 L205 191 Z M245 176 L278 173 L277 183 L243 188 Z',skin,0);
  pen(g,'M204 191 L237 189 M246 188 L274 182 M213 209 L231 206 M258 201 L271 203',1.9)
 }
 oval(g,225+glance,base+3,wide?6.7:5.8,watch?3.4:wide?7:6.2,cel.glint,0,.33);
 oval(g,263+glance,base-2,wide?6.1:5.1,watch?3.1:wide?6.5:5.9,cel.glint,0,.3);
}

function head(g,dir,t,ang,cue,blink,level,lean,glance,mid){
 g.save();g.translate(240,236+lean);g.rotate(mid?0:dir*ang);g.scale(mid?1:dir,1);g.translate(-240,-236);
 // Silhouette from the 240-C standing cel, asymmetric bangs and ear.
 paint(g,'M181 226 C158 246 137 240 132 213 Q127 182 155 169 Q168 166 167 155 Q165 140 185 148 Q189 150 193 143 L225 96 Q229 88 238 95 L275 127 Q287 127 301 123 Q316 118 314 134 Q313 145 322 143 Q338 141 333 155 Q328 166 339 168 C372 171 371 221 351 235 Q338 244 327 237 Q317 232 309 242 Q303 253 293 245 Q286 240 282 247 Q277 252 268 248 L220 243 Q206 250 202 242 Q199 237 193 244 Q184 250 181 239 Q180 235 176 235 Z',hair,3.5);
 if(mid){
   // A complete front cel avoids painting a second chin over the profile.
   paint(g,'M183 189 L237 123 L297 186 Q309 174 319 191 Q330 214 301 210 L241 265 L179 211 Q153 218 159 196 Q167 179 183 189Z',skin,3.3)
   paint(g,'M184 187 L207 151 L204 172 L234 135 L255 173 L259 142 L277 166 L275 151 L299 186 L303 138 L235 109 L185 144Z',hair,0)
   pen(g,'M184 187 L207 151 L204 172 L234 135 L255 173 L259 142 L277 166 L275 151 L299 186',2.9)
   pen(g,'M222 112 Q214 96 203 97 M236 117 L255 111',2.05,brown)
 }else{
 pen(g,'M273 126 Q295 91 297 104 M268 121 Q284 115 304 118',2.05,brown);
 paint(g,'M184 199 L192 178 L234 132 Q244 128 257 141 L301 176 Q278 197 279 216 L280 236 L256 266 L191 213 Q158 223 159 215 C161 201 179 173 184 199 Z',skin,3.45);
 paint(g,'M186 184 L214 142 L208 170 Q220 166 235 136 L256 171 L258 139 L276 165 L271 143 L305 179 L304 149 L242 110 L209 117 Z',hair,0);
 pen(g,'M194 183 L214 144 L209 172 L235 135 L256 171 L258 139 L275 164 L270 145 L305 179',3);
 pen(g,'M181 177 Q206 161 215 168 M256 162 Q278 148 299 168',2.15);
 }
 g.save();g.translate(mid?-2:0,0);eyelids(g,blink||mid,cue,glance);
 if(mid)g.translate(-12,-2);
 pen(g,'M251 219 Q256 222 255 227 Q252 225 251 219 Z',2.2,brown);
 const a=level>.72?3:level>.38?2:level>.1?1:0;
 if(cue==='dry'){
  // Keep the punchline understated, even on louder vowels.
  if(a>1)oval(g,255,243,a===3?10:8,a===3?7:4.5,cel.mouth,2.2,.05)
  else pen(g,a?'M245 244 Q254 246 265 242':'M245 245 L264 241',2.5)
 }
 else if(cue==='scold'&&a>=2){
  paint(g,'M229 233 Q234 220 249 224 Q266 218 274 230 C281 247 257 266 247 261 Q224 251 229 233Z',mouth,3.1,brown);
  paint(g,'M230 234 Q232 223 247 226 Q262 219 272 230 L271 234 Q249 232 230 240Z',cel.glint,2.1);
  pen(g,'M213 209 Q218 213 229 214 M263 205 L275 202',2.2,brown)
 }
 else if(a===3)paint(g,'M245 238 C250 229 266 227 267 238 Q268 244 262 250 C254 259 245 252 244 248 Q239 244 245 238 Z',mouth,2.5,brown);
 else if(a===2)oval(g,256,243,9.6,10.5,mouth,2.4,.24);
 else if(a===1)oval(g,256,244,6.4,6.2,mouth,2.25,.2);
 else if(cue==='surprised')oval(g,256,245,4.4,6,mouth,2.1,-.24);
 else if(cue==='happy')paint(g,'M235 232 Q251 240 266 232 Q262 251 253 250 Q246 249 235 232 Z',mouth,2.4);
 else if(cue==='call'||cue==='scold')pen(g,'M247 246 Q255 239 262 243',2.9);
 else if(cue==='wait')pen(g,'M249 244 L261 241',2.7);
 else pen(g,'M239 239 Q250 246 263 237',2.45);
 g.restore();
 g.restore()
}
const actions={dry:[.041,9,-2,-.013],idle:[0,0,0,.02],call:[-.035,-10,3,-.105],wait:[.022,14,-4,.067],happy:[.016,8,-4,.085],surprised:[-.05,37,15,-.118]};
function sample(t,keys){
 for(let i=1;i<keys.length;i++){
   if(t<keys[i][0])return mix(keys[i-1][1],keys[i][1],timeBlend(t-keys[i-1][0],keys[i][0]-keys[i-1][0]))
 }
 return keys[keys.length-1][1]
}
const fold=[[0,0],[.63,0],[1,1],[1.25,1],[1.84,.44],[2.3,.38],[2.7,0],[5.2,0]];
export function drawMom(g,x,y,height,t,{look=-1,speaking=0,emotion='idle',dx=0,packet=false,offering=false,glance,foldClock}={}){
 if(!actions[emotion])emotion='idle';
 const sign=look<0?-1:1;
 if(actor.t<0||t<actor.t||t-actor.t>.6){
   actor={t,face:sign,prev:sign,pivot:t-1,emotion,before:emotion,entered:t-.42,point:0,arm:sign,pointFrom:0}
 }

 if(actor.face!==sign){
   actor.prev=actor.face;actor.face=sign;actor.pivot=t;actor.pointFrom=actor.point
 }
 if(actor.emotion!==emotion){
   actor.from=actor.pose??actions[actor.emotion];actor.before=actor.emotion;actor.entered=t;actor.emotion=emotion;actor.wasPointing=actor.point
 }
 const current=t, age=Math.max(0,t-actor.entered), turn=t-actor.pivot;
 const dir=turn<.09?actor.prev:actor.face;
 const mid=turn>=.052&&turn<.148;
 const ext=actor.before;
 const p=actions[emotion].map((v,i)=>mix((actor.from??actions[ext])[i],v,timeBlend(age,i===1?.32:.25)));
 actor.pose=p;
 actor.t=t;
 const feet=stance(t,x,height),step=feet?.step||0,sway=feet?.sway||0;
 const breath=sample((current+.3)%3.2,[[0,0],[.6,0],[1.6,1],[1.95,1],[2.9,0],[3.2,0]]);
 const foldT=sample(((foldClock??current)+.22)%5.2,fold)*mix(ext==='idle'?1:0,emotion==='idle'?1:0,timeBlend(age,.3));
 const cue=emotion==='surprised'&&age>=.24?'scold':emotion==='happy'&&age>1.05?'idle':emotion;
 const blink=[.73,3.2,7.53,7.91,12.21,17.41,19.48].some(t0=>t%20>=t0&&t%20<t0+.12);
 g.save();g.translate(x,y);g.scale(height/765,height/765);g.translate(-228,-855);
 g.lineCap='round';g.lineJoin='round';
 legs(g,feet);
 g.save();g.translate(sway,-step*5);bottom(g,sway*1.25);
 // If Shin walks across her while she points, her eyes follow first.
 // Gather both towel corners before extending the opposite hand.
 let point=emotion==='surprised'?timeBlend(age-.075,.37):ext==='surprised'?(actor.wasPointing??1)*(1-timeBlend(age,.32)):0;
 if(turn<.18)point=Math.min(point,actor.pointFrom*(1-timeBlend(turn,.17)));
 else {actor.arm=sign;point*=timeBlend(turn-.18,.23)}
 if(offering){point=offering;actor.arm=-1}
 actor.point=point;
 const deadpan=emotion==='dry'?sample(age,[[0,0],[.33,1],[.67,0],[1.34,0],[1.56,.5],[2.34,.15],[2.57,1.1],[2.98,.82]]):0
 const lean=mix(actor.prev,actor.face,timeBlend(turn,.25));
 const nod=Math.sin(Math.PI*limit(turn/.24,0,1))**2;
 const finger=sample(age,[[0,0],[.21,-22],[.34,13],[.54,4],[.9,-8],[1.04,18],[1.3,4],[1.9,0],[2.3,10],[2.6,6]]);
 g.translate(234,435);g.rotate((p[0]+.007*breath)*lean+point*(.165+finger*.001)*actor.arm);g.translate(-234,-435);
 torso(g);
 const beat=emotion==='call'?sample(age,[[0,0],[.084,-4],[.21,7],[.67,0],[.86,4],[1.18,0]]):0;
 arms(g,343+p[1]-breath*3-24*foldT+beat+step*3,228+lean*(6+foldT*9),.056*lean-foldT*.23,18+foldT*19+step*5,point,actor.arm,finger,packet);
 head(g,dir,current,(1-nod)*(p[3]-.065*deadpan+foldT*.075+point*(.21+finger*.002)+beat*.004),cue,blink,speaking,-breath*2.1+beat+step*1.8+deadpan*4+nod*7,glance??(emotion==='dry'?5:foldT>.25?-3:turn<.09?-5:0),mid);
 g.restore();g.restore()
}
