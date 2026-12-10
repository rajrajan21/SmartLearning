import type { evsDrawing } from "./drawEvsNature.js";

type Board = ReturnType<typeof evsDrawing>;
export const class5EvsFollowupScenes = [
  "leaf_plate","energy_cards","drying","food_move","animals_move","living_energy","energy_forms",
  "river_source","river_name","river_settlements","river_places","river_uses","river_channels",
  "reuse_items","remaining_waste","explorer","investigation","microbes_variety","helpful_microbes",
  "recharge_village","water_forms","melting_heating","condensing","water_bag",
] as const;
type Scene = typeof class5EvsFollowupScenes[number];
const blue="#A5D6EF", green="#BCDB9A", soil="#D1A178", paper="#FAE8C0", gold="#F2C779", pale="#F5F9FE";

function house(d:Board,x:number,y:number,at:number,square=false){
  d.rect(x-33,y-37,66,48,paper,"earth",at);
  d.path(`M ${x-39} ${y-34} l 39 -35 39 35 z`,"warm",soil,at+.02,230);
  d.rect(x-8,y-12,16,23,square?blue:soil,"earth",at+.06);
}

function water(d:Board,x:number,y:number,at:number) {
  d.path(`M ${x} ${y-33} q 35 41 0 46 q -35 -5 0 -46 z`,"accent",blue,at,350);
}

function leaf(d:Board,x:number,y:number,at:number) {
  d.path(`M ${x-55} ${y} q 55 -59 110 0 q -55 59 -110 0 z M ${x-55} ${y} h 110`,"good",green,at,400);
}

function cards(d:Board,title:string,labels:readonly string[],draw:(x:number,i:number,at:number)=>void){
  d.text(450,62,title,33);
  const width = labels.length === 4 ? 185 : 208;
  for(const [i,label] of labels.entries()){
    const x = 450+(i-(labels.length-1)/2)*(width+26), at=.16+i*.16;
    d.rect(x-width/2,137,width,216,pale,"accent",at);
    draw(x,i,at+.07);
    d.text(x,390,label,24,at+.16);
  }
}

export function drawClass5EvsFollowup(scene:Scene,d:Board){
  const {text,rect,circle,path}=d;
  if(scene==="river_source" || scene==="river_name" || scene==="river_settlements" || scene==="river_places" || scene==="river_uses" || scene==="river_channels" || scene==="recharge_village"){
    const headings={
      river_source:"The Godavari begins near Nashik",
      river_name:"The Godavari is also called Dakshina Ganga",
      river_settlements:"Towns and villages grow alongside the river",
      river_places:"Water reaches homes, schools and fields",
      river_uses:"People use river water in many ways",
      river_channels:"Pipes and canals carry water to different places",
      recharge_village:"Hiware Bazar stores rainwater and helps it soak in",
    };
    text(450,62,headings[scene],32);
    path("M 115 270 L 219 112 L 285 210 L 338 155 L 440 277 Z","good",green,.12,500);
    if(scene==="recharge_village"){
      for(const x of [212,260,308])path(`M ${x} 191 l -21 54`,"accent",undefined,.28,440,4);
      path("M 214 237 Q 330 252 420 310 Q 495 347 586 326","accent",undefined,.39,640,8);
      path("M 422 329 Q 515 305 617 329 Q 520 393 422 329 Z","accent",blue,.53,440);
      for(const x of [482,519,556])path(`M ${x} 356 v 63 l -7 -10 m 7 10 l 7 -10`,"accent",undefined,.71,380,4);
      text(523,458,"Stored rainwater can recharge groundwater",24,.86);
      return;
    }
    path("M 221 191 Q 245 251 373 256 T 573 322 T 790 352","accent",undefined,.23,850,17);
    if(scene==="river_source" || scene==="river_name"){
      circle(221,191,11,gold,"warm",.55);
      text(218,100,"Near Nashik, Maharashtra",22,.56);
      text(622,423,scene==="river_name"?"Godavari · schematic route in southern India":"River flows away from its source",24,.79);
      return;
    }
    house(d,468,168,.31);
    house(d,652,211,.47,true);
    rect(691,386,113,57,green,"good",.54);
    path("M 709 400 l 73 0 m -73 15 h 73 m -73 15 h 73","earth",undefined,.65,330,4);
    text(468,87,"Homes",22,.42);
    text(653,127,scene==="river_uses"?"Workplaces":"School",22,.53);
    text(750,483,"Fields",22,.73);
    if(scene!=="river_settlements"){
      path("M 454 274 L 463 198 M 587 326 L 643 230 M 684 355 L 723 387","good",undefined,.66,580,6);
      text(281,415,scene==="river_channels"?"Water moves through pipes and canals":"A shared source of water",24,.83);
    }
    return;
  }
  if(scene==="leaf_plate"){
    text(450,63,"Join leaves to make a plate",34);
    leaf(d,374,215,.19);leaf(d,473,215,.33);leaf(d,413,270,.48);
    path("M 408 202 l 30 29 m -32 24 l 29 19 m 15 -29 l 29 -24","earth",undefined,.62,390,6);
    text(450,419,"Small twigs hold the overlapping leaves together",27,.82);
    return;
  }
  if(scene==="drying"){
    text(450,61,"Sun, heat and drying clothes",34);
    circle(208,122,42,gold,"warm",.13);
    path("M 272 143 L 405 208 M 253 165 L 355 237","warm",undefined,.32,460,5);
    path("M 289 238 H 727 M 289 222 V 390 M 727 222 V 390","earth",undefined,.15,430,6);
    path("M 409 239 H 568 L 554 359 H 424 Z","accent",blue,.24,410);
    for(const [i,x] of [444,487,530].entries())path(`M ${x} 243 q 16 -23 0 -51 t 0 -46`,"accent",undefined,.47+.09*i,430,4);
    text(450,447,"Heat helps water evaporate from the cloth",26,.83);
    return;
  }
  if(scene==="water_bag" || scene==="melting_heating" || scene==="condensing" || scene==="water_forms"){
    const titles={water_bag:"Set up the water-cycle bag",melting_heating:"Follow ice as it melts and water as it heats",condensing:"Water vapour cools and forms liquid drops",water_forms:"Water can be solid, liquid or gas"};
    if(scene==="water_bag"){
      text(450,61,titles[scene],34);
      circle(674,134,39,gold,"warm",.22);
      path("M 285 146 H 566 L 551 396 H 301 Z M 288 169 H 564","accent",pale,.16,500,5);
      path("M 298 336 Q 340 329 376 336 T 453 336 T 556 337 L 551 396 H 301 Z","accent",blue,.45,500,4);
      text(425,124,"Seal the transparent bag",24,.38);
      text(427,448,"Coloured water stays inside the bag",25,.82);
      return;
    }
    if(scene==="water_forms"){
      cards(d,titles[scene],["Ice · solid","Water · liquid","Vapour · gas"],(x,i,at)=>{
        if(i===0)rect(x-34,205,68,68,blue,"#386581",at);
        if(i===1)water(d,x,246,at);
        if(i===2)for(const offset of [-26,0,26])path(`M ${x+offset} 278 q 20 -22 0 -44 t 0 -43`,"#386581",undefined,at,490,4);
      });
    }else{
      text(450,62,titles[scene],33);
      path("M 295 293 H 605 L 578 391 H 322 Z","earth",paper,.13,420,5);
      if(scene==="melting_heating"){
        const ice=rect(406,307,88,43,blue,"#386581",.24);
        d.hide(ice,.45);
        path("M 310 340 Q 365 324 424 341 T 593 337 L 575 386 H 324 Z","accent",blue,.43,540,4);
        path("M 393 427 l 17 -25 m 40 25 v -25 m 44 25 l -17 -25","warm",undefined,.59,400,5);
      }else{
        path("M 310 345 H 592 L 575 386 H 324 Z","accent",blue,.23,480,4);
        path("M 317 128 Q 448 101 585 128","earth",undefined,.46,360,7);
      }
      for(const [i,x] of [392,447,505].entries())path(`M ${x} 278 q 22 -37 0 -69 t 0 -63`,"accent",undefined,(scene==="condensing"?.21:.63)+i*.055,520,5);
      if(scene==="condensing"){
        for(const [i,x] of [423,481,536].entries())water(d,x,179+i*30,.58+i*.09);
        text(450,454,"Drops collect as vapour cools at the lid",25,.85);
      }else text(450,464,"The ice melts. With more heat, vapour rises.",25,.87);
    }
    return;
  }
  const cardSets = {
    energy_cards:["Match an energy source, a form and a use",["Sun · source","Heat · form","Drying · use"],[0,1,13]],
    food_move:["Food gives us energy to move",["Food","Energy","Movement"],[3,1,4]],
    animals_move:["Animals use energy from food to move",["Run","Fly","Swim"],[4,5,6]],
    living_energy:["Living things need an energy source",["Food","Use energy","Grow and move"],[3,1,4]],
    energy_forms:["Energy can show up in different ways",["Movement","Light","Sound","Heat"],[4,0,7,1]],
    reuse_items:["Keep useful things in use",["Use less","Reuse"],[3,8]],
    remaining_waste:["Some waste still remains",["Food peels","Leftovers","Paper"],[9,3,8]],
    explorer:["Bring your observations together",["Plants","Animals","Water","Sunlight"],[10,5,6,0]],
    investigation:["Detective Disha is collecting food clues",["Food clue","Look closely","Where did it come from?"],[3,11,10]],
    microbes_variety:["Microbes can affect food in different ways",["Some cause spoilage","Some help make food"],[12,3]],
    helpful_microbes:["Some microbes are helpful",["Microbes","Example: curd"],[12,3]],
  } as const;
  const [title, labels, icons]=cardSets[scene];
  cards(d,title,labels,(x,i,at)=>{
    const icon=icons[i];
    switch(icon){
      case 0:circle(x,240,39,gold,"warm",at);break;
      case 1:path(`M ${x+13} 177 l -52 75 h 35 l -13 53 50 -76 h -33 z`,"warm",gold,at,380);break;
      case 2:house(d,x,255,at,true);break;
      case 3:path(`M ${x-51} 216 h 102 q -13 78 -51 78 t -51 -78 z`,"earth",gold,at,400);break;
      case 4:path(`M ${x-59} 240 h 109 l -22 -17 m 22 17 l -22 17`,"good",undefined,at,410,9);break;
      case 5:path(`M ${x-60} 257 q 29 -50 60 -10 q 31 -40 60 10`,"good",undefined,at,380,7);break;
      case 6:water(d,x,244,at);break;
      case 7:for(const r of [14,30,48])path(`M ${x} ${247-r} q ${r} ${r} 0 ${2*r}`,"accent",undefined,at+r/350,300,5);break;
      case 8:rect(x-35,188,70,104,paper,"earth",at);break;
      case 9:path(`M ${x-47} 209 q 96 47 105 6 q -28 119 -105 14 z`,"warm",gold,at,380);break;
      case 10:leaf(d,x,241,at);break;
      case 11:circle(x-12,229,35,blue,"accent",at);path(`M ${x+14} 253 l 38 38`,"earth",undefined,at+.11,330,9);break;
      case 12:for(const [j,dx] of [-38,0,36].entries())circle(x+dx,225+(j%2)*35,13,green,"good",at+j*.09);break;
      case 13:path(`M ${x-65} 208 h 130 m -116 0 v 69 m 100 -69 v 69 m -80 -69 h 60 l -8 49 h -44 z`,"earth",blue,at,430,4);break;
    }
  });
}
