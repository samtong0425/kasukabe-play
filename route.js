// Logical scene IDs are also the safe resumption points. Store just the stage,
// chosen roads and comic business. Timers and loud sounds never survive a reload.
export const places=['entry','gate','lane','alley','estate','market','cafe','works','park']
export const labels=['媽媽的差事','追上單車','一百日圓','風間的南瓜','露天茶座','搖晃的木板','穿過公園','送到家了']
export const beats={
 opening:[1,'room','推控制桿或點地面，接手小新'],
 comic:[1,'room','把漫畫放在矮桌上'],
 ask:[1,'room','去媽媽身邊拿藍盆和一百日圓'],
 leave:[1,'room','穿過後方趟門，到玄關穿鞋'],
 shoes:[1,'entry','穿上黃色鞋子'],
 exit:[1,'entry','從開着的大門出去'],
 chase:[2,'gate','跟着喇叭聲，追到右邊街口'],
 sprint:[2,'lane','追近單車，等喇叭停下才叫他'],
 join:[3,'estate','在街坊後面排隊'],
 next:[3,'estate','輪到你了，把空盆交給小販'],
 pay:[3,'estate','交給小販一百日圓'],
 take:[3,'estate','雙手接過豆腐'],
 lost:[3,'estate','先試走三步，再向街坊問路'],
 way:[3,'estate','走到街口，找剛才經過的路'],
 turn:[3,'lane','找出去程看過的地標'],
 backstreet:[3,'lane','從左邊街口轉入菜檔'],
 market:[4,'market','風間在菜檔，走近看看'],
 dodge:[4,'market','南瓜滾來了，沿上面或下面走過去'],
 through:[4,'market','沿菜檔往右走，到露天茶座'],
 cafe:[5,'cafe','在傘下歇一歇，或沿右邊繼續走'],
 sitting:[5,'cafe','聽聽隔籬枱的對話，再拿回藍盆'],
 rested:[5,'cafe','沿右邊走，前面有工程'],
 works:[6,'works','前面修路，選一條路回家'],
 plank:[6,'works','等木板停震，再沿上方木板過去'],
 around:[6,'works','從下方繞路，等街坊讓開再行'],
 passed:[6,'works','前面就是公園'],
 park:[7,'park','跟着跑步隊，或沿小徑走'],
 team:[7,'park','跟着隊伍穿過公園，留意腳下的球'],
 path:[7,'park','繞過木樁，跟着小白跑'],
 gate:[7,'gate','找到紅屋頂了，從大門回家'],
 indoor:[8,'entry','除鞋，慢慢走回客廳'],
 deliver:[8,'room','走近矮桌，放好豆腐'],
 placed:[8,'room','豆腐完整送達'],
 decide:[8,'room','小葵伸手了！'],
 splash:[8,'room','豆腐飛起來了'],
 hug:[8,'room','兩隻手都忙着'],
 photo:[8,'room','買豆腐呀！']
}
export const decisions={
 fork:[['main','沿大路追','看得見單車'],['alley','抄近路','避開雜物']],
 greet:[['wall','靠牆讓路','沿上面走'],['hello','叫風間','看他轉身']],
 seat:[['sit','坐低歇一歇','聽聽隔籬枱'],['pass','直接走','小心捧好']],
 crossing:[['plank','走木板','等震動停下'],['around','繞行人路','跟街坊借過']],
 race:[['team','跟跑步隊','留意皮球'],['path','跟小白','繞過木樁']],
 finish:[['splash','搶回藍盆',''],['hug','先抱小葵','']]
}
export const defaultSpawns={
 opening:[245,409],comic:[245,409],ask:[339,374],leave:[656,397],shoes:[295,459],exit:[457,451],
 chase:[367,361],sprint:[108,419],join:[117,425],next:[309,413],pay:[525,425],take:[525,425],
 lost:[527,424],way:[677,443],turn:[849,432],backstreet:[392,400],market:[91,424],dodge:[247,429],through:[685,429],
 cafe:[92,418],sitting:[393,363],rested:[423,370],works:[95,410],plank:[193,358],around:[196,469],
 passed:[742,414],park:[103,418],team:[178,439],path:[178,377],gate:[849,448],indoor:[677,398],deliver:[382,324],
 placed:[355,368],decide:[355,368],splash:[355,368],hug:[355,368],photo:[355,368]
}
export const ends=new Set(['splash','hug','photo'])
export function layout(step,flags){
 const place=['sprint','turn','backstreet'].includes(step)&&flags.road==='alley'?'alley':beats[step][1]
 const box=place==='entry'?[200,394,857,502]:[57,331,903,507]
 let obstacles=[]
 if(place==='gate')obstacles=[[79,316,207,360]]
 if(place==='lane')obstacles=[[295,315,379,388],[578,439,668,530]]
 if(place==='alley')obstacles=[[273,384,353,530],[505,300,600,419]]
 if(place==='estate')obstacles=[[610,310,813,387]]
 if(place==='market')obstacles=[[370,282,489,364],[615,456,690,525]]
 if(place==='cafe')obstacles=[[128,310,285,369],[464,314,573,362]]
 if(place==='works'){
   if(step==='plank')obstacles=[[238,395,723,529]]
   else if(step==='around')obstacles=[[239,303,719,429],[383,435,452,465],[548,480,620,534]]
   else obstacles=[[241,391,720,439]]
 }
 if(step==='path')obstacles=[[287,306,353,388],[438,412,511,529],[622,300,688,381]]
 if(step==='team')obstacles=[[310,475,372,525],[611,303,691,378]]
 return {place,box,obstacles}
}
// A target has separate touch centre and foot position, so a tap on a head,
// balcony or bicycle never sends the actor into the prop.
export function targets(r){
 const mark=(id,label,x,y,fx=x,fy=y,rx=60,ry=65)=>({id,label,x,y,fx,fy,rx,ry})
 const right=(id,label,y=421)=>mark(id,label,878,y-37,884,y,71,112)
 const desk=(id,label)=>mark(id,label,418,389,352,375,137,51)
 switch(r.step){
 case 'opening':return [mark('skip','回應',240,331)]
 case 'comic':return [desk('book','放漫畫'),mark('snack','藏餅乾',145,467,185,481,52,36)]
 case 'ask':return [mark('mother','拿藍盆',r.room.mx,r.room.my-136,r.room.mx-89,r.room.my-17,67,145)]
 case 'leave':return [mark('door','去玄關',382,203,383,314,83,138)]
 case 'shoes':return [mark('shoes','穿鞋',444,429,437,454,90,60)]
 case 'exit':return [mark('exit','出門',683,209,683,394,112,186)]
 case 'chase':return [right('fork','追上去',402)]
 case 'sprint':return [mark('call','叫住佢',r.bikeX,257,r.bikeX,398,152,174)]
 case 'join':return [mark('line','排隊',250,423,250,423,123,114)]
 case 'next':return [mark('give','遞個盆',693,252,525,417,168,178)]
 case 'pay':return [mark('pay','畀錢',692,251,525,417,190,191)]
 case 'take':return [mark('take','接豆腐',605,271,525,417,166,135)]
 case 'lost':return [mark('ask','問路',787,294,684,447,93,143)]
 case 'way':return [right('market','搵路')]
 case 'turn':return [r.flags.road==='alley'?mark('remember','睇露台',218,95,191,368,114,101):mark('remember','睇信箱',598,224,560,393,72,83)]
 case 'backstreet':return [mark('corner','去菜檔',66,350,80,396,79,110)]
 case 'market':return [mark('greet','風間？',501,285,276,403,132,125)]
 case 'dodge':return [right('safe','避南瓜',r.flags.market==='wall'?357:432)]
 case 'through':return [right('cafe','去茶座')]
 case 'cafe':return [mark('seat','歇一歇',539,205,395,363,154,130),right('works','繼續走')]
 case 'sitting':return [mark('listen','偷聽',208,180,387,367,148,147),mark('lift','拎返盆',535,204,399,359,103,103),right('works','離開')]
 case 'rested':return [right('works','繼續走')]
 case 'works':return [mark('crossing','揀條路',229,372,195,411,116,105)]
 case 'plank':return [right('over','過木板',361)]
 case 'around':return [right('over','借過',473)]
 case 'passed':return [right('park','去公園')]
 case 'park':return [mark('race','跟邊個',235,328,212,416,163,136)]
 case 'team':case 'path':return [right('gate','返屋企',425)]
 case 'gate':return [mark('indoor','入屋',376,205,377,350,120,170)]
 case 'indoor':return [mark('indoors','除鞋',286,412,288,453,163,95)]
 case 'deliver':return [desk('deliver','放低盆')]
 default:return []
 }
}
export const safeSteps=Object.keys(beats).filter(k=>!ends.has(k)&&k!=='decide')
export function validSave(o){
 if(!o||o.v!==1||!safeSteps.includes(o.step)||!o.flags||typeof o.flags!=='object')return false
 if(o.flags.scenes&&!Array.isArray(o.flags.scenes))return false
 if(o.time!=null&&(!Number.isFinite(o.time)||o.time<0))return false
 if(safeSteps.indexOf(o.step)>=safeSteps.indexOf('take')&&!o.flags.paid)return false
 return true
}
export const saveKey='kasukabe.246C.1',albumKey='kasukabe.246C.photos.1'
export function readLocal(key){
 try{return JSON.parse(localStorage.getItem(key))}catch{return null}
}
export function storeLocal(key,v){
 try{localStorage.setItem(key,JSON.stringify(v));return true}catch{return false}
}
