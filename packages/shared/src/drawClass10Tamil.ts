import type { evsDrawing } from "./drawEvsNature.js";

type Board=ReturnType<typeof evsDrawing>;
export const class10TamilScenes=[
  "storm","sprouts","cloud","porridge","sarayu","paper_boat","waterbirds","tomatoes",
] as const;
type Scene=typeof class10TamilScenes[number];
const sky="#D8ECF4",water="#8DCCE4",green="#ADCF94",gold="#EFC879",clay="#C39171",coral="#D07C6C";
const light="#FAE9C7",ink="#263951";

function cover(d:Board,fill:string=sky){
  d.rect(79,111,742,291,fill,"accent",.13);
}
function frames(d:Board,count:number,paint:(index:number,at:number)=>string[]){
  let previous:string[]=[];
  for(let i=0;i<count;i++){
    const at=.30+.50*i/(count-1);
    previous.forEach(item=>d.hide(item,at));
    previous=paint(i,at);
  }
}
export function drawClass10Tamil(scene:Scene,d:Board){
  const {text,circle,path,rect,add,id}=d;
  switch(scene){
    case "storm":
      text(450,58,"புயலில் தத்தளிக்கும் தோங்கான்",35);
      cover(d,"#304A62");
      path("M 80 326 Q 158 290 230 329 T 380 324 T 525 323 T 680 322 T 820 319 V 401 H 80 Z","accent",water,.22,760);
      path("M 296 113 L 261 159 H 294 L 263 212 L 341 148 H 308 L 325 113 Z","warm",gold,.26,740,4);
      add({kind:"flow",id:id("evsTamilRain"),x:450,y:135,len:155,spread:193,count:18,speed:1.8,size:5,color:"#B2DDF3"},.34);
      frames(d,8,(i,at)=>{
        const x=509+i*15,y=310+Math.sin(i)*16;
        return [path(`M ${x-73} ${y-10} L ${x+75} ${y+10} L ${x+44} ${y+38} L ${x-42} ${y+26} Z M ${x-6} ${y} L ${x+4} ${y-86} L ${x+63} ${y-2} Z`,"earth",light,at,0,5)];
      });
      text(450,451,"மின்னலும் மழையும் கப்பலைச் சூழ்கின்றன.",28,.86);
      return;
    case "sprouts":
      text(450,59,"முருங்கைக் கிளையில் பசுந்தளிர்கள்",35);
      cover(d);
      path("M 81 350 Q 256 323 424 350 Q 620 316 819 343 V 401 H 81 Z","good",green,.20,720);
      path("M 451 366 Q 410 290 471 186 Q 491 154 478 132","earth",undefined,.26,780,13);
      for(const [i,[x,y]] of ([[442,298],[442,264],[457,232],[472,198],[482,165]] as const).entries()){
        const direction=i%2===0?1:-1,at=.37+i*.085;
        path(`M ${x} ${y} q ${34*direction} -40 ${69*direction} -25 q ${-18*direction} 36 ${-69*direction} 25 Z`,"good",green,at,670,4);
        circle(x+direction*19,y-9,6,gold,"good",at+.04);
      }
      text(450,447,"நட்ட கிளையிலிருந்து புதிய தளிர்கள் தோன்றுகின்றன.",27,.86);
      return;
    case "cloud":
      text(450,59,"மழை பொழியும் மேகத்தின் இரக்கம்",35);
      cover(d);
      path("M 81 343 Q 247 306 399 347 Q 668 281 818 348 V 401 H 81 Z","good",green,.23,850,4);
      path("M 294 224 Q 267 185 322 175 Q 306 128 367 131 Q 411 107 445 146 Q 506 123 522 170 Q 586 169 565 220 Z","accent","#DEE9F1",.32,960,6);
      add({kind:"flow",id:id("evsTamilRain"),x:423,y:223,len:134,spread:197,count:20,speed:1.7,size:5,color:"#4E9DBE"},.52);
      path("M 473 371 Q 528 347 594 370 Q 555 388 473 371 Z","accent",water,.68,720,4);
      text(450,451,"மழை உயிர்களின் தாகத்தைத் தணிக்கிறது.",28,.86);
      return;
    case "porridge":
      text(450,58,"வேப்பமரத்தடியில் விருந்தோம்பல்",36);
      cover(d);
      path("M 81 342 Q 280 294 483 338 Q 647 305 818 342 V 401 H 81 Z","earth",clay,.20,860,4);
      path("M 240 353 L 267 231 L 239 190 M 268 229 L 317 181","earth",undefined,.26,850,13);
      for(const [x,y,r] of [[210,177,37],[264,155,46],[319,172,36],[275,181,32]] as const)circle(x,y,r,green,"good",.33);
      path("M 426 368 Q 385 321 422 294 H 485 Q 523 322 485 368 Z","earth",coral,.38,760,5);
      path("M 422 294 Q 454 280 486 294 Q 460 311 422 294 Z","earth",light,.45,740,5);
      path("M 579 306 Q 629 291 689 307 Q 674 362 632 366 Q 593 357 579 306 Z","earth",clay,.57,860,6);
      path("M 580 306 Q 633 285 689 307 Q 639 334 580 306 Z","earth",light,.64,870,5);
      d.add({kind:"arrow",id:d.id("evsTamilServe"),x1:497,y1:285,x2:589,y2:296,stroke:"accent",width:5},.70,640);
      text(450,449,"முதலில் கஞ்சித்தண்ணீர், பிறகு கூழ்.",29,.86);
      return;
    case "sarayu":
      text(450,59,"சோலைகளையும் வயல்களையும் கடக்கும் சரயு",32);
      cover(d,green);
      for(let i=0;i<8;i++){
        const x=123+i*91,y=140+(i%3)*26;
        path(`M ${x} ${y+28} v 40`,"earth",undefined,.21+i*.025,580,5);
        circle(x,y+20,20,green,"good",.24+i*.021);
      }
      path("M 80 267 C 295 355 352 181 535 226 Q 685 259 819 219 V 284 Q 683 348 526 284 C 367 224 322 415 80 338 Z","accent",water,.39,1000,6);
      for(const [i,[x,y]] of ([[179,333],[358,290],[526,260],[697,281]] as const).entries()){
        d.add({kind:"arrow",id:d.id("evsTamilRiver"),x1:x,y1:y,x2:x+44,y2:y-5,stroke:"accent",width:5},.55+i*.065,670);
      }
      for(let i=0;i<9;i++)path(`M ${466+i*36} 373 l 7 -22 m -7 22 l -6 -18`,"good",undefined,.59+i*.019,590,4);
      text(450,449,"பல நிலங்கள் வழியாக ஒரே ஆறு ஓடுகிறது.",27,.86);
      return;
    case "paper_boat":
      text(450,59,"மழைநீரில் மிதக்கும் காகிதக் கப்பல்",34);
      cover(d,"#37566D");
      path("M 80 311 Q 166 288 251 317 T 410 312 T 555 314 T 716 309 T 819 317 V 400 H 80 Z","accent",water,.23,790,4);
      add({kind:"flow",id:id("evsTamilRain"),x:449,y:136,len:155,spread:193,count:18,speed:1.65,size:4,color:"#B2DDF3"},.32);
      frames(d,10,(i,at)=>{
        const x=185+i*55,y=325+Math.sin(i*.92)*9;
        return [path(`M ${x-54} ${y} H ${x+57} L ${x+33} ${y+33} H ${x-36} Z M ${x-34} ${y} L ${x} ${y-43} L ${x+38} ${y} Z`,"earth",light,at,0,4)];
      });
      text(450,449,"புதையல் நாவலில் நினைவுகூரும் சிறுவயதுக் காட்சி.",26,.86);
      return;
    case "waterbirds":
      text(450,59,"செவ்வாம்பலைக் கண்டு அஞ்சும் நீர்ப்பறவைகள்",32);
      cover(d);
      path("M 80 255 Q 236 211 423 248 T 819 249 V 400 H 80 Z","accent",water,.23,760,5);
      for(const [i,[x,y]] of [[196,297],[323,332],[485,273],[653,315],[731,272]].entries()){
        path(`M ${x} ${y} q -42 -12 -36 -39 q 27 -10 36 22 q 16 -42 41 -26 q -8 35 -41 43 Z`,"earth",coral,.32+i*.07,650,4);
      }
      circle(427,300,11,gold,"earth",.54);
      circle(450,314,12,gold,"earth",.58);
      path("M 367 307 Q 386 259 431 274 Q 463 228 498 266 Q 492 281 471 279 Q 463 326 429 337 Q 400 334 367 307 Z","earth",light,.65,920,6);
      text(450,449,"மலர்களைத் தீயென எண்ணிக் குஞ்சுகளைச் சிறகால் மறைக்கின்றன.",25,.86);
      return;
    case "tomatoes":
      text(450,59,"சாய்ந்த கூடையிலிருந்து உருளும் தக்காளிகள்",33);
      cover(d);
      path("M 80 307 H 820 V 401 H 80 Z","earth","#8E9DA7",.21,790,4);
      circle(226,329,44,sky,"earth",.29);
      circle(337,329,44,sky,"earth",.29);
      path("M 226 329 L 267 270 H 297 L 337 329 H 226 L 292 329 L 316 251 M 314 249 H 342 M 251 262 H 277","accent",undefined,.35,750,6);
      path("M 361 266 L 445 295 L 421 335 L 358 315 Z M 365 270 Q 381 227 426 275","earth",gold,.44,770,5);
      frames(d,8,(i,at)=>Array.from({length:6},(_,j)=>{
        const direction=j%2?1:-1;
        const x=439+direction*(i*(13+j*4)+8*j),y=323+i*(j%3-1)*4+7*j;
        return circle(x,y,10+j%3,coral,"earth",at);
      }));
      text(450,449,"தக்காளிகள் எல்லாத் திசைகளிலும் சிதறுகின்றன.",27,.86);
      return;
  }
}
