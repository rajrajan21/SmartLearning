import type { evsDrawing } from "./drawEvsNature.js";
type Board=ReturnType<typeof evsDrawing>;
export const class9ScienceScenes=[
  "distance","sound_particles","reflection","pressure_area","pressure_depth","aluminium",
  "carbon","magnetic_field","touch_leaf","wax_plateau","vernier","animals",
] as const;
type Scene=typeof class9ScienceScenes[number];
const blue="#D9ECF3",water="#94CCE5",gold="#F1CF83",green="#ACCF93",paper="#FAEDD3",ink="#24364A",coral="#D78170",earth="#B58D71";
function frames(d:Board,n:number,f:(i:number,at:number)=>string[]){
  let last:string[]=[];
  for(let i=0;i<n;i++){
    const at=.23+.55*i/(n-1);
    last.forEach(item=>d.hide(item,at));
    last=f(i,at);
  }
}
function ray(d:Board,x1:number,y1:number,x2:number,y2:number,at:number,stroke="accent"){
  d.add({kind:"arrow",id:d.id("evs9Arrow"),x1,y1,x2,y2,stroke,width:5},at,630);
}
function clockDraw(d:Board,x:number,y:number,at:number){
  d.circle(x,y,28,paper,"earth",at);
  d.path(`M ${x} ${y-18} v 18 l 13 9`,"earth",undefined,at+.08,550,4);
}
export function drawClass9Science(scene:Scene,d:Board){
  const {rect,path,circle,text}=d;
  switch(scene){
    case "distance":
      text(450,59,"Compare distance and displacement",35);
      rect(85,112,730,288,blue,"accent",.14);
      path("M 156 325 C 212 194 351 225 403 168 C 502 120 568 308 744 230","earth",undefined,.19,1540,9);
      circle(156,325,8,ink,"earth",.20);circle(744,230,8,ink,"earth",.54);
      text(148,363,"Start",26,.24,ink);text(748,275,"Finish",26,.56,ink);
      text(393,147,"Distance follows the path",24,.48,ink);
      ray(d,156,325,744,230,.61,"good");
      text(494,334,"Displacement points from start to finish",26,.84,ink);
      return;
    case "sound_particles":
      text(450,58,"Air particles vibrate along the sound wave",34);
      rect(105,153,689,209,blue,"accent",.13);
      frames(d,8,(i,at)=>Array.from({length:16},(_,j)=>{
        const x=140+j*41+13*Math.sin(j*.72-i*.90);
        return circle(x,253,6,ink,"earth",at);
      }));
      ray(d,178,120,722,120,.30,"accent");
      text(450,101,"Direction of wave travel",24,.43);
      text(450,453,"Particles move back and forth. The pressure pattern travels.",25,.83);
      return;
    case "reflection":
      text(450,58,"Measure both angles from the normal",35);
      rect(108,349,687,28,blue,"accent",.15);
      for(let k=0;k<8;k++)path(`M ${141+k*80} 349 l -14 27`,"earth",undefined,.21,0,3);
      for(let k=0;k<7;k++)path(`M 449 ${162+k*26} v 13`,"earth",undefined,.27,0,3);
      text(450,142,"Normal",28,.34);
      ray(d,238,138,449,349,.34,"warm");
      ray(d,449,349,660,138,.58,"good");
      path("M 397 297 Q 421 274 449 275 Q 477 274 501 297","accent",undefined,.67,750,5);
      text(388,242,"45°",27,.75);text(511,242,"45°",27,.77);
      text(450,444,"Angle of incidence = angle of reflection",26,.85);
      return;
    case "pressure_area":
      text(450,57,"The same force acts on two different areas",32);
      rect(125,289,654,105,earth,"earth",.14);
      rect(285,187,104,110,blue,"accent",.31);
      path("M 549 189 H 604 L 586 321 H 567 Z","accent",blue,.33,700,5);
      ray(d,337,111,337,184,.38,"warm");ray(d,577,111,577,184,.38,"warm");
      text(241,449,"Wider contact · lower pressure",24,.70);
      text(632,449,"Narrower contact · higher pressure",23,.84);
      return;
    case "pressure_depth":
      text(450,60,"Liquid pressure increases with depth",36);
      rect(185,130,530,253,blue,"accent",.14);
      rect(187,173,526,208,water,"accent",.24);
      path("M 193 172 H 707","accent",undefined,.25,750,4);
      for(const [i,y] of [214,279,345].entries()){
        const length=35+i*28,at=.40+i*.13;
        circle(451,y,6,ink,"earth",at);
        ray(d,439,y,439-length,y,at,"earth");ray(d,463,y,463+length,y,at,"earth");
      }
      text(450,445,"Longer arrows represent greater pressure.",26,.84);
      return;
    case "aluminium":
      text(450,60,"Aluminium has 13 electrons in the shell model",34);
      const x=450,y=255;
      for(const [i,n] of [2,8,3].entries()){
        const r=53+i*49,at=.19+i*.17;
        d.add({kind:"circle",id:d.id("evsShell"),cx:x,cy:y,r,stroke:"accent",width:3},at);
        for(let j=0;j<n;j++){
          const a=(j/n+i*.09)*Math.PI*2;
          circle(x+r*Math.cos(a),y+r*Math.sin(a),8,i%2?gold:green,"earth",at+.06+j*.012);
        }
      }
      circle(x,y,20,gold,"earth",.29);text(x,y+8,"Al",23,.40,ink);
      text(450,451,"K shell: 2 · L shell: 8 · M shell: 3",27,.83);
      return;
    case "carbon":
      text(450,60,"Carbon atoms join in chains and rings",35);
      for(let j=0;j<5;j++){
        const x=129+j*61,y=235+(j%2)*40,at=.20+j*.071;
        if(j>0)path(`M ${x-61} ${235+((j-1)%2)*40} L ${x} ${y}`,"earth",undefined,at,530,6);
        circle(x,y,20,blue,"accent",at);text(x,y+8,"C",22,at+.04,ink);
      }
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3,b=(j+1)*Math.PI/3,at=.42+j*.056;
        const x=651+100*Math.cos(a),y=257+100*Math.sin(a);
        path(`M ${x} ${y} L ${651+100*Math.cos(b)} ${257+100*Math.sin(b)}`,"earth",undefined,at,530,6);
        circle(x,y,20,green,"good",at);text(x,y+8,"C",22,at+.04,ink);
      }
      text(450,452,"Catenation | bonds between carbon atoms",27,.84);
      return;
    case "magnetic_field":
      text(450,60,"Trace the field around a bar magnet",35);
      rect(274,208,176,84,coral,"earth",.15);rect(450,208,176,84,water,"accent",.16);
      text(362,266,"N",39,.23,ink);text(536,266,"S",39,.24,ink);
      for(const [i,y] of [43,96,147].entries()){
        const at=.33+i*.12;
        path(`M 276 246 C ${107+i*30} ${y} ${788-i*30} ${y} 624 245 M 277 257 C ${107+i*30} ${496-y} ${788-i*30} ${496-y} 623 257`,"accent",undefined,at,850,4);
      }
      ray(d,421,123,475,123,.62,"earth");ray(d,420,381,473,381,.65,"earth");
      text(450,456,"Outside the magnet, field lines point from north to south.",25,.83);
      return;
    case "touch_leaf":
      text(450,60,"A touch-me-not leaf folds after touch",35);
      path("M 451 391 V 153","good",undefined,.16,750,8);
      frames(d,12,(i,at)=>Array.from({length:10},(_,j)=>{
        const s=j%2?-1:1,y=187+Math.floor(j/2)*38;
        const x=448+s*(82-i*5),end=y-27-i*2;
        return path(`M 450 ${y} Q ${x} ${y-10} ${x} ${end} Q ${(x+450)/2} ${end-4} 450 ${y} Z`,"good",green,at);
      }));
      text(450,451,"The leaflets close toward the centre.",27,.84);
      return;
    case "wax_plateau":
      text(450,60,"The cooling curve levels off as wax solidifies",31);
      ray(d,197,394,756,394,.16,"earth");ray(d,197,395,197,111,.18,"earth");
      text(450,440,"Time",27,.27);text(139,151,"Temperature",23,.29);
      path("M 223 145 L 352 255 H 547 L 691 363","accent",undefined,.31,1400,8);
      path("M 352 257 H 547","good",undefined,.59,730,9);
      text(450,227,"Liquid and solid coexist",25,.79);
      clockDraw(d,694,179,.54);
      return;
    case "vernier":
      text(450,60,"Place the ball gently between the lower jaws",33);
      rect(148,145,625,44,blue,"accent",.14);
      for(let i=0;i<21;i++)path(`M ${165+i*28} 147 v ${i%5===0?28:16}`,"earth",undefined,.18,0,3);
      path("M 205 183 V 338 H 250 V 185 Z","earth",paper,.24,580);
      circle(316,275,66,coral,"earth",.35);
      frames(d,10,(i,at)=>{
        const x=576-i*21.5;
        return [rect(x,155,139,43,paper,"earth",at),path(`M ${x} 192 V 337 H ${x+26} V 192 Z`,"earth",paper,at)];
      });
      text(450,441,"The outer jaws touch opposite sides of the ball.",26,.84);
      return;
    case "animals":
      text(450,60,"Fish and birds move through different habitats",33);
      rect(97,131,346,256,water,"accent",.16);rect(460,131,344,256,blue,"accent",.20);
      frames(d,11,(i,at)=>{
        const x=160+i*21,y=250+(i%2)*7,a=507+i*19,b=269-i*4;
        return [
          path(`M ${x-39} ${y} q 29 -37 63 0 q -36 32 -63 0 l -28 22 v -40 z`,"accent",paper,at),
          path(`M ${x+8} ${y-11} q -14 9 0 21`,"earth",undefined,at,0,4),
          path(`M ${a-36} ${b+7} q 23 -23 47 -22 q 12 -22 34 -6 l 10 4 l -16 7 q -19 28 -75 20 z M ${a-5} ${b} q -4 ${i%2?-40:29} 31 -10`,"earth",paper,at),
        ];
      });
      text(270,441,"Fish | fins and gills",25,.77);text(634,441,"Dove | wings and feathers",25,.83);
      return;
  }
}
