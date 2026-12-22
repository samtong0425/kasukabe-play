// Story interludes: movement, timing and spatial choices inside the existing
// neighbourhood, rather than a quiz window. All additions are original game
// interactions; the existing licensed media and episode ordering are retained.
import {prop} from './propsC.js'
import {neighbour} from './neighbours.js'
const {sin,cos,abs,hypot,PI,min,max}=Math
const clamp=(v,l=0,h=1)=>max(l,min(h,v))
const ink='#48332d',cream='#fff5d7',amber='#efbf61',green='#5c987d'
const point=(x,y,label)=>({x,y,label})
const close=(p,q,d=40)=>hypot(p.x-q.x,(p.y-q.y)*1.3)<d
const tracks={
 bell:[point(720,425,'聽右方車鈴'),point(370,365,'聽近路口'),point(815,378,'追近車鈴'),point(145,430,'最後一聲'),point(645,443,'辨認去向')],
 memory:[point(710,372,'看露台'),point(270,432,'看街角'),point(780,443,'看出口'),point(400,367,'記住轉角'),point(145,430,'沿來路折返')],
 story:[point(235,420,'聽聽客人'),point(460,365,'看看另一桌'),point(705,427,'把藍盆挪穩'),point(380,440,'離座道別')],
 plan:[point(185,425,'看工程路牌'),point(430,368,'沿上方空位'),point(690,437,'等街坊先過'),point(820,368,'查看出口')],
 market:[point(560,382,'叫朋友'),point(245,405,'截住南瓜'),point(720,448,'截住南瓜'),point(350,366,'截住南瓜'),point(790,430,'告別')],
 ball:[point(220,402,'等小狗'),point(610,370,'回傳'),point(330,445,'回傳'),point(790,395,'最後一球')]
}
const captions={
 bell:['車鈴在右邊！','聲音轉近路口了。','別走得太快，聽清楚。','那邊又傳來車鈴。','認得去向了，準備追上去！'],
 memory:['先看清晾衣服的露台。','記住剛才經過的轉角。','看看後巷的出口。','從另一邊看，方向會不同。','記住了，返回住宅街。'],
 story:['兩位客人正在談話。','靠近另一桌，留意他們的反應。','雙手托着藍盆，放慢腳步。','休息夠了，該回家喇！'],
 plan:['先看看路邊的施工情況。','沿空位走，別撞上木箱。','等路過的人讓出空位。','路口安全了，繼續走。'],
 market:['先向朋友打聲招呼。','南瓜向這邊滾過來！','另一個南瓜走了另一邊！','最後一個，捧穩豆腐！','朋友收拾好東西了，出發。'],
 ball:['小狗在等你。','雙手拿着豆腐，用腳回傳。','別讓盆中的水灑出來。','小狗跑到另一邊了。','等它走近一點。','最後一球，然後回家。']
}
function text(g,s,x,y,sz=22,color=ink){g.font='700 '+sz+'px "PingFang HK","Noto Sans CJK HK","Microsoft JhengHei",sans-serif';g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)}
function rounded(g,x,y,w,h,c){g.beginPath();g.roundRect(x,y,w,h,11);g.fillStyle=c;g.fill();g.strokeStyle=ink;g.lineWidth=1.6;g.stroke()}
function oval(g,x,y,rx,ry,fill){g.beginPath();g.ellipse(x,y,rx,ry,0,0,PI*2);g.fillStyle=fill;g.fill()}
export const hasStory=id=>Object.hasOwn(tracks,id)
export function storyInterlude(id,r,p,state={}){
 const route=tracks[id],total=route.length
 let k=clamp(Math.floor(Number(state?.round)||0),0,total-1),t=0,age=0,stage='seek',reaction=0,hitAt=0,aim=false,spoken=false,outcome='',lastSound=-10
 let q=route[k],ballX=0,ballY=0,rollFrom=0
 const object=()=>id==='market'&&k>0&&k<total-1?'pumpkin':id==='ball'&&k>0?'ball':''
 function reset(){
  q=route[k];age=0;stage='seek';reaction=0;aim=false;spoken=false;lastSound=-10
  rollFrom=q.x<480?895:70;ballX=rollFrom;ballY=q.y
  if(id==='bell')r.cue('bell',0,(q.x-480)/480*.62)
  r.line?.(captions[id][k],2.8)
 }
 reset()
 function arrive(mode='touch'){
  if(stage!=='seek')return
  stage='reaction';reaction=0;hitAt=t;aim=false;outcome=mode
  p.stop()
  if(id==='market'&&object()){r.sound('bounce');r.cue('rolling')}
  else if(id==='ball'&&object())r.sound('bounce')
  else if(id==='bell')r.cue('wheel')
  else if(id==='story'&&k===0)r.cue('couple')
  else r.sound(id==='plan'?'wooden':'click')
  r.line?.(id==='market'&&object()?mode==='foot'?'用腳截住了！':'小心避過，豆腐還在。':id==='ball'&&object()?'接住了！':id==='story'&&k===1?'客人望過來了，扮冇事！':captions[id][k],2.4)
 }
 const game={
  get state(){return {round:k}},
  get stage(){return stage},
  get target(){return q},
  get progress(){return (k+(stage==='reaction'?.8:0))/total},
  get label(){return stage==='reaction'?'繼續':object()?'截停':id==='bell'?'聽聲':id==='story'?'互動':'前往'},
  get task(){return stage==='reaction'?'完成這個動作，準備下一步':captions[id][k]},
  get sub(){return stage==='reaction'?(id==='ball'&&object()?'小狗追住個波！':id==='market'&&object()?'小心豆腐！':captions[id][k]):captions[id][k]},
  answer(){
   if(stage==='reaction')return
   if(object()&&close(p,{x:ballX,y:ballY},95)){arrive('foot');return}
   p.target(q.x,q.y);aim=true
  },
  tap(x,y){
   if(stage!=='seek')return
   if(object()&&hypot(x-ballX,y-ballY)<90){p.target(q.x,q.y);aim=true;return}
   p.target(x,y);aim=close({x,y},q,95)
  },
  tick(dt){
   t+=dt;age+=dt
   if(stage==='reaction'){
    reaction+=dt
    if(reaction>=1.8){
     if(++k>=total)return true
     reset()
    }
    return false
   }
   if(id==='bell'&&age-lastSound>4.5){lastSound=age;r.cue('bell',0,(q.x-480)/480*.62)}
   if(object()){
    const duration=id==='market'?3.1:3.8
    const f=(age%duration)/duration
    ballX=rollFrom+(q.x-rollFrom)*clamp(f/.7);ballY=q.y+sin(f*PI)*12
    if(close(p,{x:ballX,y:ballY},40)&&f>.28){arrive('foot');return false}
    // Reaching the safe receiving position and waiting for the rolling
    // object also works; no perfect timing or deliberate spill is required.
    if(close(p,q,48)&&p.speed<42&&f>.55){arrive('foot');return false}
   }else if(close(p,q,46)&&p.speed<65){arrive();return false}
   return false
  },
  render(g){
   // Anchor cues on the ground plane and use a real rolling object.
   const selected=stage==='reaction'
   if(object()){
    let x=ballX,y=ballY
    if(selected){const f=clamp(reaction/1.03);x=q.x+(760-q.x)*f;y=q.y-8*sin(f*PI)}
    oval(g,x,y,22,6,'#392f4740')
    prop(g,object(),x,y,object()==='ball'?46:50,t*3.8)
    if(id==='ball'){const xx=selected?q.x+(760-q.x)*clamp(reaction/1.03):rollFrom;neighbour(g,'dog',xx,clamp(q.y-48,335,420),67,t,{face:q.x<xx?-1:1,walk:selected})}
   }
   if(id==='plan'&&stage==='seek'){
    for(const v of [[305,442],[565,400]]){oval(g,v[0],v[1]+4,38,7,'#34283333');prop(g,'cone',v[0],v[1],47)}
   }
   if(id==='memory'&&stage==='seek')text(g,q.label,q.x,clamp(q.y-82,160,360),20)
   oval(g,q.x,q.y,39,12,selected?'#80af92aa':'#f6d36ca8')
   g.strokeStyle=selected?green:ink;g.lineWidth=2;g.beginPath();g.ellipse(q.x,q.y,39,12,0,0,PI*2);g.stroke()
   if(id==='bell'&&!selected){
    for(let j=0;j<3;j++){const z=34+j*14+5*sin(t*5);g.strokeStyle='#efb655';g.lineWidth=2;g.beginPath();g.arc(q.x,q.y-118,z,(j%2?-.9:.1)-PI*.5,.9-PI*.5);g.stroke()}
    text(g,'叮！',q.x,q.y-115,27)
   }
   text(g,selected?'✓':q.label,q.x,q.y-29,19,selected?green:ink)
   rounded(g,224,73,512,64,cream)
   text(g,({bell:'辨認車鈴',memory:'後巷地標',market:'菜檔小插曲',story:'茶座小插曲',plan:'觀察路面',ball:'腳下傳球'})[id]+'　'+(k+1)+' / '+total,480,94,22)
   text(g,this.task,480,120,16,'#675b4e')
  }
 }
 return game
}
