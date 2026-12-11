import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "wouter";
import type { Model3Lesson, Model3Step } from "@studysmart/shared";
import { useAccountOptional } from "../lib/account";
import { claimPlaybackTour, playbackSteps } from "../lib/lessonPlaybackTour";
import { usePageTour } from "./SpotlightTour";
import { useSettings } from "../lib/settings";
import { store } from "../lib/storage";
import { isCbseClassSix } from "../lib/classroom";
import { ChalkVisual } from "./ChalkVisual";
import { ChalkMotion } from "./ChalkMotion";
import { lessonMotion } from "./lessonMotion";
import { ClassroomReview, isLessonReview, prepareLessonReview } from "./ClassroomReview";
import { LessonAssessments, type LessonTab } from "./LessonAssessments";
import { LessonModeGuide } from "./LessonModeGuide";

type LevelKey = "1" | "2";
type VoiceMode = "tanglish" | "en" | "en-ta" | "ta";
const recordingTeachers = { maya: "Maya", valluvar: "Valluvar", pallavi: "Pallavi" };

// Symbols that indicate an equation or calculation, rather than punctuation in prose.
const hasCalculation = (text: string) => /[=×÷≤≥≈]|\d\s*[+−*/-]\s*\d/u.test(text);

function pickCloudVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const all = window.speechSynthesis.getVoices();
  const cloud = all.filter((v) => v.localService === false && /^(en|ta)/i.test(v.lang));
  return cloud.length > 0 ? cloud : all.filter((v) => /^(en|ta)/i.test(v.lang));
}

function ChalkLab({ step, previous, onContinue }: { step: Model3Step; previous?: Model3Step["textbookBox"]; onContinue: () => void }) {
  const [valA, setValA] = useState(Number(step.labParams?.defaultA ?? 7));
  const [valB, setValB] = useState(Number(step.labParams?.defaultB ?? 4));
  const [sw, setSw] = useState(true);
  const lab = step.labType || "concept-explorer";

  return (
    <div className="m3-lab-wrap">
      <div className="m3-lab-visual">
        {lab === "circle-radius-slider" && (
          <div className="m3-lab-calc">
            <svg viewBox="0 0 320 150" className="m3-lab-svg" aria-label="Interactive circle radius explorer">
              <circle cx="160" cy="75" r={Math.min(62, Math.max(18, valA * 4.5))} fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="3" />
              <line x1="160" y1="75" x2={160 + Math.min(62, Math.max(18, valA * 4.5))} y2="75" stroke="#f472b6" strokeWidth="3" />
              <text x="160" y="18" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="700">r = {valA} · d = {valA * 2} · C ≈ {(2 * 3.14 * valA).toFixed(2)}</text>
            </svg>
            <div className="m3-lab-bar">
              <label>Radius (r): <b>{valA}</b>
                <input type="range" min={2} max={14} value={valA} onChange={(e) => setValA(Number(e.target.value))} />
              </label>
              <span>C ÷ d = <b>3.14 (π)</b></span>
            </div>
          </div>
        )}
        {lab === "area-perimeter-grid" && (
          <div className="m3-lab-calc">
            <p className="m3-chalk-green">Length = {valA} · Breadth = {valB} → Perimeter = {2 * (valA + valB)} · Area = {valA * valB} sq units</p>
            <div className="m3-lab-bar">
              <label>Length: <b>{valA}</b> <input type="range" min={2} max={12} value={valA} onChange={(e) => setValA(Number(e.target.value))} /></label>
              <label>Breadth: <b>{valB}</b> <input type="range" min={2} max={10} value={valB} onChange={(e) => setValB(Number(e.target.value))} /></label>
            </div>
          </div>
        )}
        {lab === "fraction-explorer" && (
          <div className="m3-lab-calc">
            <p className="m3-chalk-yellow">Fraction = {valA}/{valB} = {((valA / Math.max(1, valB)) * 100).toFixed(1)}%</p>
            <div className="m3-frac-bar">
              {Array.from({ length: valB }, (_, idx) => (
                <span key={idx} className={`m3-frac-cell${idx < valA ? " on" : ""}`} />
              ))}
            </div>
            <div className="m3-lab-bar">
              <label>Parts Shaded: <b>{valA}</b> <input type="range" min={1} max={valB} value={Math.min(valA, valB)} onChange={(e) => setValA(Number(e.target.value))} /></label>
              <label>Total Parts: <b>{valB}</b> <input type="range" min={2} max={10} value={valB} onChange={(e) => { const nb = Number(e.target.value); setValB(nb); if (valA > nb) setValA(nb); }} /></label>
            </div>
          </div>
        )}
        {lab === "circuit-builder" && (
          <div className="m3-lab-calc">
            <p className={sw ? "m3-chalk-green" : "m3-chalk-red"}>
              {sw ? "💡 Switch CLOSED → Complete path → Bulb GLOWS!" : "⭕ Switch OPEN → Broken path → Bulb OFF"}
            </p>
            <button type="button" className="btn" onClick={() => setSw((x) => !x)}>{sw ? "Open Switch" : "Close Switch"}</button>
          </div>
        )}
        {isLessonReview(step) && <ClassroomReview key={step.id} step={step} previous={previous} />}
      </div>

      {step.autoStop !== false && (
        <div className="m3-lab-gate" role="region" aria-label="Interactive Lab Checkpoint">
          <span>🧪 Take your time exploring! {step.confirmPrompt || "Done with this Interactive Lab?"}</span>
          <div className="m3-lab-gate-btns">
            {!isLessonReview(step) && <button type="button" className="btn ghost" onClick={() => setValA((x) => (x % 10) + 2)}>Keep Exploring</button>}
            <button type="button" className="btn" onClick={onContinue}>✓ Done — Continue to Next Step →</button>
          </div>
        </div>
      )}
    </div>
  );
}

const TOPIC_STOP = new Set(["and", "the", "of", "in", "to", "a", "an", "with", "for", "on", "by", "from", "its", "them", "their", "daily", "life", "using", "into"]);

function findInitialStepForTopic(lesson: Model3Lesson, topic?: string): { level: LevelKey; stepIdx: number } {
  const secParam = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("section")?.trim() : "";
  if (secParam) {
    for (const lvl of ["1", "2"] as const) {
      const idx = (lesson.levels[lvl] || []).findIndex((st) => st.section === secParam);
      if (idx >= 0) return { level: lvl, stepIdx: idx };
    }
  }
  if (!topic || topic === "whole-chapter" || topic === "full-chapter-lesson") return { level: "1", stepIdx: 0 };
  const tokens = topic.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !TOPIC_STOP.has(w));
  if (!tokens.length) return { level: "1", stepIdx: 0 };
  let best: { level: LevelKey; stepIdx: number; score: number } = { level: "1", stepIdx: 0, score: 0 };
  for (const lvl of ["1", "2"] as const) {
    const arr = lesson.levels[lvl] || [];
    arr.forEach((st, idx) => {
      if (isLessonReview(st)) return;
      const head = `${st.id} ${st.pill} ${st.visual?.title || ""}`.toLowerCase();
      const body = `${st.textbookBox?.ref || ""} ${st.textbookBox?.concept || ""}`.toLowerCase();
      let score = 0;
      for (const tok of tokens) {
        const stem = tok.replace(/(ing|ed|es|s)$/, "");
        if (head.includes(tok)) score += 4;
        else if (stem.length >= 3 && head.includes(stem)) score += 3;
        if (body.includes(tok)) score += 2;
        else if (stem.length >= 3 && body.includes(stem)) score += 1;
      }
      if (score > best.score) best = { level: lvl, stepIdx: idx, score };
    });
  }
  return best.score > 0 ? { level: best.level, stepIdx: best.stepIdx } : { level: "1", stepIdx: 0 };
}

export function TextbookPlayer({
  lesson,
  topic,
  back,
  backLabel,
  initialTab = "lesson",
  onSwitchModel1,
  foundationLoading = false,
  foundationUnavailable = false,
  review,
}: {
  lesson: Model3Lesson;
  topic?: string;
  back: string;
  backLabel?: string;
  initialTab?: LessonTab;
  onSwitchModel1?: () => void;
  foundationLoading?: boolean;
  foundationUnavailable?: boolean;
  review?: { questions: ReactNode; tamil?: boolean };
}) {
  const s = useSettings();
  const initialPos = useMemo(() => findInitialStepForTopic(lesson, topic), [lesson, topic]);
  const [level, setLevel] = useState<LevelKey>(initialPos.level);
  const [tab, setTab] = useState<LessonTab>(initialTab);
  useEffect(() => { setTab(initialTab); }, [initialTab]);
  const [stepIdx, setStepIdx] = useState(initialPos.stepIdx);
  useEffect(() => {
    setLevel(initialPos.level);
    setStepIdx(initialPos.stepIdx);
    setBeatIdx(0);
    setBeatProg(0);
    setPlaying(false);
    setDone(false);
  }, [initialPos]);
  const [beatIdx, setBeatIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const [lightBoard, setLightBoard] = useState(s.get("classroom.model3.darkBoard") === false);
  const [wide, setWide] = useState(false);
  const openLessonGuide = usePageTour(tab === "lesson" ? { pageType: "lesson", tourActive: !playing, dailyLessonGuide: true, steps: playbackSteps } : null);
  const drawerLayout = s.get<string>("classroom.model3.navigation") !== "menus";
  const drawer = useRef<HTMLDialogElement>(null);
  const profile = useAccountOptional()?.me?.activeProfileId ?? "guest";
  const resumeOnClose = useRef(false);
  useEffect(() => {
    resumeOnClose.current = false;
    if (drawer.current?.open) drawer.current.close();
  }, [lesson]);

  function startPlayback(contentsAlreadyOpen = false) {
    setDone(false);
    if (drawerLayout && drawer.current && claimPlaybackTour(profile, 1, new Date(), "contents") && !contentsAlreadyOpen) {
      resumeOnClose.current = true;
      drawer.current.showModal();
    } else {
      setPlaying(true);
    }
  }
  const defaultSpeed = Number(s.get<number>("classroom.model3.defaultSpeed")) || 0.78;
  const [speed, setSpeed] = useState(() => Number(store.get("ss_class_speed_v3")) || defaultSpeed);
  const [speedSaved, setSpeedSaved] = useState(false);
  const stepPauseMs = Math.max(2200, s.get<number>("classroom.stepPauseMs") || 2200);
  const beatPauseMs = 1400;
  const classThreeTextbook = lesson.board.toLowerCase() === "cbse" && lesson.classLevel === 3;
  const classThreeTamil = classThreeTextbook && lesson.subject === "tamil";
  const classSixTextbook = isCbseClassSix(lesson.board, lesson.classLevel);
  const classSixTamil = classSixTextbook && lesson.subject === "tamil";
  const hasTamil = Object.values(lesson.levels).some((level) => level.some((step) => step.beats.some((b) => b.ta || b.audio?.ta)));
  const canChooseMode = !review?.tamil && !classThreeTamil &&
    ((!classSixTextbook && !classThreeTextbook) || (!classSixTamil && hasTamil));
  const [voiceMode, setVoiceMode] = useState<VoiceMode>(review?.tamil || classSixTamil ? "ta" : "en");
  const [bilingualTeacher, setBilingualTeacher] = useState<"valluvar" | "pallavi" | "">("");
  const [recordingError, setRecordingError] = useState("");
  const [mute, setMute] = useState(false);
  const [beatProg, setBeatProg] = useState(0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceUri, setVoiceUri] = useState("");
  const viewportRef = useRef<HTMLDivElement>(null);
  const runRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pausedRecording = useRef<{ url: string; seconds: number } | null>(null);

  const steps = useMemo(() => lesson.levels[level].map(prepareLessonReview), [lesson, level]);
  const step = steps[stepIdx] ?? steps[0]!;
  const beat = step.beats[beatIdx];
  const motion = lessonMotion(lesson, step.id, beatIdx);
  const selectedBilingual = classThreeTamil && bilingualTeacher ? beat?.audio?.bilingual?.[bilingualTeacher] : undefined;
  const recordedClip = classThreeTamil
    ? selectedBilingual ?? beat?.audio?.en ?? beat?.audio?.ta
    : voiceMode === "ta" ? beat?.audio?.ta : beat?.audio?.en;
  const availableBilingual = useMemo(() => !classThreeTamil ? [] :
    (["valluvar", "pallavi"] as const).filter(teacher =>
      Object.values(lesson.levels).every(level => level.every(step => step.beats.every(beat => beat.audio?.bilingual?.[teacher])))),
  [classThreeTamil, lesson]);
  const tamilRecordingUnavailable = (classSixTamil || classThreeTamil) && !recordedClip;
  const recordedTeacher = recordedClip?.teacher ? recordingTeachers[recordedClip.teacher] : "Recorded teacher";
  const mixedTamilRecording = classSixTamil && recordedClip && (recordedClip.url === beat?.audio?.en?.url || !beat?.ta);
  const spokenText = !beat ? "" : voiceMode === "ta" && beat.ta ? beat.speakTa ?? beat.ta
    : voiceMode === "tanglish" && beat.tanglish ? beat.speakTanglish ?? beat.tanglish
    : beat.speakEn ?? beat.en;
  const estimatedBeatMs = Math.max(4200, Math.round((spokenText.length * 112) / speed));

  useEffect(() => {
    const load = () => {
      const list = review?.tamil ? window.speechSynthesis?.getVoices().filter((voice) => /^ta(?:-|$)/i.test(voice.lang)) ?? [] : pickCloudVoices();
      setVoices(list);
      if (!voiceUri && list.length) {
        const pref = list.find((v) => /AvaMultilingual|Neerja|Sonia/i.test(v.name)) ?? list[0]!;
        setVoiceUri(pref.voiceURI);
      }
    };
    load();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.addEventListener("voiceschanged", load);
      return () => window.speechSynthesis.removeEventListener("voiceschanged", load);
    }
    return undefined;
  }, [voiceUri, review?.tamil]);

  const stopSpeech = useCallback((keepRecordingPosition = false) => {
    if (!keepRecordingPosition) pausedRecording.current = null;
    runRef.current++;
    if (rafRef.current !== null) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  function jumpTo(nextStep: number, nextBeat = 0, autoPlay = false, contentsAlreadyOpen = false) {
    stopSpeech();
    if (nextStep >= steps.length) {
      setDone(true);
      setPlaying(false);
      return;
    }
    const clamped = Math.max(0, nextStep);
    setStepIdx(clamped);
    setBeatIdx(nextBeat);
    setBeatProg(autoPlay ? 0 : 1);
    setDone(false);
    if (!autoPlay || !playing) setPlaying(false);
    if (autoPlay && !playing) startPlayback(contentsAlreadyOpen);
  }

  useEffect(() => {
    const vp = viewportRef.current;
    const active = vp?.querySelector(".m3-beat.active") as HTMLElement | null;
    if (vp && active) active.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [beatIdx, stepIdx, level]);

  useEffect(() => {
    if (!playing || tab !== "lesson" || done) return;
    if (!spokenText) return;
    const myRun = ++runRef.current;
    if (classThreeTextbook) setRecordingError("");
    if (!pausedRecording.current) setBeatProg(0);

    let started = performance.now();
    let fallbackTimer: number | undefined;
    let speechDone = mute || tamilRecordingUnavailable || typeof window === "undefined" || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined";
    let animDone = false;
    let advanced = false;

    const tryAdvance = () => {
      if (advanced || runRef.current !== myRun) return;
      if (!speechDone || !animDone) return;
      advanced = true;
      setBeatProg(1);
      if (beatIdx + 1 < step.beats.length) {
        window.setTimeout(() => { if (runRef.current === myRun) setBeatIdx((b) => b + 1); }, beatPauseMs);
      } else if (step.kind === "interactive-lab" && step.autoStop !== false) {
        setPlaying(false);
      } else if (stepIdx + 1 < steps.length) {
        window.setTimeout(() => {
          if (runRef.current === myRun) { setStepIdx((i) => i + 1); setBeatIdx(0); setBeatProg(0); }
        }, stepPauseMs);
      } else {
        window.setTimeout(() => {
          if (runRef.current === myRun) { setPlaying(false); setDone(true); }
        }, stepPauseMs);
      }
    };

    const clipUrl = mute ? undefined : recordedClip?.url;

    if (clipUrl && typeof Audio !== "undefined") {
      const a = new Audio(clipUrl);
      audioRef.current = a;
      a.playbackRate = speed;
      const resume = pausedRecording.current;
      pausedRecording.current = null;
      if (resume?.url === clipUrl && resume.seconds > 0) a.currentTime = resume.seconds;
      let fellBack = false;
      const syncAudio = () => {
        if (runRef.current !== myRun) return;
        const dur = Number.isFinite(a.duration) && a.duration > 0 ? a.duration : (recordedClip?.ms || estimatedBeatMs) / 1000;
        setBeatProg(Math.min(1, a.currentTime / Math.max(0.2, dur)));
        if (!a.ended && !a.paused) rafRef.current = requestAnimationFrame(syncAudio);
      };
      const doneClip = () => {
        if (runRef.current !== myRun) return;
        speechDone = true;
        animDone = true;
        if (rafRef.current !== null) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
        tryAdvance();
      };
      a.onended = doneClip;
      const failClip = () => {
        if (runRef.current !== myRun || fellBack || advanced) return;
        if (!classThreeTextbook) { doneClip(); return; }
        fellBack = true;
        a.pause();
        if (rafRef.current !== null) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
        if (classThreeTamil || speechDone) {
          setRecordingError("Recording could not play. Try replaying this beat.");
          setPlaying(false);
          return;
        }
        setRecordingError("Recording could not play. Using browser narration.");
        setBeatProg(0);
        started = performance.now();
        startBrowserNarration();
      };
      a.onerror = failClip;
      a.play().then(() => {
        if (runRef.current === myRun && !fellBack) rafRef.current = requestAnimationFrame(syncAudio);
      }).catch(failClip);
      return () => {
        window.clearTimeout(fallbackTimer);
        if (rafRef.current !== null) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
        a.onended = a.onerror = null;
        a.pause();
        a.src = "";
      };
    }

    function tick(now: number) {
      if (runRef.current !== myRun) return;
      const p = Math.min(1, (now - started) / estimatedBeatMs);
      setBeatProg((prev) => Math.max(prev, p));
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        animDone = true;
        tryAdvance();
      }
    }

    function startBrowserNarration() {
      rafRef.current = requestAnimationFrame(tick);
      if (speechDone) return;
      const u = new SpeechSynthesisUtterance(spokenText);
      const language = voiceMode === "ta" ? "ta" : "en";
      const pickedVoice = voices.find((v) => v.voiceURI === voiceUri && (!classThreeTextbook || v.lang.startsWith(language))) ??
        (classThreeTextbook ? voices.find((v) => v.lang.startsWith(language)) : undefined);
      if (pickedVoice) u.voice = pickedVoice;
      u.lang = voiceMode === "ta" ? "ta-IN" : "en-IN";
      u.rate = speed;
      u.pitch = 1;
      u.onboundary = (ev) => {
        if (runRef.current === myRun && spokenText.length > 0) {
          setBeatProg((prev) => Math.max(prev, Math.min(0.99, ev.charIndex / spokenText.length)));
        }
      };
      const markSpeechDone = () => {
        if (runRef.current !== myRun) return;
        speechDone = true;
        animDone = true;
        if (rafRef.current !== null) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
        tryAdvance();
      };
      u.onend = markSpeechDone;
      u.onerror = markSpeechDone;
      window.speechSynthesis.speak(u);
      // Safety fallback if a browser TTS engine silently drops onend
      fallbackTimer = window.setTimeout(markSpeechDone, estimatedBeatMs + 4000);
    }
    startBrowserNarration();

    return () => {
      window.clearTimeout(fallbackTimer);
      if (rafRef.current !== null) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    };
  }, [playing, tab, done, stepIdx, beatIdx, step, steps.length, speed, voiceMode, mute, voices, voiceUri, stepPauseMs, spokenText, estimatedBeatMs, tamilRecordingUnavailable, recordedClip, classThreeTextbook, classThreeTamil]);

  useEffect(() => () => stopSpeech(), [stopSpeech]);

  const visibleCues = useMemo(() => step.cues.flatMap((cue) => {
    if (cue.b > beatIdx) return [];
    const [id, text, durationMs] = cue.type;
    const color = cue.color ?? "green";
    if (cue.b < beatIdx || beatProg >= 1 || !hasCalculation(text)) {
      return [{ id, text, done: true, color }];
    }
    const start = Math.min(cue.at, 0.9);
    if (beatProg < start) return [];
    const duration = Math.min(durationMs / speed, 1100, (1 - start) * estimatedBeatMs);
    const progress = Math.min(1, (beatProg - start) * estimatedBeatMs / duration);
    const characters = Math.max(1, Math.ceil(text.length * progress));
    return [{ id, text: text.slice(0, characters), done: characters >= text.length, color }];
  }), [step.cues, beatIdx, beatProg, estimatedBeatMs, speed]);

  return (
    <div className={`m3-shell${lightBoard ? " light-board" : ""}${wide ? " board-wide" : ""}`}>
      <div className="m3-topbar no-print">
        <div className="m3-top-left">
          <Link href={back} className="m3-back">{review ? "← Pilot chapters" : (backLabel ?? "← Topic")}</Link>
          <span className="m3-crumb">{lesson.board.toUpperCase()} Class {lesson.classLevel} · {lesson.subject}</span>
          <div data-playback-tour="model" className="m3-mode-switch" role="group" aria-label="Lesson teaching mode">
            {onSwitchModel1 && <button type="button" className="m3-mode-btn" disabled={foundationLoading} onClick={() => { stopSpeech(); setPlaying(false); onSwitchModel1(); }}>
              {foundationLoading ? "Loading Foundation…" : foundationUnavailable ? "Retry Foundation" : "📚 Foundation"}
            </button>}
            <span className="m3-mode-btn active" aria-current="true">{review ? "📖 Textbook pilot" : "📖 Model 2.0 · Textbook"}</span>
          </div>
        </div>
        <div className="m3-level-bar" role="group" aria-label="Lesson Level">
          <button type="button" className={`m3-lvl-btn l1${level === "1" ? " active" : ""}`} onClick={() => { stopSpeech(); setLevel("1"); setStepIdx(0); setBeatIdx(0); setDone(false); setPlaying(false); }}>🟢 Level 1 · Core Concepts</button>
          <button type="button" className={`m3-lvl-btn l2${level === "2" ? " active" : ""}`} onClick={() => { stopSpeech(); setLevel("2"); setStepIdx(0); setBeatIdx(0); setDone(false); setPlaying(false); }}>🔵 Level 2 · Advanced</button>
        </div>
      </div>

      {!review && (
        <LessonModeGuide
          activeModel="2"
          hasModel1={Boolean(onSwitchModel1)}
          hasModel2
          activeLevel={level}
          tamil={s.lang === "ta"}
          onSelectModel1={onSwitchModel1 ? () => { stopSpeech(); setPlaying(false); onSwitchModel1(); } : undefined}
          onSelectModel2={() => {}}
          onSelectLevel={(nextLvl) => {
            stopSpeech();
            setLevel(nextLvl);
            setStepIdx(0);
            setBeatIdx(0);
            setDone(false);
            setPlaying(false);
          }}
        />
      )}

      <div className="lesson-title-row no-print">
        <h1>{lesson.title}</h1>
        <nav className="lesson-tabs" aria-label="Lesson modes">
          {([
            ["lesson", "🖍️ Chalkboard"],
            ["practice", "📝 Practice"],
            ["worksheet", "📄 Worksheet"],
            ["exam", "🏆 Chapter Test"],
          ] as const).filter(([id]) => !review || id === "lesson" || id === "practice").map(([id, label]) => (
            <button key={id} type="button" className={`lesson-tab${tab === id ? " active" : ""}`} onClick={() => { if (id !== "lesson") { stopSpeech(); setPlaying(false); } setTab(id); }}>{label}</button>
          ))}
        </nav>
      </div>

      {tab !== "lesson" ? (review ? review.questions :
        <LessonAssessments tab={tab} board={lesson.board} cls={lesson.classLevel} subject={lesson.subject} chapter={lesson.chapter} topic={topic ?? lesson.chapter} />
      ) : (
        <>
          {(() => {
            const allSections: { section: string; title: string; level: LevelKey; idx: number }[] = [];
            const seen = new Set<string>();
            for (const lvl of ["1", "2"] as const) {
              (lesson.levels[lvl] || []).forEach((st, idx) => {
                if (st.section && !seen.has(st.section)) {
                  seen.add(st.section);
                  allSections.push({ section: st.section, title: st.sectionTitle || st.section, level: lvl, idx });
                }
              });
            }

            const jumpSection = (sec: typeof allSections[number] | null, contentsAlreadyOpen: boolean) => {
              stopSpeech();
              const targetLvl: LevelKey = sec ? sec.level : "1";
              const targetIdx = sec ? sec.idx : 0;
              setLevel(targetLvl);
              setStepIdx(targetIdx);
              setBeatIdx(0);
              setBeatProg(0);
              setDone(false);
              if (!playing) startPlayback(contentsAlreadyOpen);
              if (typeof window !== "undefined") {
                const u = new URL(window.location.href);
                if (sec) u.searchParams.set("section", sec.section);
                else u.searchParams.delete("section");
                window.history.replaceState({}, "", u.pathname + u.search);
              }
            };
            const selectStep = (idx: number) => {
              resumeOnClose.current = false;
              const wasOpen = drawer.current?.open === true;
              if (wasOpen) drawer.current?.close();
              jumpTo(idx, 0, true, wasOpen);
            };
            const selectSection = (id: string) => {
              resumeOnClose.current = false;
              const wasOpen = drawer.current?.open === true;
              if (wasOpen) drawer.current?.close();
              jumpSection(allSections.find(sec => sec.section === id) ?? null, wasOpen);
            };
            if (!drawerLayout) return (
              <nav className="m3-contents-bar" aria-label="Lesson navigation">
                {allSections.length > 0 && <label>Section <select value={step.section ?? ""} onChange={e => selectSection(e.target.value)}>
                  <option value="">Whole Chapter</option>
                  {allSections.map(sec => <option key={sec.section} value={sec.section}>{sec.title}</option>)}
                </select></label>}
                <label>Step <select value={stepIdx} onChange={e => selectStep(Number(e.target.value))}>
                  {steps.map((st, idx) => <option key={st.id} value={idx}>{st.pill}</option>)}
                </select></label>
              </nav>
            );
            return (
              <nav className="m3-contents-bar" aria-label="Lesson navigation">
                <button className="btn ghost" type="button" aria-haspopup="dialog" onClick={() => {
                  resumeOnClose.current = playing;
                  if (playing) { stopSpeech(); setPlaying(false); }
                  drawer.current?.showModal();
                }}>☰ Contents</button>
                <span>{step.pill} · Step {stepIdx + 1} of {steps.length}</span>
                <dialog ref={drawer} className="m3-contents-drawer" aria-label="Lesson contents" onClose={() => {
                  if (resumeOnClose.current) setPlaying(true);
                  resumeOnClose.current = false;
                }}>
                  <header><h2>Contents</h2><button type="button" className="btn ghost" onClick={() => drawer.current?.close()}>Close</button></header>
                  {allSections.length > 0 && <section><h3>Sections</h3>
                    <button type="button" onClick={() => selectSection("")}>Whole Chapter</button>
                    {allSections.map(sec => <button type="button" key={sec.section} aria-current={sec.section === step.section || undefined} onClick={() => selectSection(sec.section)}>{sec.title}</button>)}
                  </section>}
                  <section><h3>Level {level} steps</h3>
                    {steps.map((st, idx) => <button type="button" key={st.id} aria-current={idx === stepIdx ? "step" : undefined} onClick={() => selectStep(idx)}>{st.pill}</button>)}
                  </section>
                </dialog>
              </nav>
            );
          })()}
          <div className="m3-stage-grid">
            <section className="m3-board-window" aria-label="Live Chalkboard">
              <div className="m3-window-bar">
                <div className="m3-win-left">
                  <span className="m3-dots"><i className="r" /><i className="y" /><i className="g" /></span>
                  <span className="m3-window-label">{step.pill}</span>
                  <span className="m3-beat-dots">{step.beats.map((_, i) => <i key={i} className={`m3-bdot${i === beatIdx ? " on" : i < beatIdx ? " past" : ""}`} />)}</span>
                </div>
                <div className="m3-win-right">
                  <button type="button" className="m3-win-btn" onClick={() => jumpTo(stepIdx, 0, true)}>↺ Replay Chalk</button>
                  <button type="button" className="m3-win-btn" data-playback-tour="theme" onClick={() => setLightBoard((x) => !x)}>{lightBoard ? "🌙 Chalkboard" : "☀️ Light Board"}</button>
                  <button type="button" className="m3-win-btn" data-playback-tour="expand" onClick={() => setWide((x) => !x)}>{wide ? "⊟ Restore" : "⛶ Expand"}</button>
                </div>
              </div>

              <div className="m3-board-body">
                {step.textbookBox && (
                  <div className="m3-tb-card">
                    <div className="m3-tb-head">📘 {step.textbookBox.ref}</div>
                    <div><strong>{step.textbookBox.concept}</strong>{step.textbookBox.example ? ` · Example: ${step.textbookBox.example}` : ""}</div>
                  </div>
                )}

                {done ? (
                  <div className="m3-done-hub">
                    <h2>🎉 {level === "1" ? "Level 1 Core Concepts Complete!" : "Level 2 Mastery Complete!"}</h2>
                    <p>You finished all {steps.length} chalkboard steps in {lesson.title}.</p>
                    <div className="m3-done-actions">
                      {level === "1" && <button type="button" className="btn" onClick={() => { setLevel("2"); setStepIdx(0); setBeatIdx(0); setDone(false); }}>🔵 Try Level 2 Advanced</button>}
                      <button type="button" className="btn" onClick={() => setTab("practice")}>📝 Start Practice</button>
                      {!review && <button type="button" className="btn ghost" onClick={() => setTab("exam")}>🏆 Chapter Test</button>}
                      <button type="button" className="btn ghost" onClick={() => jumpTo(0, 0, true)}>↺ Replay Level</button>
                    </div>
                  </div>
                ) : (
                  <div className="m3-chalk-stage">
                    {motion ? (
                      <ChalkMotion scene={motion[0]} label={motion[1]} progress={beatProg} playing={playing} lightBoard={lightBoard} />
                    ) : step.visual && (
                      <ChalkVisual
                        visual={step.visual}
                        beatIdx={beatIdx}
                        beatCount={step.beats.length}
                        beatProg={beatProg}
                        playing={playing}
                        lightBoard={lightBoard}
                      />
                    )}
                    <div className="m3-chalk-lines">
                      {visibleCues.map((c) => (
                        <div key={c.id} className={`m3-chalk-line chalk-${c.color}`}>
                          {c.text}{!c.done && <span className="m3-cursor">✎</span>}
                        </div>
                      ))}
                      {visibleCues.length === 0 && !motion && !step.visual && !(review && step.kind === "interactive-lab") && (
                        <div className="m3-chalk-line chalk-yellow">{review?.tamil ? step.beats[beatIdx]?.ta : step.beats[beatIdx]?.en}</div>
                      )}
                    </div>
                    {step.kind === "interactive-lab" && (
                      review ? <div className="m3-lab-gate">
                        <p>{review.tamil ? step.beats[beatIdx]?.ta : step.beats[beatIdx]?.en}</p>
                        <button type="button" className="btn" onClick={() => jumpTo(stepIdx + 1, 0, true)}>
                          {review.tamil ? "தொடரவும்" : "Done — Continue"}
                        </button>
                      </div> : <ChalkLab key={step.id} step={step} previous={steps[stepIdx - 1]?.textbookBox} onContinue={() => jumpTo(stepIdx + 1, 0, true)} />
                    )}
                  </div>
                )}
              </div>
            </section>

            <aside className="m3-caption-card" aria-label="Rolling Teacher Script">
              <div className="m3-caption-head">
                <span><i className={`m3-speak-dot${playing ? " live" : ""}`} /> Live Teacher Script</span>
                <span>Beat {beatIdx + 1}/{step.beats.length}</span>
              </div>
              <div className="m3-beat-viewport" ref={viewportRef}>
                {step.beats.map((b, i) => (
                  <button key={i} type="button" className={`m3-beat${i === beatIdx ? " active" : ""}`} onClick={() => jumpTo(stepIdx, i, true)}>
                    <div className="m3-beat-main">{review?.tamil ? b.ta : b.en}</div>
                    {(voiceMode === "tanglish" || voiceMode === "en-ta") && b.tanglish && <div className="m3-beat-sub">{b.tanglish}</div>}
                    {!review?.tamil && voiceMode === "ta" && b.ta && <div className="m3-beat-sub">{b.ta}</div>}
                  </button>
                ))}
              </div>
              {step.tip && <div className="m3-tip">💡 {step.tip}</div>}
            </aside>
          </div>

          <div className="m3-timeline-wrap no-print">
            <div className="m3-timeline-head">
              <span>Chalkboard timeline (diagrams & equations synced to teacher voice)</span>
              <span>Level {level} · {step.pill} ({stepIdx + 1}/{steps.length})</span>
            </div>
            <input
              type="range"
              min={0}
              max={Math.max(0, steps.length - 1)}
              value={stepIdx}
              aria-label="Chalkboard lesson timeline"
              className="m3-timeline"
              onChange={(e) => jumpTo(Number(e.target.value), 0, playing)}
            />
          </div>

          <div className="m3-controls no-print">
            <button type="button" className="btn" data-playback-tour="play" onClick={() => {
              if (!playing) { startPlayback(); return; }
              const seconds = audioRef.current?.currentTime ?? 0;
              if (classThreeTextbook && recordedClip && seconds > 0 && !audioRef.current?.ended) {
                pausedRecording.current = { url: recordedClip.url, seconds };
              }
              stopSpeech(Boolean(pausedRecording.current));
              setPlaying(false);
            }}>
              {playing ? "⏸ Pause" : "▶ Play"}
            </button>
            <button type="button" className="btn ghost" onClick={() => jumpTo(stepIdx, beatIdx, true)}>↺ Replay Beat</button>
            <button type="button" className="btn ghost" disabled={stepIdx === 0} onClick={() => jumpTo(stepIdx - 1, 0, playing)}>← Back</button>
            <button type="button" className="btn ghost" disabled={stepIdx + 1 >= steps.length} onClick={() => jumpTo(stepIdx + 1, 0, playing)}>Next →</button>
            <button type="button" className="btn ghost" onClick={() => jumpTo(0, 0, true)}>⟳ Restart</button>
            <label className="m3-ctrl">Speed
              <select data-playback-tour="speed" value={String(speed)} onChange={(e) => { setSpeed(Number(e.target.value)); setSpeedSaved(false); }}>
                <option value="0.7">0.7× Very Slow</option>
                <option value="0.78">0.78× Calm Teacher</option>
                <option value="0.85">0.85× Steady</option>
                <option value="0.95">0.95× Normal</option>
                <option value="1.1">1.1× Quick</option>
                <option value="1.25">1.25× Faster</option>
              </select>
            </label>
            <button type="button" className="btn ghost" onClick={() => { store.set("ss_class_speed_v3", String(speed)); setSpeedSaved(true); }}>
              {speedSaved ? "✓ Saved default" : "Set as default"}
            </button>
            {canChooseMode && <label className="m3-ctrl">Mode
              <select value={voiceMode} onChange={(e) => setVoiceMode(e.target.value as VoiceMode)}>
                <option value="en">English Only</option>
                <option value="tanglish">Chennai Classroom (Tanglish)</option>
                <option value="en-ta">English + Tamil</option>
                <option value="ta">Tamil Only</option>
              </select>
            </label>}
            {classSixTextbook && recordedClip && <div data-playback-tour="teacher" className="m3-ctrl">
              Teacher <strong>{recordedTeacher}</strong>{mixedTamilRecording && <span>Tamil + English recording</span>}
            </div>}
            {classThreeTamil && availableBilingual.length > 0 && <label className="m3-ctrl">
              Bilingual teacher
              <select data-playback-tour="teacher" value={bilingualTeacher || beat?.audio?.en?.teacher || availableBilingual[0]}
                onChange={(event) => {
                  const teacher = availableBilingual.find(value => value === event.target.value);
                  if (teacher) { stopSpeech(); setBilingualTeacher(teacher); }
                }}>
                {availableBilingual.map(teacher => <option key={teacher} value={teacher}>{recordingTeachers[teacher]}</option>)}
              </select>
            </label>}
            {classThreeTextbook && recordedClip && (!classThreeTamil || availableBilingual.length === 0) &&
              <div data-playback-tour="teacher" className="m3-ctrl">Teacher <strong>{recordedTeacher}</strong>
                {classThreeTamil && <span>Tamil + English recording</span>}
              </div>}
            {tamilRecordingUnavailable && <span className="m3-ctrl" role="status">Tamil recording unavailable for this step</span>}
            {recordingError && <span className="m3-ctrl" role="status">{recordingError}</span>}
            {!classSixTamil && !classThreeTamil && !((classSixTextbook || classThreeTextbook) && recordedClip) && voices.length > 0 && (
              <label className="m3-ctrl">{classSixTextbook || classThreeTextbook ? "Browser voice (recording unavailable)" : "Teacher"}
                <select data-playback-tour="teacher" value={voiceUri} onChange={(e) => { stopSpeech(); setVoiceUri(e.target.value); }}>
                  {voices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}
                </select>
              </label>
            )}
            <button type="button" className="btn ghost" onClick={() => { stopSpeech(); setMute((m) => !m); }}>{mute ? "🔇 Voice Off" : "🔊 Voice On"}</button>
            <button type="button" className="btn ghost m3-help-fab" title="Lesson Help Tour" onClick={() => { stopSpeech(); setPlaying(false); openLessonGuide?.(); }}>?</button>
          </div>

        </>
      )}
    </div>
  );
}
