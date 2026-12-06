import type { Model3Visual } from "@studysmart/shared";

interface Props {
  visual: Model3Visual;
  beatIdx: number;
  beatCount?: number;
  beatProg: number;
  playing: boolean;
  lightBoard: boolean;
}

const dash = (prog: number, len = 600) => ({
  strokeDasharray: len,
  strokeDashoffset: Math.max(0, len * (1 - Math.min(1, Math.max(0, prog)))),
});

export function ChalkVisual({ visual, beatIdx, beatCount = 3, beatProg, playing, lightBoard }: Props) {
  const cGreen = lightBoard ? "#166544" : "#4ade80";
  const cYellow = lightBoard ? "#b45309" : "#fde047";
  const cCyan = lightBoard ? "#1d4ed8" : "#38bdf8";
  const cPink = lightBoard ? "#be185d" : "#f472b6";
  const cInk = lightBoard ? "#0f172a" : "#f1f5f9";
  const cMuted = lightBoard ? "#64748b" : "#94a3b8";

  // Overall reveal progress (show current beat cleanly when paused at start/end; animate briskly while playing)
  const pausedAtStart = !playing && beatProg <= 0.01;
  const p0 = !playing && (beatProg >= 1 || pausedAtStart) ? 1 : beatIdx > 0 ? 1 : Math.min(1, beatProg * 1.9);
  const p1 = !playing && beatProg >= 1 ? 1 : beatIdx > 1 ? 1 : beatIdx === 1 ? (pausedAtStart ? 1 : Math.min(1, beatProg * 1.9)) : 0.22;
  const p2 = !playing && beatProg >= 1 ? 1 : beatIdx >= 2 ? (pausedAtStart ? 1 : Math.min(1, beatProg * 1.9)) : beatIdx === 1 ? 0.25 : 0.14;
  const p3 = !playing && beatProg >= 1 ? 1 : beatIdx >= 3 ? (pausedAtStart ? 1 : Math.min(1, beatProg * 1.9)) : beatIdx === 2 ? 0.35 : 0.14;

  const items = visual.items?.length ? visual.items : ["Concept", "Rule", "Example"];
  const title = visual.title || "";

  return (
    <div className="m3-visual-wrap">
      {title && <div className="m3-visual-title">{title}</div>}
      <svg viewBox="0 0 720 210" className="m3-chalk-svg" role="img" aria-label={title || visual.kind}>
        <defs>
          <style>{`
            @keyframes m3Twinkle { 0%,100% { opacity: 0.45; transform: scale(0.9); } 50% { opacity: 1; transform: scale(1.22); } }
            @keyframes m3Halo { 0%,100% { opacity: 0.25; } 50% { opacity: 0.58; } }
            @keyframes m3DashFlow { to { stroke-dashoffset: -24; } }
            .m3-twinkle { transform-box: fill-box; transform-origin: center; animation: m3Twinkle 2.4s ease-in-out infinite; }
            .m3-halo { animation: m3Halo 2.8s ease-in-out infinite; }
            .m3-flow-dash { animation: m3DashFlow 1.2s linear infinite; }
            @media (prefers-reduced-motion: reduce) { .m3-twinkle, .m3-halo, .m3-flow-dash { animation: none !important; } }
          `}</style>
          <radialGradient id="m3StageGlow" cx="50%" cy="48%" r="60%">
            <stop offset="0%" stopColor={lightBoard ? "#0ea5e9" : "#38bdf8"} stopOpacity={lightBoard ? "0.06" : "0.10"} />
            <stop offset="100%" stopColor={lightBoard ? "#0ea5e9" : "#0f172a"} stopOpacity="0" />
          </radialGradient>
          <filter id="m3ChalkGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="m3GradGreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={cGreen} stopOpacity="0.28" />
            <stop offset="100%" stopColor={cGreen} stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="m3GradYellow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={cYellow} stopOpacity="0.28" />
            <stop offset="100%" stopColor={cYellow} stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="m3GradCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={cCyan} stopOpacity="0.28" />
            <stop offset="100%" stopColor={cCyan} stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="m3GradPink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={cPink} stopOpacity="0.28" />
            <stop offset="100%" stopColor={cPink} stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="m3GradWhite" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={cInk} stopOpacity="0.18" />
            <stop offset="100%" stopColor={cInk} stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="720" height="210" fill="url(#m3StageGlow)" pointerEvents="none" />
        {visual.kind === "shapes-gallery" && (
          <g>
            {/* Triangle */}
            <g opacity={p0 > 0.05 ? 1 : 0.2}>
              <polygon points="95,38 35,142 155,142" fill="rgba(74,222,128,0.12)" stroke={cGreen} strokeWidth="3.5" strokeLinejoin="round" {...dash(p0, 420)} />
              {/symmetry/i.test(title) && <line x1="95" y1="28" x2="95" y2="150" stroke={cPink} strokeWidth="2.2" strokeDasharray="5 4" opacity={p0} />}
              {[[95, 38], [35, 142], [155, 142]].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="5" fill={cYellow} opacity={p0} />
              ))}
              <text x="95" y="168" textAnchor="middle" fill={cGreen} fontSize="15" fontWeight="700" className="m3-svg-chalk">Triangle</text>
              <text x="95" y="188" textAnchor="middle" fill={cInk} fontSize="12">3 sides · 3 corners</text>
            </g>

            {/* Square */}
            <g opacity={p0 > 0.15 ? 1 : 0.2}>
              <rect x="205" y="42" width="100" height="100" rx="3" fill="rgba(253,224,71,0.12)" stroke={cYellow} strokeWidth="3.5" {...dash(p0, 420)} />
              {/symmetry/i.test(title) && (
                <g stroke={cPink} strokeWidth="1.8" strokeDasharray="5 4" opacity={p0}>
                  <line x1="255" y1="32" x2="255" y2="152" />
                  <line x1="195" y1="92" x2="315" y2="92" />
                  <line x1="202" y1="39" x2="308" y2="145" />
                  <line x1="308" y1="39" x2="202" y2="145" />
                </g>
              )}
              {[[205, 42], [305, 42], [205, 142], [305, 142]].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="5" fill={cPink} opacity={p0} />
              ))}
              <text x="255" y="168" textAnchor="middle" fill={cYellow} fontSize="15" fontWeight="700" className="m3-svg-chalk">Square</text>
              <text x="255" y="188" textAnchor="middle" fill={cInk} fontSize="12">4 equal sides · 4 corners</text>
            </g>

            {/* Rectangle */}
            <g opacity={p1 > 0.1 ? 1 : 0.25}>
              <rect x="355" y="52" width="145" height="84" rx="3" fill="rgba(56,189,248,0.14)" stroke={cCyan} strokeWidth="3.5" {...dash(p1, 480)} />
              {/symmetry/i.test(title) && (
                <g stroke={cPink} strokeWidth="2" strokeDasharray="5 4" opacity={p1}>
                  <line x1="427" y1="42" x2="427" y2="146" />
                  <line x1="345" y1="94" x2="510" y2="94" />
                </g>
              )}
              {[[355, 52], [500, 52], [355, 136], [500, 136]].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="5.5" fill={cYellow} opacity={p1} />
              ))}
              <text x="427" y="168" textAnchor="middle" fill={cCyan} fontSize="15" fontWeight="700" className="m3-svg-chalk">Rectangle</text>
              <text x="427" y="188" textAnchor="middle" fill={cInk} fontSize="12">4 sides · 4 corners</text>
            </g>

            {/* Circle */}
            <g opacity={p2 > 0.1 ? 1 : 0.25}>
              <circle cx="615" cy="94" r="50" fill="rgba(244,114,182,0.12)" stroke={cPink} strokeWidth="3.5" {...dash(p2, 340)} />
              <circle cx="615" cy="94" r="4" fill={cPink} />
              <text x="615" y="168" textAnchor="middle" fill={cPink} fontSize="15" fontWeight="700" className="m3-svg-chalk">Circle</text>
              <text x="615" y="188" textAnchor="middle" fill={cInk} fontSize="12">Curved · 0 corners</text>
            </g>
          </g>
        )}

        {visual.kind === "solid-3d" && (
          <g>
            {/* Cube */}
            <g opacity={p0 > 0.05 ? 1 : 0.25}>
              <rect x="70" y="62" width="84" height="84" fill="rgba(56,189,248,0.14)" stroke={cCyan} strokeWidth="3" {...dash(p0, 360)} />
              <polygon points="70,62 104,34 188,34 154,62" fill="rgba(56,189,248,0.22)" stroke={cCyan} strokeWidth="3" />
              <polygon points="154,62 188,34 188,118 154,146" fill="rgba(56,189,248,0.08)" stroke={cCyan} strokeWidth="3" />
              <text x="128" y="172" textAnchor="middle" fill={cCyan} fontSize="15" fontWeight="700" className="m3-svg-chalk">Cube / Cuboid</text>
              <text x="128" y="192" textAnchor="middle" fill={cInk} fontSize="12">6 faces · 12 edges · 8 corners</text>
            </g>

            {/* Cylinder */}
            <g opacity={p1 > 0.1 ? 1 : 0.25}>
              <ellipse cx="360" cy="52" rx="52" ry="16" fill="rgba(74,222,128,0.18)" stroke={cGreen} strokeWidth="3" />
              <line x1="308" y1="52" x2="308" y2="138" stroke={cGreen} strokeWidth="3" {...dash(p1, 100)} />
              <line x1="412" y1="52" x2="412" y2="138" stroke={cGreen} strokeWidth="3" {...dash(p1, 100)} />
              <path d="M 308 138 A 52 16 0 0 0 412 138" fill="none" stroke={cGreen} strokeWidth="3" />
              <text x="360" y="172" textAnchor="middle" fill={cGreen} fontSize="15" fontWeight="700" className="m3-svg-chalk">Cylinder</text>
              <text x="360" y="192" textAnchor="middle" fill={cInk} fontSize="12">2 flat circles + 1 curved face</text>
            </g>

            {/* Cone */}
            <g opacity={p2 > 0.1 ? 1 : 0.25}>
              <polygon points="585,34 525,138 645,138" fill="rgba(253,224,71,0.14)" stroke={cYellow} strokeWidth="3" {...dash(p2, 360)} />
              <ellipse cx="585" cy="138" rx="60" ry="15" fill="rgba(253,224,71,0.18)" stroke={cYellow} strokeWidth="3" />
              <circle cx="585" cy="34" r="4.5" fill={cPink} />
              <text x="585" y="172" textAnchor="middle" fill={cYellow} fontSize="15" fontWeight="700" className="m3-svg-chalk">Cone</text>
              <text x="585" y="192" textAnchor="middle" fill={cInk} fontSize="12">1 flat face · 1 tip corner</text>
            </g>
          </g>
        )}

        {visual.kind === "circle-pi" && (
          <g>
            <circle cx="205" cy="105" r="76" fill="rgba(74,222,128,0.1)" stroke={cGreen} strokeWidth="4" {...dash(p0, 500)} />
            <circle cx="205" cy="105" r="5" fill={cYellow} />
            <line x1="205" y1="105" x2="281" y2="105" stroke={cPink} strokeWidth="3.5" {...dash(p1, 100)} />
            <text x="243" y="96" textAnchor="middle" fill={cPink} fontSize="14" fontWeight="700" className="m3-svg-chalk">r</text>
            <line x1="129" y1="125" x2="281" y2="125" stroke={cYellow} strokeWidth="2.5" strokeDasharray="6 4" opacity={p1} />
            <text x="205" y="144" textAnchor="middle" fill={cYellow} fontSize="13" fontWeight="700" opacity={p1}>d = 2r</text>
            <g opacity={p2}>
              <rect x="345" y="42" width="330" height="126" rx="12" fill="rgba(56,189,248,0.1)" stroke={cCyan} strokeWidth="2" />
              <text x="365" y="75" fill={cCyan} fontSize="16" fontWeight="700" className="m3-svg-chalk">Circumference (C) = π × d</text>
              <text x="365" y="108" fill={cInk} fontSize="15" className="m3-svg-chalk">C = 2 × π × r</text>
              <text x="365" y="142" fill={cYellow} fontSize="14">π ≈ 3.14 or 22/7</text>
            </g>
          </g>
        )}

        {visual.kind === "area-grid" && (
          <g>
            <g transform="translate(80,35)">
              {[0, 1, 2, 3].map((r) =>
                [0, 1, 2, 3, 4, 5].map((col) => (
                  <rect
                    key={`${r}-${col}`}
                    x={col * 44}
                    y={r * 34}
                    width="42"
                    height="32"
                    rx="3"
                    fill={p1 > 0.5 ? "rgba(74,222,128,0.22)" : "rgba(56,189,248,0.1)"}
                    stroke={cCyan}
                    strokeWidth="1.8"
                  />
                ))
              )}
              <rect x="0" y="0" width="262" height="134" fill="none" stroke={cYellow} strokeWidth="3.5" {...dash(p0, 820)} />
              <text x="131" y="158" textAnchor="middle" fill={cYellow} fontSize="14" fontWeight="700" className="m3-svg-chalk">Length (l)</text>
              <text x="-16" y="72" textAnchor="end" fill={cPink} fontSize="14" fontWeight="700" className="m3-svg-chalk">b</text>
            </g>
            <g opacity={p1}>
              <rect x="395" y="42" width="270" height="122" rx="12" fill="rgba(74,222,128,0.08)" stroke={cGreen} strokeWidth="2" />
              <text x="415" y="78" fill={cYellow} fontSize="15" fontWeight="700" className="m3-svg-chalk">Perimeter = 2 × (l + b)</text>
              <text x="415" y="114" fill={cGreen} fontSize="15" fontWeight="700" className="m3-svg-chalk">Area = l × b (sq units)</text>
              <text x="415" y="146" fill={cInk} fontSize="13">Count every unit square inside!</text>
            </g>
          </g>
        )}

        {visual.kind === "fraction-bar" && (
          <g>
            <text x="360" y="38" textAnchor="middle" fill={cYellow} fontSize="16" fontWeight="700" className="m3-svg-chalk">Equal Parts Make a Whole</text>
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={110 + i * 100}
                y={64}
                width="92"
                height="58"
                rx="6"
                fill={i < 3 ? "rgba(74,222,128,0.28)" : "rgba(148,163,184,0.12)"}
                stroke={i < 3 ? cGreen : cMuted}
                strokeWidth="3"
                opacity={p0}
              />
            ))}
            <text x="260" y="158" textAnchor="middle" fill={cGreen} fontSize="16" fontWeight="700" className="m3-svg-chalk">Shaded = 3 / 5 (60%)</text>
            <text x="510" y="158" textAnchor="middle" fill={cCyan} fontSize="15">Unshaded = 2 / 5 (40%)</text>
          </g>
        )}

        {visual.kind === "algebra-balance" && (
          <g>
            <text x="360" y="34" textAnchor="middle" fill={cYellow} fontSize="16" fontWeight="700" className="m3-svg-chalk">Group Like Terms Step-by-Step</text>
            <rect x="65" y="60" width="165" height="62" rx="10" fill="rgba(244,114,182,0.18)" stroke={cPink} strokeWidth="2.8" opacity={p0} />
            <text x="147" y="97" textAnchor="middle" fill={cPink} fontSize="18" fontWeight="700" className="m3-svg-chalk">3x + 2x</text>
            <line x1="245" y1="91" x2="305" y2="91" stroke={cInk} strokeWidth="3" {...dash(p1, 80)} />
            <polygon points="305,84 318,91 305,98" fill={cInk} opacity={p1} />
            <rect x="330" y="60" width="140" height="62" rx="10" fill="rgba(74,222,128,0.18)" stroke={cGreen} strokeWidth="2.8" opacity={p1} />
            <text x="400" y="97" textAnchor="middle" fill={cGreen} fontSize="18" fontWeight="700" className="m3-svg-chalk">= 5x</text>
            <rect x="495" y="60" width="165" height="62" rx="10" fill="rgba(56,189,248,0.16)" stroke={cCyan} strokeWidth="2.5" opacity={p2} />
            <text x="577" y="97" textAnchor="middle" fill={cCyan} fontSize="16" fontWeight="700" className="m3-svg-chalk">Keep LHS = RHS</text>
            <text x="360" y="166" textAnchor="middle" fill={cInk} fontSize="14" opacity={p1}>Same variable + same power = combine coefficients!</text>
          </g>
        )}

        {visual.kind === "number-line" && (
          <g>
            <line x1="65" y1="125" x2="655" y2="125" stroke={cCyan} strokeWidth="3.5" {...dash(p0, 620)} />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
              const x = 95 + n * 65;
              return (
                <g key={n} opacity={p0}>
                  <line x1={x} y1="116" x2={x} y2="134" stroke={cInk} strokeWidth="2.5" />
                  <text x={x} y="156" textAnchor="middle" fill={cInk} fontSize="14" fontWeight="700">{n}</text>
                </g>
              );
            })}
            <path d="M 160 116 Q 225 46 290 116" fill="none" stroke={cGreen} strokeWidth="3" {...dash(p1, 220)} />
            <path d="M 290 116 Q 355 46 420 116" fill="none" stroke={cYellow} strokeWidth="3" {...dash(p2, 220)} />
            <text x="225" y="62" textAnchor="middle" fill={cGreen} fontSize="14" fontWeight="700" opacity={p1}>+2</text>
            <text x="355" y="62" textAnchor="middle" fill={cYellow} fontSize="14" fontWeight="700" opacity={p2}>+2</text>
          </g>
        )}

        {visual.kind === "circuit" && (
          <g>
            <rect x="130" y="45" width="460" height="120" rx="14" fill="none" stroke={cCyan} strokeWidth="3.5" {...dash(p0, 1200)} />
            <rect x="95" y="78" width="70" height="54" rx="8" fill={lightBoard ? "#e0f2fe" : "#1e293b"} stroke={cYellow} strokeWidth="2.5" />
            <text x="130" y="110" textAnchor="middle" fill={cYellow} fontSize="14" fontWeight="700">Battery</text>
            <circle cx="590" cy="105" r="24" fill="rgba(253,224,71,0.3)" stroke={cYellow} strokeWidth="3" opacity={p2} />
            <text x="590" y="110" textAnchor="middle" fill={cYellow} fontSize="13" fontWeight="700">Bulb</text>
            <line x1="320" y1="45" x2="395" y2="45" stroke={cGreen} strokeWidth="5" opacity={p1} />
            <text x="360" y="32" textAnchor="middle" fill={cGreen} fontSize="13" fontWeight="700">Switch Closed → Current Flows</text>
          </g>
        )}

        {(visual.kind === "flow-diagram" || visual.kind === "concept-map") && (
          <g>
            {visual.kind === "flow-diagram" ? (
              <g>
                {items.slice(0, 3).map((label, i) => {
                  const x = 42 + i * 230;
                  const colors = [cGreen, cYellow, cCyan];
                  const grads = ["url(#m3GradGreen)", "url(#m3GradYellow)", "url(#m3GradCyan)"];
                  const col = colors[i % colors.length]!;
                  const grad = grads[i % grads.length]!;
                  // For 4+ beat lessons (Beat 0 = intro, Beats 1-3 = Steps 1-3), align Step 1/2/3 with Beats 1/2/3 so visuals never run ahead of audio
                  const targetBeat = beatCount >= 4 ? i + 1 : i;
                  const isActive = beatIdx === targetBeat && playing;
                  const op = beatIdx > targetBeat ? 1
                    : beatIdx === targetBeat ? (!playing && beatProg <= 0.01 ? 1 : Math.min(1, beatProg * 1.9))
                    : (!playing && beatProg >= 1 ? 1 : 0.18);
                  const words = label.trim().split(/\s+/);
                  let line1 = "", line2 = "";
                  for (const w of words) {
                    if (!line2 && (line1 + " " + w).trim().length <= 19) line1 = (line1 + " " + w).trim();
                    else line2 = (line2 + " " + w).trim();
                  }
                  if (line2.length > 21) line2 = line2.slice(0, 20) + "…";
                  const arrowProg = beatIdx > targetBeat ? 1 : isActive ? Math.min(1, beatProg * 1.25) : 0;
                  const pulseX = x + 190 + 34 * arrowProg;
                  return (
                    <g key={i} opacity={op > 0.2 ? 1 : 0.24}>
                      <rect x={x} y="44" width="186" height="116" rx="16" fill={grad} stroke={col} strokeWidth={isActive ? "3.6" : "2.8"} filter={isActive && !lightBoard ? "url(#m3ChalkGlow)" : undefined} {...dash(op, 620)} />
                      <circle cx={x + 26} cy="68" r="13" fill={col} fillOpacity="0.22" stroke={col} strokeWidth="2.2" />
                      <text x={x + 26} y="73" textAnchor="middle" fill={col} fontSize="12" fontWeight="800">{i + 1}</text>
                      <text x={x + 48} y="72" textAnchor="start" fill={col} fontSize="11.5" fontWeight="800" letterSpacing="0.06em">MOTION STEP</text>
                      <text x={x + 93} y={line2 ? "106" : "116"} textAnchor="middle" fill={cInk} fontSize="13.5" fontWeight="700">{line1}</text>
                      {line2 && <text x={x + 93} y="126" textAnchor="middle" fill={cInk} fontSize="13.5" fontWeight="700">{line2}</text>}
                      <line x1={x + 18} y1="146" x2={x + 18 + 150 * op} y2="146" stroke={col} strokeWidth="3" strokeLinecap="round" opacity="0.65" />
                      {i < 2 && (
                        <g opacity={op > 0.2 ? 1 : 0.2}>
                          <line x1={x + 190} y1="102" x2={x + 224} y2="102" stroke={col} strokeWidth="3.2" strokeDasharray="6 4" />
                          <polygon points={`${x + 216},95 ${x + 228},102 ${x + 216},109`} fill={col} />
                          {isActive && arrowProg > 0.05 && arrowProg < 0.98 && (
                            <circle cx={pulseX} cy="102" r="5" fill={col} filter={!lightBoard ? "url(#m3ChalkGlow)" : undefined} />
                          )}
                        </g>
                      )}
                    </g>
                  );
                })}
              </g>
            ) : (
              <g>
                <rect x="245" y="72" width="230" height="66" rx="16" fill="rgba(74,222,128,0.16)" stroke={cGreen} strokeWidth="3" {...dash(p0, 620)} />
                <text x="360" y="110" textAnchor="middle" fill={cGreen} fontSize="16" fontWeight="800" className="m3-svg-chalk">
                  {(visual.title || items[0] || "Key Concept").slice(0, 26)}
                </text>
                {items.slice(0, 4).map((label, i) => {
                  const coords = [
                    [110, 42, 245, 92],
                    [610, 42, 475, 92],
                    [110, 168, 245, 118],
                    [610, 168, 475, 118],
                  ] as const;
                  const [bx, by, tx, ty] = coords[i]!;
                  const cols = [cYellow, cCyan, cPink, cGreen];
                  const col = cols[i % cols.length]!;
                  const op = i < 2 ? p1 : p2;
                  return (
                    <g key={i} opacity={op > 0.05 ? 1 : 0.25}>
                      <line x1={tx} y1={ty} x2={bx} y2={by} stroke={cMuted} strokeWidth="2.5" strokeDasharray="5 4" />
                      <rect x={bx - 92} y={by - 22} width="184" height="44" rx="10" fill={lightBoard ? "#f8fafc" : "#111827"} stroke={col} strokeWidth="2.5" />
                      <text x={bx} y={by + 5} textAnchor="middle" fill={col} fontSize="13" fontWeight="700">{label.slice(0, 22)}</text>
                    </g>
                  );
                })}
              </g>
            )}
          </g>
        )}

        {visual.kind === "board-scene" && visual.marks && (
          <g>
            {visual.marks.map((m, idx) => {
              const colMap = { green: cGreen, yellow: cYellow, cyan: cCyan, pink: cPink, white: cInk } as const;
              const gradMap = {
                green: "url(#m3GradGreen)",
                yellow: "url(#m3GradYellow)",
                cyan: "url(#m3GradCyan)",
                pink: "url(#m3GradPink)",
                white: "url(#m3GradWhite)",
              } as const;
              const col = colMap[m.color];
              const gradFill = gradMap[m.color];
              const isPast = m.beat < beatIdx || (!playing && (beatProg >= 1 || (beatProg <= 0.01 && m.beat === beatIdx)));
              const isActiveBeat = m.beat === beatIdx && playing;
              if (m.beat > beatIdx && !isPast) return null;
              // Draw each mark smoothly across the full spoken beat so chalk stays in lockstep with the voice
              const sameBeat = visual.marks!.filter((x) => x.beat === m.beat);
              const posInBeat = Math.max(0, sameBeat.indexOf(m));
              const totalInBeat = Math.max(1, sameBeat.length);
              const sliceStart = totalInBeat === 1 ? 0.04 : (posInBeat / totalInBeat) * 0.62;
              const sliceSpan = Math.max(0.24, 0.36 / Math.sqrt(totalInBeat));
              const prog = isPast ? 1 : Math.max(0, Math.min(1, (beatProg - sliceStart) / sliceSpan));
              if (!isPast && prog <= 0.01) return null;
              const activeGlow = isActiveBeat && !lightBoard ? "url(#m3ChalkGlow)" : undefined;
              if (m.shape === "rect") {
                return (
                  <g key={idx} filter={activeGlow}>
                    <rect x={m.x} y={m.y} width={m.width} height={m.height} rx="8" fill={gradFill} fillOpacity={prog} stroke={col} strokeWidth={isActiveBeat ? "3.4" : "2.8"} {...dash(prog, (m.width + m.height) * 2.2)} />
                    {prog > 0.4 && m.height >= 24 && (
                      <line x1={m.x + 8} y1={m.y + 4} x2={m.x + Math.max(12, m.width - 8)} y2={m.y + 4} stroke={col} strokeWidth="1.2" opacity={0.35 * prog} strokeLinecap="round" />
                    )}
                  </g>
                );
              }
              if (m.shape === "circle") {
                const ang = prog * Math.PI * 2 - Math.PI / 2;
                const tipX = m.x + Math.cos(ang) * m.r;
                const tipY = m.y + Math.sin(ang) * m.r;
                const isStar = m.r <= 6;
                const isRadiant = m.r >= 18 && (m.color === "yellow" || m.color === "cyan");
                return (
                  <g key={idx} filter={activeGlow} className={isStar && playing ? "m3-twinkle" : undefined}>
                    {isRadiant && prog > 0.5 && (
                      <circle cx={m.x} cy={m.y} r={m.r + 7} fill="none" stroke={col} strokeWidth="2" strokeDasharray="4 6" className={playing ? "m3-halo" : undefined} opacity={0.35 * prog} />
                    )}
                    <circle cx={m.x} cy={m.y} r={m.r} fill={gradFill} fillOpacity={prog} stroke={col} strokeWidth={isActiveBeat ? "3.8" : "3.2"} {...dash(prog, Math.max(40, m.r * 6.5))} />
                    {isActiveBeat && prog > 0.04 && prog < 0.96 && (
                      <circle cx={tipX} cy={tipY} r="4.2" fill={col} />
                    )}
                  </g>
                );
              }
              if (m.shape === "line") {
                const len = Math.hypot(m.x2 - m.x, m.y2 - m.y) + 10;
                const tipX = m.x + (m.x2 - m.x) * prog;
                const tipY = m.y + (m.y2 - m.y) * prog;
                // Detect if this line is a motion arrow (endpoint touches a polygon arrowhead in the same beat)
                const isArrowShaft = visual.marks!.some((other) =>
                  other.shape === "polygon" && other.beat === m.beat &&
                  other.points.some(([px, py]) => Math.hypot(px - m.x2, py - m.y2) <= 14)
                );
                return (
                  <g key={idx} filter={activeGlow}>
                    <line x1={m.x} y1={m.y} x2={m.x2} y2={m.y2} stroke={col} strokeWidth={isActiveBeat ? "3.8" : "3.2"} strokeLinecap="round" {...dash(prog, len)} />
                    {isArrowShaft && prog >= 0.95 && playing && (
                      <line x1={m.x} y1={m.y} x2={m.x2} y2={m.y2} stroke="#ffffff" strokeWidth="2" strokeDasharray="4 20" strokeLinecap="round" opacity="0.7" className="m3-flow-dash" />
                    )}
                    {isActiveBeat && prog > 0.04 && prog < 0.96 && (
                      <circle cx={tipX} cy={tipY} r="4.2" fill={col} />
                    )}
                  </g>
                );
              }
              if (m.shape === "polygon") {
                return <polygon key={idx} points={m.points.map((pt) => pt.join(",")).join(" ")} fill={gradFill} fillOpacity={prog} stroke={col} strokeWidth={isActiveBeat ? "3.8" : "3.2"} strokeLinejoin="round" filter={activeGlow} {...dash(prog, 900)} />;
              }
              // Auto-center labels placed at a rect's horizontal midpoint or canvas title center, and prevent right-edge clipping
              const rects = visual.marks!.filter((r): r is Extract<NonNullable<Model3Visual["marks"]>[number], { shape: "rect" }> => r.shape === "rect");
              const insideRect = rects.find((r) => m.x >= r.x - 4 && m.x <= r.x + r.width + 4 && m.y >= r.y - 4 && m.y <= r.y + r.height + 10);
              const isCenteredInRect = Boolean(insideRect && Math.abs(m.x - (insideRect.x + insideRect.width / 2)) <= 36);
              const isCanvasCenter = Math.abs(m.x - 360) <= 14 && (m.y <= 38 || m.y >= 165);
              const fontSize = m.text.length > 38 ? 12.5 : m.text.length > 26 ? 13.5 : 15;
              const estW = m.text.length * (fontSize * 0.54);
              let anchor: "start" | "middle" | "end" = isCenteredInRect || isCanvasCenter ? "middle" : "start";
              let tx = m.x;
              if (anchor === "middle") {
                tx = Math.max(estW / 2 + 8, Math.min(712 - estW / 2, tx));
              } else if (tx + estW > 712) {
                tx = Math.max(8, 712 - estW);
              }
              const pillX = anchor === "middle" ? tx - estW / 2 - 5 : tx - 5;
              const labelY = Math.max(16, Math.min(204, m.y));
              return (
                <g key={idx} opacity={prog}>
                  <rect x={Math.max(4, pillX)} y={labelY - fontSize + 1} width={Math.min(712, estW + 10)} height={fontSize + 5} rx="5" fill={lightBoard ? "rgba(255,255,255,0.78)" : "rgba(15,28,22,0.72)"} />
                  <text x={tx} y={labelY} textAnchor={anchor} fill={col} fontSize={fontSize} fontWeight="700" className="m3-svg-chalk">
                    {m.text}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        {visual.kind === "geometry-angles" && (
          <g>
            {/* 1. Acute (< 90°) */}
            <g opacity={p0 > 0.05 ? 1 : 0.25}>
              <line x1="26" y1="142" x2="116" y2="142" stroke={cGreen} strokeWidth="3.2" {...dash(p0, 110)} />
              <line x1="26" y1="142" x2="92" y2="74" stroke={cGreen} strokeWidth="3.2" {...dash(p0, 110)} />
              <path d="M 60 142 A 34 34 0 0 0 50 117" fill="none" stroke={cYellow} strokeWidth="2.4" />
              <text x="70" y="174" textAnchor="middle" fill={cGreen} fontSize="13" fontWeight="700" className="m3-svg-chalk">Acute</text>
              <text x="70" y="192" textAnchor="middle" fill={cInk} fontSize="11.5">&lt; 90°</text>
            </g>
            {/* 2. Right (= 90°) */}
            <g opacity={p1 > 0.1 ? 1 : 0.25}>
              <line x1="176" y1="142" x2="258" y2="142" stroke={cCyan} strokeWidth="3.2" {...dash(p1, 100)} />
              <line x1="176" y1="142" x2="176" y2="58" stroke={cCyan} strokeWidth="3.2" {...dash(p1, 100)} />
              <rect x="176" y="122" width="20" height="20" fill="none" stroke={cYellow} strokeWidth="2.4" />
              <text x="212" y="174" textAnchor="middle" fill={cCyan} fontSize="13" fontWeight="700" className="m3-svg-chalk">Right</text>
              <text x="212" y="192" textAnchor="middle" fill={cInk} fontSize="11.5">= 90°</text>
            </g>
            {/* 3. Obtuse (90°–180°) */}
            <g opacity={p2 > 0.1 ? 1 : 0.25}>
              <line x1="342" y1="142" x2="416" y2="142" stroke={cPink} strokeWidth="3.2" {...dash(p2, 90)} />
              <line x1="342" y1="142" x2="294" y2="76" stroke={cPink} strokeWidth="3.2" {...dash(p2, 95)} />
              <path d="M 374 142 A 32 32 0 0 0 323 116" fill="none" stroke={cYellow} strokeWidth="2.4" />
              <text x="355" y="174" textAnchor="middle" fill={cPink} fontSize="13" fontWeight="700" className="m3-svg-chalk">Obtuse</text>
              <text x="355" y="192" textAnchor="middle" fill={cInk} fontSize="11.5">90°–180°</text>
            </g>
            {/* 4. Straight (= 180°) */}
            <g opacity={p2 > 0.1 ? 1 : 0.25}>
              <line x1="444" y1="142" x2="556" y2="142" stroke={cYellow} strokeWidth="3.2" {...dash(p2, 120)} />
              <circle cx="500" cy="142" r="4" fill={cInk} />
              <path d="M 526 142 A 26 26 0 0 0 474 142" fill="none" stroke={cGreen} strokeWidth="2.4" />
              <text x="500" y="174" textAnchor="middle" fill={cYellow} fontSize="13" fontWeight="700" className="m3-svg-chalk">Straight</text>
              <text x="500" y="192" textAnchor="middle" fill={cInk} fontSize="11.5">= 180°</text>
            </g>
            {/* 5. Reflex (180°–360°) — outer large-arc clearly shown */}
            <g opacity={p3 > 0.1 ? 1 : 0.25}>
              <line x1="636" y1="112" x2="698" y2="112" stroke={cPink} strokeWidth="3.2" {...dash(p3, 75)} />
              <line x1="636" y1="112" x2="594" y2="152" stroke={cPink} strokeWidth="3.2" {...dash(p3, 75)} />
              <circle cx="636" cy="112" r="4" fill={cInk} />
              <path d="M 664 112 A 28 28 0 1 0 616 132" fill="none" stroke={cCyan} strokeWidth="2.8" />
              <text x="640" y="174" textAnchor="middle" fill={cCyan} fontSize="13" fontWeight="700" className="m3-svg-chalk">Reflex</text>
              <text x="640" y="192" textAnchor="middle" fill={cInk} fontSize="11.5">180°–360°</text>
            </g>
          </g>
        )}

        {visual.kind === "bar-chart" && (
          <g>
            <line x1="90" y1="168" x2="640" y2="168" stroke={cInk} strokeWidth="2.5" />
            <line x1="90" y1="28" x2="90" y2="168" stroke={cInk} strokeWidth="2.5" />
            {items.slice(0, 4).map((lbl, i) => {
              const heights = [78, 118, 96, 132];
              const cols = [cGreen, cYellow, cCyan, cPink];
              const h = heights[i % heights.length]! * (i === 0 ? p0 : i < 3 ? p1 : p2);
              const x = 135 + i * 125;
              const col = cols[i % cols.length]!;
              return (
                <g key={i}>
                  <rect x={x} y={168 - h} width="72" height={Math.max(4, h)} rx="6" fill={col} fillOpacity="0.3" stroke={col} strokeWidth="2.8" />
                  <text x={x + 36} y="188" textAnchor="middle" fill={cInk} fontSize="12" fontWeight="700">{lbl.slice(0, 14)}</text>
                </g>
              );
            })}
          </g>
        )}

        {visual.kind === "compare-table" && (
          <g>
            <rect x="42" y="20" width="305" height="172" rx="12" fill="rgba(248,113,113,0.1)" stroke={cPink} strokeWidth="2.5" opacity={p0} />
            <text x="194" y="48" textAnchor="middle" fill={cPink} fontSize="15" fontWeight="800" className="m3-svg-chalk">❌ Watch Out / Common Trap</text>
            <rect x="373" y="20" width="305" height="172" rx="12" fill="rgba(74,222,128,0.12)" stroke={cGreen} strokeWidth="2.5" opacity={p1} />
            <text x="525" y="48" textAnchor="middle" fill={cGreen} fontSize="15" fontWeight="800" className="m3-svg-chalk">✅ Correct Rule</text>
            {(visual.pairs?.length ? visual.pairs : [[items[0] || "Watch units", items[1] || "Verify every step"]]).slice(0, 3).map(([left, right], i) => (
              <g key={i} opacity={i === 0 ? p0 : i === 1 ? p1 : p2}>
                <text x="60" y={84 + i * 36} fill={cInk} fontSize="13" fontWeight="600">{`• ${(left ?? "").slice(0, 34)}`}</text>
                <text x="392" y={84 + i * 36} fill={cGreen} fontSize="13" fontWeight="700">{`✓ ${(right ?? "").slice(0, 34)}`}</text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
