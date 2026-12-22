// Props share a centre registration and a width of 200 drawing units.
// The rim, hand grips and water are drawn independently. Positive slosh
// raises the water on the screen's right, even in a mirrored walking cel.
import {shinPaint as c} from './cels.js'

const fixed=new Map()
function line(g,d,paint=null,size=2.75,ink=c.ink){
 let p=fixed.get(d)
 if(!p){p=new Path2D(d);fixed.set(d,p)}
 if(paint){g.fillStyle=paint;g.fill(p)}
 if(size){g.strokeStyle=ink;g.lineWidth=size;g.stroke(p)}
}
function position(g,x,y,width){
 g.save()
 g.translate(x,y)
 g.scale(width/200,width/200)
 g.lineJoin='round';g.lineCap='round'
}
const turquoise='#70c8bf',inside='#2f8b88',glint='#c1eee0'
const lip='M-100 -23 C-100 -40 -51 -55 -1 -55 C55 -55 100 -41 100 -23 C100 -5 53 11 0 11 C-55 11 -100 -5 -100 -23Z'
const pool='M-94 -23 C-94 -38 -45 -50 0 -50 C51 -50 94 -37 94 -23 C94 -8 49 5 0 5 C-53 5 -94 -8 -94 -23Z'
// The low tracking camera only sees the front wall and a few millimetres
// of the near lip. The crest can rise above it, the tofu stays inside.
function profile(g,slosh,danger,t){
 line(g,'M-98 -29 Q-91 26 -48 42 C-23 52 21 53 49 43 Q90 28 99 -29Z',turquoise,3)
 line(g,'M36 26 C25 15 40 4 47 10 C57 17 44 31 36 26Z M55 9 C39 -3 64 -24 74 -12 C84 -1 67 17 55 9Z',glint,0)
 line(g,'M-97 -31 Q-25 -39 97 -32 L99 -28 Q10 -24 -97 -28Z','#a0e5d5',2.45)
 g.save()
 if(slosh<0)g.scale(-1,1)
 // Tilt away from a still surface smoothly. A steady grip alone should
 // never fling droplets; only a visible crest can clear the rim.
 const strength=Math.abs(slosh)
 const k=.145+strength*1.06
 g.translate(0,-31);g.scale(1,k)
 line(g,'M-80 0 Q-57 -7 -34 -4 Q-9 -7 1 -3 Q19 -2 27 -15 Q39 -44 57 -18 Q67 -20 69 -9 Q82 -4 87 0','#a6eee0',2.5,'#397b7a')
 line(g,'M24 -10 Q32 -33 43 -24 M60 -16 Q67 -18 67 -11',null,3.8,'#effff6')
 const crest=Math.max(0,strength-.54+danger*.08)
 if(crest>0){
  for(let i=0;i<2;i++){
   const p=(t*2.48+i*.52)%1
   g.save();g.translate(50+46*p,-22-(i?55:35)*Math.sin(p*Math.PI)+p*19)
   g.rotate(.9+1.5*p)
   const m=Math.min(1,crest*3.1,Math.sin(p*Math.PI)*2)
   g.scale(m,m)
   line(g,'M0 -11 C-4 -4 -13 8 -1 10 C10 11 6 0 0 -11Z','#acf3e2',2.4,'#357682')
   g.restore()
  }
 }
 g.restore()
}
export function drawBasin(g,x,y,w,options={}){
 const {full=false,t=0}=options
 const slosh=Math.min(1,Math.max(-1,options.slosh||0))
 const curd=Number.isFinite(options.curd)?Math.min(1,Math.max(-1,options.curd)):slosh
 const danger=Math.min(1,Math.max(0,options.danger||0))
 position(g,x,y,w)
 if(full&&options.profile){
  profile(g,slosh,danger,t)
  g.restore()
  return
 }
 line(g,'M-100 -23 C-99 10 -84 34 -50 47 C-22 58 27 56 51 47 Q99 29 100 -23Z',turquoise,3)
 line(g,'M-99 -20 Q-95 28 -48 46 Q-22 55 6 54 C-49 48 -75 34 -77 -15Z','#60bbb3',0)
 line(g,'M64 12 Q73 9 74 18 Q74 25 65 30 Q53 34 53 25 Q54 16 64 12Z M34 35 C38 31 47 31 45 36 C43 41 29 42 34 35Z',glint,0)
 line(g,lip,'#89d4c9',2.8)
 line(g,pool,full?inside:turquoise,2,'#294c49')
 g.save()
 g.clip(fixed.get(pool))
 if(!full){
  line(g,'M-54 14 Q-53 -5 -26 -10 Q9 -17 32 -8 Q55 -3 56 13',null,2.1,'#387974')
 }else{
  // The far edge tips and the weight of the bean curd lags behind
  // the crest. The near side of the tub masks both together.
  const amp=Math.abs(slosh)
  g.save()
  if(slosh<0)g.scale(-1,1)
  g.beginPath()
  g.moveTo(-105,-12+23*amp)
  g.bezierCurveTo(-93,-31+32*amp,-53,-39+16*amp,-5,-39)
  g.bezierCurveTo(45,-39-18*amp,94,-35-20*amp,105,-12-26*amp)
  g.lineTo(105,9);g.lineTo(-105,9);g.closePath()
  g.fillStyle='#93e0d1';g.fill()
  g.lineWidth=2;g.strokeStyle='#419890';g.stroke()
  g.restore()
  g.save()
  g.translate(curd*25,-17-5*slosh*slosh)
  g.rotate(-curd*.21)
  line(g,'M-51 -2 L-48 13 L-7 30 L52 11 L53 -3Z','#c7e9cf',2.25,'#558e88')
  line(g,'M-51 -2 L-48 13 L-7 30 L-7 14Z','#b0dacc',1.6,'#669f93')
  line(g,'M-51 -2 L6 -20 L53 -3 L-7 15Z','#fffee1',2.3,'#78a996')
  line(g,'M-37 -3 L3 -15 M-26 -2 L-24 -2 M-15 -5 L-14 -5',null,2.4,'#e7edce')
  g.restore()
  const wake=slosh-curd
  if(Math.abs(wake)>.04){
   // A small bow wave peels away as the current reverses.
   g.save();g.translate(curd*25,-10)
   if(wake<0)g.scale(-1,1)
   g.globalAlpha*=Math.min(1,(Math.abs(wake)-.04)*3.7)
   line(g,'M-52 -8 Q-63 -5 -55 2 M-63 -12 Q-72 -8 -68 -3',null,3.1,'#effff6')
   g.restore()
  }
  // Keep the reflection on the lit side even as a tiny last wave
  // crosses zero. Flipping it each half-cycle made still water flicker.
  g.save()
  g.translate(0,-slosh*9)
  line(g,'M40 -32 Q69 -29 77 -23 M61 -12 L77 -15',null,3.1,'#d7fcf0')
  g.translate(0,slosh*21)
  line(g,'M-81 -16 Q-76 -11 -60 -10',null,3.1,'#d7fcf0')
  if(amp>.4){
   g.translate(0,-slosh*21)
   g.globalAlpha*=Math.min(1,(amp-.4)*5)
   line(g,'M-44 -4 Q-35 -10 -23 -7 L-6 -4 M78 -30 Q85 -28 86 -23',null,2.5,'#f0fff0')
  }
  g.restore()
 }
 g.restore()
 if(full&&danger>.55&&Math.abs(slosh)>.24){
  // Two hand-drawn drops staggered along arcs. Their side is determined
  // by the current crest rather than by the direction of the walk.
  g.save();if(slosh<0)g.scale(-1,1)
  const strength=Math.min(1,(danger-.55)*4,(Math.abs(slosh)-.24)*3.6)
  for(let i=0;i<2;i++){
   const phase=(t*2.3+i*.49)%1
   g.save()
   g.translate(76+(i?28:46)*phase,-33-(i?27:40)*Math.sin(phase*Math.PI)+phase*12)
   g.rotate(.65+phase*1.14)
   const k=(i?.77:1)*strength*Math.min(1,Math.sin(phase*Math.PI)*2)
   g.scale(k,k)
   line(g,'M0 -11 C-3 -4 -13 8 -1 10 C11 11 7 0 0 -11Z','#acf3e2',2.6,'#357682')
   g.restore()
  }
  g.restore()
 }
 g.restore()
}

export function drawComic(g,x,y,w){
 position(g,x,y,w)
 line(g,'M-100 -50 L-12 -43 L0 -39 L9 -44 L99 -52 L90 41 L8 54 L-7 54 L-94 43Z','#f7a637')
 line(g,'M-97 -44 Q-51 -52 -4 -30 Q27 -54 95 -48 L87 39 L-4 51 L-91 39Z','#fff4d3',2.5)
 line(g,'M-100 -47 L-5 -32 L0 51 L-93 43Z','#f0c561')
 line(g,'M-5 -32 L100 -46 L91 42 L0 51Z','#4075b3')
 line(g,'M-6 -30 L3 -30 L7 49 L-2 51Z','#ef6d4c',2)
 line(g,'M-88 -31 L-19 -22 L-18 0 L-87 -7Z','#fcf5d3',1.8)
 line(g,'M-82 6 L-26 11 M-81 16 L-35 19 M-79 25 L-57 27',null,4.2,'#ad533d')
 line(g,'M16 -16 L86 -25 M28 -6 L77 -12',null,5.5,'#fff1a5')
 line(g,'M22 45 L31 37 L18 30 L35 28 L29 13 L47 18 L54 3 L60 17 L80 6 L75 25 L88 25 L75 41Z','#f6c03a',1.8)
 line(g,'M37 34 Q31 9 53 9 Q73 9 69 33 Q57 57 37 34Z','#d8e1d7',2.5)
 line(g,'M37 18 L45 25 L51 24 L59 23 L68 15 L69 30 L50 34 L36 30Z','#a82827',1.9)
 line(g,'M39 25 L47 28 M58 27 L65 21',null,3,'#fff7bc')
 g.restore()
}
