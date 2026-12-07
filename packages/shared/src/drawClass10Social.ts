import type { evsDrawing } from "./drawEvsNature.js";

type Board = ReturnType<typeof evsDrawing>;
export const class10SocialScenes = [
  "constitution_dates","constitution_draft","salt_march","vedaranyam","supply_chain",
  "crop_calendar","food_security","per_capita",
] as const;
type Scene = typeof class10SocialScenes[number];
const blue="#D4EAF3",green="#B4D39D",gold="#EBC574",sand="#F7E9C9",red="#DB9F89",ink="#223549";

function line(d: Board, x1:number,y1:number,x2:number,y2:number,at:number){
  d.add({kind:"arrow",id:d.id("evsSocialArrow"),x1,y1,x2,y2,stroke:"accent",width:5},at,740);
}

function panel(d:Board,x:number,y:number,w:number,title:string,caption:string,at:number,fill:string){
  d.rect(x,y,w,122,fill,"accent",at);
  d.text(x+w/2,y+46,title,30,at+.049,ink);
  d.text(x+w/2,y+89,caption,24,at+.11,ink);
}

export function drawClass10Social(scene:Scene,d:Board){
  const {text,rect,path,circle}=d;
  switch(scene){
    case "constitution_dates":
      text(450,60,"From adoption to Republic Day",36);
      panel(d,104,167,300,"26 November 1949","Constitution adopted",.22,blue);
      line(d,422,226,479,226,.50);
      panel(d,496,167,300,"26 January 1950","Constitution takes effect",.62,green);
      text(450,419,"India celebrates Republic Day on 26 January.",27,.83);
      return;
    case "constitution_draft":
      text(450,60,"The Assembly debated and adopted the Constitution",32);
      panel(d,77,182,310,"Drafting Committee","Prepares the draft",.20,blue);
      line(d,402,239,494,239,.49);
      panel(d,509,182,310,"Constituent Assembly","Debates and adopts",.62,green);
      text(450,422,"The Assembly discussed proposals and agreed on the final text.",25,.85);
      return;
    case "salt_march":
    case "vedaranyam": {
      const tamil=scene==="vedaranyam";
      text(450,59,tamil?"Rajaji leads the Vedaranyam Salt March":"Gandhi leads the Dandi Salt March",35);
      rect(88,119,725,282,sand,"earth",.15);
      path("M 637 119 C 571 196 688 248 631 400 H 811 V 119 Z","accent",blue,.25,750,5);
      path("M 154 279 C 281 253 288 211 397 234 S 511 312 621 283","earth",undefined,.37,1500,5);
      const march=[[160,278],[204,263],[249,245],[299,226],[349,224],[397,234],[444,252],[491,278],[542,291],[611,287]] as const;
      let last:string|undefined;
      for(const [i,[x,y]] of march.entries()){
        const at=.39+i*.045;
        if(last)d.hide(last,at);
        last=circle(x,y,10,red,"earth",at);
      }
      text(197,317,tamil?"Tiruchirappalli":"Sabarmati Ashram",25,.43,ink);
      text(625,333,tamil?"Vedaranyam":"Dandi",25,.78,ink);
      text(450,457,tamil?"30 April 1930 · The marchers broke the salt law.":"12 March 1930 · 241 miles in 24 days to Dandi.",26,.87);
      return;
    }
    case "supply_chain":
      text(450,57,"A product can cross several borders",35);
      panel(d,64,194,212,"Country 1","Supplies materials",.21,blue);
      line(d,280,258,338,258,.46);
      panel(d,343,194,212,"Country 2","Assembles it",.50,green);
      line(d,559,258,617,258,.69);
      panel(d,622,194,212,"Country 3","Sells it",.72,gold);
      text(450,423,"Each place can contribute a different part of the supply chain.",26,.87);
      return;
    case "crop_calendar": {
      text(450,58,"Indian crop seasons across the year",34);
      const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      for(const [i,month] of months.entries())text(205+i*50,132,month,21,.17+i*.012);
      const bars=[
        ["Kharif",5,8,blue,.33],["Rabi",0,2,green,.50],["Rabi",9,11,green,.50],
        ["Zaid",3,5,gold,.67],
      ] as const;
      for(const [name,start,end,colour,at] of bars){
        const y={Kharif:163,Rabi:244,Zaid:325}[name];
        rect(182+start*50,y,(end-start+1)*50-3,54,colour,"accent",at);
      }
      text(116,202,"Kharif",26,.38);
      text(116,283,"Rabi",26,.55);
      text(116,364,"Zaid",26,.72);
      text(450,446,"Approximate periods. Seasons vary by crop and region.",25,.85);
      return;
    }
    case "food_security": {
      text(450,58,"Food security has four dimensions",35);
      const names=[["Availability","Food is present"],["Access","People can get it"],["Use","Food is safe and nutritious"],["Stability","These conditions last"]] as const;
      for(const [i,[title,caption]] of names.entries()){
        const x=132+i%2*343,y=122+Math.floor(i/2)*150;
        panel(d,x,y,293,title,caption,.18+i*.185,[blue,gold,green,sand][i]!);
      }
      text(450,448,"A household needs all four over time.",25,.86);
      return;
    }
    case "per_capita":
      text(450,60,"Per capita income averages across the population",33);
      panel(d,194,125,512,"Example: total income ₹9,000","Population of 3 in this example",.21,blue);
      for(const [i,x] of [224,450,676].entries()){
        const at=.46+i*.092;
        line(d,450,261,x,310,at);
        rect(x-79,322,158,64,green,"good",at+.07);
        text(x,364,"₹3,000",28,at+.11,ink);
      }
      text(450,447,"Average = total income ÷ population. Actual incomes can differ.",25,.86);
      return;
  }
}
