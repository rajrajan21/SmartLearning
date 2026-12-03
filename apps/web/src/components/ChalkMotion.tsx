import { useSyncExternalStore } from "react";
import type { MotionScene } from "./lessonMotion";

const query = "(prefers-reduced-motion: reduce)";
function subscribeMotion(notify: () => void) {
  const media = window.matchMedia?.(query);
  media?.addEventListener?.("change", notify);
  return () => media?.removeEventListener?.("change", notify);
}
const reducedMotion = () => window.matchMedia?.(query).matches ?? false;

const light = { ink: "#192b3c", sky: "#edf8ff", water: "#087ea8", cyan: "#48beda", green: "#237a46", sand: "#a66a30", sun: "#b66007", pink: "#ad365e", line: "#557484", cloud: "#ffffff" };
const dark = { ink: "#eff7ff", sky: "#102a3b", water: "#69cafa", cyan: "#67e8f9", green: "#84e3a5", sand: "#daa370", sun: "#ffce6f", pink: "#ff9cb8", line: "#9abccd", cloud: "#d9eef9" };
type Palette = typeof light;
type SceneProps = { scene: MotionScene; p: number; c: Palette };
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const phase = (p: number, offset: number, cycles = 2) => (p * cycles + offset) % 1;
const cloud = "M-74 16C-95 16-98-15-75-22C-66-44-34-46-19-28C-7-59 37-55 49-25C77-34 98-9 87 6C83 15 74 18 64 18Z";

function Label({ x, y, color, children }: { x: number; y: number; color: string; children: string }) {
  return <text x={x} y={y} textAnchor="middle" fill={color} fontSize="16" fontWeight="700">{children}</text>;
}

function Sun({ x, y, c }: { x: number; y: number; c: Palette }) {
  return <g transform={`translate(${x} ${y})`} stroke={c.sun} strokeWidth="2.5">
    <circle r="16" fill={c.sun} fillOpacity=".2" />
    {range(8).map((i) => <path key={i} d="M0 -22V-30" transform={`rotate(${i * 45})`} />)}
  </g>;
}

function WaterTable({ scene, p, c }: SceneProps) {
  if (scene === "cold-glass") {
    return <g>
      <path d="M267 54h185l-19 128H287Z" fill={c.cyan} fillOpacity=".11" stroke={c.line} strokeWidth="3" />
      <path d="M278 110h163l-10 69H288Z" fill={c.water} fillOpacity=".33" />
      <path d="M278 110h163" stroke={c.water} strokeWidth="3" />
      <rect x="309" y="115" width="25" height="23" rx="4" fill={c.cloud} stroke={c.water} transform="rotate(-14 320 127)" />
      <rect x="375" y="119" width="25" height="23" rx="4" fill={c.cloud} stroke={c.water} transform="rotate(12 388 130)" />
      <path d="M123 92Q201 59 256 91M597 95Q520 65 463 93" fill="none" stroke={c.line} strokeDasharray="5 6" strokeWidth="2" />
      {range(9).map((i) => {
        const s = .35 + .65 * clamp(p * 1.9 - i * .09);
        const x = i % 2 ? 449 - i * 1.4 : 273 + i * 1.4;
        return <ellipse key={i} cx={x} cy={74 + i * 10} rx={4 * s} ry={7 * s} fill={c.water} />;
      })}
      <Label x={360} y={36} color={c.ink}>Cold glass</Label>
      <Label x={360} y={208} color={c.water}>Droplets form outside</Label>
    </g>;
  }

  const boil = scene === "boiling";
  const waterY = boil ? 90 : 132 + 15 * p;
  return <g>
    <path d="M136 173H586" stroke={c.line} strokeOpacity=".45" strokeWidth="2" />
    {boil ? <>
      <path d="M207 72v78q0 19 20 19h260q20 0 20-19V72M207 111h-31m331 0h31" fill="none" stroke={c.ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M210 90H504V148Q504 166 485 166H229Q210 166 210 148Z" fill={c.water} fillOpacity=".26" />
      <path d="M212 90Q249 85 290 90T370 90T451 90T503 90" fill="none" stroke={c.water} strokeWidth="3" />
      {range(11).map((i) => {
        const t = phase(p, i / 11, 3);
        return <circle key={i} cx={234 + i * 24 + 4 * Math.sin(t * 7 + i)} cy={155 - 62 * t} r={3 + t * 5} fill={c.cloud} fillOpacity=".35" stroke={c.water} strokeWidth="2" />;
      })}
      <path d="M309 182Q319 170 329 182T349 182T369 182T389 182T409 182" fill="none" stroke={c.sun} strokeWidth="4" strokeLinecap="round" />
      <Label x={360} y={211} color={c.ink}>Bubbles form throughout the liquid</Label>
    </> : <>
      <path d="M150 136Q168 169 227 170H497Q552 169 570 136" fill={c.cloud} fillOpacity=".25" stroke={c.line} strokeWidth="3" />
      <ellipse cx="360" cy="137" rx="209" ry="18" fill="none" stroke={c.line} strokeWidth="3" />
      <ellipse cx="360" cy={waterY} rx={176 - 70 * p} ry={13 - 6 * p} fill={c.water} fillOpacity=".45" stroke={c.water} strokeWidth="2" />
      <Label x={360} y={208} color={c.ink}>Water leaves from the exposed surface</Label>
    </>}
    {range(5).map((i) => {
      const t = phase(p, i / 5);
      const x = 239 + i * 59;
      const y = waterY - 8 - 47 * t;
      return <path key={i} d={`M${x} ${y}q8-8 0-16`} fill="none" stroke={c.water} strokeWidth="2" strokeDasharray="3 4" opacity={.72 - .39 * t} />;
    })}
    <Label x={360} y={27} color={c.water}>Invisible water vapour (shown as paths)</Label>
  </g>;
}

function Weather({ scene, p, c }: SceneProps) {
  const falling = scene === "rain-falls" || scene === "runoff";
  const forming = scene === "cloud-forms";
  const cloudX = falling ? 465 + 36 * p : 259 + 27 * p;
  const cloudY = falling ? 63 : 65;
  return <g>
    <Sun x={90} y={56} c={c} />
    <path d="M0 158H275V205H0Z" fill={c.water} fillOpacity=".25" />
    <path d="M0 156q23-7 46 0t46 0t46 0t46 0t46 0t46 0" fill="none" stroke={c.water} strokeWidth="3" />
    <path d="M273 157 374 107 402 119 461 85 505 114 560 106 624 146 720 143V205H273Z" fill={c.green} fillOpacity=".20" stroke={c.green} strokeWidth="2" />
    <path d="M565 126Q533 143 475 144T391 158T274 170" fill="none" stroke={c.water} strokeWidth="4" />
    <path d="M273 185H720" stroke={c.sand} strokeDasharray="4 6" strokeOpacity=".45" />
    {(scene === "vapour-rises" || forming) && <g>
      {[136, 178, 220].map((x) => <path key={x} d={`M${x} 150Q${x - 8} 105 ${x + 20} 73`} fill="none" stroke={c.water} strokeWidth="2" strokeDasharray="4 6" />)}
      {range(9).map((i) => {
        const x = 136 + i % 3 * 42;
        const t = phase(p, i / 9);
        return <circle key={i} cx={x + 20 * t * t} cy={149 - 77 * t} r="3" fill={c.water} opacity={.6} />;
      })}
      <Label x={187} y={103} color={c.ink}>Warm, moist air</Label>
    </g>}
    {(forming || falling) && <g transform={`translate(${cloudX} ${cloudY}) scale(${forming ? .47 + .44 * p : 1})`}>
      <path d={cloud} fill={c.cloud} fillOpacity={forming ? .4 + .6 * p : 1} stroke={c.line} strokeWidth="2" />
      {range(8).map((i) => {
        const x = -63 + i * 17;
        const y = (i % 3) * -9;
        return forming ? <g key={i}>
          <circle cx={x} cy={y} r={3 + 5 * p} fill={c.cyan} fillOpacity={.25 + p * .5} />
          <circle cx={x} cy={y} r="1.8" fill={c.ink} />
        </g> : <ellipse key={i} cx={x} cy={y} rx="4.5" ry="5.8" fill={c.water} opacity=".63" />;
      })}
    </g>}
    {falling && range(12).map((i) => {
      const t = phase(p, i / 12, 3);
      const x = cloudX - 60 + i * 11 + 10 * t;
      const y = 80 + 54 * t;
      return <path key={i} d={`M${x} ${y}l-3 8`} stroke={c.water} strokeWidth="3" strokeLinecap="round" />;
    })}
    {scene === "runoff" && <g>
      {range(7).map((i) => {
        const t = phase(p, i / 7);
        return <circle key={i} cx={563 - 282 * t} cy={126 + 44 * t} r="3.7" fill={c.cyan} />;
      })}
      <path d="M403 151v30m80-38v36" stroke={c.water} strokeWidth="2" strokeDasharray="4 4" />
      <Label x={520} y={195} color={c.ink}>Water seeps underground</Label>
    </g>}
    <Label x={132} y={198} color={c.ink}>Ocean</Label>
    {forming && <Label x={462} y={49} color={c.ink}>Tiny droplets form on dust</Label>}
    {scene === "rain-falls" && <Label x={521} y={181} color={c.ink}>Larger drops fall as rain</Label>}
  </g>;
}

function FirstDrop({ p, c }: SceneProps) {
  const fall = clamp(p * 1.5);
  const y = 24 + 129 * fall;
  const splash = clamp((p - .64) * 3);
  return <g>
    <path d="M0 158Q179 139 360 155T720 157V220H0Z" fill={c.sand} fillOpacity=".32" stroke={c.sand} strokeWidth="2" />
    <path d="M85 162l27 13-8 21m51-37 23 11-2 35m48-49 21 13 19-5m190-4-21 21 16 16m56-43 18 18-10 18m92-34-30 17 18 27" fill="none" stroke={c.sand} strokeWidth="3" />
    {splash > 0 && <ellipse cx="369" cy="156" rx={9 + 48 * splash} ry={3 + 8 * splash} fill={c.water} fillOpacity=".27" stroke={c.water} strokeWidth="2" />}
    {fall < 1 && <path d={`M369 ${y - 14}q-12 16-12 20a12 12 0 0 0 24 0q0-4-12-20Z`} fill={c.cyan} stroke={c.water} strokeWidth="2" />}
    <Label x={359} y={211} color={c.ink}>सूखी धरती</Label>
  </g>;
}
function BarMagnet({ x, y, northRight, c }: { x: number; y: number; northRight: boolean; c: Palette }) {
  return <g transform={`translate(${x} ${y})`}>
    <rect width="136" height="44" rx="7" fill={c.water} />
    <path d={northRight ? "M68 0h61q7 0 7 7v30q0 7-7 7H68Z" : "M7 0h61v44H7q-7 0-7-7V7q0-7 7-7Z"} fill={c.pink} />
    <Label x={34} y={28} color={c.sky}>{northRight ? "S" : "N"}</Label>
    <Label x={102} y={28} color={c.sky}>{northRight ? "N" : "S"}</Label>
  </g>;
}

function MagnetScene({ scene, p, c }: SceneProps) {
  if (scene === "magnetic-test") {
    const shift = p * 114;
    return <g>
      <BarMagnet x={104} y={82} northRight c={c} />
      <path d="M365 102H469l16 5-16 5H365v8h-8V94h8Z" transform={`translate(${-shift} 0)`} fill={c.line} />
      <rect x="483" y="112" width="90" height="45" rx="6" fill={c.sand} fillOpacity=".35" stroke={c.sand} strokeWidth="2" />
      <path d="M492 127Q520 115 551 127M499 144q29-9 58-1" fill="none" stroke={c.sand} strokeWidth="2" />
      <Label x={408 - shift} y={76} color={c.ink}>Iron nail</Label>
      <Label x={528} y={186} color={c.ink}>Wood stays put</Label>
    </g>;
  }
  const repel = scene === "repel";
  const x = repel ? 264 - 106 * p : 264 + 120 * p;
  return <g>
    <path d="M89 156H647" stroke={c.line} strokeWidth="2" />
    {[25, 69, 112].map((i) => <circle key={i} cx={x + i} cy="144" r="11" fill={c.sand} fillOpacity=".25" stroke={c.sand} strokeWidth="2" />)}
    <BarMagnet x={x} y={88} northRight c={c} />
    <BarMagnet x={520} y={88} northRight={repel === false} c={c} />
    <path d={repel ? `M${x + 94} 63H${x + 29}l9-6m-9 6 9 6` : `M${x + 28} 63h65l-9-6m9 6-9 6`} fill="none" stroke={c.ink} strokeWidth="2.5" />
    <Label x={x + 68} y={46} color={c.ink}>Magnet on rollers</Label>
    <Label x={588} y={65} color={c.ink}>Held magnet</Label>
    <Label x={360} y={197} color={repel ? c.pink : c.green}>{repel ? "N faces N · pushes away" : "N faces S · pulls closer"}</Label>
  </g>;
}

function Plant({ scene, p, c }: SceneProps) {
  const sprout = scene === "sprout";
  const pods = scene === "pods";
  const height = sprout ? 53 * p : 73 + 55 * p;
  const tip = 145 - height;
  const leaf = "M0 0Q15-39 49-20Q39 9 0 0Z";
  return <g>
    <Sun x={566} y={55} c={c} />
    <path d="M221 145H499L475 213H245Z" fill={c.sand} fillOpacity=".3" stroke={c.sand} strokeWidth="2" />
    <path d="M213 146H507" stroke={c.sand} strokeWidth="6" strokeLinecap="round" />
    <path d={`M360 145q-20 ${20 * p} -18 ${55 * p}m18 ${-55 * p}q24 ${25 * p} 38 ${38 * p}`} fill="none" stroke={c.sand} strokeWidth="3" />
    <ellipse cx="356" cy="148" rx="12" ry="7" fill={c.sun} opacity={sprout ? 1 : .42} />
    <path d={`M360 146Q349 ${tip + 22} 362 ${tip}`} fill="none" stroke={pods ? c.sand : c.green} strokeWidth="5" strokeLinecap="round" />
    {range(sprout ? 2 : 4).map((i) => {
      const at = 143 - height * (.27 + i * .16);
      const scale = sprout ? p * .62 : .5 + p * .34;
      return <path key={i} d={leaf} fill={pods ? c.sun : c.green} fillOpacity=".78" transform={`translate(359 ${at}) scale(${i % 2 ? -scale : scale} ${scale})`} />;
    })}
    {!sprout && (pods ? <g transform={`translate(362 ${tip + 6}) rotate(${16 + 20 * p})`}>
      <path d="M0 0Q25-14 61-5Q39 17 4 9Z" fill={c.green} fillOpacity=".38" stroke={c.green} strokeWidth="2" />
      {[14, 25, 37, 48].map((x) => <circle key={x} cx={x} cy="1" r="3.5" fill={c.green} />)}
    </g> : <g transform={`translate(362 ${tip}) scale(${.3 + .7 * p})`}>
      {range(5).map((i) => <ellipse key={i} cx="0" cy="-11" rx="7" ry="12" transform={`rotate(${72 * i})`} fill={c.pink} />)}
      <circle r="7" fill={c.sun} />
    </g>)}
    <Label x={575} y={156} color={c.ink}>{sprout ? "Roots and shoot" : pods ? "Seeds in a pod" : "Flower opens"}</Label>
  </g>;
}

function Sieve({ p, c }: SceneProps) {
  const shift = 4 * Math.sin(p * 28);
  return <g>
    <path d="M153 173q18 33 77 33h260q59 0 77-33Z" fill={c.cloud} fillOpacity=".34" stroke={c.line} strokeWidth="2.5" />
    <path d="M239 194q103-21 240 0" fill="none" stroke={c.sun} strokeWidth="10" opacity={.25 + p * .45} />
    <g transform={`translate(${shift} 0)`}>
      <path d="M162 74l18 37h360l18-37Z" fill={c.sand} fillOpacity=".20" stroke={c.sand} strokeWidth="3" />
      <path d="M180 111H540" stroke={c.ink} strokeDasharray="3 5" strokeWidth="4" />
      {range(11).map((i) => <ellipse key={i} cx={204 + i * 30} cy={89 + i % 3 * 5} rx="9" ry="4" fill={c.sand} />)}
    </g>
    {range(24).map((i) => {
      const t = phase(p, i / 24, 3);
      return <circle key={i} cx={198 + i * 14 + shift * (1 - t)} cy={117 + 57 * t} r="2" fill={c.sun} />;
    })}
    <Label x={360} y={52} color={c.ink}>Larger bran stays above the mesh</Label>
    <Label x={360} y={157} color={c.sun}>Fine flour falls through</Label>
  </g>;
}

const planets = [
  ["Mercury", "#ab9075"], ["Venus", "#d5a75c"], ["Earth", "#42a5e7"], ["Mars", "#e17e62"],
  ["Jupiter", "#daa77a"], ["Saturn", "#dfc883"], ["Uranus", "#71d1d7"], ["Neptune", "#708fe3"],
] as const;

function Orbits({ p, c }: SceneProps) {
  return <g>
    <circle cx="360" cy="92" r="21" fill={c.sun} />
    {planets.map(([name, color], i) => {
      const angle = i * 1.32 + p * (2.3 - i * .22);
      const r = 54 + i * 35;
      const y = 20 + i * 8;
      const x = 52 + i * 88;
      return <g key={name}>
        <ellipse cx="360" cy="92" rx={r} ry={y} fill="none" stroke={c.line} strokeOpacity=".47" />
        <circle cx={360 + r * Math.cos(angle)} cy={92 + y * Math.sin(angle)} r={i < 4 ? 4.5 : 7} fill={color} stroke={c.ink} strokeWidth="1" />
        <circle cx={x} cy="177" r="4.8" fill={color} stroke={c.ink} strokeWidth="1" />
        <text x={x} y="194" textAnchor="middle" fill={c.ink} fontSize="13">{name}</text>
      </g>;
    })}
    <text x="360" y="214" textAnchor="middle" fill={c.line} fontSize="12">Orbit sizes, distances and speeds are schematic</text>
  </g>;
}

function Kites({ p, c }: SceneProps) {
  const kites = [[260, 74, c.sun], [432, 52, c.pink], [559, 96, c.water]] as const;
  return <g>
    <path d="M0 179Q165 160 310 181T720 175V220H0Z" fill={c.green} fillOpacity=".17" />
    <circle cx="157" cy="148" r="9" fill={c.sand} />
    <path d="M156 159l-2 24m1-18 22-16m-23 32-11 21m11-21 15 21" fill="none" stroke={c.ink} strokeWidth="5" strokeLinecap="round" />
    {kites.map(([cx, cy, color], i) => {
      const x = cx + 17 * Math.sin(p * 7 + i);
      const y = cy + 14 * Math.cos(p * 9 + i);
      const tail = 21 * Math.sin(p * 13 + i);
      return <g key={cx}>
        {i === 0 && <path d={`M176 150Q${x - 68} ${y + 24} ${x} ${y}`} fill="none" stroke={c.ink} strokeWidth="1.4" />}
        <g transform={`translate(${x} ${y}) rotate(${tail / 2})`}>
          <path d="M0-25 27-3 0 31-27-3Z" fill={color} stroke={c.ink} strokeWidth="2" />
          <path d="M0-25V31M-27-3H27" fill="none" stroke={c.ink} strokeOpacity=".55" />
          <path d={`M0 31Q${tail} 49 0 62T0 95`} fill="none" stroke={color} strokeWidth="2.5" />
          <path d="M-7 58l14 9V55l-14 10Zm0 23 14 10V77L-7 89Z" fill={color} />
        </g>
      </g>;
    })}
  </g>;
}

function Fractions({ scene, p, c }: SceneProps) {
  const subdivide = scene !== "fraction-pieces";
  const sum = scene === "fraction-sum";
  const bars = [[3, 2, c.water, "2/3"], [4, 1, c.pink, "1/4"]] as const;
  return <g>
    {bars.map(([pieces, filled, color, name], row) => {
      const y = (sum ? 25 : 61) + 58 * row;
      return <g key={pieces}>
        <rect x="120" y={y} width="432" height="33" fill="none" stroke={c.ink} strokeWidth="2" />
        <rect x="121" y={y + 1} width={432 * filled / pieces - 2} height="31" fill={color} fillOpacity=".62" />
        {range(pieces - 1).map((i) => <path key={i} d={`M${120 + 432 / pieces * (i + 1)} ${y}v33`} stroke={c.ink} strokeWidth="2" />)}
        {subdivide && range(11).map((i) => <path key={i} d={`M${156 + i * 36} ${y}v33`} stroke={c.ink} strokeOpacity={.9 * clamp(p * 2.4 - i * .07)} />)}
        <Label x={625} y={y + 23} color={c.ink}>{subdivide ? row ? "1/4 = 3/12" : "2/3 = 8/12" : name}</Label>
      </g>;
    })}
    {sum && <g>
      {range(12).map((i) => {
        const from = i < 8 ? 25 : 83;
        const q = clamp(p * 2.3 - i * .085);
        const x = i < 8 ? 120 + i * 36 : 120 + (i - 8) * 36;
        return <g key={i}>
          <rect x={120 + 36 * i} y="142" width="36" height="34" fill="none" stroke={c.ink} />
          {i < 11 && <rect x={x + (120 + 36 * i - x) * q + 1} y={from + (142 - from) * q + 1} width="34" height="32" fill={i < 8 ? c.water : c.pink} opacity={q} />}
        </g>;
      })}
      <Label x={360} y={208} color={c.ink}>8/12 + 3/12 = 11/12</Label>
    </g>}
  </g>;
}

function FloorTiles({ p, c }: SceneProps) {
  return <g>
    <Label x={359} y={23} color={c.ink}>6 m across · 12 tiles</Label>
    {range(96).map((i) => <rect key={i} x={233 + i % 12 * 21} y={35 + Math.floor(i / 12) * 20}
      width="20" height="19" rx="1.8" fill={i % 2 ? c.cyan : c.water} fillOpacity={.08 + .53 * clamp(p * 1.9 - i / 96)} stroke={c.line} strokeWidth=".8" />)}
    <Label x={150} y={117} color={c.ink}>4 m · 8 tiles</Label>
    <Label x={578} y={117} color={c.ink}>12 × 8 = 96</Label>
    <Label x={359} y={216} color={c.ink}>Each square tile is 50 cm on a side</Label>
  </g>;
}

function Scene(props: SceneProps) {
  switch (props.scene) {
    case "evaporation":
    case "boiling":
    case "cold-glass": return <WaterTable {...props} />;
    case "vapour-rises":
    case "cloud-forms":
    case "rain-falls":
    case "runoff": return <Weather {...props} />;
    case "first-drop": return <FirstDrop {...props} />;
    case "magnetic-test":
    case "repel":
    case "attract": return <MagnetScene {...props} />;
    case "sprout":
    case "flower":
    case "pods": return <Plant {...props} />;
    case "sieving": return <Sieve {...props} />;
    case "orbits": return <Orbits {...props} />;
    case "kites": return <Kites {...props} />;
    case "fraction-pieces":
    case "fraction-twelfths":
    case "fraction-sum": return <Fractions {...props} />;
    case "floor-tiles": return <FloorTiles {...props} />;
  }
}

export function ChalkMotion({ scene, label, progress, playing, lightBoard }: {
  scene: MotionScene; label: string; progress: number; playing: boolean; lightBoard: boolean;
}) {
  const reduce = useSyncExternalStore(subscribeMotion, reducedMotion, () => false);
  const c = lightBoard ? light : dark;
  // Match existing narration progress, with an explanatory still before play.
  const p = reduce || (!playing && progress <= .01) ? 1 : clamp(progress);
  return <div className="m3-visual-wrap">
    <div className="m3-visual-title">{label}</div>
    <svg className="m3-chalk-svg" viewBox="0 0 720 220" role="img" aria-label={label} data-motion-scene={scene}>
      <rect width="720" height="220" rx="16" fill={c.sky} />
      <Scene scene={scene} p={p} c={c} />
    </svg>
  </div>;
}
