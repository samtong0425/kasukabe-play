// The leaves concertina at the jamb. Draw the same seven folds in every
// camera. The scene behind them never moves when they are pushed back.
export function foldingScreen(g,shot,open=0){
 const shift=Math.max(0,Math.min(open,1))*15
 const [x,y,x1,y1,b,b1]=shot==='master'?
  [153+shift,11+shift*.29,208,27,376-shift*.27,361]:
  shot==='over'?[316,-12,461,-12,231,231]:[328,-14,531,-14,385,385]
 const cap=shot==='master'?4:5
 const left=shot==='master'?x+cap:x,right=shot==='master'?x1:x1-cap
 const h=(i,a,c)=>a+(c-a)*(i-x)/(x1-x)
 const d=shot==='master'?1.6:shot==='over'?4:5
 function panel(u,v,liftL,liftR,color,outline,width){
  g.beginPath();g.moveTo(u,h(u,y,y1));g.lineTo(v,h(v,y,y1))
  g.lineTo(v,h(v,b,b1)-liftR);g.lineTo(u,h(u,b,b1)-liftL)
  g.closePath();g.fillStyle=color;g.fill()
  g.lineWidth=width;g.strokeStyle=outline;g.stroke()
 }
 g.save();g.lineJoin='round'
 panel(x,x1,0,0,'#a95966','#553337',1.36)
 const step=(right-left)/7
 for(let i=0;i<7;i++){
  const u=left+i*step,mid=u+step*.56,v=u+step
  panel(u,mid,0,d,'#d9969a','#93535a',.68)
  panel(mid,v,d,0,i===6?'#c06d7a':'#c4737e','#95525f',.68)
 }
 const trim=shot==='master'?x:x1-cap
 panel(trim,trim+cap,0,0,'#f2d9cf','#53403c',1.06)
 g.restore()
}
