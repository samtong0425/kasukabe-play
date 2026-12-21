// Music, dialogue and spot FX come from the supplied show. New room tone and sock Foley are separate.
// Leave performances at their recorded pitch and speed, never repeat the score.
export const dialogue=['ja1','ja2','ja3','ja4','zh1','zh2','zh3','zh4']
export const levels={
  entry:.29, wooden:.32, tea:.25, birds:.29, splash:.225, sockR:.29,sockL:.28,
  music:.45, reprise:.31, jaLaugh:.88, zhLaugh:.82, chuckle:1.05,
  runL:.17, runR:.185, stepL:.27, stepR:.25, trot:.22, paper:.30, swish:.29,
  bubbles:.21, double:.24, click:.32, bounce:.23, bop:.22, thud:.24, smack:.34
}
export const mix={master:.93, dialogue:.94, duck:.41, attack:.029, release:.21}
export const paths=Object.fromEntries(Object.keys(levels).map(k=>[k,'./foley/'+k+'.wav']))
const aliases={
  walk:'step',book:'paper',rustle:'paper',towel:'cloth',cloth:'swish',
  door:'double',open:'double',button:'click',select:'click',snap:'click',ok:'click',
  tv:'click',pop:'bounce',tap:'stepL',cookie:'bite',crunch:'bite',bite:'paper'
}
const override={tv:.43,door:.29,cloth:.24,twirl:.29,rustle:.21,bite:.27}
export function event(name,language,step=0){
  let key=aliases[name]||name
  if(key==='step'||key==='running'||key==='sock')
    key=(key==='running'?'run':key)+(step%2?'R':'L')
  if(key==='laugh')key=language==='zh'?'zhLaugh':'jaLaugh'
  if(!Object.hasOwn(levels,key))return null
  const kind=key==='music'||key==='reprise'?'music':
    key.endsWith('Laugh')||key==='chuckle'?'laugh':'effect'
  return {key,kind,volume:override[name]??levels[key]}
}
// The drawing and audio paths use the same 56 ms energy window. A small
// anticipation keeps the open-mouth drawing present for the consonant.
export function lipLevel(clip,seconds){
  if(!clip||seconds<0)return 0
  const pcm=clip.getChannelData(0),sr=clip.sampleRate
  const at=Math.round((seconds+.017)*sr),w=Math.round(sr*.028)
  let sum=0,n=0
  for(let i=Math.max(0,at-w);i<Math.min(at+w,pcm.length);i+=3){sum+=pcm[i]*pcm[i];n++}
  return Math.max(0,Math.min(1,(Math.sqrt(sum/Math.max(1,n))-.015)*8))
}
