import type { evsDrawing } from "./drawEvsNature.js";
type Board=ReturnType<typeof evsDrawing>;
export const class7TamilScenes=[
  "puppet","vines","jamun","ship_pegs","lighthouse","ship_route","tea","garland","lotus",
  "bamboo","porch","seed","study_seed","rain","balance","single_words","rhythm","word_pair","pond",
] as const;
type Scene=typeof class7TamilScenes[number];
const green="#ABCF8D", blue="#96CFE4", sky="#DEF0F4", rose="#DBAA9C", gold="#F2CE83", paper="#FAEED6", earth="#B99474";
function movement(d:Board,total:number,draw:(stage:number,at:number)=>string[]){
  let last:string[]=[];
  for(let i=0;i<total;i++){
    const at=.24+.53*i/(total-1);
    last.forEach(item=>d.hide(item,at));
    last=draw(i,at);
  }
}
function waterside(d:Board){
  d.rect(82,109,736,280,sky,"accent",.12);
  d.path("M 82 309 Q 215 263 386 310 Q 655 355 818 286 V 389 H 82 Z","accent",blue,.23,650);
}
function ship(d:Board,x:number,y:number,s:number,at:number){
  return [
    d.path(`M ${x-72*s} ${y} h ${144*s} l ${-28*s} ${32*s} h ${-87*s} z`,"earth",earth,at),
    d.path(`M ${x} ${y-105*s} v ${105*s} m 0 ${-94*s} q ${59*s} ${14*s} ${52*s} ${69*s} h ${-52*s} z`,"earth",paper,at),
  ];
}
function flower(d:Board,x:number,y:number,r:number,fill:string,at:number){
  for(let p=0;p<5;p++){
    const a=p*Math.PI*2/5;
    d.circle(x+r*.65*Math.cos(a),y+r*.65*Math.sin(a),r*.53,fill,"earth",at);
  }
  d.circle(x,y,r*.4,gold,"earth",at+.04);
}
export function drawClass7Tamil(scene:Scene,d:Board){
  const {path,text,rect,circle,add,id}=d;
  switch(scene){
    case "puppet":
      text(450,62,"நூலால் ஆடும் பொம்மை",36);
      path("M 153 352 V 115 H 751 V 352 M 151 354 H 752","earth",undefined,.15,680,8);
      movement(d,9,(i,at)=>{
        const sway=(i%5-2)*13,x=450+sway,y=218-(i%2)*8;
        return [
          path(`M 408 132 H 488 M 419 132 L ${x-61} ${y+26} M 478 132 L ${x+56} ${y+23} M 449 132 L ${x} ${y-32}`,"earth",undefined,at,0,3),
          circle(x,y-10,19,paper,"earth",at),
          path(`M ${x-25} ${y+13} h 50 l 12 55 h -74 z`,"warm",gold,at),
          path(`M ${x-25} ${y+22} l -36 4 m 86 -4 l 31 1 m -72 44 l -16 38 m 48 -38 l 16 38`,"earth",undefined,at,0,8),
        ];
      });
      text(450,452,"நூல்களை அசைத்தால் பொம்மையின் உறுப்புகள் அசைகின்றன.",25,.83);
      return;
    case "vines":
      text(450,60,"பாரியின் தேரில் படரும் முல்லைக்கொடி",34);
      path("M 100 365 H 801 M 467 305 H 714 L 674 244 H 505 Z M 512 244 V 152 H 671 V 244 M 488 150 H 692","earth",gold,.19,750,5);
      circle(518,333,39,earth,"earth",.32);circle(662,333,39,earth,"earth",.32);
      path("M 228 363 C 282 302 257 268 323 261 C 375 256 411 328 479 296 Q 529 250 511 204","good",undefined,.38,1360,7);
      for(const [i,[x,y]] of [[259,315],[290,265],[352,270],[414,309],[488,275],[513,208]].entries()){
        path(`M ${x} ${y} q -31 -28 -38 4 q 28 14 38 -4 z`,"good",green,.42+i*.06);
      }
      flower(d,516,196,17,paper,.81);
      return;
    case "jamun":
      text(450,60,"கிளையிலிருந்து விழும் நாவற்பழங்கள்",34);
      path("M 96 367 H 797 M 372 373 L 394 199 L 439 175 L 459 371 Z","earth",earth,.15,680,5);
      for(const [x,y,r] of [[358,188,67],[456,174,83],[526,211,57],[416,136,64]])
        circle(x!,y!,r!,green,"good",.25);
      for(let i=0;i<6;i++)circle(388+i*22,220+i%3*9,8,"#706199","earth",.32+i*.022);
      movement(d,10,(i,at)=>[
        circle(390+i*6,226+i*14,9,"#706199","earth",at),
        circle(472+i*5,229+i*13,9,"#706199","earth",at),
      ]);
      return;
    case "ship_pegs":
      text(450,60,"மர ஆப்புகளால் இணைக்கப்படும் பலகைகள்",34);
      rect(135,168,630,69,"#DEB988","earth",.16);
      rect(135,241,630,73,"#C49B78","earth",.23);
      for(const [i,x] of [265,450,633].entries()){
        const at=.37+i*.13;
        const peg=rect(x-13,103,26,62,gold,"earth",at);
        d.hide(peg,at+.12);
        rect(x-13,198,26,77,gold,"earth",at+.12);
      }
      text(450,424,"மர ஆப்புகள் பலகைகளைப் பிடித்திருக்கின்றன.",27,.83);
      return;
    case "lighthouse":
      text(450,60,"கலங்கரை விளக்கம் கப்பலுக்கு வழிகாட்டுகிறது",32);
      d.rect(79,112,741,292,"#354C67","accent",.15);
      path("M 80 314 H 819 V 403 H 80 Z","accent","#698FAA",.24);
      path("M 681 358 L 701 209 H 739 L 763 358 Z M 691 209 V 167 H 748 V 209 Z","earth",paper,.31,700,6);
      circle(719,189,12,gold,"warm",.38);
      movement(d,10,(i,at)=>[
        path(`M 710 181 L ${165+i*23} ${247-i*9} L ${172+i*23} ${298-i*6} Z`,"warm","#E8C879",at),
        ...ship(d,224+i*39,325,.61,at),
      ]);
      return;
    case "ship_route":
      text(450,61,"தூத்துக்குடிக்கும் கொழும்புக்கும் கப்பல் பயணம்",32);
      waterside(d);
      text(217,164,"தூத்துக்குடி",28,.22,"#233747");
      text(690,164,"கொழும்பு",28,.29,"#233747");
      path("M 223 197 Q 445 237 684 197","accent",undefined,.31,760,4);
      circle(224,197,8,gold,"earth",.31);circle(684,197,8,gold,"earth",.36);
      movement(d,12,(i,at)=>{
        const x=220+i*42;
        return [
          path(`M ${x-57} 314 H ${x+57} L ${x+36} 337 H ${x-39} Z`,"earth",earth,at),
          rect(x-31,296,59,17,paper,"earth",at),
          rect(x-4,267,16,29,rose,"earth",at),
          circle(x-5-i%3*6,254,9,"#F1EAE2","accent",at),
        ];
      });
      text(450,446,"வ. உ. சிதம்பரனாரின் கப்பல் சேவை",26,.83);
      return;
    case "tea":
      text(450,60,"மலைமூடுபனியில் தேயிலை கொழுந்து பறித்தல்",32);
      rect(83,120,736,274,sky,"accent",.14);
      path("M 84 287 Q 193 132 374 247 Q 541 101 818 260 V 392 H 84 Z","good",green,.22,770);
      for(let i=0;i<7;i++){
        const x=149+i*90;
        path(`M ${x} 340 q -19 -60 -49 -18 q 21 24 49 18 q 20 -57 53 -27 q -18 32 -53 27 z`,"good","#7DB986",.29+i*.055);
      }
      path("M 513 206 Q 530 171 545 183 L 568 238 L 596 220 L 628 225 L 635 244 L 603 278 L 543 260 Z","earth",rose,.48,750,4);
      const shoot=path("M 565 297 V 252 Q 541 248 542 227 Q 565 231 565 252 Q 584 221 602 232 Q 594 255 565 255","good",green,.53,650);
      d.hide(shoot,.69);
      path("M 565 253 V 213 Q 541 210 542 188 Q 564 193 565 213 Q 585 183 602 192 Q 594 215 565 216","good",green,.69);
      text(450,448,"மென்மையான இலைகளைக் கவனமாகப் பறிக்கிறார்கள்.",25,.84);
      return;
    case "garland":
      text(450,60,"மென்மையாகப் பூக்களைத் தொடுப்போம்",35);
      path("M 136 177 Q 392 482 762 178","earth",undefined,.18,900,4);
      for(let i=0;i<9;i++)flower(d,166+i*70,205+Math.sin(i*Math.PI/8)*119,19,i%2?paper:rose,.30+i*.055);
      text(450,455,"பூவைச் சேதப்படுத்தாமல் நூலில் சேர்க்க வேண்டும்.",25,.85);
      return;
    case "lotus":
      text(450,60,"நீரின் ஆழத்துக்கு ஏற்ப நீளும் தாமரைத் தண்டு",33);
      rect(91,222,318,167,blue,"accent",.16);
      rect(490,150,318,239,blue,"accent",.23);
      path("M 245 375 V 206 M 645 375 V 131","good",undefined,.34,1100,8);
      flower(d,245,199,28,rose,.62);
      flower(d,645,124,28,rose,.72);
      text(250,448,"குறைந்த ஆழம்",28,.75);text(650,448,"அதிக ஆழம்",28,.85);
      return;
    case "bamboo":
      text(450,60,"மூங்கில்கள் சூழ்ந்த வேணுவனம்",35);
      rect(81,116,738,275,sky,"accent",.14);
      for(let i=0;i<8;i++){
        const x=134+i*90,h=180+(i%3)*20;
        path(`M ${x} 366 l ${i%2*21-4} ${-h}`,"good",undefined,.21+i*.051,690,10);
        for(let j=0;j<3;j++){
          const y=329-j*57;
          path(`M ${x+7} ${y} q -38 -28 -53 -17 q 15 28 53 17 q 31 -35 50 -22 q -14 25 -50 22 z`,"good",green,.30+i*.049+j*.035);
        }
      }
      return;
    case "porch":
      text(450,60,"வழிப்போக்கரை வரவேற்ற திண்ணை",35);
      rect(165,159,570,193,paper,"earth",.15);
      path("M 130 166 L 446 103 L 770 166 Z","earth",rose,.24,700);
      rect(366,211,168,143,earth,"earth",.34);
      rect(187,310,166,54,earth,"earth",.46);
      rect(547,310,166,54,earth,"earth",.48);
      path("M 572 310 q -15 -29 7 -40 l 14 0 q 19 11 7 40 z","accent",blue,.61,610);
      text(451,446,"விருந்தினர் அமர ஓர் இடமும் குடிக்கத் தண்ணீரும்",26,.81);
      return;
    case "study_seed":
    case "seed":
      text(450,60,"விதை வளர நல்ல மண் தேவை",35);
      rect(112,234,676,148,earth,"earth",.14);
      circle(452,265,13,gold,"earth",.28);
      path("M 451 263 Q 455 289 425 330 M 451 267 Q 469 297 489 312","earth",undefined,.44,850,5);
      path("M 452 264 Q 467 203 453 165 M 455 190 Q 405 181 401 151 Q 437 150 455 190 Q 484 143 512 157 Q 506 190 455 190 Z","good",green,.63,880,5);
      text(450,448,scene==="seed" ? "நல்ல சொற்கள் நற்செயலுக்கு அடித்தளமாகின்றன." : "இளமையிலேயே அறிவை வளர்க்கக் கற்போம்.",26,.84);
      return;
    case "rain":
      text(450,60,"எல்லா இடங்களிலும் பெய்யும் மழை",35);
      rect(85,114,730,279,sky,"accent",.13);
      path("M 85 322 Q 220 257 401 320 Q 618 276 815 315 V 392 H 85 Z","good",green,.23,640);
      path("M 208 196 Q 205 146 286 151 Q 334 106 405 151 Q 453 102 512 151 Q 603 145 668 195 Z","accent","#B1C1D4",.26,660);
      for(let i=0;i<3;i++){
        const x=219+i*232;
        add({kind:"flow",id:id("evsTamilRain"),x,y:198,len:130,spread:95,count:9,size:5,speed:2,color:"#428DB8"},.38+i*.09);
      }
      text(450,448,"மழை வேறுபாடு பார்க்காமல் நீரை வழங்குகிறது.",26,.84);
      return;
    case "balance":
      text(450,60,"சமமாக நிற்கும் தராசு",35);
      path("M 450 192 V 384 M 373 385 H 527","earth",undefined,.18,600,9);
      movement(d,10,(i,at)=>{
        const tilt=[0,0,0,4,12,19,16,8,2,0][i]!;
        return [path(`M 235 ${206-tilt} L 665 ${206+tilt} M 235 ${208-tilt} l -47 92 h 94 z M 665 ${208+tilt} l -47 92 h 94 z`,"earth",gold,at,0,5)];
      });
      text(450,450,"நடுநிலைமை தராசைப் போல நேர்மையாக இருக்க வேண்டும்.",25,.83);
      return;
    case "single_words":
      text(450,60,"ஓர் எழுத்தே ஒரு சொல்லாகும்",35);
      for(const [i,word] of ["ஈ","பூ","தீ","கை"].entries()){
        const x=193+i*171,at=.20+i*.14;
        rect(x-65,130,130,229,paper,"earth",at);
        text(x,202,word,46,at+.05,"#243346");
        if(i===0)path(`M ${x} 308 q -32 -44 -41 -21 t 41 21 q 32 -44 41 -21 t -41 21`,"earth",blue,at+.10);
        if(i===1)flower(d,x,285,23,rose,at+.10);
        if(i===2)path(`M ${x-30} 321 Q ${x-47} 294 ${x-12} 256 Q ${x-8} 287 ${x+7} 278 Q ${x+30} 249 ${x+33} 305 Q ${x+28} 340 ${x-30} 321 Z`,"warm",gold,at+.10);
        if(i===3)path(`M ${x-21} 323 v -37 q -9 -17 2 -21 l 14 17 v -41 h 10 v 33 l 7 -20 h 9 v 22 l 12 -8 h 6 v 32 l -16 23 z`,"earth",rose,at+.10);
      }
      return;
    case "rhythm":
      text(450,60,"முழு மாத்திரையும் அரை மாத்திரையும்",33);
      text(229,187,"ஒரு மாத்திரை",31,.18);text(231,335,"அரை மாத்திரை",31,.35);
      rect(391,143,336,66,sky,"accent",.25);rect(391,293,336,66,paper,"earth",.42);
      path("M 394 177 H 719","accent",undefined,.35,900,9);
      path("M 394 328 H 553","warm",undefined,.56,900,9);
      return;
    case "word_pair":
      text(450,60,"பேச்சு வழக்கும் எழுத்து வழக்கும்",35);
      path("M 108 140 H 390 V 268 H 265 L 200 307 L 211 268 H 108 Z","accent",sky,.19,660);
      rect(477,140,307,186,paper,"earth",.35);
      text(249,215,"இருக்கு",42,.44,"#223447");
      text(631,220,"இருக்கிறது",42,.64,"#223447");
      text(249,419,"பேசும்போது",29,.60);text(631,419,"எழுதும்போது",29,.77);
      return;
    case "pond":
      text(450,60,"ஊருணி எல்லோருக்கும் தண்ணீர் தருகிறது",34);
      waterside(d);
      for(const [i,x] of [219,393,571].entries()){
        const at=.32+i*.13;
        circle(x,220,18,paper,"earth",at);
        path(`M ${x-20} 243 h 40 l 17 64 h -74 z M ${x+13} 252 l 34 20`,"earth",i%2?rose:green,at+.04);
        path(`M ${x+40} 272 h 22 l 7 28 h -37 z`,"accent",blue,at+.10);
      }
      text(450,450,"ஊருணியைப் போலப் பகிர்ந்து உதவுவோம்.",28,.84);
      return;
  }
}
