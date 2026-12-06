import type { evsDrawing } from "./drawEvsNature.js";

type Board=ReturnType<typeof evsDrawing>;
export const class7HindiScenes=[
  "rescue","footprints","flower","pond_bank","meal","kundaliya","lightning","peacock",
  "kathak","bird_water","sky_flight","flute",
] as const;
type Scene=typeof class7HindiScenes[number];

const leaf="#A4CA8B",blue="#9ACEEC",earth="#AE8064",gold="#F5C77C",pale="#FAEED4";
const ink="#263841",teal="#2B7968",water="#418EB8",pink="#DA978B",purple="#BAAFD9";

function animate(d:Board,n:number,frame:(i:number,at:number)=>string[]){
  let previous:string[]=[];
  for(let i=0;i<n;i++){
    const at=.20+.59*i/(n-1);
    previous.forEach(target=>d.hide(target,at));
    previous=frame(i,at);
  }
}

function garden(d:Board){
  d.rect(78,115,744,283,"#DDEEF4","accent",.12);
  d.path("M 80 349 Q 244 246 397 331 Q 596 236 819 331 V 396 H 80 Z","good","#D9E8BC",.20,680);
}

function bird(d:Board,x:number,y:number,at:number,fill:string,wing=0){
  return [
    d.path(`M ${x-51} ${y+9} q 31 -27 57 -13 q 24 -37 45 -13 l 18 8 l -22 7 q -11 29 -47 24 Z`,"earth",fill,at),
    d.path(`M ${x-24} ${y+10} Q ${x+1} ${y-28+wing} ${x+26} ${y+5}`,"earth",undefined,at,0,4),
    d.circle(x+44,y-15,4,ink,"earth",at),
  ];
}

export function drawClass7Hindi(scene:Scene,d:Board){
  const {text,path,rect,circle,add,id}=d;
  switch(scene){
    case "rescue":
      text(450,62,"सिद्धार्थ ने हंस की देखभाल की",36);
      garden(d);
      circle(522,200,23,"#D7A889","earth",.24);
      path("M 494 226 H 546 L 573 333 H 467 Z","earth",gold,.32,670);
      path("M 504 235 Q 472 279 430 281 M 539 235 Q 515 288 447 294","earth",undefined,.43,720,8);
      animate(d,10,(i,at)=>{
        if(i<3)return [];
        const y=346-9*(i-3);
        return [path(`M 282 ${y} Q 329 ${y-45} 402 ${y-9} Q 429 ${y-24} 410 ${y-56} Q 399 ${y-88} 433 ${y-87} L 458 ${y-74} L 433 ${y-69} Q 454 ${y-32} 422 ${y+1} Q 365 ${y+37} 282 ${y} Z`,"earth","#FAFAF5",at),
          circle(435,y-79,4,ink,"earth",at)];
      });
      text(450,451,"घायल पक्षी को धीरे से उठाया",27,.84);
      return;
    case "footprints":
      text(450,62,"रेत में ऊँट के पदचिह्न",36);
      rect(82,130,734,253,"#E5C99F","earth",.13);
      path("M 84 211 Q 258 152 421 208 Q 632 262 815 199","earth",undefined,.20,600,3);
      for(let i=0;i<7;i++){
        const x=167+i*89,y=294-(i%2)*55,at=.25+i*.070,small=i===3;
        path(`M ${x-19} ${y+5} Q ${x-23} ${y-20} ${x-7} ${y-10} Q ${x+7} ${y-29} ${x+24} ${y+5} Q ${x+11} ${y+22} ${x-19} ${y+5} Z`,"earth",small?"#D5B893":"#B1865F",at,440,small?2:4);
      }
      path("M 448 247 Q 474 328 581 342",teal,undefined,.72,750,4);
      text(450,452,"एक निशान बाक़ी निशानों से उथला है",26,.84);
      return;
    case "flower":
      text(450,62,"एक ही पौधे पर फूल और काँटा",36);
      path("M 455 368 V 185 M 455 291 Q 391 282 366 248","good",undefined,.15,650,10);
      path("M 366 248 Q 347 190 430 244 Q 389 288 366 248 Z","good",leaf,.30,620);
      path("M 454 279 l 48 -43 l -29 55 Z","earth",earth,.37,590);
      for(let i=0;i<7;i++){
        const a=i*2*Math.PI/7;
        circle(452+47*Math.cos(a),170+47*Math.sin(a),26,[pink,gold,pink][i%3]!,"earth",.42+i*.038);
      }
      circle(452,170,29,gold,"warm",.71);
      text(279,210,"फूल",28,.65);text(586,261,"काँटा",28,.75);
      text(450,449,"दोनों को एक ही पौधे से पोषण मिलता है",26,.84);
      return;
    case "pond_bank":
      text(450,62,"तालाब का पानी कुओं को भरता है",36);
      rect(80,241,739,159,"#D5B591","earth",.14);
      path("M 81 241 Q 211 210 345 238 Q 285 281 170 272 Q 117 263 81 241 Z","accent",blue,.24,680);
      path("M 167 364 Q 389 327 651 362 Q 730 365 818 351 V 397 H 81 V 371 Z","accent",blue,.47,660);
      path("M 660 355 V 164 H 722 V 355 M 659 166 H 724","earth",earth,.31,650,5);
      rect(666,312,51,43,blue,"accent",.70);
      for(let i=0;i<4;i++){
        const x=184+i*39;
        add({kind:"flow",id:id("evsHindiSeep"),x,y:271,len:68,spread:15,count:5,size:5,speed:1.1,color:water},.37+i*.039);
      }
      text(450,454,"पानी धीरे-धीरे मिट्टी में रिसता है",26,.84);
      return;
    case "meal":
      text(450,62,"संतुलित भोजन की थाली",36);
      circle(451,260,145,pale,"accent",.14);
      path("M 451 123 V 395 M 451 264 H 586","earth",undefined,.22,680,5);
      for(let i=0;i<6;i++){
        circle(377+i%2*36,204+Math.floor(i/2)*43,15,i%2?pink:leaf,"earth",.36+i*.047);
        if(i<4)circle(490+i%2*30,189+Math.floor(i/2)*47,14,gold,"earth",.47+i*.049);
      }
      path("M 490 292 H 554 L 546 362 H 498 Z","accent","#F1F2E6",.63,650);
      text(222,203,"फल और सब्ज़ियाँ",26,.68);text(653,197,"अनाज",27,.72);text(650,351,"दूध",27,.78);
      return;
    case "kundaliya":
      text(450,62,"कुंडलिया की पहचान",36);
      rect(175,117,547,285,pale,"earth",.15);
      for(let i=0;i<6;i++){
        const y=156+i*39;
        path(`M 268 ${y+13} h ${340-i%3*45}`,"earth",undefined,.24+i*.059,450,4);
      }
      text(247,166,"लाठी",26,.30,ink);text(637,361,"लाठी",26,.65,ink);
      path("M 217 178 C 110 192 111 351 231 365 M 229 365 q 202 48 389 2","accent",undefined,.66,890,5);
      text(450,457,"पहला शब्द अंत में फिर आता है",26,.84);
      return;
    case "lightning":
      text(450,62,"घने बादलों में बिजली चमकी",36);
      rect(82,110,736,293,"#405675","accent",.14);
      path("M 240 213 Q 210 172 268 155 Q 288 110 348 143 Q 393 105 436 146 Q 466 122 515 156 Q 589 146 610 208 Z","accent","#7F91A5",.21,690);
      add({kind:"flow",id:id("evsHindiRain"),x:432,y:216,len:140,spread:184,count:19,size:5,speed:2.6,color:blue},.29);
      const bolt=path("M 426 209 L 467 208 L 441 263 H 481 L 400 361 L 425 287 H 392 Z","warm",gold,.44);
      d.hide(bolt,.59);
      path("M 351 215 L 379 214 L 359 261 H 392 L 326 327 L 347 276 H 327 Z","warm",gold,.70);
      return;
    case "peacock":
      text(450,62,"मोर ने पंख फैलाए",36);
      garden(d);
      animate(d,6,(i,at)=>{
        const items:string[]=[];
        const spread=12+i*22;
        for(let k=0;k<7;k++){
          const a=((k-3)*spread/3-90)*Math.PI/180;
          const x=450+135*Math.cos(a),y=306+135*Math.sin(a);
          items.push(path(`M 450 307 L ${x} ${y}`,"good",undefined,at,0,7),circle(x,y,18,leaf,teal,at),circle(x,y,7,blue,"accent",at));
        }
        return items;
      });
      path("M 414 326 Q 397 293 443 279 L 453 229 Q 472 203 486 230 L 501 236 L 481 245 L 477 301 Q 481 337 414 326 Z",teal,"#5996B9",.23,600);
      circle(477,232,4,ink,"earth",.52);
      text(450,451,"बादल देखकर मोर नाच उठा",27,.84);
      return;
    case "kathak":
      text(450,62,"कथक की ताल और घुँघरू",36);
      path("M 138 368 H 760","earth",undefined,.15,630,6);
      animate(d,10,(i,at)=>{
        const shift=[-18,12,0][i%3]!, arr:string[]=[];
        for(const [j,x] of [365,528].entries()){
          const y=268+(i+j)%2*31;
          arr.push(path(`M ${x-29} 142 H ${x+29} L ${x+shift+20} ${y} Q ${x+shift+77} ${y+18} ${x+shift+57} ${y+39} H ${x+shift-20} Z`,"earth",pale,at));
          arr.push(path(`M ${x+shift-15} ${y-20} H ${x+shift+23}`,"warm",undefined,at,0,8));
          for(let k=0;k<4;k++)arr.push(circle(x+shift-10+k*11,y-15,4,gold,"earth",at));
        }
        return arr;
      });
      text(450,448,"पैरों की थाप ताल के साथ बदलती है",26,.84);
      return;
    case "bird_water":
      text(450,62,"नदी के किनारे चिड़िया",36);
      garden(d);
      path("M 82 346 Q 319 287 509 336 Q 645 376 817 317 V 395 H 82 Z","accent",blue,.26,690);
      for(let i=0;i<4;i++)circle(255+i*31,285+i%2*9,5,gold,"earth",.38+i*.05);
      animate(d,12,(i,at)=>bird(d,194+i*36,262+(i>8?12:0),at,pink,i%2?-23:17));
      text(450,450,"कुछ दाने और नदी का ठंडा पानी",26,.83);
      return;
    case "sky_flight":
      text(450,62,"खुले आसमान में चिड़िया की उड़ान",36);
      garden(d);
      path("M 82 346 Q 319 287 509 336 Q 645 376 817 317 V 395 H 82 Z","accent",blue,.23,690);
      path("M 172 201 Q 189 175 216 190 Q 235 175 264 198 M 600 168 Q 622 136 649 152 Q 676 137 709 164","accent",undefined,.28,710,6);
      animate(d,12,(i,at)=>bird(d,165+i*52,288-i*9,at,pink,i%2?-25:17));
      return;
    case "flute":
      text(450,62,"मीरा के पद में कृष्ण की बाँसुरी",35);
      rect(117,137,666,235,"#DDEBDC","good",.15);
      path("M 216 304 L 668 186 L 681 215 L 226 335 Z","earth",gold,.26,750,5);
      for(let i=0;i<7;i++)circle(294+i*46,298-i*12,6,ink,"earth",.34+i*.047);
      for(let i=0;i<5;i++){
        const x=542+i*36,y=170-(i%3)*12;
        path(`M ${x} ${y} v -24 l 12 -5 m -12 29 q -13 3 -13 -5 q 5 -6 13 -2`,"accent",undefined,.59+i*.052,410,3);
      }
      text(450,452,"बाँसुरी की मधुर धुन",26,.83);
      return;
  }
}
