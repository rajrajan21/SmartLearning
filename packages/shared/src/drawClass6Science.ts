import type { evsDrawing } from "./drawEvsNature.js";

type Board=ReturnType<typeof evsDrawing>;
export const class6ScienceScenes=[
  "evaporation","condensation","water_cycle","floating_compass","salt_pan",
  "surface_area","melting_ice","seedling","clay_boat",
  "poles","ruler","filtration","fair_test","bus_speed",
] as const;
type Scene=typeof class6ScienceScenes[number];
const sky="#D7EBF2",water="#8BCDE1",green="#AED298",gold="#EBCB79",sand="#F9EBD0",ink="#243A4B";

function arrow(d:Board,x1:number,y1:number,x2:number,y2:number,at:number,stroke="accent"){
  d.add({kind:"arrow",id:d.id("evsScienceArrow"),x1,y1,x2,y2,stroke,width:5},at,670);
}
function frames(d:Board,count:number,draw:(index:number,at:number)=>string[]){
  let previous:string[]=[];
  for(let i=0;i<count;i++){
    const at=.28+.52*i/(count-1);
    previous.forEach(target=>d.hide(target,at));
    previous=draw(i,at);
  }
}
function cloud(d:Board,x:number,y:number,at:number){
  d.path(`M ${x-100} ${y+20} Q ${x-121} ${y-17} ${x-74} ${y-21} Q ${x-82} ${y-59} ${x-38} ${y-55} Q ${x+6} ${y-87} ${x+33} ${y-48} Q ${x+91} ${y-67} ${x+96} ${y-23} Q ${x+130} ${y-19} ${x+107} ${y+20} Z`,"accent",sky,at,770,5);
}
export function drawClass6Science(scene:Scene,d:Board){
  const {text,path,circle,rect,add,id}=d;
  switch(scene){
    case "evaporation":
      text(450,58,"Liquid water evaporates from the surface",35);
      circle(212,159,43,gold,"warm",.19);
      path("M 129 161 H 148 M 275 161 H 296 M 212 78 V 99 M 212 216 V 238 M 153 104 L 171 123 M 254 199 L 273 216","warm",undefined,.24,750,5);
      path("M 133 349 Q 229 283 344 315 Q 483 279 611 314 Q 730 328 766 357 Q 599 399 447 381 Q 281 407 133 349 Z","accent",water,.29,900,6);
      for(const [i,x] of [345,449,555,656].entries()){
        arrow(d,x,310,x+18,215,.45+i*.084,"good");
      }
      text(564,172,"Invisible water vapour enters the air",28,.73);
      text(450,450,"The arrows show where water goes as the puddle dries.",26,.87);
      return;
    case "condensation":
      text(450,58,"Water vapour forms drops on a cold glass",35);
      path("M 299 135 H 603 L 559 395 H 340 Z","accent",sky,.20,850,6);
      path("M 318 243 H 582 L 560 389 H 340 Z","accent",water,.31,720,4);
      rect(401,220,66,58,sky,"accent",.36);
      rect(484,230,60,53,sky,"accent",.40);
      for(const [i,[x,y]] of ([[291,191],[286,253],[310,322],[597,187],[609,249],[587,319]] as const).entries()){
        path(`M ${x} ${y-20} Q ${x-18} ${y+2} ${x-6} ${y+11} Q ${x+16} ${y+17} ${x+10} ${y-4} Z`,"accent",water,.48+i*.055,560,4);
      }
      text(180,264,"Drops form",25,.77);
      text(180,297,"on the outside",25,.79);
      text(450,454,"Vapour in the surrounding air cools on the glass.",26,.86);
      return;
    case "water_cycle":
      text(450,57,"Water moves between Earth’s surface and the air",32);
      rect(86,109,727,285,sky,"accent",.13);
      circle(206,168,42,gold,"warm",.19);
      path("M 89 329 Q 241 298 397 337 Q 482 355 560 331 L 595 350 V 392 H 89 Z","accent",water,.24,860,5);
      path("M 492 376 L 625 209 L 805 369 V 393 H 492 Z","good",green,.32,870,5);
      cloud(d,488,164,.48);
      arrow(d,313,324,367,213,.52,"accent");
      text(256,272,"Evaporation",24,.63,ink);
      add({kind:"flow",id:id("evsWaterCycleRain"),x:557,y:198,len:147,spread:110,count:13,speed:1.45,size:5,color:"#357FAD"},.67);
      text(489,162,"Condensation",23,.70,ink);
      text(700,224,"Rain",25,.73,ink);
      arrow(d,694,332,581,367,.77,"accent");
      text(450,451,"Water collects and flows back to rivers, lakes and the sea.",26,.87);
      return;
    case "floating_compass":
      text(450,59,"A magnetised needle turns north–south",35);
      circle(450,254,144,water,"accent",.19);
      text(450,101,"N",25,.25);
      text(450,432,"S",25,.29);
      frames(d,10,(i,at)=>{
        const theta=(.07+.43*i/9)*Math.PI;
        const ux=Math.cos(theta),uy=-Math.sin(theta);
        return [
          path(`M ${450-94*ux} ${254-94*uy} Q ${450+39*uy} ${254-39*ux} ${450+94*ux} ${254+94*uy} Q ${450-46*uy} ${254+46*ux} ${450-94*ux} ${254-94*uy} Z`,"good",green,at,0,5),
          path(`M ${450-69*ux} ${254-69*uy} L ${450+69*ux} ${254+69*uy}`,"earth",undefined,at,0,7),
          circle(450+69*ux,254+69*uy,8,gold,"earth",at),
        ];
      });
      text(450,472,"A floating leaf lets the needle turn freely.",26,.87);
      return;
    case "salt_pan": {
      text(450,58,"Evaporating seawater leaves salt crystals",35);
      circle(263,153,45,gold,"warm",.20);
      path("M 169 356 L 299 264 H 628 L 743 356 Z","earth",sand,.23,870,6);
      const brine=path("M 186 351 L 306 274 H 623 L 728 351 Z","accent",water,.27,700,5);
      path("M 179 357 H 735 V 390 H 179 Z","earth",sand,.31,750,5);
      for(const [i,x] of [358,454,551,645].entries())arrow(d,x,306,x+13,220,.43+i*.068,"good");
      d.hide(brine,.72);
      for(let i=0;i<8;i++){
        const x=338+i*40,y=333+(i%2)*10;
        path(`M ${x} ${y-13} l 12 13 l -12 13 l -12 -13 Z`,"earth","#FFFFFF",.67+i*.023,420,4);
      }
      text(450,454,"Water goes into the air. The dissolved salt stays behind.",27,.87);
      return;
    }
    case "surface_area":
      text(450,58,"A wider surface exposes more water to the air",34);
      path("M 162 203 L 184 373 H 316 L 337 203","earth",undefined,.19,740,6);
      path("M 170 263 H 329 L 316 371 H 184 Z","accent",water,.26,720,4);
      path("M 443 322 L 472 373 H 721 L 749 322","earth",undefined,.31,740,6);
      path("M 453 339 H 740 L 722 371 H 471 Z","accent",water,.37,700,4);
      arrow(d,245,263,245,168,.46,"good");
      for(const [i,x] of [487,559,631,703].entries())arrow(d,x,335,x,244,.48+i*.057,"good");
      text(252,420,"Narrow cup",25,.76);
      text(600,420,"Wide dish",25,.78);
      text(450,466,"With other conditions equal, a wider surface evaporates faster.",26,.87);
      return;
    case "melting_ice": {
      text(450,58,"Solid ice changes into liquid water",36);
      path("M 144 325 Q 449 379 754 325 Q 727 385 604 395 H 276 Q 168 380 144 325 Z","earth",sand,.19,830,6);
      frames(d,10,(i,at)=>{
        const width=144-i*11,y=320-width*.65,x=450-width/2,spread=79+i*15;
        const melt=path(`M ${450-spread} 327 Q 450 296 ${450+spread} 328 Q 451 362 ${450-spread} 327 Z`,"accent",water,at,0,4);
        if(i===9)return [melt];
        return [
          melt,
          path(`M ${x} ${y} l ${width*.20} -${width*.19} h ${width*.80} l -${width*.20} ${width*.19} Z M ${x} ${y} h ${width*.80} v ${width*.58} h -${width*.80} Z M ${x+width*.80} ${y+width*.58} l ${width*.20} -${width*.19} v -${width*.58} l -${width*.20} ${width*.19} Z`,"accent",sky,at,0,4),
        ];
      });
      text(450,458,"Heating melts ice. Cooling water enough freezes it again.",27,.86);
      return;
    }
    case "seedling":
      text(450,58,"A seedling grows from a seed",35);
      rect(112,294,678,95,sand,"earth",.18);
      circle(304,311,19,gold,"earth",.23);
      path("M 304 325 Q 319 357 299 374","earth",undefined,.36,830,6);
      circle(564,311,13,gold,"earth",.44);
      path("M 562 320 Q 539 356 555 380 M 564 316 Q 579 258 571 200","good",undefined,.49,910,7);
      path("M 569 228 Q 519 210 496 242 Q 520 266 569 228 Z M 571 215 Q 611 172 649 198 Q 616 231 571 215 Z","good",green,.64,820,5);
      arrow(d,335,211,522,211,.69,"accent");
      text(450,452,"A root grows first. The shoot grows up and forms leaves.",28,.87);
      return;
    case "clay_boat":
      text(450,58,"Changing the shape can help the same clay float",32);
      for(const [i,x] of [125,500].entries()){
        const at=.19+i*.14;
        rect(x,164,272,225,sky,"accent",at);
        rect(x+3,239,266,147,water,"accent",at+.10);
      }
      circle(264,288,37,sand,"earth",.42);
      arrow(d,264,315,264,360,.57,"good");
      path("M 543 224 H 731 L 687 274 H 584 Z","earth",sand,.59,860,6);
      text(264,422,"Solid lump",26,.74);
      text(636,422,"Hollow boat",26,.78);
      text(450,468,"The boat shape displaces more water before it is covered.",26,.87);
      return;
    case "poles": {
      text(450,58,"Unlike poles attract. Like poles repel.",35);
      function magnet(x:number,y:number,left:string,at:number){
        const right=left==="N"?"S":"N";
        return [rect(x,y,60,45,left==="N"?gold:water,"earth",at),
          rect(x+60,y,60,45,right==="N"?gold:water,"earth",at),
          text(x+30,y+32,left,24,at,ink),text(x+90,y+32,right,24,at,ink)];
      }
      magnet(196,135,"N",.18);
      magnet(196,286,"N",.23);
      frames(d,9,(i,at)=>[
        ...magnet(565-i*22,135,"N",at),
        ...magnet(360+i*26,286,"S",at),
      ]);
      text(761,168,"Attract",26,.72);
      text(761,318,"Repel",26,.77);
      text(450,451,"Compare the two ends facing each other.",28,.87);
      return;
    }
    case "ruler":
      text(450,58,"Start at zero and look straight down",35);
      rect(151,249,599,107,sand,"earth",.20);
      for(let i=0;i<=30;i++){
        const x=175+i*18,major=i%5===0;
        path(`M ${x} 252 v ${major?30:14}`,"earth",undefined,.25+i*.004,210,major?3:2);
        if(major)text(x,323,String(i/5),23,.39,ink);
      }
      path("M 175 226 H 567 L 625 210 L 567 194 H 175 Z","earth",gold,.45,820,5);
      path("M 175 229 V 255 M 625 215 V 255","accent",undefined,.63,550,4);
      arrow(d,625,132,625,199,.70,"good");
      text(625,120,"Look directly above the tip",25,.74);
      text(450,452,"For this pencil, the tip lines up at 5 cm.",27,.87);
      return;
    case "filtration":
      text(450,58,"A filter catches the insoluble solid",35);
      path("M 282 151 H 619 L 465 278 V 318 H 435 V 278 Z","earth",sand,.20,820,6);
      path("M 313 168 H 588 L 450 269 Z","accent","#F5F2DF",.28,790,4);
      path("M 354 306 L 368 416 H 532 L 547 306","accent",undefined,.35,730,5);
      for(let i=0;i<7;i++)circle(414+(i%4)*22,218+Math.floor(i/4)*13,6,"#956C52","earth",.42+i*.029);
      add({kind:"flow",id:id("evsFilterFlow"),x:449,y:320,len:74,spread:20,count:5,speed:1.45,size:4,color:"#357FAD"},.61);
      path("M 365 386 H 535 L 531 414 H 369 Z","accent",water,.73,650,4);
      text(690,232,"Solid stays behind",25,.68);
      text(684,375,"Liquid passes through",25,.79);
      text(450,464,"Filtration works when the solid does not dissolve.",27,.87);
      return;
    case "fair_test":
      text(450,58,"A fair test changes just one condition",35);
      circle(250,154,42,gold,"warm",.20);
      path("M 193 223 H 301 M 199 206 L 184 224 M 301 206 L 316 225","warm",undefined,.29,700,5);
      path("M 541 222 L 654 143 L 766 222 Z M 568 222 V 272 M 743 222 V 272","earth",sand,.30,700,5);
      for(const [i,x] of [250,650].entries()){
        path(`M ${x-105} 299 H ${x+105} L ${x+91} 365 H ${x-91} Z`,"earth",sand,.37+i*.07,700,5);
        path(`M ${x-97} 330 H ${x+97} L ${x+91} 362 H ${x-91} Z`,"accent",water,.51+i*.045,650,4);
        text(x,407,i?"Shade":"Sunlight",27,.68+i*.08);
      }
      text(450,462,"Start with equal amounts of water and identical dishes.",27,.87);
      return;
    case "bus_speed":
      text(450,58,"Average speed is distance divided by time",34);
      path("M 123 328 H 765 M 121 383 H 782","earth",undefined,.19,740,5);
      frames(d,13,(i,at)=>{
        const x=130+i*45;
        return [rect(x,242,128,81,gold,"earth",at),
          rect(x+11,252,103,29,sky,"accent",at),
          circle(x+25,323,15,ink,"earth",at),circle(x+105,323,15,ink,"earth",at)];
      });
      text(450,425,"100 km in 2 hours",28,.77);
      text(450,469,"100 ÷ 2 = 50 km/h",31,.87);
      return;
  }
}
