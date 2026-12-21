import {foldingScreen} from './foldingScreen.js'
// 960 × 540 stage. Both doorways are from the same background plate.
// The runner and partition are both behind the walkable threshold.
function crop(g,bg,x,y,w,h,left=x,top=y,width=w,height=h){
 const sx=bg.width/960,sy=bg.height/540
 g.drawImage(bg,x*sx,y*sy,w*sx,h*sy,left,top,width,height)
}
function passage(g,bg,shift){
 if(!shift)return
 g.save()
 // Move only the leading edge and pull. The pot and cabinet stand
 // in front of the far half of the panel and must remain stationary.
 const right=474+shift
 g.beginPath();g.rect(443,68,right-443,263);g.clip()
 crop(g,bg,424,68,19,263,442,68,shift+6,263)
 crop(g,bg,444,68,31,263,444+shift,68)
 g.restore()
}
export function interiors(g,bg,entry,dining,t){
 passage(g,bg,Math.round(entry*22))
 if(dining<1)foldingScreen(g,'master',dining)
 // Little puffs of steam above the rice cooker in the open dining room.
 g.save();g.strokeStyle='#fffcee';g.lineWidth=1.35;g.lineCap='round'
 for(let i=0;i<2;i++){
  const q=(t*.59+i*.5)%1,x=127+Math.sin(t*1.7+i*4)*3,y=196-q*25
  g.beginPath();g.globalAlpha=.5*Math.sin(q*Math.PI)
  g.moveTo(x,y);g.bezierCurveTo(x-7,y-7,x+6,y-9,x-1,y-16);g.stroke()
 }
 g.restore()
}
export function roomZone(p){
 if(p.y<333&&p.x>=350&&p.x<=415)return 'door'
 if(p.x<126&&p.y<397)return 'dining'
 return ''
}
