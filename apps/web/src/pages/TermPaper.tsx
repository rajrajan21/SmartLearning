import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "wouter";
import { PublicQuestion } from "@studysmart/shared";
import { useSettings } from "../lib/settings";
import { useAccount } from "../lib/account";
import { ui } from "../lib/i18n";
import { useBoard, useRetry, type Load } from "../lib/curriculum";
import { shuffled } from "../lib/practice";
import { chooseQuestions } from "../lib/paperSelection";
import { publicResource, readPublicJson } from "../lib/publicResource";
import { ErrorBox, Loading, NotFound } from "../components/bits";
import "../components/hubLayout.css";

type Term = "quarterly" | "halfyearly" | "annual";
const TERMS: { key: Term; label: "termQuarterly" | "termHalfYearly" | "termAnnual" }[] = [
  { key: "quarterly", label: "termQuarterly" },
  { key: "halfyearly", label: "termHalfYearly" },
  { key: "annual", label: "termAnnual" },
];
const objective = (q: PublicQuestion) => q.type === "mcq" || q.type === "true_false" || q.type === "multi" || q.type === "match" || q.type === "order";
const pools = publicResource<PublicQuestion[]>();
const empty: PublicQuestion[] = [];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9.\-]/g, "").trim();

function logScoresheet(entry: { kind: string; title: string; marks: number; total: number; answered: number; questions: number; peekedBeforeSubmit: boolean; answeredBeforePeek: number; at: string }) {
  try {
    const raw = localStorage.getItem("ss_paper_scoresheets");
    const list = raw ? (JSON.parse(raw) as unknown[]) : [];
    localStorage.setItem("ss_paper_scoresheets", JSON.stringify([entry, ...list].slice(0, 40)));
  } catch { /* storage off */ }
}

/** The chapters a term covers: the first share of the book, at least one chapter. */
export const termChapters = <T,>(chapters: T[], percent: number): T[] => chapters.slice(0, Math.max(1, Math.round((chapters.length * percent) / 100)));

/** Interactive & printable practice paper for a term, with editable answers, auto-scoring, and Answer Key peek tracking. */
export function TermPaperPage() {
  const s = useSettings();
  const { lang } = s;
  const acct = useAccount();
  const { board = "", cls = "", subject = "" } = useParams<{ board: string; cls: string; subject: string }>();
  const [attempt, retry] = useRetry();
  const tree = useBoard(board, attempt);
  const [term, setTerm] = useState<Term>("quarterly");
  const [result, setResult] = useState<{ url: string; attempt: number; state: Load<PublicQuestion[]> }>();
  const [reroll, setReroll] = useState(0);
  const [answers, setAnswers] = useState<{ paper: string; key: Record<string, { en: string; ta?: string }> } | null>(null);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [confirmPeek, setConfirmPeek] = useState(false);
  const [peekInfo, setPeekInfo] = useState<{ peeked: boolean; answeredAtPeek: number }>({ peeked: false, answeredAtPeek: 0 });
  const [grading, setGrading] = useState(false);

  const on = s.get("terms.enabled") === true && s.get("feature.practice") === true;
  const sub = tree.status === "ready" ? tree.data.classes.find((c) => String(c.classLevel) === cls)?.subjects.find((x) => x.slug === subject) : undefined;
  const pct = s.get<number>(`terms.${term}.percent`);
  const chapters = useMemo(() => (sub ? termChapters(sub.chapters, pct) : []), [sub, pct]);
  const url = chapters.length ? `/api/v1/practice/terms/${board}/${cls}/${subject}?chapters=${encodeURIComponent(chapters.map(ch => ch.slug).join(","))}` : "";

  useEffect(() => {
    if (!on || !url) return;
    let alive = true;
    pools.read(url, () => readPublicJson<{ questions: unknown }>(url).then(data => PublicQuestion.array().parse(data.questions)), attempt > 0)
      .then(data => { if (alive) setResult({ url, attempt, state: { status: "ready", data } }); })
      .catch(() => { if (alive) setResult({ url, attempt, state: { status: "error" } }); });
    return () => { alive = false; };
  }, [on, url, attempt]);

  const cached = url ? pools.peek(url) : empty;
  const pool: Load<PublicQuestion[]> = result?.url === url && result.attempt === attempt ? result.state : cached ? { status: "ready", data: cached } : { status: "loading" };
  const all = pool.status === "ready" ? pool.data : empty;
  const n = s.get<number>("terms.questionCount");
  const paper = useMemo(() => {
    const pick = chooseQuestions(all, n, true);
    return [...pick.filter(objective), ...pick.filter(q => !objective(q))];
  }, [all, n, reroll, term]);
  const paperId = paper.map(q => q.id).join(",");
  const key = answers?.paper === paperId ? answers.key : null;

  const resetAttempt = () => {
    setAnswers(null);
    setDrafts({});
    setSubmitted(false);
    setConfirmPeek(false);
    setPeekInfo({ peeked: false, answeredAtPeek: 0 });
  };

  const fetchKey = async (): Promise<Record<string, { en: string; ta?: string }> | null> => {
    if (key) return key;
    const r = await fetch("/api/v1/practice/answer-key", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ids: paper.map((q) => q.id) }) });
    if (!r.ok) return null;
    const d = (await r.json()) as { answers: { id: string; answer: { en: string; ta?: string } }[] };
    const map = Object.fromEntries(d.answers.map(a => [a.id, a.answer]));
    setAnswers({ paper: paperId, key: map });
    return map;
  };

  const answeredCount = paper.filter((q) => (drafts[q.id] ?? "").trim().length > 0).length;

  const interactiveTerm = s.get("papers.term.interactive") !== false;
  const confirmPopupOn = s.get("papers.answerKey.confirmPopup") !== false;
  const trackPeekOn = s.get("papers.answerKey.trackEarlyPeek") !== false;
  const confirmMsg = String(s.get<string>("papers.answerKey.confirmMessage") || "Have you tried answering the questions on your own first? Opening the answer key before submitting will be recorded on your scoresheet for your parents to see.");

  const requestShowKey = () => {
    if (key) { setAnswers(null); return; }
    if (submitted || !confirmPopupOn) {
      if (!submitted && trackPeekOn && !peekInfo.peeked) setPeekInfo({ peeked: true, answeredAtPeek: answeredCount });
      void fetchKey();
      return;
    }
    setConfirmPeek(true);
  };

  const confirmShowKey = async () => {
    setConfirmPeek(false);
    if (!submitted && trackPeekOn && !peekInfo.peeked) {
      setPeekInfo({ peeked: true, answeredAtPeek: answeredCount });
    }
    await fetchKey();
  };

  if (!on) return <NotFound />;
  if (tree.status === "loading") return <Loading />;
  if (tree.status === "error") return <ErrorBox onRetry={retry} />;
  if (!sub) return <NotFound />;

  const mo = s.get<number>("exams.paper.marksObjective"), mw = s.get<number>("exams.paper.marksWritten");
  const marksOf = (q: PublicQuestion) => (objective(q) ? mo : mw);
  const total = paper.reduce((t, q) => t + marksOf(q), 0);

  const isCorrect = (q: PublicQuestion, keyMap: Record<string, { en: string; ta?: string }> | null): boolean | null => {
    if (!keyMap?.[q.id]) return null;
    const raw = (drafts[q.id] ?? "").trim();
    if (!raw) return false;
    const expected = s.name(keyMap[q.id]!);
    if (q.type === "mcq") {
      const pickedOpt = q.options.find((o) => o.id === raw);
      const pickedText = pickedOpt ? s.name(pickedOpt.text) : raw;
      return norm(pickedText) === norm(expected) || norm(raw) === norm(expected);
    }
    if (q.type === "true_false") {
      return norm(raw) === norm(expected);
    }
    const nRaw = norm(raw), nExp = norm(expected);
    return nRaw === nExp || (nRaw.length >= 3 && (nExp.includes(nRaw) || nRaw.includes(nExp)));
  };

  const submitPaper = async () => {
    setGrading(true);
    const map = await fetchKey();
    setSubmitted(true);
    setGrading(false);
    if (map) {
      const earned = paper.reduce((acc, q) => acc + (isCorrect(q, map) ? marksOf(q) : 0), 0);
      logScoresheet({
        kind: "term-paper",
        title: `${ui(TERMS.find((t) => t.key === term)!.label, lang)}: ${s.name(sub.name)} (Class ${cls})`,
        marks: earned,
        total,
        answered: answeredCount,
        questions: paper.length,
        peekedBeforeSubmit: peekInfo.peeked,
        answeredBeforePeek: peekInfo.answeredAtPeek,
        at: new Date().toISOString(),
      });
    }
  };

  const earnedMarks = submitted && key ? paper.reduce((acc, q) => acc + (isCorrect(q, key) ? marksOf(q) : 0), 0) : 0;
  const pctScore = total > 0 ? Math.round((earnedMarks / total) * 100) : 0;

  return (
    <div className="paper worksheet">
      <div className="actions noprint">
        {TERMS.map((t) => (
          <button key={t.key} type="button" className={`btn ghost${term === t.key ? " on" : ""}`} aria-pressed={term === t.key} onClick={() => { setTerm(t.key); resetAttempt(); }}>
            {ui(t.label, lang)}
          </button>
        ))}
      </div>
      <h1>{ui(TERMS.find((t) => t.key === term)!.label, lang)}: {s.name(sub.name)}</h1>
      <p className="small noprint">{ui("termIntro", lang)}</p>
      <p className="small">{ui("termChapters", lang)}: {chapters.map((c) => s.name(c.name)).join(", ")}</p>
      {pool.status === "loading" && <Loading />}
      {pool.status === "error" && <ErrorBox onRetry={retry} />}
      {pool.status === "ready" && paper.length < 4 && <p className="soon-note">{ui("termNoQuestions", lang)}</p>}
      {pool.status === "ready" && paper.length >= 4 && (
        <>
          <div className="actions noprint">
            {interactiveTerm && (
              <button type="button" className="btn" disabled={grading} onClick={() => void submitPaper()}>
                {grading ? "Checking…" : submitted ? "✓ Re-check Answers" : `✓ Submit & Check Answers (${answeredCount}/${paper.length})`}
              </button>
            )}
            <button type="button" className="btn ghost" onClick={() => window.print()}>{ui("printWorksheet", lang)}</button>
            <button type="button" className="btn ghost" onClick={() => { setReroll(value => value + 1); resetAttempt(); }}>{ui("termNew", lang)}</button>
            {acct.me && (
              <button type="button" className="btn ghost" onClick={requestShowKey}>
                {key ? ui("hideKey", lang) : ui("showKey", lang)}
              </button>
            )}
            <Link className="btn ghost" href={`/${board}/${cls}/${subject}`}>{ui("backToChapter", lang)}</Link>
          </div>

          {submitted && (
            <section className="ak-scoresheet" role="status" aria-live="polite">
              <div className="ak-scoresheet-head">
                <strong>📊 Scoresheet: {earnedMarks} / {total} marks ({pctScore}%) · {answeredCount} of {paper.length} answered</strong>
                {peekInfo.peeked ? (
                  <span className="ak-badge-peek">⚠️ Answer Key viewed before submitting ({peekInfo.answeredAtPeek}/{paper.length} answered before peeking)</span>
                ) : (
                  <span className="ak-badge-ok">✓ Completed before viewing Answer Key</span>
                )}
              </div>
              <p className="small" style={{ margin: 0 }}>
                {peekInfo.peeked
                  ? "Recorded on scoresheet for parents: student opened the Answer Key before completing all answers."
                  : "Great honesty! Review the green and red answers below to strengthen any missed questions."}
              </p>
            </section>
          )}

          {!submitted && peekInfo.peeked && (
            <p className="ak-badge-peek" role="status" style={{ display: "inline-block", margin: ".4rem 0" }}>
              ⚠️ Answer Key opened before submitting ({peekInfo.answeredAtPeek}/{paper.length} answered before peeking) — this will appear on your scoresheet.
            </p>
          )}

          <p className="sheet-lines"><span>{ui("paperClass", lang)} {cls}</span><span>{ui("paperMarks", lang)}: {total}</span><span>{ui("paperTime", lang)}: {s.get<number>("terms.minutes")} {ui("paperMin", lang)}</span></p>
          {s.get("worksheets.nameLine") === true && <p className="sheet-lines"><span>{ui("nameLine", lang)}: ____________________</span><span>{ui("dateLine", lang)}: ____________</span></p>}
          <p className="small">{s.get<string>("exams.paper.instructions")}</p>
          <ol className="sheet">
            {paper.map((q, qi) => {
              const ok = submitted ? isCorrect(q, key) : null;
              const val = drafts[q.id] ?? "";
              return (
                <li key={q.id}>
                  {(qi === 0 || objective(q) !== objective(paper[qi - 1]!)) && <p className="sheet-sec"><b>{objective(q) ? ui("paperSecA", lang) : ui("paperSecB", lang)}</b></p>}
                  {q.passage && <blockquote className="q-passage">{s.name(q.passage)}</blockquote>}
                  <p className="problem">
                    {s.name(q.stem)} [{marksOf(q)}]
                    {ok === true && <span style={{ color: "#15803d", fontWeight: 700 }}> ✓ +{marksOf(q)}</span>}
                    {ok === false && <span style={{ color: "#b91c1c", fontWeight: 700 }}> ✗ 0/{marksOf(q)}</span>}
                  </p>

                  {q.type === "mcq" && (
                    <div className="sheet-opts" role="radiogroup" aria-label={s.name(q.stem)}>
                      {q.options.map((o) => {
                        const selected = val === o.id;
                        const clsName = `tp-opt${submitted && selected ? (ok ? " correct" : " wrong") : ""}`;
                        return (
                          <label key={o.id} className={clsName}>
                            <input type="radio" name={`tp-${q.id}`} checked={selected} onChange={() => setDrafts((d) => ({ ...d, [q.id]: o.id }))} />
                            <span>{s.name(o.text)}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}

                  {q.type === "multi" && (
                    <div className="sheet-opts">
                      {q.options.map((o) => {
                        const picks = val ? val.split(",") : [];
                        const checked = picks.includes(o.id);
                        return (
                          <label key={o.id} className="tp-opt">
                            <input type="checkbox" checked={checked} onChange={() => {
                              const next = checked ? picks.filter((x) => x !== o.id) : [...picks, o.id];
                              setDrafts((d) => ({ ...d, [q.id]: next.join(",") }));
                            }} />
                            <span>{s.name(o.text)}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}

                  {q.type === "true_false" && (
                    <div className="sheet-opts" style={{ display: "flex", gap: ".6rem", flexWrap: "wrap" }}>
                      {([["True", ui("trueWord", lang)], ["False", ui("falseWord", lang)]] as const).map(([v, label]) => (
                        <label key={v} className={`tp-opt${submitted && val === v ? (ok ? " correct" : " wrong") : ""}`}>
                          <input type="radio" name={`tp-${q.id}`} checked={val === v} onChange={() => setDrafts((d) => ({ ...d, [q.id]: v }))} />
                          <span>{label}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {q.type === "order" && (
                    <>
                      <ul className="sheet-opts">{shuffled(q.items).map((i) => <li key={i.id}>▫ {s.name(i.text)}</li>)}</ul>
                      <input type="text" className="tp-input noprint" value={val} placeholder="Type the correct order..." onChange={(e) => setDrafts((d) => ({ ...d, [q.id]: e.target.value }))} />
                    </>
                  )}

                  {q.type === "match" && (
                    <>
                      <div className="sheet-match"><ul>{q.lefts.map((l) => <li key={l.id}>{s.name(l.text)} → ______</li>)}</ul><ul>{q.rights.map((r, i) => <li key={r.id}>{String.fromCharCode(97 + i)}. {s.name(r.text)}</li>)}</ul></div>
                      <input type="text" className="tp-input noprint" value={val} placeholder="Enter your matches (e.g. 1-b, 2-a)..." onChange={(e) => setDrafts((d) => ({ ...d, [q.id]: e.target.value }))} />
                    </>
                  )}

                  {q.type === "long" && (
                    <textarea rows={3} className="tp-input" value={val} placeholder="Write your 2-line answer here..." onChange={(e) => setDrafts((d) => ({ ...d, [q.id]: e.target.value }))} />
                  )}

                  {(q.type === "number" || q.type === "short") && (
                    <input type="text" className="tp-input" value={val} placeholder="Type your answer here..." onChange={(e) => setDrafts((d) => ({ ...d, [q.id]: e.target.value }))} />
                  )}

                  {key?.[q.id] && <p className="key-line"><b>{ui("rightAnswerIs", lang)}:</b> {s.name(key[q.id]!)}</p>}
                </li>
              );
            })}
          </ol>

          {interactiveTerm && (
            <div className="actions noprint" style={{ marginTop: "1rem" }}>
              <button type="button" className="btn" disabled={grading} onClick={() => void submitPaper()}>
                {grading ? "Checking…" : submitted ? "✓ Re-check Answers" : `✓ Submit & Check Answers (${answeredCount}/${paper.length})`}
              </button>
            </div>
          )}
          <p className="small sheet-foot">{s.name(s.get("worksheets.footer"))}</p>
        </>
      )}

      {confirmPeek && (
        <div className="ak-modal-bg" role="dialog" aria-modal="true" aria-labelledby="ak-confirm-title">
          <div className="ak-modal">
            <h3 id="ak-confirm-title">⚠️ View Answer Key before finishing?</h3>
            <p>You have answered <b>{answeredCount} of {paper.length}</b> questions so far.</p>
            <p>{confirmMsg}</p>
            <div className="actions">
              <button type="button" className="btn" onClick={() => setConfirmPeek(false)}>Keep Answering</button>
              <button type="button" className="btn ghost" onClick={() => void confirmShowKey()}>Yes, Show Answer Key</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
