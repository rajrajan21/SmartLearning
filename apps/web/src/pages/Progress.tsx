import { useActiveBoard } from "../lib/activeBoard";
import { useState, type CSSProperties } from "react";
import { Link } from "wouter";
import { chapterPct, type Mastery, type MasteryLevel } from "@studysmart/shared";
import { useSettings } from "../lib/settings";
import { ui, type UiKey } from "../lib/i18n";
import { useBoard, useRetry } from "../lib/curriculum";
import { useMastery } from "../lib/mastery";
import { useDueCount } from "../lib/revision";
import { useAllProgress } from "../lib/progress";
import { useAllResults } from "../lib/practice";
import { totalStars } from "../lib/streak";
import { levelOf as rewardLevelOf } from "../lib/tier2";
import { ErrorBox, Loading, NotFound } from "../components/bits";
import { MasteryBar } from "../components/Tier1";
import { Badges, LevelCard, NextSuggestion, WeekCalendar } from "../components/RewardsPanel";
import "./progress.css";

export const LEVEL_KEY: Record<MasteryLevel, UiKey> = { new: "lvlNew", learning: "lvlLearning", practising: "lvlPractising", strong: "lvlStrong", mastered: "lvlMastered" };
export function MasteryTag({ m }: { m: Mastery }) {
  const s = useSettings();
  return <span className={`mtag m-${m.level}`}>{ui(LEVEL_KEY[m.level], s.lang)}</span>;
}

export function ProgressPage() {
  const s = useSettings();
  const { lang } = s;
  const ta = lang === "ta";
  const board = useActiveBoard();
  const [attempt, retry] = useRetry();
  const state = useBoard(board, attempt);
  const of = useMastery(true);
  const due = useDueCount();
  const allProgress = useAllProgress();
  const allResults = useAllResults();
  const open = s.openClasses(board);
  const [tab, setTab] = useState<number | null>(null);
  if (s.get("feature.mastery") !== true || s.get("mastery.progressPage") !== true) return <NotFound />;

  const lessonsDone = Object.values(allProgress).filter((p) => p.done).length;
  const stars = totalStars(allResults as never);
  const lv = rewardLevelOf(lessonsDone, stars);
  const showLevel = s.get("rewards.level.show") === true;
  const showCert = s.get("rewards.certificate.show") === true;
  const showNext = s.get("progress.nextSuggestion.show") === true && state.status === "ready";
  const showRevise = s.get("mastery.revision.enabled") === true && due > 0;

  const allClasses = state.status === "ready" ? state.data.classes.filter((c) => open.includes(c.classLevel)) : [];
  const cards = (s.get("progress.layout") as unknown) !== "list";
  const tabs = s.get("progress.classTabs") !== false && allClasses.length > 1;
  const cur = allClasses.some(c => c.classLevel === tab) ? tab : allClasses[0]?.classLevel;
  const classes = tabs ? allClasses.filter((c) => c.classLevel === cur) : allClasses;
  const showEmpty = s.get("progress.showEmptyChapters") === true;
  let any = false;
  const levelOf = (ms: Mastery[]): MasteryLevel => ms.every((m) => m.level === "mastered") ? "mastered" : ms.every((m) => m.level === "mastered" || m.level === "strong") ? "strong" : ms.some((m) => m.level !== "new") ? "practising" : "new";

  return (
    <div className="paper progress pg-dash">
      <header className="pg-head">
        <div className="pg-head-left">
          <h1>{ui("myProgress", lang)}</h1>
          <p className="pg-sub">{ui("progressIntro", lang)}</p>
        </div>
        {showRevise && (
          <Link className="pg-revise-cta" href="/revise">
            {ui("reviseToday", lang)} ({due}) →
          </Link>
        )}
      </header>

      {showLevel && (
        <section className="pg-kpis" aria-label={ta ? "முன்னேற்றச் சுருக்கம்" : "Progress summary"}>
          <div className="pg-kpi" style={{ "--kpi-accent": "#355e3b" } as CSSProperties}>
            <span className="pg-kpi-label">{ta ? "தற்போதைய நிலை" : "Current Rank"}</span>
            <div className="pg-kpi-row">
              <span className="pg-kpi-val">{ui("levelWord", lang)} {lv.level}</span>
              <span className="pg-kpi-sub">{ui("levelNext", lang).replace("{n}", String(lv.toNext))}</span>
            </div>
            <div className="pg-kpi-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={lv.pct} aria-label={ui("levelWord", lang)}>
              <span style={{ width: `${lv.pct}%` }} />
            </div>
          </div>

          <div className="pg-kpi" style={{ "--kpi-accent": "#1f6a6f" } as CSSProperties}>
            <span className="pg-kpi-label">{ta ? "முடித்த பாடங்கள்" : "Lessons Done"}</span>
            <span className="pg-kpi-val">{lessonsDone}</span>
            <span className="pg-kpi-sub">{ta ? "தொடர்ந்து கற்று முன்னேறுங்கள்!" : "Keep your learning streak going!"}</span>
          </div>

          <div className="pg-kpi" style={{ "--kpi-accent": "#9a631b" } as CSSProperties}>
            <span className="pg-kpi-label">{ta ? "பெற்ற நட்சத்திரங்கள்" : "Stars Earned"}</span>
            <span className="pg-kpi-val stars">★ {stars}</span>
            <span className="pg-kpi-sub">{board.toUpperCase()}</span>
          </div>

          <div className="pg-kpi" style={{ "--kpi-accent": "#7a2e43" } as CSSProperties}>
            <span className="pg-kpi-label">{ta ? "திருப்புதலுக்குத் தயார்" : "Due for Revision"}</span>
            <span className="pg-kpi-val due">{due}</span>
            <span className="pg-kpi-sub">
              {due > 0
                ? <Link href="/revise">{ta ? "இப்போது திருப்புதல் செய் →" : "Quick spaced review →"}</Link>
                : (ta ? "அனைத்தும் புதுப்பிக்கப்பட்டது!" : "All caught up!")}
            </span>
          </div>
        </section>
      )}

      {(showNext || showCert) && (
        <div className={showNext && showCert ? "pg-top-split" : ""}>
          {showNext && state.status === "ready" && <NextSuggestion tree={state.data} board={board} />}
          {showCert && (
            <div className="pg-cert-wrap">
              <LevelCard level={false} cert={true} />
            </div>
          )}
        </div>
      )}

      {s.get("rewards.weekCalendar.show") === true && <WeekCalendar />}
      {s.get("rewards.badges.enabled") === true && <Badges />}
      {state.status === "loading" && <Loading />}
      {state.status === "error" && <ErrorBox onRetry={retry} />}
      {tabs && <div className="p-tabs" role="tablist">{allClasses.map((c) => <button key={c.classLevel} type="button" role="tab" aria-selected={c.classLevel === cur} className={`p-tab${c.classLevel === cur ? " on" : ""}`} onClick={() => setTab(c.classLevel)}>{ui("classWord", lang)} {c.classLevel}</button>)}</div>}
      {cards && s.get("progress.legend.show") !== false && <ul className="p-key" aria-label="Colour key">{(["new", "learning", "practising", "strong", "mastered"] as MasteryLevel[]).map((l) => <li key={l}><i className={`m-${l}`} />{ui(LEVEL_KEY[l], lang)}</li>)}</ul>}
      {cards && classes.map((c) => (
        <section key={c.classLevel} className="p-class">
          {!tabs && <h2>{ui("classWord", lang)} {c.classLevel}</h2>}
          <div className="p-grid">
            {c.subjects.map((sub) => {
              const chs = sub.chapters.map((ch) => ({ ch, ms: ch.topics.map((t) => of(t.id)).filter((m): m is Mastery => m !== null) })).filter((x) => showEmpty || x.ms.length > 0);
              if (chs.length === 0) return null;
              any = true;
              const pcts = chs.map(({ ms }) => (ms.length ? chapterPct(ms) : 0));
              const avg = Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length);
              const done = chs.filter(({ ms }) => ms.length > 0 && levelOf(ms) === "mastered").length;
              return (
                <article key={sub.id} className="p-card">
                  <header className="p-card-h">
                    {s.get("progress.subjectRing.show") !== false && <div className="p-ring" style={{ ["--p" as string]: `${avg * 3.6}deg` }} role="img" aria-label={`${avg}%`}><b>{avg}%</b></div>}
                    <div><h3>{s.name(sub.name)}</h3><p className="small">{done} / {chs.length} {ui("progMastered", lang)}</p></div>
                  </header>
                  <ul className="p-tiles">
                    {chs.map(({ ch, ms }, n) => {
                      const pct = ms.length ? chapterPct(ms) : 0, lvCh = ms.length ? levelOf(ms) : "new";
                      return (
                        <li key={ch.id}>
                          <Link className={`p-tile m-${lvCh}`} href={`/${board.toLowerCase()}/${c.classLevel}/${sub.slug}/${ch.slug}`} title={`${s.name(ch.name)} · ${pct}%`}>
                            <span className="p-n">{n + 1}</span>
                            <span className="p-name">{s.name(ch.name)}</span>
                            <span className="p-pct">{pct}%</span>
                            <span className="p-fill" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={s.name(ch.name)} style={{ width: `${pct}%` }} />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>
      ))}
      {!cards && classes.map((c) => (
        <section key={c.classLevel}>
          <h2>{ui("classWord", lang)} {c.classLevel}</h2>
          {c.subjects.map((sub) => {
            const chapters = sub.chapters.map((ch) => ({ ch, ms: ch.topics.map((t) => of(t.id)).filter((m): m is Mastery => m !== null) })).filter((x) => x.ms.length > 0);
            if (chapters.length === 0) return null;
            any = true;
            return (
              <div key={sub.id} className="p-subject">
                <h3>{s.name(sub.name)}</h3>
                <ul className="p-list">
                  {chapters.map(({ ch, ms }) => {
                    const pct = chapterPct(ms), best = ms.every((m) => m.level === "mastered") ? "mastered" : ms.every((m) => m.level === "mastered" || m.level === "strong") ? "strong" : ms.some((m) => m.level !== "new") ? "practising" : "new";
                    return (
                      <li key={ch.id}>
                        <Link href={`/${board.toLowerCase()}/${c.classLevel}/${sub.slug}/${ch.slug}`}>{s.name(ch.name)}</Link>
                        <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={s.name(ch.name)}><span style={{ width: `${pct}%` }} /></div>
                        <span className="small">{pct}% · <MasteryTag m={{ level: best, pct }} /></span>
                        {s.get("rewards.masteryBar.show") === true && <MasteryBar list={ms} label={ui("mbTitle", lang)} />}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </section>
      ))}
      {state.status === "ready" && !any && <p className="soon-note">{ui("progressNone", lang)}</p>}
    </div>
  );
}
