import {neighbour} from '../neighbours.js'
import {drawBasin} from '../basin.js'
import {drawRug,drawTable} from '../table.js'
import {prop} from '../propsC.js'
import {baby} from '../endingC.js'
export const names=['不可以把豆腐弄破','小白保護小葵','小新的藏寶圖','恐怖的三眼狗','蜜琪席林搬來了']
export const short=['買豆腐','小白出動','藏寶圖','三眼狗','搬屋了']
const ink='#412b2a',col=['#be4035','#11786c','#ba671b','#495386','#9b4260'],tau=Math.PI*2
export function oval(g,x,y,w,h,fill,s=0){
 g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fillStyle=fill;g.fill();if(s){g.lineWidth=s;g.strokeStyle=ink;g.stroke()}
}
export function rect(g,x,y,w,h,r,fill,s=0){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();if(s){g.lineWidth=s;g.strokeStyle=ink;g.stroke()}
}
export function path(g,d,c,s=1.7,k=ink){
 let p=new Path2D(d);if(c){g.fillStyle=c;g.fill(p)}if(s){g.strokeStyle=k;g.lineWidth=s;g.stroke(p)}
}
export function txt(g,str,x,y,z,c=ink,weight=800,align='center'){
 g.textAlign=align;g.font=weight+' '+z+'px system-ui,"PingFang HK","Noto Sans CJK HK",sans-serif';g.fillStyle=c;g.fillText(str,x,y)
}
export function shadow(g,x,y,w){oval(g,x,y,w,w*.177,'#27353535')}
export function icon(g,n,x,y,k=1,t=0){
 g.save();g.translate(x,y);g.scale(k,k);g.lineJoin='round';g.lineCap='round'
 if(n===0)drawBasin(g,0,4,106,{full:true,t,slosh:Math.sin(t*2)*.23})
 if(n===1){neighbour(g,'dog',-15,31,57,t,{react:true});baby(g,25,31,70,t,{face:-1,joy:true,reach:.8})}
 if(n===2){
  path(g,'M-52 -24L-16 -35L14 -28L49 -38L53 20L18 32L-14 26L-45 37Z','#ffe7ac',2.7)
  path(g,'M-16 -35L-14 26L18 32L14 -28Z','#e4be80',1)
  g.setLineDash([4,6]);path(g,'M-35 17Q-41 -24 -7 4T31 -15',null,3,'#537b76');g.setLineDash([])
  path(g,'M19 -23L40 -9M21 -6L37 -26',null,5,'#c34531')
  path(g,'M-42 -10L-32 -20L-21 -10L-21 -2H-42Z','#a0b989')
  path(g,'M3 23L51 -4L56 3L7 31L-5 32Z','#e66245',2);path(g,'M3 23L-5 32L7 31Z','#fad8a9')
 }
 if(n===3){
  path(g,'M-52 30Q-60 6 -43 -3Q-57 -37 -14 -32Q7 -48 21 -30Q58 -31 51 0L58 29Z','#294250',2.3)
  for(let [x,y] of [[-20,-2],[24,-4],[1,-22]]){oval(g,x,y,10,6,'#ffef8c');oval(g,x-3,y,2.6,5,ink)}
  path(g,'M-51 31Q-66 -4 -37 21Q-29 7 -13 27Q0 12 13 28Q22 -2 36 18Q59 -8 59 29Z','#558367')
 }
 if(n===4){
  path(g,'M-41 -19L17 -24L45 -10L44 27L-10 36L-42 18Z','#d4995c',2)
  path(g,'M-9 -5L45 -10L44 27L-10 36Z','#e9b77b')
  path(g,'M-41 -19L-55 -34L-1 -41L17 -24Z','#edc786')
  path(g,'M-34 -9Q-51 -48 -20 -35Q-5 -55 8 -33Q41 -42 33 -9Z','#8cba95')
  oval(g,-14,-25,4,5,ink);oval(g,6,-25,4,5,ink)
  path(g,'M-41 -19L-9 -5L-17 10L-54 -2ZM-9 -5L45 -10L56 3L0 11Z','#ffda9a')
  path(g,'M18 26Q-1 11 17 15Q35 6 18 26Z','#cc4050')
 }
 g.restore()
}
function letter(g,s,x,y,a,fill,z){
 g.save();g.translate(x,y);g.rotate(a);g.font='1000 '+z+'px "PingFang HK","Noto Sans CJK HK",system-ui';g.textAlign='center';g.lineJoin='round'
 for(const [width,c,dy] of [[14,ink,5],[13,'#fff6ca',0],[6,ink,0]]){g.strokeStyle=c;g.lineWidth=width;g.strokeText(s,0,dy)}
 g.fillStyle=fill;g.fillText(s,0,0);g.restore()
}
export function cover(g,a,t,pick,progress){
 a.bg(g,'gate')
 g.save()
 const fade=g.createLinearGradient(0,268,0,540)
 fade.addColorStop(0,'#fff3b100');fade.addColorStop(1,'#deb77877');g.fillStyle=fade;g.fillRect(0,230,960,310)
 g.lineJoin='round';g.lineCap='round'
 shadow(g,681,341,93);shadow(g,841,344,57)
 a.kid(g,677,342,289+Math.sin(t*3)*2,-1,0,Math.sin(t*1.6)>.55?'grin':'smile')
 neighbour(g,'dog',834,344,132,t,{face:-1,react:Math.sin(t*2)>.85})
 prop(g,'ball',538,345,56,t*.65)
 rect(g,45,40,208,35,19,ink);txt(g,'1997     春日部  ·  五篇集',149,64,16,'#fff5c6')
 const letters='春日部的午後'
 for(let i=0;i<6;i++)letter(g,letters[i],[79,164,248,316,388,469][i],181+[0,-11,0,2,-9,-1][i]+Math.sin(t*2+i)*1.7,[-.11,.05,-.03,.1,-.06,.095][i],['#ff5141','#ffdb45','#fc6e44','#fff8cd','#32bfae','#ffdb45'][i],i===3?56:84)
 rect(g,51,221,291,51,25,'#ffda61',2.7);txt(g,'進入客廳，自由走走',183,254,22);txt(g,'›',315,256,32)
 txt(g,'輕點下方故事開始',164,309,20,ink)
 for(let i=0;i<5;i++){
  const x=112+184*i,y=432-(pick===i?9:0),r=progress[i]
  g.save();g.translate(x,y);g.rotate([-.033,.02,-.014,.028,-.024][i])
  rect(g,-84,-65,168,151,13,ink)
  rect(g,-84,-70,168,151,13,pick===i?'#fff4b6':'#fff7df',2.8)
  rect(g,-76,-62,152,81,8,['#aadaec','#bcdfc4','#f2ce95','#8893bc','#f4beb0'][i])
  icon(g,i,4,-20,.91,t)
  oval(g,-62,-51,17,17,col[i],1.8);txt(g,'0'+(i+1),-62,-45,15,'#fffdf0')
  txt(g,short[i],0,47,23,ink)
  txt(g,r?.state?'續玩  ·  第 '+r.scene+' 場':r?.done?'已完成  ·  再玩':['追車與平衡','預判與救援','畫圖與解謎','森林探險','搬屋鬧劇'][i],0,69,15,col[i])
  g.restore()
 }
 txt(g,'V17',928,535,12,ink)
 g.restore()
}
export function room(a,open,records,stroll){
 let x=289,y=380,face=1,t=0,target=null,walk=false
 const spots=[[408,362],[88,380],[559,402],[677,319],[823,398],[312,300]]
 function closest(){return spots.reduce((k,[u,v],i)=>Math.hypot(u-x,v-y)<Math.hypot(spots[k][0]-x,spots[k][1]-y)?i:k,0)}
 function approach(n){let [u,v]=spots[n];target=[u+(u>x?-75:75),Math.max(v,350),n]}
 return {scene:0,title:'野原家',task:'點選屋內的物件，進入故事',hint:'點後面的趟門出街散步，或點屋內五件物件開始故事。',get action(){return short[closest()]||'出街'},
  act(){approach(closest())},tap(u,v){const [n,d]=spots.map(([sx,sy],i)=>[i,Math.min(Math.hypot(u-sx,v-sy+110),Math.hypot(u-sx,v-sy+22))]).sort((a,b)=>a[1]-b[1])[0];if(d<80)approach(n);else target=[u,v,-1]},
  tick(dt,u,v){t+=dt;if(u||v)target=null
   if(target){const [tx,ty,i]=target;u=Math.max(53,Math.min(906,tx))-x;v=Math.max(333,Math.min(491,ty))-y
    if(Math.hypot(u,v)<5){target=null;u=v=0;if(i===5)stroll();else if(i>=0)open(i)}}
   const l=Math.hypot(u,v)||1;walk=!!(u||v)
   x=Math.max(53,Math.min(906,x+u/l*dt*246));y=Math.max(333,Math.min(491,y+v/l*dt*211));if(Math.abs(u)>.2)face=Math.sign(u)
  },draw(g){a.bg(g,'tatami');drawRug(g,t,true);drawRug(g,t,false)
   function actor(){a.kid(g,x,y,145+(y-333)*.32,face,walk,'smile')}
   if(y<425)actor()
   drawTable(g,t,{withoutPaper:true,withoutTea:true,withoutOrange:true})
   spots.forEach(([sx,sy],i)=>{if(i===5)return;shadow(g,sx,sy,39);if(i===1)neighbour(g,'dog',sx,sy,81,t,{face:1,walk:false});else icon(g,i,sx,sy-20,.85,t)})
   if(y>=425)actor()
   spots.forEach(([sx,sy],i)=>a.marker(g,sx,sy-110,i===5?'出街散步':(records[i]?.done?'✓ ':'')+short[i],closest()===i))
  }}
}
