import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useParams, useSearch } from "wouter";
import { LabCoverSvg } from "../components/LabCoverSvg";
import { useSettings } from "../lib/settings";
import { NotFound } from "../components/bits";
import { allPacks, labSubjects, mathsTopics, packLabel, packs, VirtualLabWorkbench, workbenches } from "./VirtualLabWorkbench";
import { labs, narration, nominalPh, transformer, type LabId, type VoiceCue } from "./virtualLabData";
import "./virtualLab.css";

const label = (ta: boolean) => ta ? "மெய்நிகர் ஆய்வகம்" : "Virtual Lab";
const LabScene = lazy(() => import("./virtualLabScene").then(module => ({ default: module.LabScene })));
const compactNarration: Record<VoiceCue, string> = {
  "tx-start": "351787d2ecd314f5",
  "tx-turns": "27674d14add7b402",
  "tx-equal": "6139f4a2b439cb90",
  "tx-up": "a3d694152f5c0722",
  "tx-down": "243d2eae84353927",
  "tx-dc": "b21cdcf292466293",
  "ph-start": "0c1bbfc0f8bb0e50",
  "ph-dilute": "593ad0735b9672c3",
  "ph-acid": "a5fbe40e94ea0408",
  "ph-neutral": "2f36df8396b94939",
  "ph-base": "1baa3235842eff12"
};
const track = (cue: VoiceCue) => `/lab-audio/malar/${compactNarration[cue]}.mp3`;
const guideKey = (id: LabId) => "ss-lab-guide-" + id;
const seen = (id: LabId) => { try { return localStorage.getItem(guideKey(id)) === "seen"; } catch { return false; } };
const recordSeen = (id: LabId) => { try { localStorage.setItem(guideKey(id), "seen"); } catch { /* storage off */ } };

export function VirtualLabHub() {
  const s = useSettings();
  const params = new URLSearchParams(useSearch());
  const subject = params.get("subject");
  const [filter, setFilter] = useState(subject ?? "all");
  const [topic, setTopic] = useState(params.get("topic") ?? "all");
  const [grade, setGrade] = useState(params.get("grade") ?? "all");
  const [query, setQuery] = useState("");
  const [pack, setPack] = useState(params.get("pack") ?? "all");
  if (s.get("feature.virtualLab") !== true) return <NotFound />;
  const active = labSubjects.find(group => group.id === filter);
  const matching = workbenches.filter(entry =>
    (!active || entry.subject === active.id) &&
    (active?.id !== "maths" || topic === "all" || entry.topic === topic) &&
    (pack === "all" || String(entry.pack) === pack) &&
    (grade === "all" || entry.grades?.includes(Number(grade))) &&
    entry.title.toLowerCase().includes(query.trim().toLowerCase()));
  const regular = matching.filter(entry => entry.pack !== "arena");
  const arenas = matching.filter(entry => entry.pack === "arena");
  function chooseSubject(next: string) {
    setFilter(next);
    setTopic("all");
    if (next === "all" || pack !== "arena") setPack("all");
  }
  function cards(entries: typeof workbenches) {
    return <div className="vl-cards">
      {entries.map(entry => (
        <Link className="vl-card" href={"/virtual-lab/" + entry.id + (grade === "all" ? "" : "?grade=" + grade)} key={entry.id}>
          {entry.icon ? <LabCoverSvg id={entry.id} subject={entry.subject} title={entry.title} icon={entry.icon} />
            : <img className="vl-card-preview" src={`/lab-covers/${entry.id}.webp`} alt="" loading="lazy" decoding="async" width="448" height="192" />}
          <span className="vl-meta">{entry.pack === "arena" ? labSubjects.find(group => group.id === entry.subject)?.name : entry.grades ? `${entry.grades.length === 1 ? "Class" : "Classes"} ${entry.grades.join("–")} · ${packLabel(entry.pack)}` : packLabel(entry.pack)}</span>
          <h3>{entry.title}</h3>
          <span className="vl-open">Open lab <span aria-hidden="true">↗</span></span>
        </Link>
      ))}
    </div>;
  }
  const hasFilters = filter !== "all" || topic !== "all" || grade !== "all" || pack !== "all" || query.trim() !== "";
  const clearFilters = () => { setFilter("all"); setTopic("all"); setGrade("all"); setPack("all"); setQuery(""); };
  return <div className="vl vl-catalog">
    <header className="vl-topbar">
      <div className="vl-topbar-title">
        <h1>{label(s.lang === "ta")}</h1>
        <p>Pick a subject or filter on the left, then open any experiment.</p>
      </div>
      <div className="vl-topbar-actions">
        <button className="btn ghost" type="button" aria-pressed={pack === "discovery"} onClick={() => { setFilter("all"); setTopic("all"); setGrade("all"); setQuery(""); setPack(pack === "discovery" ? "all" : "discovery"); }}>✦ Discovery Labs</button>
        <label className="vl-search">
          <span className="sr">Find a lab</span>
          <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search labs (e.g. fractions, light, indicators)..." />
        </label>
      </div>
    </header>

    <div className="vl-hub-layout">
      <aside className="vl-sidebar" aria-label="Lab filters">
        <div className="vl-side-group">
          <div className="vl-side-heading">Subjects</div>
          <div className="vl-side-list" role="group" aria-label="Choose a lab subject">
            <button className="vl-side-item" type="button" aria-pressed={!active && pack !== "arena" && pack !== "discovery"} onClick={() => { chooseSubject("all"); setPack("all"); }}>
              <span className="vl-side-icon" aria-hidden="true">🧪</span>
              <span className="vl-side-name">All Subjects</span>
              <span className="vl-side-count">{workbenches.length}</span>
            </button>
            {labSubjects.map(group => (
              <button className="vl-side-item" key={group.id} type="button" aria-pressed={active?.id === group.id} onClick={() => chooseSubject(group.id)}>
                <span className="vl-side-icon" aria-hidden="true">{group.icon}</span>
                <span className="vl-side-name">{group.name}</span>
                <span className="vl-side-count">{workbenches.filter(entry => entry.subject === group.id).length}</span>
              </button>
            ))}
            <button className="vl-side-item" type="button" aria-pressed={pack === "arena"} onClick={() => { chooseSubject("all"); setGrade("all"); setPack(pack === "arena" ? "all" : "arena"); }}>
              <span className="vl-side-icon" aria-hidden="true">🎮</span>
              <span className="vl-side-name">2-Player Arena</span>
              <span className="vl-side-count">{workbenches.filter(entry => entry.pack === "arena").length}</span>
            </button>
          </div>
        </div>

        <div className="vl-side-group vl-side-selects">
          <div className="vl-side-heading">Refine</div>
          <label>Pack
            <select value={pack} onChange={event => setPack(event.target.value)}>
              <option value="all">All packs</option>
              {allPacks.map(id => <option key={id} value={id}>{packLabel(id)}</option>)}
            </select>
          </label>
          <label>Class
            <select value={grade} onChange={event => setGrade(event.target.value)}>
              <option value="all">All classes</option>
              {Array.from({ length: 10 }, (_, index) => index + 3).map(value => <option key={value} value={value}>Class {value}</option>)}
            </select>
          </label>
          {active?.id === "maths" && pack !== "arena" ? <label>Topic
            <select value={topic} onChange={event => setTopic(event.target.value)}>
              <option value="all">All maths topics</option>
              {mathsTopics.map(group => <option key={group.id} value={group.id}>{group.name}</option>)}
            </select>
          </label> : null}
        </div>

        <div className="vl-side-footer">
          <span className="vl-result" role="status">{matching.length} {matching.length === 1 ? "lab" : "labs"} shown</span>
          {hasFilters && <button type="button" className="btn ghost vl-clear-btn" onClick={clearFilters}>Clear filters</button>}
        </div>
      </aside>

      <div className="vl-hub-main">
        {pack === "arena" && arenas.length > 0 && <section className="vl-catalog-group" aria-labelledby="vl-arena"><h2 id="vl-arena">2-Player Arena</h2><p className="vl-group-sub">Play with a friend on this device or challenge the bot.</p>{cards(arenas)}</section>}
        {labSubjects.filter(group => regular.some(entry => entry.subject === group.id)).map(group => (
          <section key={group.id} className="vl-catalog-group" aria-labelledby={"vl-" + group.id}>
            <h2 id={"vl-" + group.id}>{group.icon} {group.name}</h2>
            {group.id === "maths" ? mathsTopics.map(category => {
              const entries = regular.filter(entry => entry.topic === category.id);
              return entries.length > 0 && <section className="vl-topic-group" key={category.id} aria-label={category.name}>
                <h3>{category.name}</h3>{cards(entries)}
              </section>;
            }) : cards(regular.filter(entry => entry.subject === group.id))}
          </section>
        ))}
        {pack !== "arena" && arenas.length > 0 && <section className="vl-catalog-group" aria-labelledby="vl-arena"><h2 id="vl-arena">🎮 2-Player Arena</h2><p className="vl-group-sub">Play with a friend on this device or challenge the bot.</p>{cards(arenas)}</section>}
        {matching.length === 0 && <p className="vl-empty">No labs match your current filter. Try clearing filters or searching another keyword.</p>}
        {s.get("virtualLab.showPackDownloads") === true && <details className="vl-downloads">
          <summary>Download a pack for offline use</summary>
          <div className="vl-catalog-downloads">
            {allPacks.map(id => <a className="btn ghost" key={id} href={packs[id]} download>{packLabel(id)} HTML</a>)}
          </div>
        </details>}
      </div>
    </div>
  </div>;
}

export function VirtualLabPage() {
  const s = useSettings();
  const { id } = useParams<{ id: string }>();
  const search = useSearch();
  const entry = workbenches.find(lab => lab.id === id);
  if (s.get("feature.virtualLab") !== true || !entry) return <NotFound />;
  if (new URLSearchParams(search).get("view") === "compact" && (id === "transformer" || id === "indicator")) return <CompactVirtualLabPage />;
  return <VirtualLabWorkbench key={entry.id} entry={entry} back={label(s.lang === "ta")} />;
}

export function CompactVirtualLabPage() {
  const s = useSettings();
  const { id } = useParams<{ id: string }>();
  const lab = labs.find(item => item.id === id);
  if (s.get("feature.virtualLab") !== true || !lab) return <NotFound />;
  return <Experiment key={lab.id} lab={lab} back={label(s.lang === "ta")} />;
}

function Experiment({ lab, back }: { lab: typeof labs[number]; back: string }) {
  const { mode } = useSettings();
  const [themeOverride, setThemeOverride] = useState<"light" | "dark" | null>(null);
  const theme = themeOverride ?? mode;
  const nextTheme = theme === "light" ? "dark" : "light";
  const [step, setStep] = useState(seen(lab.id) ? -1 : 0);
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState(1);
  const [activeCue, setActiveCue] = useState<VoiceCue | null>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const audioRequest = useRef(0);
  const stop = () => { audioRequest.current++; audio.current?.pause(); setPlaying(false); setActiveCue(null); };
  const play = async (cue: VoiceCue) => {
    const player = audio.current;
    if (!player) return;
    if (playing && activeCue === cue) { stop(); return; }
    const request = ++audioRequest.current;
    player.pause();
    setAudioError(false);
    setActiveCue(cue);
    player.src = track(cue);
    player.playbackRate = audioSpeed;
    try { await player.play(); if (request === audioRequest.current) setPlaying(true); }
    catch { if (request === audioRequest.current) { setAudioError(true); setPlaying(false); } }
  };
  const close = () => { stop(); recordSeen(lab.id); setStep(-1); };
  const guide = lab.guides[step];
  useEffect(() => {
    const player = audio.current;
    return () => { audioRequest.current++; player?.pause(); };
  }, []);
  return <div className="paper vl vl-compact" data-lab-theme={theme}>
    <header className="vl-title">
      <div><Link href="/virtual-lab">← {back}</Link><h1>{lab.title}</h1><p>{lab.level} · {lab.description}</p></div>
      <div className="vl-compact-tools">
        <label>Audio speed <select value={audioSpeed} onChange={event => {
          const rate = Number(event.target.value);
          setAudioSpeed(rate);
          if (audio.current) audio.current.playbackRate = rate;
        }}>
          {[0.75, 0.85, 1, 1.15, 1.25].map(rate => <option key={rate} value={rate}>{rate}×</option>)}
        </select></label>
        <button className="btn ghost" type="button" aria-label={`Switch to ${nextTheme} mode`} onClick={() => setThemeOverride(nextTheme)}>{theme === "light" ? "☾" : "☀"}</button>
        <button className="btn ghost" type="button" onClick={() => { stop(); setStep(0); }}>How to use</button>
      </div>
    </header>
    <audio ref={audio} preload="none" onEnded={() => setPlaying(false)} onError={() => { setPlaying(false); setAudioError(true); }} />
    {lab.id === "transformer" ? <Transformer onVoice={play} active={playing ? activeCue : null} /> : <Chemistry onVoice={play} active={playing ? activeCue : null} />}
    {audioError && <p role="status">Audio is unavailable. The guide text is shown on this page.</p>}
    {guide && <aside className="vl-guide" aria-label="Lab walkthrough">
      <div><b>{guide.title}</b><button className="btn ghost" type="button" onClick={close} aria-label="Dismiss walkthrough">×</button></div>
      <p>{narration[guide.cue]}</p>
      <div className="vl-guide-actions"><button className="btn ghost" type="button" onClick={() => void play(guide.cue)}>{playing && activeCue === guide.cue ? "Stop audio" : "Listen"}</button>
        <span>{step + 1} / {lab.guides.length}</span>
        <button className="btn" type="button" onClick={() => { if (step + 1 === lab.guides.length) close(); else { stop(); setStep(step + 1); } }}>{step + 1 === lab.guides.length ? "Start exploring" : "Next tip"}</button>
      </div>
    </aside>}
  </div>;
}

type CoachProps = { onVoice: (cue: VoiceCue) => void; active: VoiceCue | null };
function Coach({ cue, active, onVoice }: CoachProps & { cue: VoiceCue }) {
  return <div className="vl-coach"><div><b>What happened?</b><p aria-live="polite">{narration[cue]}</p></div>
    <button className="btn ghost" type="button" onClick={() => onVoice(cue)}>{active === cue ? "Stop audio" : "Listen to result"}</button>
  </div>;
}
const goals = [
  { text: "Set the output to 5 V", check: (v: number, ac: boolean) => ac && v === 5 },
  { text: "Set the output to 20 V", check: (v: number, ac: boolean) => ac && v === 20 },
  { text: "Switch to steady DC", check: (_v: number, ac: boolean) => !ac },
];
function Transformer(props: CoachProps) {
  const [ac, setAc] = useState(true);
  const [input, setInput] = useState(10);
  const [primary, setPrimary] = useState(4);
  const [secondary, setSecondary] = useState(4);
  const [goal, setGoal] = useState(0);
  const [pause, setPause] = useState(false);
  const volts = transformer(ac, input, primary, secondary);
  const cue = !ac ? "tx-dc" : primary === secondary ? "tx-equal" : secondary > primary ? "tx-up" : "tx-down";
  return <>
    <div className="vl-workbench">
      <section className="vl-stage" aria-label="Transformer simulation">
        <div className="vl-meter"><span>Input <b>{input} V {ac ? "AC" : "DC"}</b></span><span>Output <b>{volts.toFixed(1)} V {ac ? "AC" : ""}</b></span></div>
        <Suspense fallback={null}><LabScene kind="transformer" ac={ac} primary={primary} secondary={secondary} volts={volts} input={input} paused={pause} /></Suspense>
        <button type="button" className="btn ghost vl-motion" onClick={() => setPause(!pause)}>{pause ? "Resume animation" : "Pause animation"}</button>
      </section>
      <section className="vl-controls" aria-label="Transformer controls">
        <fieldset><legend>Power supply</legend>
          <label><input type="radio" name="power" checked={ac} onChange={() => setAc(true)} /> Alternating current (AC)</label>
          <label><input type="radio" name="power" checked={!ac} onChange={() => setAc(false)} /> Steady direct current (DC)</label>
        </fieldset>
        <Range label="Input voltage" value={input} set={setInput} min={2} max={20} unit=" V" />
        <Range label="Primary coil turns" value={primary} set={setPrimary} min={2} max={12} />
        <Range label="Secondary coil turns" value={secondary} set={setSecondary} min={2} max={12} />
        <label>Choose a challenge<select value={goal} onChange={e => setGoal(Number(e.target.value))}>{goals.map((item, i) => <option key={item.text} value={i}>{item.text}</option>)}</select></label>
        <p role="status">{goals[goal]!.check(volts, ac) ? "✓ Challenge complete" : "Try adjusting the controls."}</p>
        <button type="button" className="btn ghost" onClick={() => { setAc(true); setInput(10); setPrimary(4); setSecondary(4); setGoal(0); setPause(false); }}>Reset</button>
      </section>
    </div>
    <Coach {...props} cue={cue} />
    <details className="vl-details"><summary>The formula and its limits</summary><p>For an ideal transformer with an AC input, V₂ / V₁ = N₂ / N₁. The coils are separate circuits. A changing magnetic field links them. A step-up transformer raises voltage and lowers available current for the same power. This simulation ignores losses, load effects, and the brief pulse when DC is switched.</p></details>
  </>;
}
const samples = [
  { name: "Lemon juice", ph: 2, color: "#f88670" }, { name: "Water", ph: 7, color: "#56d8a9" }, { name: "Soap solution", ph: 10, color: "#a69aff" },
];
function Chemistry(props: CoachProps) {
  const [sample, setSample] = useState(0);
  const [dilution, setDilution] = useState(0);
  const [indicator, setIndicator] = useState(false);
  const [paused, setPaused] = useState(false);
  const [tested, setTested] = useState<number[]>([]);
  const item = samples[sample]!;
  const ph = nominalPh(item.ph, dilution);
  const cue = sample === 0 ? "ph-acid" : sample === 1 ? "ph-neutral" : "ph-base";
  const tilt = dilution ? Math.min(0.2, dilution / 350) : 0;
  return <>
    <div className="vl-workbench">
      <section className="vl-stage" aria-label="Indicator simulation">
        <div className="vl-meter"><span>{item.name}</span><span>{indicator ? "Model pH " + ph.toFixed(1) : "Indicator off"}</span></div>
        <Suspense fallback={null}><LabScene kind="indicator" color={indicator ? item.color : "#73cbef"} tilt={tilt} paused={paused} /></Suspense>
        <button type="button" className="btn ghost vl-motion" onClick={() => setPaused(!paused)}>{paused ? "Resume animation" : "Pause animation"}</button>
      </section>
      <section className="vl-controls" aria-label="Indicator controls">
        <label>Virtual sample<select value={sample} onChange={e => { setSample(Number(e.target.value)); setDilution(0); setIndicator(false); }}>{samples.map((s, i) => <option key={s.name} value={i}>{s.name}</option>)}</select></label>
        <Range label="Dilution" value={dilution} set={setDilution} min={0} max={90} unit="%" />
        <button className="btn" type="button" aria-pressed={indicator} onClick={() => { if (!indicator) setTested(Array.from(new Set([...tested, sample]))); setIndicator(!indicator); }}>{indicator ? "Remove indicator" : "Add indicator"}</button>
        <p role="status">{tested.length === 3 ? "✓ You tested an acid, a neutral sample, and a base." : "Compare all three samples · " + tested.length + " of 3"}</p>
        <button className="btn ghost" type="button" onClick={() => { setSample(0); setDilution(0); setIndicator(false); setTested([]); setPaused(false); }}>Reset</button>
      </section>
    </div>
    {indicator ? <Coach {...props} cue={cue} /> : <p className="vl-coach">Predict the result, then add the indicator to see it.</p>}
    <details className="vl-details"><summary>How to interpret the reading</summary><p>At room temperature, pH below 7 is acidic, 7 is neutral, and above 7 is basic. This simplified model uses representative starting values. Real pH varies with concentration, temperature and buffering. The indicator colours are schematic.</p></details>
  </>;
}
function Range({ label, value, set, min, max, unit = "" }: { label: string; value: number; set: (v: number) => void; min: number; max: number; unit?: string }) {
  return <label className="vl-range"><span>{label} <output>{value}{unit}</output></span><input type="range" aria-label={label} min={min} max={max} value={value} onInput={e => set(Number(e.currentTarget.value))} /></label>;
}
