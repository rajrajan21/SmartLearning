import type { evsDrawing } from "./drawEvsNature.js";

type Drawing=ReturnType<typeof evsDrawing>;
const orange="#EB9B5E", green="#89C98E", blue="#8DC8EA", tan="#DBC197", clay="#CB8A66";

export function evsBird(d:Drawing,x:number,y:number,at:number){
  d.path(`M ${x-54} ${y+20} q 6 -59 52 -43 q 40 -42 69 -10 l 21 6 l -23 9 q -7 36 -48 44 l -89 14 Z`,"earth","#91BFD7",at);
  d.circle(x+57,y-30,4,"#263D48","ink",at);
  d.path(`M ${x+9} ${y+6} l -19 20 M ${x+31} ${y+6} l -11 20`,"earth",undefined,at+0.05,350);
}

export function evsSprig(d:Drawing,x:number,y:number,at:number){
  d.path(`M ${x} ${y+80} Q ${x-3} ${y+44} ${x+14} ${y} M ${x+3} ${y+48} q -61 -49 -55 -8 q 21 26 55 8 q 35 -60 57 -25 q -2 27 -57 25 Z`,"good",green,at,420,4);
}

function evsArrow(d:Drawing,x1:number,y1:number,x2:number,y2:number,at:number){
  d.add({kind:"arrow",id:d.id("evsArrow"),x1,y1,x2,y2,stroke:"accent",width:6},at,450);
}

export const practicalScenes=["food_chain","plant_food","animal_food","plate","birdbath","pottery","kiln","paper_boat","tools","sort","compost","jar","less_food","wood","gate","texture","glass","classroom","metals"] as const;
type Scene=typeof practicalScenes[number];

export function drawEvsPractical(scene:Scene,d:Drawing){
  const {circle,path,rect,text,add,hide,id}=d;
  const title={
    food_chain:"A leaf feeds a caterpillar; a caterpillar feeds a bird",
    plant_food:"We eat different parts of plants",animal_food:"Some foods come from animals",
    plate:"Try several kinds of food together",birdbath:"Leave clean water in a shallow bowl",
    pottery:"Shape a pot from wet clay",kiln:"Dry pots are baked in a kiln",paper_boat:"Fold paper into a boat",
    tools:"Different work uses different tools",sort:"Keep wet waste and dry waste separate",
    compost:"Peels and leaves become compost",jar:"Give an old jar another use",less_food:"Take only what you can finish",
    wood:"Wood from trees can become furniture",gate:"Strong iron is useful for gates",
    texture:"Compare the surfaces of brick and glass",glass:"Look through a clear window",classroom:"Look closely at Khushi’s classroom",metals:"Find metal parts around the room",
  };
  text(450,59,title[scene],34);
  switch(scene){
    case "food_chain": {
      evsSprig(d,149,178,0.12);
      evsArrow(d,241,235,332,235,0.30);
      for(let i=0;i<6;i++) circle(365+28*i,220+7*Math.sin(i),17,i%2?"#8CBE6C":"#D5D779","good",0.36+i*0.035);
      circle(511,214,3,"#323F31","ink",0.55);
      evsArrow(d,548,235,628,235,0.57);
      evsBird(d,730,235,0.66);
      [["Leaf",149],["Caterpillar",450],["Bird",752]].forEach(([name,x],i)=>text(Number(x),353,String(name),27,0.41+i*0.15));
      text(450,442,"Arrows show where the food energy goes",27,0.83);
      return;
    }
    case "plant_food": {
      const labels=["Spinach leaves","Carrot root","Mango fruit","Dal seeds"];
      evsSprig(d,140,165,0.13);
      path("M 304 193 Q 337 168 367 199 Q 353 227 310 292 Q 292 266 304 193 Z","earth",orange,0.26);
      path("M 333 196 l -22 -45 m 24 40 l 10 -42 m -6 43 l 23 -36","good",undefined,0.3,420,7);
      path("M 529 179 Q 589 151 605 204 Q 620 258 561 278 Q 523 290 516 267 Q 541 237 523 215 Q 511 190 529 179 Z","earth","#F5BD65",0.43);
      path("M 555 180 q -25 -42 -47 -29 q 21 30 47 29","good",green,0.48);
      for(let i=0;i<8;i++) circle(727+(i%4)*19,220+Math.floor(i/4)*26,10,"#DFB26D","earth",0.59+i*0.025);
      labels.forEach((label,i)=>text(142+210*i,356,label,25,0.27+i*0.16));
      return;
    }
    case "animal_food": {
      path("M 124 169 H 193 V 199 Q 217 218 217 276 V 312 H 104 V 276 Q 104 220 124 199 Z","accent","#F7F4E8",0.14);
      path("M 413 305 C 354 293 392 170 431 185 C 477 175 504 294 458 303 Z","earth","#F6D7BA",0.35);
      rect(665,210,115,104,"#EFB747","earth",0.56);
      rect(675,179,95,31,"#CD8B41","earth",0.61);
      text(161,367,"Milk",29,0.26);text(435,367,"Egg",29,0.47);text(722,367,"Honey",29,0.73);
      return;
    }
    case "plate": case "less_food": {
      circle(441,257,155,"#D8E7F1","accent",0.10);
      circle(441,257,132,"#F5F4EB","#90AFC3",0.16);
      const limited=scene==="less_food";
      path("M 367 218 Q 377 168 431 180 Q 462 199 433 235 Q 375 254 367 218 Z","earth","#E2BA83",0.27);
      path("M 441 216 Q 494 175 531 222 Q 516 276 477 275 Q 442 267 441 216 Z","good",green,0.40);
      for(let i=0;i<(limited?3:7);i++) circle(384+i%4*20,279+Math.floor(i/4)*20,8,orange,"earth",0.5+i*0.025);
      if(!limited) circle(509,318,37,"#ECC571","earth",0.70);
      text(450,462,limited?"You can take a little more if you are still hungry":"Grain • vegetables • fruit • dal",28,0.81);
      return;
    }
    case "birdbath": {
      path("M 197 298 Q 442 258 695 298 Q 635 380 448 386 Q 268 377 197 298 Z","earth",clay,0.16);
      path("M 219 303 Q 457 273 672 303 Q 533 356 386 344 Q 288 338 219 303 Z","accent",blue,0.32);
      for(const [i,x] of [311,355,538].entries()) circle(x,304,15,tan,"earth",0.51+i*0.08);
      evsBird(d,538,262,0.66);
      text(450,449,"Fresh water and stones to perch on",27,0.76);
      return;
    }
    case "pottery": case "kiln": {
      if(scene==="kiln"){
        path("M 237 404 V 239 Q 237 121 450 121 Q 663 121 663 239 V 404 Z","earth","#C99675",0.10);
        path("M 342 402 V 262 Q 342 207 450 207 Q 558 207 558 262 V 402 Z","earth","#63463D",0.29);
        path("M 402 344 Q 380 321 400 296 L 492 296 Q 521 326 496 344 Z","warm",clay,0.42);
        for(let i=0;i<4;i++) path(`M ${383+40*i} 393 q -19 -19 5 -42 q 6 21 15 39 Z`,"warm",orange,0.54+i*0.07);
        text(450,458,"The pot becomes hard after firing",26,0.80);
        return;
      }
      path("M 191 331 Q 450 284 709 331 V 357 Q 450 406 191 357 Z","earth","#BDAE9A",0.14);
      const frames=["M 348 312 Q 355 271 446 264 Q 546 274 553 312 Z","M 357 312 Q 319 269 372 226 L 530 226 Q 576 275 541 312 Z","M 372 312 Q 303 244 379 213 L 405 170 H 497 L 522 213 Q 598 245 525 312 Z"];
      let previous: string | undefined;
      for(const [i,shape] of frames.entries()){
        const at=0.2+i*0.22;
        if(previous)hide(previous,at);
        previous=path(shape,"earth",clay,at);
      }
      path("M 404 169 Q 451 154 500 168 Q 460 185 404 169 Z","earth","#714B3F",0.64);
      text(450,441,"Wet clay rises into a hollow pot",28,0.75);
      return;
    }
    case "paper_boat": {
      for(const [i,x] of [135,387,652].entries()){
        const at=0.12+i*0.23;
        if(i===0) rect(x-65,188,130,160,"#F0DBAA","earth",at);
        if(i===1) path(`M ${x-76} 314 L ${x} 162 L ${x+76} 314 Z`,"earth","#F0DBAA",at);
        if(i===2){
          path(`M ${x-83} 280 L ${x+112} 280 L ${x+74} 332 H ${x-42} Z M ${x+26} 279 L ${x-1} 192 L ${x-53} 279 Z`,"accent","#F0DBAA",at);
          path(`M ${x-93} 352 q 44 -14 88 0 t 98 0 t 59 0`,"accent",undefined,at+0.12,440);
        }
        text(x,409,["Paper","Folded shape","Paper boat"][i]!,26,at+0.12);
      }
      return;
    }
    case "tools": {
      path("M 104 275 Q 220 238 335 275 Q 219 315 104 275 Z M 190 277 V 339 H 249 V 277","earth",clay,0.12);
      path("M 396 188 L 565 256 L 552 281 L 535 271 L 530 285 L 512 273 L 504 288 L 485 270 L 478 278 L 381 218 Z","accent","#C5D5DF",0.35);
      path("M 396 188 L 363 164 L 341 206 L 381 218 Z","earth",clay,0.37);
      path("M 623 282 L 771 179 Q 795 166 777 194 Z","ink","#CDD9E6",0.56);
      path("M 775 185 Q 847 246 757 307 Q 696 350 717 382","warm",undefined,0.67,780);
      text(216,415,"Potter’s wheel",25,0.25);text(466,415,"Carpenter’s saw",25,0.53);text(743,415,"Tailor’s needle",25,0.77);
      return;
    }
    case "sort": {
      rect(116,236,234,150,"#9FC6A0","good",0.14);rect(549,236,234,150,"#A0C7E6","accent",0.14);
      path("M 119 237 L 344 237 M 551 237 L 780 237","ink",undefined,0.15,290,9);
      const peel=path("M 396 164 Q 423 190 457 157 Q 456 204 394 199 Q 375 187 396 164 Z","earth","#F1C367",0.24);
      hide(peel,0.45);path("M 194 253 Q 210 283 263 261 Q 259 298 202 293 Q 177 282 194 253 Z","earth","#F1C367",0.45);
      const paper=rect(445,141,63,64,"#F6F1DE","accent",0.46);hide(paper,0.69);
      rect(632,257,69,58,"#F6F1DE","accent",0.69);
      text(233,435,"Wet: fruit peels",27,0.66);text(667,435,"Dry: paper",27,0.78);
      return;
    }
    case "compost": {
      for(const [i,x] of [188,450,707].entries()){
        const at=0.14+i*0.22;
        rect(x-76,277,152,83,i===1?"#886344":clay,"earth",at);
        if(i===0) path(`M ${x-49} 265 q 26 -52 65 -19 q -21 37 -65 19 Z M ${x+13} 246 q 51 33 57 -14 q 3 44 -57 37 Z`,"good",green,at+0.08);
        if(i===1) for(let n=0;n<7;n++) circle(x-57+19*n,296+(n%2)*22,4,tan,"earth",at+0.11);
        if(i===2) evsSprig(d,x,197,at+0.08);
        text(x,418,["Peels and leaves","Compost over time","Compost feeds soil"][i]!,25,at+0.13);
        if(i<2)evsArrow(d,x+83,313,x+168,313,at+0.13);
      }
      return;
    }
    case "jar": {
      for(const [i,x] of [262,645].entries()){
        rect(x-70,209,140,147,"#B9D6DF","accent",0.13+i*0.27);
        const rim=rect(x-55,186,110,26,"#D2B684","earth",0.16+i*0.27);
        if(i===1){
          hide(rim,0.66);
          for(let n=0;n<4;n++)path(`M ${x-43+26*n} 268 l ${(n-2)*10} -133`,"warm",undefined,0.54+n*0.055,490,11);
        }
        text(x,423,i?"Pencils in the old jar":"Empty jar",26,0.31+i*0.42);
      }
      evsArrow(d,361,284,526,284,0.38);
      return;
    }
    case "wood": {
      path("M 157 318 L 190 162 H 218 L 238 318 Z","earth",clay,0.15);
      circle(203,164,67,green,"good",0.16);
      evsArrow(d,299,258,397,258,0.38);
      path("M 421 229 h 63 v 106 h -63 Z M 430 229 v -41 h 45 v 41", "earth",tan,0.49);
      evsArrow(d,504,258,585,258,0.54);
      path("M 613 220 H 798 V 248 H 613 Z M 631 246 V 350 M 779 246 V 350","earth",tan,0.66,510,8);
      text(199,418,"Tree",24,0.24);text(451,418,"Wood",24,0.59);text(705,418,"Table",24,0.78);
      return;
    }
    case "gate": {
      rect(150,169,50,224,tan,"earth",0.14);rect(700,169,50,224,tan,"earth",0.14);
      for(let i=0;i<10;i++) path(`M ${224+50*i} 376 V ${214-i%5*7}`,"accent",undefined,0.24+0.049*i,650,11);
      path("M 207 261 H 691 M 207 361 H 691","accent",undefined,0.36,650,12);
      text(450,445,"Strong bars protect the entrance",27,0.81);
      return;
    }
    case "texture": {
      rect(134,197,240,143,"#CF896E","earth",0.14);
      for(let i=0;i<19;i++)circle(154+(i%7)*30,220+Math.floor(i/7)*40,3,"#784E40","earth",0.21+i*0.018);
      rect(521,176,240,168,"#BDE8ED","accent",0.53);
      path("M 548 285 L 621 194 M 583 299 L 635 232","accent",undefined,0.61,560,4);
      text(254,407,"Rough brick",28,0.56);text(641,407,"Smooth glass",28,0.76);
      return;
    }
    case "glass": {
      rect(238,131,420,259,"#DDEDF0","accent",0.14);
      path("M 264 363 Q 435 284 632 320 V 364 Z","good",green,0.28);
      path("M 347 324 L 370 212 H 392 L 401 324 Z","earth",clay,0.34);
      circle(382,209,47,green,"good",0.41);
      path("M 448 131 V 390 M 238 260 H 658","accent",undefined,0.54,910,9);
      path("M 495 199 L 549 155 M 539 220 L 603 168","accent",undefined,0.65,470);
      text(450,449,"We can see the tree through clear glass",28,0.80);
      return;
    }
    case "classroom": case "metals":{
      rect(61,123,776,271,"#E8D7BD","earth",0.11);
      rect(103,174,104,193,"#C99973","earth",0.23);
      rect(654,165,133,124,blue,"accent",0.33);
      rect(374,162,208,107,"#577D63","good",0.40);
      path("M 720 166 V 288 M 655 223 H 787","accent",undefined,0.42,450,5);
      path("M 414 304 H 633 V 326 H 414 Z M 427 325 V 378 M 617 326 V 378","earth",clay,0.51,490,6);
      path("M 273 319 H 361 V 334 H 273 Z M 275 334 V 375 M 354 330 V 374 M 273 320 V 264 H 350 V 320","earth",tan,0.61,540,5);
      if(scene==="metals"){
        rect(104,217,24,16,"#E3EBED","accent",0.64);
        rect(105,318,24,16,"#E3EBED","accent",0.68);
        rect(172,268,26,13,"#E3EBED","accent",0.73);
        path("M 199 269 L 283 228","accent",undefined,0.73,550);
        text(358,221,"Metal latch",23,0.81,"#25354C");
        text(450,461,"Hinges and latches are often metal",27,0.82);
      }else{
        for(const [i,[x,y,label]] of [[155,422,"Door"],[312,422,"Chair"],[487,120,"Board"],[523,422,"Table"],[723,329,"Window"]].entries()){
          text(Number(x),Number(y),String(label),22,0.61+i*0.05,i===4?"#24364A":"ink");
        }
      }
      return;
    }
  }
}
