import { usePreset } from "../lib/sitePresets";
import { useActiveBoard } from "../lib/activeBoard";
import { Link, useLocation } from "wouter";
import { useSettings } from "../lib/settings";
import { ui } from "../lib/i18n";
import { gt } from "../lib/gk";
import { lt } from "../lib/library";
import { usePublishedClassLinks } from "../lib/boards";
import { useAccountOptional } from "../lib/account";

/** Clear top menu for wide screens. Supports Admin tab ordering (`ui.nav.order`) and hiding (`ui.nav.hidden`). */
export function MainNav({ bare = false, extrasOnly = false }: { bare?: boolean; extrasOnly?: boolean }) {
  const s = useSettings();
  const preset = usePreset();
  const [loc] = useLocation();
  const acct = useAccountOptional();
  const board = useActiveBoard().toLowerCase();
  const classes = usePublishedClassLinks(board);
  const studentCls = acct?.active?.classLevel;
  const cls = (studentCls && classes.includes(studentCls)) ? studentCls : classes[0];
  const mastery = s.get("feature.mastery") === true;

  const items: { id: string; href: string; label: string; on: boolean }[] = [
    { id: "home", href: "/", label: ui("home", s.lang), on: loc === "/" },
  ];
  const subjectsHref = cls ? `/${board}/${cls}` : undefined;
  if (subjectsHref) items.push({ id: "subjects", href: subjectsHref, label: ui("navSubjects", s.lang), on: loc.startsWith(`/${board}/`) });
  if ((bare || preset === "classroom") && s.get("feature.classroom") === true) {
    items.push({ id: "classroom", href: "/classroom", label: ui("classroomTitle", s.lang), on: loc.startsWith("/classroom") });
  }
  if (s.get("browse.explore.enabled") === true) items.push({ id: "explore", href: "/explore", label: ui("navExplore", s.lang), on: loc.startsWith("/explore") });
  const reviseInNotebook = s.get("notebook.enabled") === true && s.get("notebook.embedRevise") === true;
  if (mastery && s.get("mastery.revision.enabled") === true && !reviseInNotebook) items.push({ id: "revise", href: "/revise", label: ui("navRevise", s.lang), on: loc.startsWith("/revise") });
  if (mastery && s.get("mastery.progressPage") === true) items.push({ id: "progress", href: "/progress", label: ui("myProgress", s.lang), on: loc.startsWith("/progress") });
  if (s.get("notebook.enabled") === true && s.get("feature.lessons") === true) items.push({ id: "notebook", href: "/notebook", label: ui("navNotebook", s.lang), on: loc.startsWith("/notebook") });
  if (s.get("tour.enabled") === true && s.get("tour.nav.show") === true && s.get("tour.page.enabled") === true) items.push({ id: "tour", href: "/tour", label: s.text("tour.nav.label") || "How it works", on: loc.startsWith("/tour") });
  if (s.get("feature.library") === true && s.get("library.nav.show") !== false) items.push({ id: "library", href: "/library", label: lt("title", s.lang), on: loc.startsWith("/library") });
  if (s.get("feature.textbooks") === true && s.get("textbooks.nav.show") !== false) items.push({ id: "books", href: "/books", label: ui("textbooks", s.lang), on: loc === "/books" });
  if (s.get("feature.papers") === true && s.get("papers.nav.show") !== false) items.push({ id: "papers", href: "/papers", label: s.lang === "ta" ? "வினாத்தாள்கள்" : "Question papers", on: loc.startsWith("/papers") });
  if (s.get("feature.virtualLab") === true) items.push({ id: "virtual-lab", href: "/virtual-lab", label: ui("virtualLab", s.lang), on: loc.startsWith("/virtual-lab") });
  if (s.get("feature.gk") === true && s.get("gk.nav.show") !== false) items.push({ id: "gk", href: "/gk", label: s.text("gk.tab.label") || gt("title", s.lang), on: loc.startsWith("/gk") });

  const adminOrder = String(s.get("ui.nav.order") ?? "")
    .split(",")
    .map((k) => k.trim().toLowerCase())
    .filter(Boolean);
  const adminHidden = new Set(
    String(s.get("ui.nav.hidden") ?? "")
      .split(",")
      .map((k) => k.trim().toLowerCase())
      .filter(Boolean),
  );

  const defaultOrder = ["home", "subjects", "classroom", "revise", "progress", "notebook", "books", "papers", "virtual-lab", "gk", "tour", "explore", "library"];
  const presetOrder: string[] = {
    classic: defaultOrder,
    classroom: defaultOrder,
    path: ["home", "subjects", "classroom", "revise", "progress"],
    explorer: ["home", "subjects", "classroom", "explore"],
    dashboard: ["home", "subjects", "classroom", "progress", "revise"],
    activity: defaultOrder,
    reading: ["home", "subjects", "classroom", "library", "notebook"],
  }[preset];
  const order = adminOrder.length > 0 ? adminOrder : presetOrder;
  const rank = (id: string) => {
    const idx = order.indexOf(id);
    return idx >= 0 ? idx : order.length + 10;
  };

  const visible = items
    .filter((item) => !adminHidden.has(item.id))
    .filter((item) => !extrasOnly || !["home", "subjects", "revise", "progress"].includes(item.id))
    .sort((a, b) => rank(a.id) - rank(b.id));

  const nav = (
    <nav className={bare ? "main-nav preset-nav bare-nav" : preset === "classic" ? "main-nav hide-sm" : "main-nav preset-nav"} aria-label={ui("navTop", s.lang)}>
      {visible.map((i) => (
        <Link
          key={i.href}
          href={i.href}
          className={i.on ? "on" : ""}
          aria-current={i.on ? "page" : undefined}
          onClick={(event) => {
            if (typeof matchMedia === "function" && matchMedia("(max-width: 849px)").matches) event.currentTarget.closest("details")?.removeAttribute("open");
          }}
        >
          {i.label}
        </Link>
      ))}
    </nav>
  );
  return bare || preset === "classic" ? nav : (
    <details className="preset-menu" open={preset !== "reading" && typeof matchMedia === "function" && matchMedia("(min-width: 850px)").matches}>
      <summary>{s.lang === "ta" ? "பக்கங்கள்" : "Menu"}</summary>
      {nav}
    </details>
  );
}
