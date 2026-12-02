import { useEffect, useState } from "react";
import { useActiveBoard } from "../lib/activeBoard";
import { Link, useLocation } from "wouter";
import { useSettings } from "../lib/settings";
import { ui } from "../lib/i18n";
import { useApp } from "../lib/useApp";
import { gt } from "../lib/gk";
import { lt } from "../lib/library";
import { usePublishedClassLinks } from "../lib/boards";
import { useAccountOptional } from "../lib/account";
import "./bottomNav.css";

interface NavItem {
  href: string;
  icon: string;
  label: string;
  on: boolean;
}

/** Thumb-friendly tab bar + More sheet for phones so every section (E-Library, GK, Classroom, Papers, Notebook, Virtual Lab, etc.) is accessible on mobile. */
export function BottomNav() {
  const s = useSettings();
  const [loc] = useLocation();
  const { app } = useApp();
  const acct = useAccountOptional();
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => { setMoreOpen(false); }, [loc]);

  const board = useActiveBoard().toLowerCase();
  const classes = usePublishedClassLinks(board);
  const studentCls = acct?.active?.classLevel;
  const cls = (studentCls && classes.includes(studentCls)) ? studentCls : classes[0];
  const subjects = cls ? `/${board}/${cls}` : "/";
  if (s.get("ui.bottomNav.enabled") !== true && !app) return null;

  const mastery = s.get("feature.mastery") === true;
  const labels = app || s.get("ui.bottomNav.showLabels") !== false;
  const reviseInNotebook = s.get("notebook.enabled") === true && s.get("notebook.embedRevise") === true;

  // Primary 5 thumb-friendly tabs: Home, Subjects, Sharp Classroom (center spotlight), E-Library, More
  const primary: (NavItem & { centre?: boolean })[] = [
    { href: "/", icon: "🏠", label: ui("home", s.lang), on: loc === "/" },
    { href: subjects, icon: "📚", label: ui("navSubjects", s.lang), on: loc.startsWith(`/${board}/`) },
  ];
  if (s.get("feature.classroom") === true) {
    primary.push({ href: "/classroom", icon: "🎓", label: s.lang === "ta" ? "வகுப்பறை" : "Classroom", on: loc.startsWith("/classroom"), centre: true });
  }
  if (s.get("feature.library") === true && s.get("library.nav.show") !== false) {
    primary.push({ href: "/library", icon: "📖", label: lt("title", s.lang), on: loc.startsWith("/library") });
  }

  // All remaining enabled desktop sections inside the slide-up More sheet (zero missing items on mobile)
  const moreItems: NavItem[] = [];
  if (s.get("feature.gk") === true && s.get("gk.nav.show") !== false) {
    moreItems.push({ href: "/gk", icon: "💡", label: s.text("gk.tab.label") || gt("title", s.lang), on: loc.startsWith("/gk") });
  }
  if (mastery && s.get("mastery.revision.enabled") === true && !reviseInNotebook) {
    moreItems.push({ href: "/revise", icon: "✏️", label: s.lang === "ta" ? "பயிற்சி" : "Practice & Revise", on: loc.startsWith("/revise") });
  }
  if (s.get("feature.virtualLab") === true) {
    moreItems.push({ href: "/virtual-lab", icon: "⚗️", label: ui("virtualLab", s.lang), on: loc.startsWith("/virtual-lab") });
  }
  if (s.get("feature.papers") === true && s.get("papers.nav.show") !== false) {
    moreItems.push({ href: "/papers", icon: "📝", label: s.lang === "ta" ? "வினாத்தாள்கள்" : "Question papers", on: loc.startsWith("/papers") });
  }
  if (s.get("notebook.enabled") === true && s.get("feature.lessons") === true) {
    moreItems.push({ href: "/notebook", icon: "📓", label: ui("navNotebook", s.lang), on: loc.startsWith("/notebook") });
  }
  if (mastery && s.get("mastery.progressPage") === true) {
    moreItems.push({ href: "/progress", icon: "⭐", label: ui("myProgress", s.lang), on: loc.startsWith("/progress") });
  }
  if (s.get("browse.explore.enabled") === true) {
    moreItems.push({ href: "/explore", icon: "🧭", label: ui("navExplore", s.lang), on: loc.startsWith("/explore") });
  }
  if (s.get("feature.textbooks") === true && s.get("textbooks.nav.show") !== false) {
    moreItems.push({ href: "/books", icon: "📘", label: ui("textbooks", s.lang), on: loc === "/books" });
  }
  if (s.get("tour.enabled") === true && s.get("tour.nav.show") === true && s.get("tour.page.enabled") === true) {
    moreItems.push({ href: "/tour", icon: "🎬", label: s.text("tour.nav.label") || "How it works", on: loc.startsWith("/tour") });
  }
  if (s.get("feature.accounts") === true) {
    moreItems.push({ href: "/account", icon: "🙂", label: ui("account", s.lang), on: loc.startsWith("/account") || loc.startsWith("/parent") });
  }

  const moreActive = moreOpen || moreItems.some((i) => i.on);

  return (
    <>
      {moreOpen && (
        <div className="tb-sheet-backdrop noprint" onClick={(e) => { if (e.target === e.currentTarget) setMoreOpen(false); }}>
          <div className="tb-sheet" role="dialog" aria-modal="true" aria-label={s.lang === "ta" ? "மேலும் பக்கங்கள்" : "All sections"}>
            <div className="tb-sheet-head">
              <strong>{s.lang === "ta" ? "அனைத்து பகுதிகள்" : "All sections"}</strong>
              <button type="button" className="tb-sheet-close" onClick={() => setMoreOpen(false)}>✕</button>
            </div>
            <div className="tb-sheet-grid">
              {moreItems.map((item) => (
                <Link key={item.href} href={item.href} className={`tb-sheet-item${item.on ? " on" : ""}`} onClick={() => setMoreOpen(false)}>
                  <span className="tb-sheet-icon" aria-hidden="true">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
      <nav className={`tabbar${app ? " app-tabs" : ""} noprint`} aria-label={ui("navMain", s.lang)}>
        <ul>
          {primary.map((i) => (
            <li key={i.href} className={i.centre ? "centre" : undefined}>
              <Link href={i.href} aria-current={i.on ? "page" : undefined} aria-label={labels ? undefined : i.label} className={i.on ? "on" : ""}>
                <span className="tb-icon" aria-hidden="true">{i.icon}</span>
                {labels && <span className="tb-label">{i.label}</span>}
              </Link>
            </li>
          ))}
          {moreItems.length > 0 && (
            <li>
              <button type="button" className={`tb-more-btn${moreActive ? " on" : ""}`} aria-expanded={moreOpen} onClick={() => setMoreOpen((v) => !v)}>
                <span className="tb-icon" aria-hidden="true">☰</span>
                {labels && <span className="tb-label">{s.lang === "ta" ? "மேலும்" : "More"}</span>}
              </button>
            </li>
          )}
        </ul>
      </nav>
    </>
  );
}
