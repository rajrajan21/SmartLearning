import type { BoardObject, ClassAction } from "./classroom.js";
import type { BoardAction } from "./lesson.js";
import type { z } from "zod";

type Example = Extract<z.infer<typeof BoardAction>, { op: "maths_example" }>["example"];

export function drawClass3MathsExample(example: Example, objects: BoardObject[], actions: ClassAction[], id: (prefix: string) => string) {
  const add = (object: BoardObject, at = 0, ms = 0) => {
    objects.push(object);
    actions.push({ do: ms ? "draw" : "show", target: object.id, at, ms });
  };
  const text = (x: number, y: number, text: string, size = 26, at = 0) =>
    add({ kind: "text", id: id("exampleText"), x, y, text, size, color: "ink", anchor: "middle" }, at);
  const line = (x1: number, y1: number, x2: number, y2: number, stroke: string, at = 0, ms = 0) =>
    add({ kind: "line", id: id("exampleLine"), x1, y1, x2, y2, stroke, width: 4 }, at, ms);
  const box = (x: number, y: number, w: number, h: number, fill: string, at = 0) =>
    add({ kind: "rect", id: id("exampleBox"), x, y, w, h, fill, stroke: "accent", width: 3, rx: 4 }, at);
  const dot = (cx: number, cy: number, r: number, fill: string, at = 0) =>
    add({ kind: "circle", id: id("exampleDot"), cx, cy, r, fill, stroke: "ink", width: 2 }, at);

  switch (example.kind) {
    case "measure": {
      text(450, 66, example.unit === "cm" && example.scale === 10 ? "Line up the end with zero" : "Use the whole length of the ruler", 38);
      box(90, 240, 720, 86, "#F5D7A2");
      for (let i = 0; i <= 10; i++) {
        const x = 100 + i * 70;
        line(x, 240, x, 276, "earth", 0.03 + i * 0.02);
        // Outside the colored ruler so the same text has strong contrast in both themes.
        text(x, 361, String(i * example.scale / 10), 24, 0.03 + i * 0.02);
      }
      const end = 100 + 700 * example.value / example.scale;
      line(100, 176, end, 176, "warm", 0.2, 680);
      dot(100, 176, 6, "#E9985B");
      line(end, 179, end, 239, "good", 0.65, 400);
      text(450, 438, example.scale === 100 ? "100 cm = 1 metre" : `${example.value} ${example.unit}`, 36, 0.79);
      return;
    }
    case "jumps": {
      text(450, 66, "Follow the jumps", 38);
      const low = Math.min(...example.values), high = Math.max(...example.values);
      const x = (n: number) => 95 + 710 * (n - low) / (high - low || 1);
      line(80, 294, 820, 294, "ink");
      for (const [i, value] of example.values.entries()) {
        const at = 0.07 + i * (0.72 / example.values.length);
        const pos = x(value), previous = example.values[i-1];
        line(pos, 282, pos, 306, "accent", at);
        const crowded = [example.values[i-1], example.values[i+1]].some(other => other !== undefined && Math.abs(x(other)-pos)<52);
        text(pos, crowded && i%2 ? 381 : 349, String(value), example.values.length > 9 ? 19 : 26, at);
        if (previous === undefined) continue;
        const from = x(previous), y = Math.abs(from-pos) < 52 ? 254 : 215;
        add({ kind: "path", id: id("exampleJump"), d: `M ${from} 280 Q ${(from+pos)/2} ${y-65} ${pos} 280`, stroke: "good", width: 4 }, at, 480);
        dot(pos, 280, 5, "#87C8A2", at + 0.08);
        text((from+pos)/2, y-4, (value > previous ? "+" : "−") + Math.abs(value-previous), 23, at);
      }
      return;
    }
    case "places": {
      text(450, 62, String(example.value), 43);
      const digits = [Math.floor(example.value/100), Math.floor(example.value/10)%10, example.value%10];
      const widths = [38, 18, 18], heights = [38, 40, 18], colors = ["#C1DFF8", "#BDEACE", "#F5C582"];
      for (const [p, count] of digits.entries()) {
        const x = 205 + p * 245;
        text(x, 115, ["Hundreds", "Tens", "Ones"][p]!);
        if (p > 0) line(x-122, 91, x-122, 373, "accent");
        for (let i = 0; i < count; i++) {
          box(x - 63 + i % 3 * 47, 162 + Math.floor(i/3)*61, widths[p]!, heights[p]!, colors[p]!, 0.09 + p*0.2 + i*0.025);
        }
        text(x, 406, String(count), 38, 0.68);
      }
      return;
    }
    case "array": {
      const { groups, items, division } = example;
      text(450, 63, division ? "Share one at a time" : "Count the equal groups", 38);
      const pitch = Math.min(146, 740/groups);
      for (let g = 0; g < groups; g++) {
        const x = 450 + (g - (groups-1)/2)*pitch;
        box(x-pitch/2+7, 111, pitch-14, 234, "#E4EEF8");
        for (let n = 0; n < items; n++) {
          const col = n % 2, row = Math.floor(n / 2);
          const order = division ? n*groups+g : g*items+n;
          dot(x + (col-0.5)*27, 153 + row*42, 10, "#EAAA59", 0.13 + order*(0.62/(groups*items)));
        }
        text(x, 380, String(items), 26, 0.80);
      }
      text(450, 449, division ? `${groups*items} ÷ ${groups} = ${items}` : `${groups} × ${items} = ${groups*items}`, 39, 0.83);
      return;
    }
    case "beads": {
      text(450, 64, example.mirror ? "Compare the beads across the middle" : "Build the bead pattern", 37);
      const x = (i: number) => 450 + (i - 3.5)*81;
      line(123, 255, 777, 255, "earth");
      if (example.mirror) line(450, 125, 450, 365, "good");
      for (const [i,c] of Array.from(example.colors).entries()) {
        const at = 0.09 + i * 0.058;
        dot(x(i), 255, 24, c === "r" ? "#DF756D" : "#76B5ED", at);
        text(x(i), 329, String(i+1), 25, at);
      }
      if (example.mirror) {
        for (let i = 0; i < 4; i++) {
          const y = 157 + i*22;
          const color = example.colors[i] === example.colors[7-i] ? "good" : "warm";
          line(x(i), y, x(7-i), y, color, 0.59+i*0.065, 310);
        }
      }
      return;
    }
    case "mirror": {
      text(450, 64, "Match each point across the fold", 38);
      for (let x = 250; x <= 650; x += 50) for (let y = 120; y <= 420; y += 50) dot(x,y,2,"#9DB3CB");
      line(450, 114, 450, 425, "good");
      const points = example.line ? [[350,220],[300,320]] : [[350,220]];
      for (const [i,[x,y]] of points.entries()) {
        dot(x!, y!, 11, "#EAAA59", 0.14);
        line(x!,y!,900-x!,y!,"accent",0.29+0.22*i,400);
        dot(900-x!,y!,11,"#EAAA59",0.50+0.21*i);
      }
      if (example.line) {
        line(350,220,300,320,"warm",0.18,440);
        line(550,220,600,320,"warm",0.79,350);
      }
      return;
    }
    case "shape": {
      const shape = example.shape;
      const round = shape === "circle" || shape === "circle_fold" || shape === "circle_centre";
      const fold = shape === "circle_fold" || shape === "circle_centre";
      const points = shape === "triangle" ? [[450,125],[299,355],[601,355]] :
        shape === "square" ? [[340,133],[560,133],[560,353],[340,353]] :
          [[276,154],[624,154],[624,333],[276,333]];
      text(450, 65, fold ? "Fold a circular paper plate" : round ? "Trace the edge of a coin" : shape[0]!.toUpperCase()+shape.slice(1), 39);
      if (round) {
        dot(450, 244, 112, "#EBC277", 0.11);
        if (fold) line(450,132,450,356,"good",0.28,800);
        if (shape === "circle_centre") {
          line(338,244,562,244,"accent",0.5,740);
          dot(450,244,9,"#DF756D",0.78);
        }
        text(450, 440, shape === "circle_centre" ? "The folds meet at the centre" : fold ? "The fold makes a straight line" : "1 curved edge • 0 corners", 31, 0.78);
        return;
      }
      for (const [i,[x,y]] of points.entries()) {
        const [nx,ny] = points[(i+1)%points.length]!;
        line(x!,y!,nx!,ny!,shape==="rectangle"&&i%2===1?"warm":"accent",0.10+i*0.135,460);
        dot(x!,y!,8,"#EBAD68",0.47+i*0.08);
      }
      text(450, 441, shape==="square"?"4 equal sides • 4 square corners":shape==="rectangle"?"Opposite sides match • 4 square corners":"3 sides • 3 corners",32,0.79);
      return;
    }
    case "fair_route": {
      text(450,64,"Follow the lanes to the chaupal",39);
      const stops = [[221,384],[221,279],[629,279],[629,161],[435,161]];
      const names = ["Blue lane","Green lane","Red lane","Golden lane"];
      const colors = ["#3989DA","#36A575","#DC6D66","#B89029"];
      for(const [i,[x,y]] of stops.slice(0,-1).entries()){
        const [xx,yy] = stops[i+1]!;
        line(x!,y!,xx!,yy!,colors[i]!,0.13+i*0.16,550);
        text((x!+xx!)/2+(i%2?0:i===0?-82:105),(y!+yy!)/2+(i%2?39:0),names[i]!,24,0.18+i*0.16);
      }
      text(221, 424, "Start", 23);
      dot(435,161,12,"#F1C66E",0.77);
      text(435,129,"Chaupal",29,0.8);
      return;
    }
    case "toy_engine": {
      text(450, 62, example.tally ? "Count the solids in this toy engine" : "Devika’s toy engine", 38);
      const solid = (shape: "cone" | "cylinder" | "cube" | "cuboid", x: number, y: number, size: number, color: string, at: number) =>
        add({ kind: "solid", id: id("exampleToy"), shape, x, y, size, color }, at);
      solid("cuboid", 447, 283, 116, "#77888D", 0.09);
      solid("cube", 365, 212, 80, "#76A7E7", 0.17);
      solid("cylinder", 476, 211, 60, "#DA7167", 0.25);
      solid("cone", 476, 154, 60, "#EAAA59", 0.34);
      solid("cylinder", 381, 339, 62, "#DA7167", 0.44);
      solid("cylinder", 511, 339, 62, "#DA7167", 0.55);
      if (example.tally) text(450, 444, "Example: 3 cylinders • 1 cone • 1 cuboid • 1 cube", 29, 0.78);
      return;
    }
  }
}
