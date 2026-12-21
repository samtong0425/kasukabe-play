// 226-C 05:15. The television and its smoked-glass stand share one angled front.
// All dimensions use the room's 960x540 layout.
const contour='#142931'
const curves=new Map()
function shape(g,d,fill,stroke=contour,w=1.32){
 let p=curves.get(d)
 if(!p){p=new Path2D(d);curves.set(d,p)}
 if(fill){g.fillStyle=fill;g.fill(p)}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}
 return p
}
function oval(g,x,y,w,h,c,r=0,s='#392a30',edge=1.16){
 g.beginPath();g.ellipse(x,y,w,h,r,0,Math.PI*2)
 g.fillStyle=c;g.fill()
 if(s){g.strokeStyle=s;g.lineWidth=edge;g.stroke()}
}
function cabinet(g){
 const p=(...args)=>shape(g,...args)
 p('M5 353L40 381L171 358L153 325L6 328Z','#154624ac',null)
 // Four short feet, two seen from the room.
 p('M37 368L50 366L50 378L38 381ZM150 350H163V361L151 363Z','#183339')
 p('M6 265L39 289L39 375L6 349Z','#3f526c')
 p('M39 289L169 272L169 354L39 375Z','#536989')
 p('M40 366L168 346V354L40 375Z','#35466b')
 p('M45 294L163 278V343L45 362Z','#253754')
 // Mint reflected carpet. The two clipped diagonal bands echo the rear glazing.
 p('M49 298L159 283L159 339L49 356Z','#7d9bc8')
 g.save()
 g.clip(curves.get('M49 298L159 283L159 339L49 356Z'))
 p('M23 361L85 288L112 282L49 357Z M81 357L143 281L173 279L116 351Z','#a6c4e6',null)
 p('M48 310L55 304V341L50 349Z M94 347L151 282H154L100 347Z','#b9d4eb',null)
 g.restore()
 p('M103 290L103.5 348',null,contour,1.55)
 p('M96 291L103 290L103 302L96 303ZM104 290L111 289L111 301L104 302Z','#d6e0ee',contour,1.35)
 // Blue-grey set with a deep rear shell and narrow dark bezel.
 p('M7 164L132 159L168 165L40 175Z','#526983')
 p('M7 164L40 175L39 287L6 268Z','#374663')
 p('M7 214L24 223L24 277L6 268Z','#2b3a54',null)
 p('M7 214L24 223V277 M24 223L25 170',null,'#284c55',1.04)
 p('M40 175L168 165L169 273L39 290Z','#354560')
 p('M44 179L164 169L165 268L44 283Z','#192637')
 p('M44 179L164 169L165 268',null,'#283950',1.22)
 p('M57 186Q100 181 150 179Q155 179 155 184Q158 216 156 251Q156 257 152 257Q110 264 58 269Q54 269 54 263Q51 224 53 193Q53 187 57 186Z','#182f38',contour,.88)
 p('M41 288L168 271V274L41 291Z','#254751',contour,.95)
}
function programme(g,t,rabbit){
 // Animate the two TV programmes on held drawings, independently of display fps.
 const frame=Math.floor(t*12), dark='#392a30'
 g.fillStyle=rabbit?'#74c9db':'#565a9b';g.fillRect(-15,-9,142,109)
 for(let i=0;i<4;i++){
  const a=(frame*(.5+.18*i)+i*41)%160-25,b=13+(i*17)%45
  const tone=rabbit?'#f7f2da':'#aeb4df'
  oval(g,a,b,14,4,tone,0,null);oval(g,a+3,b-3,7,5,tone,0,null)
 }
 shape(g,'M-10 62Q27 46 58 65Q91 50 121 58V94H-10Z',rabbit?'#aada89':'#788abe',null)
 shape(g,'M-10 75Q30 60 62 70Q95 62 120 70V95H-10Z',rabbit?'#86bf72':'#6673ae',null)
 const fur=rabbit?'#fffae6':'#ecb75c',inner=rabbit?'#f39893':'#c77750'
 const wave=Math.sin(frame*.49),blink=frame%37<2,hop=Math.sin(frame*.36)
 g.save()
 g.translate(50+11*Math.sin(frame/20),54+hop*2.1)
 g.rotate(hop*.08)
 oval(g,0,21,14,16,rabbit?'#eb686c':'#8a66a6')
 oval(g,-15,18,4,8,fur,.4)
 g.save();g.translate(12,17);g.rotate(.72+.64*wave);oval(g,0,-8,4.6,10,fur);g.restore()
 for(const k of [-1,1]){
  oval(g,k*10,-16,6.3,rabbit?15:6.4,fur,k*.23+hop*.09)
  oval(g,k*10,-16,3.2,rabbit?10:3.5,inner,k*.23+hop*.09,null)
 }
 oval(g,0,0,18,14.3,fur)
 for(const k of [-1,1]){
  oval(g,k*7,-3,1.26,blink ? .49 : 2.28,dark,0,null)
  if(!rabbit)oval(g,k*6,2,3,1.7,'#e59856',0,null)
 }
 if(!rabbit)oval(g,0,4,8,6,'#ffe4ab',0,null)
 oval(g,0,1,2.4,1.46,rabbit?'#e68879':dark,0,dark,.8)
 if(frame%7<4)shape(g,'M-3 5Q0 6 3 5Q2 10 0 10Q-3 9 -3 5Z','#c9545c',dark,.93)
 else shape(g,'M-3 5Q0 7 3 5',null,dark,.91)
 g.restore()
}
export function tv(g,t=0,channel=0){
 g.save();g.lineJoin='round';g.lineCap='round'
 // Lower right window corner. Aim the set back towards the tatami.
 g.transform(-.86,0,0,.86,968,186)
 cabinet(g)
 const screen=shape(g,'M58 187Q100 182 150 180Q154 180 154 186Q157 218 155 251Q155 256 151 256Q104 263 59 268Q55 268 55 262Q53 224 54 193Q54 188 58 187Z','#b3b8c8',contour,.95)
 g.save();g.clip(screen)
 g.transform(1,-.105,0,1,54,190)
 if(channel===1||channel===2)programme(g,t,channel===1)
 // The blank tube is pale as seen in 226-C. A faint glass sheen persists on both channels.
 g.globalAlpha*=channel ? .09 : .3
 shape(g,'M-10 72L51 -9H73L4 83H-10Z M30 91L107 -8H114L37 91Z','#edfff1',null)
 g.restore()
 oval(g,151,263,1.4,1.15,channel?'#b4de85':'#9b4442',0,null)
 g.restore()
}

// Face-on glass in the reverse angle. Same held programme cels as in
// the corner cabinet, so the little wave continues across an edit.
export function onAir(g,t,channel){
 if(!channel)return
 g.save()
 const glass=shape(g,'M471 67 Q473 62 478 62 Q546 54 622 61 Q631 61 631 68 Q636 117 631 168 Q631 174 625 174 Q551 181 475 174 Q471 174 471 169 Q466 113 471 67Z','#223649','#172331',1)
 g.clip(glass)
 g.translate(473,59)
 g.scale(1.52,1.41)
 programme(g,t,channel===1)
 shape(g,'M-4 52L32 0H62L1 82H-4Z M24 86L91 0H100L37 85Z','#ffffff22',null)
 shape(g,'M4 8Q9 4 14 8L10 14Q5 14 4 8Z M95 12Q101 10 100 18Z','#fffde592',null)
 g.restore()
}
