import { Route, Switch, Router, useLocation } from "wouter";
import { Component, lazy, Suspense, useEffect, type ComponentType, type ReactNode } from "react";
import type { ReactElement } from "react";
/** Pages that most visitors never open are loaded the first time they are visited, so the first page opens faster. */
function named<M extends Record<string, unknown>>(load: () => Promise<M>, name: keyof M & string) { return lazy(() => load().then((m) => ({ default: m[name] as ComponentType<any> }))); }
const Loading = (): ReactElement => <p role="status" style={{ padding: "2rem", textAlign: "center" }}>Loading…</p>;
class PageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error) {
    if (!navigator.onLine || !/dynamically imported module|module script|loading chunk|preload CSS/i.test(error.message)) return;
    try {
      const key = `ss-preload-retry:${location.pathname}`;
      const now = Date.now();
      if (now - Number(sessionStorage.getItem(key)) < 60_000) return;
      sessionStorage.setItem(key, String(now));
      location.reload();
    } catch { /* the retry button remains available */ }
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return <section className="notice" role="alert"><p>This page could not load.</p><button className="btn" type="button" onClick={() => location.reload()}>Try again</button></section>;
  }
}
const TourPage = named(() => import("./pages/Tour"), "TourPage");
import { SettingsProvider, useSettings } from "./lib/settings";
import { catalogIsHidden, catalogKey, catalogVisibilityKey, hiddenCatalogKeys } from "@studysmart/shared";
import { Layout } from "./components/Layout";
import { NotFound } from "./components/bits";
import { readBoard, requestTopic } from "./lib/curriculum";
import { preloadPractice } from "./lib/practice";
import { preloadModelLesson, prefersTextbook, readClassroomIndex } from "./lib/classroom";
import { useActiveBoard } from "./lib/activeBoard";
import { matchesSample } from "./lib/sampleLesson";
import { preloadPapers } from "./lib/paperIndex";
import { preloadRevisionQuestions } from "./lib/revisionQuestions";
import { Home } from "./pages/Home";
const loadBrowse = () => import("./pages/Browse");
const ClassPage = named(loadBrowse, "ClassPage");
const SubjectPage = named(loadBrowse, "SubjectPage");
const ChapterPage = named(loadBrowse, "ChapterPage");
const TopicPage = named(loadBrowse, "TopicPage");
const LessonPage = named(loadBrowse, "LessonPage");
const loadClassroomHub = () => import("./pages/ClassroomHub");
const ClassroomHub = named(loadClassroomHub, "ClassroomHub");
const loadClassroomPage = () => import("./pages/Classroom");
const ClassroomPage = named(loadClassroomPage, "ClassroomPage");
const TextbookReviewPage = named(() => import("./pages/TextbookReview"), "TextbookReviewPage");
const ExamPage = named(() => import("./pages/Exam"), "ExamPage");
const WorksheetPage = named(() => import("./pages/Worksheet"), "WorksheetPage");
const loadPapers = () => import("./pages/Papers");
const PapersListPage = named(loadPapers, "PapersListPage");
const PaperPage = named(() => import("./pages/Papers"), "PaperPage");
const GamePage = named(() => import("./pages/Games"), "GamePage");
import { SitePage } from "./pages/SitePages";
const ParentPage = named(() => import("./pages/Parent"), "ParentPage");
const loadRevise = () => import("./pages/Revise");
const RevisePage = named(loadRevise, "RevisePage");
const loadGradePath = () => import("./pages/GradePath");
const GradePathPage = named(loadGradePath, "GradePathPage");
const loadTermPaper = () => import("./pages/TermPaper");
const TermPaperPage = named(loadTermPaper, "TermPaperPage");
const MistakesPage = named(() => import("./pages/Mistakes"), "MistakesPage");
const loadProgress = () => import("./pages/Progress");
const ProgressPage = named(loadProgress, "ProgressPage");
const AccountPage = named(() => import("./pages/Account"), "AccountPage");
import { AccountProvider } from "./lib/account";
const loadPractice = () => import("./pages/Practice");
const PracticePage = named(loadPractice, "PracticePage");
import { AccessGuard } from "./components/AccessGate";
const AdminApp = named(() => import("./admin/AdminApp"), "AdminApp");

const loadExplore = () => import("./pages/Explore");
const ExplorePage = named(loadExplore, "ExplorePage");
const loadNotebook = () => import("./pages/Notebook");
const NotebookPage = named(loadNotebook, "NotebookPage");
const BookReaderPage = named(() => import("./pages/Books"), "BookReaderPage");
const BooksPage = named(() => import("./pages/Books"), "BooksPage");
const loadLibrary = () => import("./pages/Library");
const LibraryPage = named(loadLibrary, "LibraryPage");
const LibraryBookPage = named(loadLibrary, "LibraryBookPage");
const ContributePage = named(() => import("./pages/Contribute"), "ContributePage");
const MyContributionsPage = named(() => import("./pages/Contribute"), "MyContributionsPage");
const ContributorPage = named(() => import("./pages/Contribute"), "ContributorPage");
const loadGk = () => import("./pages/Gk");
const GkPage = named(loadGk, "GkPage");
const GkLessonPage = named(loadGk, "GkLessonPage");

const loadVirtualLab = () => import("./pages/VirtualLab");
const VirtualLabHub = named(loadVirtualLab, "VirtualLabHub");
const VirtualLabPage = named(loadVirtualLab, "VirtualLabPage");

const interactiveRoutes: Record<string, () => Promise<unknown>> = {
  "/revise": loadRevise, "/term": loadTermPaper, "/progress": loadProgress, "/explore": loadExplore,
  "/library": loadLibrary, "/gk": loadGk, "/virtual-lab": loadVirtualLab,
};

function warmPage(path: string) {
  if (/^\/[^/]+\/\d+\/[^/]+\/[^/]+\/[^/]+\/practice$/.test(path)) return void loadPractice().catch(() => {});
  if (path === "/classroom") {
    void readClassroomIndex().catch(() => {});
    return void loadClassroomHub().catch(() => {});
  }

  if (path === "/papers") return void loadPapers().catch(() => {});
  if (/^\/[^/]+\/\d+(?:\/|$)/.test(path)) return void loadBrowse().catch(() => {});
  if (path.startsWith("/classroom/")) return void loadClassroomPage().catch(() => {});
  if (path === "/notebook") return void loadNotebook().catch(() => {});
  const load = interactiveRoutes["/" + path.split("/")[1]];
  if (load) return void load().catch(() => {});
  if (path.startsWith("/path/")) void loadGradePath().catch(() => {});
}

export function Routes() {
  const [path] = useLocation();
  const s = useSettings();
  const parts = path.split("/").filter(Boolean);
  const prefix = parts[0];
  const routesWithBoard = ["classroom", "exam", "worksheet", "term"];
  const academic = prefix === "play" ? parts.slice(2) : prefix && routesWithBoard.includes(prefix) ? parts.slice(1)
    : /^\d+$/.test(parts[1] ?? "") ? parts : [];
  const key = prefix === "path" ? catalogKey(parts[1]) : catalogKey(...academic.slice(0, 5));
  if (academic[0] && ["cbse", "tnmatric", "tnstate"].includes(academic[0].toLowerCase()) && /^\d+$/.test(academic[1] ?? "") && !s.openClasses(academic[0]).includes(Number(academic[1]))) return <NotFound />;
  if (key && catalogIsHidden(hiddenCatalogKeys(s.get(catalogVisibilityKey)), key)) return <NotFound />;
  return (
    <PageBoundary key={path}>
    <Suspense fallback={<Loading />}>
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/library" component={LibraryPage} />
      <Route path="/library/contribute" component={ContributePage} />
      <Route path="/library/my-contributions" component={MyContributionsPage} />
      <Route path="/library/by/:handle" component={ContributorPage} />
      <Route path="/library/:id" component={LibraryBookPage} />
      <Route path="/virtual-lab" component={VirtualLabHub} />
      <Route path="/virtual-lab/:id" component={VirtualLabPage} />
      <Route path="/gk" component={GkPage} />
      <Route path="/gk/:id" component={GkLessonPage} />
      <Route path="/account" component={AccountPage} />
      <Route path="/classroom" component={ClassroomHub} />
      <Route path="/classroom/review" component={TextbookReviewPage} />
      <Route path="/classroom/review/:slug" component={TextbookReviewPage} />
      <Route path="/classroom/:board/:cls/:subject/:chapter/:topic" component={ClassroomPage} />
      <Route path="/exam/:board/:cls/:subject/:chapter" component={ExamPage} />
      <Route path="/worksheet/:board/:cls/:subject/:chapter" component={WorksheetPage} />
      <Route path="/play/:mode/:board/:cls/:subject/:chapter" component={GamePage} />
      <Route path="/privacy">{() => <SitePage kind="privacy" />}</Route>
      <Route path="/terms">{() => <SitePage kind="terms" />}</Route>
      <Route path="/about">{() => <SitePage kind="about" />}</Route>
      <Route path="/disclaimer">{() => <SitePage kind="disclaimer" />}</Route>
      <Route path="/grievance">{() => <SitePage kind="grievance" />}</Route>
      <Route path="/faq">{() => <SitePage kind="faq" />}</Route>
      <Route path="/guidelines">{() => <SitePage kind="guidelines" />}</Route>
      <Route path="/contact">{() => <SitePage kind="contact" />}</Route>
      <Route path="/parent" component={ParentPage} />
      <Route path="/revise" component={RevisePage} />
      <Route path="/path/:board/:subject" component={GradePathPage} />
      <Route path="/term/:board/:cls/:subject" component={TermPaperPage} />
      <Route path="/mistakes" component={MistakesPage} />
      <Route path="/progress" component={ProgressPage} />
      <Route path="/explore" component={ExplorePage} />
      <Route path="/notebook" component={NotebookPage} />
      <Route path="/books" component={BooksPage} />
      <Route path="/papers" component={PapersListPage} />
      <Route path="/papers/:id" component={PaperPage} />
      <Route path="/tour" component={TourPage} />
      <Route path="/:board/:cls" component={ClassPage} />
      <Route path="/:board/:cls/:subject" component={SubjectPage} />
      <Route path="/:board/:cls/:subject/:chapter" component={ChapterPage} />
      <Route path="/:board/:cls/:subject/:chapter/:topic/learn" component={LessonPage} />
      <Route path="/:board/:cls/:subject/:chapter/:topic/practice" component={PracticePage} />
      <Route path="/:board/:cls/:subject/:chapter/:topic" component={TopicPage} />
      <Route component={NotFound} />
    </Switch>
    </Suspense>
    </PageBoundary>
  );
}

/** The whole site: the book reader fills the screen by itself, every other page sits inside the normal layout. */
export function Site() {
  const [path] = useLocation();
  const s = useSettings();
  const activeBoard = useActiveBoard();
  const preloadData = (target: string, active: string) => {
    if (target === "/revise" && s.get("feature.mastery") === true && s.get("mastery.revision.enabled") === true) {
      void preloadRevisionQuestions(s.get<number>("mastery.revision.dailyLimit")).catch(() => {});
    }
    if (target === "/progress" && s.get("feature.mastery") === true && s.get("mastery.progressPage") === true) void readBoard(active).catch(() => {});
    if (target === "/papers" && s.get("feature.papers") === true) void preloadPapers().catch(() => {});
    const [prefix, board, cls, subject, chapter, topic] = target.split("/").filter(Boolean);
    if (prefix && board && /^\d+$/.test(board) && cls && subject && chapter && topic === "practice"
      && s.get("feature.practice") === true && s.openClasses(prefix).includes(Number(board))
      && !catalogIsHidden(hiddenCatalogKeys(s.get(catalogVisibilityKey)), catalogKey(prefix, board, cls, subject, chapter))) {
      void preloadPractice(prefix, Number(board), cls, subject, chapter).catch(() => {});
      void requestTopic(prefix, Number(board), cls, subject, chapter).catch(() => {});
    }
    if (prefix !== "classroom" || !board || !cls || !subject || !chapter || !topic
      || s.get("feature.classroom") !== true || s.get("classroom.model3.enabled") === false) return;
    const key = catalogKey(board, cls, subject, chapter, topic);
    const hidden = hiddenCatalogKeys(s.get(catalogVisibilityKey));
    const textbook = !catalogIsHidden(hidden, key, "2");
    const sample = textbook && matchesSample({ board, classLevel: Number(cls), subject, chapter, topic });
    if (textbook && (sample || prefersTextbook(s.get, board, cls, subject))) {
      void preloadModelLesson(board, cls, subject, chapter, topic).catch(() => {});
    }
  };
  useEffect(() => {
    preloadData(path, activeBoard);
    if (path !== "/") return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || connection?.effectiveType?.includes("2g")) return;
    const warm = () => {
      warmPage("/revise");
      warmPage("/progress");
      warmPage("/papers");
      void loadBrowse().catch(() => {});
      if (s.get("feature.papers") === true) void preloadPapers().catch(() => {});
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(warm);
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(warm, 1000);
    return () => window.clearTimeout(timer);
  }, [path, activeBoard, s]);
  const preparePage = (target: string, active: string) => {
    preloadData(target, active);
    const [board, level] = target.split("/").filter(Boolean);
    if (board?.toUpperCase() === active.toUpperCase() && /^\d+$/.test(level ?? "")) void readBoard(active).catch(() => {});
    warmPage(target);
  };
  return (
    <PageBoundary key={path.startsWith("/books/") ? path : "site"}>
    <Suspense fallback={<Loading />}>
    <Switch>
      <Route path="/books/:cls/:file" component={BookReaderPage} />
      <Route path="/books/:cls/:file/:chapter" component={BookReaderPage} />
      <Route><Layout onPageIntent={preparePage}><Routes /></Layout></Route>
    </Switch>
    </Suspense>
    </PageBoundary>
  );
}

export function App({ ssrPath, waitForLatest }: { ssrPath?: string; waitForLatest?: boolean }) {
  void ssrPath;
  return (
    <Router>
      <Switch>
        <Route path="/admin" nest><PageBoundary><Suspense fallback={<Loading />}><AdminApp /></Suspense></PageBoundary></Route>
        <Route>
          <AccessGuard>
          <SettingsProvider waitForLatest={waitForLatest}>
            <AccountProvider>
              <Site />
            </AccountProvider>
          </SettingsProvider>
          </AccessGuard>
        </Route>
      </Switch>
    </Router>
  );
}
