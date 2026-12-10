import type { FaqCategory } from "./types";

/** Conditions with a full restored FAQ (each loads as its own chunk). */
export const FULL_FAQ_LOADERS: Record<string, () => Promise<{ FAQ: FaqCategory[] }>> = {
  "autism-spectrum-disorder": () => import("./autism"),
  adhd: () => import("./adhd"),
  "cerebral-palsy": () => import("./cerebralPalsy"),
  "down-syndrome": () => import("./downSyndrome"),
  epilepsy: () => import("./epilepsy"),
};

export function hasFullFaq(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(FULL_FAQ_LOADERS, slug);
}
