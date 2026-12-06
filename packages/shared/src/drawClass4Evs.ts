import type { evsDrawing } from "./drawEvsNature.js";

type Drawing = ReturnType<typeof evsDrawing>;
export const class4EvsScenes = [
  "regions", "work", "climate", "adaptations", "landmark", "map_key", "services", "post",
  "plate", "seasons", "preserve", "tastes", "butterfly", "frog", "sprout", "palash", "seeds",
  "help", "bandage", "grain", "weave", "paper", "mesh", "bread", "solar", "machines",
  "lever", "pulley", "coin", "community", "together", "bridge", "forest", "clues",
  "web", "camouflage", "holiday", "school_gate", "spoil", "materials", "school_objects", "diversity", "day_night", "orbits", "dipper", "sky", "shadows", "phases",
] as const;

type Scene = typeof class4EvsScenes[number];
const blue = "#9BCFE6", green = "#ACCD8D", gold = "#F6CC79", clay = "#D39377";
const cream = "#FFF1CC", purple = "#C5B4DF", grey = "#6A7C94", ocean = "#318DB7";

function sequence(d: Drawing, count: number, frame: (index: number, at: number) => string[]) {
  let previous: string[] = [];
  for (let index = 0; index < count; index++) {
    const at = 0.2 + (0.59 * index) / Math.max(1, count - 1);
    previous.forEach(target => d.hide(target, at));
    previous = frame(index, at);
  }
}

function ellipse(x: number, y: number, rx: number, ry: number) {
  const dx = rx * .5523, dy = ry * .5523;
  return `M ${x-rx} ${y} C ${x-rx} ${y-dy} ${x-dx} ${y-ry} ${x} ${y-ry} S ${x+rx} ${y-dy} ${x+rx} ${y} S ${x+dx} ${y+ry} ${x} ${y+ry} S ${x-rx} ${y+dy} ${x-rx} ${y} Z`;
}

function panel(d: Drawing, x: number, caption: string, at: number, fill = "#EEF1DD") {
  d.rect(x - 117, 140, 234, 242, fill, "accent", at);
  d.text(x, 419, caption, 24, at + 0.04);
}

function person(d: Drawing, x: number, y: number, at: number, shirt = blue) {
  d.circle(x, y - 49, 18, "#D6A482", "earth", at);
  d.path(`M ${x} ${y-31} v 57 m 0 -43 l -27 24 m 27 -24 l 27 24 m -27 19 l -20 34 m 20 -34 l 20 34`,"earth",undefined,at,0,5);
  d.rect(x-15,y-31,30,47,shirt,"earth",at);
}

function house(d: Drawing, x: number, y: number, at: number, color = cream) {
  d.rect(x - 51, y, 102, 66, color, "earth", at);
  d.path(`M ${x-62} ${y} L ${x} ${y-45} L ${x+62} ${y} Z`,"earth",clay,at);
  d.rect(x - 10, y + 28, 20, 38, "#A6775B", "earth", at);
}

function fish(d: Drawing, x: number, y: number, at: number, fill = gold) {
  return [
    d.path(`M ${x-45} ${y} q 45 -45 93 0 q -48 44 -93 0 l -35 -27 v 54 Z`,"earth",fill,at),
    d.circle(x+26,y-5,4,"#283756","earth",at),
  ];
}

function tree(d: Drawing, x: number, y: number, at: number, color = green) {
  d.path(`M ${x} ${y+56} v -97 m 0 40 l -29 -22 m 29 13 l 32 -26`,"earth",undefined,at,440,8);
  for (const [dx,dy] of [[-27,-39],[0,-65],[29,-37]] as const) {
    d.circle(x+dx,y+dy,30,color,"good",at + .09);
  }
}

function labelRow(d: Drawing, labels: readonly string[], draw: (x: number, i: number, at: number) => void) {
  labels.forEach((label,i) => {
    const x=180+i*(540/Math.max(1,labels.length-1)), at=.15+i*.14;
    panel(d,x,label,at);
    draw(x,i,at+.07);
  });
}

function butterfly(d: Drawing, x: number, y: number, at: number, spread = 52) {
  return [
    d.path(`M ${x} ${y} c ${-spread} -92 ${-spread-26} -36 -12 21 c ${-spread} 12 -20 45 12 3 c 20 42 ${spread} 9 12 -3 c ${spread+14} -57 ${spread} -113 -12 -21 Z`,"earth",purple,at),
    d.path(`M ${x} ${y-21} v 62 m 0 -58 l -13 -12 m 13 12 l 13 -12`,"earth",undefined,at,0,5),
  ];
}

export function drawClass4Evs(scene: Scene, d: Drawing) {
  const {text,path,rect,circle,add,id} = d;
  switch (scene) {
    case "regions":
      text(450,61,"Four landscapes",37);
      for (const [index, label] of ["River plain","Desert","Coast","Mountains"].entries()) {
        const x=123+index*218, at=.15+index*.16;
        rect(x-100,148,200,232,"#D6E8F0","accent",at);
        const outlines=[
          `M ${x-98} 253 h 196 v 125 h -196 Z`,
          `M ${x-98} 305 q 54 -84 112 -16 q 42 -76 84 -46 v 135 h -196 Z`,
          `M ${x-98} 233 q 132 8 103 145 h -103 Z`,
          `M ${x-98} 343 l 48 -103 l 37 46 l 53 -91 l 58 140 v 43 h -196 Z`,
        ];
        path(outlines[index]!,"earth",[green,gold,cream,grey][index],at+.06,650);
        if(index===0) path(`M ${x+56} 254 q -106 40 -129 108`,ocean,undefined,at+.13,550,14);
        if(index===2) path(`M ${x+18} 274 q 29 -12 64 0 m -54 38 q 22 -10 55 0`,ocean,undefined,at+.13,490);
        if(index===3) path(`M ${x+19} 237 l 21 -42 l 23 55 l -21 -11 l -12 10 Z`,"accent","#FFFFFF",at+.12);
        text(x,419,label,22,at+.12);
      }
      return;
    case "work": case "climate": case "adaptations":
      text(450,61,scene==="work"?"Work in different landscapes":scene==="climate"?"Homes, clothes and food":"Living in hills, deserts and coasts",35);
      labelRow(d,scene==="work"?["Plains","Coast","Hills and deserts"]:scene==="climate"?["Hot desert","Cold mountains","Coast"]:["Hills","Desert","Coast"],(x,i,at)=>{
        if(scene==="climate" && i===0) person(d,x,262,at,cream);
        else if(scene==="climate" && i===1){
          path(`M ${x-93} 261 l 91 -107 l 93 107 Z`,"accent","#D9EAF2",at);
          house(d,x,272,at+.10,blue);
        } else if((scene==="work"&&i===1)||i===2&&scene!=="work"){
          path(`M ${x-100} 268 q 43 -19 100 0 t 100 0 v 79 h -200 Z`,ocean,blue,at);
          fish(d,x+16,304,at+.11);
          if(scene!=="climate")path(`M ${x-56} 258 h 106 l -22 29 h -61 Z`,"earth",clay,at+.10);
          else circle(x+61,219,18,"#AA7757","earth",at+.13);
        } else if(i===0){
          for(let j=0;j<4;j++)path(`M ${x-88+j*23} ${251+j*22} h ${176-j*19}`,"earth",undefined,at+j*.04,480,7);
          for(let j=0;j<4;j++)path(`M ${x-62+j*39} 260 v -52 m 0 35 l -13 -13 m 13 3 l 12 -15`,"good",green,at+.07+j*.04,340,5);
        }else{
          path(`M ${x-85} 282 q 21 -39 43 -15 q 12 -63 41 -20 q 24 38 47 19 l 11 -66 l 31 6 l -4 18 l -10 16 l -13 58 h -24 l -10 40 h -11 l 5 -40 h -61 l -14 40 h -13 l 5 -47 Z`,"earth",gold,at+.04,540);
        }
      });
      return;
    case "landmark": case "map_key": case "services": case "community": {
      const titles={landmark:"Straight to the postbox, then left",map_key:"A map and its key",services:"Places that help the neighbourhood",community:"Chandan’s village"};
      text(450,61,titles[scene],36);
      rect(61,112,778,283,"#DCE8C9","good",.11);
      path("M 100 300 H 483 V 130 H 531 V 300 H 799 V 349 H 100 Z",grey,grey,.17,620,4);
      path("M 100 325 H 799 M 507 325 V 132","#F9EFD3",undefined,.20,580,3);
      house(d,170,207,.27);
      text(170,165,scene==="community"?"Shop":scene==="services"?"Library":"School",22,.29,"#253840");
      rect(599,208,115,64,blue,"accent",.32);
      text(656,248,scene==="community"?"Clinic":scene==="services"?"Market":"Bus stop",19,.34,"#21364C");
      if(scene==="community"){
        tree(d,356,225,.4);
        text(355,160,"Banyan",20,.4,"#253840");
        rect(607,345,110,41,green,"good",.52);
        text(663,372,"Playground",18,.55,"#25382C");
      }else{
        rect(450,271,32,43,"#DA674D","earth",.41);
        path("M 456 283 H 476","earth",undefined,.45,250,4);
        text(437,253,scene==="services"?"Post office":"Postbox",21,.48,"#253840");
        if(scene==="services"){
          rect(746,344,63,33,blue,"accent",.55);
          text(780,397,"Bus stop",18,.62);
        }
      }
      if(scene==="landmark"){
        path("M 147 325 H 507 V 156 L 493 175 M 507 156 L 521 175","accent",undefined,.54,1100,8);
        sequence(d,6,(i,at)=>[circle(i<4?147+i*113:507,i<4?325:325-(i-3)*81,9,gold,"earth",at)]);
      }else{
        text(450,444,scene==="map_key"?"Key: roof = school  •  red box = postbox  •  blue block = bus stop":scene==="community"?"Roads link places and people":"Books, goods, letters and transport",23,.77);
      }
      return;
    }
    case "post":
      text(450,61,"A letter begins its journey",38);
      rect(136,175,124,164,"#CB654F","earth",.16);
      path("M 155 206 H 240","earth",undefined,.23,500,8);
      house(d,669,243,.25,blue);
      text(198,382,"Postbox",24,.28);
      text(668,382,"Post office",24,.35);
      sequence(d,7,(i,at)=>{
        const locations=[[196,144],[196,174],[196,195],[299,278],[420,278],[538,278],[668,216]];
        const [x,y]=locations[i]!;
        return [rect(x!-34,y!-19,68,38,cream,"earth",at),
          path(`M ${x!-33} ${y!-15} l 33 24 l 33 -24`,"earth",undefined,at,0,3)];
      });
      return;
    case "plate":
      text(450,61,"A balanced plate",37);
      circle(450,262,150,"#E4ECF1","accent",.14);
      circle(450,262,129,"#FAF5DC","accent",.22);
      path("M 450 140 V 383 M 451 263 H 576","earth",undefined,.28,500,4);
      for(let i=0;i<9;i++)circle(367+(i%3)*23,205+Math.floor(i/3)*44,11,i%2?green:clay,"good",.32+i*.025);
      for(let i=0;i<6;i++)circle(490+(i%3)*18,193+Math.floor(i/3)*27,8,clay,"earth",.55+i*.02);
      path("M 477 283 q 45 -9 72 31 q -34 40 -71 20 Z","earth",gold,.72,560);
      text(247,177,"Fruit and vegetables",22,.39);
      text(637,179,"Pulses",23,.59);
      text(644,354,"Grains",23,.74);
      text(450,449,"Include a variety of foods",26,.81);
      return;
    case "seasons": case "preserve": case "tastes": {
      const labels=scene==="seasons"?["Summer","Winter"]:scene==="preserve"?["Sun-drying","Pickling","Cold storage"]:["Sweet • sour","Salty • pungent","Bitter • astringent"];
      text(450,61,scene==="seasons"?"Foods through the seasons":scene==="preserve"?"Ways to preserve food":"Six tastes in Ugadi Pachadi",36);
      labelRow(d,labels,(x,i,at)=>{
        if(scene==="preserve"){
          if(i===0){circle(x+35,207,24,gold,"warm",at);path(`M ${x-81} 277 h 162 l -21 32 h -120 Z`,"earth",clay,at+.09,500);}
          if(i===1){rect(x-46,205,92,124,"#E5B782","earth",at);rect(x-49,192,98,27,clay,"earth",at+.05);}
          if(i===2){rect(x-52,187,104,146,blue,"accent",at);path(`M ${x-50} 234 h 100 m -21 -31 v 15 m 0 31 v 31`,"accent",undefined,at+.10,620);}
        }else{
          const palettes=scene==="seasons"?[[gold,green],[clay,"#EBA565"]]:[[clay,gold],[cream,clay],[green,gold]];
          circle(x-42,240,28,palettes[i]![0]!,"earth",at);
          path(`M ${x+20} 246 q 48 -73 71 -20 q -6 63 -71 20 Z`,"earth",palettes[i]![1],at+.09,660);
          text(x,332,scene==="seasons"?(i===0?"Mango, watermelon":"Orange, carrot"):["Jaggery, tamarind","Salt, green chilli","Neem, raw mango"][i]!,18,at+.16,"#25382C");
        }
      });
      return;
    }
    case "butterfly": case "frog": {
      const isFrog=scene==="frog";
      text(450,61,isFrog?"The frog’s life cycle":"The butterfly’s life cycle",37);
      const names=isFrog?["Eggs","Tadpole","Young frog","Adult frog"]:["Egg","Caterpillar","Pupa","Butterfly"];
      for(const [i,label] of names.entries()){
        const x=124+i*217,at=.15+i*.16;
        rect(x-99,146,198,221,isFrog?"#D6EEF5":"#E4EDCA","good",at);
        if(i===0){for(let j=0;j<(isFrog?6:1);j++)circle(x-18+(j%3)*19,247+Math.floor(j/3)*23,isFrog?10:14,cream,"earth",at+.02*j);}
        else if(i===1 && !isFrog){for(let j=0;j<6;j++)circle(x-56+j*20,261-Math.sin(j)*11,15,green,"good",at+.025*j);}
        else if(i===2 && !isFrog)path(`M ${x-55} 198 h 110 m -53 1 q -37 58 0 102 q 37 -44 0 -102 Z`,"earth",gold,at+.05,520);
        else if(!isFrog)butterfly(d,x,234,at+.08,47);
        else{
          circle(x+15,249,i===1?21:33,green,"good",at+.06);
          if(i<3)path(`M ${x-4} 252 q -36 -34 -69 3`,"good",undefined,at+.1,470,8);
          if(i>=2)path(`M ${x+5} 258 l -34 43 h 21 m 47 -43 l 26 40 h -18`,"good",undefined,at+.11,470,7);
          if(i>=2)circle(x+23,222,10,cream,"good",at+.12);
        }
        text(x,418,label,23,at+.13);
      }
      return;
    }
    case "sprout": case "palash":
      text(450,61,scene==="sprout"?"A seed becomes a seedling":"Palash: flame of the forest",37);
      path("M 73 322 Q 204 284 390 310 T 826 309 V 401 H 73 Z","earth","#CBA481",.14,650);
      if(scene==="palash"){
        for(const [i,x] of [209,445,682].entries()){
          tree(d,x,281,.18+i*.15,green);
          for(let j=0;j<10;j++)circle(x-62+(j%5)*28,218+Math.floor(j/5)*23,13,j%2?"#EF914A":"#CF553A","warm",.35+i*.12+j*.024);
        }
      }else{
        sequence(d,7,(i,at)=>{
          const objects=[circle(451,325,15,gold,"earth",at)];
          if(i>0)objects.push(path(`M 452 331 q -27 ${10+i*5} 3 ${20+i*7}`,"earth",undefined,at,0,5));
          if(i>1)objects.push(path(`M 450 322 q -12 -${23+i*8} 6 -${29+i*14}`,"good",undefined,at,0,7));
          if(i>3)for(const side of [-1,1])objects.push(path(`M 455 ${297-i*14} q ${side*43} -37 ${side*61} -11 q ${side*-19} 23 ${side*-61} 11 Z`,"good",green,at));
          return objects;
        });
        text(450,449,"Root first, then shoot and leaves",25,.81);
      }
      return;
    case "seeds":
      text(450,61,"Seeds travel with wind and water",37);
      path("M 458 266 Q 527 254 604 265 T 832 267 V 390 H 458 Z",ocean,blue,.16,580);
      path("M 80 403 V 165 M 106 230 q 120 -54 251 -18 m -243 58 q 123 -40 211 -15","good",undefined,.18,700,5);
      sequence(d,7,(i,at)=>{
        const x=108+i*40,y=192-(i%3)*20;
        return [
          path(`M ${x} ${y} v 25 m 0 -22 l -13 -14 m 13 14 l 13 -14`,"earth",undefined,at,0,3),
          circle(x,y+26,4,clay,"earth",at),
          circle(492+i*50,270+Math.sin(i)*9,20,"#B98558","earth",at),
        ];
      });
      text(246,437,"Dandelion seed",25,.82);text(647,437,"Floating coconut",25,.82);
      return;
    case "help": case "together":
      text(450,61,scene==="help"?"Talk to a trusted adult":"We can help each other",37);
      person(d,281,235,.16,gold);person(d,617,235,.24,purple);
      if(scene==="help"){
        path("M 317 122 H 571 V 210 H 375 L 352 233 V 210 H 317 Z","accent","#E1F0EA",.43,570);
        text(446,175,"Can we talk?",27,.61,"#273D49");
        text(450,429,"A parent, teacher or another trusted adult",24,.8);
      }else{
        rect(413,280,74,72,cream,"earth",.3);
        sequence(d,6,(i,at)=>[circle(322+i*26,226+Math.sin(i/5*Math.PI/2)*71,14,green,"good",at)]);
        text(450,429,"Share and help with small jobs",26,.77);
      }
      return;
    case "bandage":
      text(450,61,"Cleaning and covering a small cut",36);
      labelRow(d,["Rinse with clean water","Cover with a clean bandage"],(x,i,at)=>{
        rect(x-81,258,162,46,"#DCAD85","earth",at);
        path(`M ${x-17} 285 q 26 -34 41 0`,"#B4473F",undefined,at+.07,460,4);
        if(i===0)add({kind:"flow",id:id("evsRinse"),x,y:174,len:93,spread:29,count:12,size:5,speed:2.4,color:ocean},at+.09);
        else rect(x-32,249,64,63,cream,"earth",at+.22);
      });
      return;
    case "grain": case "bread":
      text(450,61,scene==="grain"?"The journey from farm to plate":"From wheat to bread",36);
      labelRow(d,scene==="grain"?["Farm and harvest","Shop","Cooked food"]:["Wheat","Mill and flour","Dough and bread"],(x,i,at)=>{
        if(i===0){for(let j=0;j<6;j++)path(`M ${x-75+j*27} 321 v -126 q -26 45 0 53 q 27 -12 0 -35`,"earth",gold,at+j*.025,460,4);}
        if(i===1){rect(x-64,219,128,95,clay,"earth",at);path(`M ${x-79} 222 l 19 -31 h 121 l 19 31 Z`,"earth",gold,at+.06,570);if(scene==="bread")circle(x+22,266,19,cream,"earth",at+.12);}
        if(i===2){
          circle(x,276,71,cream,"accent",at);
          path(`M ${x-49} 275 q -8 -54 48 -53 q 60 0 48 54 q -13 42 -90 20 Z`,"earth",gold,at+.13,580);
        }
      });
      return;
    case "weave":
      text(450,61,"A loom weaves yarn into cloth",37);
      rect(212,145,475,238,"#CCAC88","earth",.15);
      rect(247,173,407,180,cream,"earth",.18);
      for(let i=0;i<12;i++)path(`M ${265+i*33} 179 V 348`,"accent",undefined,.21+i*.017,490,4);
      for(let row=0;row<7;row++){
        const y=195+row*21;
        path(`M 252 ${y} `+Array.from({length:12},(_,i)=>`q 16 ${i%2?-11:11} 32 0`).join(" "),"warm",undefined,.33+row*.065,570,4);
      }
      text(450,448,"Yarn passes across the threads, over and under",25,.8);
      return;
    case "paper": case "mesh": {
      text(450,61,scene==="paper"?"Old paper becomes a new sheet":"Pressing water out of pulp",35);
      if(scene==="paper"){
        labelRow(d,["Old paper","Wet pulp","Dry sheet"],(x,i,at)=>{
          if(i===1){
            path(`M ${x-91} 235 H ${x+91} L ${x+57} 319 H ${x-54} Z`,"accent",blue,at);
            for(let j=0;j<10;j++)rect(x-61+j%5*26,251+Math.floor(j/5)*20,16,10,cream,"earth",at+.04*j);
          }else{
            rect(x-54,186,108,140,cream,"earth",at);
            if(i===0)for(let j=0;j<5;j++)path(`M ${x-41} ${212+j*18} h 80`,"earth",undefined,at+.035*j,310,3);
            else circle(x+66,180,20,gold,"warm",at+.09);
          }
        });
      }else{
        rect(217,240,466,48,blue,"accent",.22);
        for(let j=0;j<12;j++)path(`M ${230+j*39} 244 l 6 40`,"accent",undefined,.28,390,2);
        rect(240,223,420,22,"#B5A990","earth",.34);
        sequence(d,6,(i,at)=>[rect(259,131+i*16,381,46,"#D7AC86","earth",at)]);
        add({kind:"flow",id:id("evsMesh"),x:450,y:291,len:94,spread:196,count:18,size:5,speed:2.0,color:ocean},.54);
        text(450,444,"Water drips through the mesh",26,.82);
      }
      return;
    }
    case "solar": case "machines":
      text(450,61,scene==="solar"?"Sunlight powers a fan":"Machines for jobs at home",37);
      if(scene==="solar"){
        circle(160,166,45,gold,"warm",.17);
        path("M 203 202 l 132 53 m -131 -86 l 151 53 m -159 11 l 121 57","warm",undefined,.23,700,5);
        path("M 307 276 L 382 204 H 535 L 459 276 Z M 356 230 H 508 M 332 254 H 485 M 409 207 L 334 275 M 459 207 L 384 275 M 507 207 L 433 275","accent",blue,.40,820);
        path("M 456 279 v 91 h 231 v -73","accent",undefined,.51,870,6);
      }else{
        rect(133,197,140,155,blue,"accent",.16);
        circle(202,282,43,cream,"accent",.25);
        path("M 388 326 H 510 L 489 221 H 412 Z M 431 222 V 184 H 472 V 222","earth",purple,.26,610);
        text(201,426,"Washing machine",22,.73);text(449,426,"Mixer",22,.78);
      }
      circle(686,224,74,"#DFEEF2","accent",.31);
      sequence(d,12,(frame,at)=>{
        if(at<.43)return [];
        return [0,1,2].map(blade=>{
          const a=blade*2*Math.PI/3+frame*.35;
          const x=686+57*Math.cos(a),y=224+57*Math.sin(a);
          return path(`M 686 224 Q ${x-17} ${y+12} ${x} ${y}`,"accent",undefined,at,0,18);
        });
      });
      circle(686,224,12,gold,"warm",.52);
      text(686,426,"Fan",24,.83);
      return;
    case "lever": case "pulley": case "coin":
      text(450,61,scene==="lever"?"A seesaw turns on a pivot":scene==="pulley"?"A pulley lifts a bucket":"A spinning coin slows and wobbles",36);
      if(scene==="lever"){
        path("M 371 378 L 450 241 L 529 378 Z","earth",clay,.16);
        sequence(d,10,(i,at)=>{
          const rise=Math.sin((i+2)*.54)*71;
          return [
            path(`M 174 ${241+rise} L 726 ${241-rise}`,"accent",undefined,at,0,20),
            circle(202,222+rise,20,gold,"earth",at),
            circle(698,222-rise,20,blue,"earth",at),
          ];
        });
        text(450,436,"Pivot",27,.82);
      }else if(scene==="pulley"){
        path("M 272 406 V 113 H 618 V 407","earth",undefined,.14,610,12);
        circle(450,200,55,blue,"accent",.24);
        circle(450,200,9,grey,"accent",.32);
        sequence(d,8,(i,at)=>{
          const y=371-i*16;
          return [
            path(`M 395 ${y} V 200 C 395 170 419 145 450 145 S 505 170 505 200 V ${253+i*14}`,"earth",undefined,at,0,5),
            path(`M 358 ${y} h 74 l -12 56 h -49 Z M 370 ${y} q 25 -43 51 0`,"accent",blue,at),
          ];
        });
        text(450,459,"Pull down on one side. The bucket rises.",24,.82);
      }else{
        path("M 151 337 H 748","earth",undefined,.13,500,7);
        sequence(d,14,(i,at)=>{
          const x=450+(i<10?0:Math.sin(i)*15), w=i===13?71:12+Math.abs(Math.cos(i*1.7))*68;
          const height=i<10?72:Math.max(9,71-(i-9)*16);
          return [path(ellipse(x,335-height,w,height),"earth",gold,at)];
        });
        text(450,427,"Spinning • wobbling • still",28,.82);
      }
      return;
    case "bridge":
      text(450,61,"A bamboo bridge connects both banks",36);
      rect(61,243,778,154,blue,"accent",.15);
      path("M 64 155 H 216 V 399 H 64 Z M 680 155 H 836 V 399 H 680 Z","earth",green,.20,610);
      for(let i=0;i<5;i++)path(`M ${230+i*91} 346 q 22 -12 51 0`,ocean,undefined,.28+i*.03,520);
      path("M 190 264 H 710 M 209 238 H 693 M 209 221 V 288 M 692 221 V 288","earth",undefined,.36,900,10);
      for(let i=0;i<13;i++)path(`M ${217+i*39} 239 l -15 39`,"earth",undefined,.48+i*.022,330,6);
      sequence(d,6,(i,at)=>at<.56?[]:[circle(227+i*80,214,8,clay,"earth",at)]);
      text(450,447,"Chinar river, Kanker",26,.8);
      return;
    case "forest": case "clues": case "web": case "camouflage":
      text(450,61,scene==="forest"?"On the nature trail":scene==="clues"?"Look for clues on a trail":scene==="web"?"A spider builds its web":"Camouflage helps an animal blend in",36);
      if(scene==="forest"){
        path("M 72 339 Q 268 208 441 330 Q 623 202 838 325 V 400 H 72 Z","good",green,.17,690);
        tree(d,224,268,.23);tree(d,684,254,.35);
        path("M 341 398 Q 515 355 455 297","earth",undefined,.41,750,20);
        person(d,431,326,.53,purple);person(d,529,331,.67,gold);
      }else if(scene==="clues"){
        labelRow(d,["Footprints","Feather","Nest"],(x,i,at)=>{
          if(i===0)for(let j=0;j<5;j++)circle(x+(j%2)*30-15,211+j*25,9,clay,"earth",at+j*.035);
          if(i===1)path(`M ${x-65} 314 q 33 -128 119 -112 q 21 50 -91 81 l -26 35 M ${x-31} 281 l 64 -56`,"earth",purple,at,680);
          if(i===2){path(`M ${x-77} 255 h 154 q -18 103 -147 34 Z`,"earth",clay,at,520);for(let j=0;j<3;j++)circle(x-25+j*26,247,17,cream,"earth",at+.08+j*.035);}
        });
      }else if(scene==="web"){
        const center=[450,251] as const;
        const point=(step:number,radius:number)=>[center[0]+Math.cos(step*Math.PI/4)*radius,center[1]+Math.sin(step*Math.PI/4)*radius];
        for(let i=0;i<8;i++){const [x,y]=point(i,147);path(`M 450 251 L ${x} ${y}`,"accent",undefined,.15+i*.026,540,3);}
        for(let ring=1;ring<=5;ring++){
          const line=Array.from({length:8},(_,i)=>point(i,ring*28).join(" ")).join(" L ");
          path("M "+line+" Z","accent",undefined,.32+ring*.073,760,3);
        }
        circle(451,251,12,grey,"earth",.76);
        path("M 438 247 l -19 -16 m 19 21 l -21 -1 m 23 7 l -19 15 m 43 -24 l 18 -16 m -18 21 h 21 m -23 7 l 20 13","earth",undefined,.77,450,3);
      }else{
        path("M 204 342 Q 283 147 641 151 Q 659 348 204 342 Z","good",green,.17,690);
        path("M 204 342 Q 431 270 641 151 M 345 285 l -24 -63 m 106 33 l 68 43 m -26 -73 l -30 -50","good",undefined,.27,610,5);
        path("M 385 278 l 91 -60 l 13 9 l -94 65 Z","#77985C","#AAC387",.44,650,4);
        path("M 422 264 l -14 -23 l 9 -20 m 20 35 l 12 18 l 24 0 m -11 -30 l 4 -24 l 17 -9 m 3 17 l 22 -15 m -21 17 l 23 0","#77985C",undefined,.50,650,4);
        path("M 522 301 L 483 271 L 501 274 M 483 271 L 490 288","accent",undefined,.68,600,5);
        text(606,337,"Stick insect",23,.77);
      }
      return;
    case "holiday": case "school_gate": {
      const holiday=scene==="holiday";
      text(450,61,holiday?"Back in class after the holidays":"Navya meets Dada ji outside school",36);
      if(holiday){
        rect(95,127,710,178,"#DCE4CE","good",.13);
        for(let i=0;i<3;i++){
          const x=192+i*236;
          rect(x-61,157,122,99,cream,"earth",.24+i*.12);
          circle(x+22,186,12,gold,"warm",.29+i*.12);
          path(`M ${x-52} 243 l 38 -42 l 21 29 l 17 -18 l 24 30 Z`,"good",i===1?clay:green,.35+i*.12,500);
          person(d,x,342,.31+i*.12,[blue,purple,gold][i]);
        }
      }else{
        rect(267,165,366,138,"#DDE8C8","good",.14);
        rect(358,190,184,100,"#C1D5E9","accent",.20);
        path("M 366 288 V 192 M 390 288 V 192 M 415 288 V 192 M 440 288 V 192 M 465 288 V 192 M 490 288 V 192 M 515 288 V 192","accent",undefined,.23,610,5);
        text(450,145,"School gate",24,.34);
        person(d,301,330,.47,purple);person(d,588,324,.58,gold);
        text(300,449,"Navya",25,.64);text(589,449,"Dada ji",25,.78);
      }
      return;
    }
    case "spoil": {
      text(450,61,"Food changes as it spoils",37);
      labelRow(d,["Fresh bread","Bread showing mould"],(x,i,at)=>{
        path(`M ${x-66} 307 v -64 q -23 -33 14 -50 q 52 -24 105 1 q 40 20 13 49 v 64 Z`,"earth",gold,at,590);
        if(i===1)for(let j=0;j<6;j++)circle(x-39+j%3*33,242+Math.floor(j/3)*26,7+j%3*2,"#77865B","good",at+.09+j*.03);
      });
      return;
    }
    case "materials": case "school_objects": case "diversity": {
      const captions=scene==="materials"?["Paper","Wood","Clay"]:scene==="school_objects"?["Pencil","Books","Schoolbag"]:["Languages","Foods","Clothing"];
      text(450,61,scene==="materials"?"Objects are made from different materials":scene==="school_objects"?"Familiar objects we use at school":"Our communities have many traditions",35);
      labelRow(d,captions,(x,i,at)=>{
        if(scene==="diversity"){
          if(i===0){
            path(`M ${x-71} 196 h 130 v 61 h -63 l -27 24 v -24 h -40 Z`,"accent",blue,at,600);
            text(x-8,235,"Hello",22,at+.08,"#253840");
            text(x+7,322,"வணக்கம்",22,at+.13,"#253840");
          }else if(i===1){
            circle(x,256,65,cream,"accent",at);
            for(let j=0;j<4;j++)circle(x-27+(j%2)*44,233+Math.floor(j/2)*44,17,j%2?gold:green,"earth",at+.05*j);
          }else{
            path(`M ${x-20} 190 l -53 36 l 24 39 l 20 -12 v 69 h 60 v -69 l 24 12 l 23 -39 l -54 -36 q -21 29 -44 0 Z`,"earth",purple,at+.10,650);
          }
        }else if(i===0&&scene==="school_objects"){
          path(`M ${x-65} 299 l 24 -40 l 94 -71 l 18 24 l -95 71 Z`,"earth",gold,at,630);
        }else if(i===0||i===1){
          rect(x-62,194,124,133,i===0?cream:clay,"earth",at);
          for(let j=0;j<5;j++)path(`M ${x-48} ${220+j*19} h 96`,"earth",undefined,at+.03*j,490,3);
        }else if(scene==="materials"){
          path(`M ${x-24} 190 h 48 l -8 23 q 78 73 33 105 h -98 q -44 -29 33 -105 Z`,"earth",clay,at,690);
        }else{
          rect(x-58,212,116,117,purple,"earth",at);
          path(`M ${x-29} 212 q 0 -67 58 0 M ${x-38} 271 h 76 v 44 h -76 Z`,"earth",blue,at+.10,640);
        }
      });
      return;
    }
    case "day_night": case "orbits": case "dipper": case "sky": case "shadows": case "phases":
      drawSky(scene,d);
      return;
  }
}

function drawSky(scene: "day_night" | "orbits" | "dipper" | "sky" | "shadows" | "phases", d: Drawing) {
  const {text,path,rect,circle} = d;
  const titles={day_night:"Earth’s rotation gives us day and night",orbits:"The planets orbit the Sun",dipper:"Find the seven stars of Saptarishi",sky:"Morning, afternoon and night",shadows:"The Sun’s position changes a shadow",phases:"The Moon’s visible bright part changes"};
  text(450,59,titles[scene],36);
  if(scene==="day_night"){
    circle(158,237,54,gold,"warm",.16);
    path("M 221 204 H 329 M 221 239 H 329 M 221 274 H 329","warm",undefined,.23,670,6);
    circle(462,239,111,"#354966","accent",.26);
    path("M 462 129 C 401 129 352 178 352 239 S 401 349 462 349 Z","accent",blue,.31,650);
    path("M 420 160 Q 346 207 382 266 Q 431 262 405 302 L 455 319 Q 431 282 456 242 L 453 178 Z","good",green,.41,760);
    sequence(d,10,(i,at)=>{
      if(at<.34)return [];
      const angle=(i-4)*Math.PI/8;
      return [circle(464-102*Math.cos(angle),239+34*Math.sin(angle),8,clay,"earth",at)];
    });
    text(400,410,"Day side",26,.66);text(566,410,"Night side",26,.75);
  }else if(scene==="orbits"){
    const radii=[52,80,110,143,179,221,272,323];
    const colors=[grey,gold,blue,clay,cream,gold,"#AFDAE0",purple];
    rect(69,115,762,278,"#243754","accent",.12);
    circle(450,250,22,gold,"warm",.18);
    for(const [i,r] of radii.entries()){
      path(ellipse(450,250,r,r*.37),"#9BB2CC",undefined,.19+i*.016,540,1.5);
    }
    sequence(d,12,(frame,at)=>radii.map((r,i)=>{
      const a=(i*.83+frame/(6+i*3))*Math.PI;
      return circle(450+r*Math.cos(a),250+r*.37*Math.sin(a),6+(i===4?6:0),colors[i]!,"#344667",at);
    }));
    text(450,427,"Mercury  •  Venus  •  Earth  •  Mars  •  Jupiter  •  Saturn  •  Uranus  •  Neptune",21,.82);
    text(450,465,"Positions and sizes are schematic",18,.86);
  }else if(scene==="dipper"){
    rect(91,111,719,288,"#263B5E","accent",.14);
    const stars=[[197,167],[289,173],[382,210],[485,231],[630,190],[653,287],[502,305]];
    for(let i=0;i<17;i++)circle(107+(i*113)%675,128+(i*67)%248,2,"#9BB5D7","#9BB5D7",.19+(i%5)*.033);
    for(const [i,[x,y]] of stars.entries())circle(x!,y!,8,"#FCEBB3","#FFF3D3",.28+i*.05);
    path("M "+stars.map(p=>p.join(" ")).join(" L ")+" L 485 231","#B7CAE2",undefined,.67,950,3);
    text(450,441,"Also called the Big Dipper",26,.83);
  }else if(scene==="sky"){
    labelRow(d,["Morning","Afternoon","Night"],(x,i,at)=>{
      rect(x-115,142,230,225,["#FAD1A8","#BDDDF2","#304569"][i]!,"accent",at);
      path(`M ${x-114} 319 q 105 -37 228 0 v 48 h -228 Z`,"good",green,at+.07,500);
      if(i<2)circle(x,i===0?305:208,33,gold,"warm",at+.11);
      else{
        path(`M ${x+33} 186 q -64 53 8 80 q -69 20 -74 -40 q 2 -42 66 -40 Z`,"accent",cream,at+.10);
        for(let j=0;j<5;j++)circle(x-76+j*34,164+(j%3)*25,3,cream,"warm",at+.09+j*.035);
      }
    });
  }else if(scene==="shadows"){
    text(140,409,"East",24,.20);text(757,409,"West",24,.20);
    path("M 91 361 H 809 M 450 360 V 244","earth",undefined,.17,630,7);
    sequence(d,13,(i,at)=>{
      const x=145+i*51;
      const y=139-Math.sin(i*Math.PI/12)*54;
      const tip=450+(450-x)*117/(244-y);
      return [
        circle(x,y,27,gold,"warm",at),
        path(`M ${x} ${y} L 450 244`,"warm",undefined,at,0,3),
        path(`M 451 350 L ${tip} 361 L 451 370 Z`,"accent",grey,at),
      ];
    });
    text(450,442,"Long, short, then long in the opposite direction",25,.82);
  }else{
    rect(88,120,725,249,"#293D5C","accent",.14);
    const names=["New","Waxing crescent","First quarter","Full","Last quarter"];
    for(const [i,name] of names.entries()){
      const x=160+i*145, at=.21+i*.13;
      circle(x,239,40,"#3E5474","#AEC1D7",at);
      if(i===1)path(`M ${x} 199 C ${x+22} 199 ${x+40} 217 ${x+40} 239 S ${x+22} 279 ${x} 279 Q ${x+48} 240 ${x} 199 Z`,"#F7E3A7",cream,at+.04);
      if(i===2||i===4){
        const side=i===2?1:-1;
        path(`M ${x} 199 C ${x+side*22} 199 ${x+side*40} 217 ${x+side*40} 239 S ${x+side*22} 279 ${x} 279 Z`,"#F7E3A7",cream,at+.04);
      }
      if(i===3)circle(x,239,40,cream,"#F7E3A7",at+.04);
      text(x,329,name,18,at+.10,"#F3F5FA");
    }
    text(450,439,"The Moon itself stays round",26,.84);
  }
}
