import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { defaults, PALETTES, publicSettings, type SettingValue } from "@studysmart/shared";
import { store } from "./storage";
import { applyTheme, resolveMode } from "./theme";
import { useThemePref } from "./appview";
import type { Lang, Named } from "./i18n";
import { pickName } from "./i18n";

type Values = Record<string, SettingValue>;
interface Ctx {
  values: Values;
  get<T extends SettingValue = boolean>(key: string): T;
  lang: Lang;
  mode: "light" | "dark";
  openClasses(board: string): number[];
  setLang(l: Lang): void;
  /** localized text setting in the current language */
  text(key: string): string;
  name(n: Named): string;
  online: boolean;
  palette: string;
  paletteOwner: string | null;
  setPalette(palette: string): void;
  setPaletteOwner(owner: string | null): void;
}
const SettingsContext = createContext<Ctx | null>(null);
export const useSettings = () => { const c = useContext(SettingsContext); if (!c) throw new Error("SettingsProvider missing"); return c; };

export function openClassesFor(get: (key: string) => unknown, board: string): number[] {
  const code = board.toLowerCase();
  const key = code === "tnmatric" || code === "tnstate" ? "catalog.openClasses." + code : "catalog.openClasses";
  const saved = get(key);
  return Array.isArray(saved) ? saved : code === "tnmatric" ? [9, 10] : [];
}

const CACHE_KEY = "ss_settings_v1";

export function SettingsProvider({ children, override, waitForLatest }: { children: ReactNode; override?: Values; /** the real site: show nothing until the latest settings arrive (or 1.2 s), so old wording never flashes */ waitForLatest?: boolean }) {
  const [fetched, setFetched] = useState<Values>(() => ({ ...publicSettings(defaults()), ...(store.getJson<Values>(CACHE_KEY) ?? {}) }));
  const [lang, setLangState] = useState<Lang | null>(() => { const l = store.get("ss_lang"); return l === "ta" || l === "en" ? l : null; });
  const [prefersDark, setPrefersDark] = useState(() => typeof matchMedia === "function" && matchMedia("(prefers-color-scheme: dark)").matches);
  const [online, setOnline] = useState(() => typeof navigator === "undefined" || navigator.onLine !== false);

  // Wait (briefly) for the latest settings before showing the page, so the old wording never flashes up first.
  const [settled, setSettled] = useState(() => !!override || !waitForLatest);
  useEffect(() => {
    const t = setTimeout(() => setSettled(true), 1200);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    let alive = true;
    fetch("/api/v1/settings/public", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { values: Values }) => { if (alive) { setFetched((cur) => ({ ...cur, ...d.values })); store.setJson(CACHE_KEY, d.values); } })
      .catch(() => { /* keep cached or default settings */ })
      .finally(() => { if (alive) setSettled(true); });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (typeof matchMedia !== "function") return;
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const on = () => setPrefersDark(mq.matches);
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  useEffect(() => {
    const up = () => setOnline(true), down = () => setOnline(false);
    addEventListener("online", up); addEventListener("offline", down);
    return () => { removeEventListener("online", up); removeEventListener("offline", down); };
  }, []);

  const values = useMemo(() => ({ ...fetched, ...(override ?? {}) }), [fetched, override]);
  const themePref = useThemePref();
  const mode = resolveMode(String((values["app.theme.control"] !== false && themePref) || values["theme.mode"]), prefersDark);
  const [{ owner: paletteOwner, palette }, setPaletteState] = useState<{ owner: string | null; palette: string }>({ owner: null, palette: "" });
  const setPaletteOwner = useCallback((owner: string | null) => {
    const saved = owner ? store.get(`ss_palette:${owner}`) : "";
    setPaletteState({ owner, palette: saved && PALETTES.some(p => p.id === saved) ? saved : "" });
  }, []);
  const setPalette = useCallback((choice: string) => {
    if (!paletteOwner || (choice && !PALETTES.some(p => p.id === choice))) return;
    store.set(`ss_palette:${paletteOwner}`, choice);
    setPaletteState({ owner: paletteOwner, palette: choice });
  }, [paletteOwner]);
  useEffect(() => {
    const personal = values["app.theme.control"] !== false;
    applyTheme({
      ...values,
      ...(personal && themePref ? { "theme.mode": themePref } : {}),
      ...(personal && paletteOwner && palette ? { "theme.palette": palette } : {}),
    }, prefersDark);
  }, [values, prefersDark, themePref, paletteOwner, palette]);

  const tamilOn = values["lang.tamil.enabled"] !== false;
  const effectiveLang: Lang = !tamilOn ? "en" : (lang ?? (values["lang.default"] === "ta" ? "ta" : "en"));
  useEffect(() => { document.documentElement.lang = effectiveLang; }, [effectiveLang]);

  const setLang = useCallback((l: Lang) => { setLangState(l); store.set("ss_lang", l); }, []);
  const get = useCallback(<T extends SettingValue = boolean>(key: string) => values[key] as T, [values]);
  const text = useCallback((key: string) => {
    const v = values[key] as { en: string; ta?: string } | undefined;
    return v ? pickName(v, effectiveLang, values["lang.fallbackToEnglish"] !== false) : "";
  }, [values, effectiveLang]);
  const name = useCallback((n: Named) => pickName(n, effectiveLang, values["lang.fallbackToEnglish"] !== false), [effectiveLang, values]);

  const openClasses = useCallback((board: string) => openClassesFor(get, board), [get]);
  const ctx = useMemo<Ctx>(() => ({ values, get, openClasses, lang: effectiveLang, mode, setLang, text, name, online, palette, paletteOwner, setPalette, setPaletteOwner }), [values, get, openClasses, effectiveLang, mode, setLang, text, name, online, palette, paletteOwner, setPalette, setPaletteOwner]);
  return <SettingsContext.Provider value={ctx}>{settled ? children : null}</SettingsContext.Provider>;
}
