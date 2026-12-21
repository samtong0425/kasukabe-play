import {wood} from './cels.js'
// The perspective, light and footprint use the same 960 × 540 registration as the room.
// Bake the wood, glass and paper as separate cels for the close-up cuts.
function brush(g){
 g.lineCap='round';g.lineJoin='round'
 const ink='#2e221f'
 function path(d,fill,stroke=ink,w=1.12){
  const p=new Path2D(d)
  if(fill){g.fillStyle=fill;g.fill(p)}
  if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}
 }
 function line(d,c=ink,w=.86){path(d,null,c,w)}
 function oval(x,y,a,b,color,outline=false,w=.94,r=0){
  g.beginPath();g.ellipse(x,y,a,b,r,0,Math.PI*2);g.fillStyle=color;g.fill()
  if(outline){g.strokeStyle=ink;g.lineWidth=w;g.stroke()}
 }
 return {path,line,oval}
}
function cushion(g){
 const {path,line}=brush(g)
 path('M247 414L269 386L356 381L352 418Q329 425 305 421L248 421Z','#18392162',null)
 path('M246 415Q250 407 252 398Q257 388 270 377Q282 379 295 377Q329 375 362 379Q360 389 358 397Q355 405 349 419Q320 418 303 420Q277 420 246 418Z','#edb9c9')
 path('M247 416 Q276 417 308 416L345 414L359 387Q356 405 348 418Q305 419 247 417Z','#be839a',null)
 line('M247 415Q271 417 305 416L347 415M349 418L341 411M359 381L353 390M271 378L277 383M247 415L259 409M300 395L308 399M307 394L300 399','#744b5a',.75)
}
function blocks(g){
 const {path}=brush(g)
 function cube(x,y,w,h,pal){
  g.save();g.translate(x,y)
  path('M0 0L-6 -4v-'+h+'l6 4Z',pal[1])
  path('M0 0H'+w+'v-'+h+'H0Z',pal[0])
  path('M0 -'+h+'l-6 -4h'+w+'l6 4Z',pal[2])
  g.restore()
 }
 path('M610 413L634 392H692L710 414H686L676 403H641L634 414Z','#2540264f',null)
 const blue=['#4c80cb','#365295','#77b4dc'],green=['#50b391','#337662','#aad996']
 cube(637,400,14,20,['#f8df65','#c08134','#fff3a0'])
 cube(669,400,14,20,blue)
 cube(635,380,50,9,green)
 path('M639 370L659 353L678 370Z','#d74247')
 path('M639 370L633 366L653 349L659 353Z','#aa2537')
 cube(619,414,15,14,blue)
 cube(687,414,16,14,['#e74b4c','#b72c3b','#fa9791'])
}
function tabletop(g){
 const {path,line}=brush(g)
 const dark='#2a130e'
 // The table and its shadow use the same two painted tones as the cut-ins.
 const top=wood.middle
 const under='#123e3292'
 path('M213 496L406 362L608 362L548 504Z',under,null)
 path('M224 494L410 385L602 376L542 499Z','#2833183d',null)
 // Recessed end post and long rails. The back-left post hides behind the apron.
 path('M588 326L610 326L609 375L594 376L586 375Z','#8b410d',dark,1.8)
 path('M592 340L596 337L595 375L584 375Z','#51220b',dark,1.3)
 path('M534 446L604 328L604 351L544 474Z','#75370c',dark,1.5)
 path('M238 435L548 438L544 460L232 452Z','#4a1d0c',dark,1.9)
 path('M242 438L543 443L539 454L239 449Z','#682d0d',null)
 path('M216 432L238 432L237 496L215 495Z','#652c0e',dark,1.9)
 path('M237 496L246 487L247 451L238 451Z','#371509',dark,1.6)
 path('M530 438L554 438L553 505L529 504Z','#5e280b',dark,1.9)
 path('M553 504L559 495L560 435L554 441Z','#843a10',dark,1.55)
 line('M218 437L217 493 M532 444L531 502','#863d15',1.5)
 path('M207 424L558 431L557 442L207 435Z','#55200c',dark,1.9)
 path('M557 432L615 325L615 332L557 442Z','#974010',dark,1.65)
 line('M209 428L555 435','#a84c22',2.2)
 line('M558 434L613 330','#c0a16b',1.51)
 path('M207 425L420 325L615 325L558 433Z',top,dark,1.72)
 // A broad reflection, deliberately keeping the field free of wood grain.
 path('M212 423L420 326H475L264 425Z',wood.far,null)
 path('M211 424L421 325.5L614 325.5L570 333L454 329L332 376Z','#d9bc811e',null)
 path('M220 420L384 348L260 424L210 424Z','#61433615',null)
 line('M210 424L420 325.1L614 325.2','#cfb37e',1.1)
 line('M212 423L557 431L613 327','#e3cb90',1.7)
 line('M420 324.8L615 324.9L612 331','#9e4a0e',1.25)
}
function tea(g){
 const {path,line,oval}=brush(g)
 const ink='#3c2b20'
 g.save();g.translate(491,364)
 oval(-5,15,15,2.8,'#76340a81')
 path('M-12 -13L-11 13Q-11 17 0 17Q12 17 12 13V-13Z','#609442',ink,1.25)
 path('M-11 -12L-6 -12L-6 15L-10 14Z','#385b2e',null)
 path('M10 -12L7 -12V13L10 13Z','#c8de6e',null)
 path('M-11 -10L11 -10L11 3L-11 4Z','#ece493',null)
 line('M-8 -5H7 M-7 -2H6 M-8 -8V-4 M4 -8V-4 M-3 -2L-9 2 M2 -2L7 2','#477732',1.4)
 path('M-6 8L-3 4L-3 6Q0 5 3 6L4 4L6 10Q0 16 -6 10Z','#fff3df','#235b36',.9)
 oval(-3,9,.85,1.1,ink);oval(2,9,.85,1.1,ink)
 line('M-11 13Q0 16 11 13','#e9edcc',1.9)
 oval(0,-13,12.1,2.8,'#f5eed1',true,1.27)
 oval(0,-13,9.3,1.5,'#91a78d')
 oval(3,-13,2.5,1,'#f6f2e1')
 g.restore()
}
function bowl(g){
 const {path,oval,line}=brush(g)
 g.save();g.translate(-71,32)
 oval(480,342,21,3.2,'#603e2c')
 oval(483,340,14,3,'#95b7b8',true)
 oval(483,331,27,7,'#b5d4c9',true)
 for(const [x,y] of [[479,324],[497,326],[469,330],[488,332]]){
  oval(x,y,9.5,9,'#f59218',true)
  oval(x-2,y-6,1.4,.8,'#758329')
 }
 path('M456 331Q481 340 510 331Q507 342 484 342Q462 342 456 331Z','#ebeeda')
 line('M460 335Q483 342 506 335','#599a99',1.5)
 g.restore()
}
function orange(g){
 g.save();g.translate(-71,32)
 const {path,oval}=brush(g)
 // This is the same leaf and highlight as the orange in Shin's hand.
 oval(486,315,10.1,9.5,'#f69216',true)
 path('M478 320Q485 324 495 314Q495 323 486 324Q481 324 478 320Z','#ce531f',null)
 path('M485 306Q483 300 475 303Q479 307 485 306Z','#69993f','#372618',.87)
 oval(481,310,2.1,1,'#ffdc7a',false,0,-.43)
 g.restore()
}
function remote(g){
 const {path,oval}=brush(g)
 g.save();g.translate(332,401);g.transform(1.05,.044,-.9,.6,0,0)
 path('M-10 -18H7V18L4 20H-10Z','#663c27',null)
 path('M-7 -18L7 -18L7 18L5 20H-6L-7 18Z','#292532')
 path('M-7 -19Q-7 -21 -5 -21H5Q7 -21 7 -19V14Q7 16 5 16H-6L-7 15Z','#434452')
 oval(-3.4,-17,1.9,2,'#fa5f48')
 for(const x of [-3,3]){
   for(let y=-10;y<=0;y+=5)oval(x,y,1.52,1.7,'#e6e2d1')
   oval(x,8,1.84,4.1,'#23202b')
 }
 g.restore()
}
function newspaper(g){
 // Match the position of the halftone photo and dark headline box on the held spread.
 const {path,line}=brush(g)
 g.save();g.translate(518,389);g.transform(1.02,.022,-.41,.435,0,0)
 path('M-41 -18L37 -21L41 24L-2 28L-42 24Z','#613f30',null)
 path('M-39 -19L0 -16L39 -22L40 23L1 26L-39 22Z','#c4beb4')
 path('M-39 -23L0 -19Q20 -24 39 -24L40 19Q20 19 1 23L-39 19Z','#fffdf4')
 line('M0 -18L1 22M-2 -18L-1 20M-35 -17L-5 -14M5 -14L35 -18M-35 15L-5 17','#80786f',1)
 path('M-34 -12L-19 -11L-19 2L-34 1Z','#aaa69a','#81796a',.66)
 path('M-33 0L-29 -7L-26 -3L-22 -8L-20 1Z','#807b73',null)
 for(let j=0;j<3;j++){
  line('M-16 '+(-11+j)+'m'+(4*j)+' 0v13M-34 '+(5+4*j)+'l'+(j===2?18:28)+' 1','#a09a90',1.28)
 }
 for(let j=0;j<8;j++)line('M'+(5+j*4)+' '+(-10-j*.6)+'v'+(j===5?17:22)+'m0 3v3','#9b9283',1.05)
 path('M9 -11L19 -12V13L9 14Z','#736c62',null)
 for(let j=0;j<3;j++)line('M12 '+(-7+7*j)+'l5 -.6m-4 3l3 -.4','#e5dcc9',1.28)
 g.restore()
}
function snack(g){
 const {path,line,oval}=brush(g)
 g.save();g.translate(155,461);g.rotate(-.18)
 oval(-2,3,19,8,'#862f265e')
 path('M-18 -12L14 -11L18 8L-14 8Z','#f4dd63')
 path('M-16 -11H13L16 5H-13Z','#a04023')
 path('M-18 -12L15 -11L15 -8L-17 -9Z','#ffcd58')
 line('M-12 5L14 6','#823c26',1.3)
 oval(-1,-1,8,5,'#ffd593',true,.8)
 for(const [x,y] of [[-5,-2],[-3,1],[0,-4],[3,0]])oval(x,y,1.2,.7,'#582f23')
 g.restore()
}
// One row of cels, with empty guard bands to avoid texture bleed.
const scale=3
const layers={
 cushion:[90,433,128,60,2,g=>{g.translate(-150,64);cushion(g)}],
 snack:[127,436,52,47,134,snack],
 blocks:[651,405,113,77,190,g=>{g.translate(48,63);blocks(g)}],
 tea:[467,344,44,43,307,tea],
 paper:[462,373,111,34,355,newspaper],
 orange:[398,330,34,32,470,orange],
 remote:[299,380,68,41,508,remote],
 bowl:[377,340,70,44,580,bowl]
}
function accents(g){
 for(const [x,y,,,u,paint] of Object.values(layers)){
  g.save();g.translate(u-x,2-y);paint(g);g.restore()
 }
}
let props,floor
export async function loadProps(decode=async src=>{
 const img=new Image()
 img.src=src
 await img.decode()
 return img
}){
 try{
  const [top,ground]=await Promise.all(['chabudai.png','zabuton.png'].map(decode))
  props=top;floor=ground
 }catch{}
}
function atlas(x,y,w,h,render){
 let image
 if(typeof OffscreenCanvas==='function') image=new OffscreenCanvas(w*scale,h*scale)
 else if(typeof document!=='undefined') image=document.createElement('canvas')
 else return null
 image.width=w*scale;image.height=h*scale
 const c=image.getContext('2d')
 if(!c)return null
 c.scale(scale,scale);c.translate(-x,-y);render(c)
 return image
}
const makeProps=()=>atlas(199,316,424,196,tabletop)
const makeFloor=()=>atlas(0,0,654,82,accents)
export function bakeProps(){return [makeProps(),makeFloor()]}
function drawLayer(g,cel){
 const [x,y,w,h,u,paint]=cel
 floor??=makeFloor()
 if(floor)g.drawImage(floor,u*scale,2*scale,w*scale,h*scale,x,y,w,h)
 else {g.save();paint(g);g.restore()}
}
export function drawRug(g,t=0,toys=false,{withoutSnack=false,tucked=false,lift=0,reveal=0}={}){
 if(toys){drawLayer(g,layers.blocks);return}
 if(tucked){
  // The front edge catches on the packet and casts a moving shadow over it.
  const {oval}=brush(g)
  oval(161,479,44,6,'#6b3a2c52')
  if(reveal>0)placeProp(g,'snack',160+5*reveal,464+11*reveal,1.08)
 }
 if(lift>0){
  g.save();g.translate(97,443);g.transform(1,-.087*lift,0,1-.15*lift,0,0)
  g.translate(-97,-443);drawLayer(g,layers.cushion);g.restore()
 }else drawLayer(g,layers.cushion)
 if(!withoutSnack)drawLayer(g,layers.snack)
}
export function drawTable(g,t=0,{extras=false,tvOn=false,withoutPaper=false,withoutTea=false,withoutOrange=false,withoutRemote=false}={}){
 props??=makeProps()
 if(props)g.drawImage(props,199,316,424,196)
 else {g.save();tabletop(g);g.restore()}
 if(!withoutPaper)drawLayer(g,layers.paper)
 if(!withoutTea)drawLayer(g,layers.tea)
 if(!extras)return
 g.save()
 if(typeof extras==='number')g.globalAlpha*=extras
 drawLayer(g,layers.bowl)
 if(!withoutOrange)drawLayer(g,layers.orange)
 if(!withoutRemote){
  drawLayer(g,layers.remote)
  if(tvOn){
   g.save();g.fillStyle='#fff49e';g.beginPath();g.arc(344,390.65,1.06,0,Math.PI*2);g.fill();g.restore()
  }
 }
 g.restore()
}

// Register the props in the other camera setups using the same inked cels.
// The base of the can, rather than its centre, sits on the table plane.
export function placeProp(g,name,x,y,k,skew=0,rise=1){
 const offsets={snack:[155,461],tea:[491,380],paper:[518,389],bowl:[411,372],orange:[411,372],remote:[332,401]}
 g.save()
 g.transform(k,0,skew,k*rise,x,y)
 const [cx,cy]=offsets[name]
 g.translate(-cx,-cy)
 drawLayer(g,layers[name])
 g.restore()
}
