// 246-C wooden crossing, frames 9836 through 9847 at 30 fps.
// Contact keys are anchored at the hips in x and at the sole in y.
// Holding exposures from the source avoids smoothing out the recoil.
const exposure=[0,0,1,2,3,4,4,5,6,7,8,8]
const xPin=[184,191,200,174,184,192,197,205,170]
const yPin=[181,184,186,179,174,183,184,186,179]

export function dash(g,atlas,x,y,h,direction,distance){
 const i=exposure[Math.floor(Math.abs(distance)/116*12)%12]
 const size=h/118
 g.save()
 g.translate(x,y);g.scale(-direction*size,size)
 g.drawImage(atlas,(i%3)*600,Math.floor(i/3)*480,600,480,60-xPin[i],38-yPin[i],200,160)
 g.restore()
}

