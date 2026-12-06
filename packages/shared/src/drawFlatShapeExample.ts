import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "box" | "open" | "net" | "count_net" | "face" | "common" | "rectangle" | "sides" | "symmetry" | "rangoli" | "join" | "corners";

export function drawFlatShapeExample(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix:string)=>string) {
  function add(object:BoardObject,at=0,ms=0) {
    objects.push(object);
    actions.push({do:ms?"draw":"show",target:object.id,at,ms});
  }
  function text(x:number,y:number,value:string,size=29,at=0) {
    add({kind:"text",id:id("shapeText"),x,y,text:value,size,color:"ink",anchor:"middle"},at);
  }
  function rect(x:number,y:number,w:number,h:number,at=0,fill="#D9E8F9") {
    add({kind:"rect",id:id("shapeRect"),x,y,w,h,fill,stroke:"accent",width:3},at);
  }
  function edge(x1:number,y1:number,x2:number,y2:number,stroke="accent",at=0,ms=0) {
    add({kind:"line",id:id("shapeEdge"),x1,y1,x2,y2,stroke,width:4},at,ms);
  }
  function point(x:number,y:number,at=0) {
    add({kind:"circle",id:id("shapeDot"),cx:x,cy:y,r:7,stroke:"warm",fill:"warm",width:2},at);
  }
  if (stage==="box") {
    text(450,63,"Open a cardboard box",40);
    const target=id("shapeBox");
    add({kind:"solid",id:target,shape:"cube",x:450,y:244,size:209,color:"earth"},0.12);
    actions.push({do:"spin",target,rate:24,at:0.2});
    text(450,428,"Example: a cube-shaped box",30,0.48);
    return;
  }
  if (stage==="open"||stage==="net"||stage==="count_net") {
    text(450,63,stage==="open"?"Open out the flat faces":stage==="net"?"A cube net":"Count the six faces",38);
    const cells=[[322,204],[386,204],[450,204],[514,204],[386,140],[386,268]];
    cells.forEach(([x,y],i)=>{
      const at=stage==="open"?0.10+i*0.12:0;
      rect(x!,y!,64,64,at,i===1?"#ABD6C7":"#D3E4F8");
      if(stage==="count_net")text(x!+32,y!+41,String(i+1),24,0.11+i*0.124);
    });
    text(450,411,"6 square faces",30,stage==="open"?0.76:stage==="count_net"?0.82:0.55);
    return;
  }
  if (stage==="face"||stage==="common"||stage==="rectangle") {
    text(450,63,stage==="face"?"Look at one face of each object":stage==="common"?"What is common about their faces?":"All three faces are rectangles",37);
    ["Matchbox","Book","Biscuit box"].forEach((label,i)=>{
      const x=171+i*279,at=0.12+i*0.18,w=[138,129,161][i]!,h=[77,112,88][i]!;
      add({kind:"path",id:id("shapeObject"),d:`M ${x-w/2} 196 L ${x-w/2+14} 180 L ${x+w/2+14} 180 L ${x+w/2} 196 Z`,fill:"#BB9A83",stroke:"earth",width:3},at);
      rect(x-w/2,196,w,h,at,["#F5CA95","#A8C9B8","#D9CAF3"][i]!);
      if(stage==="rectangle"){
        edge(x-w/2,196,x+w/2,196,"good",at+0.09,280);
        edge(x+w/2,196,x+w/2,196+h,"good",at+0.14,280);
        edge(x+w/2,196+h,x-w/2,196+h,"good",at+0.19,280);
        edge(x-w/2,196+h,x-w/2,196,"good",at+0.24,280);
      }
      text(x,385,label,28,at);
    });
    return;
  }
  if(stage==="sides"){
    text(450,66,"Compare the sides",38);
    rect(176,172,137,137);rect(552,191,178,99);
    text(245,360,"Square",31);text(640,360,"Rectangle",31);
    text(245,416,"Four equal sides",26,0.36);
    text(640,416,"Opposite sides are equal",26,0.60);
    return;
  }
  if(stage==="symmetry"){
    text(450,67,"Fold a square along its diagonal",37);
    rect(350,139,200,200);
    edge(350,339,550,139,"warm",0.16,450);
    add({kind:"poly",id:id("shapeHalf"),points:[[350,139],[550,139],[350,339]],fill:"#94C7AF",stroke:"good",width:3},0.47);
    text(450,419,"The two triangular halves match.",30,0.69);
    return;
  }
  text(450,65,stage==="corners"?"Count sides and corners":stage==="join"?"Join dots to make a rangoli":"Rangoli: begin with dots",36);
  if(stage==="corners"){
    const triangle=[[257,154],[163,312],[351,312]] as const;
    const square=[[551,159],[704,159],[704,312],[551,312]] as const;
    [triangle,square].forEach((points,i)=>{
      add({kind:"poly",id:id("cornerShape"),points:points.map(p=>[p[0],p[1]]),stroke:"accent",width:5},0.12,400);
      points.forEach(([x,y],j)=>point(x,y,0.35+j*0.07));
      text(i?628:257,391,i?"4 sides · 4 corners":"3 sides · 3 corners",29,0.76);
    });
    return;
  }
  const vertices=[[450,124],[530,204],[610,284],[530,364],[450,444],[370,364],[290,284],[370,204]] as const;
  for(const [i,[x,y]] of vertices.entries())point(x,y,0.08+i*0.038);
  point(450,284,0.38);
  if(stage==="join"){
    for(let i=0;i<vertices.length;i++){
      const [x,y]=vertices[i]!,[a,b]=vertices[(i+1)%vertices.length]!;
      edge(x,y,a,b,"accent",0.16+i*0.075,240);
    }
    edge(450,124,450,444,"good",0.67,400);
    edge(290,284,610,284,"good",0.70,400);
  }
}
