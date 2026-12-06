import type { evsDrawing } from "./drawEvsNature.js";

type Board=ReturnType<typeof evsDrawing>;
const green="#83C28B", blue="#87C9ED", gold="#F2C777", brown="#BE8C66", pink="#DF8D85";

function child(d:Board,x:number,y:number,color:string,at:number,size=1){
  return [
    d.circle(x,y-66*size,19*size,"#D5A582","earth",at),
    d.path(`M ${x-20*size} ${y-44*size} h ${40*size} l ${6*size} ${54*size} h ${-52*size} Z`,"earth",color,at),
    d.path(`M ${x-12*size} ${y+10*size} v ${31*size} M ${x+12*size} ${y+10*size} v ${31*size} M ${x-18*size} ${y-35*size} l ${-22*size} ${26*size} M ${x+18*size} ${y-35*size} l ${22*size} ${26*size}`,"earth",undefined,at,0,6),
  ];
}
function book(d:Board,x:number,y:number,at:number){
  d.path(`M ${x} ${y+17} q -48 -32 -105 -15 v 92 q 65 -15 105 14 q 48 -29 105 -14 v -92 q -56 -17 -105 15 Z`,"accent","#F7EAC7",at);
  d.path(`M ${x} ${y+19} v 90 M ${x-84} ${y+35} q 38 -8 66 8 M ${x+18} ${y+43} q 28 -16 66 -8`,"earth",undefined,at+0.06,500);
}
function tree(d:Board,x:number,y:number,at:number){
  d.path(`M ${x-23} ${y+143} L ${x-12} ${y+28} h 24 l 12 115 Z`,"earth",brown,at);
  for(let i=0;i<3;i++)d.circle(x-47+i*47,y+Math.abs(i-1)*14,52,green,"good",at+0.07+i*0.045);
}
function hill(d:Board){
  d.path("M 32 340 Q 170 243 324 316 Q 605 215 868 329 V 402 H 32 Z","good","#C8E1AE",0.08);
}
function stream(d:Board){
  d.path("M 45 328 Q 226 275 407 324 Q 568 357 853 310 V 418 H 45 Z","accent",blue,0.12);
  d.path("M 73 370 Q 200 331 331 363 T 582 368 T 821 356","accent",undefined,0.30,880,4);
}
function bird(d:Board,x:number,y:number,at:number,color="#77889F"){
  return [
    d.path(`M ${x-49} ${y+15} q 11 -47 52 -36 q 28 -28 52 -15 l 20 12 l -20 8 q -13 35 -49 35 Z`,"earth",color,at),
    d.circle(x+43,y-25,4,"#192C38","ink",at),
  ];
}
function fruit(d:Board,x:number,y:number,fill:string,at:number){
  d.path(`M ${x-11} ${y-47} q 74 -30 76 38 q -5 47 -56 61 q -52 11 -42 -39 q 3 -38 22 -60 Z`,"earth",fill,at);
  d.path(`M ${x} ${y-56} q -32 -43 -57 -20 q 22 28 57 20`,"good",green,at+0.06);
}
function cart(d:Board,x:number,y:number,at:number){
  const ox=x+195;
  return [
    d.path(`M ${x-38} ${y-58} h 177 l -19 60 h -123 Z M ${x+116} ${y-18} h 114`,"earth",brown,at),
    d.circle(x+17,y+13,31,"#B98965","earth",at),d.circle(x+105,y+13,31,"#B98965","earth",at),
    d.path(`M ${ox-53} ${y-16} q -13 -55 45 -54 h 51 l 14 -22 q 19 7 14 38 q 10 42 -13 42 Z`,"earth","#E0C9AB",at),
    d.path(`M ${ox-34} ${y-12} v 42 M ${ox+40} ${y-12} v 42 M ${ox+56} ${y-88} q 6 -23 22 -23 M ${ox+71} ${y-91} q 16 -19 23 -12`,"earth",undefined,at,0,7),
  ];
}
function tv(d:Board){
  d.rect(218,124,463,252,"#526B83","ink",0.11);
  d.rect(240,144,419,204,"#D7ECF4","accent",0.18);
  d.path("M 358 379 L 335 414 M 537 378 L 558 414","accent",undefined,0.24,460,8);
}
function arrow(d:Board,x1:number,y1:number,x2:number,y2:number,at:number){
  d.add({kind:"arrow",id:d.id("tamilArrow"),x1,y1,x2,y2,stroke:"accent",width:6},at,460);
}

export const class3TamilScenes=[
  "cat_procession","cat_milk","crossing","ambulance","plastic","cloth_bag","bullock_cart","okra",
  "library","borrow","poem","share","fountain","pearl","owl","paper_box","falls","coracle","letter","learning",
  "dog_collar","wolf","deer_net","pond_friends","forest_desert","mango","salt","cotton","dosa_drum",
  "tv_weather","crow_nest","necklace","rain_fields","harvest","dry_river","spring","muthamizh","giraffe","bees","email","horses",
] as const;
type Scene=typeof class3TamilScenes[number];

export function drawClass3Tamil(scene:Scene,d:Board){
  const {path,circle,rect,text,add,hide,id}=d;
  const heading:Record<Scene,string>={
    cat_procession:"யானை மீது பூனைகளின் ஊர்வலம்",cat_milk:"பால் பானையைத் தேடிய பூனை",crossing:"சாலையைக் கடக்கக் கண்ணன் உதவினான்",ambulance:"உதவிக்கு வந்த அவசர ஊர்தி",
    plastic:"நெகிழிக் கழிவு நீர்வழியை அடைக்கும்",cloth_bag:"துணிப்பையை மீண்டும் பயன்படுத்தலாம்",bullock_cart:"மாட்டு வண்டிப் பயணம்",okra:"வெண்டைக்காய்க்குள் வெள்ளை விதைகள்",
    library:"நூலகத்தில் நூல்கள்",borrow:"நூலைப் பெற்றுப் படிப்போம்",poem:"தமிழ்ப் பாடலை வாசிப்போம்",share:"இருப்பதை மகிழ்ந்து பகிர்வோம்",
    fountain:"ஊற்றைப் போலத் தமிழ் பெருகும்",pearl:"முத்தைப் போலத் தமிழ் அருமையானது",owl:"இரவில் விழித்திருக்கும் ஆந்தை",paper_box:"பெரிய பெட்டி, குறைந்த எடை",
    falls:"காவிரி நீர் அருவியாய் விழுகிறது",coracle:"ஆற்றில் மிதக்கும் பரிசல்",letter:"பொன்வண்ணனுக்கு வந்த கடிதம்",learning:"எண்ணும் எழுத்தும் இரு கண்கள்",
    dog_collar:"நாயின் கழுத்தில் சங்கிலித் தடம்",wolf:"ஓநாய் காட்டிற்குத் திரும்பியது",deer_net:"வலையில் அகப்பட்ட மான்",pond_friends:"நண்பர்கள் குளத்தருகே",forest_desert:"மரங்களின் நிழலும் வெயிலும்",
    mango:"காயும் கனியும்",salt:"உப்பு நீரில் கரைகிறது",cotton:"பஞ்சு நீரை உறிஞ்சுகிறது",dosa_drum:"தோசை போயி மத்தளம் வந்தது",
    tv_weather:"தொலைக்காட்சியில் வானிலைச் செய்தி",crow_nest:"ஆலமரத்தில் காக்கையின் கூடு",necklace:"வளைக்குள் விழுந்த முத்துமாலை",rain_fields:"மழையால் பயிர்கள் செழிக்கின்றன",harvest:"மழைநீர் சேகரிப்பு",
    dry_river:"வெயிலில் வறண்ட ஆறு",spring:"மணலுக்கு அடியில் ஊற்று",muthamizh:"முத்தமிழ்",giraffe:"கிளையில் தொங்கும் கூடு",bees:"ஒன்றுகூடிய தேனீக்கள்",
    email:"விரைந்து செல்லும் மின்னஞ்சல்",horses:"குதிரைகளுக்கு இடைவெளி தேவை",
  };
  text(450,58,heading[scene],32);
  switch(scene){
    case "cat_procession": case "cat_milk":{
      hill(d);
      const cat=(x:number,y:number,at:number)=>{
        circle(x,y,29,brown,"earth",at);
        path(`M ${x-25} ${y-7} l -6 -33 l 22 16 m 18 0 l 24 -16 l -6 34`,"earth",brown,at);
        circle(x-9,y-2,3,"#2F2A27","ink",at);
        circle(x+9,y-2,3,"#2F2A27","ink",at);
      };
      if(scene==="cat_milk"){
        cat(317,253,0.20);
        path("M 290 292 Q 255 351 355 352 Q 374 322 345 293","earth",brown,0.32);
        path("M 480 257 H 631 Q 656 326 612 358 H 502 Q 458 319 480 257 Z","earth",brown,0.42);
        path("M 484 257 Q 555 235 627 258 Q 554 275 484 257 Z","earth","#FCF5D9",0.54);
        path("M 345 259 Q 419 290 487 266","warm",undefined,0.67,770,6);
      }else{
        path("M 225 282 Q 239 196 365 218 Q 458 190 537 239 Q 615 239 625 319 Q 634 349 665 342 L 665 360 Q 607 383 590 335 L 567 297 H 535 L 525 390 H 487 L 479 310 H 331 L 317 390 H 280 L 277 313 Z","earth","#A6ACB4",0.16);
        circle(551,267,25,"#B9B2B6","earth",0.28);
        rect(332,176,145,54,pink,"earth",0.34);
        cat(367,165,0.46);cat(441,165,0.56);
        for(let i=0;i<5;i++)path(`M ${664+i*21} ${188+i%2*24} l 9 -13 l 11 14`,"warm",undefined,0.66+i*.038,440);
      }
      return;
    }
    case "crossing": case "ambulance":{
      rect(53,252,792,103,"#79848E","accent",0.13);
      if(scene==="crossing"){
        for(let i=0;i<6;i++)rect(374,255+i*16,157,9,"#F6EDDF","ink",0.21+i*.045);
        let previous:string[]=[];
        for(let i=0;i<4;i++){
          const y=375-i*40,at=0.37+i*.13;
          previous.forEach(t=>hide(t,at));
          previous=[...child(d,419,y,blue,at,0.7),...child(d,471,y-5,gold,at,0.83),path(`M 445 ${y-4} L 442 ${y-5}`,"earth",undefined,at,0,8)];
        }
      }else{
        const parts=(x:number,at:number)=>[
          rect(x,224,190,87,"#F7E1CC","earth",at),rect(x+120,238,48,37,blue,"accent",at),
          circle(x+43,311,17,"#4E576B","ink",at),circle(x+154,311,17,"#4E576B","ink",at),
          path(`M ${x+41} 261 h 41 m -20 -21 v 42`,"warm",undefined,at,0,9),
        ];
        for(let i=0;i<5;i++){
          const at=.24+i*.12, targets=parts(130+i*101,at);
          if(i<4)targets.forEach(t=>hide(t,at+.12));
        }
      }
      return;
    }
    case "plastic": case "cloth_bag":{
      if(scene==="plastic"){
        stream(d);
        rect(454,245,277,81,"#A8B8C2","accent",0.23);
        for(let i=0;i<7;i++)path(`M ${476+i*35} 251 v 67`,"ink",undefined,0.26+i*.032,320,5);
        path("M 499 245 q 33 -84 58 -29 q 29 -24 59 29 q -54 27 -117 0 Z","warm",pink,0.53);
        path("M 253 289 Q 338 267 451 291","accent",undefined,0.66,720,7);
      }else{
        path("M 348 215 H 549 L 575 369 H 319 Z","earth","#E4C39A",0.23);
        path("M 380 216 Q 381 120 449 120 Q 508 120 519 215","earth",undefined,0.37,720,10);
        text(448,292,"துணிப்பை",29,0.61,"#493B2B");
        arrow(d,196,350,281,350,0.71);arrow(d,615,350,706,350,0.79);
      }
      return;
    }
    case "bullock_cart":{
      hill(d);
      for(let i=0;i<5;i++){
        const at=0.17+i*.14, targets=cart(d,102+i*91,323,at);
        if(i<4)targets.forEach(t=>hide(t,at+.14));
      }
      return;
    }
    case "okra":{
      path("M 159 319 Q 269 210 397 182 L 422 166 L 430 188 Q 339 304 159 319 Z","good",green,0.19);
      path("M 159 319 Q 293 284 401 192","good",undefined,0.37,750,6);
      path("M 632 160 L 687 199 L 672 270 L 602 270 L 580 199 Z","good","#C2D59A",0.53);
      for(let i=0;i<6;i++)circle(607+i%3*26,208+Math.floor(i/3)*27,7,"#FFF4CE","earth",0.60+i*.036);
      text(632,353,"விதைகள்",27,0.79);
      return;
    }
    case "library": case "borrow": case "poem": case "learning":{
      if(scene==="library"){
        rect(154,124,592,280,"#DFBF96","earth",0.12);
        for(let row=0;row<3;row++){
          const y=204+row*90;
          for(let i=0;i<11;i++)rect(187+47*i,y-61-(i%3)*5,29,61+i%3*5,[blue,pink,gold,green][i%4]!, "earth",0.18+row*.16+i*.025);
          path(`M 154 ${y} H 745`,"earth",undefined,0.26+row*.16,360,8);
        }
      }else if(scene==="borrow"){
        book(d,304,190,0.19);
        rect(553,187,160,111,"#E9C994","earth",0.43);
        text(633,236,"அட்டை",23,0.56,"#493B2B");
        arrow(d,416,334,566,334,0.63);
      }else{
        book(d,450,193,0.18);
        if(scene==="learning"){
          text(395,257,"எண்",24,0.43,"#473928");text(508,257,"எழுத்து",24,0.62,"#473928");
          text(450,416,"கல்வி கண் போன்றது",30,0.81);
        }else{
          path("M 350 387 H 548 M 368 422 H 534","accent",undefined,0.44,660,5);
        }
      }
      return;
    }
    case "share":{
      hill(d);
      child(d,282,293,blue,0.19);
      child(d,607,290,pink,0.31);
      path("M 357 360 Q 447 335 551 360 Q 534 388 453 393 Q 375 390 357 360 Z","earth",gold,0.36);
      for(let i=0;i<4;i++)circle(403+i*34,352,14,gold,"earth",0.46+i*.07);
      arrow(d,370,293,534,293,0.72);
      return;
    }
    case "fountain": case "pearl":{
      if(scene==="fountain"){
        path("M 154 300 Q 450 261 743 300 Q 685 411 451 418 Q 214 413 154 300 Z","accent",blue,0.15);
        for(let i=0;i<6;i++)path(`M 450 310 Q ${337+i*45} ${103+i%2*48} ${237+i*85} 296`,"accent",undefined,0.25+i*.072,940,6);
      }else{
        path("M 262 258 Q 305 113 451 147 Q 589 132 648 258 Q 617 360 454 380 Q 290 361 262 258 Z","earth","#E4AE91",0.20);
        path("M 262 258 Q 451 319 648 258","earth",undefined,0.34,810,7);
        circle(450,243,44,"#F7F3DF","accent",0.59);
        text(450,450,"நித்திலம் = முத்து",28,0.76);
      }
      return;
    }
    case "owl": case "crow_nest":{
      tree(d,341,180,0.14); tree(d,525,187,0.24);
      path("M 268 292 Q 472 217 673 284","earth",undefined,0.32,700,12);
      if(scene==="owl"){
        circle(672,132,29,"#F6E399","warm",0.24);
        path("M 469 249 Q 410 235 428 190 L 424 160 L 461 174 L 489 163 L 485 190 Q 517 223 469 249 Z","earth",brown,0.54);
        circle(446,200,13,"#F8D66F","earth",0.67);circle(474,200,13,"#F8D66F","earth",0.67);
        circle(447,200,4,"#273543","ink",0.74);circle(473,200,4,"#273543","ink",0.74);
      }else{
        path("M 444 261 H 548 Q 525 306 494 306 Q 462 308 444 261 Z","earth",brown,0.53);
        bird(d,439,241,0.68,"#75818D");
      }
      return;
    }
    case "paper_box":{
      for(let i=0;i<5;i++){
        const at=.19+i*.13,y=258-i*23,x=467-i*24;
        const targets=[
          ...child(d,471,344,blue,at,0.9),
          rect(x,y,202,111,"#E2BF90","earth",at),
          path(`M ${x} ${y} l 42 -38 h 199 l -39 38`,"earth","#F0D4AB",at),
          path(`M 448 314 L ${x+25} ${y+100} M 489 314 L ${x+145} ${y+100}`,"earth",undefined,at,0,5),
        ];
        if(i<4)targets.forEach(t=>hide(t,at+.13));
      }
      text(450,452,"காகிதப் பெட்டி",27,0.78);
      return;
    }
    case "falls": case "coracle":{
      hill(d);stream(d);
      if(scene==="falls"){
        path("M 202 177 H 633 V 303 H 202 Z","earth","#8E837C",0.17);
        path("M 327 171 H 529 Q 513 232 530 335 H 319 Q 337 254 327 171 Z","accent",blue,0.26);
        for(let i=0;i<3;i++)add({kind:"flow",id:id("tamilFalls"),x:351+i*72,y:172,len:161,spread:28,count:18,speed:2.7,size:6,color:"#E4F2F4"},0.32+i*.09);
        for(let i=0;i<5;i++)circle(328+i*52,332+(i%2)*10,17,"#E1EBEE","accent",0.56+i*.047);
      }else{
        for(let i=0;i<5;i++){
          const at=0.21+i*.13,x=205+i*99;
          const handle=path(`M ${x-71} 339 Q ${x} 312 ${x+71} 339 Q ${x+41} 391 ${x} 388 Q ${x-42} 391 ${x-71} 339 Z`,"earth",brown,at);
          if(i<4)hide(handle,at+.13);
        }
      }
      return;
    }
    case "letter": case "email":{
      const envelope=(x:number,y:number,at:number)=>[
        rect(x-61,y-39,122,78,"#F7E3BD","earth",at),
        path(`M ${x-60} ${y-36} L ${x} ${y+13} L ${x+60} ${y-36}`,"earth",undefined,at,0,4),
      ];
      if(scene==="letter"){
        child(d,228,324,blue,0.13);child(d,678,323,pink,0.26);
        for(let i=0;i<4;i++){
          const at=.36+i*.13,targets=envelope(335+i*72,252,at);
          if(i<3)targets.forEach(t=>hide(t,at+.13));
        }
      }else{
        for(const [x,at] of [[135,.12],[587,.24]]){
          rect(x!,168,171,130,"#C7DFEB","accent",at);
          path(`M ${x!-17} 299 H ${x!+189} l -25 25 h -157 Z`,"accent",blue,at);
        }
        for(let i=0;i<4;i++){
          const at=.37+i*.135,targets=envelope(292+i*103,234,at);
          if(i<3)targets.forEach(t=>hide(t,at+.135));
        }
        text(450,450,"மின்னஞ்சல்",31,0.78);
      }
      return;
    }
    case "dog_collar": case "wolf":{
      hill(d);
      for(let i=0;i<3;i++)tree(d,208+i*226,154+(i%2)*38,0.12+i*.09);
      const wolf=scene==="wolf";
      const animal=(x:number,at:number)=>[
        path(`M ${x-64} 348 Q ${x-67} 297 ${x+24} 305 l 26 -35 l 27 2 l 26 24 l -26 14 q -9 43 -140 38 Z`,"earth",wolf?"#929DA1":brown,at),
        path(`M ${x-42} 340 v 43 M ${x+45} 340 v 43 M ${x-60} 321 l -27 -23 m 138 -22 l 5 -24 l 14 22`,"earth",undefined,at,0,6),
        circle(x+76,285,4,"#233847","ink",at),
      ];
      for(let i=0;i<(wolf?5:1);i++){
        const at=.25+i*.13,x=293+i*83,targets=animal(x,at);
        if(wolf&&i<4)targets.forEach(t=>hide(t,at+.13));
      }
      if(!wolf){
        path("M 337 285 Q 346 317 371 328","warm",undefined,0.55,560,9);
        text(479,376,"சங்கிலித் தடம்",25,0.76);
      }
      return;
    }
    case "deer_net": case "pond_friends":{
      hill(d);tree(d,240,159,0.13);
      path("M 394 321 Q 586 264 793 324 Q 745 394 602 396 Q 448 386 394 321 Z","accent",blue,0.2);
      const deerX=scene==="deer_net"?459:640;
      path(`M ${deerX-65} 299 Q ${deerX-37} 254 ${deerX+26} 266 l 34 -53 l 35 7 l 26 20 l -38 14 l -25 52 Z`,"earth",brown,0.32);
      path(`M ${deerX-43} 298 v 43 M ${deerX+43} 298 v 43 M ${deerX+70} 219 l -9 -35 m 9 30 l 17 -34`,"earth",undefined,0.38,520,5);
      bird(d,300,190,0.46);
      if(scene==="deer_net"){
        for(let i=0;i<6;i++){
          path(`M ${363+i*30} 206 L ${418+i*32} 336 M ${412+i*29} 206 L ${365+i*31} 336`,"ink",undefined,.50+i*.032,520,3);
        }
      }else{
        circle(405,344,30,green,"good",0.63);circle(438,343,11,green,"earth",0.69);
        circle(497,380,13,brown,"earth",0.72);circle(509,370,7,brown,"earth",0.73);
      }
      return;
    }
    case "forest_desert":{
      rect(73,292,330,86,"#BDCD97","good",0.12);
      rect(502,292,325,86,"#E8BE82","earth",0.14);
      for(let i=0;i<3;i++)tree(d,157+82*i,207,0.20+i*.086);
      circle(651,181,53,"#F6CB68","warm",0.50);
      path("M 530 339 q 48 -30 109 0 t 138 0","earth",undefined,0.61,680,6);
      text(246,447,"காட்டில் நிழல்",27,0.73);text(659,447,"பாலைவனத்தில் வெயில்",26,0.81);
      return;
    }
    case "mango":{
      fruit(d,266,253,"#A3C480",0.19);fruit(d,595,253,gold,0.49);
      text(289,397,"முதிராத காய்",28,0.42);
      text(622,397,"பழுத்த கனி",28,0.71);
      return;
    }
    case "salt": case "cotton":{
      const salt=scene==="salt";
      rect(303,175,321,228,"#D9EDF4","accent",0.14);
      path("M 308 261 Q 462 244 619 265 V 396 H 308 Z","accent",blue,0.25);
      for(let i=0;i<7;i++){
        const at=.34+i*.05,x=394+(i%4)*45,y=196+i*22;
        const target=circle(x,y,salt?7:21,salt?"#F7F3D8":"#F2E5CA","earth",at);
        if(salt)hide(target,at+.23);
      }
      if(!salt)path("M 386 316 Q 447 248 531 308 Q 582 360 491 378 Q 382 393 386 316 Z","accent","#ABC9DA",0.7);
      text(450,464,salt?"கரைந்த உப்பு நீரில் கலந்திருக்கிறது":"ஈரமான பஞ்சு கனமாகிறது",27,0.8);
      return;
    }
    case "dosa_drum":{
      circle(257,248,91,"#E8BA85","earth",0.23);
      for(let i=0;i<10;i++)circle(211+i%5*22,226+Math.floor(i/5)*34,4,"#BE875E","earth",0.34+i*.026);
      arrow(d,366,252,523,252,0.55);
      path("M 548 201 H 726 L 686 323 H 589 Z","earth",brown,0.61);
      path("M 549 201 Q 635 159 727 201 Q 629 236 549 201 Z","earth",gold,0.66);
      for(let i=0;i<4;i++)path(`M ${574+i*42} 220 l 10 94`,"warm",undefined,0.68+i*.027,450,4);
      text(255,438,"தோசை",29,0.77);text(635,438,"மத்தளம்",29,0.82);
      return;
    }
    case "tv_weather":{
      tv(d);
      path("M 349 219 Q 309 187 365 177 Q 391 131 442 172 Q 489 155 521 183 Q 571 189 547 222 Z","accent","#ABBED3",0.35);
      add({kind:"flow",id:id("tamilWeather"),x:438,y:222,len:89,spread:150,count:18,size:5,speed:2.2,color:"#3E90B5"},0.53);
      text(450,455,"மழை எச்சரிக்கை",28,0.78);
      return;
    }
    case "necklace":{
      hill(d); tree(d,366,150,0.13);
      path("M 511 351 Q 575 242 667 351 Z","earth",brown,0.24);
      path("M 549 351 Q 570 292 626 351 Z","earth","#5B483A",0.34);
      bird(d,471,192,0.37);
      let prior:string[]=[];
      for(let f=0;f<4;f++){
        const at=.48+f*.10,x=528+f*16,y=200+f*44;
        prior.forEach(t=>hide(t,at));
        prior=Array.from({length:6},(_,i)=>circle(x+i*11,y+Math.sin(i*.63)*17,5,"#F5E8B8","earth",at+.01*i));
      }
      return;
    }
    case "harvest":{
      path("M 145 249 L 318 155 L 486 249 Z","earth",pink,0.12);
      rect(174,250,280,120,"#E3C9AA","earth",0.18);
      path("M 474 245 V 346 H 572","accent",undefined,0.25,670,11);
      rect(574,338,201,73,"#BC906C","earth",0.34);
      [361,382,400].forEach((y,i)=>path(`M 589 ${y} H 752`,i%2?"warm":"ink",undefined,0.43+i*.065,340,4));
      add({kind:"flow",id:id("tamilHarvest"),x:370,y:109,len:93,spread:180,count:19,size:5,speed:2.6,color:"#3883AC"},0.30);
      arrow(d,491,344,573,344,0.59);arrow(d,672,365,672,428,0.69);
      text(678,473,"நிலத்தடி நீர்",28,0.81);
      return;
    }
    case "rain_fields":{
      hill(d);
      path("M 231 171 Q 186 145 241 125 Q 274 75 322 114 Q 372 85 415 136 Q 448 138 433 174 Z","accent","#A2B7CE",0.17);
      add({kind:"flow",id:id("tamilFieldRain"),x:336,y:175,len:151,spread:194,count:20,size:5,speed:2.5,color:"#2F84AB"},0.31);
      rect(163,339,569,71,brown,"earth",0.30);
      for(let i=0;i<10;i++){
        const x=199+i*55,at=.47+i*.034;
        path(`M ${x} 373 q -9 -50 -3 -65 m 1 32 q -17 -27 -29 -25 q 12 20 29 25 q 25 -38 40 -28 q -10 22 -40 28`,"good",green,at,540,5);
      }
      text(450,465,"மழைநீர் விவசாயத்திற்கு உதவும்",28,0.83);
      return;
    }
    case "dry_river": case "spring":{
      circle(166,158,50,gold,"warm",0.13);
      path("M 48 328 Q 190 284 305 325 Q 496 385 865 320 V 418 H 48 Z","earth","#EAC596",0.25);
      for(let i=0;i<6;i++)path(`M ${115+i*128} 347 l 15 21 l -10 25 m 10 -24 l 21 -11`,"earth",undefined,0.35+i*.052,495,3);
      if(scene==="spring"){
        path("M 377 398 Q 411 341 439 376 Q 481 344 522 396 Z","accent",blue,0.62);
        add({kind:"flow",id:id("tamilSpring"),x:449,y:390,len:119,spread:64,count:15,size:5,speed:2.5,up:true,color:"#3B8DBA"},0.66);
      }
      return;
    }
    case "muthamizh":{
      book(d,189,198,0.19);
      path("M 440 278 V 183 L 511 168 V 244","accent",undefined,0.45,760,9);
      circle(421,279,23,pink,"accent",0.52);circle(492,247,23,pink,"accent",0.57);
      path("M 617 158 Q 689 193 762 158 Q 754 301 686 319 Q 625 294 617 158 Z","earth",gold,0.63);
      circle(662,221,7,"#463629","earth",0.68);circle(712,221,7,"#463629","earth",0.68);
      path("M 655 255 Q 688 288 720 255","earth",undefined,0.74,420);
      ["இயல்","இசை","நாடகம்"].forEach((label,i)=>text([189,455,688][i]!,431,label,31,.53+i*.13));
      return;
    }
    case "giraffe": case "bees":{
      hill(d);tree(d,364,176,.11);
      path("M 354 217 Q 445 158 570 209","earth",undefined,0.19,600,10);
      path("M 617 305 L 650 174 L 661 137 L 719 143 L 720 165 L 688 176 L 676 303 Q 724 343 651 364 L 603 360 L 589 397 H 572 L 582 346 Q 564 314 617 305 Z","earth",gold,0.24);
      for(let i=0;i<6;i++)circle(628+i%2*25,307-Math.floor(i/2)*54,9,brown,"earth",0.36+i*.041);
      let prev: string[]=[];
      for(let i=0;i<4;i++){
        const at=.47+i*.10,x=446+[0,21,-16,0][i]!;
        prev.forEach(t=>hide(t,at));
        prev=[path(`M ${x} 207 Q ${x-32} 253 ${x-8} 284 Q ${x+26} 299 ${x+42} 264 Q ${x+28} 231 ${x} 207 Z`,"earth",brown,at),circle(x+15,269,8,"#493828","ink",at+.03)];
      }
      if(scene==="bees"){
        for(let i=0;i<8;i++){
          const x=525+i%4*43,y=221+Math.floor(i/4)*49,at=.54+i*.042;
          circle(x,y,10,gold,"earth",at);
          path(`M ${x-3} ${y-10} v 19 M ${x+3} ${y-11} v 19`,"earth",undefined,at+.04,370,3);
          path(`M ${x-5} ${y-9} q -20 -29 10 -11 q 13 -18 12 -2 l -9 14`,"accent",blue,at+.05);
        }
      }
      return;
    }
    case "horses":{
      hill(d);
      for(let i=0;i<2;i++){
        const x=229+i*405,at=.2+i*.20;
        path(`M ${x-65} 287 Q ${x-20} 243 ${x+34} 267 l 40 -64 l 36 14 l 22 34 l -42 12 l -31 53 H ${x-65} Z`,"earth",i?brown:"#DCA981",at);
        path(`M ${x-43} 312 v 71 M ${x+47} 311 v 71 M ${x-64} 284 l -34 45`,"earth",undefined,at+.04,450,8);
        circle(x+101,230,4,"#313941","ink",at+.10);
      }
      arrow(d,418,350,348,350,0.58);arrow(d,501,350,572,350,0.66);
      text(450,447,"பாதுகாப்பான இடைவெளி",29,0.78);
      return;
    }
  }
}
