import type { BoardObject, ClassAction } from "./classroom.js";

export function evsDrawing(objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  const add = (object: BoardObject, at = 0, ms = 0) => {
    objects.push(object);
    actions.push({ do: ms ? "draw" : "show", target: object.id, at, ms });
    return object.id;
  };
  const hide = (target: string, at: number) => actions.push({do:"hide", target, at, ms:0});
  const path = (d: string, stroke: string, fill?: string, at = 0, ms = 0, width = 4) =>
    add({kind:"path", id:id("evsPath"), d, stroke, fill, width}, at, ms);
  const text = (x: number, y: number, text: string, size = 28, at = 0, color = "ink") =>
    add({kind:"text", id:id("evsLabel"), x, y, text, size, anchor:"middle", color}, at);
  const circle = (cx: number, cy: number, r: number, fill: string, stroke = "ink", at = 0) =>
    add({kind:"circle", id:id("evsDot"), cx, cy, r, fill, stroke, width:3}, at);
  const rect = (x: number, y: number, w: number, h: number, fill: string, stroke = "ink", at = 0) =>
    add({kind:"rect", id:id("evsPanel"), x, y, w, h, fill, stroke, rx:7, width:3}, at);
  return {add,hide,path,text,circle,rect,id};
}

type Drawing = ReturnType<typeof evsDrawing>;
const water = "#71CBEF", blue = "#2C82B7", leaf = "#87C47C", darkLeaf = "#3B8656", soil = "#B87D58";

function cloud({path}: Drawing,x:number,y:number,at=0,fill="#C4D9ED"){
  path(`M ${x} ${y+36} C ${x-24} ${y+28} ${x-14} ${y-5} ${x+16} ${y-3} C ${x+6} ${y-39} ${x+82} ${y-61} ${x+102} ${y-19} C ${x+149} ${y-39} ${x+178} ${y-1} ${x+151} ${y+36} Z`, "#7598B5", fill,at);
}

function waterLandscape(d: Drawing, stage: "rain"|"rain_compare"|"sun"|"vapour"|"cycle"|"soak"|"sources"){
  const {add,path,text,circle,rect,id}=d;
  const captions={rain:"Watch the rain fall",rain_compare:"Compare light rain and heavy rain",sun:"The Sun warms surface water",vapour:"Water vapour rises and cools",cycle:"Water moves in a cycle",soak:"Where does rainwater go?",sources:"Water collects in rivers, ponds and wells"};
  text(450,56,captions[stage],36);
  path("M 40 347 Q 154 249 277 302 Q 372 225 510 303 Q 675 255 860 327 V 410 H 40 Z", "#5A9864", "#C8E3B2");
  if(stage==="sources"){
    path("M 42 351 C 174 321 234 388 360 368 L 367 410 H 42 Z",blue,water);
    path("M 383 366 Q 464 330 567 359 Q 544 395 457 392 Q 395 393 383 366 Z",blue,water);
  }else{
    path("M 42 351 C 174 321 234 395 360 368 C 489 341 582 302 662 338 C 758 364 797 341 857 345 V 409 H 42 Z",blue,water);
  }
  if(stage==="rain_compare"){
    cloud(d,202,140,0.15);cloud(d,538,140,0.17,"#9CACC8");
    add({kind:"flow",id:id("evsLightRain"),x:276,y:182,len:140,spread:118,count:6,size:4,speed:1.4,color:blue},0.27);
    add({kind:"flow",id:id("evsHeavyRain"),x:618,y:182,len:140,spread:135,count:20,size:7,speed:2.8,color:blue},0.48);
    text(276,454,"Light rain",26,0.57);text(618,454,"Heavy rain",26,0.76);
    return;
  }
  if(stage==="soak"){
    rect(67,270,330,62,"#B6C7D2","#71869A");rect(500,270,330,122,soil,"#8C5E45");
    path("M 225 276 Q 235 316 364 316",blue,undefined,0.54,900);
    path("M 650 274 C 646 294 662 314 647 367",blue,undefined,0.58,970);
    text(230,462,"Hard surface: water runs away",24,0.72);
    text(671,462,"Soil: water soaks in",24,0.76);
  }
  if(stage==="sources"){
    path("M 635 210 H 742 V 305 H 635 Z M 635 210 V 158 H 742 V 210 M 641 158 L 687 122 L 739 158", "earth", "#D6AB8E",0.43);
    path("M 688 160 V 226 M 673 227 L 676 252 H 700 L 705 227 Z", "ink", "#BBD9E9",0.66);
    text(151,450,"River",26,0.49);text(483,450,"Pond",26,0.6);text(693,334,"Well",26,0.76);
    return;
  }
  if(stage==="sun"||stage==="vapour"||stage==="cycle"){
    circle(174,152,48,"#F8DB71","#BE8B26",0.06);
    for(let p=0;p<8;p++){
      const angle=p*Math.PI/4;
      const point=(r:number)=>`${174+r*Math.cos(angle)} ${152+r*Math.sin(angle)}`;
      path(`M ${point(57)} L ${point(75)}`,"#B98928",undefined,0.1+p*0.012,170);
    }
  }
  if(stage==="vapour"||stage==="cycle"){
    for(let i=0;i<3;i++) path(`M ${240+39*i} 333 Q ${256+39*i} 304 ${243+39*i} 268 T ${254+39*i} 198`,blue,undefined,0.19+i*0.08,1200);
    cloud(d,374,173,0.45);
    text(234,455,"Invisible water vapour rises",23,0.45);
    text(450,101,"Cloud forms as vapour cools",23,0.64);
  }
  if(stage==="rain"||stage==="cycle"||stage==="soak"){
    const start=stage==="soak"?138:522;
    cloud(d,start,140,0.12,"#9CACC8");
    if(stage==="soak") cloud(d,580,140,0.12,"#9CACC8");
    for(const x of stage==="soak"?[start+77,655]:[start+77]){
      add({kind:"flow",id:id("evsRain"),x,y:181,len:stage==="soak"?92:168,spread:106,count:20,size:5,speed:2.4,color:blue},stage==="cycle"?0.52:0.22);
    }
    if(stage!=="soak") text(675,456,"Rain fills ponds and rivers",27,0.68);
  }
}

function drawTap(d: Drawing, stage: "tap"|"reuse"){
  const {add,path,text,id,hide}=d;
  text(450,60,stage==="tap"?"Turn off the tap while you brush":"Reuse vegetable rinse water for a plant",36);
  if(stage==="reuse"){
    path("M 164 164 L 180 270 H 294 L 316 181 M 164 164 L 317 180", "accent", "#C6DEEC",0.07);
    path("M 175 218 L 308 211 L 292 264 H 183 Z",blue,water,0.12);
    path("M 505 324 L 523 414 H 650 L 669 324 Z", "earth", "#DF9872",0.08);
    path("M 584 326 Q 579 267 597 205 M 585 270 Q 550 239 530 249 Q 540 278 585 281 M 589 252 Q 626 209 658 217 Q 639 246 589 262", darkLeaf,leaf,0.15);
    const stream=add({kind:"flow",id:id("evsPour"),x:553,y:210,len:119,spread:24,count:14,size:5,speed:2.6,color:blue},0.35);
    const cup=path("M 504 187 L 548 208 L 547 139 L 508 128 Z",blue,water,0.35);
    hide(stream,0.78);
    hide(cup,0.78);
    text(240,319,"Rinse water",25,0.20);text(593,455,"Water at the soil",25,0.75);
    return;
  }
  path("M 312 234 V 166 H 444 Q 491 166 487 211 V 220 H 440 V 208 H 361 V 234 Z","#50778A","#BDD3DD",0.08);
  path("M 389 165 V 133 H 428 V 165 M 373 132 H 447","#50778A",undefined,0.1,340,10);
  const stream=add({kind:"flow",id:id("evsTap"),x:465,y:226,len:155,spread:15,count:16,size:5,speed:2.6,color:blue},0.18);
  hide(stream,0.52);
  path("M 382 134 L 431 126","good",undefined,0.48,320,7);
  path("M 297 381 Q 450 450 608 378","accent",undefined,0.16,425,6);
  path("M 548 320 L 703 291 M 677 295 L 669 273 M 689 293 L 685 267 M 700 291 L 698 268","warm",undefined,0.60,700,7);
  text(450,460,"Tap off • no more running water",28,0.77);
}

function drawBoiling(d:Drawing){
  const {circle,path,text,add,id}=d;
  text(450,59,"Heating water until it boils",36);
  path("M 235 358 H 665 L 619 401 H 280 Z","earth","#8B9095",0.12);
  path("M 321 206 V 357 H 579 V 206 M 321 230 H 293 M 579 230 H 607","accent","#DAE8F0",0.16);
  path("M 326 268 Q 444 251 574 268 V 352 H 326 Z",blue,water,0.27);
  for(let f=0;f<8;f++){
    const x=352+(f*37)%201,at=0.32+f*0.051;
    circle(x,331-f%3*22,8-(f%3),water,blue,at);
    path(`M ${x} 320 q -8 -30 2 -48`,blue,undefined,at,470,2);
  }
  for(let i=0;i<3;i++) {
    const x=365+79*i;
    path(`M ${x} 197 q -38 -25 0 -49 t 0 -48`,"accent",undefined,0.51+i*0.09,790,5);
    add({kind:"flow",id:id("evsBubbles"),x:x+20,y:267,len:62,spread:21,count:9,size:4,speed:2.8,up:true,color:"#D8F4FF"},0.55);
  }
  text(450,451,"Bubbles rise through the hot water",29,0.78);
}

function drawPlant(d: Drawing,stage:"roots"|"stem"|"parts"|"jamun"|"seed"|"shade"|"habitat"|"variety"){
  const {add,path,text,circle,rect,id}=d;
  const title={roots:"Roots hold the plant and take in water",stem:"A stem carries water up to leaves",parts:"Look at the parts of a plant",jamun:"Jamun fruit changes colour as it ripens",seed:"A seed grows into a plant",shade:"Trees give shade",habitat:"One tree offers many places to live",variety:"Trees, shrubs and herbs look different"};
  text(450,58,title[stage],35);
  if(stage==="variety"){
    rect(76,367,742,25,"#D0AC89","earth");
    path("M 206 365 L 220 154 H 250 L 266 365 Z","earth",soil,0.16);
    circle(235,171,73,leaf,darkLeaf,0.20);
    for(let i=0;i<3;i++){
      const x=414+42*i;
      path(`M 455 365 L ${x} 272`,"earth",undefined,0.38+i*0.035,560,8);
      circle(x,274,42,leaf,darkLeaf,0.42+i*0.037);
    }
    path("M 699 366 Q 706 333 697 312 M 700 351 q -31 -29 -39 -11 q 13 18 39 11 q 38 -40 42 -15 q -3 24 -42 15","good",leaf,0.68,480,5);
    text(235,446,"Tree",26,0.58);text(458,446,"Shrub",26,0.65);text(699,446,"Herb",26,0.79);
    return;
  }
  if(stage==="jamun"){
    path("M 133 163 Q 449 108 751 164", "earth",undefined,0.1,780,12);
    ["#A6CC77","#DC7D7C","#715495"].forEach((color,i)=>{
      const x=230+220*i,at=0.16+0.22*i;
      path(`M ${x} 151 Q ${x+8} 183 ${x+18} 220`,"earth",undefined,at,420);
      path(`M ${x+18} 214 C ${x-40} 211 ${x-9} 338 ${x+40} 308 C ${x+90} 276 ${x+60} 206 ${x+18} 214 Z`,"earth",color,at+0.08);
      text(x+19,385,["Green fruit","Fruit turns red","Ripe purple jamun"][i]!,26,at+0.13);
    });
    return;
  }
  if(stage==="seed"){
    rect(75,321,750,74,soil,"#815C3E");
    for(let i=0;i<3;i++){
      const x=206+245*i,at=0.15+0.22*i;
      path(`M ${x-18} 352 Q ${x-9} 324 ${x+14} 337 Q ${x+35} 362 ${x-18} 352 Z`,"earth","#F2D490",at);
      if(i>0) path(`M ${x} 352 q -20 10 -17 30 M ${x} 339 q 22 -36 15 ${i===1?-45:-116}`,darkLeaf,undefined,at+0.07,630,6);
      if(i===2) path(`M ${x+15} 223 q -65 -52 -53 -5 q 20 35 53 5 q 68 -57 59 -9 q -12 38 -59 9 Z`,darkLeaf,leaf,at+0.13);
      text(x,448,["Seed","Root and shoot","Young plant"][i]!,25,at+0.10);
    }
    return;
  }
  rect(100,326,700,105,soil,"#815C3E");
  const tree=stage==="shade"||stage==="habitat";
  if(tree) path("M 428 332 L 442 164 H 468 L 478 332 Z","earth",soil,0.13);
  else path("M 450 337 Q 451 265 454 195 Q 453 140 461 110",darkLeaf,undefined,0.13,750,10);
  path("M 451 328 Q 451 378 408 416 M 451 350 Q 481 378 526 403 M 459 356 Q 443 395 470 422 M 441 368 Q 417 371 394 384", "#F4D49F",undefined,0.23,920,6);
  for(let i=0;i<3;i++){
    const y=265-i*54;
    path(`M 455 ${y} Q 418 ${y-57} 371 ${y-34} Q 380 ${y+12} 455 ${y} Q 477 ${y-53} 535 ${y-44} Q 543 ${y+5} 455 ${y} Z`,darkLeaf,leaf,0.26+i*0.06);
  }
  if(tree){
    circle(451,163,107,leaf,darkLeaf,0.18);
    if(stage==="shade"){
      circle(694,129,44,"#F8D46A","#B7862C",0.11);
      path("M 338 320 Q 446 295 609 319 L 658 341 H 314 Z", "#566E60", "#A5B6A3",0.54);
      text(444,479,"Cooler ground under the canopy",26,0.72);
    }else{
      path("M 492 188 Q 531 211 560 177 M 521 174 Q 537 188 552 169","earth","#E0B478",0.44,440);
      text(627,177,"Bird nest",24,0.58);
      circle(453,265,13,"#6B4736","earth",0.65);
      text(573,265,"Tree hollow",24,0.68);
      path("M 244 394 q 24 -31 52 -10 t 68 -8","warm",undefined,0.65,680,7);
      text(214,477,"Earthworm in soil",24,0.78);
    }
    return;
  }
  if(stage==="parts"){
    circle(461,109,23,"#F1C377","earth",0.45);
    text(569,112,"Flower",25,0.52);
    text(621,217,"Leaves",25,0.61);
    text(330,302,"Stem",25,0.69);
    text(560,474,"Roots",25,0.74);
  }else{
    for(let i=0;i<4;i++) circle(345+i*22,392-i*4,5,water,blue,0.50+i*0.055);
    path(stage==="stem"?"M 405 399 Q 448 371 456 337 L 458 217":"M 332 397 Q 388 374 442 359",blue,undefined,0.52,910,5);
    if(stage==="stem") add({kind:"arrow",id:id("evsUp"),x1:481,y1:302,x2:483,y2:208,stroke:blue,width:5},0.67,480);
    text(450,475,stage==="stem"?"Water moves upwards":"Water enters through the roots",26,0.78);
  }
}

export const natureScenes = ["rain","rain_compare","sun","vapour","cycle","soak","sources","tap","reuse","boil","roots","stem","parts","jamun","seed","shade","habitat","variety"] as const;
type Scene = typeof natureScenes[number];
export function drawEvsNature(scene: Scene, d: Drawing) {
  if(scene==="tap"||scene==="reuse") return drawTap(d,scene);
  if(scene==="boil") return drawBoiling(d);
  if(scene==="roots"||scene==="stem"||scene==="parts"||scene==="jamun"||scene==="seed"||scene==="shade"||scene==="habitat"||scene==="variety") return drawPlant(d,scene);
  return waterLandscape(d,scene);
}
