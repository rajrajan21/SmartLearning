import { normalizeSearch, searchCost, type GkIndex, type PaperIndex, type SearchHit } from "@studysmart/shared";
import type { useSettings } from "./settings";
import { boardLabelFor, type BoardOption } from "./boards";
import { publicResource, readPublicJson } from "./publicResource";
import { csv, visibleItems } from "./gk";
import type { LibList } from "./library";
import { loadBooks, readerHref } from "./reader/books";
import { sections, type Result } from "./sharpAiSections";
import { labSubjects, mathsTopics, packLabel, workbenches } from "../pages/VirtualLabWorkbench";

type Settings = ReturnType<typeof useSettings>;
type Scope = "lesson" | "lab" | "paper" | "book" | "library" | "gk";
type Candidate = Result & { terms?: string; scope?: Scope };
const papers = publicResource<PaperIndex>();
const library = publicResource<LibList>();
const gk = publicResource<GkIndex>();
const scopePatterns: [Scope, RegExp][] = [
  ["lab", /\b(?:virtual labs?|labs?|experiments?|simulations?)\b|ஆய்வகம்/gi],
  ["paper", /\b(?:(?:practice|question|sample|exam|previous year|model) papers?|papers?)\b|வினாத்தாள்/gi],
  ["book", /\b(?:textbooks?)\b|பாடப்புத்தகம்/gi],
  ["library", /\b(?:e.library|library|story ?books?|e.books?)\b|நூலகம்/gi],
  ["gk", /\b(?:gk|general knowledge)\b|பொது அறிவு/gi],
  ["lesson", /\b(?:lessons?|chapters?|topics?)\b|பாடம்/gi],
];

export async function findOnSite(input: string, board: string, visibleBoards: BoardOption[], s: Settings) {
  const question = normalizeSearch(input).replace(/^(?:(?:can|could) you |please )?(?:where (?:can|do) i (?:find|study|read|see|try|open)|how (?:can|do) i (?:find|study|read|see|try|open|download|use)|show me|help me (?:find|with)|find|what (?:is|are)|tell me about)\s+/, "").replace(/^the\s+/, "");
  const destinations = sections(s, board);
  const direct = destinations.filter(item => item.keywords.test(question));
  if (direct.length) return { results: direct, partial: false };

  const gradeMatch = /\b(?:class|grade|வகுப்பு)\s*(1[0-2]|[1-9])\b/u.exec(question);
  const grade = gradeMatch ? Number(gradeMatch[1]) : undefined;
  const boards = [...new Set([board, ...visibleBoards.map(item => item.code)])];
  const explicitBoard = /\bcbse\b/.test(question) ? "CBSE" : /\b(?:tnmatric|matric|matriculation|tamil nadu state board|state board)\b/.test(question) ? "TNMATRIC" : undefined;
  const queryBoards = explicitBoard ? boards.filter(code => code.toUpperCase() === explicitBoard) : boards;
  const boardWords = /\b(?:cbse|tnmatric|(?:tn|tamil nadu) matric(?:ulation)?|matric(?:ulation)?|tamil nadu state board|state board)\b/g;
  let words = question.replace(boardWords, " ");
  if (gradeMatch) words = words.replace(gradeMatch[0], " ");
  const scope = scopePatterns.find(([, pattern]) => new RegExp(pattern.source, "i").test(words));
  if (scope) words = words.replace(scope[1], " ");
  words = words.replace(/\b(?:about|for|the|on|in)\b/g, " ").trim().replace(/\s+/g, " ").slice(0, 80);
  if (!words && !grade) return { results: [], partial: false };

  const open = s.get<number[]>("catalog.openClasses");
  const classOk = (level: number) => open.includes(level) && (!grade || grade === level);
  const include = (kind: Scope) => !scope || scope[0] === kind;
  const sources: Promise<Candidate[]>[] = [];
  const tokens = words.split(" ").filter(Boolean);
  const rank = (items: Candidate[]) => items.map(item => {
    const title = normalizeSearch(item.label);
    const cost = searchCost(tokens, normalizeSearch(`${item.label} ${item.terms ?? ""}`));
    const score = cost * 4 + (title === words ? 0 : title.includes(words) ? 1 : 2);
    return { item, score };
  }).filter(x => Number.isFinite(x.score)).sort((a, b) => a.score - b.score).slice(0, 4).map(x => x.item);

  const term = /\b(?:quarterly|half yearly|annual|term)\b/.test(words) && s.get("terms.enabled") === true && s.get("feature.practice") === true;
  const lessonWords = term ? words.replace(/\b(?:quarterly|half yearly|annual|term|papers?)\b/g, "").trim().replace(/^maths?$/, "mathematics") : words;
  if (s.get("feature.search") === true && (include("lesson") || term) && lessonWords) {
    for (const code of queryBoards) {
      const url = `/api/v1/curriculum/boards/${encodeURIComponent(code)}/search?q=${encodeURIComponent(lessonWords)}&limit=50`;
      sources.push(readPublicJson<{ hits: SearchHit[] }>(url).then(({ hits }) => hits.filter(hit => s.openClasses(code).includes(hit.classLevel) && (!grade || grade === hit.classLevel) && (!term || hit.kind === "subject")).slice(0, 4).map(hit => ({
        href: term ? `/term/${code.toLowerCase()}/${hit.classLevel}/${hit.subjectSlug}` : [`/${code.toLowerCase()}`, hit.classLevel, hit.subjectSlug, hit.chapterSlug, hit.topicSlug].filter(part => part !== undefined).join("/"),
        label: s.name(hit.name),
        detail: `${term ? "Term papers" : boardLabelFor(code)} · ${hit.context}`,
      }))));
    }
  }
  if (s.get("feature.virtualLab") === true && include("lab") && words) {
    sources.push(Promise.resolve(rank(workbenches.filter(lab => !grade || lab.grades?.includes(grade)).map(lab => ({
      href: `/virtual-lab/${lab.id}`, label: lab.title, detail: packLabel(lab.pack),
      terms: [lab.id, packLabel(lab.pack), labSubjects.find(item => item.id === lab.subject)?.name, mathsTopics.find(item => item.id === lab.topic)?.name].filter(Boolean).join(" "),
    })))));
  }
  if (s.get("feature.papers") === true && include("paper")) {
    sources.push(papers.read("papers", () => readPublicJson<PaperIndex>("/api/v1/papers")).then(({ papers }) => rank(papers.filter(paper =>
      (!grade || paper.cls === grade) && (s.get("papers.show.lang.hi") !== false || paper.lang !== "hi") &&
      (!explicitBoard || (explicitBoard === "CBSE" ? paper.board === "cbse" || paper.board === "ncert" : paper.board === "matric" || paper.board === "stateboard"))
    ).map(paper => ({
      href: `/papers/${encodeURIComponent(paper.id)}`, label: paper.title, detail: `Question paper · Class ${paper.cls} · ${paper.subject}`,
      terms: `${paper.board} ${paper.subject} ${paper.year ?? ""} ${paper.kind} ${paper.chapters.join(" ")}`,
    })))));
  }
  if (s.get("feature.textbooks") === true && include("book")) {
    sources.push(loadBooks().then(books => rank(books.filter(book => classOk(book.classLevel) && (book.chapters?.length ?? 1) > 0).map(book => ({
      href: readerHref(book), label: book.title, detail: `Textbook · Class ${book.classLevel} · ${book.subject}`, terms: `${book.subject} ${book.language} ${(book.aliases ?? []).join(" ")}`,
    })))));
  }
  if (s.get("feature.library") === true && include("library") && !grade && words) {
    const languages = csv(s.get("library.languagesShown"));
    sources.push(library.read("library", () => readPublicJson<LibList>("/api/v1/library")).then(({ books }) => rank(books.filter(book => !languages.length || languages.includes(book.language)).map(book => ({
      href: `/library/${encodeURIComponent(book.id)}`, label: book.title, detail: `E-Library · ${book.authors.join(", ")}`, terms: `${book.authors.join(" ")} ${book.tags.join(" ")}`,
    })))));
  }
  if (s.get("feature.gk") === true && include("gk") && !grade && words) {
    sources.push(gk.read("gk", () => readPublicJson<GkIndex>("/api/v1/gk/index")).then(index => rank(visibleItems(index, {
      hiddenCats: csv(s.get("gk.categoriesHidden")), hiddenLessons: csv(s.get("gk.lessonsHidden")),
    }).map(item => ({
      href: `/gk/${encodeURIComponent(item.id)}`, label: item.title, detail: item.summary, terms: `${item.summary} ${item.tags.join(" ")}`,
    })))));
  }

  const settled = await Promise.allSettled(sources);
  const groups = settled.flatMap(group => group.status === "fulfilled" ? [group.value] : []);
  // Take a result from each catalogue before filling the remaining slots.
  const results = Array.from({ length: 4 }, (_, index) => groups.flatMap(group => group[index] ?? [])).flat();
  return { results: [...new Map(results.map(item => [item.href, item])).values()].slice(0, 10), partial: settled.some(result => result.status === "rejected") };
}
