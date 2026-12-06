import type { BoardObject, ClassAction } from "./classroom.js";

type Stage = "shop" | "paid" | "change" | "subtract" | "answer" | "returned" | "check" | "count_up";
const titles = {
  shop:"At Peter’s grocery shop", paid:"Reena pays for groceries", change:"The money returned is change",
  subtract:"Subtract the bill from the amount paid", answer:"Find the change", returned:"Peter returns ₹291",
  check:"Check by adding", count_up:"Count up from ₹209 to ₹500",
};

export function drawGroceryChange(stage: Stage, objects: BoardObject[], actions: ClassAction[], id: (prefix:string)=>string) {
  function add(object: BoardObject, at=0, ms=0){
    objects.push(object);
    actions.push({do:ms?"draw":"show",target:object.id,at,ms});
  }
  function text(x:number,y:number,value:string,size=29,at=0,color="ink"){
    add({kind:"text",id:id("billText"),x,y,text:value,size,anchor:"middle",color},at);
  }
  function card(x:number,y:number,w:number,h:number,fill:string,at=0){
    add({kind:"rect",id:id("billCard"),x,y,w,h,fill,stroke:"earth",width:3,rx:11},at);
  }
  text(450,64,titles[stage],36);
  if(stage==="shop"){
    card(214,134,472,259,"#F6DDB4");
    card(197,134,506,50,"#D88E72",0.18);
    card(269,227,138,108,"#DAEEE5",0.29);
    card(504,233,111,160,"#A8CDC5",0.36);
    text(450,172,"Groceries",32,0.21,"ink");
    return;
  }
  if(stage==="count_up"){
    const y=300,x=[142,360,765];
    add({kind:"line",id:id("billLine"),x1:x[0]!,y1:y,x2:x[2]!,y2:y,stroke:"ink",width:4});
    ["₹209","₹300","₹500"].forEach((value,i)=>{
      const at=[0,.38,.71][i]!;
      add({kind:"line",id:id("billTick"),x1:x[i]!,x2:x[i]!,y1:y-8,y2:y+9,stroke:"ink",width:4},at);
      text(x[i]!,351,value,34,at);
    });
    for(const [i,label] of ["+ ₹91","+ ₹200"].entries()){
      const from=x[i]!,to=x[i+1]!,centre=(from+to)/2,at=0.14+i*0.36;
      add({kind:"path",id:id("billHop"),d:`M ${from} 286 Q ${centre} 146 ${to} 286`,stroke:"accent",width:5},at,420);
      text(centre,196,label,29,at+0.12,"accent");
    }
    text(450,438,"₹91 + ₹200 = ₹291",38,0.82,"good");
    return;
  }

  if(stage==="paid"||stage==="change"||stage==="returned"){
    card(112,156,265,146,"#FFF3D2");
    card(521,156,265,146,"#D3EADD",0.23);
    text(245,204,"Grocery bill",26);
    text(245,268,"₹209",55);
    text(653,204,"Paid",26,0.23);
    text(653,268,"₹500",55,0.23);
    if(stage==="change")text(450,410,"Change = money returned",34,0.52,"good");
    if(stage==="returned")text(450,410,"Change returned: ₹291",36,0.52,"good");
    return;
  }
  if(stage==="check"){
    text(450,257,"₹209 + ₹291 = ₹500",53,0.37,"good");
    return;
  }
  text(450,218,"₹500 − ₹209",59,0.21,"accent");
  if(stage==="answer")text(450,357,"= ₹291",61,0.64,"good");
}
