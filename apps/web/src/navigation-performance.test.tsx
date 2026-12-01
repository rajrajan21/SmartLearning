import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { SpotlightProvider } from "./components/SpotlightTour";
import { ClassPage } from "./pages/Browse";
import { ClassroomHub } from "./pages/ClassroomHub";
import { ProgressPage } from "./pages/Progress";
import { RevisePage } from "./pages/Revise";
import { preloadRevisionQuestions } from "./lib/revisionQuestions";
import { preloadPractice, usePractice } from "./lib/practice";
import { SettingsProvider, openClassesFor } from "./lib/settings";
import { defaults } from "@studysmart/shared";
import type { ReactNode } from "react";
import { Route } from "wouter";

function mount(path: string, node: ReactNode, override = {}) {
  const { hook } = memoryLocation({ path, static: false });
  return render(<Router hook={hook}><SettingsProvider override={override}>{node}</SettingsProvider></Router>);
}
function holdCatalogues() {
  vi.stubGlobal("fetch", vi.fn((url: string) => url.includes("/settings/public") ? Promise.resolve(Response.json({ values: {} })) : new Promise<Response>(() => {})));
}
afterEach(() => { cleanup(); vi.unstubAllGlobals(); localStorage.clear(); });

it("shows Class 7 subjects from the saved board while the refresh is still pending", () => {
  const subject = (slug: string, title: string) => ({ id: slug, slug, name: { en: title }, chapters: [] });
  localStorage.setItem("ss_tree_CBSE", JSON.stringify({
    boardCode: "CBSE", boardName: "CBSE", academicYear: "2026-27", classes: [
      { classLevel: 7, subjects: [subject("science", "Science Workshop"), subject("maths", "Hidden Maths")] },
    ],
  }));
  holdCatalogues();
  mount("/cbse/7", <Route path="/:board/:cls" component={ClassPage} />, { "catalog.openClasses": [7], "catalog.hiddenContent": "cbse/7/maths" });
  expect(screen.getByRole("link", { name: /Science Workshop/ })).toBeTruthy();
  expect(screen.queryByText("Hidden Maths")).toBeNull();
});

it("keeps the CBSE, TN Matric and Tamil Medium class selections independent", () => {
  const values = { ...defaults(), "catalog.openClasses": [6], "catalog.openClasses.tnmatric": [7, 9], "catalog.openClasses.tnstate": [5] };
  const get = (key: string) => values[key as keyof typeof values];
  expect(openClassesFor(get, "CBSE")).toEqual([6]);
  expect(openClassesFor(get, "TNMATRIC")).toEqual([7, 9]);
  expect(openClassesFor(get, "TNSTATE")).toEqual([5]);
  expect(openClassesFor(key => key === "catalog.openClasses.tnmatric" ? [] : get(key), "tnmatric")).toEqual([]);
});

it("makes the TN Matric Class 7 pilots discoverable when their class is open", () => {
  holdCatalogues();
  const route = <Route path="/:board/:cls" component={ClassPage} />;
  mount("/tnmatric/7", route, { "feature.classroom": true, "catalog.openClasses": [7], "catalog.openClasses.tnmatric": [9, 10] });
  expect(screen.queryByRole("link", { name: /Open the five Textbook pilots/ })).toBeNull();
  cleanup();
  mount("/tnmatric/7", route, { "feature.classroom": true, "catalog.openClasses": [6], "catalog.openClasses.tnmatric": [7, 9, 10] });
  expect(screen.getByRole("link", { name: /Open the five Textbook pilots/ }).getAttribute("href")).toBe("/classroom/review");
});

it("displays the saved Classroom catalogue while requesting the catalogue without voices", () => {
  localStorage.setItem("ss_classroom_catalog_v1", JSON.stringify({
    items: [{ board: "CBSE", classLevel: 7, subject: "maths", chapter: "fractions", topic: "mixed-fractions", title: { en: "Mixed Fractions" }, steps: 3 }],
  }));
  holdCatalogues();
  mount("/classroom", <ClassroomHub />, { "feature.classroom": true });
  expect(screen.getByRole("link", { name: /Mixed Fractions/ })).toBeTruthy();
  expect(fetch).toHaveBeenCalledWith("/api/v1/classroom/index?catalog=1", expect.anything());
  expect(fetch).not.toHaveBeenCalledWith("/api/v1/classroom/index", expect.anything());
});

it("renders My Progress heading while a cold board request is pending", () => {
  holdCatalogues();
  mount("/progress", <ProgressPage />, { "feature.mastery": true, "mastery.progressPage": true });
  expect(screen.getByRole("heading", { name: /my progress/i })).toBeTruthy();
});

it("uses a prefetched Revise question with a single network request", async () => {
  const id = "11b87e18-500d-4ac9-9c1a-547ab94d358a";
  localStorage.setItem("ss_revision_v1", JSON.stringify({ [id]: { box: 1, due: 1, updatedAt: 1 } }));
  const fetcher = vi.fn((url: string) => Promise.resolve(Response.json(url.includes("/practice/by-ids") ? {
    questions: [{ id, key: "revision", type: "true_false", round: 1, stem: { en: "A circle is round." }, hints: [] }],
  } : { values: {} })));
  vi.stubGlobal("fetch", fetcher);
  await preloadRevisionQuestions(10);
  mount("/revise", <RevisePage />, { "feature.mastery": true, "mastery.revision.enabled": true, "mastery.revision.dailyLimit": 10 });
  await screen.findByText("A circle is round.");
  expect(fetcher.mock.calls.filter(([url]) => url.includes("/practice/by-ids"))).toHaveLength(1);
});

it("opens the Sharp AI form immediately while all catalogue requests are pending", async () => {
  holdCatalogues();
  mount("/", <SpotlightProvider board="CBSE"><span>Home</span></SpotlightProvider>, { "feature.aiTutor": true, "tutor.siteButton": true });
  await act(async () => {});
  fireEvent.click(screen.getByRole("button", { name: "Sharp AI" }));
  expect(screen.getByRole("dialog", { name: "Sharp AI" })).toBeTruthy();
  expect(screen.getByRole("searchbox")).toBeTruthy();
});


it("reuses an in-flight Practice preload and shows its questions on arrival", async () => {
  const args = ["cbse", 6, "science", "exploring-magnets", "magnet-prefetch-test"] as const;
  const url = "/api/v1/practice/boards/" + args.join("/");
  const id = "11b87e18-500d-4ac9-9c1a-547ab94d358a";
  let respond!: (res: Response) => void;
  const pending = new Promise<Response>(resolve => { respond = resolve; });
  const fetcher = vi.fn((target: string) => target === url ? pending : Promise.resolve(Response.json({ values: {} })));
  vi.stubGlobal("fetch", fetcher);
  const prefetched = preloadPractice(...args);
  function PracticeQuestion() {
    const set = usePractice(...args);
    return <p>{set.status === "ready" ? set.data?.questions[0]?.stem.en : "Loading questions"}</p>;
  }
  mount("/sample", <PracticeQuestion />);
  expect(screen.getByText("Loading questions")).toBeTruthy();
  expect(fetcher.mock.calls.filter(([target]) => target === url)).toHaveLength(1);
  await act(async () => {
    respond(Response.json({ topicId: id, questions: [{ id, key: "magnet", type: "true_false", round: 1, stem: { en: "Iron is magnetic." }, hints: [] }] }));
    await prefetched;
  });
  expect(screen.getByText("Iron is magnetic.")).toBeTruthy();
  expect(fetcher.mock.calls.filter(([target]) => target === url)).toHaveLength(1);
});
