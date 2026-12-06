import type { evsDrawing } from "./drawEvsNature.js";
import {evsBird,evsSprig} from "./drawEvsPractical.js";

type Drawing=ReturnType<typeof evsDrawing>;
const gold="#F1CB77", blue="#8EC4F2", green="#9DCD9F", red="#D9897B", brown="#CA9875";

function person(d:Drawing,x:number,y:number,scale:number,tint:string,at:number,arm=0){
  d.circle(x,y-50*scale,18*scale,"#D6A57F","earth",at);
  d.path(`M ${x-18*scale} ${y-29*scale} Q ${x} ${y-42*scale} ${x+18*scale} ${y-29*scale} L ${x+24*scale} ${y+19*scale} H ${x-24*scale} Z`,"earth",tint,at);
  d.path(`M ${x-12*scale} ${y+19*scale} v ${28*scale} M ${x+12*scale} ${y+19*scale} v ${28*scale} M ${x-18*scale} ${y-22*scale} l ${-18*scale} ${(19-arm)*scale} M ${x+18*scale} ${y-22*scale} l ${18*scale} ${(19-arm)*scale}`,"earth",undefined,at,0,5);
}

function house(d:Drawing,x:number,y:number,at:number,canopy=false){
  d.path(`M ${x-140} ${y+40} L ${x} ${y-45} L ${x+140} ${y+40} Z`,"earth",red,at);
  if(canopy){
    d.path(`M ${x-114} ${y+39} V ${y+160} M ${x+114} ${y+39} V ${y+160}`,"earth",undefined,at+0.04,440,7);
  }else{
    d.rect(x-107,y+40,214,120,"#E7CCAC","earth",at+0.04);
    d.rect(x-20,y+93,40,67,brown,"earth",at+0.07);
    d.rect(x-76,y+68,34,36,blue,"earth",at+0.07);
    d.rect(x+42,y+68,34,36,blue,"earth",at+0.07);
  }
}

function stall(d:Drawing,x:number,y:number,color:string,at:number){
  d.rect(x-103,y+13,206,144,"#E5CCA9","earth",at);
  d.path(`M ${x-112} ${y+17} L ${x-86} ${y-39} H ${x+86} L ${x+112} ${y+17} Z`,"earth",color,at+0.07);
  d.rect(x-86,y+48,172,52,"#A48373","earth",at+0.12);
}

export const communityScenes=["rangoli","dishes","spring","diwali","festivals","welcome","siblings","families","rain_song","neighbours","bus","crowd","fair","stalls","feelings","wash","sleep","routine","run","wild_home","zebra","park"] as const;
type Scene=typeof communityScenes[number];

export function drawEvsCommunity(scene:Scene,d:Drawing){
  const {circle,path,rect,text,add,hide,id}=d;
  const title={
    rangoli:"Draw a rangoli to welcome guests",dishes:"Festival foods can differ from place to place",spring:"Spring brings tulips in Kashmir",
    diwali:"Lamps at Diwali",festivals:"Many festivals bring people together",welcome:"Welcome to Bela’s home",siblings:"Bela, Banku and Bishu",families:"Families come in different sizes",
    rain_song:"Bela’s family gathers under shelter",neighbours:"Neighbours live near one another",
    bus:"Travelling by bus",crowd:"Stay close to a grown-up in a crowd",fair:"Games, rides and food at the mela",
    stalls:"Explore the stalls at a mela",feelings:"Notice and name your feelings",wash:"Wash hands with soap and water",
    sleep:"Give your body time to rest",routine:"A day includes time to play and rest",run:"Shirin practises running",
    wild_home:"Other living things may visit our homes",zebra:"Look both ways before crossing",park:"Keep our park clean",
  };
  text(450,58,title[scene],35);
  switch(scene){
    case "rangoli": {
      const x=450,y=246;
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        const polar=(r:number,offset=0)=>`${x+Math.cos(a+offset)*r} ${y+Math.sin(a+offset)*r}`;
        path(`M ${x} ${y} Q ${polar(95,-0.35)} ${polar(152)} Q ${polar(95,0.35)} ${x} ${y} Z`,"earth",[red,gold,blue,green][i%4]!,0.13+i*0.063);
        const [cx,cy]=polar(182).split(" ").map(Number);
        circle(cx!,cy!,6,red,"warm",0.46+i*0.043);
      }
      circle(x,y,25,gold,"earth",0.79);
      return;
    }
    case "dishes": {
      const labels=["Haakh and rice","Laddoos","Sweet pongal"];
      for(const [i,x] of [184,450,716].entries()){
        const at=0.14+i*0.23;
        circle(x,246,88,"#DEEDF4","accent",at);
        if(i===0){path(`M ${x-59} 263 Q ${x-79} 203 ${x-4} 203 Q ${x+12} 267 ${x-59} 263 Z`,"good",green,at+0.08);circle(x+31,244,33,"#F9F3DF","earth",at+0.12);}
        if(i===1)for(let n=0;n<3;n++)circle(x-31+n*32,254-(n%2)*38,24,gold,"earth",at+0.08+n*0.045);
        if(i===2){path(`M ${x-64} 233 H ${x+64} Q ${x+52} 296 ${x} 296 Q ${x-52} 296 ${x-64} 233 Z`,"earth",brown,at+0.08);path(`M ${x-59} 233 Q ${x-7} 189 ${x+59} 233 Z`,"earth",gold,at+0.14);}
        text(x,400,labels[i]!,26,at+0.16);
      }
      return;
    }
    case "spring": {
      path("M 45 308 L 213 109 L 340 259 L 523 126 L 745 314 Z","accent","#CBDCE8",0.08);
      path("M 42 302 Q 268 260 456 319 Q 681 249 853 313 V 422 H 42 Z","good","#C7E1B1",0.13);
      for(let i=0;i<9;i++){
        const x=114+i*82, y=278+(i%3)*27,at=0.20+i*0.051;
        path(`M ${x} ${y+63} q -2 -28 3 -54 m -3 48 q -19 -32 -35 -26 q 3 22 35 26`,"good",green,at,420);
        path(`M ${x-23} ${y-24} l 10 11 l 12 -20 l 11 16 l 16 -9 q -2 36 -24 36 q -20 1 -25 -34 Z`,"earth",[red,gold,"#AD8AB9"][i%3]!,at+0.06);
      }
      text(450,466,"Tulips bloom in spring",28,0.78);
      return;
    }
    case "diwali": {
      for(const [i,x] of [246,450,654].entries()){
        const at=0.13+i*0.20;
        path(`M ${x-61} 276 H ${x+63} Q ${x+38} 335 ${x} 330 Q ${x-44} 327 ${x-61} 276 Z`,"earth",brown,at);
        path(`M ${x} 274 q -40 -39 6 -88 q -3 20 19 47 q 15 26 -25 41 Z`,"warm",gold,at+0.13);
      }
      text(450,420,"Clay lamps light up homes",29,0.76);
      return;
    }
    case "festivals": {
      path("M 104 145 Q 445 230 797 145","earth",undefined,0.10,550,6);
      for(let i=0;i<9;i++){
        const x=166+71*i,y=155+35*Math.sin(Math.PI*i/8);
        path(`M ${x} ${y} h 47 l -24 49 Z`,"earth",[red,gold,green,blue][i%4]!,0.16+0.052*i);
      }
      person(d,303,324,0.88,blue,0.48,18);
      person(d,449,324,0.88,green,0.58,18);
      person(d,589,324,0.88,red,0.67,18);
      text(450,450,"India celebrates many different traditions",27,0.77);
      return;
    }
    case "welcome": {
      house(d,450,173,0.1);
      person(d,450,338,0.84,green,0.46);
      path("M 417 321 L 450 313 L 481 321 M 450 313 v -13","earth",undefined,0.67,520,5);
      text(450,440,"Namaste!",30,0.81);
      return;
    }
    case "siblings":{
      house(d,450,167,0.09);
      person(d,319,331,1.06,blue,0.34);
      person(d,450,337,0.90,green,0.48);
      person(d,581,351,0.75,red,0.63);
      for(const [i,name] of ["Banku","Bela","Bishu"].entries()) text(319+131*i,438,name,25,0.59+i*0.1);
      return;
    }
    case "families":{
      house(d,246,175,0.09);
      house(d,654,175,0.16);
      [174,240,307].forEach((x,i)=>person(d,x,356,i===2?0.67:0.87,[blue,red,green][i]!,0.28+0.06*i));
      [504,564,627,691,749,804].forEach((x,i)=>person(d,x,355,i>=4?0.63:0.8,[blue,red,green,gold][i%4]!,0.46+0.054*i));
      text(246,460,"A few members",26,0.75);text(654,460,"Many members",26,0.79);
      return;
    }
    case "rain_song":{
      house(d,450,194,0.1,true);
      [378,450,522].forEach((x,i)=>person(d,x,302,0.75,[red,green,blue][i]!,0.26+0.09*i));
      [190,728].forEach((x,i)=>add({kind:"flow",id:id("evsGardenRain"),x,y:157,len:210,spread:100,count:20,size:4,speed:2.8,color:"#4B94C1"},0.29+i*0.06));
      path("M 106 365 q 81 -22 160 0 M 639 371 q 87 -21 164 0","accent",undefined,0.48,700,5);
      text(450,443,"Sing and play together while it rains",27,0.75);
      return;
    }
    case "neighbours": case "wild_home":{
      house(d,242,176,0.12);
      if(scene==="neighbours") {
        house(d,658,176,0.20);
        path("M 262 335 Q 447 416 638 335","#AC9270",undefined,0.39,790,10);
        person(d,380,354,0.78,blue,0.52,18);
        person(d,522,355,0.79,red,0.67,18);
        text(450,445,"We can greet and help our neighbours",27,0.80);
      }else{
        evsSprig(d,653,251,0.34);
        evsBird(d,631,234,0.56);
        text(562,445,"Observe visiting animals gently",27,0.76);
      }
      return;
    }
    case "bus":{
      path("M 55 338 H 846 M 55 390 H 845","accent",undefined,0.05,470,6);
      path("M 45 246 Q 154 122 253 239 Q 389 145 510 256 Q 611 171 845 254 V 299 H 45 Z","good","#C5DCA9",0.12);
      const frames:number[]=[98,215,337,459,574];
      let prev:string[]=[];
      for(const [i,x] of frames.entries()){
        const at=0.22+0.14*i;
        prev.forEach(target=>hide(target,at));
        prev=[rect(x,252,193,86,"#E0B26B","earth",at)];
        for(let n=0;n<4;n++) prev.push(rect(x+13+42*n,264,33,28,blue,"earth",at));
        prev.push(circle(x+44,338,18,"#526371","earth",at),circle(x+155,338,18,"#526371","earth",at));
      }
      return;
    }
    case "crowd": {
      for(const [i,[x,y]] of [[136,239],[230,221],[668,226],[749,255],[820,280]].entries()) person(d,x!,y!,0.65,blue,0.12+i*0.07);
      person(d,387,289,1.16,red,0.48);
      person(d,468,307,0.79,green,0.58);
      path("M 426 286 Q 435 298 440 298","earth",undefined,0.69,560,6);
      text(450,436,"Keep holding your grown-up’s hand",28,0.77);
      return;
    }
    case "fair": case "stalls": {
      stall(d,226,264,red,0.15);
      stall(d,674,264,green,0.27);
      const rides=scene==="fair";
      if(rides){
        circle(448,192,94,"#DCEAF2","accent",0.17);
        path("M 392 364 L 448 192 L 504 364 Z","accent",undefined,0.25,640,7);
        const spin: string[][]=[];
        for(let f=0;f<5;f++){
          const at=0.30+0.12*f;
          if(f) for(const target of spin[f-1]!) hide(target,at);
          spin.push([]);
          for(let i=0;i<6;i++){
            const a=(i+f/5)*Math.PI/3, x=448+94*Math.cos(a),y=192+94*Math.sin(a);
            spin[f]!.push(path(`M 448 192 L ${x} ${y}`,"warm",undefined,at),circle(x,y,13,[red,gold,blue][i%3]!,"earth",at));
          }
        }
      }else{
        for(let i=0;i<4;i++) circle(175+i*33,328,12,[red,gold,blue,green][i]!,"earth",0.40+i*0.06);
        for(let i=0;i<4;i++) circle(624+i*33,328,10,gold,"earth",0.57+i*0.05);
      }
      text(226,456,rides?"Games":"Toy stall",26,0.68);text(674,456,rides?"Food stalls":"Sweet stall",26,0.78);
      return;
    }
    case "feelings": {
      const marks=["Q 0 84 39 48","Q 0 14 39 48","L 37 43","Q 0 18 39 48 Q 0 68 -37 48"];
      for(const [i,x] of [153,351,549,747].entries()){
        const at=0.15+i*0.17;
        circle(x,235,66,gold,"earth",at);
        circle(x-19,221,5,"#332C26","ink",at+0.04);circle(x+19,221,5,"#332C26","ink",at+0.04);
        path(`M -37 48 ${marks[i]}`.replace(/(-?\d+) (-?\d+)/g,(_,a,b)=>`${x+Number(a)*0.64} ${223+Number(b)*0.64}`),"earth",undefined,at+0.08,440);
        text(x,354,["Happy","Sad","Angry","Scared"][i]!,27,at+0.12);
      }
      return;
    }
    case "wash": {
      path("M 270 158 L 270 108 H 463 Q 527 109 527 180 H 478 V 164 H 323 V 190 H 270 Z","accent","#BDD6E1",0.13);
      path("M 342 107 V 83 H 405 V 107","accent","#BDD6E1",0.17);
      add({kind:"flow",id:id("evsWash"),x:501,y:178,len:153,spread:43,count:20,size:5,speed:2.9,color:"#4B94C1"},0.24);
      path("M 245 351 Q 289 284 353 257 Q 373 248 394 264 L 455 272 Q 479 289 459 301 L 402 299 L 441 322 Q 455 342 416 341 L 337 319 L 285 378 Z","earth","#DDB28F",0.36);
      path("M 648 350 Q 598 281 552 270 Q 528 255 512 270 L 456 284 Q 438 298 460 311 L 511 302 L 472 326 Q 465 344 500 345 L 554 327 L 602 383 Z","earth","#DDB28F",0.46);
      for(let i=0;i<11;i++) circle(392+i%6*22,281-(i%3)*24,7+(i%3)*3,"#E3F4F8","accent",0.52+i*0.025);
      text(450,446,"Soap, rub and rinse well",29,0.81);
      return;
    }
    case "sleep": case "routine": {
      if(scene==="routine") circle(247,185,51,gold,"warm",0.17);
      path("M 645 124 Q 603 179 667 229 Q 599 255 571 201 Q 547 133 645 124 Z","accent","#E8D68B",0.43);
      rect(280,296,348,57,blue,"accent",0.56);
      rect(280,255,95,50,"#E8E2D1","earth",0.62);
      path("M 283 254 V 387 M 628 288 V 387","earth",undefined,0.60,390,8);
      if(scene==="routine")path("M 303 201 C 408 156 491 148 549 174","accent",undefined,0.35,600);
      text(450,449,scene==="routine"?"Active during the day • rest at night":"Make time for a full night’s sleep",27,0.78);
      return;
    }
    case "run":{
      path("M 49 284 H 855 M 49 374 H 855","warm",undefined,0.10,600,8);
      for(let i=0;i<7;i++) path(`M ${124+i*107} 329 h 44`, "accent",undefined,0.16+i*0.035,200);
      let previous: string[]=[];
      for(let i=0;i<6;i++){
        const at=0.18+i*0.12,x=126+i*107,sign=i%2?1:-1;
        previous.forEach(target=>hide(target,at));
        previous=[
          circle(x+13,222,15,"#D6A57F","earth",at),
          path(`M ${x+13} 241 l -21 43 l 45 ${sign*14} M ${x+1} 257 l ${sign*31} 8 M ${x-8} 284 l ${-sign*26} 30 l -22 17`,"earth",undefined,at,0,8),
          path(`M ${x+13} 240 l -21 44`,"warm",undefined,at,0,16),
        ];
      }
      return;
    }
    case "park":{
      path("M 45 248 Q 262 180 451 240 Q 586 200 852 243 V 403 H 45 Z","good","#CEE2B6",0.09);
      rect(632,260,128,96,blue,"accent",0.35);
      path("M 624 259 H 768","accent",undefined,0.41,390,9);
      const litter=rect(318,343,38,26,"#E7E0C9","earth",0.19);hide(litter,0.69);
      person(d,288,293,0.79,red,0.25,12);
      path("M 363 351 Q 486 261 657 261","accent",undefined,0.46,720,5);
      text(450,445,"Pick up paper and place it in the bin",27,0.76);
      return;
    }
    case "zebra": {
      rect(97,191,706,154,"#77818C","accent",0.13);
      for(let i=0;i<6;i++)rect(349,201+i*23,200,14,"#FFFAEB","ink",0.24+i*0.045);
      person(d,449,401,0.65,green,0.47);
      add({kind:"arrow",id:id("evsLook"),x1:398,y1:383,x2:268,y2:383,stroke:"accent",width:5},0.55,470);
      add({kind:"arrow",id:id("evsLook"),x1:497,y1:383,x2:627,y2:383,stroke:"accent",width:5},0.66,470);
      return;
    }
  }
}
