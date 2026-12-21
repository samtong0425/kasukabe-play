// Reverse angle, registered at the centre of the collar. Keep the outlines of
// the head, ears, sleeves and fingers on separate, deliberately held drawings.
import {shinPaint as paint} from './cels.js'
const {ink,skin,black,red,sock,shorts}=paint
const paths=new Map()
function draw(g,d,fill,weight=1.8,line=ink){
 let path=paths.get(d)
 if(!path){path=new Path2D(d);paths.set(d,path)}
 if(fill){g.fillStyle=fill;g.fill(path)}
 if(weight){g.strokeStyle=line;g.lineWidth=weight;g.stroke(path)}
}

// An accent in the second half of her question, then hold his head on
// the new line of sight. Time is the scene clock, not the frame count.
// [tilt, turn, chin up, left cuff, right cuff]
const listen=[
 [0,0,0,0,0],[-.018,-1,0,-.009,.013],[-.037,-3,1,-.03,.05],
 [-.077,-5,2,-.068,.087],[-.058,-4,2,-.095,.094],
 [-.043,-3,1,-.18,.18],[-.022,-2,1,-.21,.227]
]
function head(g,turn,chin){
 const low=chin*2
 // His ears lag the crown when he looks up. Leave a little more of the
 // nearer ear in view and retain the narrow fold on the other side.
 g.save()
 g.translate(turn*.43,low)
 draw(g,'M-101 -86 C-111 -94 -122 -78 -124 -57 Q-128 -24 -108 -29 Q-93 -30 -87 -48Z',skin)
 draw(g,'M-105 -68 Q-112 -62 -108 -46',null,1.5)
 draw(g,'M94 -79 Q105 -103 118 -76 C129 -55 126 -21 103 -33 Q91 -35 89 -49Z',skin)
 draw(g,'M99 -67 Q108 -62 104 -50',null,1.45)
 g.restore()
 g.translate(turn,-low)
 draw(g,chin>1.96
  ?'M-105 -74 C-102 -123 -44 -158 1 -158 C54 -159 100 -113 103 -77 C108 -28 52 -7 -1 -7 C-60 -7 -112 -33 -105 -74Z'
  :'M-105 -75 C-101 -122 -43 -163 4 -163 C54 -163 97 -118 102 -79 C111 -33 59 -8 3 -8 C-56 -6 -111 -31 -105 -75Z',
  black,1.85,black)
}
function arms(g,left,right,tv,remote,wrist){
 g.save()
 g.translate(-63,-24);g.rotate(left);g.translate(63,24)
 draw(g,'M-124 34 L-130 37 L-148 28 Q-150 29 -141 39 L-156 49 Q-159 53 -144 51 Q-156 64 -139 56 Q-141 69 -136 64 L-130 56 Q-124 63 -124 57 L-124 47 L-116 42Z',skin,1.7)
 draw(g,'M-47 -34 Q-59 -37 -72 -26 Q-102 -1 -129 33 L-121 45 Q-85 32 -60 12 L-40 -1Z',red)
 g.restore()
 if(tv){
  // Index finger and the bent knuckles are one contour; the cuff covers
  // the wrist, never the fingertip or the lower edge of the hand.
  g.save()
  g.translate(73,-16)
  g.rotate(wrist)
  g.translate(-68,16)
  if(remote){
   draw(g,'M120 -13 L143 -42 L138 -65 L159 -70 L170 -48 L163 -25 L131 3Z',skin)
   draw(g,'M138 -38L136 -93Q138 -98 143 -98L166 -99Q171 -98 171 -93L172 -34Q171 -30 165 -31L144 -30Z','#363443')
   draw(g,'M141 -77L140 -93L164 -94L165 -77Z','#6a6b79',1)
   draw(g,'M145 -89H151L152 -83H145Z','#e46d50',1.3)
   draw(g,'M157 -89H162V-84H157Z M145 -74H152V-69H145Z M156 -74H163V-69H156Z','#eaefda',1.2)
   draw(g,'M139 -39Q130 -51 137 -59Q143 -67 150 -62Q154 -59 150 -56L146 -49 M172 -57Q180 -57 178 -47Q183 -40 175 -35Q177 -24 161 -23L148 -14',skin)
   draw(g,'M175 -48L168 -47M175 -37L166 -36',null,1.45)
  }else{
   draw(g,'M119 -11 L144 -40 Q141 -51 146 -53 Q149 -55 153 -49 L162 -66 Q167 -75 171 -71 Q174 -68 167 -52 Q177 -54 176 -46 Q183 -44 179 -36 Q183 -28 167 -23 L160 -22 L133 4Z',skin)
   draw(g,'M167 -52 L164 -45 M176 -46 L171 -40 M179 -36 L174 -33',null,1.35)
  }
  draw(g,'M49 -37 Q69 -38 88 -21 L106 -9 L130 -30 Q142 -18 153 -9 L119 20 Q106 30 93 27 L61 14Z',red)
  g.restore()
 }else{
  g.save()
  g.translate(62,-22);g.rotate(right);g.translate(-62,22)
  draw(g,'M113 36 L121 45 Q123 51 120 56 Q120 61 128 53 L132 63 Q134 67 136 55 L142 62 Q147 66 144 55 L155 59 Q160 59 144 43 L138 38 Q146 34 143 32 Q142 30 125 34 L118 29Z',skin,1.7)
  draw(g,'M40 -32 Q64 -40 75 -26 L123 27 Q118 38 112 42 L64 18 L37 6Z',red)
  g.restore()
 }
}
function base(g){
 draw(g,'M-62 112 L-59 140 L-58 151 L-41 151 L-36 110Z M33 108 Q37 127 40 147 L58 150 L62 108Z',skin)
 draw(g,'M-58 142 L-40 142 L-40 169 Q-42 174 -48 174 L-75 173 Q-78 171 -72 167 L-59 160Z M40 142 L58 143 L59 162 L72 169 Q78 173 71 174 L42 174 Q37 173 39 166Z',sock)
 draw(g,'M-66 65 Q-15 52 66 66 L73 119 Q39 123 8 123 L2 116 L-2 124 Q-34 126 -72 123Z',shorts)
 draw(g,'M2 116 L-3 111',null,1.7)
}
export function reverseKid(g,t,op={}){
 const age=op.age??1
 const tv=!!op.tv
 const keys=[9.06,9.18,9.25,9.34,9.48,9.99,10.14]
 let i=0
 while(i<keys.length-2&&t>=keys[i+1])i++
 const q=Math.min(1,Math.max(0,(t-keys[i])/(keys[i+1]-keys[i])))
 const beat=q*q*(3-2*q)
 const wrist=.1*Math.cos(age*16)*Math.exp(-age*6)
 const [tilt,turn,up,a,b]=tv?[.052-wrist*.3,5,2,-.18,0]:
   listen[i].map((p,j)=>p+(listen[i+1][j]-p)*beat)
 g.save()
 g.lineCap='round';g.lineJoin='round'
 base(g)
 arms(g,a,b,tv,op.remote,wrist)
 // Both shoulders join behind the head. Only ink the side seams below
 // the sleeves, to keep the back of his shirt one uninterrupted red.
 draw(g,'M-65 -28 L64 -30 L66 10 Q65 47 70 85 Q7 89 -70 87 Q-65 38 -67 10Z',red,0)
 draw(g,'M-67 6 Q-65 38 -70 87 Q7 89 70 85 Q65 47 66 8',null)
 g.rotate(tilt)
 head(g,turn,up)
 g.restore()
}
