import type { evsDrawing } from "./drawEvsNature.js";
type Board=ReturnType<typeof evsDrawing>;
export const class7SocialScenes=[
  "interest","passbook","gauges","wind","elevation","monsoon_crop","flood_drought","drip",
  "landforms","coin","ballot","preamble","bridge","wholesale","port","early_tools","ship_coin",
  "rotation","edicts","grove","sugar_milk",
] as const;
type Scene=typeof class7SocialScenes[number];
const sky="#D9EBF2",water="#92C8E2",leaf="#B1CF8D",soil="#CCA481",gold="#F3CB7C",cream="#FAEFD4",ink="#27374A";
function frames(d:Board,count:number,frame:(i:number,at:number)=>string[]){
  let last:string[]=[];
  for(let i=0;i<count;i++){
    const at=.25+.54*i/(count-1);
    last.forEach(item=>d.hide(item,at));
    last=frame(i,at);
  }
}
function rain(d:Board,x:number,y:number,at:number,spread:number,len:number,count:number){
  d.path(`M ${x-spread} ${y} q -8 -28 33 -32 q 42 -44 77 -10 q 42 -23 73 42 z`,"accent","#9DAEC0",at);
  d.add({kind:"flow",id:d.id("evsSocialRain"),x,y:y+7,len,spread,count,size:5,speed:2,color:"#3A7FAE"},at+.07);
}
function crop(d:Board,x:number,y:number,s:number,at:number){
  d.path(`M ${x} ${y} v ${-68*s} m 0 ${41*s} q ${-32*s} ${-35*s} ${-49*s} ${-20*s} q ${24*s} ${28*s} ${49*s} ${20*s} q ${30*s} ${-43*s} ${47*s} ${-31*s} q ${-22*s} ${31*s} ${-47*s} ${31*s} z`,"good",leaf,at,580,4);
}
export function drawClass7Social(scene:Scene,d:Board){
  const {rect,path,circle,text,add,id}=d;
  switch(scene){
    case "interest": {
      text(450,61,"Interest is added to the balance",36);
      const amounts=[100,110,121];
      for(const [i,x] of [226,450,674].entries()){
        const at=.20+i*.22;
        rect(x-81,177,162,174,i===0?cream:sky,"accent",at);
        for(let k=0;k<6+i;k++)rect(x-23,313-k*13,46,11,gold,"earth",at+k*.015);
        text(x,213,"₹"+amounts[i],33,at+.10,ink);
        text(x,406,["Start","After year 1","After year 2"][i]!,26,at+.13);
      }
      text(450,464,"At 10%, the second year earns ₹11 on ₹110.",24,.87);
      return;
    }
    case "passbook":
      text(450,60,"A passbook records money in and out",36);
      rect(132,128,636,269,cream,"earth",.15);
      path("M 450 130 V 397 M 157 220 H 744 M 157 281 H 744 M 157 340 H 744","earth",undefined,.26,720,4);
      text(292,191,"Receipts",30,.33,ink);text(602,191,"Payments",30,.34,ink);
      text(292,258,"Deposit  +₹200",27,.51,ink);text(602,319,"Withdrawal  −₹50",27,.71,ink);
      text(450,451,"Each entry shows the direction of the payment.",25,.86);
      return;
    case "gauges":
      text(450,59,"Measure temperature and rainfall",35);
      path("M 237 337 V 155 Q 237 137 256 137 H 268 Q 288 137 288 155 V 337 Q 321 363 285 394 Q 260 410 237 389 Q 209 361 237 337 Z","earth",cream,.15,670);
      circle(262,368,21,"#D78572","earth",.32);
      rect(255,246,14,115,"#D78572","earth",.38);
      rect(575,195,110,198,sky,"accent",.21);
      rain(d,622,165,.32,63,103,8);
      frames(d,9,(i,at)=>[rect(579,369-i*12,102,20+i*12,water,"accent",at)]);
      for(let i=0;i<7;i++)path(`M 285 ${170+i*24} h 19 M 657 ${216+i*23} h 21`,"earth",undefined,.34+i*.027,290,3);
      text(263,451,"Thermometer (°C)",25,.79);text(630,451,"Rain gauge (mm)",25,.84);
      return;
    case "wind":
      text(450,60,"Wind speed and wind direction",36);
      path("M 238 364 V 225 M 652 364 V 210","earth",undefined,.16,660,7);
      for(let i=0;i<3;i++)path(`M ${390+i*29} ${164+i*51} h 120 l -16 -12 m 16 12 l -16 12`,"accent",undefined,.34+i*.085,650,4);
      frames(d,13,(i,at)=>{
        const items:string[]=[];
        for(let j=0;j<3;j++){
          const a=(j/3+i*.19)*Math.PI*2,x=238+68*Math.cos(a),y=228+26*Math.sin(a);
          items.push(path(`M 238 228 L ${x} ${y}`,"earth",undefined,at,0,4),circle(x,y,10,gold,"earth",at));
        }
        return items;
      });
      path("M 735 207 H 568 L 602 184 M 568 207 L 602 230 M 712 207 L 744 188 L 744 225 Z","earth",gold,.43,730,5);
      text(238,424,"Anemometer · speed",25,.81);text(652,424,"Wind vane · direction",25,.85);
      return;
    case "elevation":
      text(450,60,"Higher places are generally cooler",34);
      path("M 94 381 L 302 281 L 422 324 L 651 115 L 821 381 Z","good",leaf,.16,800);
      path("M 554 204 L 651 115 L 714 211 L 680 186 L 647 209 L 619 180 Z","accent",cream,.31,630);
      frames(d,12,(i,at)=>[circle(370+i*24,350-i*19,11,gold,"earth",at)]);
      text(250,414,"Lower land",26,.57);text(672,274,"Higher altitude",25,.77);
      return;
    case "monsoon_crop":
      text(450,60,"Kharif sowing begins with the monsoon",34);
      rect(92,120,714,278,sky,"accent",.14);
      path("M 92 306 H 806 V 398 H 92 Z","earth",soil,.22);
      rain(d,433,185,.29,103,146,19);
      for(let i=0;i<7;i++)crop(d,173+i*95,365,.69,.45+i*.044);
      text(450,457,"Rice and cotton are examples of kharif crops.",27,.85);
      return;
    case "flood_drought":
      text(450,60,"Too much rain and too little rain",36);
      rect(94,128,340,248,sky,"accent",.15);rect(467,128,340,248,cream,"earth",.20);
      rain(d,263,192,.28,87,132,17);
      frames(d,10,(i,at)=>[rect(97,340-i*9,334,33+i*9,water,"accent",at)]);
      path("M 469 305 H 805 V 375 H 469 Z M 585 305 l 25 29 -19 16 35 21 M 715 305 l -29 33 30 37","earth",soil,.49,730,4);
      text(263,445,"Flooding",29,.75);text(634,445,"Drought",29,.84);
      return;
    case "drip":
      text(450,60,"Drip irrigation delivers water near the roots",32);
      rect(103,250,696,137,soil,"earth",.15);
      for(let i=0;i<4;i++)crop(d,212+i*156,251,.97,.22+i*.067);
      path("M 110 274 H 788","accent",undefined,.39,780,7);
      for(let i=0;i<4;i++){
        add({kind:"flow",id:id("evsSocialDrip"),x:214+i*156,y:281,len:59,spread:12,count:4,size:5,speed:1.5,color:"#4087B6"},.50+i*.06);
        path(`M ${214+i*156} 295 q -27 16 -37 45 m 37 -45 q 28 17 38 46`,"earth",undefined,.43+i*.06,590,4);
      }
      text(450,450,"Small drops wet the soil beside each plant.",25,.85);
      return;
    case "landforms":
      text(450,60,"Mountains, plains and plateaus",36);
      path("M 82 363 L 216 117 L 322 315 H 488 L 558 224 H 705 L 790 342 H 816 V 398 H 82 Z","good",leaf,.17,980);
      path("M 169 202 L 216 117 L 263 204 L 225 178 L 210 202 L 198 183 Z","accent",cream,.39,630);
      text(225,441,"Mountain",28,.48);text(421,441,"Plain",28,.61);text(651,441,"Plateau",28,.75);
      return;
    case "coin":
    case "ship_coin": {
      text(450,61,scene==="coin"?"Punch marks on an early coin":"A two-masted ship on a Satavahana coin",34);
      circle(450,258,139,scene==="coin"?"#C6CFD1":gold,"earth",.15);
      if(scene==="coin"){
        const markPaths=["M 362 213 l 45 0 m -21 -21 v 42","M 470 183 l 38 44 l -56 0 z","M 482 288 q 24 -24 48 0 t -48 0","M 370 288 l 43 28 m -43 0 l 43 -28"];
        for(const [i,mark] of markPaths.entries())path(mark,"earth",undefined,.39+i*.11,480,5);
      }else{
        path("M 349 279 H 549 L 515 314 H 378 Z M 408 276 V 179 L 460 222 H 408 M 478 276 V 199 L 523 237 H 478","earth",undefined,.36,960,7);
      }
      text(450,450,"Schematic illustration of the feature discussed.",24,.84);
      return;
    }
    case "ballot":
      text(450,61,"Citizens choose their representatives by voting",32);
      rect(268,219,365,168,sky,"accent",.17);
      path("M 266 218 L 330 185 H 570 L 634 218 Z M 396 204 H 509","earth",cream,.21,720,5);
      frames(d,10,(i,at)=>{
        const y=101+i*12;
        return i<9?[rect(423,y,61,61,cream,"earth",at),path(`M 441 ${y+24} l 8 8 l 17 -18`,"good",undefined,at,0,4)]:[];
      });
      text(450,449,"Each eligible citizen can cast a vote.",27,.84);
      return;
    case "preamble":
      text(450,61,"The Preamble opens with the people",35);
      rect(151,119,599,267,cream,"earth",.17);
      text(450,191,"We, the people of India",40,.32,ink);
      for(const [i,word] of ["Justice","Liberty","Equality","Fraternity"].entries()){
        const x=246+i*136,at=.48+i*.085;
        rect(x-62,252,124,55,sky,"accent",at);
        text(x,289,word,24,at+.04,ink);
      }
      return;
    case "bridge":
      text(450,60,"A bridge connects roads across a river",34);
      rect(87,125,726,256,sky,"accent",.14);
      path("M 298 216 Q 354 303 275 382 H 634 Q 550 289 613 216 Z","accent",water,.22,650);
      path("M 94 281 H 805 M 313 349 V 282 Q 444 164 582 282 V 349","earth",undefined,.38,950,9);
      frames(d,12,(i,at)=>{
        if(i<4)return [];
        const x=140+(i-4)*84;
        return [rect(x,248,47,26,gold,"earth",at),circle(x+9,277,8,ink,"earth",at),circle(x+38,277,8,ink,"earth",at)];
      });
      text(450,443,"Road traffic can cross without waiting for a ferry.",25,.85);
      return;
    case "wholesale":
      text(450,61,"Wholesale sells in bulk; retail sells smaller amounts",29);
      rect(91,126,328,238,cream,"earth",.15);rect(484,126,325,238,sky,"accent",.22);
      for(let i=0;i<12;i++)rect(147+i%4*55,197+Math.floor(i/4)*44,43,32,gold,"earth",.29+i*.022);
      for(let i=0;i<2;i++)rect(595+i*55,237,43,32,gold,"earth",.59+i*.09);
      text(253,432,"Wholesale",29,.65);text(645,432,"Retail",29,.79);
      return;
    case "port":
      text(450,60,"Ports move heavy goods between land and ships",30);
      rect(87,118,725,268,sky,"accent",.14);
      rect(87,278,725,108,water,"accent",.21);
      path("M 92 278 H 335 V 355 H 92 Z M 204 271 V 145 H 523 L 487 175 H 204","earth",soil,.25,700,5);
      path("M 434 314 H 746 L 706 350 H 457 Z","earth",gold,.36,750,6);
      frames(d,12,(i,at)=>{
        const x=259+i*21,y=167+(i>6?(i-6)*24:0);
        return [path(`M ${x+22} 145 V ${y}`,"earth",undefined,at,0,4),rect(x,y,45,25,leaf,"good",at)];
      });
      rect(536,288,46,23,cream,"earth",.62);rect(584,288,46,23,cream,"earth",.65);
      return;
    case "early_tools":
      text(450,61,"An iron blade breaks up soil for farming",34);
      rect(97,278,706,114,soil,"earth",.15);
      frames(d,11,(i,at)=>{
        const x=212+i*47;
        return [path(`M ${x-82} 143 L ${x} 291`,"earth",undefined,at,0,11),
          path(`M ${x-10} 270 l 29 17 l -26 43 l -20 -15 z`,"earth","#97A7B1",at),
          path(`M 126 305 H ${x-25}`,"earth",undefined,at,0,6)];
      });
      text(450,445,"The tool helps prepare more ground for sowing.",25,.84);
      return;
    case "rotation":
      text(450,60,"Earth turns on its axis",35);
      circle(448,249,120,water,"accent",.18);
      path("M 371 407 L 525 93","earth",undefined,.23,680,5);
      frames(d,14,(i,at)=>{
        const x=352+i*11;
        const stretch=1-.55*Math.abs(i-6.5)/6.5;
        return [path(`M ${x} 170 q ${60*stretch} -9 ${63*stretch} 32 q ${63*stretch} 27 0 42 q -8 62 ${-30*stretch} 26 q -26 -29 ${-26*stretch} -55 z`,"good",leaf,at)];
      });
      path("M 308 297 Q 425 332 583 249 L 561 243 M 583 249 L 575 270","accent",undefined,.39,680,5);
      text(450,451,"Aryabhata explained that Earth rotates.",26,.84);
      return;
    case "edicts":
      text(450,60,"Ashoka's messages were carved in stone",34);
      path("M 166 355 Q 104 301 171 183 Q 262 133 363 227 Q 416 307 353 355 Z","earth",soil,.15,700);
      path("M 557 383 V 161 H 643 V 383 Z M 532 161 H 668 L 638 126 H 565 Z","earth",cream,.21,740);
      for(let i=0;i<5;i++){
        path(`M ${173+i%2*10} ${220+i*23} h ${131-i%3*19} M 568 ${191+i*25} h 63`,"earth",undefined,.40+i*.062,520,4);
      }
      text(257,440,"Rock edict",28,.70);text(601,440,"Pillar edict",28,.81);
      return;
    case "grove":
      text(450,61,"Sacred groves protect living habitats",35);
      rect(88,122,724,277,sky,"accent",.14);
      path("M 90 308 Q 230 221 364 296 Q 641 237 811 307 V 398 H 90 Z","good",leaf,.22,710);
      for(let i=0;i<6;i++){
        const x=148+i*119,at=.29+i*.056;
        path(`M ${x} 322 v -119 m 0 41 l -32 -23 m 32 3 l 28 -25`,"earth",undefined,at,540,7);
        circle(x,199,36,leaf,"good",at+.06);
      }
      path("M 321 372 Q 453 315 568 354 Q 526 387 412 393 Z","accent",water,.61,690);
      text(450,450,"Trees, wildlife and water share this protected space.",25,.85);
      return;
    case "sugar_milk":
      text(450,60,"Sugar in milk, a story of sharing a home",35);
      path("M 280 133 H 612 L 573 386 H 319 Z","earth",sky,.18,700,5);
      path("M 293 237 H 600 L 573 386 H 319 Z","earth",cream,.25,680);
      frames(d,11,(i,at)=>{
        if(i>8)return [];
        return [rect(415+i*2,155+i*15,36-i,28-i,gold,"earth",at),rect(462-i*2,139+i*16,27-i,23-i,gold,"earth",at)];
      });
      text(450,448,"The sugar blends into the milk.",28,.84);
      return;
  }
}
