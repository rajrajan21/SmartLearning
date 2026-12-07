import { act, cleanup, fireEvent, render, renderHook, screen, waitFor, within } from "@testing-library/react";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SettingsProvider } from "./lib/settings";
import { AccountProvider } from "./lib/account";
import { Layout } from "./components/Layout";
import { Routes } from "./App";
import { useClassroom } from "./lib/classroom";
import { sample } from "./lib/sampleLesson";
import sampleModel from "../../../content/model3/cbse-6-science-exploring-magnets.json";
import tamilModel from "../../../content/model3/cbse-6-tamil-iyal-2.json";

import { getProgress } from "./lib/progress";
import { dayNumber } from "./lib/streak";

const topicId = "752e3212-58ce-4c0f-98bc-890d594339ca";
const lesson = {
  topicId,
  board: "CBSE", classLevel: 3, subject: "maths", chapter: "fair-share", topic: "halves-and-quarters", status: "published", title: { en: "Halves and quarters" },
  objects: [{ kind: "circle", id: "whole", cx: 250, cy: 270, r: 160 }, { kind: "text", id: "t", x: 600, y: 100, text: "1 whole" }],
  steps: [
    { id: "a", narration: { en: "This is one whole." }, actions: [{ do: "draw", target: "whole", at: 0, ms: 100 }, { do: "write", target: "t", on: "one whole", ms: 100 }] },
    { id: "b", narration: { en: "Think about it." }, actions: [], check: { stem: { en: "How many quarters make one whole?" }, explanation: { en: "Four quarters make one whole." }, options: [{ id: "a", text: { en: "2" }, whyWrong: { en: "Only a half." } }, { id: "b", text: { en: "4" }, correct: true }] } },
  ],
};
let settings: Record<string, unknown> = {};
function mount(path: string, respond?: (url: string) => Response | Promise<Response> | undefined) {
  vi.stubGlobal("fetch", vi.fn(async (url: string) => {
    const ok = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status });
    const response = respond?.(url);
    if (response) return response;
    if (url.includes("/settings/public")) return ok({ values: settings });
    if (url.includes("/practice/boards")) return ok({ topicId, questions: [{ id: topicId, key: "q", round: 1, type: "true_false", stem: { en: "Four quarters make a whole." }, hints: [] }] });
    if (url.includes("/classroom/index")) return ok({ items: [{ board: "CBSE", classLevel: 3, subject: "maths", chapter: "fair-share", topic: "halves-and-quarters", title: lesson.title, steps: 2 }] });
    if (url.includes("/classroom/CBSE/3/maths/fair-share/halves-and-quarters") || url.includes("/classroom/cbse/3/maths/fair-share/halves-and-quarters")) return ok(lesson);
    return new Response("{}", { status: 404 });
  }));
  const { hook } = memoryLocation({ path, static: false });
  return render(<Router hook={hook}><SettingsProvider waitForLatest><AccountProvider><Layout><Routes /></Layout></AccountProvider></SettingsProvider></Router>);
}
beforeEach(() => { cleanup(); localStorage.clear(); vi.stubGlobal("scrollTo", vi.fn()); Object.defineProperty(HTMLElement.prototype, "scrollIntoView", { configurable: true, value: vi.fn() }); settings = { "classroom.browserVoice": false }; vi.stubGlobal("matchMedia", (q: string) => ({ matches: q.includes("reduce"), addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} })); });

describe("classroom", () => {

  it("opens the Foundation Malar pilot and plays the Oracle recording at 1×", async () => {
    const path = sample.href.split("?")[0]!;
    window.history.replaceState(null, "", sample.href + "&malar-pilot");
    localStorage.setItem("ss_class_speed", "0.7");
    const plays: Array<{ url: string; rate: number }> = [];
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (this: HTMLMediaElement) {
      plays.push({ url: this.src, rate: this.playbackRate });
      return Promise.resolve();
    });
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    try {
      mount(path, url => url === "/api/v1" + path + "?voice=malar" ? Response.json({
        ...lesson, ...sample, voiceUsed: "malar",
        steps: [{ id: "intro", narration: { en: "Hello! Today's lesson is Magnetic and non-magnetic things. Let us begin." }, actions: [] }],
      }) : undefined);
      const label = await screen.findByText("Teacher · Malar");
      fireEvent.click(label.closest(".classroom")!.querySelector(".class-start")!);
      expect(plays.some(item => item.rate === 1 && item.url.endsWith("/classroom-pilot/malar/702567858019711d.mp3"))).toBe(true);
      expect(localStorage.getItem("ss_class_speed")).toBe("0.7");
    } finally {
      play.mockRestore();
      pause.mockRestore();
      window.history.replaceState(null, "", "/");
    }
  });
  it("retries the sample after a gateway error and opens directly in Model 2.0", async () => {
    settings["classroom.model3.defaultMode"] = "model1";
    window.history.replaceState(null, "", sample.href);
    const path = sample.href.split("?")[0]!;
    const url = "/api/v1/classroom/textbook/cbse/6/science/exploring-magnets?topic=magnetic-and-non-magnetic";
    let requests = 0;
    try {
      mount(path, target => target === url
        ? (++requests === 1 ? new Response(null, { status: 504 }) : Response.json(sampleModel))
        : undefined);
      const textbook = await screen.findByText(/Model 2\.0 · Textbook/, {}, { timeout: 5000 });
      expect(textbook.getAttribute("aria-current")).toBe("true");
      expect(requests).toBe(2);
      expect(vi.mocked(fetch).mock.calls.some(([target]) => String(target).startsWith("/api/v1" + path))).toBe(true);
      expect(vi.mocked(fetch).mock.calls.some(([target]) => target === "/api/v1/classroom/index")).toBe(false);
    } finally {
      window.history.replaceState(null, "", "/");
    }
  });

  it("opens the Textbook guide on entry before Play", async () => {
    settings["ux.spotlightTour.autoDelayMs"] = 10;
    const rects = vi.spyOn(HTMLElement.prototype, "getClientRects").mockReturnValue([{}] as unknown as DOMRectList);
    try {
      mount("/classroom/cbse/6/science/exploring-magnets/poles-of-a-magnet", target =>
        target.includes("/classroom/textbook/cbse/6/science/exploring-magnets") ? Response.json(sampleModel) : undefined);
      await screen.findByRole("dialog", { name: "Play and pause" });
      fireEvent.click(screen.getByRole("button", { name: "Skip" }));
      expect(screen.getByRole("button", { name: /play$/i })).toBeTruthy();
      expect(screen.queryByRole("dialog", { name: "Play and pause" })).toBeNull();
    } finally { rects.mockRestore(); }
  });
  it("keeps Textbook visible while Foundation loads and switches when it is ready", async () => {
    const path = "/classroom/cbse/6/science/exploring-magnets/poles-of-a-magnet";
    const textbook = "/api/v1/classroom/textbook/cbse/6/science/exploring-magnets?topic=poles-of-a-magnet";
    let respondToFoundation!: (response: Response) => void;
    const foundation = new Promise<Response>(resolve => { respondToFoundation = resolve; });
    mount(path, target => {
      if (target === textbook) return Response.json(sampleModel);
      if (target === "/api/v1" + path) return foundation;
      if (target === "/api/v1/classroom/index") return new Response(null, { status: 404 });
      return undefined;
    });
    const switchButton = await screen.findByRole("button", { name: /^📚 Foundation$/ });
    await waitFor(() => {
      expect(vi.mocked(fetch).mock.calls.filter(([target]) => target === "/api/v1" + path)).toHaveLength(1);
    });
    fireEvent.click(switchButton);
    expect(screen.getByText(/Model 2\.0 · Textbook/)).toBeTruthy();
    expect((screen.getByRole("button", { name: /Loading Foundation/ }) as HTMLButtonElement).disabled).toBe(true);
    await act(async () => { respondToFoundation(Response.json({ ...lesson, title: { en: "Poles of a magnet" } })); });
    const board = await screen.findByRole("img", { name: "Poles of a magnet" });
    expect(board).toBeTruthy();
    expect(vi.mocked(fetch).mock.calls.filter(([target]) => target === "/api/v1" + path)).toHaveLength(1);
  });

  it("uses the CBSE Class 6 textbook default in Tamil even when the site default is Foundation", async () => {
    settings["classroom.model3.defaultMode"] = "model1";
    const path = "/classroom/cbse/6/tamil/iyal-2/whole-chapter";
    const textbook = structuredClone(tamilModel);
    const clip = { url: "/audio/valluvar.mp3", teacher: "valluvar" };
    for (const step of Object.values(textbook.levels).flat()) {
      step.beats = step.beats.map(beat => ({ ...beat, audio: { en: clip, ta: clip } }));
    }
    mount(path, target => target.startsWith("/api/v1/classroom/textbook/") ? Response.json(textbook) : undefined);
    expect(await screen.findByText("Valluvar")).toBeTruthy();
    expect(screen.getByText("Tamil + English recording")).toBeTruthy();
    expect(screen.queryByLabelText("Teacher")).toBeNull();
  });

  it("honors an Admin Foundation override for CBSE Class 6", async () => {
    settings["classroom.model3.defaultMode.cbse.6"] = "model1";
    const path = "/classroom/cbse/6/science/exploring-magnets/poles-of-a-magnet";
    mount(path, target => target.startsWith("/api/v1/classroom/textbook/") ? Response.json(sampleModel)
      : target.startsWith("/api/v1" + path) ? Response.json(lesson) : undefined);
    expect(await screen.findByRole("img", { name: "Halves and quarters" })).toBeTruthy();
  });

  it("shows only Textbook and Foundation on the regular classroom route", async () => {
    const path = "/classroom/cbse/6/science/exploring-magnets/poles-of-a-magnet";
    const url = "/api/v1/classroom/textbook/cbse/6/science/exploring-magnets?topic=poles-of-a-magnet";
    mount(path, target => target === url ? Response.json(sampleModel) : undefined);
    const textbook = await screen.findByText(/Model 2\.0 · Textbook/, {}, { timeout: 5000 });
    expect(textbook.getAttribute("aria-current")).toBe("true");
    expect(screen.getByRole("button", { name: /^📚 Foundation$/ })).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Model 3\.0|Sharp$/ })).toBeNull();
  });

  it("loads a newly enabled request and does not show a previous lesson's missing result", async () => {
    const fetchLesson = vi.fn((url: string) => {
      if (url.endsWith("/missing")) return Promise.resolve(new Response(null, { status: 404 }));
      return new Promise<Response>(() => {});
    });
    vi.stubGlobal("fetch", fetchLesson);
    const rendered: string[] = [];
    const { result, rerender } = renderHook(({ enabled, topic }) => {
      const state = useClassroom("cbse", "3", "maths", "fair-share", topic, enabled);
      rendered.push(state.status);
      return state;
    }, { initialProps: { enabled: false, topic: "missing" } });

    expect(fetchLesson).not.toHaveBeenCalled();
    rendered.length = 0;
    await act(async () => { rerender({ enabled: true, topic: "missing" }); });
    expect(rendered[0]).toBe("loading");
    expect(result.current).toEqual({ status: "ready", data: null });

    rendered.length = 0;
    rerender({ enabled: true, topic: "halves-and-quarters" });
    expect(rendered).toEqual(["loading"]);
  });

  it("lets the server choose the lesson voice when no preference is saved", async () => {
    const path = "/classroom/cbse/3/maths/fair-share/halves-and-quarters";
    mount(path);
    await screen.findByText("Halves and quarters", {}, { timeout: 3000 });
    expect(fetch).toHaveBeenCalledWith(`/api/v1${path}`, expect.objectContaining({ signal: expect.anything() }));
  });
  it("lists the lessons on the hub", async () => {
    mount("/classroom");
    expect(await screen.findByText("Halves and quarters")).toBeTruthy();
  });
  it("combines Classroom filters and restores results when cleared", async () => {
    mount("/classroom");
    await screen.findByText("Halves and quarters");
    fireEvent.click(within(screen.getByRole("group", { name: "Class" })).getByRole("button", { name: "3" }));
    fireEvent.change(screen.getByRole("combobox", { name: "Subject" }), { target: { value: "maths" } });
    const search = screen.getByRole("searchbox", { name: "Find a Classroom lesson" });
    fireEvent.change(search, { target: { value: "fair share" } });
    expect(screen.getByText("Halves and quarters")).toBeTruthy();
    fireEvent.change(search, { target: { value: "magnet" } });
    expect(screen.queryByText("Halves and quarters")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.getByText("Halves and quarters")).toBeTruthy();
  });
  it("keeps chapter search visible when Activity Hub navigation is collapsed", async () => {
    settings = { ...settings, "layout.sitePreset": "activity", "search.header.show": true, "feature.search": true };
    mount("/classroom");
    const menu = await screen.findByRole("button", { name: /Menu/ });
    expect(menu.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(menu);
    expect(menu.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByRole("searchbox", { name: "Search chapters and topics" })).toBeTruthy();
    fireEvent.click(menu);
    expect(menu.getAttribute("aria-expanded")).toBe("true");
  });
  it("opens browser install and bookmark help even without a native prompt", async () => {
    settings = { ...settings, "app.install.show": true };
    mount("/classroom");
    fireEvent.click(await screen.findByRole("button", { name: "Install app / bookmark" }));
    expect(screen.getByText(/bookmark this page/)).toBeTruthy();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByText(/bookmark this page/)).toBeNull();
  });
  it("has its own heart: save, un-save, and it can be switched off", async () => {
    mount("/classroom/cbse/3/maths/fair-share/halves-and-quarters");
    await screen.findByText("Halves and quarters");
    fireEvent.click(screen.getByRole("button", { name: /Save to my notebook/ }));
    const all = JSON.parse(localStorage.getItem("ss_notebook_v1") ?? "{}") as Record<string, { href: string; removedAt?: number }>;
    expect(Object.values(all)[0]?.href).toBe("/classroom/cbse/3/maths/fair-share/halves-and-quarters");
    fireEvent.click(await screen.findByRole("button", { name: /Saved in my notebook/ }));
    expect(Object.values(JSON.parse(localStorage.getItem("ss_notebook_v1") ?? "{}") as Record<string, { removedAt?: number }>)[0]?.removedAt).toBeGreaterThan(0);
    cleanup(); settings = { "classroom.browserVoice": false, "notebook.enabled": false };
    mount("/classroom/cbse/3/maths/fair-share/halves-and-quarters");
    await screen.findByText("Halves and quarters");
    expect(screen.queryByRole("button", { name: /Save to my notebook/ })).toBeNull();
  });
  it("shows a start button, then the step and the caption", async () => {
    mount("/classroom/cbse/3/maths/fair-share/halves-and-quarters");
    await screen.findByText("Halves and quarters");
    fireEvent.click(screen.getAllByRole("button", { name: /Start the lesson/ })[0]!);
    expect(await screen.findByText(/Step 1 of 2/)).toBeTruthy();
    const started = getProgress(topicId);
    expect(started?.done).toBe(false);
    expect(dayNumber(started!.updatedAt)).toBe(dayNumber(Date.now()));
    expect(screen.getByRole("button", { name: /Pause/ })).toBeTruthy();
  });
  it("seeks forward and back on the lesson timeline without autoplaying when paused", async () => {
    mount("/classroom/cbse/3/maths/fair-share/halves-and-quarters");
    await screen.findByText("Halves and quarters");
    fireEvent.click(screen.getAllByRole("button", { name: /Start the lesson/ })[0]!);
    fireEvent.click(screen.getByRole("button", { name: /Pause/ }));
    const slider = screen.getByRole<HTMLInputElement>("slider", { name: "Lesson timeline" });
    fireEvent.change(slider, { target: { value: slider.max } });
    expect(screen.getByLabelText("What the teacher is saying").textContent).toContain("Think about it");
    expect(screen.getByRole("button", { name: "▶ Play" })).toBeTruthy();
    fireEvent.change(slider, { target: { value: "0" } });
    expect(screen.getByText(/Step 1 of 2/)).toBeTruthy();
  });
  it("pauses at the question until it is answered, explains a wrong answer, then continues", async () => {
    mount("/classroom/cbse/3/maths/fair-share/halves-and-quarters");
    await screen.findByText("Halves and quarters");
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance"] });
    try {
      fireEvent.click(screen.getAllByRole("button", { name: /Start the lesson/ })[0]!);
      fireEvent.click(screen.getByRole("button", { name: /^Next/ }));
      act(() => { vi.advanceTimersByTime(5000); });
      expect(screen.getByText("How many quarters make one whole?")).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
    fireEvent.click(screen.getByRole("button", { name: "2" }));
    expect(await screen.findByText(/Only a half/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "4" }));
    expect(await screen.findByText(/Four quarters make one whole/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Finish/ }));
    expect(await screen.findByText(/Lesson finished/)).toBeTruthy();
    expect(getProgress(topicId)?.done).toBe(true);
    const practice = await screen.findByRole("link", { name: /Start practice/ });
    expect(practice.getAttribute("href")).toBe("/cbse/3/maths/fair-share/halves-and-quarters/practice");
    expect(screen.getByRole("link", { name: /Chapter test/ }).getAttribute("href")).toBe("/exam/cbse/3/maths/fair-share");
    expect(screen.getByRole("button", { name: /Watch again/ })).toBeTruthy();
    expect(screen.getAllByRole("link", { name: /Back to the topic/ }).length).toBeGreaterThan(0);
    expect(screen.getByRole("list", { name: "Lesson progress" }).textContent).toContain("Lesson ✓");
    expect(screen.queryByRole("complementary", { name: "What to do next" })).toBeNull();
  });
  it("is hidden when the admin switches it off", async () => {
    settings = { "feature.classroom": false };
    mount("/classroom/cbse/3/maths/fair-share/halves-and-quarters");
    expect(await screen.findByText("404")).toBeTruthy();
  });
});
