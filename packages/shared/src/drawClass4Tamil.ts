import type { evsDrawing } from "./drawEvsNature.js";

type Drawing = ReturnType<typeof evsDrawing>;
export const class4TamilScenes = [
  "wordplay", "stone_dam", "irrigation", "sprouts", "palm", "palm_leaves",
  "banyan", "dew", "kolam", "empty_cage", "bird_water", "scarecrow", "moon_sea",
  "ship", "storm", "pots", "birds", "naaladi", "clean_river", "echo",
  "orbit", "weather", "relay", "pallanguzhi",
] as const;
type Scene = typeof class4TamilScenes[number];

const ink="#273940", water="#93D0ED", leaf="#9AC37C", sand="#DAB68C";
const gold="#F4C476", clay="#D98F73", pale="#F9F0DC", rock="#6D8194";
const teal="#287A77";

function animate(d:Drawing, count:number, make:(i:number,at:number)=>string[]) {
  let previous:string[]=[];
  for(let i=0;i<count;i++){
    const at=.19+.60*i/(count-1);
    previous.forEach(target=>d.hide(target,at));
    previous=make(i,at);
  }
}

function hill(d:Drawing, at=.12) {
  d.path("M 68 365 L 251 194 L 349 280 L 522 135 L 679 271 L 831 314 V 401 H 68 Z","accent","#9EB2AB",at,720);
  d.path("M 458 189 L 522 135 L 595 206 L 548 189 L 527 204 L 505 182 L 491 199 Z","accent","#F2F8FC",at+.07,500);
  d.path("M 68 376 Q 235 306 415 353 T 834 349 V 406 H 68 Z","good","#D5E4B7",at+.13,680);
}

function child(d:Drawing,x:number,y:number,at:number,shirt:string,s=1,pace=0) {
  const p=(a:number,b:number)=>`${x+a*s} ${y+b*s}`;
  return [
    d.circle(x,y-42*s,14*s,"#D8A987","earth",at),
    d.path(`M ${p(-13,-25)} H ${x+13*s} L ${p(17,9)} H ${x-17*s} Z`,"earth",shirt,at),
    d.path(`M ${p(-10,9)} L ${p(-16-pace,36)} M ${p(10,9)} L ${p(16+pace,36)} M ${p(-12,-20)} L ${p(-27+pace,-1)} M ${p(11,-20)} L ${p(27+pace,-3)}`,"earth",undefined,at,0,5),
  ];
}

function bird(d:Drawing,x:number,y:number,at:number,fill:string,s=1,wing=0) {
  const p=(a:number,b:number)=>`${x+a*s} ${y+b*s}`;
  return [
    d.path(`M ${p(-58,11)} Q ${p(-43,-20)} ${p(3,-15)} Q ${p(27,-38)} ${p(48,-18)} L ${p(63,-10)} L ${p(47,-5)} Q ${p(34,26)} ${p(-15,22)} L ${p(-58,11)} Z`,"earth",fill,at),
    d.path(`M ${p(-29,12)} Q ${p(-1,wing-27)} ${p(19,-4)}`,"earth",undefined,at,0,4),
    d.circle(x+33*s,y-14*s,3*s,ink,"earth",at),
  ];
}

function pot(d:Drawing,x:number,y:number,at:number,s=1) {
  return [
    d.path(`M ${x-35*s} ${y-32*s} H ${x+35*s} Q ${x+51*s} ${y-6*s} ${x+24*s} ${y+37*s} H ${x-24*s} Q ${x-53*s} ${y-6*s} ${x-35*s} ${y-32*s} Z`,"earth",clay,at),
    d.path(`M ${x-39*s} ${y-32*s} Q ${x} ${y-44*s} ${x+39*s} ${y-32*s} Q ${x} ${y-21*s} ${x-39*s} ${y-32*s} Z`,"earth","#94614C",at),
  ];
}

function orbitPath(cx:number,cy:number,rx:number,ry:number){
  const dx=rx*.5523,dy=ry*.5523;
  return `M ${cx-rx} ${cy} C ${cx-rx} ${cy-dy} ${cx-dx} ${cy-ry} ${cx} ${cy-ry} S ${cx+rx} ${cy-dy} ${cx+rx} ${cy} S ${cx+dx} ${cy+ry} ${cx} ${cy+ry} S ${cx-rx} ${cy+dy} ${cx-rx} ${cy} Z`;
}

function satellite(d:Drawing,x:number,y:number,at:number){
  return [
    d.rect(x-17,y-10,34,21,gold,"earth",at),
    d.rect(x-55,y-12,33,24,water,"accent",at),
    d.rect(x+22,y-12,33,24,water,"accent",at),
    d.path(`M ${x-22} ${y} h 44 M ${x} ${y-10} v -17 l 12 -7`,"earth",undefined,at,0,3),
    d.path(`M ${x-48} ${y-6} v 13 m 9 -13 v 13 m 68 -13 v 13 m 9 -13 v 13`,"accent",undefined,at,0,2),
  ];
}

export function drawClass4Tamil(scene:Scene,d:Drawing) {
  const {text,path,rect,circle,add,id}=d;
  switch(scene){
    case "wordplay":
      text(450,60,"சொல்லில் விளையாடச் சொல்லித் தந்தவளே",32);
      path("M 448 198 Q 318 136 171 179 V 351 Q 316 320 448 378 Q 569 321 729 351 V 179 Q 583 136 448 198 Z","earth",pale,.16,730);
      path("M 448 198 V 377","earth",undefined,.23,650,4);
      for(const [i,[x,y,word]] of [[302,232,"மலர்"],[306,301,"மழை"],[581,232,"மண்"],[583,301,"மொழி"]].entries()){
        circle(Number(x)-65,Number(y)-8,9,[clay,water,sand,leaf][i]!,"earth",.30+i*.12);
        text(Number(x),Number(y),String(word),31,.38+i*.12,ink);
      }
      text(450,457,"தமிழ்ச் சொற்களின் இனிமை",25,.82);
      return;
    case "stone_dam": case "irrigation": {
      text(450,61,scene==="stone_dam"?"கல்லணை கட்டிய முறை":"காவிரி நீர் வயல்களுக்குப் பாய்கிறது",34);
      if(scene==="stone_dam"){
        rect(79,131,742,258,water,"accent",.13);
        path("M 80 317 Q 270 294 407 319 T 820 306 V 388 H 80 Z","earth",sand,.20,630);
        for(let i=0;i<7;i++){
          const x=235+i*65;
          path(`M ${x} 306 q 31 -31 71 0 l -9 25 h -53 Z`,"earth",rock,.71+i*.02);
        }
        animate(d,13,(i,at)=>{
          const sink=Math.min(64,i*6), ids:string[]=[];
          for(let j=0;j<5;j++){
            const x=281+j*64,y=274+sink+(j%2)*8;
            ids.push(path(`M ${x} ${y} q 18 -30 52 -9 l 8 27 h -56 Z`,"earth","#536B7D",at));
          }
          const y=178+(i%4)*13;
          ids.push(path(`M 96 ${y} H ${215+i*43}`,"#2C79A6",undefined,at,0,4));
          return ids;
        });
        text(450,450,"பாறைகள் ஆற்று மணலில் பதிகின்றன",26,.83);
      }else{
        rect(84,121,729,279,"#D7E5B6","good",.13);
        for(let i=0;i<4;i++){
          const y=159+i*63;
          rect(564,y-16,226,57,[leaf,"#BDCF89"][i%2]!,"good",.16+i*.065);
          for(let j=0;j<4;j++)path(`M ${605+j*43} ${y-7} v 36`,teal,undefined,.29+i*.075+j*.02,380,3);
          path(`M 260 254 Q 380 254 478 ${y+8} H 578`,"#347CAD",undefined,.35+i*.08,850,16);
        }
        path("M 96 255 H 235","accent",undefined,.22,690,20);
        for(let i=0;i<5;i++)rect(235,201+i*20,36,18,rock,"earth",.29+i*.03);
        text(450,448,"தஞ்சாவூரின் நெல் வயல்கள்",26,.84);
      }
      return;
    }
    case "sprouts":
      text(450,61,"முளைப்பாரி வளர்கிறது",36);
      pot(d,451,319,.16,2.65);
      add({kind:"flow",id:id("tamilSproutWater"),x:450,y:125,len:101,spread:135,count:12,speed:2.5,size:4,color:"#4E9CCC"},.21);
      for(let i=0;i<7;i++){
        const x=370+i*27,at=.35+i*.052,h=69+(i%3)*19;
        path(`M ${x} 286 Q ${x+5} ${286-h*.58} ${x-2} ${286-h}`,teal,undefined,at,590,5);
        path(`M ${x} ${297-h} q -35 -23 -35 -43 q 24 4 35 43 q 8 -39 35 -46 q -2 31 -35 46 Z`,teal,leaf,at+.09,620);
      }
      text(450,464,"நீர் தெளித்து இளம் முளைகளைப் பராமரிப்போம்",24,.83);
      return;
    case "palm": case "palm_leaves": {
      text(450,61,scene==="palm"?"பனைமரமும் ஆழமான வேர்களும்":"பனையோலைச் சுவடி",35);
      if(scene==="palm"){
        rect(79,293,744,108,sand,"earth",.16);
        path("M 79 257 H 291 L 384 370 H 79 Z","accent",water,.21,650);
        path("M 523 295 Q 508 205 541 134 L 556 137 Q 533 221 553 296 Z","earth","#A57A5C",.29,680);
        for(let i=0;i<7;i++){
          const a=(-150+i*43)*Math.PI/180,x=546+116*Math.cos(a),y=145+70*Math.sin(a);
          path(`M 547 140 Q ${(x+546)/2} ${Math.min(y,113)-31} ${x} ${y} Q ${(x+546)/2} ${y+27} 547 140 Z`,teal,leaf,.32+i*.035,530);
        }
        for(let i=0;i<7;i++){
          const x=363+i*57;
          path(`M 536 294 Q ${532+(i-3)*25} 349 ${x} 391`,"earth",undefined,.55+i*.036,740,5);
        }
        text(450,448,"ஆழம் செல்லும் வேர்கள் கரை மண்ணைப் பிடிக்கின்றன",24,.86);
      }else{
        for(let i=0;i<6;i++)rect(204+i*7,163+i*27,470,59,[pale,"#E8D5A5"][i%2]!,"earth",.16+i*.085);
        for(let i=0;i<4;i++){
          path(`M 248 ${201+i*47} h ${310-i*17}`,"earth",undefined,.43+i*.07,530,3);
          circle(225+i*11,202+i*43,6,ink,"earth",.45+i*.07);
        }
        path("M 255 183 Q 161 227 249 389","earth",undefined,.67,850,5);
        text(450,448,"தமிழ் நூல்களைப் பாதுகாத்த ஓலைச்சுவடி",26,.83);
      }
      return;
    }
    case "banyan":
      text(450,61,"சிறிய ஆலவிதை, பெரிய ஆலமரம்",35);
      rect(82,331,736,66,"#D4E4B2","good",.12);
      animate(d,12,(i,at)=>{
        const height=12+i*13;
        const result=[circle(450,341,7,sand,"earth",at)];
        if(i>1) result.push(path(`M 442 340 L ${449-i*.4} ${341-height} H ${453+i*.45} L 461 340 Z`,"earth",sand,at));
        if(i>2){
          const canopy=Array.from({length:5},(_,j)=>[450+(j-2)*i*10,340-height+Math.abs(j-2)*i*2] as const);
          const branches=canopy.map(([x,y])=>`M 450 ${365-height} Q ${(x+450)/2} ${348-height} ${x} ${y}`).join(" ");
          result.push(path(branches,"earth",undefined,at,0,5));
          for(const [x,y] of canopy)result.push(circle(x,y,12+i*4.5,leaf,teal,at));
        }
        if(i>6)for(let j=0;j<6;j++){
          const x=450+(j-2.5)*i*8;
          result.push(path(`M ${x} ${367-height} q -5 74 ${(j%2?1:-1)*8} ${49+i*5}`,"earth",undefined,at,0,3));
        }
        return result;
      });
      text(450,449,"சிறு விதையிலிருந்து பரந்த நிழல்",27,.82);
      return;
    case "dew": {
      text(450,61,"விடியலில் மின்னும் பனித்துளிகள்",36);
      rect(70,114,760,287,"#E7EDF3","accent",.13);
      hill(d,.24);
      animate(d,12,(i,at)=>[circle(192,254-i*9,39,gold,"warm",at)]);
      const drops=[[355,340],[426,351],[492,341],[575,353],[650,332],[706,344]];
      for(const [i,[x,y]] of drops.entries()){
        path(`M ${x} ${y!+42} Q ${x!-13} ${y!+13} ${x} ${y}`,teal,undefined,.38+i*.044,500,5);
        circle(x!,y!,7,water,"#417FA0",.54+i*.039);
        path(`M ${x!-5} ${y} h 10 m -5 -5 v 10`,"#F4F9FE",undefined,.61+i*.039,460,2);
      }
      text(450,455,"புல் நுனியில் முத்துப் போல ஒளிரும் துளிகள்",25,.85);
      return;
    }
    case "kolam":
      text(450,61,"வாசலில் மலரும் புள்ளிக் கோலம்",35);
      rect(88,126,725,280,"#785D50","earth",.15);
      for(let row=0;row<5;row++)for(let col=0;col<5;col++){
        if(Math.abs(row-2)+Math.abs(col-2)>2)continue;
        circle(450+(col-2)*54,264+(row-2)*51,4,"#FFF9E8","#FFF9E8",.21+row*.035+col*.015);
      }
      for(let side=0;side<4;side++){
        const a=side*Math.PI/2;
        const p=(x:number,y:number)=>`${450+x*Math.cos(a)-y*Math.sin(a)} ${264+x*Math.sin(a)+y*Math.cos(a)}`;
        path(`M ${p(0,18)} Q ${p(-28,-11)} ${p(-12,-47)}
          Q ${p(-8,-85)} ${p(-24,-108)} Q ${p(0,-137)} ${p(24,-108)}
          Q ${p(8,-85)} ${p(12,-47)} Q ${p(28,-11)} ${p(0,18)} Z`.replace(/\s+/g," "),"#FFF5DC",undefined,.34+side*.13,850,5);
      }
      text(450,451,"புள்ளிகளைச் சுற்றி வரையும் கோடுகள்",26,.83);
      return;
    case "empty_cage":
      text(450,61,"வெறும் கூண்டுடன் தெனாலிராமன்",35);
      rect(106,137,692,246,"#E7D2AC","earth",.14);
      for(const x of [145,754])rect(x,141,22,235,clay,"earth",.22);
      child(d,636,292,.29,gold,1.12);
      animate(d,12,(i,at)=>{
        if(i<3)return [];
        const x=163+i*24;
        const items=child(d,x,299,at,leaf,.95,i%2?8:-4);
        const c=x+68;
        items.push(path(`M ${c-24} 285 V 245 Q ${c-23} 222 ${c} 221 Q ${c+24} 222 ${c+24} 245 V 285 Z M ${c-12} 225 V 285 M ${c} 220 V 285 M ${c+12} 225 V 285 M ${c} 220 V 207`,"earth",undefined,at,0,4));
        return items;
      });
      return;
    case "bird_water":
      text(450,61,"பறவைகளுக்குத் தண்ணீர்",35);
      path("M 228 304 Q 452 263 675 304 Q 635 372 450 386 Q 269 377 228 304 Z","earth",clay,.16,620);
      path("M 252 307 Q 445 271 647 306 Q 522 351 382 337 Q 273 325 252 307 Z","accent",water,.28,620);
      animate(d,12,(i,at)=>bird(d,155+i*29,172+i*9,at,sand,.71,i%2?11:-7));
      path("M 402 315 q 30 -13 59 -1 m -42 16 q 31 -11 58 -3","accent",undefined,.71,550,3);
      text(450,449,"கோடையில் ஒரு கிண்ணம் நீர்",26,.82);
      return;
    case "scarecrow":
      text(450,61,"காற்றில் வெளிப்பட்ட ரகசியம்",36);
      path("M 71 351 Q 299 303 629 338 T 830 333 V 402 H 71 Z","good",leaf,.14,680);
      for(let i=0;i<9;i++)path(`M ${114+i*79} 383 v -66 m 0 42 l -19 -18 m 19 0 l 18 -16`,teal,undefined,.18+i*.027,500,4);
      path("M 275 237 H 620 M 448 191 V 355","earth",undefined,.22,620,11);
      circle(447,168,28,sand,"earth",.26);
      const coat=path("M 404 207 H 491 L 527 280 L 490 297 L 481 337 H 414 L 405 297 L 370 280 Z","earth","#2C3C4A",.29);
      const white=rect(418,332,58,31,"#FAF5E7","earth",.30);
      d.hide(coat,.50);d.hide(white,.50);
      animate(d,12,(i,at)=>{
        if(at<.49)return [];
        const dx=(i-5)*51, dy=(i-5)*9;
        return [path(`M ${406+dx} ${214-dy} l 76 -9 l 29 63 l -31 23 l -59 -8 Z`,"earth","#334655",at)];
      });
      for(let i=0;i<9;i++)path(`M 448 225 L ${408+i*10} ${302+(i%3)*14}`,"earth",undefined,.51+i*.03,540,5);
      text(450,446,"வைக்கோல் பொம்மை",27,.83);
      return;
    case "moon_sea":
      text(450,61,"நிலவொளியும் இனிய சொல்லும்",35);
      rect(74,112,751,278,"#293D60","accent",.14);
      circle(655,170,40,"#FAEAB7","#DFCB99",.22);
      path("M 76 275 Q 185 250 281 274 T 493 274 T 703 273 T 824 275 V 388 H 76 Z","accent","#497C9E",.30,650);
      animate(d,13,(i,at)=>{
        if(i<3)return [];
        return [0,1,2,3].map(j=>{
          const y=291+j*21,x=470+j*33+Math.sin(i+j)*19;
          return path(`M ${x} ${y} q 76 -17 145 0`,"#F2DFAB",undefined,at,0,4);
        });
      });
      text(450,449,"பாடலின் உவமை",25,.81);
      return;
    case "ship": case "storm": {
      const storm=scene==="storm";
      text(450,61,storm?"பனிப்புயலில் அசையும் கப்பல்":"பனிமலையை நோக்கிக் கப்பல்",35);
      rect(74,109,752,292,storm?"#8B9DB0":"#DCECF2","accent",.13);
      if(!storm)hill(d,.18);
      for(let i=0;i<4;i++){
        const y=285+i*27;
        path(`M 75 ${y} q 90 -${storm?41:18} 184 0 t 184 0 t 184 0 t 198 0 v ${399-y} H 75 Z`,"accent",i===0?"#A4CEE1":"#659FBD",.20+i*.063,750);
      }
      if(storm){
        path("M 131 186 Q 112 157 156 147 Q 144 107 191 108 Q 231 80 270 125 Q 299 91 344 123 Q 355 92 399 118 Q 440 101 469 139 Q 517 128 526 165 Q 527 192 489 195 Z","accent","#5E7188",.23,730);
        add({kind:"flow",id:id("tamilSnow"),x:457,y:148,len:142,spread:194,count:20,speed:2.6,size:5,color:"#F7FAFC"},.34);
      }
      animate(d,16,(i,at)=>{
        if(i<3)return [];
        const x=storm?410+i*8:175+i*34,y=302+(storm?Math.sin(i*1.4)*23:Math.sin(i)*6);
        const tilt=storm?Math.sin(i*1.4)*22:0;
        return [
          path(`M ${x-62} ${y-tilt} L ${x+78} ${y+tilt} L ${x+51} ${y+44} H ${x-34} Z`,"earth",clay,at),
          path(`M ${x} ${y+10} v -104 l 66 69 h -66 Z`,"earth",pale,at),
          circle(x-32,y-9,9,sand,"earth",at),
        ];
      });
      return;
    }
    case "pots":
      text(450,61,"கதவுக்குப் பின்னால் பானைகள்",35);
      rect(152,144,601,225,"#E9D5B6","earth",.15);
      rect(292,173,183,191,"#7A6D66","earth",.19);
      const intact=[...pot(d,463,310,.28,.95),...pot(d,547,320,.32,1.0),...pot(d,508,253,.35,.86)];
      intact.forEach(target=>d.hide(target,.61));
      animate(d,14,(i,at)=>{
        if(i<2)return [];
        const x=311+Math.min(i,9)*16;
        return [path(`M 293 174 L ${x} 193 V 380 L 293 364 Z`,"earth","#AB8058",at),
          circle(x-12,282,5,gold,"earth",at)];
      });
      for(let i=0;i<9;i++){
        const x=450+i*23,y=326+i%3*16;
        path(`M ${x} ${y} l 15 -16 l 11 17 l -20 8 Z`,"earth",clay,.62+i*.028,420);
      }
      text(450,450,"கதவு திறந்ததும் பானைகள் உடைந்தன",26,.83);
      return;
    case "birds":
      text(450,61,"காட்டின் பாட்டுப்போட்டி",36);
      path("M 68 364 Q 259 198 448 340 Q 617 211 831 346 V 408 H 68 Z","good","#D4E5B7",.13,670);
      rect(165,303,572,82,"#BD935F","earth",.23);
      for(let i=0;i<10;i++)circle(191+i*55,319,9,[gold,clay,water][i%3]!,"earth",.26+i*.024);
      bird(d,303,257,.40,"#4CA17B",.87);
      animate(d,12,(i,at)=>{
        if(i<3)return [];
        const x=324+i*23;
        return bird(d,x,216+(i%2)*7,at,"#576789",.92,i%2?17:-8);
      });
      for(let i=0;i<3;i++)path(`M ${622+i*18} ${225-i*20} v -25 l 14 -5 m -14 31 q -18 3 -12 -7 q 5 -4 12 -1`,"accent",undefined,.61+i*.075,440,4);
      text(450,451,"காகமும் தன்னம்பிக்கையுடன் பாடியது",25,.83);
      return;
    case "naaladi":
      text(450,61,"நாலடியார்",37);
      rect(170,140,560,221,pale,"earth",.16);
      for(let i=0;i<4;i++){
        const y=178+i*51;
        path(`M 260 ${y} h ${355-i*19}`,teal,undefined,.27+i*.14,625,7);
        text(227,y+8,String(i+1),20,.31+i*.14,ink);
      }
      text(450,427,"ஒரு பாடலுக்கு நான்கு அடிகள்",27,.77);
      text(450,469,"மொத்தம் 400 பாடல்கள்",22,.85);
      return;
    case "clean_river":
      text(450,61,"ஆற்றைக் குப்பையிலிருந்து காப்போம்",35);
      path("M 74 236 Q 280 137 502 206 Q 700 198 826 155 V 395 H 74 Z","good","#D3E3B8",.15,620);
      path("M 74 286 Q 272 204 436 269 Q 626 339 828 219 V 306 Q 665 419 455 351 Q 244 293 74 386 Z","accent",water,.25,740);
      rect(651,174,89,83,"#CAE4D1","good",.30);
      path("M 640 173 H 750","good",undefined,.37,600,8);
      animate(d,14,(i,at)=>{
        if(i<3)return [];
        const x=367+i*25,y=240-6*i+Math.sin(i)*4;
        return [rect(x-9,y,22,15,pale,"earth",at)];
      });
      for(let i=0;i<4;i++)path(`M ${134+i*58} ${331-i*10} q 17 -19 38 0 q -16 17 -38 0 l -12 -9 v 18 Z`,"earth",gold,.44+i*.061,530);
      text(450,449,"குப்பை தொட்டிக்குள்; ஆற்றுக்குள் அல்ல",25,.83);
      return;
    case "echo": {
      text(450,61,"மலையில் திரும்பும் எதிரொலி",36);
      hill(d,.17);
      path("M 604 325 L 604 192 L 650 122 L 819 179 V 385 H 604 Z","accent",rock,.24,610);
      child(d,166,294,.24,leaf,.99);
      child(d,112,276,.24,clay,1.04);
      animate(d,18,(i,at)=>{
        const outbound=i<9;
        const x=outbound?217+i*45:577-(i-9)*43;
        return [0,1,2].map(j=>{
          const dx=(outbound?-1:1)*j*22;
          return path(`M ${x+dx} ${253-5*j} q ${outbound?24:-24} ${26+5*j} 0 ${51+10*j}`,outbound?"#265D9C":teal,undefined,at,0,5);
        });
      });
      text(318,437,"செல்லும் ஒலி",24,.34);
      text(589,437,"திரும்பும் அதே ஒலி",24,.66);
      return;
    }
    case "orbit": case "weather": {
      text(450,61,scene==="orbit"?"பூமியைச் சுற்றும் செயற்கைக்கோள்":"விண்ணிலிருந்து புயலைக் காணுதல்",35);
      rect(82,110,735,288,"#263854","accent",.13);
      for(let i=0;i<11;i++)circle(111+(i*127)%668,132+(i*41)%231,2,"#C7DBEA","#C7DBEA",.20);
      circle(scene==="orbit"?450:459,250,83,"#6FAED3","#DEEAF4",.24);
      const land="M 411 209 Q 439 183 477 198 Q 511 210 493 234 L 468 249 L 476 280 L 451 305 L 423 288 L 408 251 Z";
      path(land,"#5D9470",leaf,.31,700,3);
      if(scene==="orbit"){
        path(orbitPath(450,250,269,102),"#AEC3DB",undefined,.27,770,3);
        animate(d,20,(i,at)=>{
          if(i<4)return [];
          const a=(i-4)*Math.PI/8;
          return satellite(d,450+267*Math.cos(a),250+99*Math.sin(a),at);
        });
        text(450,448,"சுற்றுப்பாதை",26,.84);
      }else{
        satellite(d,653,172,.29);
        path("M 632 186 L 500 222 M 668 191 L 522 308","#E9D788",undefined,.45,770,3);
        path("M 522 262 Q 537 216 500 225 Q 472 236 486 265 Q 513 282 517 254 Q 510 242 502 251","#F8F7ED",undefined,.52,850,7);
        text(450,448,"கரையோர மக்களுக்குப் புயல் முன்னெச்சரிக்கை",24,.83);
      }
      return;
    }
    case "relay":
      text(450,61,"தொடர் ஓட்டத்தில் அடுத்தவருக்குக் குச்சி",33);
      path("M 74 353 H 825 M 75 402 H 824","accent",undefined,.13,660,5);
      for(let i=0;i<8;i++)path(`M ${125+i*90} 377 h 45`,"earth",undefined,.20+i*.037,350,3);
      animate(d,18,(i,at)=>{
        const a=143+Math.min(i,9)*38,b=546+Math.max(0,i-9)*27;
        const x=i<9?a+26:b-28;
        return [...child(d,a,310,at,clay,.92,i>10?0:i%2?12:-6),...child(d,b,310,at,leaf,.92,i<7?0:i%2?-6:12),
          path(`M ${x-6} 295 l 27 -7`,"earth",undefined,at,0,8)];
      });
      text(450,451,"ஒருவர் கொடுக்க, அடுத்தவர் தொடர்கிறார்",26,.83);
      return;
    case "pallanguzhi":
      text(450,61,"பல்லாங்குழியில் எண்ணிப் போடுதல்",35);
      rect(100,149,700,223,"#CD9F72","earth",.16);
      for(let row=0;row<2;row++){
        for(let i=0;i<7;i++) circle(153+i*99,217+row*90,32,"#90654F","earth",.20+i*.035+row*.06);
      }
      for(let col=0;col<7;col++){
        for(let i=0;i<4;i++)circle(143+col*99+i%2*16,207+Math.floor(i/2)*16,5,pale,"earth",.27+.022*col+.014*i);
        const seed=circle(309+col*47,392,6,pale,"earth",.29);
        const at=.34+col*.073;
        d.hide(seed,at);
        const trail=path(`M ${309+col*47} 389 Q ${153+col*99} 380 ${153+col*99} 315`,"#AD815B",undefined,at,220,3);
        d.hide(trail,at+.060);
        circle(153+col*99,307,7,pale,"earth",at+.045);
      }
      text(450,448,"ஒவ்வொரு குழியிலும் ஒரு காய்",26,.84);
      return;
  }
}
