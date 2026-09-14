import type { VeteransStateNavigatorEntry } from "@/data/veteransStateNavigator";

export const VETERANS_HELP_CATEGORIES = [
  "County & local offices",
  "Regional & field offices",
  "Tribal Veteran support",
  "Statewide & state offices",
] as const;

export type VeteransHelpCategory = (typeof VETERANS_HELP_CATEGORIES)[number];

/**
 * Categories describe the documented help-finder model, never a benefit amount,
 * eligibility decision, or guarantee of service. They are derived from the
 * source-backed localModel wording supplied with the navigator.
 */
export function getVeteransHelpCategories(entry: VeteransStateNavigatorEntry): VeteransHelpCategory[] {
  const model = entry.localModel.toLowerCase();
  const categories: VeteransHelpCategory[] = [];

  if (/(county|parish|city\/town|local|district)/.test(model)) {
    categories.push("County & local offices");
  }
  if (/(regional|field office|island)/.test(model)) {
    categories.push("Regional & field offices");
  }
  if (model.includes("tribal")) {
    categories.push("Tribal Veteran support");
  }
  if (/(statewide|state veterans|state service|state field|state benefits|state and local|small statewide)/.test(model)) {
    categories.push("Statewide & state offices");
  }

  return categories.length > 0 ? categories : ["Statewide & state offices"];
}

export function matchesVeteransStateSearch(entry: VeteransStateNavigatorEntry, searchTerm: string): boolean {
  const normalizedTerm = searchTerm.trim().toLocaleLowerCase();
  if (!normalizedTerm) return true;

  return `${entry.state} ${entry.localModel}`.toLocaleLowerCase().includes(normalizedTerm);
}
