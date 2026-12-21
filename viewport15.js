// Fit the complete 960 x 540 drawing into the *visible* safe area. Keep
// controls out in the gutters when there is room, but never off-screen.
export function layoutFrame(w,h,inset={},left=0,top=0){
 const l=inset.left||0,t=inset.top||0
 const safeWidth=Math.max(1,w-l-(inset.right||0))
 const safeHeight=Math.max(1,h-t-(inset.bottom||0))
 const width=Math.min(safeWidth,safeHeight*16/9),height=width*9/16
 const gap=(safeWidth-width)/2
 return {x:left+l+gap,y:top+t+(safeHeight-height)/2,width,height,
  pad:Math.max(11-gap,-width*.16),action:Math.max(14-gap,-width*.115)}
}

export function frameViewport(stage,resize,suspend){
 const view=window.visualViewport
 let pending=false,lastAngle=screen.orientation?.angle??window.orientation,zoomed=false
 const portrait=matchMedia('(max-aspect-ratio:1/1)')
 function update(){
  pending=false
  const angle=screen.orientation?.angle??window.orientation
  const rotated=angle!==lastAngle
  lastAngle=angle
  if(rotated||portrait.matches)suspend('橫放手機後可繼續')
  if(portrait.matches)return
  // Do not counteract intentional accessibility zoom.
  if(view?.scale>1.03){
   if(!zoomed)suspend('畫面已放大，可縮回原來大小後繼續')
   zoomed=true;return
  }
  zoomed=false
  const style=getComputedStyle(document.body)
  const inset={left:parseFloat(style.paddingLeft),right:parseFloat(style.paddingRight),
    top:parseFloat(style.paddingTop),bottom:parseFloat(style.paddingBottom)}
  const f=layoutFrame(view?.width||innerWidth,view?.height||innerHeight,inset,
   view?.offsetLeft||0,view?.offsetTop||0)
  for(const key of ['width','height','pad','action','x','y']){
   stage.style.setProperty('--frame-'+key,f[key]+'px')
  }
  resize()
 }
 const queue=()=>{if(!pending){pending=true;requestAnimationFrame(update)}}
 for(const event of ['resize','scroll'])view?.addEventListener(event,queue,{passive:true})
 window.addEventListener('resize',queue)
 window.addEventListener('pageshow',queue)
 window.addEventListener('orientationchange',queue)
 screen.orientation?.addEventListener('change',queue)
 return {portrait,update}
}

// Test the actor silhouette in canvas coordinates against each control's
// actual hit area. The bridge camera follows the child, not his world x.
export function overlaps(guy,hit){
 if(!guy||!hit)return false
 const {x,y,h}=guy
 return x+h*.33>hit.l&&x-h*.33<hit.r&&y>hit.t&&y-h<hit.b
}
export function actorOnScreen(game){
 const mini=game.mini
 if(mini){
  if(Number.isFinite(mini.screenX)&&Number.isFinite(mini.screenY))return {x:mini.screenX,y:mini.screenY,h:mini.h||146}
  if(!mini.p)return null
  return {x:mini.p.x-(mini.cam??0),y:mini.p.y,h:mini.h||146}
 }
 const {k=1,cx=480,cy=270}=game.room?.camera||game.camera
 return {x:480+(game.p.x-cx)*k,y:270+(game.p.y-cy)*k,h:(game.h||150)*k}
}
export function projectedHit(control,canvas){
 const b=control.getBoundingClientRect(),c=canvas.getBoundingClientRect()
 return {l:(b.left-c.left)*960/c.width,r:(b.right-c.left)*960/c.width,
  t:(b.top-c.top)*540/c.height,b:(b.bottom-c.top)*540/c.height}
}

// Inputs belong to the scene they first touched. A film or cut that
// ends while a finger is still down must not inherit a drag or release.
export const scopeOf=g=>g?.reel||g?.cut||g?.mini||g?.choice||g?.step||g
export function deflect(box,clientX,clientY){
 const radius=box.width*.302
 let x=(clientX-box.left-box.width*.5)/radius,y=(clientY-box.top-box.height*.5)/radius
 if(Math.abs(x)<Math.abs(y)*.105)x=0
 if(Math.abs(y)<Math.abs(x)*.105)y=0
 const m=Math.max(1,Math.hypot(x,y))
 return {x:x/m,y:y/m,radius}
}
