import type { ReactNode } from "react";

interface Props {
  id: string;
  subject: string;
  title: string;
  icon?: string;
}

const PALETTES: Record<string, { bg1: string; bg2: string; accent: string; soft: string; ink: string }> = {
  physics: { bg1: "#eff6ff", bg2: "#dbeafe", accent: "#2563eb", soft: "#93c5fd", ink: "#1e3a8a" },
  chemistry: { bg1: "#fdf4ff", bg2: "#f3e8ff", accent: "#7c3aed", soft: "#c4b5fd", ink: "#4c1d95" },
  biology: { bg1: "#ecfdf5", bg2: "#d1fae5", accent: "#059669", soft: "#6ee7b7", ink: "#064e3b" },
  maths: { bg1: "#fffbeb", bg2: "#fef3c7", accent: "#d97706", soft: "#fcd34d", ink: "#78350f" },
  engineering: { bg1: "#f0f9ff", bg2: "#e0f2fe", accent: "#0284c7", soft: "#7dd3fc", ink: "#0c4a6e" },
};

function artFor(id: string, p: { accent: string; soft: string; ink: string }): ReactNode {
  const key = id.toLowerCase();
  if (key.includes("eng-bridge")) {
    return (
      <g>
        <line x1="36" y1="142" x2="412" y2="142" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
        <path d="M 60 142 L 125 68 L 190 142 L 255 68 L 320 142 L 385 68 L 385 142" fill="none" stroke="#0284c7" strokeWidth="4.5" strokeLinejoin="round" />
        <line x1="125" y1="68" x2="385" y2="68" stroke="#0284c7" strokeWidth="4.5" />
        <rect x="198" y="114" width="56" height="24" rx="5" fill="#f59e0b" stroke="#b45309" strokeWidth="2.5" />
        <text x="226" y="131" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">LOAD</text>
        <text x="224" y="46" textAnchor="middle" fontSize="13" fontWeight="800" fill={p.ink}>Safety Factor · Truss Stress</text>
      </g>
    );
  }
  if (key.includes("eng-robot")) {
    return (
      <g>
        <rect x="64" y="144" width="76" height="18" rx="6" fill="#334155" />
        <line x1="102" y1="144" x2="188" y2="74" stroke="#0284c7" strokeWidth="10" strokeLinecap="round" />
        <line x1="188" y1="74" x2="296" y2="108" stroke="#0ea5e9" strokeWidth="8" strokeLinecap="round" />
        <circle cx="102" cy="144" r="9" fill="#f59e0b" stroke="#fff" strokeWidth="2" />
        <circle cx="188" cy="74" r="8" fill="#f59e0b" stroke="#fff" strokeWidth="2" />
        <circle cx="312" cy="112" r="14" fill="#22c55e" fillOpacity="0.25" stroke="#16a34a" strokeWidth="3" strokeDasharray="4 3" />
        <text x="312" y="116" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803d">TARGET</text>
      </g>
    );
  }
  if (key.includes("eng-airfoil")) {
    return (
      <g>
        <path d="M 48 64 Q 200 32 400 72" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 5" />
        <path d="M 48 96 Q 200 58 400 96" fill="none" stroke="#0284c7" strokeWidth="3" strokeDasharray="8 5" />
        <path d="M 48 134 Q 210 144 400 134" fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="8 5" />
        <path d="M 135 104 Q 185 68 310 100 Q 210 120 135 104 Z" fill="#0f172a" stroke="#0284c7" strokeWidth="3" />
        <line x1="215" y1="90" x2="215" y2="38" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
        <text x="230" y="54" fontSize="13" fontWeight="800" fill="#15803d">LIFT ↑</text>
      </g>
    );
  }
  if (key.includes("eng-smart-microgrid")) {
    return (
      <g>
        <rect x="46" y="54" width="76" height="48" rx="6" fill="#0284c7" stroke="#0369a1" strokeWidth="2.5" />
        <line x1="46" y1="78" x2="122" y2="78" stroke="#bae6fd" strokeWidth="2" />
        <line x1="84" y1="54" x2="84" y2="102" stroke="#bae6fd" strokeWidth="2" />
        <circle cx="224" cy="78" r="26" fill="#dcfce7" stroke="#16a34a" strokeWidth="3.5" />
        <text x="224" y="83" textAnchor="middle" fontSize="14" fontWeight="800" fill="#15803d">50 Hz</text>
        <rect x="324" y="54" width="76" height="48" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
        <text x="362" y="83" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">BATTERY</text>
        <line x1="122" y1="78" x2="198" y2="78" stroke="#16a34a" strokeWidth="3.5" />
        <line x1="250" y1="78" x2="324" y2="78" stroke="#d97706" strokeWidth="3.5" />
        <text x="224" y="144" textAnchor="middle" fontSize="13" fontWeight="800" fill={p.ink}>Solar + Wind + Battery Grid</text>
      </g>
    );
  }
  if (key.includes("eng-pid")) {
    return (
      <g>
        <line x1="46" y1="150" x2="404" y2="150" stroke="#64748b" strokeWidth="2.5" />
        <line x1="46" y1="76" x2="404" y2="76" stroke="#16a34a" strokeWidth="2.5" strokeDasharray="6 4" />
        <path d="M 46 150 Q 108 32 162 86 T 275 74 T 404 76" fill="none" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
        <text x="355" y="64" textAnchor="middle" fontSize="12" fontWeight="800" fill="#15803d">Setpoint</text>
        <text x="224" y="172" textAnchor="middle" fontSize="12" fontWeight="800" fill={p.ink}>Kp · Ki · Kd Response Curve</text>
      </g>
    );
  }
  if (key.includes("thali")) {
    return (
      <g>
        <circle cx="135" cy="96" r="66" fill="#e2e8f0" stroke="#64748b" strokeWidth="4" />
        <circle cx="135" cy="96" r="56" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
        <circle cx="110" cy="76" r="19" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.5" />
        <circle cx="158" cy="76" r="18" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2.5" />
        <circle cx="114" cy="118" r="18" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.5" />
        <circle cx="158" cy="118" r="16" fill="#e9d5ff" stroke="#7c3aed" strokeWidth="2.5" />
        <rect x="235" y="54" width="165" height="14" rx="7" fill="#e2e8f0" />
        <rect x="235" y="54" width="140" height="14" rx="7" fill="#2563eb" />
        <rect x="235" y="88" width="165" height="14" rx="7" fill="#e2e8f0" />
        <rect x="235" y="88" width="128" height="14" rx="7" fill="#16a34a" />
        <rect x="235" y="122" width="165" height="14" rx="7" fill="#e2e8f0" />
        <rect x="235" y="122" width="148" height="14" rx="7" fill="#7c3aed" />
        <text x="235" y="47" fontSize="12" fontWeight="700" fill={p.ink}>Energy · Growth · Immunity</text>
      </g>
    );
  }
  if (key.includes("seed")) {
    return (
      <g>
        <rect x="30" y="138" width="388" height="40" rx="8" fill="#a16207" fillOpacity="0.28" />
        <circle cx="360" cy="48" r="24" fill="#fde047" stroke="#eab308" strokeWidth="3" />
        <path d="M 224 142 Q 224 95 224 62" fill="none" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="196" cy="84" rx="28" ry="14" transform="rotate(-24 196 84)" fill="#22c55e" />
        <ellipse cx="252" cy="78" rx="28" ry="14" transform="rotate(24 252 78)" fill="#16a34a" />
        <path d="M 224 142 Q 210 158 194 166 M 224 142 Q 238 158 254 166" fill="none" stroke="#92400e" strokeWidth="3" />
      </g>
    );
  }
  if (key.includes("clock")) {
    return (
      <g>
        <circle cx="224" cy="96" r="64" fill="#fff" stroke={p.accent} strokeWidth="6" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((d) => {
          const r = (d * Math.PI) / 180;
          return <line key={d} x1={224 + Math.cos(r) * 50} y1={96 + Math.sin(r) * 50} x2={224 + Math.cos(r) * 57} y2={96 + Math.sin(r) * 57} stroke={p.ink} strokeWidth="3" />;
        })}
        <line x1="224" y1="96" x2="196" y2="72" stroke={p.ink} strokeWidth="5.5" strokeLinecap="round" />
        <line x1="224" y1="96" x2="262" y2="66" stroke={p.accent} strokeWidth="4" strokeLinecap="round" />
        <circle cx="224" cy="96" r="6" fill={p.accent} />
      </g>
    );
  }
  if (key.includes("pizza") || key.includes("fraction")) {
    return (
      <g>
        <circle cx="185" cy="96" r="64" fill="#fed7aa" stroke="#ea580c" strokeWidth="6" />
        <path d="M 185 96 L 185 32 A 64 64 0 0 1 249 96 Z" fill="#f97316" />
        <path d="M 185 96 L 249 96 A 64 64 0 0 1 185 160 Z" fill="#fb923c" />
        <path d="M 185 96 L 185 160 A 64 64 0 0 1 121 96 Z" fill="#fdba74" />
        <line x1="185" y1="32" x2="185" y2="160" stroke="#fff" strokeWidth="3" />
        <line x1="121" y1="96" x2="249" y2="96" stroke="#fff" strokeWidth="3" />
        <text x="315" y="90" textAnchor="middle" fontSize="34" fontWeight="800" fill={p.ink}>3 / 4</text>
        <text x="315" y="118" textAnchor="middle" fontSize="14" fontWeight="700" fill={p.accent}>75% Shaded</text>
      </g>
    );
  }
  if (key.includes("lcr") || key.includes("circuit")) {
    return (
      <g>
        <path d="M 42 100 Q 72 36 102 100 T 162 100 T 222 100 T 282 100" fill="none" stroke="#2563eb" strokeWidth="4.5" />
        <line x1="340" y1="96" x2="340" y2="42" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
        <line x1="340" y1="96" x2="340" y2="148" stroke="#ec4899" strokeWidth="5" strokeLinecap="round" />
        <line x1="340" y1="96" x2="398" y2="96" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
        <text x="352" y="54" fontSize="13" fontWeight="800" fill="#2563eb">XL</text>
        <text x="352" y="148" fontSize="13" fontWeight="800" fill="#db2777">XC</text>
        <text x="385" y="88" fontSize="13" fontWeight="800" fill="#16a34a">R</text>
      </g>
    );
  }
  if (key.includes("cyclotron") || key.includes("bohr") || key.includes("rutherford")) {
    return (
      <g>
        <circle cx="224" cy="96" r="68" fill="none" stroke={p.soft} strokeWidth="3" strokeDasharray="6 4" />
        <circle cx="224" cy="96" r="46" fill="none" stroke={p.accent} strokeWidth="3" />
        <circle cx="224" cy="96" r="24" fill="none" stroke="#ec4899" strokeWidth="3" />
        <circle cx="224" cy="96" r="10" fill={p.accent} />
        <circle cx="270" cy="96" r="6" fill="#f59e0b" />
        <circle cx="224" cy="28" r="6" fill="#10b981" />
        <circle cx="200" cy="96" r="5" fill="#ec4899" />
      </g>
    );
  }
  if (key.includes("optics") || key.includes("microbe")) {
    return (
      <g>
        <ellipse cx="224" cy="96" rx="14" ry="62" fill="#93c5fd" fillOpacity="0.45" stroke="#2563eb" strokeWidth="3.5" />
        <line x1="48" y1="64" x2="224" y2="64" stroke="#f59e0b" strokeWidth="3.5" />
        <line x1="48" y1="128" x2="224" y2="128" stroke="#f59e0b" strokeWidth="3.5" />
        <line x1="224" y1="64" x2="386" y2="96" stroke="#f59e0b" strokeWidth="3.5" />
        <line x1="224" y1="128" x2="386" y2="96" stroke="#f59e0b" strokeWidth="3.5" />
        <circle cx="386" cy="96" r="7" fill="#ef4444" />
        <text x="386" y="122" textAnchor="middle" fontSize="13" fontWeight="800" fill={p.ink}>Focus (F)</text>
      </g>
    );
  }
  if (key.includes("magnet")) {
    return (
      <g>
        <path d="M 130 68 C 130 20, 318 20, 318 68" fill="none" stroke="#60a5fa" strokeWidth="2.5" strokeDasharray="6 4" />
        <path d="M 130 124 C 130 172, 318 172, 318 124" fill="none" stroke="#60a5fa" strokeWidth="2.5" strokeDasharray="6 4" />
        <rect x="124" y="68" width="100" height="56" rx="6" fill="#ef4444" />
        <rect x="224" y="68" width="100" height="56" rx="6" fill="#2563eb" />
        <text x="174" y="104" textAnchor="middle" fontSize="24" fontWeight="800" fill="#fff">N</text>
        <text x="274" y="104" textAnchor="middle" fontSize="24" fontWeight="800" fill="#fff">S</text>
      </g>
    );
  }
  if (key.includes("angle") || key.includes("triangle")) {
    return (
      <g>
        <polygon points="118,148 332,148 224,40" fill={p.soft} fillOpacity="0.35" stroke={p.accent} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M 156 148 A 38 38 0 0 0 144 121" fill="none" stroke="#ef4444" strokeWidth="3.5" />
        <text x="224" y="172" textAnchor="middle" fontSize="14" fontWeight="800" fill={p.ink}>∠A + ∠B + ∠C = 180°</text>
      </g>
    );
  }
  if (key.includes("area")) {
    return (
      <g transform="translate(114,34)">
        {[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => (
          <rect key={`${r}-${c}`} x={c * 44} y={r * 38} width="42" height="36" rx="4" fill="#86efac" fillOpacity="0.45" stroke="#16a34a" strokeWidth="2" />
        )))}
        <rect x="0" y="0" width="218" height="112" fill="none" stroke="#15803d" strokeWidth="3.5" />
      </g>
    );
  }
  if (key.includes("indicator") || key.includes("buffer") || key.includes("electroplating") || key.includes("states")) {
    return (
      <g>
        {[
          [130, "#ef4444", "pH 2"],
          [224, "#22c55e", "pH 7"],
          [318, "#3b82f6", "pH 12"],
        ].map(([x, col, lbl]) => (
          <g key={String(lbl)}>
            <rect x={Number(x) - 22} y="42" width="44" height="106" rx="18" fill="#fff" stroke="#475569" strokeWidth="3.5" />
            <rect x={Number(x) - 18} y="88" width="36" height="56" rx="14" fill={String(col)} fillOpacity="0.82" />
            <text x={Number(x)} y="170" textAnchor="middle" fontSize="13" fontWeight="800" fill={p.ink}>{String(lbl)}</text>
          </g>
        ))}
      </g>
    );
  }
  if (key.includes("cardiac") || key.includes("action") || key.includes("sound") || key.includes("seismogram")) {
    return (
      <g>
        <path d="M 32 104 L 118 104 L 138 84 L 154 114 L 176 34 L 198 148 L 218 104 L 266 104 L 292 78 L 318 104 L 416 104" fill="none" stroke="#16a34a" strokeWidth="4.5" strokeLinejoin="round" />
        <circle cx="176" cy="34" r="6" fill="#ef4444" />
        <text x="224" y="172" textAnchor="middle" fontSize="13" fontWeight="800" fill={p.ink}>Live Waveform Signal</text>
      </g>
    );
  }
  if (key.includes("dogma") || key.includes("pcr") || key.includes("lacoperon")) {
    return (
      <g>
        <path d="M 60 66 Q 115 126 170 66 T 280 66 T 390 66" fill="none" stroke="#2563eb" strokeWidth="5" />
        <path d="M 60 126 Q 115 66 170 126 T 280 126 T 390 126" fill="none" stroke="#ec4899" strokeWidth="5" />
        {[95, 145, 205, 255, 315, 365].map((x) => (
          <line key={x} x1={x} y1="74" x2={x} y2="118" stroke="#10b981" strokeWidth="3" />
        ))}
      </g>
    );
  }
  if (key.includes("exoplanet") || key.includes("seasons") || key.includes("escape") || key.includes("solar")) {
    return (
      <g>
        <circle cx="155" cy="96" r="38" fill="#fbbf24" stroke="#d97706" strokeWidth="4" />
        <ellipse cx="224" cy="96" rx="145" ry="52" fill="none" stroke={p.accent} strokeWidth="3" strokeDasharray="7 5" />
        <circle cx="332" cy="70" r="18" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="3" />
      </g>
    );
  }
  if (key.includes("lattice") || key.includes("vsepr") || key.includes("sn1sn2")) {
    return (
      <g>
        <rect x="160" y="64" width="90" height="90" fill="none" stroke={p.accent} strokeWidth="3.5" />
        <rect x="200" y="34" width="90" height="90" fill="none" stroke={p.accent} strokeWidth="3.5" />
        <line x1="160" y1="64" x2="200" y2="34" stroke={p.accent} strokeWidth="3" />
        <line x1="250" y1="64" x2="290" y2="34" stroke={p.accent} strokeWidth="3" />
        <line x1="160" y1="154" x2="200" y2="124" stroke={p.accent} strokeWidth="3" />
        <line x1="250" y1="154" x2="290" y2="124" stroke={p.accent} strokeWidth="3" />
        {[[160,64],[250,64],[160,154],[250,154],[200,34],[290,34],[200,124],[290,124],[225,94]].map(([cx,cy],i)=>(
          <circle key={i} cx={cx} cy={cy} r={i===8?9:6.5} fill={i===8?"#ec4899":p.accent} />
        ))}
      </g>
    );
  }
  if (key.includes("carnot") || key.includes("maxwell") || key.includes("survey")) {
    return (
      <g>
        <line x1="88" y1="154" x2="368" y2="154" stroke={p.ink} strokeWidth="3" />
        <line x1="88" y1="36" x2="88" y2="154" stroke={p.ink} strokeWidth="3" />
        <path d="M 96 150 Q 170 24 252 106 T 360 150" fill={p.soft} fillOpacity="0.45" stroke={p.accent} strokeWidth="4.5" />
        <line x1="252" y1="42" x2="252" y2="154" stroke="#ef4444" strokeWidth="3" strokeDasharray="6 4" />
      </g>
    );
  }
  if (key.includes("bridge") || key.includes("lever")) {
    return (
      <g>
        <polygon points="80,144 152,68 224,144 296,68 368,144" fill="none" stroke={p.accent} strokeWidth="4.5" strokeLinejoin="round" />
        <line x1="60" y1="144" x2="388" y2="144" stroke={p.ink} strokeWidth="6" strokeLinecap="round" />
        <line x1="152" y1="68" x2="296" y2="68" stroke={p.accent} strokeWidth="4" />
      </g>
    );
  }
  if (key.includes("logic")) {
    return (
      <g>
        <line x1="84" y1="74" x2="158" y2="74" stroke="#2563eb" strokeWidth="4" />
        <line x1="84" y1="118" x2="158" y2="118" stroke="#ec4899" strokeWidth="4" />
        <path d="M 158 54 L 222 54 A 42 42 0 0 1 222 138 L 158 138 Z" fill="#fff" stroke={p.accent} strokeWidth="4.5" />
        <line x1="264" y1="96" x2="356" y2="96" stroke="#16a34a" strokeWidth="4.5" />
        <text x="195" y="102" textAnchor="middle" fontSize="16" fontWeight="800" fill={p.ink}>GATE</text>
      </g>
    );
  }
  // Clean subject-matched dynamic illustration for any remaining experiment
  return (
    <g>
      <circle cx="224" cy="96" r="56" fill="#fff" stroke={p.accent} strokeWidth="4" />
      <circle cx="224" cy="96" r="42" fill={p.soft} fillOpacity="0.35" />
      <path d="M 140 96 Q 182 54 224 96 T 308 96" fill="none" stroke={p.accent} strokeWidth="3.5" strokeDasharray="6 4" />
    </g>
  );
}

export function LabCoverSvg({ id, subject, title, icon }: Props) {
  const p = PALETTES[subject] ?? PALETTES.physics!;
  return (
    <svg className="vl-card-preview" viewBox="0 0 448 192" width="448" height="192" role="img" aria-label={title}>
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.bg1} />
          <stop offset="100%" stopColor={p.bg2} />
        </linearGradient>
      </defs>
      <rect width="448" height="192" rx="10" fill={`url(#bg-${id})`} />
      {artFor(id, p)}
      {icon && (
        <g>
          <rect x="14" y="14" width="38" height="38" rx="10" fill="#ffffffdd" stroke={p.soft} strokeWidth="1.5" />
          <text x="33" y="40" textAnchor="middle" fontSize="22">{icon}</text>
        </g>
      )}
    </svg>
  );
}
