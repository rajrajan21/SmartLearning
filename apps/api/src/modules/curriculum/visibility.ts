import { catalogIsHidden, catalogKey, catalogVisibilityKey, hiddenCatalogKeys } from "@studysmart/shared";
import type { CurriculumRepository } from "./repository.js";
import type { SettingsService } from "../settings/service.js";

export async function visibilityRules(settings: SettingsService) {
  return hiddenCatalogKeys((await settings.all())[catalogVisibilityKey]);
}

export function visibleCurriculum(repo: CurriculumRepository, settings: SettingsService): CurriculumRepository {
  return {
    ...repo,
    async listBoards() {
      const [rows, hidden] = await Promise.all([repo.listBoards(), visibilityRules(settings)]);
      return rows.filter(board => !catalogIsHidden(hidden, catalogKey(board.boardCode)));
    },
    async listYears(board) {
      return (await visibilityRules(settings)).has(catalogKey(board)) ? [] : repo.listYears(board);
    },
    async getBoard(board, year) {
      const hidden = await visibilityRules(settings);
      if (catalogIsHidden(hidden, catalogKey(board))) return null;
      const data = await repo.getBoard(board, year);
      if (!data || hidden.size === 0) return data;
      return {
        ...data,
        classes: data.classes.filter(c => !catalogIsHidden(hidden, catalogKey(board, c.classLevel))).map(c => ({
          ...c,
          subjects: c.subjects.filter(s => !catalogIsHidden(hidden, catalogKey(board, c.classLevel, s.slug))).map(s => ({
            ...s,
            chapters: s.chapters.filter(ch => !catalogIsHidden(hidden, catalogKey(board, c.classLevel, s.slug, ch.slug))).map(ch => ({
              ...ch,
              topics: ch.topics.filter(t => !catalogIsHidden(hidden, catalogKey(board, c.classLevel, s.slug, ch.slug, t.slug))),
            })),
          })),
        })),
      };
    },
    async getTopic(board, cls, subject, chapter, topic) {
      const hidden = await visibilityRules(settings);
      if (catalogIsHidden(hidden, catalogKey(board, cls, subject, chapter, topic))) return null;
      const data = await repo.getTopic(board, cls, subject, chapter, topic);
      if (!data || hidden.size === 0) return data;
      const allowed = (ref: NonNullable<typeof data.next>) => !catalogIsHidden(hidden, catalogKey(board, ref.classLevel, ref.subjectSlug, ref.chapterSlug, ref.topicSlug));
      return { ...data, next: data.next && allowed(data.next) ? data.next : null, previous: data.previous && allowed(data.previous) ? data.previous : null, prerequisites: data.prerequisites.filter(allowed), unlocks: data.unlocks.filter(allowed) };
    },
    async search(board, q, limit = 20) {
      const hidden = await visibilityRules(settings);
      if (catalogIsHidden(hidden, catalogKey(board))) return [];
      if (!hidden.size) return repo.search(board, q, limit);
      const rows = await repo.search(board, q, 50);
      return rows.filter(r => !catalogIsHidden(hidden, catalogKey(board, r.classLevel, r.subjectSlug, r.chapterSlug, r.topicSlug))).slice(0, limit);
    },
    async diff(board, from, to) {
      const hidden = await visibilityRules(settings);
      if (catalogIsHidden(hidden, catalogKey(board))) return null;
      const result = await repo.diff(board, from, to);
      if (!result || !hidden.size) return result;
      const allowed = (row: typeof result.addedChapters[number]) => !catalogIsHidden(hidden, catalogKey(board, row.classLevel, row.subjectSlug, row.chapter));
      return { ...result, addedChapters: result.addedChapters.filter(allowed), removedChapters: result.removedChapters.filter(allowed), textbookChanges: result.textbookChanges.filter(row => !catalogIsHidden(hidden, catalogKey(board, row.classLevel, row.subjectSlug))) };
    },
    async coverage(board, year) {
      if (catalogIsHidden(await visibilityRules(settings), catalogKey(board))) return null;
      return repo.coverage(board, year);
    },
  };
}
