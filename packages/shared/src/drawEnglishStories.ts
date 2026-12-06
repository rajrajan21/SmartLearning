import type { evsDrawing } from "./drawEvsNature.js";

type Board = ReturnType<typeof evsDrawing>;
const green="#8CC392", blue="#84BEEC", ochre="#E9AA62", brick="#D88D7C", purple="#B698D6";

function child(d:Board,x:number,y:number,color:string,at:number,size=1){
  const a=d.circle(x,y-57*size,19*size,"#DAAE8B","earth",at);
  const b=d.path(`M ${x-18*size} ${y-37*size} h ${36*size} l ${6*size} ${45*size} h ${-48*size} Z`,"earth",color,at);
  const c=d.path(`M ${x-11*size} ${y+8*size} v ${32*size} M ${x+11*size} ${y+8*size} v ${32*size} M ${x-17*size} ${y-27*size} l ${-20*size} ${22*size} M ${x+17*size} ${y-27*size} l ${20*size} ${22*size}`,"earth",undefined,at,0,6);
  return [a,b,c];
}
function dog(d:Board,x:number,y:number,at:number,size=1){
  const t=(a:number,b:number)=>`${x+a*size} ${y+b*size}`;
  const body=d.path(`M ${t(-53,0)} Q ${t(-58,-32)} ${t(6,-27)} L ${t(25,-52)} L ${t(51,-47)} L ${t(60,-30)} L ${t(41,-21)} Q ${t(30,14)} ${t(-53,0)} Z`,"earth","#D6A46F",at);
  const legs=d.path(`M ${t(-39,1)} L ${t(-40,20)} M ${t(21,0)} L ${t(26,20)} M ${t(-50,-10)} Q ${t(-75,-14)} ${t(-80,-37)}`,"earth",undefined,at,0,6);
  const ear=d.path(`M ${t(27,-48)} Q ${t(7,-48)} ${t(20,-14)} Q ${t(33,-20)} ${t(35,-44)} Z`,"earth","#95684B",at);
  const eye=d.circle(x+44*size,y-39*size,3*size,"#29323C","ink",at);
  return [body,legs,ear,eye];
}
function hills(d:Board,y=353){
  d.path(`M 28 ${y-16} Q 172 ${y-114} 312 ${y-40} Q 549 ${y-143} 874 ${y-29} V ${y+69} H 28 Z`,"good","#CBE2AC",0.1);
}
function star(d:Board,x:number,y:number,r:number,at:number){
  const points=Array.from({length:10},(_,i)=>{
    const a=-Math.PI/2+i*Math.PI/5, len=i%2?r*.42:r;
    return [x+Math.cos(a)*len,y+Math.sin(a)*len] as [number,number];
  });
  return d.add({kind:"poly",id:d.id("englishStar"),points,fill:"#F7D372",stroke:"warm",width:3},at);
}
function boat(d:Board,x:number,y:number,at:number,tipped=false){
  if(tipped) return d.path(`M ${x-53} ${y-23} L ${x+53} ${y+17} L ${x+9} ${y+27} L ${x-41} ${y+4} Z M ${x-4} ${y-4} L ${x+22} ${y-42} L ${x+34} ${y+11} Z`,"earth","#F1C77F",at);
  return d.path(`M ${x-53} ${y} H ${x+58} L ${x+24} ${y+30} H ${x-27} Z M ${x-30} ${y} L ${x+4} ${y-46} L ${x+23} ${y} Z`,"earth","#F1C77F",at);
}

export const englishStoryScenes=["badal_home","rani_home","puppy","pit","rescue","shape_friends","shape_together","star_count","moon_shapes","sunrise","sunset","earth_turn","landing","rocket","crayons","red_ball","garden_open","garden_ball","kite","stream","tipped_boats","market","toy_window","toy_train","madhu_share","madhu_wish","madhu_water","fruit_basket","laddoo_grows","laddoo_splash","punctuation","question","noun","compound"] as const;
type Scene=typeof englishStoryScenes[number];

export function drawEnglishStory(scene:Scene,d:Board){
  const {circle,path,text,rect,hide,add,id}=d;
  const titles={
    badal_home:"Badal and his mother",rani_home:"Rani’s village",garden_open:"Out in the Garden",market:"A busy holiday market",
    puppy:"Badal finds Moti",pit:"Badal is stuck in the pit",rescue:"Moti helps the neighbours find Badal",
    shape_friends:"The four friends each have a shape",shape_together:"The shapes can make a picture together",
    star_count:"Chanda Mama counts the stars",moon_shapes:"The Moon can look different on different nights",
    sunrise:"The Sun peeps above the hill",sunset:"The Sun seems to sink behind the hill",earth_turn:"Day and night as Earth turns",
    landing:"A machine lands on the Moon",rocket:"From Earth towards the Moon",crayons:"Sharing brings the crayons together",
    red_ball:"A big red ball",garden_ball:"Bounce, throw and catch",kite:"Tug, pull and fly a kite",
    stream:"Meena floats a paper boat",tipped_boats:"The boats tip in the stream",toy_window:"A window full of toys",toy_train:"A child chooses the toy train",
    madhu_share:"Madhu shares his lunch",madhu_wish:"Madhu wishes for food",madhu_water:"Madhu asks for water",
    fruit_basket:"A basket of grapes for the king",laddoo_grows:"Imagine one big laddoo",laddoo_splash:"One big splish-splash!",
    punctuation:"Start with a capital letter. End with a full stop.",question:"A question ends with a question mark",
    noun:"Naming words in a sentence",compound:"Join two words to make a new word",
  };
  text(450,54,titles[scene],35);
  switch(scene){
    case "badal_home": case "rani_home":{
      hills(d,316);
      for(let i=0;i<3;i++){
        const at=0.18+i*.11,x=203+i*231,y=236+(i%2)*20;
        rect(x-83,y,166,93,"#E7C79E","earth",at);
        path(`M ${x-100} ${y+2} L ${x} ${y-76} L ${x+100} ${y+2} Z`,"earth",brick,at+0.04);
        rect(x-17,y+46,34,47,"#BB8C6B","earth",at+0.08);
      }
      path("M 432 349 Q 506 405 716 425","earth",undefined,0.46,660,7);
      child(d,478,365,blue,0.61,0.8);
      if(scene==="badal_home") child(d,543,350,purple,0.72,1);
      return;
    }
    case "garden_open":{
      hills(d,326);
      for(let i=0;i<7;i++){
        const x=140+i*103,y=325+i%3*30,at=0.19+i*.069;
        path(`M ${x} ${y+48} v -45`,"good",undefined,at,420,5);
        circle(x,y,16,i%2?brick:ochre,"warm",at+0.08);
      }
      text(450,457,"Listen to the poem and picture the garden",26,0.76);
      return;
    }
    case "market":{
      for(let i=0;i<3;i++){
        const x=190+i*256,at=0.12+i*.13;
        rect(x-93,193,185,159,"#E1C3A2","earth",at);
        path(`M ${x-106} 201 l 31 -61 h 149 l 32 61 Z`,"earth",[brick,green,purple][i]!,at+0.04);
        rect(x-60,228,120,55,blue,"earth",at+0.09);
      }
      [131,275,395,520,651,784].forEach((x,i)=>child(d,x,354+i%2*20,[blue,brick,green][i%3]!,0.39+i*.071,0.77));
      return;
    }
    case "puppy": case "pit": case "rescue":{
      hills(d,343);
      if(scene==="puppy"){
        dog(d,628,335,0.15,0.8);
        for(let i=0;i<4;i++){
          const at=0.26+i*.13,x=196+i*77;
          const next=child(d,x,308,blue,at,1);
          if(i<3) next.forEach(target=>hide(target,at+.13));
        }
        path("M 683 260 l 19 -13 m -11 33 l 23 -6","accent",undefined,0.66,440);
        text(450,460,"He stops to help the cold puppy",26,0.78);
      }else{
        path("M 300 329 Q 301 406 380 449 H 546 Q 590 407 611 329 Z","earth","#C69573",0.13);
        if(scene==="pit"){
          text(245,288,"Muddy lane",24,0.23);
          add({kind:"flow",id:id("englishRain"),x:406,y:98,len:205,spread:160,count:19,size:5,speed:2.1,color:"#4B98CB"},0.20);
          child(d,452,399,blue,0.40,0.64);
        }else{
          dog(d,243,311,0.24,0.8);
          path("M 220 240 l -24 -15 m 66 4 l 5 -21","warm",undefined,0.38,480);
          child(d,678,290,brick,0.51,0.83);
          path("M 657 274 C 573 254 553 353 461 363","earth",undefined,0.57,650,6);
          for(let i=0;i<4;i++){
            const at=0.60+i*.088;
            const next=child(d,454+i*22,396-i*23,blue,at,0.64);
            if(i<3)next.forEach(target=>hide(target,at+.088));
          }
        }
      }
      return;
    }
    case "shape_friends": case "shape_together":{
      const together=scene==="shape_together";
      if(together){
        rect(362,224,175,175,"#F5D7A4","earth",0.38);
        path("M 335 224 L 449 115 L 565 224 Z","earth",brick,0.20);
        rect(418,277,64,122,blue,"accent",0.58);
        circle(690,133,41,"#F9CF70","warm",0.68);
        star(d,205,146,38,0.76);
        text(450,459,"Triangle roof • square wall • rectangle door • circle Sun",25,0.84);
      }else{
        circle(157,244,60,blue,"accent",0.14);
        rect(296,185,113,113,green,"good",0.29);
        path("M 546 176 L 481 301 H 610 Z","warm",ochre,0.45);
        rect(667,204,158,91,purple,"accent",0.61);
        ["Circle","Square","Triangle","Rectangle"].forEach((label,i)=>text([157,351,546,746][i]!,360,label,26,0.28+i*.15));
      }
      return;
    }
    case "star_count": case "moon_shapes":{
      rect(78,103,744,299,"#223855","accent",0.11);
      circle(226,234,61,"#F4DEA2","warm",0.24);
      if(scene==="moon_shapes"){
        path("M 448 165 C 410 194 424 284 480 299 C 380 329 339 184 448 165 Z","warm","#F4DEA2",0.49);
        path("M 675 158 C 753 161 762 311 675 309 C 701 294 697 180 675 158 Z","warm","#F4DEA2",0.65);
        text(226,450,"Full moon",26,0.55);text(560,450,"Crescent shapes",26,0.75);
      }else{
        for(const [i,[x,y]] of [[386,156],[538,183],[698,148],[411,305],[576,285],[728,309]].entries()){
          star(d,x!,y!,18,0.31+0.078*i);
          text(x!,y!+38,String(i+1),21,0.33+0.078*i,"#FAECD1");
        }
      }
      return;
    }
    case "sunrise": case "sunset":{
      const ris=scene==="sunrise";
      rect(52,99,796,324,ris?"#EBC291":"#D9A0A5","earth",0.08);
      let prev: string | undefined;
      for(let i=0;i<6;i++){
        const at=0.15+i*.122;
        if(prev)hide(prev,at);
        prev=circle(446,(ris?355-i*34:157+i*39),54,"#FBD170","warm",at);
      }
      path("M 53 374 Q 239 209 432 303 Q 690 192 847 366 V 424 H 53 Z","good","#8CB194",0.13);
      if(!ris&&prev)hide(prev,0.83);
      text(450,468,ris?"The sky grows brighter":"The sky grows darker",27,0.77);
      return;
    }
    case "earth_turn":{
      circle(159,236,64,"#F8D477","warm",0.13);
      for(let i=0;i<3;i++)path(`M 217 ${193+i*42} H 444`,"warm",undefined,0.22+i*.07,570,4);
      circle(580,236,126,blue,"accent",0.21);
      path("M 580 110 C 747 110 747 362 580 362 Z", "#526390","#526390",0.29);
      let dot: string | undefined;
      for(let i=0;i<7;i++){
        const at=0.34+i*.078,x=491+i*30,y=238-Math.sin(i*Math.PI/6)*72;
        if(dot)hide(dot,at);
        dot=circle(x,y,11,"#EDA15D","ink",at);
      }
      text(491,398,"Daylight side",24,0.62);
      text(673,398,"Night side",24,0.72);
      text(450,458,"The marked home moves from light into shade",26,0.83);
      return;
    }
    case "landing": case "rocket":{
      rect(73,102,754,315,"#253757","accent",0.11);
      [182,320,561,725].forEach((x,i)=>star(d,x,131+30*(i%2),9,0.14+i*.06));
      if(scene==="rocket"){
        circle(207,309,55,blue,"accent",0.20);circle(704,160,33,"#E9D8B1","warm",0.25);
        path("M 252 282 Q 449 135 657 161","#F2CA7A",undefined,0.35,1340,4);
        let prev: string | undefined;
        for(let f=0;f<5;f++){
          const at=0.30+f*.12,x=274+83*f,y=260-f*24;
          if(prev)hide(prev,at);
          prev=path(`M ${x-23} ${y+2} l 54 -31 l 35 -1 l -19 23 l -55 30 Z`,"earth","#F0E4CD",at);
        }
      }else{
        path("M 72 365 Q 271 299 419 355 Q 650 312 827 345 V 417 H 72 Z","#9E99A0","#C7C3C8",0.2);
        path("M 178 375 Q 244 344 307 376 Q 242 391 178 375 Z","#8C8490","#A5A0AB",0.28);
        let prev:string[]=[];
        for(let i=0;i<5;i++){
          const y=183+i*32, at=0.27+i*.122;
          prev.forEach(target=>hide(target,at));
          prev=[rect(410,y,104,62,"#E0AC64","earth",at),path(`M 422 ${y+54} l -42 40 h 25 M 501 ${y+54} l 42 40 h -25 M 462 ${y} v -24`,"warm",undefined,at,0,5)];
        }
      }
      return;
    }
    case "crayons":{
      for(let i=0;i<6;i++){
        const color=[green,blue,brick,purple,ochre,"#695D72"][i]!, start=i<3?167+i*42:632+(i-3)*42, end=327+i*47;
        const at=0.16+i*.075;
        const draw=(x:number,y:number,t:number)=>path(`M ${x} ${y} h 27 v -115 l -13 -29 l -14 29 Z`,"earth",color,t);
        const marker=draw(start,300,at);hide(marker,0.65+i*.025);draw(end,326,0.65+i*.025);
      }
      text(450,452,"More colours when we share",28,0.80);
      return;
    }
    case "red_ball":{
      const small=circle(450,241,48,"#E89491","warm",0.18);hide(small,0.47);
      circle(450,241,110,"#DC7976","warm",0.47);
      text(450,424,"big tells size   •   red tells colour",30,0.68);
      return;
    }
    case "garden_ball": case "kite":{
      hills(d,337);
      child(d,215,325,blue,0.17,0.84);
      if(scene==="kite"){
        let prev:string[]=[];
        for(let i=0;i<6;i++){
          const x=357+i*56,y=263-i*27,at=0.23+i*.105;
          prev.forEach(target=>hide(target,at));
          prev=[path(`M 250 301 Q 320 335 ${x} ${y+29}`,"earth",undefined,at),path(`M ${x} ${y-42} l 37 35 l -37 59 l -37 -59 Z`,"earth",brick,at),path(`M ${x} ${y+51} q 35 16 6 37`,"accent",undefined,at)];
        }
        text(450,458,"The line pulls taut as the kite climbs",28,0.78);
      }else{
        child(d,694,325,brick,0.20,0.84);
        let prev: string | undefined;
        for(const [i,[x,y]] of [[288,300],[335,327],[382,278],[450,204],[518,185],[578,214],[648,268]].entries()){
          const at=0.24+i*.084;
          if(prev)hide(prev,at);
          prev=circle(x!,y!,16,ochre,"earth",at);
        }
        text(450,458,"Bounce • throw • catch",30,0.79);
      }
      return;
    }
    case "stream": case "tipped_boats":{
      hills(d,287);
      path("M 29 319 Q 209 266 422 311 Q 660 357 870 285 V 431 H 29 Z","accent",blue,0.13);
      path("M 98 283 Q 267 158 442 284 M 100 300 Q 273 174 436 300","earth",undefined,0.19,620,10);
      let previous: string | undefined;
      for(let i=0;i<6;i++){
        const at=0.27+i*.105;
        if(previous)hide(previous,at);
        previous=boat(d,234+i*102,344+i%3*7,at,scene==="tipped_boats"&&i>=3);
      }
      return;
    }
    case "toy_window": case "toy_train":{
      rect(136,111,627,284,"#C9E3ED","accent",0.12);
      path("M 136 309 H 762 M 404 111 V 395","accent",undefined,0.20,780,8);
      if(scene==="toy_window"){
        circle(245,251,32,brick,"earth",0.38);
        path("M 474 278 L 566 226 L 630 278 Z","earth",ochre,0.45);
        rect(630,235,67,71,purple,"earth",0.56);
        path("M 157 317 L 325 159 M 198 329 L 350 186","accent",undefined,0.70,590);
      }else{
        rect(428,222,241,64,"#EDEAE0","earth",0.36);
        path("M 518 232 H 647 M 518 245 H 647","accent",undefined,0.45,530,6);
        path("M 424 285 Q 424 235 472 222 H 506 V 285 Z","accent",blue,0.46);
        [479,540,615,651].forEach((x,i)=>circle(x,290,11,"#394B61","ink",0.55+i*.038));
        text(450,453,"Vande Bharat toy train",27,0.81);
      }
      return;
    }
    case "madhu_share": case "madhu_wish": case "madhu_water":{
      hills(d,324);
      path("M 384 338 L 426 153 H 474 L 503 338 Z","earth","#C89574",0.12);
      for(let i=0;i<3;i++)circle(380+68*i,169+(i%2)*15,69,green,"good",0.16+i*.045);
      child(d,337,328,blue,0.32,0.86);
      if(scene==="madhu_share"){
        child(d,598,318,purple,0.43,1.05);
        path("M 404 335 H 518 Q 472 369 404 335 Z","earth",ochre,0.56);
        text(451,465,"He offers some of his food",26,0.79);
      }else if(scene==="madhu_wish"){
        path("M 518 331 H 680 Q 656 386 599 386 Q 547 383 518 331 Z","earth","#D2A375",0.54);
        for(let i=0;i<6;i++)circle(551+i%3*46,320-Math.floor(i/3)*33,22,ochre,"warm",0.59+i*.038);
      }else{
        path("M 531 249 H 604 Q 654 252 650 296 V 376 H 535 Z M 649 281 Q 706 266 706 308 Q 704 339 649 337","accent",blue,0.45);
        text(595,427,"A jug of water appears",26,0.72);
      }
      return;
    }
    case "fruit_basket":{
      hills(d,312);
      path("M 251 281 H 649 Q 606 385 451 391 Q 298 381 251 281 Z","earth","#D4AE7D",0.14);
      path("M 299 282 Q 444 94 598 282","earth",undefined,0.23,650,9);
      for(let i=0;i<13;i++)circle(321+i%7*44,269-Math.floor(i/7)*38+(i%2)*14,21,purple,"earth",0.35+i*.036);
      text(450,457,"He can carry grapes on the long walk",26,0.85);
      return;
    }
    case "laddoo_grows": case "laddoo_splash":{
      if(scene==="laddoo_grows"){
        const small=[];
        for(let i=0;i<8;i++)small.push(circle(244+i%4*137,219+Math.floor(i/4)*100,27,ochre,"earth",0.15+i*.04));
        small.forEach(target=>hide(target,.55));
        circle(450,247,133,ochre,"warm",0.58);
        for(let i=0;i<14;i++)circle(369+(i%5)*38,190+Math.floor(i/5)*55,4,"#BB7544","earth",0.61+i*.013);
        text(450,461,"Many small laddoos become one big one",29,0.78);
      }else{
        path("M 45 311 Q 181 288 312 317 Q 483 287 656 317 Q 763 285 856 316 V 427 H 45 Z","accent",blue,0.12);
        child(d,192,271,brick,0.19,1.22);
        let prev: string | undefined;
        for(let i=0;i<5;i++){
          if(prev)hide(prev,0.28+i*.093);
          prev=circle(276+i*83,178-51*Math.sin(i*Math.PI/4)+i*30,37,ochre,"warm",0.28+i*.093);
        }
        if(prev)hide(prev,0.77);
        for(let i=0;i<6;i++)path(`M 610 348 q ${-94+i*38} -116 ${-143+i*57} -82`,"accent",undefined,0.72+i*.018,560,7);
        text(530,475,"Splish-splash!",36,0.79);
      }
      return;
    }
    case "punctuation": case "question": case "noun":{
      if(scene==="question"){
        text(444,257,"Where is Moti",54,0.16);
        text(628,257,"?",60,0.60,"warm");
        text(450,372,"The question mark shows that we are asking.",28,0.78);
      }else if(scene==="noun"){
        text(219,253,"Moti",53,0.32,"accent");text(388,253,"is a",45,0.16);
        text(531,253,"dog.",53,0.50,"good");
        text(219,365,"Name → Moti",26,0.59);text(541,365,"Animal → dog",26,0.76);
      }else{
        text(450,191,"Badal brought the puppy home.",44,0.22);
        text(251,325,"B",67,0.39,"good");
        text(649,325,".",73,0.58,"warm");
        text(251,391,"Capital letter",28,0.65);
        text(649,391,"Full stop",28,0.78);
      }
      return;
    }
    case "compound":{
      text(232,237,"sun",54,0.16,"warm");
      text(336,238,"+",39,0.23);
      text(430,237,"light",54,0.33,"accent");
      text(540,238,"=",39,0.49);
      text(693,237,"sunlight",54,0.61,"good");
      return;
    }
  }
}
