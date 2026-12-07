import type { evsDrawing } from "./drawEvsNature.js";

type Board = ReturnType<typeof evsDrawing>;
export const class10ScienceScenes = [
  "refraction", "prism", "convex_focus", "moments", "gravity", "resistance_graph",
  "heat_flow", "expansion", "neuron", "diffusion", "uniform_solution", "punnett",
  "red_blood_cell", "chromatids", "saturation", "rain_collection",
] as const;

type Scene = typeof class10ScienceScenes[number];
const ice = "#D7EDF7", aqua = "#8BD1E9", moss = "#B6D69F";
const gold = "#EAC67B", warm = "#EAA393", ink = "#233648";

function arrow(d: Board, x1: number, y1: number, x2: number, y2: number, start: number, stroke = "accent") {
  d.add({kind:"arrow",id:d.id("evsScienceArrow"),x1,y1,x2,y2,stroke,width:5},start,660);
}

export function drawClass10Science(scene: Scene, d: Board) {
  const {text,path,circle,rect} = d;
  switch (scene) {
    case "refraction":
      text(450,58,"Light bends at an air–water boundary",33);
      rect(115,236,670,155,ice,"accent",.19);
      path("M 450 104 V 394","earth",undefined,.26,700,3);
      text(717,208,"Air",28,.27);
      text(717,298,"Water",28,.33,ink);
      arrow(d,253,116,450,236,.38);
      arrow(d,450,236,528,376,.62,"good");
      text(526,121,"Normal",25,.43);
      text(450,452,"The ray bends towards the normal as it enters water.",28,.85);
      return;
    case "prism": {
      text(450,58,"A glass prism disperses white light",33);
      path("M 429 110 L 352 331 H 540 Z","accent",ice,.20,800,6);
      arrow(d,120,216,392,216,.36,"earth");
      text(226,184,"White light",25,.38);
      const colours=["#EF674D","#F29347","#DCAA29","#419F74","#459CE8","#687DCB","#A178C1"];
      for (const [i,colour] of colours.entries()) {
        const exitY=231+i*6,exitX=429+(540-429)*(exitY-110)/(331-110);
        path(`M 392 216 L ${exitX} ${exitY} L 752 ${260+i*19}`,colour,undefined,.49+i*.038,680,5);
      }
      text(796,265,"Red",24,.72);
      text(798,381,"Violet",24,.80);
      text(450,452,"Red bends the least. Violet bends the most.",27,.87);
      return;
    }
    case "convex_focus":
      text(450,58,"A convex lens focuses light from a distant object",31);
      path("M 105 254 H 777","earth",undefined,.17,740,3);
      path("M 450 114 Q 385 254 450 394 Q 515 254 450 114 Z","accent",ice,.25,850,5);
      path("M 654 126 V 365","earth",undefined,.34,650,7);
      text(705,136,"Screen",25,.40);
      for (const [i,y] of [170,211,297,338].entries()) {
        path(`M 131 ${y} H 450 L 654 254`,"good",undefined,.45+i*.065,750,5);
      }
      circle(654,254,9,gold,"earth",.75);
      text(548,376,"Focal length",25,.78);
      path("M 450 397 V 415 H 654 V 390","earth",undefined,.80,660,4);
      text(450,458,"Parallel rays converge at the focal plane.",28,.88);
      return;
    case "moments":
      text(450,58,"Equal turning effects balance the scale",33);
      path("M 450 268 L 404 360 H 496 Z","earth",gold,.20,750,5);
      rect(171,244,558,25,ice,"accent",.29);
      path("M 310 269 V 335 M 660 269 V 335","earth",undefined,.43,700,4);
      rect(269,335,82,45,warm,"earth",.53);
      rect(631,335,58,40,moss,"earth",.59);
      text(310,366,"W₁",26,.57,ink);
      text(660,366,"W₂",26,.64,ink);
      path("M 310 215 H 450 M 450 215 H 660 M 310 205 V 227 M 450 205 V 227 M 660 205 V 227","earth",undefined,.63,650,4);
      text(380,195,"d₁",26,.70);
      text(555,195,"d₂",26,.74);
      text(450,454,"At balance, W₁ × d₁ = W₂ × d₂",30,.85);
      return;
    case "gravity":
      text(450,58,"Gravity pulls both masses towards each other",34);
      circle(252,251,70,ice,"accent",.20);
      circle(645,251,46,gold,"earth",.30);
      text(252,260,"m₁",31,.38,ink);
      text(645,260,"m₂",31,.44,ink);
      arrow(d,329,251,432,251,.49,"good");
      arrow(d,569,251,466,251,.62,"good");
      path("M 252 366 H 645 M 252 354 V 378 M 645 354 V 378","earth",undefined,.73,640,4);
      text(450,406,"Distance between centres, r",26,.79);
      text(450,464,"F = G × m₁m₂ / r²",31,.88);
      return;
    case "resistance_graph":
      text(450,58,"The slope of the voltage–current graph is resistance",30);
      arrow(d,241,363,697,363,.18,"earth");
      arrow(d,241,363,241,111,.24,"earth");
      text(701,395,"I (A)",26,.32);
      text(199,130,"V (V)",25,.35);
      path("M 241 363 L 645 143","accent",undefined,.43,940,6);
      path("M 345 306 H 551 V 194","good",undefined,.60,730,5);
      circle(345,306,6,gold,"earth",.65);
      circle(551,194,6,gold,"earth",.70);
      text(447,343,"ΔI",24,.74);
      text(581,250,"ΔV",24,.78);
      text(450,456,"At constant temperature, resistance = ΔV / ΔI.",28,.86);
      return;
    case "heat_flow": {
      text(450,58,"Net heat moves from hotter to cooler",35);
      const stages=[["Hotter","Cooler"],["Cooling","Warming"],["Same temperature","Same temperature"]] as const;
      for (const [i,[a,b]] of stages.entries()) {
        const y=111+i*100,at=.19+i*.21,fill=i===2?moss:warm;
        rect(125,y,228,67,fill,"earth",at);
        rect(545,y,228,67,i===2?moss:ice,"accent",at);
        text(239,y+43,a,27,at+.07,ink);
        text(659,y+43,b,27,at+.085,ink);
        if (i<2) arrow(d,381,y+32,516,y+32,at+.115,"warm");
      }
      text(450,449,"At the same temperature there is no net heat transfer.",26,.87);
      return;
    }
    case "expansion":
      text(450,58,"Heating increases the length of a metal rod",33);
      rect(195,154,425,46,ice,"accent",.22);
      text(167,185,"Cool",25,.29);
      rect(195,310,502,46,warm,"earth",.42);
      text(167,341,"Hot",25,.50);
      path("M 620 211 V 392 M 695 360 V 392","earth",undefined,.61,690,4);
      arrow(d,620,391,695,391,.71,"good");
      text(657,421,"ΔL",24,.77);
      text(450,472,"Increase in length = α × original length × temperature rise",26,.85);
      return;
    case "neuron": {
      text(450,58,"A nerve impulse moves along a neuron",33);
      path("M 234 225 L 159 176 L 122 143 M 159 176 L 110 181 M 224 246 L 148 248 L 102 215 M 148 248 L 111 286 M 238 275 L 177 307 L 126 316 M 177 307 L 153 345","accent",undefined,.18,980,7);
      circle(271,250,56,ice,"accent",.28);
      circle(270,249,17,gold,"earth",.35);
      path("M 325 250 H 701 M 701 250 L 752 212 M 701 250 L 769 250 M 701 250 L 752 289","earth",undefined,.37,860,7);
      arrow(d,173,357,726,357,.59,"good");
      text(147,389,"Dendrites",25,.60);
      text(274,147,"Cell body",25,.66);
      text(537,228,"Axon",26,.72);
      text(738,389,"Terminals",25,.78);
      text(450,449,"Dendrites receive the signal. The axon carries it away.",27,.86);
      return;
    }
    case "diffusion":
    case "uniform_solution": {
      const solution=scene==="uniform_solution";
      text(450,58,solution?"A mixed solution is uniform throughout":"Particles spread out by diffusion",33);
      rect(116,116,668,280,ice,"accent",.16);
      if (!solution) {
        let previous:string[]=[];
        for (let frame=0;frame<7;frame++) {
          const fraction=frame/6,at=.24+frame*.09;
          previous.forEach(id=>d.hide(id,at));
          previous=Array.from({length:16},(_,i)=>{
            const x=176+(i%4)*42+fraction*((i*113)%448);
            const y=151+((i*59+frame*(i%3-1)*8+225)%208);
            return circle(x,y,9,gold,"earth",at);
          });
        }
      } else {
        for (let i=0;i<24;i++)circle(155+(i%8)*83,155+Math.floor(i/8)*91+(i%2)*21,9,gold,"earth",.24+i*.017);
        path("M 142 130 H 287 V 214 H 142 Z M 611 297 H 756 V 381 H 611 Z","good",undefined,.71,680,5);
      }
      text(450,452,solution?"Equal samples have the same proportion of dissolved salt.":"Net movement is from higher to lower concentration.",27,.87);
      return;
    }
    case "punnett": {
      text(450,58,"Join one allele from each heterozygous parent",33);
      const genotypes=["TT","Tt","Tt","tt"];
      text(363,134,"T",30,.23);
      text(541,134,"t",30,.25);
      text(219,222,"T",30,.28);
      text(219,322,"t",30,.30);
      for (const [i,alleles] of genotypes.entries()) {
        const x=288+i%2*178,y=151+Math.floor(i/2)*100,at=.34+i*.105;
        rect(x,y,150,86,i===3?gold:moss,"accent",at);
        text(x+75,y+54,alleles,33,at+.06,ink);
      }
      text(450,405,"Genotypes   1 TT : 2 Tt : 1 tt",27,.79);
      text(450,454,"Phenotypes   3 tall : 1 dwarf",27,.86);
      return;
    }
    case "red_blood_cell":
      text(450,57,"A red blood cell is a biconcave disc",35);
      path("M 365 242 C 365 340 151 340 151 242 C 151 144 365 144 365 242 Z","earth",warm,.19,860,6);
      path("M 309 241 C 309 283 206 283 206 241 C 206 199 309 199 309 241 Z","earth",gold,.36,720,5);
      path("M 489 203 Q 575 218 628 227 Q 683 218 769 203 V 281 Q 684 269 628 256 Q 572 269 489 281 Z","earth",warm,.51,900,6);
      text(259,382,"Face view",27,.75);
      text(629,382,"Cross-section",27,.79);
      text(450,452,"The centre is thinner on both sides. A mature cell has no nucleus.",25,.87);
      return;
    case "chromatids":
      text(450,57,"Sister chromatids join at a centromere",35);
      path("M 314 128 C 320 176 401 217 450 248 C 402 279 324 327 308 368","accent",undefined,.23,990,20);
      path("M 585 128 C 579 176 499 217 450 248 C 498 279 576 327 592 368","good",undefined,.43,990,20);
      circle(450,248,17,gold,"earth",.64);
      path("M 471 245 L 567 214 H 690","earth",undefined,.70,670,4);
      text(694,190,"Centromere",26,.76);
      text(450,452,"A copied chromosome has two sister chromatids.",28,.86);
      return;
    case "saturation": {
      text(450,57,"At saturation, added salt stays undissolved",33);
      path("M 249 168 L 278 394 H 620 L 651 168","accent",undefined,.19,760,7);
      path("M 265 255 H 639 L 620 393 H 278 Z","accent",ice,.26,680,4);
      for(let i=0;i<18;i++)circle(298+i%6*60,276+Math.floor(i/6)*44+(i%2)*11,7,gold,"earth",.36+i*.013);
      arrow(d,450,121,450,250,.59,"earth");
      path("M 290 389 Q 349 363 406 384 Q 480 361 551 381 Q 588 367 615 389 Z","earth",gold,.74,600,4);
      text(450,450,"Once saturated at this temperature, extra solid collects at the bottom.",25,.88);
      return;
    }
    case "rain_collection":
      text(450,57,"Collect rainwater from a roof",34);
      path("M 219 384 V 250 H 493 V 384","earth",ice,.20,760,6);
      path("M 128 390 H 784","earth",undefined,.22,660,5);
      path("M 177 248 L 350 159 L 525 248 Z","earth",warm,.29,800,6);
      rect(582,272,133,116,ice,"accent",.32);
      path("M 513 249 H 551 V 288 H 581","accent",undefined,.43,850,8);
      for(let i=0;i<8;i++)path(`M ${331+i*25} ${93+i%2*20} l -13 30`,"accent",undefined,.41+i*.039,660,4);
      arrow(d,414,196,509,245,.64,"good");
      arrow(d,519,249,549,280,.74,"good");
      path("M 587 335 H 710 V 384 H 587 Z","accent",aqua,.80,660,4);
      arrow(d,648,389,648,435,.84,"good");
      text(741,461,"Groundwater recharge",22,.88);
      return;
  }
}
