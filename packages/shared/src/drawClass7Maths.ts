import { z } from "zod";
import type { evsDrawing } from "./drawEvsNature.js";

const number=z.number().finite();
const count=z.number().int().min(1).max(60);
const positive=z.number().positive().max(1000);
const label=z.string().min(1).max(88);
export const class7MathsVisual=z.discriminatedUnion("kind",[
  z.object({kind:z.literal("number_line"),title:label,start:number,hops:z.array(number).min(1).max(8),min:number,max:number,tick:positive,caption:label}),
  z.object({kind:z.literal("hundredths"),filled:z.number().int().min(1).max(99),caption:label,compare:z.number().int().min(1).max(99).optional(),product:z.tuple([z.number().int().min(1).max(9),z.number().int().min(1).max(9)]).optional()}),
  z.object({kind:z.literal("fraction"),mode:z.enum(["add","multiply","divide","tank","unit_square"]),first:count,second:count,denominator:count,caption:label}),
  z.object({kind:z.literal("groups"),title:label,rows:count,cols:count,caption:label,style:z.enum(["square","dot","stick","token","odd_pairs"]).optional()}),
  z.object({kind:z.literal("equations"),title:label,steps:z.array(label).min(2).max(5),caption:label}),
  z.object({kind:z.literal("balance"),title:label,leftUnknown:count,offset:z.number().int().min(0).max(12),right:count,caption:label}),
  z.object({kind:z.literal("pair"),title:label,left:label,right:label,caption:label}),
  z.object({kind:z.literal("place"),title:label,digits:z.string().regex(/^\d{1,10}$/),system:z.enum(["indian","international","decimal"]),caption:label}),
  z.object({kind:z.literal("angles"),mode:z.enum(["crossing","corresponding","alternate","same_side","right","bisect","sum","outside"])}),
  z.object({kind:z.literal("construction"),mode:z.enum(["triangle","bisector","altitude","congruent","tile","rotate","protractor"]),sides:z.tuple([positive,positive,positive]).optional()}),
  z.object({kind:z.literal("data"),mode:z.enum(["dots","bars","line","pie","fair","median","mode"]),values:z.array(count).min(3).max(12),labels:z.array(label).max(12).optional(),caption:label}),
  z.object({kind:z.literal("factors"),numbers:z.tuple([count,count]),method:z.enum(["hcf","lcm"]),caption:label}),
  z.object({kind:z.literal("sequence"),title:label,values:z.array(number).min(3).max(10),caption:label}),
]);
type Visual=z.infer<typeof class7MathsVisual>;
type Drawing=ReturnType<typeof evsDrawing>;
const blue="#96CBEA",gold="#F4C078",green="#A5CD9E",pale="#F2ECD8",ink="#273842";
const red="#B84F47",teal="#287667";

const display=(value:number)=>Number.isInteger(value)?String(value):String(Number(value.toFixed(3)));

function frames(d:Drawing,count:number,show:(i:number,at:number)=>string[]){
  let previous:string[]=[];
  for(let i=0;i<count;i++){
    const at=.18+.60*i/(count-1);
    previous.forEach(item=>d.hide(item,at));
    previous=show(i,at);
  }
}

function arrow(d:Drawing,x1:number,y1:number,x2:number,y2:number,at:number,stroke="accent"){
  return d.add({kind:"arrow",id:d.id("evsMathArrow"),x1,y1,x2,y2,stroke,width:5},at,650);
}

function equation(d:Drawing,x:number,y:number,w:number,line:string,at:number){
  d.rect(x-w/2,y-37,w,51,pale,"earth",at);
  d.text(x,y,line,Math.min(29,w/Math.max(10,line.length)*1.7),at+.045,ink);
}

function triangle(d:Drawing,pts:readonly [number,number][],at:number,fill?:string,stroke="accent",width=5) {
  return d.path("M "+pts.map(point=>point.join(" ")).join(" L ")+" Z",stroke,fill,at,fill?0:650,width);
}

function drawAngle(d:Drawing,x:number,y:number,r:number,start:number,end:number,at:number,color:string,fill?:string){
  const count=Math.max(3,Math.ceil(Math.abs(end-start)/12));
  const points=Array.from({length:count+1},(_,j)=>{
    const a=(start+(end-start)*j/count)*Math.PI/180;
    return [Number((x+r*Math.cos(a)).toFixed(1)),Number((y-r*Math.sin(a)).toFixed(1))];
  });
  return d.path((fill?`M ${x} ${y} L `:"M ")+points.map(p=>p.join(" ")).join(" L ")+(fill?" Z":""),color,fill,at,fill?0:610,4);
}

export function drawClass7Maths(v:Visual,d:Drawing){
  const {path,rect,circle,text}=d;
  switch(v.kind){
    case "number_line":{
      text(450,61,v.title,36);
      const position=(value:number)=>108+684*(value-v.min)/(v.max-v.min);
      path("M 100 310 H 800","earth",undefined,.13,560,5);
      const decimalTick=v.tick<1;
      const stops=v.hops.reduce((points,n)=>[...points,points[points.length-1]!+n],[v.start]);
      const tickCount=Math.round((v.max-v.min)/v.tick);
      for(let i=0;i<=tickCount;i++){
        const n=v.min+i*v.tick,x=position(n);
        const whole=Math.abs(n-Math.round(n))<1e-6;
        const selected=stops.some(value=>Math.abs(n-value)<1e-6);
        path(`M ${x} ${decimalTick&&whole?286:296} V 324`,"earth",undefined,.18,0,3);
        if(tickCount<=14||whole||selected)text(x,353,display(n),21,.21);
      }
      let cursor=v.start;
      for(const [i,move] of v.hops.entries()){
        const from=cursor;cursor+=move;
        const at=.28+.42*i/Math.max(1,v.hops.length-1);
        const y=245-28*(i%3);
        const a=position(from),b=position(cursor);
        path(`M ${a} 288 Q ${(a+b)/2} ${y-70} ${b} 288`,i%2?"warm":"accent",undefined,at,730,5);
        circle(b,310,8,i%2?gold:blue,"earth",at+.09);
        text((a+b)/2,y-16,(move>0?"+":"")+display(move),22,at+.06,i%2?"warm":"accent");
      }
      frames(d,17,(i,at)=>{
        const progress=i/16*v.hops.length, index=Math.min(Math.floor(progress),v.hops.length-1);
        const start=v.hops.slice(0,index).reduce((total,n)=>total+n,v.start);
        const value=start+(v.hops[index]??0)*(progress-index);
        return [circle(position(value),310,11,gold,"earth",at)];
      });
      if(v.title==="Measure a 2.7 cm screw"){
        const start=position(v.start),end=position(cursor);
        path(`M ${start} 384 H ${end-20} L ${end} 393 L ${end-20} 402 H ${start} Z M ${start} 376 V 411`,"earth",blue,.64,680,4);
        for(let i=1;i<=13;i++)path(`M ${start+i*41} 385 l -11 14`,"accent",undefined,.66+i*.012,290,3);
      }
      text(450,447,v.caption,27,.84);
      return;
    }
    case "hundredths":{
      text(450,61,v.compare===undefined?"One whole split into hundredths":"Compare parts of one whole",35);
      const boards=v.compare===undefined?[v.filled]:[v.filled,v.compare];
      for(const [i,value] of boards.entries()){
        const x=boards.length===1?330:145+i*370,y=123;
        const size=24;
        rect(x,y,240,240,pale,"earth",.16);
        if(v.product){
          const [columns,rows]=v.product;
          rect(x,y,columns*size,240,blue,"accent",.23);
          rect(x,y,240,rows*size,gold,"warm",.44);
          rect(x,y,columns*size,rows*size,green,"good",.64);
        }else{
          for(let n=0;n<value;n++)rect(x+n%10*size,y+Math.floor(n/10)*size,size,size,i===0?blue:green,"accent",.20+.52*Math.floor(n/10)/10);
        }
        for(let j=0;j<=10;j++)path(`M ${x+j*24} ${y} v 240 M ${x} ${y+j*24} h 240`,"earth",undefined,.21,0,2);
        text(x+120,403,`${value}/100 = 0.${String(value).padStart(2,"0")}`,25,.72);
      }
      text(450,454,v.caption,25,.84);
      return;
    }
    case "fraction":{
      text(450,61,{add:"Use equal-sized fraction pieces",multiply:"Find a part of a part",divide:"Count the equal pieces",tank:"Fractions of the full tank",unit_square:"Find a part of a part"}[v.mode],35);
      const x=155,w=590,unit=w/v.denominator;
      if(v.mode==="unit_square"){
        const y=119,size=265,xx=318,cell=size/v.denominator;
        rect(xx,y,size,size,pale,"earth",.13);
        rect(xx,y,cell*v.first,size,blue,"accent",.22);
        for(let i=1;i<v.denominator;i++)path(`M ${xx+i*cell} ${y} v 265`,"earth",undefined,.26+i*.035,380,3);
        const slices=v.second;
        for(let i=1;i<slices;i++)path(`M ${xx} ${y+i*size/slices} h 265`,"earth",undefined,.50+i*.05,620,4);
        rect(xx,y,cell*v.first,size/slices,green,"good",.73);
        for(let i=1;i<v.first;i++)path(`M ${xx+i*cell} ${y} v ${size/slices}`,"earth",undefined,.73,0,3);
      }else{
        const rows=v.mode==="divide"?2:v.mode==="multiply"?2:v.mode==="tank"?2:3;
        for(let row=0;row<rows;row++){
          const y=142+row*83,at=.17+row*.17;
          rect(x,y,w,57,pale,"earth",at);
          for(let i=0;i<v.denominator;i++){
            const fill=v.mode==="divide"?i%2?gold:blue:
              v.mode==="multiply"?(i<(row===0?v.first:v.second)?row?green:blue:undefined):
              v.mode==="tank"?(i<(row===0?v.first:v.first-v.second)?blue:undefined):
              row===0?(i<v.first?blue:undefined):row===1?(i<v.second?green:undefined):i<v.first?blue:i<v.first+v.second?green:undefined;
            if(fill)rect(x+i*unit,y,unit,57,fill,"accent",at+.028*i);
            if(i>0)path(`M ${x+i*unit} ${y} v 57`,"earth",undefined,at+.03,340,2);
          }
        }
      }
      text(450,452,v.caption,26,.83);
      return;
    }
    case "groups":{
      text(450,61,v.title,36);
      if(v.style==="odd_pairs"){
        text(265,142,"3",27,.17);text(638,142,"5",27,.18);
        const xs=[206,264,496,554,616,674];
        xs.forEach((x,i)=>circle(x,211,19,i<2?blue:green,"earth",.24+i*.035));
        frames(d,12,(i,at)=>{
          const progress=Math.max(0,(i-3)/8);
          const left=322+99*progress,right=735-256*progress;
          const y=211+131*progress;
          return [circle(left,y,19,gold,"earth",at),circle(right,y,19,gold,"earth",at)];
        });
        path("M 392 364 H 507","accent",undefined,.75,500,4);
        text(450,448,v.caption,25,.84);
        return;
      }
      const step=Math.min(63,620/v.cols,245/v.rows),left=450-(v.cols*step)/2,top=262-v.rows*step/2;
      for(let row=0;row<v.rows;row++)for(let col=0;col<v.cols;col++){
        const x=left+col*step,y=top+row*step;
        const at=.16+.58*(row*v.cols+col)/Math.max(1,v.rows*v.cols-1);
        if(v.style==="stick"){
          path(`M ${x+7} ${y+12} v ${step*.55} h ${step*.55}`,"earth",undefined,at,420,6);
          circle(x+7,y+12,5,red,"earth",at);
          circle(x+step*.55+7,y+step*.55+12,5,red,"earth",at+.03);
        }else if(v.style==="dot"||v.style==="token"){
          circle(x+step/2,y+step/2,Math.min(19,step*.30),row%2?gold:blue,"earth",at);
        }else{
          rect(x+2,y+2,step-4,step-4,(Math.max(row,col)%2)?gold:blue,"accent",at);
        }
      }
      text(450,447,v.caption,26,.83);
      return;
    }
    case "equations":{
      text(450,61,v.title,36);
      const spacing=v.steps.length===5?63:76;
      for(const [i,line] of v.steps.entries()){
        const y=151+spacing*i,at=.17+i*.62/Math.max(1,v.steps.length-1);
        equation(d,450,y,565,line,at);
        if(i)arrow(d,133,y-spacing+10,133,y-12,at-.07,"warm");
      }
      text(450,462,v.caption,23,.85);
      return;
    }
    case "balance":{
      text(450,61,v.title,35);
      path("M 450 241 L 397 382 H 503 Z","earth",gold,.15,600,5);
      path("M 179 225 H 721 M 225 226 L 156 325 H 294 Z M 674 225 L 605 325 H 744 Z","earth",undefined,.22,650,6);
      for(let i=0;i<v.leftUnknown;i++){
        const x=176+i*39;
        rect(x,264,33,42,blue,"accent",.31+i*.04);text(x+16,292,"x",22,.39+i*.04,ink);
      }
      if(v.offset){
        const initial=[
          rect(171,333,152,52,pale,"earth",.39),text(247,366,"+"+v.offset,25,.43,ink),
          rect(599,333,152,52,pale,"earth",.40),text(675,366,String(v.right),25,.44,ink),
        ];
        initial.forEach(target=>d.hide(target,.69));
        arrow(d,333,363,333,398,.56,red);arrow(d,565,363,565,398,.56,red);
        text(333,425,"−"+v.offset,23,.60,red);text(565,425,"−"+v.offset,23,.60,red);
        equation(d,675,365,150,String(v.right-v.offset),.71);
      }else equation(d,674,354,192,String(v.right),.42);
      text(450,451,v.caption,25,.8);
      return;
    }
    case "pair":{
      text(450,61,v.title,35);
      equation(d,248,239,329,v.left,.25);
      equation(d,651,239,329,v.right,.49);
      path("M 398 283 Q 450 344 502 283","accent",undefined,.57,760,5);
      text(450,444,v.caption,26,.82);
      return;
    }
    case "place":{
      text(450,61,v.title,36);
      const scale=Math.min(108,640/v.digits.length);
      const x=450-(v.digits.length-1)*scale/2;
      const formatter=v.system==="indian"?new Intl.NumberFormat("en-IN"):new Intl.NumberFormat("en-US");
      const formatted=v.system==="decimal"?v.digits.slice(0,-2)+"."+v.digits.slice(-2):formatter.format(Number(v.digits));
      const groups=(v.system==="decimal"?formatted.split("."):formatted.split(",")).map(s=>s.length);
      let group=0,last=groups[0]!;
      for(let i=0;i<v.digits.length;i++){
        if(i>=last){group++;last+=groups[group]??0;}
        rect(x+i*scale-scale*.44,202,scale*.88,97,[blue,pale,green][group%3]!,"accent",.19+i*.04);
        text(x+i*scale,268,v.digits[i]!,45,.24+i*.04,ink);
      }
      text(450,367,formatted,45,.73);
      text(450,456,v.caption,26,.84);
      return;
    }
    case "angles":
      drawAngles(v.mode,d);
      return;
    case "construction":
      drawConstruction(v.mode,v.sides,d);
      return;
    case "data":
      drawData(v,d);
      return;
    case "factors":{
      const [a,b]=v.numbers;
      const factors=(n:number)=>Array.from({length:n},(_,i)=>i+1).filter(i=>n%i===0);
      const lcm=Array.from({length:b},(_,i)=>(i+1)*a).find(n=>n%b===0)!;
      const entries=v.method==="hcf"?[factors(a),factors(b)]:[a,b].map(n=>Array.from({length:Math.min(8,lcm/n)},(_,i)=>(i+1)*n));
      text(450,61,v.method==="hcf"?"Find the highest common factor":"Find the first shared multiple",35);
      for(const [row,numbers] of entries.entries()){
        const y=154+row*125;
        text(144,y+26,String(v.numbers[row]),28,.15+row*.12);
        for(const [i,n] of numbers.entries()){
          const at=.21+row*.13+i*.028,x=243+i*(495/Math.max(8,numbers.length));
          const shared=entries[1-row]?.includes(n);
          rect(x-27,y-10,54,53,shared?green:blue,"accent",at);
          text(x,y+26,String(n),23,at+.08,ink);
        }
      }
      text(450,447,v.caption,28,.84);
      return;
    }
    case "sequence":{
      text(450,61,v.title,36);
      const step=Math.min(196,670/(v.values.length-1));
      const x=450-step*(v.values.length-1)/2;
      for(const [i,value] of v.values.entries()){
        const at=.18+.58*i/(v.values.length-1), y=267-(i%2)*48;
        if(i)arrow(d,x+(i-1)*step+28,267-((i-1)%2)*48,x+i*step-28,y,at-.045,"earth");
        circle(x+i*step,y,28,i%2?gold:blue,"accent",at);
        text(x+i*step,y+8,String(value),23,at+.035,ink);
      }
      text(450,452,v.caption,26,.83);
      return;
    }
  }
}

function drawAngles(mode:Extract<Visual,{kind:"angles"}>["mode"],d:Drawing){
  const {path,text,circle}=d;
  const title={crossing:"Four angles at a crossing",corresponding:"Corresponding angles",alternate:"Alternate interior angles",same_side:"Co-interior angles add to 180°",right:"A right angle",bisect:"Two equal halves of an angle",sum:"Three angles make a straight angle",outside:"An exterior angle"};
  text(450,61,title[mode],36);
  if(mode==="crossing"){
    path("M 136 262 H 768 M 331 469 L 568 58","earth",undefined,.18,690,5);
    for(let i=0;i<4;i++){
      const [start,end]=[[0,60],[60,180],[180,240],[240,360]][i]!;
      drawAngle(d,450,262,66,start!,end!,.28+i*.11,i%2?red:teal,i%2?"#E4A69C":"#AAD9DE");
      const a=(start!+end!)*Math.PI/360;
      text(450+116*Math.cos(a),270-116*Math.sin(a),i%2?"120°":"60°",23,.48+i*.09);
    }
  }else if(mode==="corresponding"||mode==="alternate"||mode==="same_side"){
    const a=[473,181],b=[405,325];
    path("M 130 181 H 775 M 130 325 H 775 M 364 411 L 514 94","earth",undefined,.16,690,5);
    const arc=(p:number[],start:number,end:number,at:number,accent:string,fill:string)=>drawAngle(d,p[0]!,p[1]!,65,start,end,at,accent,fill);
    if(mode==="corresponding"){
      arc(a,0,65,.36,teal,blue);arc(b,0,65,.58,teal,blue);
    }else if(mode==="alternate"){
      arc(a,180,245,.36,teal,blue);arc(b,0,65,.58,teal,blue);
    }else{
      arc(a,245,360,.36,red,gold);arc(b,0,65,.58,teal,blue);
    }
    text(450,449,mode==="same_side"?"115° + 65° = 180°":"The shaded angles are equal",25,.83);
  }else if(mode==="right"||mode==="bisect"){
    const oX=241,oY=341;
    path(`M ${oX} 112 V ${oY} H 698`,"earth",undefined,.15,690,6);
    path(`M ${oX} 293 h 48 v 48`,"accent",undefined,.32,560,5);
    if(mode==="bisect"){
      arrow(d,oX,oY,455,127,.43,"warm");
      drawAngle(d,oX,oY,73,0,45,.58,teal,blue);
      drawAngle(d,oX,oY,73,45,90,.68,red,gold);
      text(450,447,"45° + 45° = 90°",28,.81);
    }else text(435,284,"90°",35,.70);
  }else{
    const points:[[number,number],[number,number],[number,number]]=[[251,328],[651,328],[451,128]];
    triangle(d,points,.19,undefined,"earth");
    if(mode==="sum"){
      drawAngle(d,251,328,74,0,45,.30,teal,blue);
      drawAngle(d,651,328,74,135,180,.40,red,gold);
      drawAngle(d,451,128,74,225,315,.49,"accent",green);
      path("M 258 420 H 643","earth",undefined,.57,580,4);
      drawAngle(d,450,420,55,0,45,.63,teal,blue);
      drawAngle(d,450,420,55,45,135,.70,"accent",green);
      drawAngle(d,450,420,55,135,180,.77,red,gold);
      text(451,470,"45° + 90° + 45° = 180°",25,.84);
    }else{
      arrow(d,651,328,813,328,.32,"warm");
      drawAngle(d,651,328,64,0,135,.47,red,gold);
      text(724,267,"135°",25,.66);
      text(285,309,"45°",22,.7);text(450,201,"90°",22,.72);
      text(450,447,"135° = 45° + 90°",27,.83);
    }
  }
}

function drawConstruction(mode:Extract<Visual,{kind:"construction"}>["mode"],sides:[number,number,number]|undefined,d:Drawing){
  const {path,text,circle,rect}=d;
  const titles={triangle:"Two compass arcs locate the third vertex",bisector:"Construct a perpendicular bisector",altitude:"An altitude meets the side at 90°",congruent:"Three sides fix the triangle",tile:"Regular shapes fill the space around a point",rotate:"Slide and turn to check the match",protractor:"Use a protractor and ruler"};
  text(450,61,titles[mode],35);
  if(mode==="triangle"||mode==="congruent"){
    const [base,left,right]=sides??[4,4,4];
    const scale=401/base,y=386;
    const projection=(left*left+base*base-right*right)/(2*base);
    const actualScale=Math.min(scale,278/Math.sqrt(left*left-projection*projection)),x=450-base*actualScale/2,z=x+base*actualScale;
    const apexX=x+projection*actualScale,apexY=y-Math.sqrt(left*left-projection*projection)*actualScale;
    path(`M ${x} ${y} H ${z}`,"earth",undefined,.16,670,6);
    const angleA=Math.atan2(y-apexY,apexX-x)*180/Math.PI,angleB=Math.atan2(y-apexY,apexX-z)*180/Math.PI;
    drawAngle(d,x,y,left*actualScale,angleA-8,angleA+8,.29,red);
    drawAngle(d,z,y,right*actualScale,angleB-8,angleB+8,.43,teal);
    circle(apexX,apexY,7,gold,"earth",.55);
    path(`M ${x} ${y} L ${apexX} ${apexY} L ${z} ${y}`,"accent",undefined,.62,790,5);
    text(x,y+37,"A",22,.39);text(z,y+37,"B",22,.44);text(apexX,apexY-18,"C",22,.69);
    text(450,464,`AB = ${base} cm   •   AC = ${left} cm   •   BC = ${right} cm`,25,.83);
    return;
  }
  if(mode==="bisector"){
    path("M 243 259 H 659","earth",undefined,.16,600,5);
    for(const [i,x] of [243,659].entries()){
      const a=i?145:35;
      drawAngle(d,x,259,255,a-18,a+18,.26+i*.09,i?red:teal);
      drawAngle(d,x,259,255,-a-18,-a+18,.32+i*.12,i?red:teal);
    }
    const h=Math.sqrt(255**2-208**2);
    for(const y of [259-h,259+h])circle(451,y,6,gold,"earth",.55);
    path("M 451 97 V 422 M 451 259 h 21 v -21","accent",undefined,.62,740,5);
    text(449,463,"The line cuts the segment in half at 90°",25,.82);
    return;
  }
  if(mode==="altitude"){
    triangle(d,[[253,350],[664,350],[339,132]],.17,undefined,"earth");
    path("M 339 132 V 350 H 361 V 327 H 339","accent",undefined,.36,800,5);
    text(418,284,"Altitude",26,.58);
    text(450,447,"Draw from a vertex at right angles to the opposite side",24,.83);
    return;
  }
  if(mode==="tile"){
    for(const [panel,[count,degree]] of [[6,60],[4,90],[3,120]].entries()){
      const x=165+panel*285,y=252;
      for(let i=0;i<count!;i++){
        const n=panel===0?3:panel===1?4:6;
        const side=panel===2?52:76;
        const points:[[number,number],...[number,number][]]=[[x,y]];
        let px=x,py=y;
        for(let edge=0;edge<n-1;edge++){
          const a=(i*degree!+edge*(360/n))*Math.PI/180;
          px+=side*Math.cos(a);py+=side*Math.sin(a);
          points.push([Number(px.toFixed(1)),Number(py.toFixed(1))]);
        }
        triangle(d,points,.18+panel*.14+i*.06,i%2?gold:blue,i%2?red:teal,3);
      }
      text(x,405,`${count} × ${degree}°`,25,.70+panel*.055);
    }
    text(450,452,"Each set closes exactly at 360°",26,.85);
    return;
  }
  if(mode==="rotate"){
    const pts:[[number,number],[number,number],[number,number]]=[[-68,58],[85,58],[-24,-73]];
    const moved=(x:number,y:number,a:number)=>pts.map(([u,v])=>[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)] as [number,number]);
    triangle(d,moved(665,265,0),.20,blue,"earth",5);
    frames(d,15,(i,at)=>[triangle(d,moved(220+445*i/14,265,(14-i)/14*1.57),at,undefined,red,5)]);
    text(450,451,"The outlines match without changing size",25,.84);
    return;
  }
  circle(286,320,6,gold,"earth",.19);
  path("M 285 320 H 712","earth",undefined,.17,650,5);
  drawAngle(d,286,320,159,0,180,.25,"accent");
  for(let n=0;n<=180;n+=15){
    const a=n*Math.PI/180,x1=286+147*Math.cos(a),y1=320-147*Math.sin(a),x2=286+159*Math.cos(a),y2=320-159*Math.sin(a);
    path(`M ${x1} ${y1} L ${x2} ${y2}`,"earth",undefined,.34+n*.001,320,2);
  }
  const a=Math.PI/3;circle(286+154*Math.cos(a),320-154*Math.sin(a),6,gold,"earth",.51);
  arrow(d,286,320,422,84,.65,"warm");
  text(450,452,"Align the baseline, mark 60°, then draw the ray",25,.83);
}

function drawData(v:Extract<Visual,{kind:"data"}>,d:Drawing){
  const {text,path,circle,rect}=d;
  const names={dots:"Each dot represents one observation",bars:"Compare bars with the same scale",line:"See change over time",pie:"Larger slices represent larger shares",fair:"The mean is a fair share",median:"Order the data to find the middle",mode:"Find the value that occurs most"};
  text(450,61,names[v.mode],36);
  if(v.mode==="fair"||v.mode==="median"||v.mode==="mode"){
    const sorted=v.mode==="median"?[...v.values].sort((a,b)=>a-b):v.values;
    const step=Math.min(146,680/sorted.length),x=450-(sorted.length-1)*step/2;
    for(const [i,value] of sorted.entries()){
      const at=.17+i*.50/Math.max(1,sorted.length-1);
      rect(x+i*step-step*.4,218,step*.80,75,v.mode==="median"&&i===Math.floor(sorted.length/2)?green:blue,"accent",at);
      text(x+i*step,267,String(value),27,at+.04,ink);
    }
    if(v.mode==="fair")text(450,355,`${v.values.reduce((a,b)=>a+b,0)} total ÷ ${v.values.length} groups`,30,.74);
  }else if(v.mode==="pie"){
    const total=v.values.reduce((a,b)=>a+b,0);
    let first=0;
    for(const [i,n] of v.values.entries()){
      const end=first+360*n/total;
      drawAngle(d,450,262,145,first,end,.19+i*.14,[teal,red,"accent"][i%3]!,[blue,gold,green][i%3]);
      first=end;
    }
  }else{
    path("M 116 130 V 377 H 788","earth",undefined,.16,650,5);
    const max=Math.max(...v.values),scale=209/max, unit=614/Math.max(1,v.values.length-1);
    if(v.mode!=="dots")for(const [i,label] of (v.labels??v.values.map((_,i)=>String(i+1))).entries())text(146+i*unit,409,label,19,.21+i*.03);
    if(v.mode==="dots"){
      const frequencies=new Map<number,number>();
      for(const [i,value] of v.values.entries()){
        const count=1+(frequencies.get(value)??0);frequencies.set(value,count);
        const x=146+value*600/(max+1);
        circle(x,375-count*30,9,blue,"accent",.28+i*.052);
      }
      for(let n=1;n<=max;n++)text(146+n*600/(max+1),411,String(n),18,.69);
    }else{
      for(let i=0;i<=max;i++){
        if(i%Math.max(1,Math.ceil(max/6)))continue;
        const y=377-i*scale;
        path(`M 117 ${y} H 786`,"soft",undefined,.20,430,2);
        text(88,y+5,String(i),17,.23);
      }
      for(const [i,value] of v.values.entries()){
        const x=146+i*unit,y=377-value*scale,at=.29+i*.50/Math.max(1,v.values.length-1);
        if(v.mode==="bars")rect(x-19,y,38,value*scale,i%2?gold:blue,"accent",at);
        else{
          if(i)path(`M ${x-unit} ${377-v.values[i-1]!*scale} L ${x} ${y}`,"accent",undefined,at,510,5);
          circle(x,y,9,blue,"accent",at);
        }
      }
    }
  }
  text(450,464,v.caption,25,.85);
}
