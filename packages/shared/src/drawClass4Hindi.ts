import type { evsDrawing } from "./drawEvsNature.js";

type Drawing = ReturnType<typeof evsDrawing>;
export const class4HindiScenes = [
  "egg", "nest", "flight", "snail", "ants", "neem", "meal", "fruit_falls",
  "hawa_mahal", "letter", "diamonds", "boats", "pookalam", "sweets",
  "camera", "dig_drink", "chess", "aditya",
] as const;
type Scene = typeof class4HindiScenes[number];

const ink="#293842", blue="#9CCFE8", grass="#ACCB8F", gold="#F5C87D";
const pink="#DE9683", paper="#FCF0D7", purple="#C4B6DD", earth="#A47B5D";
const teal="#347863", red="#BD5245", water="#4389AE";

function animate(d:Drawing,count:number,frame:(index:number,at:number)=>string[]){
  let previous:string[]=[];
  for(let index=0;index<count;index++){
    const at=.19+.60*index/(count-1);
    previous.forEach(target=>d.hide(target,at));
    previous=frame(index,at);
  }
}

function ellipse(x:number,y:number,rx:number,ry:number){
  const dx=rx*.5523,dy=ry*.5523;
  return `M ${x-rx} ${y} C ${x-rx} ${y-dy} ${x-dx} ${y-ry} ${x} ${y-ry} S ${x+rx} ${y-dy} ${x+rx} ${y} S ${x+dx} ${y+ry} ${x} ${y+ry} S ${x-rx} ${y+dy} ${x-rx} ${y} Z`;
}

function meadow(d:Drawing) {
  d.rect(78,115,744,286,"#D9EEF5","accent",.12);
  d.path("M 80 348 Q 249 242 422 336 Q 619 247 820 324 V 400 H 80 Z","good","#D5E6B8",.19,680);
}

function child(d:Drawing,x:number,y:number,at:number,shirt:string,scale=1) {
  const p=(a:number,b:number)=>`${x+a*scale} ${y+b*scale}`;
  return [
    d.circle(x,y-49*scale,16*scale,"#D9AC8C","earth",at),
    d.path(`M ${p(-15,-29)} H ${x+15*scale} L ${p(21,12)} H ${x-21*scale} Z`,"earth",shirt,at),
    d.path(`M ${p(-12,10)} v ${33*scale} M ${p(12,10)} v ${33*scale} M ${p(-13,-23)} L ${p(-31,-3)} M ${p(13,-23)} L ${p(31,-3)}`,"earth",undefined,at,0,5),
  ];
}

function bird(d:Drawing,x:number,y:number,at:number,fill:string,wing:number,s=1){
  const p=(a:number,b:number)=>`${x+a*s} ${y+b*s}`;
  return [
    d.path(`M ${p(-63,7)} Q ${p(-29,-19)} ${p(1,-12)} Q ${p(26,-43)} ${p(48,-17)} L ${p(61,-11)} L ${p(46,-5)} Q ${p(37,27)} ${p(-7,23)} Z`,"earth",fill,at),
    d.path(`M ${p(-31,6)} Q ${p(-12,wing)} ${p(23,2)} Q ${p(-6,21)} ${p(-31,6)} Z`,"earth",gold,at),
    d.circle(x+34*s,y-17*s,3*s,ink,"earth",at),
  ];
}

function tree(d:Drawing,x:number,y:number,at:number,s=1){
  const p=(a:number,b:number)=>`${x+a*s} ${y+b*s}`;
  d.path(`M ${p(-18,0)} L ${p(-8,-130)} H ${x+11*s} L ${p(21,0)} Z M ${p(0,-68)} L ${p(-61,-115)} M ${p(4,-77)} L ${p(65,-124)}`,"earth",earth,at,630,7);
  for(const [i,[dx,dy]] of [[-61,-125],[0,-152],[62,-129]].entries()){
    d.circle(x+dx!*s,y+dy!*s,48*s,grass,teal,at+.09+i*.05);
  }
}

function roofWindow(d:Drawing,x:number,y:number,w:number,h:number,at:number) {
  d.path(`M ${x} ${y+h} V ${y+h*.4} Q ${x+w*.54} ${y-h*.35} ${x+w} ${y+h*.4} V ${y+h} Z`,"#87564C","#FFE5B9",at);
  d.path(`M ${x+w*.5} ${y+h*.32} v ${h*.60}`,"#87564C",undefined,at+.04,240,2);
}

function sweet(d:Drawing,x:number,y:number,at:number,kind:number) {
  if(kind===0){
    const spiral=Array.from({length:33},(_,i)=>{
      const r=1+i*1.25,a=i*Math.PI/6;
      return `${(x+r*Math.cos(a)).toFixed(1)} ${(y+r*.72*Math.sin(a)).toFixed(1)}`;
    }).join(" L ");
    return [d.path("M "+spiral,"#E58E35",undefined,at,0,9)];
  }
  if(kind===1) return [d.circle(x-21,y,22,paper,"earth",at),d.circle(x+24,y,22,paper,"earth",at)];
  if(kind===2) return [d.circle(x-22,y,23,"#A66B51","earth",at),d.circle(x+25,y,23,"#AF7356","earth",at)];
  const parts=[d.circle(x,y,37,gold,"earth",at)];
  for(let j=0;j<9;j++)parts.push(d.circle(x-19+j%3*19,y-17+Math.floor(j/3)*16,2.5,"#AA6540","earth",at));
  return parts;
}

export function drawClass4Hindi(scene:Scene,d:Drawing){
  const {text,path,rect,circle}=d;
  switch(scene){
    case "egg": case "nest": case "flight": {
      const titles={egg:"अंडे में चिड़िया का छोटा संसार",nest:"सूखे तिनकों का घोंसला",flight:"नीले आकाश में पहली उड़ान"};
      text(450,62,titles[scene],36);
      if(scene==="egg"){
        path("M 449 127 C 385 145 314 264 320 333 Q 332 410 447 413 Q 568 414 580 334 C 588 258 510 145 449 127 Z","earth",paper,.17,810);
        path("M 450 180 C 489 201 535 275 527 337 Q 507 383 450 384 Q 371 378 372 327 Q 368 269 450 180 Z","warm","#E9BD78",.33,710);
        bird(d,455,309,.51,gold,12,.62);
        text(450,462,"नन्ही चिड़िया का पहला घर",26,.81);
      }else if(scene==="nest"){
        meadow(d);
        tree(d,265,388,.22,1.12);
        path("M 251 293 Q 394 244 663 257","earth",undefined,.31,700,15);
        for(let i=0;i<9;i++){
          const offset=i*5;
          path(`M ${450-offset*.2} ${269+offset*.4} Q 524 ${375-offset} ${611+offset*.2} ${267+offset*.4}`,"earth",undefined,.36+i*.047,550,4);
        }
        bird(d,529,262,.75,blue,-13,.78);
        text(450,454,"तिनकों से बना नया घर",26,.85);
      }else{
        meadow(d);
        tree(d,181,363,.25,.78);
        path("M 322 323 Q 481 283 810 299 V 349 Q 583 326 446 358 Z","accent",blue,.27,650);
        animate(d,18,(i,at)=>{
          if(i<2)return [];
          return bird(d,222+i*29,251-Math.sin(i/17*Math.PI*.54)*108,at,purple,i%2?-59:33,.83);
        });
        text(450,454,"अब उसे दूर तक फैला संसार दिखाई देता है",26,.84);
      }
      return;
    }
    case "snail": case "ants": {
      text(450,62,scene==="snail"?"घोंघे की धीमी यात्रा":"लाल चींटियाँ तेज़ दौड़ती हैं",36);
      meadow(d);
      for(let i=0;i<8;i++){
        const x=124+i*86;
        path(`M ${x} 385 q 10 -38 -13 -67 m 13 66 q 15 -36 31 -45`,teal,undefined,.22+i*.031,500,4);
      }
      if(scene==="snail"){
        animate(d,16,(i,at)=>{
          const x=210+i*25;
          return [
            path(`M ${x-77} 344 Q ${x-13} 318 ${x+18} 325 Q ${x+42} 268 ${x+69} 297 Q ${x+103} 356 ${x-77} 353 Z`,"earth",grass,at),
            circle(x-5,300,47,gold,"earth",at),
            path(`M ${x+35} 300 q -14 -46 -51 -27 q -34 18 -9 47 q 24 23 38 -1 q 7 -17 -10 -21 q -12 -2 -11 7`,"earth",undefined,at,0,4),
            path(`M ${x+46} 292 l -4 -32 M ${x+59} 292 l 13 -31`,"earth",undefined,at,0,4),
            circle(x+42,259,5,ink,"earth",at),circle(x+73,260,5,ink,"earth",at),
          ];
        });
        text(450,453,"अपना खोल लिए आगे बढ़ता घोंघा",25,.83);
      }else{
        animate(d,9,(i,at)=>{
          const targets:string[]=[];
          for(let j=0;j<3;j++){
            const x=118+j*107+i*43,y=315+(j%2)*22,p=i%2?6:-6;
            for(let k=0;k<3;k++)targets.push(circle(x+k*13,y,8,red,"earth",at));
            targets.push(path(`M ${x+4} ${y-2} l ${-12+p} -17 m 12 18 l ${-6-p} 18 M ${x+13} ${y-2} l ${4-p} -20 m -3 19 l ${5+p} 19 M ${x+24} ${y-2} l ${10+p} -20 m -10 18 l ${10-p} 17`,"earth",undefined,at,0,3));
          }
          return targets;
        });
      }
      return;
    }
    case "neem":
      text(450,62,"नीम की डालियों पर पक्षियों का घर",36);
      meadow(d);
      tree(d,448,385,.20,1.29);
      for(const [i,[x,y,color]] of [[341,228,earth],[451,186,"#526476"],[556,227,"#63A773"]].entries()){
        bird(d,Number(x),Number(y),.48+i*.095,String(color),-12,.58);
        text(Number(x),304,["चिड़िया","कौआ","तोता"][i]!,24,.56+i*.095,ink);
      }
      text(450,453,"नीम सबको जगह और छाया देता है",27,.83);
      return;
    case "meal":
      text(450,62,"हमारे खाने की थाली",36);
      circle(450,263,154,"#D6E7EF","accent",.15);
      circle(450,263,135,paper,"earth",.22);
      path("M 450 132 V 394 M 451 260 H 585","earth",undefined,.29,570,4);
      for(let j=0;j<12;j++){
        circle(365+j%3*22,204+Math.floor(j/3)*44,11,"#FFFEF4","earth",.34+j*.014);
        if(j<6)circle(487+j%3*21,202+Math.floor(j/3)*25,10,gold,"earth",.51+j*.025);
      }
      for(let i=0;i<6;i++)path(`M ${478+i%3*21} ${295+Math.floor(i/3)*29} l 17 8 l -14 10 l -8 -13 Z`,teal,grass,.62+i*.028,440);
      text(246,243,"चावल",26,.49);text(641,220,"दाल",26,.62);text(641,337,"सब्ज़ी",26,.79);
      return;
    case "fruit_falls":
      text(450,62,"आसमान नहीं, पेड़ से फल गिरा",35);
      meadow(d);
      tree(d,420,381,.22,1.27);
      path("M 424 230 Q 508 212 648 214","earth",undefined,.29,650,12);
      circle(602,232,15,gold,"earth",.36);
      circle(579,360,19,gold,"earth",.28);
      const attached=circle(527,236,20,pink,"earth",.28);
      d.hide(attached,.39);
      animate(d,16,(i,at)=>{
        if(i<5)return [];
        const y=Math.min(360,236+(i-5)**2*1.65), x=527+Math.max(0,i-14)*14;
        return [circle(x,y,20,pink,"earth",at),path(`M ${x} ${y-20} q -3 -15 11 -19`,teal,undefined,at,0,4)];
      });
      path("M 475 365 L 459 344 M 579 365 L 599 344","warm",undefined,.77,380,5);
      text(532,444,"धम्म!",35,.80);
      return;
    case "hawa_mahal": {
      text(450,62,"जयपुर का हवामहल",36);
      rect(79,115,744,294,"#E0EDF4","accent",.13);
      const levels=[{y:348,count:11,w:580},{y:302,count:10,w:549},{y:261,count:9,w:489},{y:217,count:7,w:385},{y:172,count:5,w:265}];
      for(const [index,{y,count,w}] of levels.entries()){
        const at=.20+.104*index,x=450-w/2;
        rect(x,y-13,w,51,[pink,"#DD8B7C"][index%2]!,"#87564C",at);
        for(let j=0;j<count;j++){
          const pitch=w/(count+1), width=Math.min(31,pitch*.64);
          roofWindow(d,x+(j+1)*pitch-width/2,y-3,width,29,at+.036+j*.004);
        }
      }
      for(let i=0;i<5;i++){
        const x=351+i*49;
        path(`M ${x-13} 158 q 0 -23 13 -28 q 12 5 13 28 Z`,"#87564C",gold,.73+i*.017);
      }
      text(450,454,"गुलाबी झरोखों वाली पाँच मंज़िलें",27,.84);
      return;
    }
    case "letter":
      text(450,62,"अमर का पत्र",36);
      rect(183,122,533,288,paper,"earth",.17);
      text(333,182,"पूज्य पिताजी,",30,.32,ink);
      text(333,230,"सादर प्रणाम।",28,.46,ink);
      for(let i=0;i<3;i++)path(`M 245 ${273+i*33} h ${376-i*81}`,"earth",undefined,.57+i*.057,530,3);
      text(450,454,"बड़ों को पत्र में आदर से संबोधन",26,.84);
      return;
    case "diamonds":
      text(450,62,"जौहरी ने नकली हीरे पहचाने",36);
      path("M 116 344 H 788 V 390 H 116 Z","earth",earth,.16,620);
      for(let i=0;i<3;i++){
        const x=271+i*164,at=.28+i*.09;
        path(`M ${x-61} 282 L ${x-36} 244 H ${x+36} L ${x+61} 282 L ${x} 349 Z M ${x-61} 282 H ${x+61}`,"accent",blue,at,540);
        path(`M ${x-35} 246 L ${x-20} 283 L ${x} 346 L ${x+22} 283 L ${x+34} 246`,"accent",undefined,at+.07,600,3);
      }
      animate(d,12,(i,at)=>{
        if(i<5)return [];
        const x=299+(i-5)*51;
        return [circle(x,246,42,"#DCEBF3","#465A69",at),path(`M ${x+32} 270 l 43 45`,"earth",undefined,at,0,9)];
      });
      text(450,454,"चमक देखकर असली होने का फ़ैसला नहीं होता",25,.84);
      return;
    case "boats": case "pookalam": {
      text(450,62,scene==="boats"?"आरनमुला की लंबी नौकाएँ":"फूलों का पूकलम",36);
      if(scene==="boats"){
        path("M 77 153 H 821 V 396 H 77 Z","accent",blue,.14,620);
        for(let i=0;i<4;i++)path(`M 81 ${190+i*54} q 88 -13 178 0 t 182 0 t 181 0 t 165 0`,water,undefined,.21+i*.08,610,3);
        animate(d,14,(i,at)=>{
          const items:string[]=[];
          for(let row=0;row<2;row++){
            const x=106+i*(row?28:24)-row*29,y=246+row*83;
            items.push(path(`M ${x} ${y-20} Q ${x+38} ${y+33} ${x+325} ${y+6} L ${x+355} ${y-27} Q ${x+296} ${y-1} ${x} ${y-20} Z`,"earth",row?earth:pink,at));
            const strokes=[];
            for(let j=0;j<10;j++)strokes.push(`M ${x+48+j*25} ${y-1} l ${(i%2?1:-1)*21} 27`);
            items.push(path(strokes.join(" "),"earth",undefined,at,0,3));
          }
          return items;
        });
        text(450,450,"एक लय में चलती पतवारें",27,.84);
      }else{
        circle(450,262,144,"#DFE9CF",teal,.17);
        for(let i=0;i<12;i++){
          const a=i*Math.PI/6,x=450+101*Math.cos(a),y=262+101*Math.sin(a);
          circle(x,y,24,[pink,gold,purple][i%3]!,"earth",.24+i*.039);
          circle(450+50*Math.cos(a),262+50*Math.sin(a),16,[gold,"#EAC8AA",grass][i%3]!,"earth",.35+i*.038);
        }
        circle(450,262,25,gold,"earth",.73);
        text(450,449,"ओणम पर फूलों से सजता आँगन",26,.83);
      }
      return;
    }
    case "sweets":
      text(450,62,"मिठाइयों की सभा",37);
      path("M 88 296 Q 448 233 812 296 V 358 Q 450 430 88 358 Z","earth",earth,.15,680);
      const sweets=[["जलेबी",0],["रसगुल्ला",1],["गुलाब जामुन",2],["लड्डू",3]] as const;
      for(const [index,[name,kind]] of sweets.entries()){
        const x=175+index*184,y=249-(index===3?38:0),at=.26+index*.126;
        path(ellipse(x,y+35,72,21),"earth",paper,at);
        sweet(d,x,y,at+.04,kind);
        text(x,442,name,24,at+.15);
      }
      return;
    case "camera":
      text(450,62,"कैमरा और वैसा ही चित्र",36);
      child(d,203,268,.19,purple,1.45);
      rect(349,196,191,118,"#718599","earth",.25);
      rect(359,173,58,27,pink,"earth",.29);
      circle(447,251,41,"#BED8E8","accent",.34);
      circle(447,251,21,"#435976","accent",.40);
      const flash=path("M 343 192 l -26 -29 m 13 52 l -45 -1 m 53 21 l -27 27","warm",undefined,.49,260,5);
      d.hide(flash,.63);
      rect(596,167,187,195,paper,"earth",.57);
      rect(616,189,147,143,"#DEECD1","good",.66);
      child(d,688,267,.72,purple,1.02);
      text(211,442,"छोटू",27,.73);text(688,442,"छोटू का फ़ोटो",26,.84);
      return;
    case "dig_drink":
      text(450,62,"कविता की पंक्तियाँ रास्ते में मिलीं",35);
      meadow(d);
      path("M 488 344 Q 667 285 803 345 Q 665 408 488 344 Z","accent",blue,.27,620);
      path("M 556 285 Q 565 217 645 220 Q 718 226 729 272 L 760 323 L 732 337 L 688 295 H 556 Z M 589 281 V 342 M 644 281 V 339","earth","#647282",.33,680,7);
      path("M 727 278 q 23 -5 30 -20 m -24 25 q 25 3 33 -8","earth",undefined,.48,530,4);
      path("M 139 298 Q 140 248 237 260 L 261 290 L 315 311 L 295 344 L 253 329 L 222 302 H 139 Z M 154 299 V 345 M 197 299 V 341","earth",earth,.30,670,6);
      path("M 142 280 Q 104 268 111 221 M 271 298 q -23 -24 -28 4","earth",undefined,.40,550,7);
      animate(d,13,(i,at)=>{
        if(i<5)return [];
        const x=300+(i%2)*8,y=339-(i%2)*7;
        return [path(`M 258 307 L ${x} ${y}`,"earth",undefined,at,0,7),
          circle(x+15,y-12+(i%3)*4,4,earth,"earth",at),
          path(`M 715 ${343+(i%3)*7} q 27 -11 61 0`,water,undefined,at,0,3)];
      });
      text(240,452,"कुत्ता खोदता है",24,.78);text(653,452,"भैंस पानी पीती है",24,.84);
      return;
    case "chess": {
      text(450,62,"दरबार में शतरंज",36);
      rect(111,133,674,247,"#E7D4B5","earth",.13);
      child(d,219,278,.22,gold,1.23);
      child(d,679,276,.30,grass,1.23);
      rect(319,176,263,181,earth,"earth",.37);
      for(let row=0;row<8;row++)for(let col=0;col<8;col++){
        rect(326+col*31,183+row*21,31,21,(row+col)%2?"#95684F":paper,"earth",.39+row*.027);
      }
      text(219,424,"महाराज",26,.68);
      text(679,424,"तेनालीरामन",26,.78);
      text(450,467,"आठ पंक्तियाँ, आठ खाने प्रति पंक्ति",22,.83);
      return;
    }
    case "aditya": {
      text(450,62,"आदित्य-एल1 सूर्य का अध्ययन करता है",35);
      rect(72,112,757,271,"#253A59","accent",.13);
      path("M 215 251 H 754","#A6BBD6",undefined,.25,740,3);
      circle(211,251,70,gold,"#DB9241",.21);
      circle(735,251,31,blue,"#BBDFEF",.30);
      path("M 716 232 q 18 1 21 15 l -9 15 l -13 -9 Z","good",grass,.36,450,2);
      const cx=602,cy=251;
      circle(cx,cy,5,"#F7E6BA","#F7E6BA",.40);
      path(ellipse(cx,cy,46,75),"#DEC995",undefined,.43,660,3);
      animate(d,17,(i,at)=>{
        if(i<7)return [];
        const a=(i-7)*Math.PI/5,x=cx+46*Math.cos(a),y=cy+75*Math.sin(a);
        return [rect(x-10,y-7,20,15,gold,"earth",at),
          rect(x-32,y-7,18,14,blue,"accent",at),rect(x+14,y-7,18,14,blue,"accent",at)];
      });
      text(211,360,"सूर्य",23,.48,"#F6F4EA");text(736,314,"पृथ्वी",23,.51,"#F6F4EA");
      text(cx,363,"एल1 के चारों ओर कक्षा",22,.65,"#F6F4EA");
      text(450,452,"दूरी और कक्षा का आकार सांकेतिक हैं",25,.84);
      return;
    }
  }
}
