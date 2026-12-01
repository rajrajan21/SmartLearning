import { catalogIsHidden, catalogKey, catalogVisibilityKey, hiddenCatalogKeys } from "@studysmart/shared";
import type { useSettings } from "./settings";

export function isTextbookPilotClass(board: string, level: number, settings: ReturnType<typeof useSettings>) {
  return board.toLowerCase() === "tnmatric" && level === 7 && settings.get("feature.classroom") === true
    && !catalogIsHidden(hiddenCatalogKeys(settings.get(catalogVisibilityKey)), catalogKey(board, level), "2");
}
