import { AskTeacher } from "../components/AskTeacher";
import { LessonCompletionHub, Timeline } from "../components/LessonFlow";
import { useLessonPlaybackTour } from "../lib/lessonPlaybackTour";
import { usePageTour } from "../components/SpotlightTour";
import { setClassroomAudioPlaying, type HelpQuickJump } from "../lib/spotlightTour";
import { ReportProblem } from "../components/ReportProblem";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useAccountOptional } from "../lib/account";
import { getProgress, saveProgress } from "../lib/progress";
import { dayNumber } from "../lib/streak";
import { recordLessonOpened } from "../lib/lesson-guide";
import { Link, useParams } from "wouter";
import { catalogIsHidden, catalogKey, catalogVisibilityKey, estimateDurationMs, hiddenCatalogKeys, sceneAt, type PublicClassroom, type VoiceInfo } from "@studysmart/shared";
import { TextbookPlayer } from "../components/Model3Player";
import { LessonModeGuide } from "../components/LessonModeGuide";
import { useSettings } from "../lib/settings";
import { visualsPolicy, withoutGeneratedSteps, withoutVisualSteps } from "../lib/visuals";
import { ui } from "../lib/i18n";
import { useRetry, useTopic } from "../lib/curriculum";
import { matchesSample, sample } from "../lib/sampleLesson";
import { prefersTextbook, useClassroom, useClassroomIndex, useModelLesson } from "../lib/classroom";
import { usePhrases } from "../lib/practice";
import { ClassBoard, type BoardStyle } from "../components/ClassBoard";
import { LessonAssessments, type LessonTab } from "../components/LessonAssessments";
import { store } from "../lib/storage";
import { withMalarPilot } from "../lib/malarPilot";
import { toggleNote, useNotebook } from "../lib/tier2";
import { ErrorBox, Loading, NotFound } from "../components/bits";

type Phase = "idle" | "playing" | "paused" | "gap" | "check" | "feedback" | "done";
const reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasSpeech = () => typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";

export { ClassroomHub } from "./ClassroomHub";

export function ClassroomPage() {
  const s = useSettings();
  const profile = useAccountOptional()?.me?.activeProfileId ?? "guest";
  const { board = "", cls = "", subject = "", chapter = "", topic = "" } = useParams<{ board: string; cls: string; subject: string; chapter: string; topic: string }>();
  const on = s.get("feature.classroom") === true;
  const key = catalogKey(board, cls, subject, chapter, topic);
  const hidden = hiddenCatalogKeys(s.get(catalogVisibilityKey));
  const foundation = !catalogIsHidden(hidden, key, "1");
  const advanced = s.get("classroom.model3.enabled") !== false;
  const textbook = advanced && !catalogIsHidden(hidden, key, "2");
  const [attempt, retry] = useRetry();
  const [foundationAttempt, retryFoundation] = useRetry();
  const demo = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("sample")
    && matchesSample({ board, classLevel: Number(cls), subject, chapter, topic });
  const malarPilot = demo && new URLSearchParams(window.location.search).has("malar-pilot");
  const isTamilSubject = subject === "tamil" || subject.startsWith("tamil-");
  const [mode, setMode] = useState<"foundation" | "advanced">();
  const prefersAdvanced = (demo && textbook) || prefersTextbook(s.get, board, cls, subject);
  const preferred = mode ?? (prefersAdvanced && !malarPilot ? "advanced" : "foundation");
  const model = useModelLesson(board, cls, subject, chapter, topic, on && textbook && !malarPilot, attempt);
  const m3 = model.status === "ready" ? model.data : null;
  const waitingForModel = preferred === "advanced" && model.status === "loading";
  const loadFoundation = on && foundation && !waitingForModel;
  const [voice, setVoice] = useState(() => isTamilSubject ? "valluvar" : (demo ? (malarPilot ? "malar" : "kani") : store.get("ss_class_voice") ?? ""));
  const st = useClassroom(board, cls, subject, chapter, topic, loadFoundation, foundationAttempt, voice);
  const pilotLesson = useMemo(() =>
    malarPilot && st.status === "ready" && st.data ? withMalarPilot(st.data) : undefined, [malarPilot, st]);
  const foundationReady = st.status === "ready" && !!st.data;
  const switchingToFoundation = !!m3 && mode === "foundation" && !foundationReady;
  const foundationMissing = st.status === "error" || (st.status === "ready" && !st.data);
  const showModel = !!m3 && (!foundation || preferred === "advanced" || switchingToFoundation || foundationMissing);
  const idx = useClassroomIndex(foundationReady && !showModel, 0, false);
  const voices = foundationReady && idx.status === "ready" ? idx.data.voices : [];
  const tutor = s.get("feature.aiTutor") === true && s.get("tutor.inLessons") === true;
  const modelTopic = useTopic(board, Number(cls), subject, chapter, topic, on && showModel && tutor);
  const currentLesson = st.status === "ready" ? st.data : null;
  const topicId = showModel && modelTopic.status === "ready" ? modelTopic.data.topic.id : currentLesson?.topicId;
  const title = showModel ? m3?.title : currentLesson && s.name(currentLesson.title);
  const teacher = tutor && topicId && title ? <AskTeacher key={topicId} topicId={topicId} about={title} /> : null;
  const topicHref = `/${board}/${cls}/${subject}/${chapter}/${topic}`;
  const searchParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const rawTab = searchParams.get("tab");
  const initialTab: LessonTab = rawTab === "practice" || rawTab === "worksheet" || rawTab === "exam" ? rawTab : "lesson";
  const fromClassroom = searchParams.get("from") === "classroom";
  const back = (() => {
    if (!fromClassroom) return topicHref;
    const p = new URLSearchParams();
    p.set("class", searchParams.get("c_class") || cls);
    p.set("subject", searchParams.get("c_subject") || subject);
    p.set("chapter", searchParams.get("c_chapter") || chapter);
    const cBoard = searchParams.get("c_board");
    const cGrade = searchParams.get("c_grade");
    const cSub = searchParams.get("c_sub");
    const cQ = searchParams.get("c_q");
    if (cBoard) p.set("board", cBoard);
    if (cGrade) p.set("grade", cGrade);
    if (cSub) p.set("sub", cSub);
    if (cQ) p.set("q", cQ);
    return `/classroom?${p.toString()}`;
  })();
  const backLabel = fromClassroom ? (s.lang === "ta" ? "← கூர்மை வகுப்பறை" : "← Sharp Classroom") : undefined;
  const classroomQuery = fromClassroom ? `?${searchParams.toString()}` : "";
  if (!on) return <NotFound />;
  if (m3 && showModel) {
    return <><TextbookPlayer key={m3.id} lesson={m3} topic={topic} back={back} backLabel={backLabel} initialTab={initialTab} foundationLoading={switchingToFoundation && st.status === "loading"}
      foundationUnavailable={switchingToFoundation && st.status !== "loading"}
      onSwitchModel1={foundation ? () => {
        if (st.status === "error" || (st.status === "ready" && !st.data)) retryFoundation();
        setMode("foundation");
      } : undefined} />{teacher}</>;
  }
  if (waitingForModel || (!foundation && model.status === "loading") || st.status === "loading") return <Loading />;
  if (st.status === "error" || (!st.data && model.status === "error")) return <ErrorBox onRetry={st.status === "error" ? retryFoundation : retry} />;
  if (!st.data) return <NotFound />;
  const sameSubject = idx.status === "ready"
    ? idx.data.items.filter((i) => i.board.toLowerCase() === board.toLowerCase() && String(i.classLevel) === String(cls) && i.subject === subject)
    : [];
  const curIdx = sameSubject.findIndex((i) => i.chapter === chapter && i.topic === topic);
  const nextItem = curIdx >= 0 ? sameSubject[curIdx + 1] : undefined;
  const nextHref = nextItem ? `/classroom/${nextItem.board.toLowerCase()}/${nextItem.classLevel}/${nextItem.subject}/${nextItem.chapter}/${nextItem.topic}${classroomQuery}` : null;
  const nextLabel = nextItem ? s.name(nextItem.title) : null;
  return <><Player key={JSON.stringify([profile, board, cls, subject, chapter, topic, initialTab])} profile={profile} lesson={pilotLesson ?? st.data} malarPilot={malarPilot} voices={voices} voice={st.data.voiceUsed ?? voice} onVoice={(v) => { setVoice(v); if (!demo) store.set("ss_class_voice", v); }} related={demo ? sample.chapterHref : undefined} back={back} backLabel={backLabel} topicHref={topicHref} initialTab={initialTab} nextHref={nextHref} nextLabel={nextLabel} hasTextbook={!!m3} onSwitchTextbook={() => setMode("advanced")} />{teacher}</>;
}

const recording = (step: PublicClassroom["steps"][number], lang: "en" | "ta" | "hi", mute: boolean) => mute ? undefined : step.audio?.[lang] ?? step.audio?.en;
function timeIndex<T>(entries: readonly T[], at: number, start: (entry: T) => number) {
  const next = entries.findIndex(entry => start(entry) > at);
  return (next < 0 ? entries.length : next) - 1;
}
const timelineTime = (ms: number) => { const seconds = Math.floor(ms / 1000); return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`; };

function Player({ lesson: lessonIn, back, backLabel, topicHref, initialTab = "lesson", voices, voice, onVoice, related, profile, nextHref, nextLabel, hasTextbook, onSwitchTextbook, malarPilot }: { malarPilot: boolean; profile: string; lesson: PublicClassroom; back: string; backLabel?: string; topicHref: string; initialTab?: LessonTab; related?: string; voices: VoiceInfo[]; voice: string; onVoice: (v: string) => void; nextHref?: string | null; nextLabel?: string | null; hasTextbook?: boolean; onSwitchTextbook?: () => void }) {
  const s = useSettings();
  const { lang } = s;
  const L = (k: Parameters<typeof ui>[0]) => ui(k, lang);
  const vp = visualsPolicy(s, lessonIn, reduced());
  const lesson = useMemo(() => (vp.animations ? (vp.generated ? lessonIn : withoutGeneratedSteps(lessonIn)) : withoutVisualSteps(lessonIn)), [lessonIn, vp.animations, vp.generated]);
  const autoAdvance = s.get("classroom.autoAdvance") === true, pauseMs = s.get<number>("classroom.stepPauseMs");
  const captions = s.get("classroom.showCaptions") === true, show3d = s.get("classroom.show3d") === true;
  const style = s.get<string>("classroom.boardStyle") as BoardStyle, browserVoice = s.get("classroom.browserVoice") === true;
  const instant = useMemo(reduced, []);

  type ClassLangMode = "en" | "ta" | "ta-en" | "both" | "hi" | "hi-en";
  const isHindiLesson = lessonIn.subject === "hindi";
  const initialLangMode = useMemo<ClassLangMode>(() => {
    if (related) return "en";
    if (lessonIn.subject === "hindi") {
      const rawHi = s.get<string>("classroom.hindiSubjectLanguage");
      return rawHi === "hi" || rawHi === "hi-en" || rawHi === "en" ? rawHi : "hi-en";
    }
    const raw = lessonIn.subject === "tamil" ? s.get<string>("classroom.tamilSubjectLanguage") : s.get<string>("classroom.language");
    return raw === "ta" || raw === "ta-en" || raw === "both" ? raw : "en";
  }, [lessonIn.subject, related, s]);

  const [step, setStep] = useState(0);
  const [tab, setTab] = useState<LessonTab>(initialTab);
  const [phase, setPhase] = useState<Phase>("idle");
  const [t, setT] = useState(0);
  const [rate, setRate] = useState(() => malarPilot ? 1 : Number(store.get("ss_class_speed")) || Number(s.get<string>("classroom.speed")) || 0.85);
  const [rateSaved, setRateSaved] = useState(false);
  const [darkBoard, setDarkBoard] = useState(style === "chalk");
  const [mute, setMute] = useState(false);
  const [yaw, setYaw] = useState(0);
  const [clock, setClock] = useState(0);
  const [wordIdx, setWordIdx] = useState(-1);
  const [picked, setPicked] = useState<string | null>(null);
  const phrases = usePhrases(true);
  const [wrongNote, setWrongNote] = useState<string | null>(null);
  const [langMode, setLangMode] = useState<ClassLangMode>(initialLangMode);
  const [talking, setTalking] = useState(false);
  const langModeRef = useRef(langMode); langModeRef.current = langMode;
  const narrationLang: "en" | "ta" | "hi" = related ? "en" : (langMode === "ta" || langMode === "ta-en") ? "ta" : (langMode === "hi" || langMode === "hi-en") ? "hi" : "en";
  const secondaryLang: "en" | "ta" | "hi" | null = related ? null : (langMode === "ta-en" || langMode === "hi-en") ? "en" : langMode === "both" ? "ta" : null;
  const recordedVoices = lessonIn.voicesReadyByLanguage?.[narrationLang] ?? lessonIn.voicesReady ?? [];
  const onlyRecorded = s.get("classroom.voicePicker.onlyRecorded") !== false;
  const pickable = voices.filter(v => v.langs.includes(narrationLang) && ((narrationLang !== "en" && !onlyRecorded) || recordedVoices.includes(v.id)));

  const cur = lesson.steps[step]!;
  const text = cur.narration[narrationLang] ?? cur.narration.en;
  const rec = recording(cur, narrationLang, mute);
  const durMs = rec ? rec.durationMs : estimateDurationMs(text);
  const words = rec?.words;
  const timeline = useMemo(() => {
    let total = 0;
    const starts = lesson.steps.map(item => {
      const start = total;
      const itemText = item.narration[narrationLang] ?? item.narration.en;
      total += recording(item, narrationLang, mute)?.durationMs ?? estimateDurationMs(itemText);
      return start;
    });
    return { starts, total };
  }, [lesson.steps, narrationLang, mute]);

  // refs so the animation loop never sees stale values
  const R = useRef({ phase, step, rate, mute, durMs, rec, lesson, autoAdvance, pauseMs, browserVoice });
  R.current = { phase, step, rate, mute, durMs, rec, lesson, autoAdvance, pauseMs, browserVoice };
  const audioEl = useRef<HTMLAudioElement | null>(null);
  const tRef = useRef(0);
  const run = useRef(0);
  const speechDone = useRef(true);
  const bound = useRef<{ t: number; at: number } | null>(null); // where the device voice has reached (word boundaries)
  const pre = useRef(new Map<string, HTMLAudioElement>()); // recordings of the next steps, loaded before they are needed
  const timer = useRef<number | null>(null);

  const stopVoice = useCallback(() => {
    if (audioEl.current) { audioEl.current.pause(); audioEl.current.onended = null; audioEl.current = null; }
    if (hasSpeech()) speechSynthesis.cancel();
    speechDone.current = true;
  }, []);
  const clearTimer = () => { if (timer.current !== null) { clearTimeout(timer.current); timer.current = null; } };

  /** plays a recording, or the device voice when allowed and there is no recording */
  const say = useCallback((ref: { url: string } | undefined, fallbackText: string | undefined, onEnd?: () => void) => {
    const { mute: m, rate: r, browserVoice: bv } = R.current;
    const end = () => { setTalking(false); onEnd?.(); };
    if (m) { end(); return; }
    if (ref) { const a = new Audio(ref.url); a.playbackRate = r; a.onended = end; a.onerror = end; audioEl.current = a; setTalking(true); void a.play().catch(end); return; }
    if (bv && hasSpeech() && fallbackText) { const u = new SpeechSynthesisUtterance(fallbackText); u.lang = "en-IN"; u.rate = r; u.onend = end; u.onerror = end; setTalking(true); speechSynthesis.speak(u); return; }
    end();
  }, []);

  const begin = useCallback((i: number, offset = 0, autoplay = true) => {
    recordLessonOpened(`classroom:${topicHref}`);
    const topicId = R.current.lesson.topicId;
    if (topicId) {
      const progress = getProgress(topicId);
      if (!progress || dayNumber(progress.updatedAt) !== dayNumber(Date.now())) {
        saveProgress(topicId, { step: progress?.step ?? 0, total: progress?.total ?? 1, done: progress?.done ?? false });
      }
    }
    run.current++; stopVoice(); clearTimer();
    const stp = R.current.lesson.steps[i]!;
    const rr = recording(stp, narrationLang, R.current.mute);
    const deviceVoice = !rr && R.current.browserVoice && hasSpeech() && !R.current.mute;
    const start = deviceVoice ? 0 : offset;
    tRef.current = start; setT(start); setStep(i); setPicked(null); setWrongNote(null); setTalking(false);
    setWordIdx(rr ? timeIndex(rr.words, start, word => word.t) : -1);
    setPhase(autoplay ? "playing" : "paused");
    speechDone.current = !autoplay || !deviceVoice;
    if (!autoplay) return;
    const id = run.current;
    bound.current = null;
    if (rr) { const a = pre.current.get(rr.url) ?? new Audio(rr.url); a.currentTime = start / 1000; a.playbackRate = R.current.rate; audioEl.current = a; void a.play().catch(() => { if (run.current === id && audioEl.current === a) audioEl.current = null; }); }
    else if (!speechDone.current) {
      const spokenText = stp.narration[narrationLang] ?? stp.narration.en;
      const u = new SpeechSynthesisUtterance(spokenText); u.lang = narrationLang === "ta" ? "ta-IN" : "en-IN"; u.rate = R.current.rate;
      const total = spokenText.length, dur = estimateDurationMs(spokenText);
      u.onboundary = (e) => { if (run.current === id) bound.current = { t: (e.charIndex / Math.max(1, total)) * dur, at: performance.now() }; };
      u.onend = () => { if (run.current === id) speechDone.current = true; }; u.onerror = u.onend; speechSynthesis.speak(u);
    }
    // load the recordings of the next steps now, so there is no wait between scenes
    for (let n = i + 1; n <= i + 2 && n < R.current.lesson.steps.length; n++) {
      const nx = R.current.lesson.steps[n]!, ref = nx.audio?.[narrationLang] ?? nx.audio?.en;
      if (ref && !pre.current.has(ref.url)) { const pa = new Audio(); pa.preload = "auto"; pa.src = ref.url; pre.current.set(ref.url, pa); }
    }
  }, [topicHref, narrationLang, stopVoice]);

  const sayInMode = useCallback((
    audioMap: { en?: { url: string }; ta?: { url: string }; hi?: { url: string } } | undefined,
    textMap: { en: string; ta?: string; hi?: string } | undefined,
    onEnd?: () => void
  ) => {
    const mode = langModeRef.current;
    const primary = narrationLang;
    const first = audioMap?.[primary] ?? audioMap?.en;
    const second = mode === "ta-en" ? (audioMap?.ta ? audioMap?.en : undefined)
      : mode === "hi-en" ? (audioMap?.hi ? audioMap?.en : undefined)
      : mode === "both" ? audioMap?.ta
      : undefined;
    const id = run.current;
    const fallback = textMap?.[primary] ?? textMap?.en;
    if (first && second && !R.current.mute) {
      say(first, fallback, () => { if (run.current === id) say(second, textMap?.en, onEnd); });
      return;
    }
    say(first, fallback, onEnd);
  }, [narrationLang, say]);

  const afterNarration = useCallback(() => {
    const { lesson: ls, step: i } = R.current, stp = ls.steps[i]!;
    if (stp.check) { setPhase("check"); sayInMode(stp.checkAudio?.stem, stp.check.stem); return; }
    if (i + 1 >= ls.steps.length) { setPhase("done"); return; }
    if (!R.current.autoAdvance || (!vp.autoplay && ls.steps[i + 1]?.id.startsWith("v-") && !stp.id.startsWith("v-"))) { setPhase("paused"); return; }
    setPhase("gap");
    const id = run.current;
    timer.current = window.setTimeout(() => { if (run.current === id) begin(i + 1); }, R.current.pauseMs);
  }, [begin, sayInMode]);
  const finishStep = useCallback(() => {
    const stp = R.current.lesson.steps[R.current.step]!;
    const mode = langModeRef.current;
    const secondRef = mode === "ta-en" ? (stp.audio?.ta ? stp.audio?.en : undefined)
      : mode === "hi-en" ? (stp.audio?.hi ? stp.audio?.en : undefined)
      : mode === "both" ? stp.audio?.ta
      : undefined;
    if (secondRef && !R.current.mute) { setPhase("gap"); const id = run.current; say(secondRef, undefined, () => { if (run.current === id) afterNarration(); }); return; }
    afterNarration();
  }, [afterNarration, say]);

  // the clock: audio position when a recording plays, otherwise a virtual clock
  useEffect(() => {
    if (phase !== "playing") return;
    let raf = 0, last = performance.now();
    const tick = (now: number) => {
      const dt = now - last; last = now;
      const a = audioEl.current, r = R.current;
      const previousTime = tRef.current;
      let ms: number;
      if (a && r.rec) ms = a.currentTime * 1000;
      else if (!speechDone.current && bound.current) ms = Math.max(tRef.current, bound.current.t + Math.min(now - bound.current.at, 320) * r.rate);
      else if (!speechDone.current && R.current.browserVoice && tRef.current < 1) ms = tRef.current; // the device voice has not started yet
      else { tRef.current += dt * r.rate; ms = tRef.current; }
      tRef.current = ms; setT(ms);
      const elapsed = Math.max(0, ms - previousTime);
      if (elapsed) setClock((c) => c + elapsed / 1000);
      if (a && r.rec) { const w = r.rec.words; let k = -1; for (let n = 0; n < w.length; n++) if (w[n]!.t <= ms) k = n; setWordIdx(k); }
      else if (!speechDone.current && ms > r.durMs * 2.5) speechDone.current = true;
      const over = a && r.rec ? a.ended || ms >= r.durMs + 50 : speechDone.current && (bound.current !== null || ms >= r.durMs);
      if (over) { setT(r.durMs); finishStep(); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, step, finishStep]);

  useEffect(() => () => { run.current++; stopVoice(); clearTimer(); }, [stopVoice]);

  const frame = useRef<HTMLDivElement>(null);
  const showPlaybackTour = useLessonPlaybackTour();
  const play = () => showPlaybackTour(startPlayback);
  const startPlayback = () => {
    const view = frame.current;
    if (view && view.getBoundingClientRect().top < 0) view.scrollIntoView({ block: "start", behavior: "auto" });
    if (phase === "idle" || phase === "done") { begin(0); return; }
    if (phase === "paused") {
      if (tRef.current >= durMs - 30) { if (step + 1 < lesson.steps.length) begin(step + 1); else setPhase("done"); return; }
      if (!audioEl.current && speechDone.current) { begin(step, tRef.current); return; }
      setPhase("playing"); void audioEl.current?.play().catch(() => {}); if (hasSpeech()) speechSynthesis.resume(); return;
    }
  };
  const pause = () => { if (phase !== "playing") return; audioEl.current?.pause(); if (hasSpeech()) speechSynthesis.pause(); setPhase("paused"); };
  const go = (i: number) => begin(Math.max(0, Math.min(lesson.steps.length - 1, i)));
  const toggleMute = () => { const m = !mute; setMute(m); if (m) stopVoice(); };

  const choose = (id: string) => {
    if (!cur.check || phase !== "check") return;
    const o = cur.check.options.find((x) => x.id === id)!;
    stopVoice(); setPicked(id);
    const pick = (list: typeof phrases.praise) => (list && list.length ? list[Math.floor(Math.random() * list.length)] : undefined);
    const sayPhrase = (ph: ReturnType<typeof pick>, then: () => void) => { if (!ph) return then(); say(ph.audio?.[narrationLang] ?? ph.audio?.en, s.name(ph.text), then); };
    if (o.correct) { setPhase("feedback"); setWrongNote(null); sayPhrase(pick(phrases.praise), () => sayInMode(cur.checkAudio?.explanation, cur.check!.explanation)); }
    else { setWrongNote(o.whyWrong?.[narrationLang] ?? s.name(o.whyWrong ?? { en: "" })); sayPhrase(pick(phrases.tryAgain), () => say(undefined, o.whyWrong?.[narrationLang] ?? o.whyWrong?.en)); }
  };
  const proceed = () => { stopVoice(); if (step + 1 >= lesson.steps.length) setPhase("done"); else begin(step + 1); };

  useEffect(() => { // keyboard: space plays or pauses
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("button, select, input, textarea, a")) return;
      if (e.key === " ") { e.preventDefault(); if (R.current.phase === "playing") pause(); else play(); }
      if (e.key === "ArrowRight") go(R.current.step + 1);
      if (e.key === "ArrowLeft") go(R.current.step - 1);
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });

  const shownT = phase === "idle" ? 0 : Math.min(t, durMs);
  const samplePoster = related && vp.animations ? lesson.steps.findIndex((item) => item.id === "v-mg-intro") : -1;
  const scene = useMemo(() => {
    if (phase === "idle" && samplePoster >= 0) {
      return sceneAt(lesson, samplePoster, 4000, { durMs: 4000, instant: true });
    }
    return sceneAt(lesson, step, phase === "idle" ? 0 : shownT, { durMs, words, instant, lang: narrationLang });
  }, [lesson, step, shownT, durMs, words, instant, phase, samplePoster, narrationLang]);
  const tokens = text.split(/\s+/);
  const wordsMatch = !!words && words.length === tokens.length;
  const playing = phase === "playing", started = phase !== "idle";
  useEffect(() => {
    if (phase !== "done" || !lesson.topicId) return;
    const progress = getProgress(lesson.topicId);
    if (!progress?.done) saveProgress(lesson.topicId, { step: progress?.step ?? 0, total: progress?.total ?? 1, done: true });
  }, [phase, lesson.topicId]);
  const speaking = (playing && !mute) || talking;
  useEffect(() => {
    setClassroomAudioPlaying(playing || talking);
    return () => setClassroomAudioPlaying(false);
  }, [playing, talking]);
  const [, routeBoard = "", routeCls = "", routeSubject = "", routeChapter = ""] = topicHref.split("/");
  const chapterHref = topicHref.split("/").slice(0, -1).join("/");
  const quickJumps = useMemo<HelpQuickJump[]>(() => {
    const ta = lang === "ta";
    const items: HelpQuickJump[] = [
      { id: "topics", href: chapterHref, icon: "📚", label: ui("topics", lang) },
    ];
    if (s.get("feature.practice") === true) {
      items.push({ id: "practice", href: `${topicHref}/practice`, icon: "✏️", label: ta ? "பயிற்சியைத் தொடங்கு" : "Start practice" });
      if (s.get("feature.exams") === true) {
        items.push({ id: "exam", href: `/exam/${routeBoard}/${routeCls}/${routeSubject}/${routeChapter}`, icon: "📝", label: ui("chapterTest", lang) });
      }
      if (s.get("feature.worksheets") === true) {
        items.push({ id: "worksheet", href: `/worksheet/${routeBoard}/${routeCls}/${routeSubject}/${routeChapter}`, icon: "📄", label: ui("worksheetWord", lang) });
      }
      if (s.get("feature.games") === true && (s.get("games.quickfire") === true || s.get("games.survival") === true)) {
        const mode = s.get("games.quickfire") === true ? "quickfire" : "survival";
        items.push({ id: "games", href: `/play/${mode}/${routeBoard}/${routeCls}/${routeSubject}/${routeChapter}`, icon: "🎮", label: ui("gamesWord", lang) });
      }
    }
    if (nextHref) {
      items.push({ id: "next", href: nextHref, icon: "➡️", label: nextLabel ? `${ui("nextTopic", lang)}: ${nextLabel}` : (ta ? "அடுத்த பாடம்" : "Next lesson") });
    }
    return items;
  }, [topicHref, chapterHref, lang, nextHref, nextLabel, routeBoard, routeChapter, routeCls, routeSubject, s]);
  usePageTour({ pageType: "lesson", tourActive: phase === "idle", autoOnEntry: false, quickJumps });
  const sections = lesson.steps.reduce<{ name: string; first: number }[]>((acc, st, i) => { const n = st.section ?? ""; if (n && acc[acc.length - 1]?.name !== n) acc.push({ name: n, first: i }); return acc; }, []);
  const curSection = lesson.steps[step]?.section;
  const notes = useNotebook(), noteOn = s.get("notebook.enabled") === true;
  const noteId = ("cr:" + topicHref.replace(/^\//, "").replace(/\//g, "-")).slice(0, 60), noteSaved = !!notes[noteId], subjectSlug = topicHref.split("/")[3] ?? "";
  const resume = s.get("classroom.resume") === true, saveKey = `ss.class.${profile}.${topicHref}`;
  const [seen, setSeen] = useState<{ last: number; done: string[] }>(() => { try { return JSON.parse(localStorage.getItem(saveKey) ?? "") as { last: number; done: string[] }; } catch { return { last: 0, done: [] }; } });
  useEffect(() => {
    if (!resume || !started) return;
    const idx = sections.findIndex((x) => x.name === curSection);
    const done = [...seen.done]; const prev = idx > 0 ? sections[idx - 1]!.name : ""; if (prev && !done.includes(prev)) done.push(prev);
    if (done.length === seen.done.length && seen.last === step) return;
    const next = { last: step, done }; setSeen(next); try { localStorage.setItem(saveKey, JSON.stringify(next)); } catch { /* storage may be blocked */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, resume, started]);
  const nextPart = sections.find((x) => x.first > step);
  const savedSection = lesson.steps[seen.last]?.section;
  const locate = (at: number) => Math.max(0, timeIndex(timeline.starts, at, start => start));
  const seek = (at: number) => {
    const i = locate(at);
    setClock(at / 1000);
    begin(i, Math.max(0, Math.min(at, (timeline.starts[i + 1] ?? timeline.total) - 1) - timeline.starts[i]!), phase === "playing" || phase === "gap");
  };

  return (
    <div className="paper classroom" ref={frame} data-sample={related ? "true" : undefined}>
      <p className="small"><Link href={back}>{backLabel ?? `← ${L("backToTopic")}`}</Link>{noteOn && <> <button type="button" className="link heart" aria-pressed={noteSaved} onClick={() => toggleNote({ id: noteId, href: `/classroom${topicHref}`, title: lesson.title, subject: { en: subjectSlug.replace(/-/g, " ") } })}><span aria-hidden="true">{noteSaved ? "❤️" : "🤍"}</span> {noteSaved ? L("nbSaved") : L("nbSave")}</button></>}</p>
      <div className="lesson-title-row no-print">
        <h1>{s.name(related ? sample.title : lesson.title)}</h1>
        {hasTextbook && s.get("classroom.model3.enabled") !== false && !related && onSwitchTextbook && (
          <div data-playback-tour="model" className="m3-mode-switch" role="group" aria-label="Lesson teaching mode">
            <button type="button" className="m3-mode-btn active" aria-current="true">📚 Foundation</button>
            <button type="button" className="m3-mode-btn" onClick={() => { stopVoice(); onSwitchTextbook(); }}>📖 Model 2.0 · Textbook</button>
          </div>
        )}
        {!related && s.get("feature.practice") === true && (
          <nav className="lesson-tabs" aria-label="Lesson modes">
            {([
              ["lesson", "🖍️ Chalkboard", true],
              ["practice", "📝 Practice", true],
              ["worksheet", "📄 Worksheet", s.get("feature.worksheets") === true],
              ["exam", "🏆 Chapter Test", s.get("feature.exams") === true],
            ] as const).filter((x) => x[2]).map(([id, label]) => (
              <button key={id} type="button" className={`lesson-tab${tab === id ? " active" : ""}`} aria-current={tab === id ? "page" : undefined}
                onClick={() => { if (id !== "lesson") { stopVoice(); setPhase((p) => (p === "playing" ? "paused" : p)); } setTab(id); }}>{label}</button>
            ))}
          </nav>
        )}
      </div>
      {hasTextbook && s.get("classroom.model3.enabled") !== false && !related && onSwitchTextbook && (
        <LessonModeGuide
          activeModel="1"
          hasModel1
          hasModel2
          tamil={s.lang === "ta"}
          onSelectModel1={() => {}}
          onSelectModel2={() => { stopVoice(); onSwitchTextbook(); }}
        />
      )}
      {tab !== "lesson" ? (
        <LessonAssessments tab={tab} board={lesson.board} cls={lesson.classLevel} subject={lesson.subject} chapter={lesson.chapter} topic={lesson.topic} />
      ) : (
        <>
      {related && <p className="sample-intro">{lang === "ta" ? "காந்தம் எதை ஈர்க்கும்? பலகையில் பார்த்து, விடையைச் சோதித்துப் பாருங்கள்." : "What will a magnet pick up? Watch the board, make a prediction and check your answer."}</p>}
      {sections.length > 1 && (
        <nav className="class-rail" aria-label={L("classroomParts")}>
          {sections.map((x) => <button type="button" key={x.first} className={x.name === curSection ? "on" : undefined} aria-current={x.name === curSection ? "step" : undefined} onClick={() => go(x.first)}>{resume && seen.done.includes(x.name) ? "✓ " : ""}{x.name}</button>)}
          {resume && nextPart && started && <button type="button" className="next-part" onClick={() => go(nextPart.first)}>{L("classroomNextPart")}</button>}
        </nav>
      )}
      {resume && !started && seen.last > 0 && savedSection && <p><button type="button" className="btn" onClick={() => go(seen.last)}>{L("classroomResumeAt")}{savedSection}</button></p>}
      <div className={`class-room${cur.check && (phase === "check" || phase === "feedback") ? " has-check" : ""}`}>
        {cur.check && (phase === "check" || phase === "feedback") && (
        <section className="class-check" aria-label={L("classroomQuestion")}>
          <h2>{L("classroomQuestion")}</h2>
          <p><b>{cur.check.stem[narrationLang] ?? s.name(cur.check.stem)}</b></p>
          {langMode === "ta-en" && cur.check.stem.ta && <p className="class-sub muted">{cur.check.stem.en}</p>}
          {langMode === "hi-en" && cur.check.stem.hi && <p className="class-sub muted">{cur.check.stem.en}</p>}
          <ul className="options">
            {cur.check.options.map((o) => {
              const right = phase === "feedback" && o.correct, bad = picked === o.id && !o.correct;
              const optText = o.text[narrationLang] ?? s.name(o.text);
              const optLabel = langMode === "ta-en" && o.text.ta && o.text.ta !== o.text.en ? `${o.text.ta} — ${o.text.en}` : langMode === "hi-en" && o.text.hi && o.text.hi !== o.text.en ? `${o.text.hi} — ${o.text.en}` : optText;
              return <li key={o.id}><button type="button" className={`option${right ? " right" : ""}${bad ? " wrong" : ""}`} disabled={phase === "feedback"} onClick={() => choose(o.id)}>{optLabel}</button></li>;
            })}
          </ul>
          {wrongNote && <p className="notice" role="alert">{L("classroomTryAgain")} {wrongNote}</p>}
          {phase === "feedback" && (<div role="status"><p className="good"><b>{L("classroomCorrect")}</b> {cur.check.explanation[narrationLang] ?? s.name(cur.check.explanation)}</p>
            {langMode === "ta-en" && cur.check.explanation.ta && <p className="class-sub muted">{cur.check.explanation.en}</p>}
            {langMode === "hi-en" && cur.check.explanation.hi && <p className="class-sub muted">{cur.check.explanation.en}</p>}
            <button type="button" className="btn" onClick={proceed}>{step + 1 >= lesson.steps.length ? L("finish") : L("classroomContinue")}</button></div>)}
        </section>
      )}

        <div className="class-stage" data-tour="lesson-stage">
          <ClassBoard quiet={!!cur.check && (phase === "check" || phase === "feedback")} objects={lesson.objects} scene={scene} style={darkBoard ? "chalk" : "white"} show3d={show3d} clock={vp.motion ? clock * vp.speed : 2} visuals={{ pictures: vp.pictures, credits: vp.credits }} yaw={yaw} onYaw={(d) => setYaw((y) => y + d)} label={s.name(related ? sample.title : lesson.title)} />
          {phase === "idle" && (
            <div className="class-start-wrap">
              <button type="button" className="class-start" onClick={play}><span aria-hidden>▶</span> {L("classroomStart")}</button>
              {hasTextbook && s.get("classroom.model3.enabled") !== false && !related && onSwitchTextbook && (
                <div data-playback-tour="model" className="m3-mode-switch" role="group" aria-label="Choose teaching mode before starting">
                  <button type="button" className="m3-mode-btn active" aria-current="true">📚 Foundation</button>
                  <button type="button" className="m3-mode-btn" onClick={() => { stopVoice(); onSwitchTextbook(); }}>📖 Model 2.0 · Textbook</button>
                </div>
              )}
            </div>
          )}
          {phase === "done" && (
            <LessonCompletionHub
              mode="classroom"
              topicId={lesson.topicId}
              topicHref={topicHref}
              chapterHref={chapterHref}
              nextHref={nextHref}
              nextLabel={nextLabel}
              heading={L("classroomDone")}
              onReplay={() => begin(0)}
            />
          )}
        </div>
        {captions && (
          <aside className={`class-subs${speaking ? " speaking" : ""}`} aria-label={L("classroomSubtitles")} aria-live="off">
            {started && !mute && !rec && !browserVoice && <p className="class-caption small" role="note">{L("classroomNoRecording")}</p>}
            {started ? (<>
              <p className={narrationLang === "ta" ? "class-caption ta" : "class-caption"} lang={narrationLang}>{tokens.map((w, i) => <span key={i} className={wordsMatch && i === wordIdx ? "on" : undefined}>{w} </span>)}</p>
              {secondaryLang && cur.narration[secondaryLang] && cur.narration[secondaryLang] !== text && (
                <p className={secondaryLang === "ta" ? "class-caption ta" : "class-caption"} lang={secondaryLang}>{cur.narration[secondaryLang]}</p>
              )}
              {!secondaryLang && related && lang === "ta" && cur.narration.ta && <p className="class-caption ta" lang="ta">{cur.narration.ta}</p>}
            </>) : <p className="class-caption small">{L("classroomSubtitlesHint")}</p>}
          </aside>
        )}
      </div>

      <Timeline value={phase === "done" ? timeline.total : timeline.starts[step]! + shownT} max={timeline.total}
        describe={at => `${lesson.steps[locate(at)]?.section ?? L("stepOf") + " " + (locate(at) + 1)} · ${timelineTime(at)} / ${timelineTime(timeline.total)}`}
        onSeek={seek} />
      <div className="class-controls" role="group" aria-label={L("classroomControls")} data-tour="lesson-controls">
        {playing ? <button type="button" className="btn" onClick={pause}>⏸ {L("classroomPause")}</button> : <button type="button" className="btn" data-playback-tour="play" onClick={play} disabled={phase === "check" || phase === "feedback"}>▶ {started ? L("classroomResume") : L("classroomStart")}</button>}
        <button type="button" className="btn ghost" onClick={() => begin(step)} disabled={!started}>↺ {L("classroomReplay")}</button>
        <button type="button" className="btn ghost" onClick={() => go(step - 1)} disabled={!started || step === 0}>← {L("back")}</button>
        <button type="button" className="btn ghost" onClick={() => go(step + 1)} disabled={!started || step + 1 >= lesson.steps.length}>{L("next")} →</button>
        <button type="button" className="btn ghost" onClick={() => go(0)} disabled={!started}>⟲ {L("classroomRestart")}</button>
        <label className="class-rate">{L("classroomSpeed")}
          <select data-playback-tour="speed" value={rate} onChange={(e) => {
            const nextRate = Number(e.target.value);
            const restartSpeech = !speechDone.current && !audioEl.current;
            R.current.rate = nextRate;
            setRate(nextRate);
            setRateSaved(false);
            if (audioEl.current) audioEl.current.playbackRate = nextRate;
            else if (restartSpeech && playing) begin(step);
            else if (restartSpeech) stopVoice();
          }}>
            <option value={0.7}>0.7×</option><option value={0.8}>0.8×</option><option value={0.85}>0.85×</option><option value={0.9}>0.9×</option><option value={1}>1×</option><option value={1.1}>1.1×</option><option value={1.25}>1.25×</option><option value={1.5}>1.5×</option>
          </select>
        </label>
        {!malarPilot && <button type="button" className="btn ghost" onClick={() => { store.set("ss_class_speed", String(rate)); setRateSaved(true); }}>{rateSaved ? "✓ Default speed" : "Set default"}</button>}
        <button type="button" className="btn ghost" data-playback-tour="theme" onClick={() => setDarkBoard((d) => !d)}>{darkBoard ? "☀️ Light board" : "🌙 Dark board"}</button>
        <label className="class-rate">{L("classroomLanguage")}
          <select value={langMode} onChange={(e) => setLangMode(e.target.value as ClassLangMode)}>
            {isHindiLesson ? (
              <>
                <option value="hi-en">हिन्दी → English</option>
                <option value="hi">हिन्दी</option>
                <option value="en">English</option>
              </>
            ) : (
              <>
                <option value="ta-en">தமிழ் → English</option>
                <option value="ta">தமிழ்</option>
                <option value="both">English + தமிழ்</option>
                <option value="en">English</option>
              </>
            )}
          </select>
        </label>
        {malarPilot && <span className="class-rate">Teacher · Malar</span>}
        {!related && s.get("classroom.voicePicker") === true && (
          <label className="class-rate">{L("classroomTeacher")}
            <select data-playback-tour="teacher" value={pickable.some(v => v.id === voice && recordedVoices.includes(v.id)) ? voice : ""} onChange={(e) => { stopVoice(); setPhase((p) => (p === "playing" ? "paused" : p)); onVoice(e.target.value); }}>
              <option value="">{recordedVoices.length ? L("classroomVoiceAuto") : L("classroomVoicePending")}</option>
              {pickable.map(v => <option key={v.id} value={v.id} disabled={!recordedVoices.includes(v.id)}>{v.label}</option>)}
            </select>
          </label>
        )}
      </div>
      <div className="class-sub-controls">
        <button type="button" className="btn ghost" aria-pressed={mute} onClick={toggleMute}>{mute ? "🔇" : "🔊"} {mute ? L("classroomVoiceOff") : L("classroomVoiceOn")}</button>
        <ReportProblem kind="lesson" about={back} where="onLessons" />
      </div>
      {related && <p className="actions"><Link className="btn ghost" href={related}>{lang === "ta" ? "காந்தங்கள் பற்றிய பிற பாடங்கள்" : "Explore more lessons about magnets"} →</Link></p>}
      <p className="small class-count" aria-live="polite">{L("stepOf")} {step + 1} {L("ofWord")} {lesson.steps.length}{show3d ? ` · ${L("classroomDrag")}` : ""}</p>
        </>
      )}

    </div>
  );
}
