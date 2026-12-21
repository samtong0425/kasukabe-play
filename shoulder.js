// Listening pose, drawn from behind the near shoulder. Origin at the
// collar, in the same local coordinates as the V-neck and the nape.
import {misaePaint as c} from './cels.js'

const paths=new Map()
function ink(g,d,fill,w=2.25,color=c.ink){
 let p=paths.get(d)
 if(!p){p=new Path2D(d); paths.set(d,p)}
 if(fill){g.fillStyle=fill;g.fill(p)}
 if(w){g.strokeStyle=color;g.lineWidth=w;g.stroke(p)}
}

// The tuft, side locks and lower scallops change shape on the take.
// Three drawings let the ends of the hair settle after the head stops.
const hair=[
 'M-218 -28 C-241 -56 -231 -122 -209 -137 Q-201 -143 -182 -150 C-176 -154 -180 -178 -162 -180 L-137 -182 Q-129 -182 -131 -193 Q-135 -207 -119 -206 L-84 -204 Q-76 -204 -70 -213 L-18 -266 Q-12 -274 0 -268 Q57 -237 88 -212 Q94 -207 106 -208 L144 -209 Q159 -209 157 -195 Q154 -176 167 -175 C213 -170 234 -127 229 -82 C227 -56 208 -35 188 -31 Q169 -26 156 -36 Q139 -49 122 -41 C104 -31 97 -27 82 -35 Q70 -43 55 -39 C42 -34 27 -37 16 -45 Q1 -58 -22 -48 Q-38 -41 -48 -34 C-68 -22 -84 -24 -96 -32 Q-108 -41 -127 -30 Q-151 -16 -166 -15 Q-202 -8 -218 -28Z',
 'M-220 -27 C-244 -57 -231 -119 -211 -135 C-200 -144 -188 -143 -183 -149 Q-178 -154 -174 -171 Q-172 -179 -157 -179 L-136 -180 Q-126 -182 -129 -195 Q-131 -208 -118 -206 L-86 -204 Q-74 -204 -69 -214 L-16 -266 Q-10 -274 0 -267 Q56 -238 87 -213 Q94 -208 107 -209 L143 -211 Q158 -212 157 -199 Q155 -177 166 -176 C209 -174 232 -133 228 -89 C226 -53 204 -35 184 -32 Q166 -29 155 -38 Q139 -50 123 -42 Q98 -26 82 -36 Q67 -44 56 -40 C41 -35 29 -37 17 -46 Q0 -59 -20 -49 Q-34 -44 -51 -33 C-73 -21 -86 -22 -99 -32 Q-112 -40 -132 -27 Q-153 -13 -173 -13 Q-201 -9 -220 -27Z',
 'M-214 -31 C-236 -54 -232 -121 -209 -139 Q-202 -145 -183 -151 C-176 -155 -180 -178 -163 -181 L-138 -182 Q-131 -182 -132 -195 Q-134 -209 -119 -207 L-84 -204 Q-77 -204 -70 -213 L-17 -266 Q-11 -274 0 -268 Q56 -238 88 -211 Q94 -206 107 -207 L143 -208 Q159 -208 157 -193 Q155 -175 168 -173 C216 -168 237 -122 231 -78 Q224 -39 192 -29 Q171 -24 157 -35 Q141 -47 124 -39 C103 -27 98 -29 85 -34 Q70 -42 56 -38 C41 -33 27 -36 16 -45 Q1 -57 -23 -48 Q-38 -41 -48 -34 Q-73 -18 -94 -33 Q-108 -42 -124 -32 C-149 -17 -189 -2 -214 -31Z'
]
function shoulders(g,lift){
 // Lift the cuff, shoulder tip and seam together, letting the collar
 // and belt stay anchored even at the peak of her reaction.
 const a=(b,c)=>Math.round((b+(c-b)*lift)*10)/10
 ink(g,`M${a(-193,-194)} ${a(199,197)} L${a(-204,-201)} ${a(196,174)}
  Q-195 123 ${a(-187,-190)} ${a(60,65)} Q-185 31 ${a(-159,-164)} 25
  Q-87 14 ${a(-44,-43)} ${a(-2,2)} L${a(43,47)} ${a(-9,-11)}
  Q96 ${a(0,-9)} ${a(155,150)} ${a(1,-10)} Q183 ${a(2,-11)} ${a(185,189)} ${a(26,19)}
  L${a(193,198)} ${a(176,155)} L${a(163,161)} ${a(180,163)} L149 194 L125 302 H-139 L-149 205Z`,c.blouse)
 ink(g,`M${a(-204,-199)} ${a(195,174)} L-156 ${a(196,178)} Q-141 188 -130 216 L-142 296 C-162 296 -181 283 -187 257Z
  M160 ${a(178,162)} L${a(193,197)} ${a(174,154)} C196 205 207 244 174 265 L143 283 L129 234Z`,c.skin)
 ink(g,'M-158 140 Q-160 222 -148 250 L-155 327 H141 Q134 304 141 266 Q155 190 151 100',c.blouse)
 ink(g,`M${a(151,145)} ${a(155,133)} L${a(142,135)} 111 M-159 148 L-155 122`,null,1.4,c.detail)
 ink(g,'M-54 -95 L48 -86 Q47 -22 69 -5 Q-4 22 -72 7 Q-44 -20 -54 -95Z',c.skin)
 ink(g,'M-53 -84 L47 -82 Q46 -52 55 -26 L-46 -21Z',c.neck,0)
 ink(g,'M-69 7 Q-17 25 68 -5',null,1.6,c.detail)
 // Plain green back in this episode. The skirt starts below the crop.
 ink(g,'M-155 292 Q-31 304 140 291 L146 338 L-155 338Z',c.skirt,2.2)

}

// Shoot on twos. Pauses hold the drawing; the shoulder follows the
// first turn by a cel and the last curls catch up after the recoil.
// [frame, head x, head y, head rotation, hair drawing, shoulder x, shoulder y, lift]
const poses=[
 [0,0,0,0,0,0,0,0],
 [8,1,-1,.008,0,0,0,0],
 [9,5,-3,.031,1,1,-1,0],
 [10,8,-4,.044,2,2,-2,0],
 [12,6,-2,.036,0,2,-1,0],
 [16,4,-2,.024,0,2,-1,0],
 [17,2,-5,-.012,2,2,-1,0],
 [18,-3,-10,-.074,2,0,-4,1],
 [19,-6,-11,-.086,1,-2,-5,1],
 [21,-4,-7,-.061,0,-2,-3,1],
 [25,-3,-6,-.055,0,-2,-3,1],
 [29,0,-4,-.038,0,-1,-3,1],
 [30,4,-2,-.023,1,0,-1,0],
 [31,10,2,.009,1,3,0,0],
 [32,12,4,.018,2,4,1,0],
 [34,10,3,.01,0,4,1,0],
 [38,9,2,.003,0,4,0,0],
 [39,2,-5,-.029,2,1,-2,0],
 [40,-7,-10,-.05,2,-3,-4,1],
 [41,-9,-12,-.063,1,-5,-6,1],
 [43,-6,-8,-.035,0,-4,-4,1],
 [48,-4,-6,-.027,0,-2,-3,0]
]
// Continuous head and torso paths between exposure keys. Keep the hair
// contour on its drawn cel so that it follows the turn rather than melting.
function inbetween(i,n,f){
 const p=poses[i],q=poses[i+1]
 if(!q||f<=p[0])return p[n]
 const span=q[0]-p[0],u=(f-p[0])/span
 const prev=poses[i-1],next=poses[i+2]
 const d=(q[n]-p[n])/span
 const tangent=(a,b)=>{
  if(!a||!b)return 0
  const e=(b[n]-a[n])/(b[0]-a[0])
  return e*d>0?2*e*d/(e+d):0
 }
 const a=tangent(prev,p),b=tangent(q,next)
 return p[n]+(q[n]-p[n])*u*u*(3-2*u)+span*u*(1-u)*((1-u)*a-u*b)
}
export function shoulder(g,t,op={}){
 const frame=Math.max(0,(t-(op.start??12.86))*12)
 let i=poses.length-1
 while(i>0&&poses[i][0]>frame)i--
 const at=n=>inbetween(i,n,frame)
 const lift=Math.round(at(7)*10)/10
 g.save()
 g.lineJoin='round';g.lineCap='round'
 g.save();g.translate(at(5),at(6));shoulders(g,lift);g.restore()
 g.translate(at(1),at(2)-42);g.rotate(at(3));g.translate(0,42)
 ink(g,hair[poses[i][4]],c.hair,2.55)
 g.restore()
}
