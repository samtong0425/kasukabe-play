// Indoor animation. Coordinates are the registration field of 226-C (342 x 462).
// Head, eye, mouth & hair shapes traced as a single family of turn drawings.
// All body poses use the same neck registration, sleeves, skin, socks and feet.
import {shinPaint as cel} from './cels.js'
import {placeProp} from './table.js'
import {drawBasin,drawComic} from "./basin.js"
const {ink,black,skin,red,shorts,sock}=cel
const shapes=new Map()
function path(g,d,fill=null,w=3,c=ink){
 let p=shapes.get(d)
 if(!p){p=new Path2D(d);if(shapes.size<380&&!/\.\d{3}/.test(d))shapes.set(d,p)}
 if(fill){g.fillStyle=fill;g.fill(p)}
 if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke(p)}
}
function oval(g,x,y,a,b,f,w=0,t=0){
 g.beginPath();g.ellipse(x,y,a,b,t,0,2*Math.PI);g.fillStyle=f;g.fill()
 if(w){g.strokeStyle=ink;g.lineWidth=w;g.stroke()}
}
const mask=[
 // Turn from the family photograph's three-quarter view into the doorway pose.
 // Register the eyelids, cheek and mouth together through the turns.
 ['M48 135 Q53 104 86 68 C124 20 172 2 222 11 C253 14 270 33 277 68 Q278 84 287 89 C323 104 353 137 343 174 C334 210 308 233 267 233 C188 234 106 224 56 204 Q47 201 24 212 C9 220 -1 205 1 190 C3 171 19 135 31 131 Q37 128 48 135Z',
 'M48 145 Q44 137 36 130 C54 68 131 -3 221 10 Q253 12 271 47 Q248 24 222 23 Q158 19 115 57 Q94 74 80 93 L69 91 Q51 119 48 145Z',
 'M81 141 Q131 65 171 123 M195 112 Q240 53 269 110',139,151,227,135,261,214],
 // Front stance, looking up. The ear sits below the black hair wedge.
 // One temple notch leads into the projecting cheek, never a second ear.
 ['M44 173 C40 123 45 104 59 77 C81 35 136 8 184 8 Q226 5 249 34 C268 56 259 84 261 96 Q261 101 272 104 C315 119 340 142 340 181 C340 215 321 236 274 237 Q229 231 190 230 Q103 226 51 223 Q27 236 10 232 Q-3 230 1 206 C7 170 11 156 23 155 Q35 155 44 173Z',
 'M44 173 Q36 159 27 155 Q33 96 60 68 C88 28 145 6 182 7 Q214 6 239 26 Q198 15 164 28 Q119 40 93 58 L75 72 L70 71 Q50 94 44 173Z',
 'M66 124 Q78 57 103 74 Q129 86 140 96 M175 75 Q176 18 245 69',121,137,214,109,284,224],
 // Slight turn. Register the eyes and mouth between the other two drawings.
 ['M46 152 C55 105 75 69 121 38 Q164 4 207 11 C265 15 278 58 275 93 Q272 106 287 112 C325 130 348 154 341 188 C336 219 314 237 272 236 C197 234 95 221 51 211 Q30 223 14 220 C-8 218 4 180 14 158 Q25 130 46 152Z',
 'M46 157 Q40 149 32 145 C48 81 111 12 195 9 Q239 6 262 43 Q224 21 181 34 C144 41 107 64 85 92 L75 89 Q53 118 46 157Z',
 'M74 137 Q107 62 164 111 M188 97 Q225 40 264 97',130,145,222,124,275,220]
]
function brows(g,v,mood,x,y,i){
 g.save();g.translate(x,y)
 const far=v===0&&i
 // The outside corner is short on the far brow, and long on the near one.
 const sync=mood==='sneak'?(i?-14:4):mood==='impish'?(i?2:-8):mood==='wow'?-5:mood==='sheepish'?(i?-5:3):0
 g.translate(0,sync)
 if(mood==='annoyed'){
  g.translate(i?5:-6,i?11:0);g.rotate(i?-.23:.19)
  path(g,'M-30 -67 Q-20 -68 3 -64 L26 -66 Q29 -63 26 -53 L3 -48 Q-19 -47 -31 -53Z',black,2,black)
 }else{
  if(mood==='smile'||mood==='proud')g.translate(0,5)
  // A visible strip of forehead between the hair and the thick brows.
  // Keep the pointed expression for surprise, not the resting face.
  if(!['wow','sneak','sheepish'].includes(mood)){
   if(i)g.scale(-1,1)
   const jaunty=mood==='impish'||mood==='grin'
   g.translate(i?3:(v?4:-7),(v===1?17:v===2?13:9)+(jaunty?(i?-2:3):0))
   g.rotate((i?.06:.13)+(jaunty?(i?-.14:.08):0))
   if(v)g.scale(.86,1)
   path(g,'M-43 -64 Q-39 -84 -22 -97 C-11 -106 4 -100 15 -93 L29 -83 C35 -77 28 -69 22 -70 Q0 -83 -11 -82 Q-20 -81 -30 -59 C-36 -53 -46 -57 -43 -64Z',black,1.8,black)
  }else if(v===0){
   path(g,far?
    'M-42 -75 L-19 -103 Q-12 -115 1 -115 Q13 -116 24 -91 Q30 -82 22 -81 L1 -97 L-29 -66 Q-33 -62 -42 -75Z':
    'M-57 -62 Q-43 -93 -20 -107 Q-16 -111 -11 -106 L8 -80 Q11 -73 5 -69 Q1 -67 -4 -71 L-20 -88 L-45 -59 Q-50 -57 -57 -62Z',black,1.5,black)
  }else if(v===1){
   // Inner corners lifted, different thicknesses on either side.
   path(g,i?
    'M-52 -74 C-58 -98 -41 -102 -20 -99 Q7 -94 24 -71 Q28 -62 20 -62 Q15 -60 4 -70 Q-10 -83 -23 -84 C-39 -86 -29 -63 -43 -64 Q-49 -65 -52 -74Z':
    'M-62 -51 C-61 -76 -52 -99 -31 -99 Q-13 -99 5 -82 Q13 -72 3 -70 C-10 -72 -24 -87 -33 -80 C-42 -75 -45 -59 -51 -50 Q-58 -44 -62 -51Z',black,1.7,black)
  }else{
   g.translate(-5,0)
   if(i)g.scale(-1,1)
   path(g,'M-36 -70 Q-21 -94 2 -104 Q8 -106 13 -98 L29 -76 Q33 -70 27 -68 Q21 -65 18 -69 L4 -84 Q-14 -79 -24 -61 Q-34 -60 -36 -70Z',black,1.8,black)
  }
 }
 g.restore()
}
// In the laugh the head rocks up past the silhouette of the cheek.
// Register the ear, hair and open mouth together, as in 246-C and 218-A.
function profileLaugh(g,wide,m){
 g.save()
 g.translate(wide?-74:-67,wide?-19:-8)
 g.scale(wide?.865:.835,wide?.91:.885)
 const open=m>.68,mid=m>.31
 path(g,'M155 207 Q130 90 265 54 Q334 36 350 77 C361 106 366 104 397 102 C441 95 469 118 469 158 C470 189 449 222 406 244 Q373 261 339 263 Q293 254 256 261 L175 249Z',skin,3.5)
 path(g,'M350 77 Q337 112 313 134 L286 150 L266 198 L282 238 L276 260 C217 271 148 265 109 247 C90 230 88 156 123 108 C166 45 228 19 291 25 C325 28 335 44 350 77Z',black,3,black)
 path(g,'M283 237 C257 231 236 231 246 197 Q257 170 284 153 Q296 121 304 121 Q314 121 319 139 L302 175 Q297 181 309 187 L333 202 Q337 213 327 224 C315 234 300 215 290 198',skin,3)
 path(g,'M284 154 Q268 164 258 191 Q245 221 300 215 M284 154 L281 171',null,1.65,'#aa6258')
 const blush=wide?'#dc7767':'#e18772'
 oval(g,388,133,59,20,'rgba(233,110,93,0.14)',0,-.2)
 path(g,'M337 142 L357 116 M345 157 L375 120 M365 149 L384 128 M391 144 L412 121 M409 139 L427 121 M428 142 L438 129 M292 165 L312 141 M302 166 L315 151 M303 200 L309 193 M314 212 L324 201',null,2.5,blush)
 path(g,'M363 170 Q371 146 385 153',null,2.3)
 if(wide){
  path(g,open?'M373 255 C364 222 367 159 387 160 C409 160 400 201 424 233 Q398 250 373 255Z':mid?'M379 253 C371 223 378 179 390 181 Q405 183 414 239 Q399 248 379 253Z':'M386 249 Q374 205 389 209 Q400 211 407 243 L386 249Z',cel.mouth,3.2)
 }else if(mid){
  path(g,open?'M406 244 Q364 222 371 184 C376 160 389 161 398 180 Q410 223 454 201 Q438 226 406 244Z':'M410 241 Q374 228 376 196 Q381 170 395 195 Q409 224 447 211 Q433 231 410 241Z',cel.mouth,3)
 }else path(g,'M377 205 Q395 230 429 219',null,3.2)
 g.restore()
}
function heads(g,v,mood,blink,m,gaze,down=0){
 if(v<3&&(mood==='laugh'||mood==='chuckle'))return profileLaugh(g,mood==='laugh',m)
 if(v===3||v===4){
  if(v===3){
   // Retain the same ear folds and nape as in the reverse shot.
   path(g,'M53 122 Q37 99 19 139 Q2 196 46 189 L80 158 M284 120 Q303 96 321 138 Q342 194 295 188 L276 152',skin)
   path(g,'M37 139 Q27 151 34 169 M304 138 Q315 149 308 167',null,2.4)
   path(g,'M39 135 C42 76 106 15 170 11 C241 8 303 80 301 142 C301 205 245 232 172 232 C95 233 32 197 39 135Z',black,2,black)
  }else{
   // Three-quarter away. Use a sliver of the near eye and a lifted
   // eyebrow between the round back of the head and the full profile.
   path(g,'M104 96 Q139 20 229 46 Q267 59 283 112 C359 125 347 220 279 229 Q245 235 177 222 L99 186Z',skin)
   path(g,'M55 193 C-16 148 21 36 129 15 Q207 -2 258 56 Q239 43 228 62 L206 79 L190 127 L182 169 L178 222 Q101 224 55 193Z',black,2,black)
   path(g,'M212 128 C194 74 130 114 158 167 Q175 191 202 175',skin)
   path(g,'M184 134 Q163 142 181 161',null,2,cel.lid)
   path(g,'M218 77 Q238 30 254 55 Q268 70 261 78 L246 65 Q235 79 225 86Z',black,1.8,black)
   if(blink)path(g,'M228 122 Q242 132 269 121',null,3)
   else{
    path(g,'M220 112 Q245 81 267 107',null,2.5)
    oval(g,249,128,19,24,black,0,.33)
    oval(g,255,122,6,8,cel.glint,0,.34)
   }
   path(g,'M311 205 L303 206',null,2.8)
  }
  return
 }
 const [contour,hair,arc,lx,ly,rx,ry,mx,my]=mask[v]
 path(g,contour,skin,3.15);path(g,hair,black,1.5,black)
 const proud=mood==='proud',impish=mood==='impish',angry=mood==='annoyed',happy=mood==='smile',wow=mood==='wow',caught=mood==='sheepish'
 const grin=mood==='grin'
 const glance=caught?-1:gaze||0
 brows(g,v,mood,lx,ly,0)
 brows(g,v,mood,rx,ry,1)
 if(!blink&&!angry&&!happy){
  const lid=!v?arc:v===1?'M76 121 Q100 84 150 104 M177 84 Q204 54 245 77':'M85 130 Q113 87 159 110 M190 98 Q221 68 259 93'
  path(g,lid,null,2.05,cel.lid)
 }
 for(let i=0;i<2;i++){
  const x=i?rx:lx,y=i?ry:ly,far=i&&v===0
  const slant=v===0?(i?-.61:-.46):v===1?(i?-.40:-.59):-.34
  g.save();g.translate(x,y)
  if(happy){
   g.rotate(i?.02:-.18);path(g,'M-31 4 Q-5 -18 30 0',null,3.35)
  }else if(blink){
   g.rotate(slant*.32);path(g,'M-34 0 Q0 16 32 1',null,3.4)
  }else if(angry){
   g.rotate(i?-.19:.16)
   path(g,'M-21 -4 Q-17 23 8 17 L24 -4Z',black,2);path(g,'M-34 -3 L34 -5',null,2.6)
  }else{
   const r=v===1?(i?37:39):far?34:38,h=v===1?(i?27:28):far?25:28
   // Shift the entire eye a little before turning the chin. The glint
   // alone would look as though the light had moved instead of his gaze.
   g.translate(glance*4.8,(grin?-3:0)+down*7);g.rotate(slant)
   // The near eye has a flatter lower edge. Preserve the hand-drawn taper
   // and a single cool, off-centre reflection when he glances sideways.
   g.scale(r/38,(h+(wow||caught?2:0))/28)
   path(g,'M-38 0 C-38 -18 -20 -29 0 -28 C23 -28 40 -15 38 2 C36 19 22 27 -2 28 Q-22 29 -30 20 Q-38 13 -38 0Z',black,0)
   g.translate(glance*6+1,(wow?-3:proud?-1:1)-Math.abs(glance)*2+down*5)
   if(wow)g.scale(.9,.9)
   path(g,'M-14 -5 C-8 -12 3 -14 11 -10 Q19 -5 13 6 C8 12 -8 12 -14 7 Q-19 3 -14 -5Z',cel.glint,0)
  }
  g.restore()
 }
 g.save();g.translate(mx,my)
 if(m>.18||wow){
  const a=m>.6?1:m>.33?.77:.55
  // Small talking ovals follow the underside of the cheek.
  g.translate(-2,-(wow?14:5)*a+(v===1?4:0))
  g.rotate(v===1?-.52:-.33)
  oval(g,-3,0,(wow?22:16)*a,(wow?25:13)*a,cel.mouth,2.15)
 }else if(grin){
  g.translate(-6,-3)
  path(g,'M-40 -9 Q-26 2 -9 -5 Q2 -8 10 -19 Q4 1 -12 6 Q-28 9 -40 -9Z',cel.mouth,2.6)
  path(g,'M6 -19 Q12 -20 14 -15',null,2.4)
 }else if(impish||proud||caught){
  path(g,caught?'M-27 -2 Q-14 6 -2 -1 Q2 -4 3 -8':'M-28 -4 Q-10 11 8 -7',null,3.1)
 }else if(happy){
  if(v)g.translate(-6,-8)
  g.rotate(.23);path(g,'M-37 -7 Q-14 -28 14 -23 Q35 -14 23 6 Q-23 17 -37 -7Z',cel.mouth,2.9)
 }else if(mood==='sneak')path(g,'M-16 -4 Q-10 -2 2 -4',null,3.1)
 else oval(g,0,-1,4.35,2.8,ink,0,-.46)
 g.restore()
 if(happy||impish||grin){
  for(let i=0;i<3;i++)path(g,'M'+(lx-38+i*10)+' '+(ly+40)+'l-4 10',null,2.4,cel.blush)
 }
 if(caught)path(g,'M67 148 Q58 171 60 179 Q65 190 72 181 Q75 173 67 148Z','#fff5d9',1.9,'#a06f60')
}
function hand(g,x,y,pose,mirror=false){
 g.save();g.translate(x,y);if(mirror)g.scale(-1,1)
 if(pose==='orange'){
  oval(g,8,-29,31,29,'#f69216',3.2)
  path(g,'M-17 -12 Q4 2 32 -33 Q38 2 2 -1Z','#ce531f',0)
  path(g,'M2 -55 Q-4 -74 -23 -63 Q-12 -54 2 -55Z','#69993f',2.4)
  oval(g,-8,-45,7,3,'#ffdc7a',0,-.42)
  path(g,'M-14 8 Q-25 1 -18 -14 Q-14 -23 -7 -15 L4 -7 L15 -10 Q30 -11 22 0 Q6 24 -14 8Z',skin,3.4)
 }else if(pose==='cracker'){
  path(g,'M-12 -4 Q-19 -21 -5 -21 L10 -15 Q29 -19 17 0 L18 10 Q9 25 -7 16Z',skin)
  path(g,'M-10 -16 L-16 -29 Q-20 -38 -5 -44 L2 -40 L11 -48 Q37 -40 26 -13 Q14 -3 -1 -5Z','#884b28',3.5)
  path(g,'M-12 -31 L-3 -27 L1 -33 L10 -26 L17 -34 L25 -31',null,4,'#ffc25b')
  oval(g,11,-19,3.4,3.4,'#431e23')
 }else if(pose==='point'){
  path(g,'M-7 -16 Q10 -22 51 -21 C67 -20 66 -6 48 -7 L25 -5 Q34 2 24 8 Q28 20 14 21 Q2 32 -12 13',skin,3.5)
 }else if(pose==='unfurl'){
  path(g,'M-11 -13 Q-3 -20 15 -19 L31 -21 Q39 -21 37 -13 Q35 -9 23 -8 Q31 -2 23 6 Q23 16 13 16 Q-1 26 -13 11',skin,3.45)
 }else if(pose==='loose'){
  path(g,'M-10 -12 Q-17 -22 -10 -22 L-1 -14 Q4 -27 10 -24 L11 -14 Q25 -25 26 -17 L21 -7 Q35 -10 32 -3 L24 4 Q30 8 23 12 Q2 25 -12 11',skin,3.4)
 }else if(pose==='open'){
  path(g,'M-15 -3 Q-26 -17 -21 -21 Q-18 -26 -9 -13 L-11 -32 Q-10 -41 -1 -35 L6 -18 L13 -36 Q19 -40 22 -34 L20 -16 L35 -28 Q44 -29 44 -18 L30 -6 L45 -9 Q55 -3 44 4 L21 15 Q16 24 -11 13',skin,3.4)
 }else if(pose==='remote'){
  g.save();g.rotate(.23);path(g,'M-16 17 V-55 Q-15 -61 -9 -61 H10 Q17 -61 17 -55 L14 17Z','#434452',3)
  oval(g,-7,-51,4,4,'#fa5f48')
  for(let i=0;i<6;i++)oval(g,i%2?6:-6,-38+8*(i>>1),3,2.8,'#e6e2d1')
  g.restore()
  path(g,'M-14 10 Q-19 -13 -12 -19 Q-6 -22 -2 -12 Q19 -18 18 -6 Q23 3 16 6 Q22 16 11 18 Q-4 25 -14 10',skin,3.5)
 }else path(g,'M-13 -12 Q-3 -20 9 -13 Q20 -11 17 0 Q22 9 11 13 Q7 25 -7 16 Q-20 17 -15 3Z',skin,3.6)
 g.restore()
}
function arm(g,x,y,ex,ey,hx,hy,p,mirror=false,turn=0){
 g.save();g.translate(x,y)
 const f=Math.atan2(hy-ey,hx-ex),L=Math.hypot(hy-ey,hx-ex)
 g.save();g.translate(ex-x,ey-y);g.rotate(f)
 // Round the bend inside the cuff. Leave a few pixels beneath the palm
 // so turning a raised wrist never exposes the background at the joint.
 path(g,`M0 -13 Q${L*.66} -14 ${L+1} -11 L${L+1} 11 Q${L*.64} 13 0 13 C-15 13 -16 -12 0 -13Z`,skin,3.3)
 g.restore()
 const d=Math.hypot(ex-x,ey-y)
 g.save();g.rotate(Math.atan2(ey-y,ex-x))
 path(g,`M-6 -23 Q15 -28 ${d+5} -23 L${d+9} 21 Q17 24 -7 22`,red,3.65);g.restore()
 if(p){
  g.translate(hx-x,hy-y);g.rotate(turn)
  hand(g,0,0,p,mirror)
 }
 g.restore()
}
function amount(t){
 return t<0?0:t>1?1:t*t*(3-2*t)
}
// Rotate each link independently. A slightly delayed elbow extension
// opens the shrug outwards instead of scaling both arms in place.
function offer(g,side,value,beat,pointing=false){
 const q=value,s=side,a=1.27-1.07*q+.07*beat*q
 const reach=amount((q-.05)/.95)
 const b=1.47-(pointing?2.07:2.17)*reach+.14*beat*q
 const sx=s>0?244:88,sy=222
 const ex=sx+s*(62+q*7)*Math.cos(a),ey=sy+(62+q*7)*Math.sin(a)
 const hx=ex+s*(47+q*11)*Math.cos(b),hy=ey+(47+q*11)*Math.sin(b)
 const palm=q<.24?'fist':pointing?q<.61?'unfurl':'point':q<.68?'loose':'open'
 arm(g,sx,sy,ex,ey,hx,hy,palm,s<0,s*((1-reach)*1.3+.085*beat*q))
}
function leg(g,hip,foot,fy,bend,rev,curl,shoes=false,back=false,run=0){
 g.save()
 const ax=foot,ay=fy-34
 const kx=(hip+ax)*.5+bend,ky=(ay+346)*.5-5
 if(run>.045){
  // Two angular leg pieces. The shin folds behind the lead knee while
  // the planted ankle keeps exactly the contact point from Acting.
  const x=kx+run*8,y=ky+run*4
  path(g,`M${hip-21} 334 L${x-15} ${y+10} L${ax-10} ${ay+8} L${ax+10} ${ay+7} L${x+17} ${y+10} Q${x+22} ${y} ${x+14} ${y-10} L${hip+20} 333Z`,skin,3.25)
 }else path(g,`M${hip-24} 345 Q${kx-24} ${ky} ${ax-12} ${ay+7} L${ax+10} ${ay+7} Q${kx+14} ${ky+11} ${hip+23} 345Z`,skin,3.5)
 g.translate(ax,ay);g.scale(rev?-1:1,1);g.rotate(curl)
 if(shoes){
  path(g,'M-12 -5 L11 -6 Q10 10 16 17 L16 24 L-11 25Z',sock,2.8)
  if(back){
   path(g,'M-13 9 Q-3 16 9 12 L15 7 L20 16 Q35 22 31 29 Q17 36 -16 33Z','#f5db65',3.2)
   path(g,'M-13 28 Q3 31 18 29',null,1.5,'#ae7834')
  }else{
   path(g,'M-14 9 L-2 15 Q5 13 12 6 Q18 8 19 17 L38 23 Q49 29 42 33 Q23 36 -16 31Z','#f5db65',3.2)
   path(g,'M-14 26 Q21 31 42 29',null,1.7,'#b28142')
  }
 }else path(g,'M-12 -5 L11 -6 Q10 13 18 20 L29 30 Q33 34 27 34 Q5 30 -9 27 Q-14 24 -12 17Z',sock,2.8)
 g.restore()
}
function newspaper(g){
 // One folded spread. Both thumbs are painted over, not through, the paper.
 g.save();g.translate(177,288);g.rotate(-.046)
 path(g,'M-107 -38 L-1 -34 L103 -40 L87 48 L6 54 L-94 50Z','#c4beb4',2.9)
 path(g,'M-110 -44 L0 -38 L104 -46 L94 42 L2 50 L-98 45Z','#eee9d9',3.4)
 path(g,'M0 -38 L2 48 M-6 -34 L-4 45',null,2,'#9a8e82')
 path(g,'M-96 -31 L-13 -26 M-90 35 L-12 38 M13 -27 L92 -33',null,2.5,'#80786f')
 path(g,'M-91 -22 L-54 -20 L-51 5 L-89 3Z','#aaa69a',1.8,'#81796a')
 path(g,'M-89 2 L-79 -12 L-70 -4 L-63 -16 L-52 4Z','#807b73',0)
 for(let i=0;i<4;i++){
  path(g,`M${-45+i*9} -18 l1 ${19+i%2*4}`,null,3.5,'#998f85')
  path(g,`M-85 ${10+6*i} l${i===3?42:70} 3`,null,2.1,'#a99f93')
 }
 for(let i=0;i<7;i++){
  const x=15+11*i
  path(g,`M${x} ${-18-i*.6} l-1 ${i===5?21:41} m0 6 l0 5`,null,2.6,'#9e9589')
 }
 path(g,'M23 -18 L50 -21 L49 31 L22 34Z','#736c62',0)
 for(let j=0;j<3;j++)path(g,`M31 ${-10+15*j}l12 -1 m-10 6 l9 -1`,null,3.7,'#e5dcc9')
 for(const side of [-1,1]){
  g.save();g.scale(side,1)
  path(g,'M104 17 Q117 9 108 -9 Q106 -15 99 -13 L86 -14 Q72 -12 82 -4 L89 -2 L80 0 Q74 4 82 9 L92 10 Q86 14 92 18 Q99 22 104 17Z',skin,3.4)
  g.restore()
 }
 g.restore()
}
// Grip the two rolled edges, with one thumb inside the rim. The wrist
// follows the prop's transform. The elbow folds towards the body as the
// surface rises; on an empty run the free elbow swings with the coin.
function grip(g,x,y,s,comic){
 g.save();g.translate(x,y);g.scale(-s,1)
 if(comic){
  path(g,'M-10 -15 Q-4 -19 9 -13 L17 -10 Q22 -6 12 -3 Q22 1 17 7 L13 8 Q13 17 2 16 L-7 16 Q-18 9 -16 1 Q-17 -11 -10 -15Z',skin,3.4)
  path(g,'M9 -3 L1 -4 M12 7 L1 5',null,1.9,cel.lid)
 }else{
  path(g,'M-14 5 Q-21 -14 -7 -17 L5 -19 Q20 -17 19 -7 L16 4 Q11 9 8 2 L5 -6 L4 12 Q4 24 -3 21 L-5 24 Q-10 26 -14 15Z',skin,3.4)
  path(g,'M-3 21 L-5 11',null,1.85,cel.lid)
 }
 g.restore()
}
function change(g,hx,hy,s,face){
 // The 100-yen piece is kept upright through both mirrored drawings.
 g.save();g.translate(hx,hy);g.scale(s,1)
 path(g,'M-12 7 Q-16 -8 -12 -15 Q-7 -21 -2 -12 L19 -13 Q30 -6 26 9 L20 23 L6 17 L-6 19',skin,3.2)
 g.save();g.translate(12,-12);g.rotate(.35);g.scale(s*face,1)
 oval(g,0,0,18.5,18.5,'#bdc9b7',2.8)
 path(g,'M-14 -2 Q-14 12 -1 14 M-13 -4 L-10 -7 L-10 6',null,2.2,'#586761')
 for(const x of [-2,7])oval(g,x,0,3.25,6.5,'#cad3c1',1.85)
 g.restore()
 path(g,'M-11 -12 L14 -9 Q21 -5 13 -2 L3 -1 L6 5',skin,2.85)
 g.restore()
}
function tender(g,side,face,t,step,tuck=0){
 // The empty hand is drawn by the normal stride. He brings the coin
 // forward when he has set the bowl down on the vendor's counter.
 const back=side>2
 const s=back?-face:face
 const reach=side!==0&&side!==4
 const sx=171+s*77+(s<0&&reach?27:0)
 const forward=(s===1||!reach||back)
 const ex=forward?sx+s*(45-13*tuck):sx+57
 const ey=276+s*step*8+7*tuck
 const hx=forward?ex+s*(47+step*5-17*tuck):ex+58
 const hy=(forward?264:280)+Math.sin(t*4)*3+s*step*4-14*tuck
 arm(g,sx,225,ex,ey,hx,hy,null)
 if(back)hand(g,hx,hy,'fist')
 else change(g,hx,hy,forward?s:1,face)
}
// The tracking shot in 15.mkv at 05:54 uses a completely different head
// drawing. The cheek sits ON the forearm, only one eye is visible, and
// the lower lip sticks out as he blows. Never stretch a front cel into it.
function puff(g,rush,brace,blink,speaking,t,beat,proud=false){
 path(g,'M60 176 Q36 61 144 29 Q186 5 225 15 C266 18 248 73 263 97 C271 110 290 89 311 113 C329 131 331 161 335 177 Q341 194 323 211 Q300 225 236 222 L103 198Z',skin,3.2)
 path(g,'M106 193 Q63 188 32 192 C-4 185 1 136 29 91 Q85 -6 187 8 Q217 11 238 21 Q197 19 173 30 L171 141 L122 145Z',black,2.2,black)
 path(g,'M130 132 L166 110 L173 126 L182 124 L175 181 L125 164Z',skin,0)
 path(g,'M172 125 C157 84 139 70 118 95 Q94 126 105 152 Q109 165 134 165',skin,3)
 // The upper lid drops for the two puff drawings and the short blink.
 const exert=!proud&&rush>.78&&!brace&&t%2.75<.19
 if(exert||blink){
  path(g,'M192 76 Q219 84 257 105 M193 84 Q224 92 255 108 M233 26 Q240 45 247 58',null,2.1,cel.lid)
  path(g,'M198 39 Q197 29 210 30 Q214 31 218 43 Q232 79 240 82 L250 64 Q262 55 262 72 Q263 99 249 100 Q229 102 214 80Z',black,2,black)
 }else{
  path(g,'M187 48 Q201 2 224 16 L244 31 Q249 45 238 45 L220 34 Q208 31 201 54 Q198 65 188 59Z',black,2,black)
  path(g,'M204 100 Q206 47 223 54 Q238 63 243 89',null,2.3,cel.lid)
  oval(g,231,100,19,24,black,0,-.31)
  oval(g,proud?226:236,brace&&!proud?105:96,7,8,cel.glint,0,-.18)
 }
 if(exert||brace){
  oval(g,276,127,49,14,'rgba(216,91,86,.21)',0,.23)
  path(g,'M239 119 L255 122 M241 113 L269 123 M255 113 L275 122 M285 119 L311 126 M291 127 L313 136 M295 136 L309 143',null,2.55,cel.blush)
 }
 const open=speaking>.25||brace||beat>.22
 if(proud){
  path(g,'M265 179 Q282 198 316 177 C304 206 275 211 265 179Z',cel.mouth,2.9)
 }else if(rush>.36&&!brace){
  path(g,open?'M319 167 Q337 168 348 196 Q358 213 347 215 Q339 214 333 206':'M320 170 Q338 175 343 198 Q347 208 340 207 L333 204',skin,2.9)
  if(open)path(g,'M328 172 Q336 171 347 194 Q346 200 338 194Z',cel.mouth,2.25)
 }else if(open)oval(g,305,192,20,brace?21:11,cel.mouth,2.75,.5)
 else path(g,'M280 189 Q292 200 313 186',null,3.1)
 if(brace||rush>.38&&t%2.75<.85){
  g.save();g.translate(176,70+Math.round((t%.9)*9)*3)
  path(g,'M6 0 Q-9 31 -6 44 Q-3 52 4 48 Q12 46 6 0Z','#edf5e4',1.45,'#be9983')
  g.restore()
 }
}
function sideBasin(g,op,t,face,step,rush,brace,blink,bob,beat,turn){
 const flow=Math.max(-1,Math.min(1,(op.slosh||0)*face))
 const tilt=flow*(.052+.04*brace)+.019*step
 const reach=28*rush-12*brace-20*(1-turn)
 const dx=201+reach,dy=214+6*step-6*brace
 // Lead the body with the chin, then the sleeve and then the basin.
 // On a save the hands lift first and the chin recoils to clear them.
 const x=355+reach+11*rush+flow*6-32*(1-turn),y=302-12*rush-18*brace+bob*.63+step*3
 const u=-53,v=-29
 const hx=x+u*Math.cos(tilt)-v*Math.sin(tilt),hy=y+v*Math.cos(tilt)+u*Math.sin(tilt)
 g.save();g.translate(170,337);g.rotate(.054+.19*rush-.09*brace);g.translate(-170,-337)
 path(g,'M75 289 Q175 271 265 299 L261 362 L185 369 L177 364 L171 369 L76 377Z',shorts,3)
 path(g,'M204 328 L229 337',null,2.2)
 g.restore()
 path(g,`M73 301 Q78 282 ${dx-93} 209 Q${dx-90} 179 ${dx-54} 167 L${dx+69} 173 Q${dx+87} 197 ${dx+73} 252 L254 ${321+rush*9} Q149 320 73 ${318-rush*17}Z`,red,3.3)
 // A small section of the far wrist peeks out below the cheek.
 path(g,`M${dx+11} 235 L${x-19} ${y-36} L${x-12} ${y-23} L${dx+10} 252Z`,skin,3.25)
 g.save();g.translate(x,y);g.rotate(tilt)
 drawBasin(g,0,0,200,{profile:true,full:true,slosh:flow,curd:op.curd==null?undefined:face*op.curd,danger:op.danger||0,t})
 g.restore()
 path(g,`M${dx+18} ${dy} Q${hx-34} ${hy-16} ${hx} ${hy-9} L${hx} ${hy+9} Q${hx-52} ${hy+7} ${dx+17} ${dy+29}Z`,skin,3.2)
 g.save();g.translate(hx,hy);g.rotate(tilt)
 path(g,'M-10 -9 Q-3 -15 9 -12 L13 -3 L13 16 L-6 16 Q-11 15 -10 8',skin,3.4)
 path(g,'M6 15 L5 8',null,1.85,cel.lid)
 g.restore()
 g.save()
 g.translate(dx-151+30*rush-19*brace,dy-202+4*step-12*brace)
 g.translate(165,181)
 g.rotate(-.086-.06*brace+step*.026+.038*beat)
 g.translate(-165,-181)
 puff(g,rush,brace>.39,blink,op.speaking||0,t,beat,op.proudCatch)
 g.restore()
 g.save();g.translate(dx,dy);g.rotate(Math.atan2(hy-dy,hx-dx)*.79)
 path(g,'M-88 6 Q-63 -23 -8 -32 L69 -28 L71 39 L14 44',red,3.2)
 g.restore()
}
function parcel(g,opts,side,face,t,step,bend,bob,pace=0,brace=0,turn=0,tuck=0,place=null){
 const {carry}=opts,back=side>2,empty=carry==='empty',comic=carry==='comic'
 const full=carry==='full'
 const slosh=full?face*Math.max(-1,Math.min(1,opts.slosh||0)):0
 const danger=full?Math.min(1,Math.max(0,opts.danger||0)):0
 const rise=Math.max(full?brace:0,amount((danger-.16)/.75))
 let k=(comic?190:206)/200
 // In the profile, offset the tub toward his chin, not halfway out
 // of reach. In a rear view it is behind him, visible at the cuffs.
 const dirOffset=[0,39,73,57,0][side]+(full?pace*[0,60,0,55,0][side]:0)+(side===2&&full?turn*57:0)-(side===2?20*tuck:0)
 const holding=(back?1:-1)*face
 let x=171+dirOffset+(empty?-holding*12+step*7:slosh*4)+(full?step*pace*8:0)
 let y=(comic?293:empty?315:312)+(back?-12:0)
      +(empty?Math.sin(t*3)*1.45+step*5:Math.sin(t*3.1)*1.25+bob*.56)-rise*12-(full?pace*9:0)
 let angle=(empty?.065*step-.035*holding:comic?-.035+.02*Math.sin(t*2):.048*slosh+.014*step)-bend*.0041
 // Convert the stationary tabletop point into the rotating torso frame.
 // Both palms register on this ONE rim until the bowl has landed.
 const q=place?.q||0,release=place?.release||0
 if(place){
  const theta=bend*.0041,dx=place.x-169,dy=place.y-299
  x+=(169+dx*Math.cos(theta)+dy*Math.sin(theta)-x)*q
  y+=(299+dy*Math.cos(theta)-dx*Math.sin(theta)-y)*q-13*Math.sin(Math.PI*q)
  angle+=(-theta-angle)*q
  k+=(place.width/200-k)*q
 }
 const co=Math.cos(angle)*k,si=Math.sin(angle)*k
 const anchors=[]
 for(const s of [1,-1]){
  const near=s<0,reach=dirOffset*(near?.78:.55)
  if(empty&&s!==holding){
   const x0=171+s*78
   const ex=x0+s*(43-7*step-14*tuck),ey=278+s*step*11+8*tuck
   const hx=ex+s*(48-6*step-17*tuck),hy=ey-8+s*step*7-23*tuck
   arm(g,x0,220,ex,ey,hx,hy,null)
   if(!back)change(g,hx,hy,s,face)
   else hand(g,hx,hy,'fist')
   continue
  }
  const u=s*(comic?90:94),v=comic?8:-19
  const d=amount((release-(near?.08:0))/(near?.92:.86))
  const rx=x+co*u-si*v,ry=y+si*u+co*v
  const hx=rx+(171+s*108-rx)*d+s*23*Math.sin(d*Math.PI)
  const hy=ry+((near?321:281)-ry)*d-(near?23:42)*Math.sin(d*Math.PI)
  const sx=171+s*75+(near?reach*.37:reach*.14)+q*(1-d)*29
  const joint=171+s*(116-rise*6)+reach+(empty?step*4:0)+q*((hx-sx)*.35+34)
  const ex=joint+(171+s*95-joint)*d
  const ey=278+(comic?4:0)+(back?-5:0)-rise*4+step*s*(empty?6:2)+q*(hy-280)*.52*(1-d)-d*(near?0:14)
  arm(g,sx,222,ex,ey,hx,hy,null)
  if(d>.08&&!near)hand(g,hx,hy,d<.58?'loose':'fist')
  else anchors.push({u,v,s,d,hx,hy})
 }
 g.save()
 g.translate(x,y);g.rotate(angle);g.scale(k,k)
 if(comic)drawComic(g,0,0,200)
 else drawBasin(g,0,0,200,{full,t,slosh,danger,curd:opts.curd==null?undefined:face*opts.curd})
 for(const {u,v,s,d} of anchors)if(!d)grip(g,u,v,s,comic)
 g.restore()
 for(const {s,d,hx,hy} of anchors)if(d){
  if(d<.18)grip(g,hx,hy,s,false)
  else hand(g,hx,hy,d<.62?'loose':'fist',s<0)
 }
}
export {Acting} from './steps.js'
export {heads as drawKidHead}

// x,y is the projection of the floor point. Plant stays in world space despite perspective.
export function drawKid(g,w,a,h,t,op={}){
 const {mood='idle',speaking=0,look=0,lean=0,carry}=op
 const coinOnly=carry==='coin'
 const occupied=carry==='comic'||carry==='empty'||carry==='full'||coinOnly
 const gesture=occupied?'':op.gesture||''
 const z=h/452,dir=a.shown,face=dir===0||Math.abs(dir)===4?1:Math.sign(dir),side=Math.abs(dir),back=side>2
 let view=side===4?3:side===3?4:side===0?1:side===1?2:0
 const moving=!!a.walk
 const pace=op.rush!=null?amount(+op.rush):op.shoes?a.pace||0:0
 const carryFull=carry==='full'
 const brace=carryFull?amount(op.steady!=null?+op.steady:((op.danger||0)-.38)/.5):0
 const enter=moving?amount((a.striding||.16)/.13):1-amount((a.rest??1)/.17)
 const courier=carryFull&&side===2&&(op.shoes||op.rush||op.steady)
 // At the edge of the wide street shot, gather the bowl to his chest.
 // Closeups and travelling cameras pass local points without bounds.
 const street=op.shoes&&w.bounds
 const clear=street?(face<0?w.x:960-w.x)/z:Infinity
 const gather=street?amount((240-Math.min(w.x,960-w.x)/z)/47):0
 const extend=amount((clear-232)/123)
 const turn=courier&&!op.setDown?(op.profile?1:Math.max(enter,brace,pace)*extend):0
 const inward=street?Math.max(-54,Math.min(54,Math.max(0,199-w.x/z)-Math.max(0,199-(960-w.x)/z)))*face:0
 const blink=op.blink||[1.4,3.16,5.11,7.6,11,13.4,15,18.5].some(v=>t%20>=v&&t%20<v+.102)
 const actBeat=op.accent||0
 const reach=gesture==='point'&&!moving&&!back
 const spread=gesture==='spread'&&!moving&&!back
 const snack=gesture==='snack'||gesture==='bite'||gesture==='orange'
 const stash=gesture==='hide',paper=gesture==='paper',packet=gesture==='packet'
 const think=gesture==='thinking'&&!moving&&!back
 // A delivery can use a continuous close-up: ease to contact first,
 // then withdraw the fingers. No changes to input or the world position.
 const setDown=carryFull&&!back&&op.setDown
 const q=setDown?amount(setDown.progress):0,release=setDown?amount(setDown.release||0):0
 const stoop=q*(1-release)
 const b=(a.bob||0)*(carryFull?.66:1)-stoop*9
 const drift=(a.shift||0)*face
 const scene=setDown?.table&&g.getTransform()
 g.save();g.translate(w.x,w.y);g.scale(z*face,z);g.translate(-171,-453);g.lineCap='round';g.lineJoin='round'
 const feet=a.feet?[...a.feet]:[{x:-52,y:0,s:-1,lift:0},{x:55,y:0,s:1,lift:0}]
 const settling=op.shoes&&side===2&&a.end&&a.landing&&a.rest<.168
 const depth=moving||settling?Math.abs(a.v):1
 const separation=feet[0].x-feet[1].x
 const hipSpan=Math.min(a.hips??50,Math.abs(separation)*.5)
 const lateral=(moving||settling)&&depth<.52
 if(lateral)feet.sort((a,b)=>(b.s-a.s)*face)
 else feet.sort((a,b)=>a.y-b.y)
 for(const f of feet){
  const hip=171+drift+(f.x>=(feet[0].x+feet[1].x)*.5?1:-1)*face*hipSpan
  const delta=171+f.x*face-hip,trail=f.x*(a.u||0)<0
  const knee=(a.u||0)*face
  const bend=moving||settling?knee*(f.lift*.65+4)+Math.max(-9,Math.min(14,delta*.11)):0
  const outward=(!moving&&!settling||depth>.82||side===0||side===4)?f.s*face<0:knee<0
  const spring=lateral&&op.shoes&&side===2&&knee>.55?pace*(carryFull?.67:1):0
  const phase=settling?a.end.phase:a.phase
  const p=Number.isFinite(phase)?phase:0
  const raised=(settling?a.landing[f.s>0?1:0].lift:f.lift)>.001
  // Roll off the tip of the yellow shoe. The toe remains on the same
  // floor point as its heel lifts. The next drawing unwinds in midair.
  const toe=spring*(raised?1-amount(p/.39):amount((p-.56)/.44))
  const roll=1.09*toe
  const tx=38*(1-Math.cos(roll))+31*Math.sin(roll)
  const ty=31*(1-Math.cos(roll))-38*Math.sin(roll)
  const reach=raised?amount((p-.48)/.23)*(1-amount((p-.77)/.23))*spring:0
  const curl=roll-.5*reach+(lateral&&trail?f.lift*.008:0)
  let ankle=f.x*face+tx
  if(street){
   // Clamp the actual shoe at the street boundary while the upper body
   // gathers the props. A planted shoe is still fixed in world space.
   const near=(face>0?w.x:960-w.x)/z
   ankle=Math.max(-near+(outward?60:45),Math.min(clear-(outward?45:60),ankle))
  }
  leg(g,hip,171+ankle,453+f.y-f.lift+ty,bend,outward,curl,op.shoes,back,spring)
 }
 g.save()
 const bend=(a.lean||0)*face+lean+stoop*33
 g.translate(drift+inward,-b+actBeat*1.4)
 const step=(a.swing||0)*face
 const swing=step,front=side===0||side===4
 if(turn>.43){
  sideBasin(g,op,t,face,step,pace*extend,brace,blink,b,a.reach||0,amount((turn-.43)/.57))
  g.restore();g.restore()
  return
 }
 // Arms are assigned to a single pose before applying the layer order.
 // An occupied near hand must never get a second hand on the hip.
 const held=snack||paper||stash||packet
 const boast=gesture==='boast'&&!moving&&!back
 const freeNear=!held&&!think&&!boast
 function strideArm(near){
  const s=near?-1:1
  if(front){
   const f=s*swing*(back?-1:1)
   arm(g,171+s*76,222,171+s*(96-12*f),282-11*f,171+s*(102-21*f),315-25*f,'fist')
  }else{
   // Swing the elbow opposite the planted foot, then fold the forearm
   // toward the chest. Arm length remains constant at both extremes.
   const amt=near?swing:-swing
   const shoulder=near?92:243
   const arc=amt*(.91+.33*pace)+s*.08
   const fore=arc+.42+Math.max(0,amt)*.27+pace*(.22+Math.max(0,amt)*.37)
   const x=shoulder+65*Math.sin(arc),y=219+65*Math.cos(arc)
   arm(g,shoulder,219,x,y,x+48*Math.sin(fore),y+48*Math.cos(fore),'fist')
  }
 }
 const tuck=op.hide??amount((t-2.74)/.25)
 const pride=op.boast??1
 // The free wrist keeps swinging through the front turn. Swapping the
 // drawing order on the far side keeps the biscuit in the same hand.
 const hiddenFar=stash&&!back&&face<0
 function tuckArm(){
  const arc=Math.sin(Math.PI*tuck)
  const x=80-40*tuck-18*arc,y=285-18*tuck-3*arc
  arm(g,82,223,x,y,79+20*tuck-65*arc,337-47*tuck-8*arc,'cracker',false,-arc*.24)
 }
 function far(){
  if(packet){arm(g,239,225,280,267,278,301,'fist');return}
  if(hiddenFar){
   g.save();g.translate(342,0);g.scale(-1,1);tuckArm();g.restore()
  }else if(boast){
   const elbow=1.45-.9*pride,wrist=1.56-.56*pride
   const x=90-63*Math.cos(elbow),y=219+64*Math.sin(elbow)
   arm(g,90,219,x,y,x+43*Math.cos(wrist),y+47*Math.sin(wrist),'fist',true)
  }
  else if(paper)arm(g,239,225,300,288,274,293,null)
  else if(reach)offer(g,1,op.reach??1,actBeat,true)
  else if(spread)offer(g,1,op.open??1,actBeat)
  else if(moving||a.rest<.115)strideArm(false)
  else if(back)arm(g,241,222,284,288,295,323,'fist')
  else{
   // Front view reveals the second cuff. Three-quarter view keeps it behind the shirt.
   path(g,'M235 204 Q280 193 284 226 L283 264 L247 267Z',red)
   path(g,'M260 265 L279 264 L275 303 Q289 310 275 318 L257 327 L253 315 Q252 305 258 301Z',skin)
  }
 }
 function near(){
  if(paper)arm(g,99,224,51,288,81,293,null)
  else if(stash&&!hiddenFar)tuckArm()
  else if(snack&&back)arm(g,87,226,40,280,31,292,gesture==='orange'?'orange':'cracker',true)
  else if(!freeNear&&!hiddenFar)return
  else if(spread)offer(g,-1,op.open??1,actBeat*.76)
  else if(moving||a.rest<.115)strideArm(true)
  else if(back)arm(g,86,205,64,279,73,316,'fist')
  else if(gesture==='shy')arm(g,79,205,23,200,52,137,'fist')
  else{
   path(g,'M71 274 L95 276 L91 332 Q99 345 90 352 L78 355 Q62 347 69 337 L75 332Z',skin)
   path(g,'M93 216 Q68 207 57 226 L54 278 Q81 283 106 279 L110 248',red)
  }
 }
 if(paper&&back){
  // Only the edges peek out behind the torso as he turns.
  path(g,'M47 248 L289 244 L285 297 L57 298Z','#eee9d9',3.3)
  path(g,'M50 257 L284 253 M53 269 L280 264',null,2.2,'#877e76')
 }
 if(!occupied&&(!front||paper))far()
 const behind=(stash&&!back&&!hiddenFar&&tuck>.52)||(snack&&back)||paper
 if(behind)near()
 if(coinOnly){
  if(back)tender(g,side,face,t,step,gather)
  if((back?-face:face)<0)far()
 }else if(occupied&&back)parcel(g,op,side,face,t,step,0,b,pace*extend,brace,0,gather)
 path(g,'M75 294 Q159 276 262 295 L263 355 L183 365 L178 357 L169 366 L76 378Z',shorts,2.9)
 path(g,'M173 358 L182 353',null,3)
 g.save();g.translate(169,299);g.rotate(bend*.0041);g.translate(-169,-299)
 path(g,'M72 338 Q75 308 73 287 L68 213 Q62 184 82 176 L248 171 Q267 179 267 230 L263 275 L264 319 Q247 323 231 321 Q154 337 72 338Z',red)
 if(coinOnly){
  if((back?-face:face)>0)near()
  if(!back)tender(g,side,face,t,step,gather)
 }else if(occupied){
  if(!back){
   if(scene){
    g.save()
    g.setTransform(scene.a,scene.b,scene.c,scene.d,scene.e,scene.f)
    setDown.table(g)
    g.restore()
   }
   const place=setDown?{q,release,x:171+(setDown.x-w.x)*face/z-drift-inward,
    y:453+(setDown.y-w.y)/z+b-actBeat*1.4,width:setDown.w/z}:null
   parcel(g,op,side,face,t,step,bend,b,pace*extend,brace,Math.min(1,turn/.43),gather,place)
  }
 }else{
  if(front&&!paper)far()
  if(!behind)near()
 }

 g.save()
 g.translate(167,196)
 if(op.chin&&!back){
  const nod=amount(op.chin)
  g.translate(-6*nod,-5*nod)
  g.rotate(-.139*nod)
 }
 if(occupied&&!back){
  const down=carry==='comic'?.08+.02*Math.sin(t*3):carry==='full'?.079*amount(op.danger||0):0
  g.rotate(down)
 }
 g.rotate((mood==='impish'?-.018:mood==='wow'?-.062:mood==='smile'?-.055:0)+(step*.022)+(op.tilt||0)*((mood==='laugh'||mood==='chuckle')?1:.56)+actBeat*.035)
 g.translate(-167,-196)
 if(side===2&&pace*extend>.42&&(!occupied||carry==='empty')&&!gesture){
  puff(g,pace,brace>.4,blink,speaking,t,a.reach||0)
 }else{
  if(carryFull&&pace>0)g.translate(step*3*pace,-5*pace)
  const inspect=setDown?1-amount(release*1.8):carryFull?.49*brace:0
  heads(g,view,brace>.47&&!back?'wow':mood,blink,speaking,look*face,inspect)
  if(brace>.37||carryFull&&pace>.79&&back){
   g.save();g.translate(back?90:66,112+Math.round(t*12%7)*2)
   path(g,'M0 -3 Q-17 33 -8 40 Q0 49 8 41 Q13 37 0 -3Z','#edf5e4',1.6,'#ac846c')
   g.restore()
  }
 }
 g.restore()
 if(boast){
  g.save()
  g.translate(224,227)
  g.rotate((1-pride)*1.65+actBeat*.073*pride)
  g.translate(-224,-227)
  path(g,'M201 231 L278 184 Q284 179 290 184 L307 218 L261 252 Q238 276 221 252',red,3.7)
  path(g,'M289 186 Q313 177 318 162 L323 148 Q327 141 332 149 L330 162 L341 146 Q348 140 348 150 L342 164 Q359 149 358 160 L348 177 Q328 198 304 206Z',skin,3.3)
  g.restore()
 }else if(packet){
  // Shoulder, elbow and thumb close in that order. The package is painted
  // in the same local frame as the hand, not a second independent sprite.
  const q=op.lift??1,x=257-39*q,y=315-40*q+4*(op.rustle||0)
  arm(g,97,226,139+q*4,295-6*q,x-36,y+10,null)
  g.save();g.translate(x,y);g.rotate(-.06+.19*q)
  if(op.packetVisible!==false)placeProp(g,'snack',0,0,2.72,0,1.41)
  grip(g,-37,6,-1,true)
  g.restore()
 }else if(paper&&!back){
  g.save();g.translate(0,Math.round(Math.sin(t*5)*3));newspaper(g);g.restore()
 }else if(snack&&!back){
  // Catch, nibble, recoil, then take the biscuit round behind the hip.
  // The middle drawing sits in front of the shirt, clear of the chin.
  const story=gesture==='bite'&&t>=1.02&&t<2.74
  const lift=op.raise??(story?1-amount((t-2.38)/.36):1)
  const bite=op.bite??(story?amount((t-1.02)/.21)*(1-amount((t-1.8)/.3)):gesture==='bite'?1:0)
  const nibble=op.bite===undefined&&t>1.24&&t<1.79?Math.sin((t-1.24)*Math.PI*4/.55):0
  const orange=gesture==='orange'
  const hx=view===1?267:view===2?252:246
  const hy=view===1?250:249
  const x=79+lift*(104+bite*(hx-183))
  const y=337+lift*((orange?-40:-49)+bite*(hy-288)+nibble*4)
  const ex=80+lift*(52+(hx-183)*.61*bite),ey=285+lift*(19-13*bite+13*Math.sin(Math.PI*lift))
  arm(g,81+lift*(14+13*bite),222+lift*15,ex,ey,x,y,orange?'orange':'cracker',false,bite*.11)
 }else if(think){
  const q=op.think??1
  const e=80+(view===1?73:63)*q,f=285+10*q+7*Math.sin(q*Math.PI)
  const rotation=1.55-(view===1?2.22:view===2?2.28:2.24)*q
  const l=54+(view===1?3:view===2?9:16)*q
  arm(g,82+20*q,222+17*q,e,f,e+l*Math.cos(rotation),f+l*Math.sin(rotation),'fist')
 }

 g.restore();g.restore();g.restore()
}
