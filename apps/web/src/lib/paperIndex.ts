import type { PaperIndex } from "@studysmart/shared";
import { publicResource, readPublicJson } from "./publicResource";

export const paperIndex = publicResource<PaperIndex>();
export const paperListUrl = "/api/v1/papers";
export const preloadPapers = () => paperIndex.read(paperListUrl, () => readPublicJson<PaperIndex>(paperListUrl));
