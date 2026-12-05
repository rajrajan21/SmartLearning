import { spawnSync } from "node:child_process";

const englishWords = new Set("the and of to in is it that for was he she you with on as are at his her they this from have had were will by said what when can all we my your there their not but one some who would if or so an be me more into about then out them".split(" "));
const latin = /^\p{Script=Latin}$/u;

function letterCounts(text) {
  const letters = text.match(/\p{Letter}/gu) ?? [];
  return { total: letters.length, other: letters.filter(letter => !latin.test(letter)).length };
}

export function bookLanguage(pdfPath, title) {
  const file = spawnSync("pdftotext", ["-enc", "UTF-8", "-f", "1", "-l", "20", pdfPath, "-"], {
    encoding: "utf8", timeout: 8000, maxBuffer: 2 * 1024 * 1024,
  });
  const text = file.status === 0 ? file.stdout ?? "" : "";
  const body = letterCounts(text);
  const heading = letterCounts(title);
  if (body.total >= 60 && body.other / body.total >= 0.25) return "other";
  const words = text.toLowerCase().match(/\p{Letter}+/gu) ?? [];
  const matches = words.filter(word => englishWords.has(word));
  if (words.length >= 25 && matches.length / words.length >= 0.12 && new Set(matches).size >= 4) return "en";
  if ((heading.other >= 3 && heading.other / heading.total >= 0.35) || words.length >= 100) return "other";
  return "unknown";
}
