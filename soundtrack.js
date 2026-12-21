import {cues} from './cueC.js'
const accent=key=>[key,0,cues[key].duration,cues[key].volume]
// Cue points in the 246-C banks. No pitch changes, tempo shifts
// or looping BGM. Each action earns one phrase, even if the player stops.
export const parts={
  retort:  ['reprise',3.30,4.37,.48],
  errand:  accent('bgC_outing'),
  paid:    accent('bgC_trade'),
  first:   ['bgC_chase',0,7.74,.44],
  second:  ['music',0,8.20,.49],
  third:   ['music',8.32,19.99,.46],
  pumpkin: accent('bgC_stray'),
  cafe:    ['bgC_cafe',0,12.78,.34],
  runners: ['bgC_sprint',0,6.94,.35],
  lastDash:accent('bgC_homeRun'),
  train:   accent('bgC_fancy'),
  winLap:  accent('bgC_ribbon'),
  loseLap: accent('bgC_defeat'),
  curtain: accent('bgC_resolution')
}

// The gain of a sound source changes across the door. The transport does
// not restart at the boundary or on a reverse shot.
export const rooms={
  film:{}, room:{fan:.16,summer:.066}, door:{fan:.068,summer:.04},
  dining:{fan:.085,summer:.044,road:.037}, entry:{fan:.05,road:.124,summer:.078},
  gate:{summer:.188,road:.142},lane:{road:.185,summer:.145},
  alley:{road:.108,summer:.20},estate:{road:.135,summer:.152},
  vendor:{shop:.148,road:.122},map:{road:.087,summer:.105},
  market:{shop:.205,road:.155},cafe:{shop:.16,leaves:.10},
  works:{road:.22,summer:.132},park:{leaves:.182,summer:.16}
}

const legs=['first','second','third']
export class ActionMusic{
  constructor(audio){this.audio=audio;this.clear()}
  clear(){
    this.id='';this.cursor=0;this.live=false;this.moving=0;this.still=0
  }
  update(dt,id,active){
    if(id!==this.id){
      if(this.live)this.audio.stopMusic(.10)
      this.clear()
      this.id=id
    }
    if(!id)return
    const [,a,b]=parts[id]
    if(this.cursor>=b-a)return
    if(active){
      this.still=0;this.moving+=dt
      if(!this.live&&this.moving>=(this.cursor ? .13 : .32)){
        this.audio.phrase?.(id,this.cursor)
        this.live=true
      }
    }else{
      this.moving=0;this.still+=dt
      if(this.live&&this.still>=.10){
        this.audio.stopMusic(.16)
        this.live=false
      }
    }
    if(this.live){
      this.cursor+=dt
      if(this.cursor>=b-a)this.live=false
    }
  }
  activity(dt,id,a){
    switch(id){
      case 'run':
        return this.update(dt,legs[a.leg]||'',a.running)
      case 'park':
        return this.update(dt,a.stage===7?'lastDash':'runners',a.team&&a.velocity>157&&!a.blocked&&a.stumble<=0)
      case 'market':
        return this.update(dt,'pumpkin',a.chasing&&a.player.speed>118)
      case 'cafe':
        // The glass moving is the punchline. Once started, the phrase
        // runs through the reaction even if the finger has lifted.
        if(a.music&&this.id!=='cafe'){
          this.id='cafe';this.audio.phrase?.('cafe',0)
        }
        return
      default:
        this.update(dt,'',false)
    }
  }
}
