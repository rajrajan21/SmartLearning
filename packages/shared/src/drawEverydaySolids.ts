import type { BoardObject, ClassAction } from "./classroom.js";

type Shape = "cuboid" | "cube" | "cylinder" | "cone" | "sphere";
type Stage = "intro" | Shape | "combined" | "rocket" | "edge" | "flat" | "mixed" | "square_faces" | "cuboid_faces" | "cylinder_faces" | "cone_faces" | "sphere_surface" | "face_edge_corner" | "straight_and_curved";
const examples = {
  cuboid: ["Cuboid", "Brick · matchbox · book"],
  cube: ["Cube", "Dice · sugar cube"],
  cylinder: ["Cylinder", "Can · pipe · candle"],
  cone: ["Cone", "Party hat · ice cream cone · funnel"],
  sphere: ["Sphere", "Ball · marble"],
} as const;

export function drawEverydaySolids(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix: string)=>string) {
  function add(object:BoardObject,at=0,ms=0) {
    objects.push(object);
    actions.push({do:ms?"draw":"show",target:object.id,at,ms});
    return object.id;
  }
  function text(x:number,y:number,value:string,size:number,at=0,color="ink"){
    add({kind:"text",id:id("solidExampleText"),x,y,text:value,size,color,anchor:"middle"},at);
  }
  function solid(shape:Shape,x:number,y:number,size:number,at=0) {
    const target=add({kind:"solid",id:id("exampleSolid"),shape,x,y,size,color:shape==="cone"?"warm":"accent"},at);
    actions.push({do:"spin",target,at,rate:31});
    return target;
  }
  const properties = {
    square_faces: { shape: "cube", title: "A cube has six matching square faces", note: "All six faces are flat squares", mark: "faces" },
    cuboid_faces: { shape: "cuboid", title: "A cuboid has flat faces", note: "A cube is a cuboid with square faces", mark: "faces" },
    cylinder_faces: { shape: "cylinder", title: "A cylinder has two flat ends", note: "One curved surface wraps around the side", mark: "none" },
    cone_faces: { shape: "cone", title: "A cone has a round base and a tip", note: "One flat base and one curved surface", mark: "none" },
    sphere_surface: { shape: "sphere", title: "A sphere is curved all the way around", note: "No flat faces and no edges", mark: "none" },
  } as const;
  if (stage in properties) {
    const property = properties[stage as keyof typeof properties];
    text(450,67,property.title,36);
    const target=solid(property.shape,450,243,184,0.12);
    if(property.mark!=="none")actions.push({do:"mark",target,mode:property.mark,at:0.30});
    text(450,425,property.note,30,0.53);
    return;
  }
  if (stage==="face_edge_corner") {
    text(450,67,"Faces, edges and corners meet",36);
    for(const [i,mode] of (["faces","edges","corners"] as const).entries()){
      const x=165+i*285,at=0.11+i*0.22;
      const target=solid("cube",x,242,119,at);
      actions.push({do:"mark",target,mode,at});
      text(x,396,["Face","Edge","Corner"][i]!,28,at);
    }
    return;
  }
  if (stage==="straight_and_curved") {
    text(450,67,"Straight and curved edges",36);
    const tube=solid("cylinder",255,242,164,0.14);
    const cube=solid("cube",645,242,153,0.42);
    actions.push({do:"mark",target:tube,mode:"edges",at:0.22},{do:"mark",target:cube,mode:"edges",at:0.5});
    text(255,418,"Cylinder: curved edges",29,0.25);
    text(645,418,"Cube: straight edges",29,0.55);
    return;
  }
  if (stage in examples) {
    const shape=stage as Shape;
    const [label,items]=examples[shape];
    text(450,67,label,41);
    solid(shape,450,245,190,0.18);
    text(450,427,items,31,0.47);
    return;
  }
  if(stage==="intro"){
    text(450,68,"Match a solid shape to a real object",36);
    const shapes=["cuboid","cube","cylinder","cone","sphere"] as const;
    shapes.forEach((shape,i)=>{
      const x=110+170*i,at=0.11+i*0.12;
      solid(shape,x,224,102,at);
      text(x,345,examples[shape][0]!,23,at);
    });
    return;
  }
  if(stage==="edge"){
    text(450,67,"A sphere has no edges",38);
    solid("sphere",450,241,190,0.16);
    text(450,422,"There is no line where two faces meet.",30,0.53);
    return;
  }
  if(stage==="flat"||stage==="mixed"){
    text(450,67,stage==="flat"?"Only flat faces":"Flat and curved faces",39);
    const pair=stage==="flat"?["cube","cuboid"] as const:["cylinder","cone"] as const;
    pair.forEach((shape,i)=>{
      const x=270+i*360,at=0.2+i*0.28;
      solid(shape,x,245,174,at);
      text(x,421,examples[shape][0]!,29,at);
    });
    return;
  }
  text(450,67,stage==="rocket"?"Shapes in a rocket":"Some objects combine solid shapes",36);
  if(stage==="combined"){
    solid("cylinder",282,221,124,0.15);
    solid("cone",627,218,124,0.34);
    text(450,245,"+",48,0.3);
    text(450,411,"Look at each part of an object.",30,0.57);
    return;
  }
  add({kind:"poly",id:id("rocketNose"),points:[[449,120],[394,216],[504,216]],fill:"#EFA788",stroke:"warm",width:4},0.14);
  add({kind:"rect",id:id("rocketBody"),x:394,y:216,w:110,h:153,rx:12,fill:"#A9C5F0",stroke:"accent",width:4},0.30);
  add({kind:"rect",id:id("rocketFin"),x:370,y:332,w:24,h:58,fill:"#A4CEB1",stroke:"good",width:4},0.55);
  add({kind:"rect",id:id("rocketBooster"),x:509,y:269,w:30,h:100,rx:12,fill:"#A9C5F0",stroke:"accent",width:4},0.45);
  text(624,175,"Nose cone",27,0.2);
  text(657,287,"Cylindrical body",27,0.38);
  text(237,360,"Cuboid part",27,0.63);
}
