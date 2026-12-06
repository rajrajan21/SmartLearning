import type { evsDrawing } from "./drawEvsNature.js";

type Board=ReturnType<typeof evsDrawing>;
export const class7ScienceScenes=[
  "growth","habits","melting","rust","solar_eclipse","lunar_eclipse","revolution",
  "cell","closed","open","parallel","wire","litmus","heat_spoon","convection","sea_breeze","sunlight",
  "circulation","digestion","breathing","plant_water","leaf","vapour",
  "shadow","mirror","pinhole","materials","pendulum","bus_speed","motion_graph",
  "observe","familiar_acids","acidic_foods","car_speed","satellite","metal_sheet","metal_wire","ringing",
] as const;
type Scene=typeof class7ScienceScenes[number];
const blue="#91CDEB",water="#418DB8",red="#B94B49",pink="#DB988D",gold="#F6C66D";
const grass="#9FC684",earth="#AD8065",pale="#F5EAD0",gray="#72869A",ink="#273841",teal="#2F7969";

function frames(d:Board,n:number,show:(i:number,at:number)=>string[]){
  let previous:string[]=[];
  for(let i=0;i<n;i++){
    const at=.19+.61*i/(n-1);
    previous.forEach(target=>d.hide(target,at));
    previous=show(i,at);
  }
}
function arrow(d:Board,x1:number,y1:number,x2:number,y2:number,at:number,colour="accent"){
  return d.add({kind:"arrow",id:d.id("evsScienceArrow"),x1,y1,x2,y2,stroke:colour,width:5},at,600);
}
function orbit(x:number,y:number,rx:number,ry:number) {
  return `M ${x-rx} ${y} C ${x-rx} ${y-ry*.5523} ${x-rx*.5523} ${y-ry} ${x} ${y-ry} S ${x+rx} ${y-ry*.5523} ${x+rx} ${y} S ${x+rx*.5523} ${y+ry} ${x} ${y+ry} S ${x-rx} ${y+ry*.5523} ${x-rx} ${y} Z`;
}
function person(d:Board,x:number,y:number,at:number,scale:number,shirt=blue){
  const p=(a:number,b:number)=>`${x+a*scale} ${y+b*scale}`;
  d.circle(x,y-51*scale,16*scale,"#D3A385","earth",at);
  d.path(`M ${p(-16,-33)} L ${p(16,-33)} L ${p(19,10)} L ${p(-19,10)} Z`,"earth",shirt,at);
  d.path(`M ${p(-10,10)} L ${p(-14,41)} M ${p(10,10)} L ${p(14,41)} M ${p(-15,-26)} L ${p(-29,-1)} M ${p(15,-26)} L ${p(29,-1)}`,"earth",undefined,at,0,5);
}
function bulb(d:Board,x:number,y:number,at:number,lit:boolean){
  d.circle(x,y,42,lit?gold:"#CBD9E1","earth",at);
  d.path(`M ${x-25} ${y-25} l 50 50 m -50 0 l 50 -50`,"earth",undefined,at+.04,420,4);
  if(lit)for(let i=0;i<7;i++){
    const a=(i-3)*Math.PI/7, r1=55,r2=71;
    d.path(`M ${x+r1*Math.sin(a)} ${y-r1*Math.cos(a)} L ${x+r2*Math.sin(a)} ${y-r2*Math.cos(a)}`,"warm",undefined,at+.04+i*.016,320,4);
  }
}
function header(d:Board, title:string) { d.text(450,62,title,35); }
function footer(d:Board, text:string) { d.text(450,453,text,25,.84); }

export function drawClass7Science(scene:Scene,d:Board){
  const {rect,path,circle,text,add,id}=d;
  switch(scene){
    case "growth": case "habits":
      header(d,scene==="growth"?"Bodies grow at different times":"Healthy habits work together");
      if(scene==="growth"){
        path("M 93 389 H 807","earth",undefined,.13,650,4);
        for(const [i,scale] of [.70,.90,1.17,1.34].entries()){
          const at=.22+i*.15,x=168+i*178;
          person(d,x,385-41*scale,at,scale,[blue,grass,gold,pink][i]!);
          path(`M ${x+55} 383 V ${385-109*scale}`,teal,undefined,at+.05,650,4);
        }
        footer(d,"Changes during adolescence follow different timelines.");
      }else{
        circle(215,246,63,pale,"good",.19);
        for(let j=0;j<7;j++)circle(183+j%3*30,220+Math.floor(j/3)*26,12,[grass,gold,pink][j%3]!,"earth",.23+j*.037);
        person(d,450,260,.34,1.4,grass);
        rect(590,239,176,49,blue,"accent",.52);
        rect(590,215,46,28,pale,"earth",.61);
        path("M 714 160 q -47 40 6 60 q -61 5 -51 -38 q 8 -29 45 -22 Z","warm",gold,.65);
        text(215,398,"Varied food",25,.70);text(451,398,"Regular movement",25,.76);text(686,398,"Enough sleep",25,.82);
      }
      return;
    case "melting": case "rust":
      header(d,scene==="melting"?"Ice melts into liquid water":"Iron changes as rust forms");
      if(scene==="melting"){
        rect(162,145,575,243,"#E2EFF3","accent",.15);
        frames(d,15,(i,at)=>{
          const melt=i/14,h=146*(1-melt)+8,w=108+melt*15,y=346-h;
          return [
            rect(449-w/2,y,w,h,blue,"accent",at),
            path(orbit(449,351,72+123*melt,9+22*melt),water,blue,at),
          ];
        });
        footer(d,"The substance remains water in both states.");
      }else{
        for(const [i,x] of [251,647].entries()){
          const at=.19+i*.27;
          rect(x-147,146,294,225,"#DDEDF4","accent",at);
          path(`M ${x-109} 262 l 22 -12 h 185 l 38 12 l -38 12 h -185 Z`,"earth",gray,at+.08);
          if(i===1){
            for(let j=0;j<8;j++) circle(x-80+j*21,262+(j%2)*4,6+(j%3)*3,"#A55540","earth",at+.14+j*.025);
            add({kind:"flow",id:id("evsRustWater"),x,y:155,len:81,spread:115,count:8,speed:1.4,size:5,color:water},at+.10);
          }
        }
        text(251,416,"Iron",25,.66);text(647,416,"Iron exposed to air and water",24,.75);
        footer(d,"Rust is a new substance.");
      }
      return;
    case "solar_eclipse": case "lunar_eclipse": case "revolution": {
      const isSolar=scene==="solar_eclipse";
      header(d,scene==="revolution"?"Earth goes around the Sun":isSolar?"A solar eclipse":"A lunar eclipse");
      rect(78,112,745,280,"#293F61","accent",.13);
      circle(scene==="revolution"?453:183,248,60,gold,"warm",.21);
      text(scene==="revolution"?453:183,366,"Sun",23,.29,"#F7F1DF");
      if(scene==="revolution"){
        const x=453,y=248;
        path(orbit(x,y,270,100),"#B7CDE3",undefined,.22,680,3);
        frames(d,16,(i,at)=>{
          if(i<2)return [];
          const angle=(i-2)*Math.PI*2/13;
          const a=x+270*Math.cos(angle),b=y+100*Math.sin(angle);
          return [circle(a,b,17,blue,"accent",at),path(`M ${a-12} ${b+23} L ${a+12} ${b-23}`,"#C6DDE9",undefined,at,0,3)];
        });
        footer(d,"Earth completes one revolution in about one year.");
      }else{
        const first=isSolar?18:38,last=isSolar?38:18;
        const x1=451,x2=695,y=250;
        path(`M 242 ${y-62} L ${x1} ${y-first} L 795 ${y+first*.25} L 795 ${y-first*.25} L ${x1} ${y+first} L 242 ${y+62}`,"#C99A62",undefined,.32,620,3);
        path(`M ${x1} ${y-first} L 799 ${y+first*.25} L 799 ${y-first*.25} L ${x1} ${y+first} Z`,"#344D6F","#1B2A47",.49);
        circle(x1,y,first,isSolar?"#B9B6AD":blue,"accent",.38);
        circle(x2,y,last,isSolar?blue:"#B18A87","accent",.59);
        text(x1,366,isSolar?"Moon":"Earth",22,.63,"#F7F1DF");text(x2,366,isSolar?"Earth":"Moon",22,.72,"#F7F1DF");
        footer(d,isSolar?"The Moon’s shadow falls on part of Earth.":"The Moon passes through Earth’s shadow.");
      }
      return;
    }
    case "cell": case "closed": case "open": case "parallel": case "wire": {
      const title={cell:"The two terminals of a cell",closed:"Close the switch to complete the circuit",open:"An open switch breaks the circuit",parallel:"Separate paths in a parallel circuit",wire:"A metal core with an insulating cover"};
      header(d,title[scene]);
      if(scene==="wire"){
        path("M 193 216 H 620 V 305 H 193 Z","accent","#7EA0BC",.17,670);
        path("M 570 241 H 764 V 279 H 570 Z","earth","#DE9E75",.38,620);
        text(290,179,"Plastic cover",25,.41);text(675,331,"Copper core",25,.64);
      }else if(scene==="cell"){
        rect(255,200,356,122,blue,"accent",.19);
        rect(611,230,46,64,gold,"earth",.29);
        text(311,275,"−",43,.42,ink);text(571,275,"+",43,.52,ink);
        text(180,360,"Negative terminal",23,.65);text(695,360,"Positive terminal",23,.71);
      }else{
        const lit=scene!=="open",parallel=scene==="parallel";
        path("M 401 382 H 140 V 166 H 402 M 488 166 H 750 V 382 H 684 M 631 382 H 451 M 399 350 V 414 M 452 364 V 399","earth",undefined,.17,700,6);
        bulb(d,446,166,.25,lit);
        circle(684,382,7,gold,"earth",.38);circle(631,382,7,gold,"earth",.40);
        path(lit?"M 631 382 H 684":"M 631 382 L 677 350","earth",undefined,.49,620,5);
        if(parallel){
          path("M 140 282 H 402 M 488 282 H 750","earth",undefined,.29,650,5);
          bulb(d,446,282,.45,true);
        }
        if(lit){
          frames(d,13,(i,at)=>{
            if(i<6)return [];
            const s=(i-6)/6;
            const x=534+s*178;
            return [circle(x,166,6,gold,"earth",at)];
          });
        }
        footer(d,parallel?"Each bulb has its own complete path.":lit?"The closed loop lets current flow.":"The gap stops current. The bulb stays off.");
      }
      return;
    }
    case "litmus":
      header(d,"Litmus shows a colour change");
      for(const [i,x] of [251,649].entries()){
        const at=.18+i*.15;
        path(`M ${x-119} 174 H ${x-103} L ${x-84} 382 H ${x+86} L ${x+103} 174 H ${x+119}`,"accent",undefined,at,650,5);
        rect(x-86,267,172,111,"#CDE8EC","accent",at+.06);
        const before=rect(x-17,152,34,156,i?pink:blue,"earth",at+.10);
        d.hide(before,.61+i*.06);
        rect(x-17,152,34,156,i?blue:pink,"earth",.61+i*.06);
        text(x,418,i?"Base: red to blue":"Acid: blue to red",25,.72+i*.07);
      }
      return;
    case "heat_spoon": case "convection": case "sea_breeze": case "sunlight": {
      const titles={heat_spoon:"Heat travels along a metal spoon",convection:"Warm fluid rises and cool fluid sinks",sea_breeze:"A daytime sea breeze",sunlight:"Sunlight crosses space"};
      header(d,titles[scene]);
      if(scene==="heat_spoon"){
        path("M 150 218 H 374 L 357 382 H 169 Z","accent",blue,.19,680);
        path("M 245 301 L 700 137","earth",undefined,.27,720,16);
        for(let i=0;i<8;i++)circle(264+i*57,294-i*20,9,[red,gold][i%2]!,"earth",.39+i*.05);
        footer(d,"Thermal energy spreads toward the cooler end.");
      }else if(scene==="convection"){
        rect(179,142,544,245,blue,"accent",.16);
        rect(350,380,200,28,gold,"warm",.25);
        for(const [index,[x1,y1,x2,y2]] of [[289,328,289,183],[335,175,573,175],[613,188,613,331],[563,346,335,346]].entries()){
          arrow(d,x1!,y1!,x2!,y2!,.36+index*.10,index<2?red:water);
        }
        footer(d,"A circulation transfers thermal energy through the fluid.");
      }else if(scene==="sea_breeze"){
        rect(81,130,737,258,"#DCECF5","accent",.14);
        path("M 82 303 H 450 V 385 H 82 Z","accent",blue,.21,620);
        path("M 450 306 Q 644 233 816 296 V 388 H 450 Z","earth",earth,.29,620);
        circle(717,176,37,gold,"warm",.29);
        arrow(d,638,284,639,187,.37,red);
        arrow(d,580,192,294,192,.51,red);
        arrow(d,263,213,263,293,.59,water);
        arrow(d,297,303,574,303,.68,water);
        footer(d,"Cooler air moves from the sea toward the warmer land.");
      }else{
        circle(186,242,63,gold,"warm",.17);
        circle(714,243,44,blue,"accent",.22);
        for(let i=0;i<5;i++)path(`M 262 ${201+i*20} q 19 -11 39 0 t 39 0 t 39 0 t 39 0 t 39 0 t 39 0 t 39 0 t 39 0 t 39 0`,"warm",undefined,.30+i*.083,700,4);
        footer(d,"Radiation can cross empty space.");
      }
      return;
    }
    case "circulation": case "digestion": case "breathing": {
      const title={circulation:"The heart pumps blood through vessels",digestion:"Food moves through the digestive tract",breathing:"Air moves in and out of the lungs"};
      header(d,title[scene]);
      path("M 347 132 Q 451 108 554 133 L 649 201 L 618 395 H 286 L 253 202 Z","earth","#D0DFE8",.15,700,4);
      if(scene==="circulation"){
        path("M 452 286 C 404 248 416 195 451 220 C 486 191 521 234 452 286 Z","earth",red,.27,620);
        path("M 457 221 C 457 127 595 154 581 224 C 573 362 470 362 454 281","earth",red,.36,650,4);
        path("M 451 281 C 407 371 308 343 318 225 C 327 166 414 145 450 224","earth",blue,.44,650,4);
        const pathPoints=[
          [457,221],[485,177],[530,169],[564,182],[579,218],
          [570,271],[545,302],[511,317],[478,308],[454,281],
          [431,314],[390,329],[349,301],[327,265],[318,226],
          [334,188],[373,176],[414,192],[450,224],
        ];
        frames(d,pathPoints.length,(i,at)=>{
          const [x,y]=pathPoints[i]!;
          return [circle(x!,y!,7,gold,"earth",at)];
        });
        footer(d,"Vessels carry blood away from the heart and back to it.");
      }else if(scene==="digestion"){
        path("M 424 157 Q 449 139 474 158 Q 457 177 428 163 Z","earth",pink,.23);
        path("M 450 169 V 260","earth",undefined,.30,650,11);
        path("M 448 247 Q 503 230 508 262 Q 507 308 455 299 Q 418 280 448 247 Z","earth",pink,.42,650);
        path("M 457 300 Q 408 311 423 327 H 488 V 345 H 423 V 363 H 489","earth",undefined,.55,730,10);
        const points=[[449,157],[449,182],[449,204],[449,228],[449,250],[467,274],[455,293],[437,314],[475,328],[462,348],[486,362]];
        frames(d,points.length,(i,at)=>[circle(points[i]![0]!,points[i]![1]!,7,gold,"earth",at)]);
        footer(d,"Mouth → food pipe → stomach → intestine");
      }else{
        path("M 450 140 V 212 L 380 276 M 450 212 L 520 275","accent",undefined,.25,750,8);
        frames(d,13,(i,at)=>{
          const r=1+Math.sin(i*Math.PI/6)*.12;
          return [
            path(orbit(380,270,45*r,73*r),"earth",pink,at),
            path(orbit(520,270,45*r,73*r),"earth",pink,at),
          ];
        });
        footer(d,"Breathing moves air. Gas exchange takes place in the lungs.");
      }
      return;
    }
    case "plant_water": case "leaf": case "vapour": {
      const title={plant_water:"Follow water from roots to leaves",leaf:"Leaves make sugar using light",vapour:"Water vapour leaves through stomata"};
      header(d,title[scene]);
      path("M 456 382 V 190 M 456 287 Q 376 227 315 250 M 456 248 Q 535 182 596 212","good",undefined,.15,700,13);
      path("M 309 248 Q 307 193 402 254 Q 349 303 309 248 Z M 591 212 Q 599 156 501 217 Q 553 263 591 212 Z",teal,grass,.24,650,4);
      path("M 456 375 Q 375 386 338 418 M 456 375 Q 498 386 554 418","earth",undefined,.25,570,6);
      if(scene==="plant_water"){
        for(let i=0;i<5;i++)arrow(d,455,382-i*41,455,355-i*41,.35+i*.088,water);
        footer(d,"Xylem carries water upward from the roots.");
      }else if(scene==="leaf"){
        circle(227,164,36,gold,"warm",.20);
        arrow(d,268,170,322,226,.34,"warm");
        arrow(d,224,291,306,262,.48,water);
        arrow(d,596,207,713,165,.62,teal);
        text(215,341,"Carbon dioxide",23,.68);
        text(710,145,"Oxygen",23,.75);
        footer(d,"The plant uses water, carbon dioxide and light to make sugar.");
      }else{
        add({kind:"flow",id:id("evsLeafVapour"),x:553,y:207,len:99,spread:68,count:14,speed:1.9,size:5,up:true,color:water},.36);
        add({kind:"flow",id:id("evsLeafVapour"),x:356,y:245,len:105,spread:65,count:14,speed:1.9,size:4,up:true,color:water},.47);
        footer(d,"Water leaves the leaf as vapour.");
      }
      return;
    }
    case "shadow": case "mirror": case "pinhole": case "materials": {
      const title={shadow:"An object blocks part of a beam",mirror:"A plane mirror reflects light",pinhole:"A small hole makes an inverted image",materials:"Different materials transmit different amounts of light"};
      header(d,title[scene]);
      if(scene==="shadow"){
        circle(172,243,36,gold,"warm",.18);
        path("M 207 242 L 744 145 V 341 Z","warm","#F9E9B1",.27,700);
        rect(405,200,54,85,gray,"earth",.39);
        rect(748,126,18,231,"#BACBD8","accent",.33);
        path("M 456 200 L 746 166 V 320 L 456 285 Z","accent","#7289A5",.52,700);
        footer(d,"A shadow appears on the screen where light is blocked.");
      }else if(scene==="mirror"){
        rect(446,120,24,266,"#C0DAE8","accent",.19);
        path("M 182 249 H 693","earth",undefined,.24,580,3);
        arrow(d,242,331,455,249,.36,"warm");
        arrow(d,455,249,242,166,.54,water);
        text(670,208,"Mirror",25,.67);
        footer(d,"The incoming and reflected rays make equal angles with the normal.");
      }else if(scene==="pinhole"){
        rect(378,129,378,258,"#DDE9F0","accent",.18);
        path("M 382 132 V 250 M 382 266 V 384 M 751 134 V 382","earth",undefined,.22,620,7);
        arrow(d,203,299,203,215,.27,red);
        path("M 203 215 L 381 257 L 749 344 M 203 299 L 381 257 L 749 170","warm",undefined,.46,900,4);
        arrow(d,748,170,748,344,.72,red);
        footer(d,"Rays cross at the hole, so the image appears upside down.");
      }else{
        for(const [i,x] of [160,447,735].entries()){
          const at=.18+i*.15;
          rect(x-82,142,164,211,"#D7E8F0","accent",at);
          rect(x-12,165,24,166,["#ADD3E9","#91AEC2","#667989"][i]!,"earth",at+.06);
          path(`M ${x-78} 235 h 67`,"warm",undefined,at+.10,420,4);
          if(i<2)path(`M ${x+13} 235 ${i===0?"h 63":"l 62 -29 M "+(x+13)+" 235 l 62 27"}`,"warm",undefined,at+.18,540,4);
          text(x,413,["Transparent","Translucent","Opaque"][i]!,25,at+.25);
        }
      }
      return;
    }
    case "pendulum": case "bus_speed": case "car_speed": case "motion_graph": {
      const title={pendulum:"One complete pendulum swing",bus_speed:"Distance divided by time",car_speed:"Distance divided by time",motion_graph:"A distance–time graph"};
      header(d,title[scene]);
      if(scene==="pendulum"){
        path("M 338 144 H 561 M 450 123 V 158","earth",undefined,.16,610,7);
        frames(d,21,(i,at)=>{
          const theta=.69*Math.cos(i/20*Math.PI*2),x=450+194*Math.sin(theta),y=159+194*Math.cos(theta);
          return [path(`M 450 157 L ${x} ${y}`,"earth",undefined,at,0,5),circle(x,y,23,blue,"accent",at)];
        });
        footer(d,"One side → the other side → back to the start");
      }else if(scene==="bus_speed"||scene==="car_speed"){
        path("M 131 342 H 769 M 131 382 H 769","earth",undefined,.17,680,5);
        frames(d,13,(i,at)=>{
          const x=144+i*44;
          return [rect(x,262,113,70,blue,"accent",at),rect(x+12,270,20,27,pale,"earth",at),rect(x+39,270,20,27,pale,"earth",at),
            circle(x+23,337,15,gray,"earth",at),circle(x+91,337,15,gray,"earth",at)];
        });
        footer(d,scene==="car_speed"?"120 km ÷ 3 h = 40 km/h.":"60 km ÷ 2 h = 30 km/h.");
      }else{
        path("M 180 140 V 381 H 765","earth",undefined,.16,700,5);
        for(let i=0;i<4;i++){
          const x=180+i*166,y=i===3?224:381-i*79;
          const at=.25+i*.16;
          if(i)path(`M ${x-166} ${i===3?224:y+79} L ${x} ${y}`,"accent",undefined,at,620,5);
          circle(x,y,7,blue,"accent",at);
        }
        text(459,419,"Time",23,.70);text(119,147,"Distance",23,.64);
        footer(d,"A rising line shows movement. A flat line shows a stop.");
      }
      return;
    }
    case "familiar_acids": case "acidic_foods": {
      header(d,"Some familiar acidic foods");
      const labels=["Lemon","Vinegar",scene==="familiar_acids"?"Tamarind":"Curd"];
      for(const [i,x] of [180,450,720].entries()){
        const at=.17+i*.16;
        rect(x-105,136,210,227,"#E2EBD4","good",at);
        if(i===0){
          circle(x,244,62,gold,"earth",at+.07);
          circle(x,244,44,pale,"earth",at+.10);
          for(let j=0;j<6;j++){
            const a=j*Math.PI/3;
            path(`M ${x} 244 L ${x+42*Math.cos(a)} ${244+42*Math.sin(a)}`,"warm",undefined,at+.12,510,3);
          }
        }else if(i===1){
          rect(x-36,189,72,136,pale,"earth",at+.07);
          rect(x-26,174,52,24,gray,"earth",at+.12);
          rect(x-30,244,60,49,blue,"accent",at+.17);
        }else if(scene==="familiar_acids"){
          path(`M ${x-65} 248 Q ${x-39} 180 ${x} 230 Q ${x+33} 200 ${x+56} 245 Q ${x+36} 301 ${x+7} 271 Q ${x-39} 299 ${x-65} 248 Z`,"earth",earth,at+.09,650);
        }else{
          path(`M ${x-70} 243 H ${x+70} Q ${x+44} 319 ${x} 318 Q ${x-48} 318 ${x-70} 243 Z`,"earth",blue,at+.08,600);
          path(orbit(x,243,68,13),"earth",pale,at+.13);
        }
        text(x,412,labels[i]!,24,at+.18);
      }
      return;
    }
    case "satellite":
      header(d,"A satellite relays a communication signal");
      rect(91,128,716,264,"#D7E9F1","accent",.13);
      rect(410,169,79,49,gold,"earth",.23);
      rect(305,172,95,44,blue,"accent",.27);
      rect(498,172,95,44,blue,"accent",.32);
      path("M 224 351 v -55 m -48 10 q 43 16 75 -35 M 673 351 v -55 m -36 -27 q 44 64 82 36","earth",undefined,.4,680,6);
      arrow(d,232,289,414,218,.57,red);arrow(d,485,218,677,287,.67,water);
      footer(d,"A signal can travel between distant places.");
      return;
    case "observe":
      header(d,"Use observations to check an idea");
      path("M 113 352 Q 324 266 520 362 Q 670 271 787 343","good",undefined,.15,700,5);
      for(let i=0;i<5;i++){
        path(`M ${198+i*86} 367 q -21 -65 10 -121 q 27 38 -10 121 Z`,teal,grass,.20+i*.077,620);
      }
      circle(570,231,65,"#D7EAEF","accent",.36);
      path("M 615 278 L 688 355","earth",undefined,.43,700,13);
      path("M 539 251 Q 611 248 592 205 Q 551 211 539 251 Z",teal,grass,.54,620);
      path("M 542 252 L 587 212","good",undefined,.57,510,3);
      footer(d,"Record what you see before drawing a conclusion.");
      return;
    case "metal_sheet": case "metal_wire": case "ringing": {
      const titles={metal_sheet:"Malleability: metal can form a sheet",metal_wire:"Ductility: metal can form a wire",ringing:"Sonority: a metal bell rings"};
      header(d,titles[scene]);
      if(scene==="metal_sheet"){
        path("M 148 340 H 755","earth",undefined,.16,640,9);
        frames(d,13,(i,at)=>{
          const w=102+i*26,h=114-i*7;
          return [rect(450-w/2,333-h,w,h,"#B3C8D5","accent",at)];
        });
        footer(d,"The metal spreads out as it gets thinner.");
      }else if(scene==="metal_wire"){
        rect(341,160,146,214,"#A8BFCD","accent",.18);
        circle(414,268,26,"#60788C","earth",.29);
        path("M 103 269 H 383","earth",undefined,.33,850,15);
        path("M 436 268 H 646 Q 748 268 722 332 Q 696 386 644 341","warm",undefined,.52,800,7);
        footer(d,"A metal can be drawn out into a long, thinner wire.");
      }else{
        frames(d,15,(i,at)=>{
          const x=450+Math.cos(i*.62)*22;
          return [
            path(`M 450 144 L ${x} 217 M ${x-92} 335 Q ${x-57} 290 ${x-47} 235 Q ${x} 199 ${x+47} 235 Q ${x+57} 290 ${x+92} 335 Z`,"earth",gold,at),
            circle(x,350,15,pink,"earth",at),
          ];
        });
        for(let i=0;i<4;i++)path(`M ${564+i*32} ${244-i*7} q 28 30 0 ${44+i*7}`,"accent",undefined,.39+i*.10,480,4);
        footer(d,"The vibrating bell produces the ringing sound.");
      }
      return;
    }
  }
}
