import { conditions, type Condition } from "../client/src/data/conditions";

/**
 * Public route inventory, derived from the existing pure condition data export.
 * Keep the first record for an identical slug, matching ConditionDetail's find().
 * This does not merge topics, mutate condition data, or introduce redirects.
 */
const registry = new Map<string, Condition>();
for (const condition of conditions) {
  if (!registry.has(condition.slug)) registry.set(condition.slug, condition);
}
export const PUBLIC_CONDITION_REGISTRY: ReadonlyMap<string, Condition> = registry;
export const PUBLIC_CONDITION_SLUGS: readonly string[] = Array.from(registry.keys());

/** Nomination hold only: this alternate FASD route remains publicly available. */
export const CONDITION_SITEMAP_EDITORIAL_HOLDS: ReadonlySet<string> = new Set([
  "fetal-alcohol-spectrum-disorder-fasd",
]);
export const PUBLIC_CONDITION_SITEMAP_SLUGS: readonly string[] =
  PUBLIC_CONDITION_SLUGS.filter(slug => !CONDITION_SITEMAP_EDITORIAL_HOLDS.has(slug));

export function getPublicConditionBySlug(slug: string): Condition | undefined {
  return PUBLIC_CONDITION_REGISTRY.get(slug);
}
