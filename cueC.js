// Mono 24 kHz, native pitch, pre-cut from the two supplied dubs of 246-C.
// Each bank holds [start sample, sample count, gain]. Separate voice banks
// mean no second dub or chapter clips are required for the V10 opening.
export const sampleRate=24000
export const sheets={
  ja1: {
    jaC_errand:[0,104400,0.94],
    jaC_careful:[104400,76968,0.94],
    jaC_okay:[181368,13080,0.94],
    jaC_call:[194448,53040,0.94],
    jaC_miss:[247488,24720,0.94],
    jaC_line:[272208,37416,0.94],
    jaC_welcome:[309624,86880,0.94],
    jaC_take:[396504,82800,0.94],
    jaC_found:[479304,67920,0.94],
  },
  ja2: {
    jaC_lost:[0,64800,0.94],
    jaC_kazama:[64800,81600,0.94],
    jaC_oops:[146400,25680,0.94],
    jaC_rest:[172080,108240,0.94],
    jaC_couple:[280320,84000,0.94],
    jaC_rush:[364320,64800,0.94],
    jaC_cheer:[429120,60000,0.94],
  },
  ja3: {
    jaC_home:[0,54744,0.94],
    jaC_reply:[54744,74160,0.94],
    jaC_breath:[128904,20064,0.94],
    jaC_proud:[148968,77520,0.94],
    jaC_gasp:[226488,11400,0.94],
    jaC_grab:[237888,170880,0.94],
  },
  zh1: {
    zhC_errand:[0,103680,0.94],
    zhC_careful:[103680,79200,0.94],
    zhC_okay:[182880,13920,0.94],
    zhC_call:[196800,43920,0.94],
    zhC_miss:[240720,27360,0.94],
    zhC_line:[268080,50160,0.94],
    zhC_welcome:[318240,80160,0.94],
    zhC_take:[398400,85200,0.94],
    zhC_found:[483600,69840,0.94],
  },
  zh2: {
    zhC_lost:[0,66960,0.94],
    zhC_kazama:[66960,76080,0.94],
    zhC_oops:[143040,28800,0.94],
    zhC_rest:[171840,96240,0.94],
    zhC_couple:[268080,78000,0.94],
    zhC_rush:[346080,64800,0.94],
    zhC_cheer:[410880,59520,0.94],
  },
  zh3: {
    zhC_home:[0,54720,0.94],
    zhC_reply:[54720,66480,0.94],
    zhC_breath:[121200,14520,0.94],
    zhC_proud:[135720,81360,0.94],
    zhC_gasp:[217080,9960,0.94],
    zhC_grab:[227040,170880,0.94],
  },
  street: {
    fxC_horn:[0,54672,0.66],
    fxC_wheel:[54672,20640,0.26],
    fxC_bell:[75312,10440,0.44],
    fxC_coin:[85752,9360,0.48],
    fxC_queueZH:[95112,72720,0.3],
    fxC_queue:[167832,75360,0.3],
    fxC_bird:[243192,17280,0.27],
    fxC_skid:[260472,7320,0.38],
    fxC_crash:[267792,9120,0.62],
    fxC_drip:[276912,5256,0.41],
    fxC_spill:[282168,32160,0.62],
    fxC_truck:[314328,96000,0.36],
    fxC_runners:[410328,16920,0.36],
    fxC_door:[427248,13272,0.49],
    fxC_place:[440520,11016,0.63],
    fxC_whistle:[451536,30048,0.52],
    fxC_thud:[481584,10104,0.47],
    fxC_wrong:[491688,59712,0.54],
  },
  // 1997-09-12, 246-C. Excerpts from the bilingual programme mix.
  // Music in-points (s): 31.480, 154.060, 183.780, 213.820, 360.760, 407.780,
  // 0.198 (title music), 244.985 (reprimand).
  // FX in-points (s): 33.445, 34.070, 292.971, 359.310, 180.045, 388.308.
  accents: {
    bgC_outing:[0,31680,0.2],
    bgC_trade:[31680,28560,0.269],
    bgC_fancy:[60240,44160,0.219],
    bgC_stray:[104400,24960,0.387],
    bgC_homeRun:[129360,68400,0.37],
    bgC_resolution:[197760,61560,0.429],
    bgC_ribbon:[259320,55680,0.429],
    bgC_defeat:[315000,73200,0.297],
    fxC_clink:[388200,6696,0.297],
    fxC_rolling:[394896,15600,0.297],
    fxC_croak:[410496,13080,0.213],
    fxC_pour:[423576,30960,0.297],
    fxC_glint:[454536,7968,0.119],
    fxC_droplets:[462504,6840,0.297],
  },
  score: {
    bgC_chase:[0,214656,0.33],
    bgC_cafe:[214656,307200,0.31],
    bgC_sprint:[521856,167040,0.32],
  },
}

// Translated cues, in story order. A blank caption is a breathing sound or
// other non-verbal reaction. Several lines include the music at the recording.
const spoken={
 // C1: exchanging the basin and the coin.
 errand:['mom','畀錢豆腐佬，叫佢將豆腐放喺個盆度。','你把錢交給賣豆腐的，讓他把豆腐放進碗裏。'],
 careful:['mom','慢慢捧返嚟，唔好整爛，知唔知？','小心捧着，千萬別把豆腐弄破了，知不知道？'],
 okay:['shin','係……','哦……'],
 // C2: call after the last note of the vendor horn.
 call:['shin','豆腐佬呀！','賣豆腐的！'],
 miss:['vendor','聽錯咗？','是我聽錯了吧？'],
 // C3: in line and collecting the bowl.
 line:['shin','喺呢度排隊呀？','要在這裏排隊啊？'],
 welcome:['vendor','歡迎呀！咁細個都識得幫手。','歡迎光臨！這麼小就幫媽媽買豆腐啊。'],
 take:['vendor','嚟，小心啲，唔好整爛呀。','來，小心一點，別把豆腐弄破了。'],
 found:['shin','終於見到你喇，小豆腐。','我終於找到你了，小豆腐。'],
 lost:['shin','不過，呢度係邊度嚟㗎？','對了，這裏到底是哪裏呀？'],
 // C4: the echoed call is from Kazama's daydream.
 kazama:['shin','咦，呢個咪我老友風間？','這不是我的好朋友風間嗎？'],
 oops:['shin','',''],
 // C5: the couple exchange is one continuous on-location duet.
 rest:['shin','好攰呀……坐低唞吓先。','累死了，休息一下好了。'],
 couple:['couple','燒雞串加蛋黃醬？　幾好喎。','烤雞串塗沙拉醬？　味道不會壞。'],
 // C6–7: percussive breaths and the runners' call-and-response.
 rush:['shin','',''],
 cheer:['runners','加油！加油！','加油！加油！'],
 // C8: the splash, falling whistle and impact follow the warning in the
 // original audio. Keep all three on the same sample clock as the voice.
 home:['shin','媽媽，買返嚟喇！','媽媽，我買回來了！'],
 reply:['mom','返嚟喇？去咗好耐喎。','你回來啦，你可去了真久啊。'],
 breath:['shin','',''],
 proud:['shin','媽媽，我保護到舊豆腐喇！','媽媽你看，我把豆腐保護得很好！'],
 gasp:['shin','',''],
 grab:['shin','小葵，唔得呀！','小葵，住手！',1.7]
}
const groups=Object.create(null)
for(const [group,clips] of Object.entries(sheets)){
 for(const [key,[,samples,volume]] of Object.entries(clips)){
  const [prefix,id]=key.split('_')
  const speaker=(prefix==='jaC'||prefix==='zhC')&&spoken[id]?.[0]
  const kind=speaker?'voice':prefix==='bgC'?'music':'effect'
  const text=speaker?spoken[id][prefix==='zhC'?2:1]:''
  const duration=samples/sampleRate
  groups[key]={id,group,key,kind,speaker:speaker||'',text,volume,duration,
    subDuration:text?spoken[id][3]??duration:0}
 }
}
export const cues=groups
export function warm(audio){
 return audio?.warmC?.()
}
export function info(id,lang='ja'){
 const voice=lang==='zh'?'zhC_':'jaC_'
 const fx=id==='queue'&&lang==='zh'?'queueZH':id
 // This 7.5s phrase is already preloaded as 'reprise' in V10.
 if(id==='market')return {id,kind:'music',key:'reprise',duration:7.497,subDuration:0,text:'',speaker:''}
 return cues[voice+id]||cues['fxC_'+fx]||cues['bgC_'+id]
}
export function play(audio,id,offset=0,pan=0){
 const cue=info(id,audio?.language)
 if(!cue)return {id,duration:0,subDuration:0,speaker:'',text:''}
 if(id==='market')audio?.fx?.('reprise',offset)
 else audio?.cue?.(cue.key,offset,pan)
 return cue
}
