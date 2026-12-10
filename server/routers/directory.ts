/**
 * Directory router — handles:
 *  1. DB-backed listing search (39,000+ records from the directory)
 *  2. Public organization suggestion submissions
 *  3. Admin review of suggestions
 */
import { z } from "zod";
import { createHash } from "node:crypto";
import { sql } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { adminProcedure, publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { orgSuggestions, featureRequests } from "../../drizzle/schema";
import { eq, desc } from "drizzle-orm";
import { isHoneypotTriggered } from "../_core/antiSpam";
import { sendApplicantDecisionEmail } from "../_core/notification";
import { conditions } from "../../client/src/data/conditions";
import { getConditionSearchTerms } from "../../shared/conditionSearch";
import { CANADA, USA } from "../../client/src/data/locationHierarchy";
import { VETERANS_BENEFIT_CATEGORIES, VETERANS_MILITARY_BRANCHES, VETERANS_SERVICE_ERAS } from "../../shared/veteransDirectory";
import { NY_DENTAL_WORKBOOK_SOURCE_PREFIX } from "../../shared/nyDentalWorkbook";
import { nyDentalWorkbookBySourceId } from "./nyDentalWorkbook";
import { DIRECTORY_RESOURCE_TOPICS, DIRECTORY_RESOURCE_TOPIC_VALUES, type DirectoryResourceTopic } from "../../shared/directoryResourceTopics";
import { makeRequest, type GeocodingResult } from "../_core/map";

const submitOrgSchema = z.object({
  orgName: z.string().min(2).max(256),
  category: z.string().min(1).max(128),
  region: z.string().min(1).max(64),
  country: z.string().min(1).max(128),
  city: z.string().min(1).max(128),
  state: z.string().max(128).optional(),
  phone: z.string().max(32).optional(),
  website: z.string().url().max(512).optional().or(z.literal("")),
  description: z.string().min(10).max(2000),
  conditions: z.string().max(1000).optional(),
  submitterName: z.string().min(2).max(256),
  submitterEmail: z.string().email().max(320),
  submitterRelationship: z.string().max(128).optional(),
  additionalNotes: z.string().max(1000).optional(),
  websiteConfirm: z.string().max(512).optional(),
});

function safeParseJson(val: string | null | undefined, fallback: unknown) {
  if (!val) return fallback;
  try { return JSON.parse(val); } catch {
    const delimitedValues = val.split(";").map(item => item.trim()).filter(Boolean);
    return delimitedValues.length > 0 ? delimitedValues : fallback;
  }
}

function normalizeDirectoryType(value: unknown): "Professional" | "Organization" | null {
  const normalized = String(value ?? "").trim().toLowerCase();
  if (["professional", "provider", "clinic", "practice"].includes(normalized)) return "Professional";
  if (["organization", "organisation", "nonprofit", "non-profit"].includes(normalized)) return "Organization";
  return null;
}

function normalizedDirectoryKey(value: unknown): string {
  return String(value ?? "").trim().toLowerCase().replace(/\s+/g, " ");
}

function hasMeaningfulDirectoryRecord(row: any, type: "Professional" | "Organization" | null): boolean {
  return Boolean(
    type &&
    normalizedDirectoryKey(row.name) &&
    normalizedDirectoryKey(row.category) &&
    normalizedDirectoryKey(row.country) &&
    (normalizedDirectoryKey(row.city) || normalizedDirectoryKey(row.state) || normalizedDirectoryKey(row.address))
  );
}

import { LISTING_PAGE_INDEXABLE, PUBLIC_LISTING_WHERE, publicAutismSpeaksExclusion } from "../directoryPublic";
export { LISTING_PAGE_INDEXABLE, PUBLIC_LISTING_WHERE };

const directorySearchInputSchema = z.object({
  query: z.string().max(200).optional(),
  condition: z.string().max(200).optional(),
  conditionTerms: z.array(z.string().max(200)).max(12).optional(),
  additionalConditions: z.array(z.string().trim().min(1).max(200)).max(8).optional(),
  conditionMatch: z.enum(["any", "all"]).default("any"),
  resourceTopic: z.enum(DIRECTORY_RESOURCE_TOPIC_VALUES).optional(),
  region: z.string().max(64).optional(),
  country: z.string().max(128).optional(),
  state: z.string().max(128).optional(),
  city: z.string().max(128).optional(),
  service: z.string().max(128).optional(),
  profession: z.string().max(128).optional(),
  insurance: z.string().max(128).optional(),
  language: z.string().max(128).optional(),
  ageGroup: z.enum(["children", "teens", "adolescents", "adults", "seniors", "all_ages"]).optional(),
  visitType: z.enum(["in_office", "telehealth"]).optional(),
  availability: z.enum(["accepting_new_patients", "waitlist"]).optional(),
  telehealth: z.enum(["yes", "no"]).optional(),
  adaAccessible: z.enum(["yes", "no"]).optional(),
  veteranBranch: z.string().max(160).optional(),
  veteranEra: z.string().max(160).optional(),
  veteranBenefit: z.string().max(160).optional(),
  sedationOnly: z.boolean().optional().default(false),
  category: z.string().max(256).optional(),
  type: z.enum(["Organization", "Professional", "all"]).default("all"),
  // Within professionals: medical & therapy vs non-medical helpers (advocates, coaches, educators…).
  professionalGroup: z.enum(["medical", "support"]).optional(),
  sortBy: z.enum(["relevance", "name_asc", "name_desc", "newest", "distance", "state_asc"]).default("relevance"),
  originLat: z.number().min(-90).max(90).optional(),
  originLng: z.number().min(-180).max(180).optional(),
  strictRadiusOnly: z.boolean().optional().default(false),
  radiusKm: z.number().positive().max(5000).optional(),
  limit: z.number().int().min(1).max(50).default(20),
  offset: z.number().int().min(0).default(0),
}).superRefine((value, ctx) => {
  if ((value.originLat === undefined) !== (value.originLng === undefined)) {
    ctx.addIssue({ code: "custom", path: ["originLat"], message: "Provide both origin latitude and longitude." });
  }
  if (value.strictRadiusOnly && (value.originLat === undefined || value.originLng === undefined || !value.radiusKm)) {
    ctx.addIssue({ code: "custom", path: ["radiusKm"], message: "A radius search requires an origin and radius." });
  }
});

type DirectorySearchInput = z.infer<typeof directorySearchInputSchema>;
type DirectoryFacetKey = "resourceTopic" | "category" | "state" | "profession" | "condition" | "insurance" | "language" | "ageGroup" | "visitType" | "availability" | "adaAccessible" | "sedation" | "veteranBranch" | "veteranEra" | "veteranBenefit";

const DIRECTORY_COUNT_CACHE_TTL_MS = 10 * 60_000;
const DIRECTORY_COUNT_CACHE_MAX = 64;
const directoryCountCaches = new WeakMap<object, Map<string, Promise<unknown>>>();

function cachedDirectoryCounts<T>(db: object, input: DirectorySearchInput, load: () => Promise<T>): Promise<T> {
  // Never retain visitor origins or free-text queries, even as cache keys. Counts
  // for those contexts still use all original predicates, without shared caching.
  if (input.query?.trim() || input.originLat !== undefined || input.originLng !== undefined) return load();
  const context = Object.entries(input).filter(([key, value]) => value !== undefined && !["limit", "offset", "sortBy"].includes(key)).sort(([a], [b]) => a.localeCompare(b));
  const key = createHash("sha256").update(JSON.stringify(context)).digest("hex");
  // Shared across servers for a day: the counts only change with the daily data refresh.
  // (Unit tests use an in-memory fake database, so they keep the plain in-memory cache.)
  const persistedLoad = load;
  if (!process.env.VITEST) load = (async () => {
    const stored = await readStoredCounts(db, key);
    if (stored !== undefined) return stored as T;
    const fresh = await persistedLoad();
    if (fresh !== null) void storeCounts(db, key, Object.fromEntries(context), fresh);
    return fresh;
  }) as () => Promise<T>;
  let cache = directoryCountCaches.get(db);
  if (!cache) { cache = new Map(); directoryCountCaches.set(db, cache); }
  const existing = cache.get(key);
  if (existing) return existing as Promise<T>;
  if (cache.size >= DIRECTORY_COUNT_CACHE_MAX) cache.delete(cache.keys().next().value!);
  const pending = load();
  cache.set(key, pending);
  const remove = () => { if (cache.get(key) === pending) cache.delete(key); };
  pending.then(() => {
    // Expire proactively, including when no later request arrives to prune keys.
    const timer = setTimeout(remove, DIRECTORY_COUNT_CACHE_TTL_MS);
    timer.unref?.();
  }, remove);
  return pending;
}


type DirectoryCountsInput = DirectorySearchInput & { professionalChoicesOnly?: boolean };

async function computeDirectoryCounts(db: NonNullable<Awaited<ReturnType<typeof getDb>>>, input: DirectoryCountsInput) {
      const normalizedFreeText = input.query?.trim() ?? "";
      const streetLikeQuery = /\d/.test(normalizedFreeText) && /\b(?:st\.?|street|rd\.?|road|ave\.?|avenue|blvd\.?|boulevard|dr\.?|drive|ln\.?|lane|suite|ste\.?|postal|zip)\b/i.test(normalizedFreeText);
      const locationTermQuery = normalizedFreeText && !streetLikeQuery
        ? await db.execute(sql`SELECT 1 FROM directory_listings WHERE LOWER(TRIM(city)) = LOWER(${normalizedFreeText}) OR LOWER(TRIM(state)) = LOWER(${normalizedFreeText}) OR LOWER(TRIM(country)) = LOWER(${normalizedFreeText}) LIMIT 1`) as unknown as [unknown[], unknown]
        : [[], null] as unknown as [unknown[], unknown];
      if (streetLikeQuery || locationTermQuery[0].length > 0) return null;

      const distanceKmExpression = directoryDistanceExpression(input);
      const professionalInput = { ...input, type: "Professional" as const };
      const organizationInput = { ...input, type: "Organization" as const };
      // Directory provider controls change listing type on selection. Count their
      // destination scope, while other API callers retain explicit mixed scopes.
      const providerChoicesInput = input.professionalChoicesOnly ? professionalInput : input;
      const conditionOptions = Array.from(new Set(conditions.map(condition => condition.name))).sort((a, b) => a.localeCompare(b));

      const [profession, condition, insurance, language, ageGroup, visitType, availability, adaAccessible, sedation, veteranBranch, veteranEra, veteranBenefit, state, resourceTopic, category] = await Promise.all([
        getFacetCountSet(db, providerChoicesInput, "profession", DIRECTORY_FACET_PROFESSIONS, professionPredicate, distanceKmExpression),
        getFacetCountSet(db, input, "condition", conditionOptions, conditionFacetPredicate, distanceKmExpression),
        getFacetCountSet(db, providerChoicesInput, "insurance", DIRECTORY_FACET_INSURANCE, insurancePredicate, distanceKmExpression),
        getDynamicDirectoryFacet(db, providerChoicesInput, "language", distanceKmExpression),
        getFacetCountSet(db, professionalInput, "ageGroup", DIRECTORY_FACET_AGE_GROUPS, ageGroupPredicate, distanceKmExpression),
        getFacetCountSet(db, professionalInput, "visitType", DIRECTORY_FACET_VISIT_TYPES, visitTypePredicate, distanceKmExpression),
        getFacetCountSet(db, professionalInput, "availability", DIRECTORY_FACET_AVAILABILITY, availabilityPredicate, distanceKmExpression),
        getFacetCountSet(db, professionalInput, "adaAccessible", DIRECTORY_FACET_ADA, adaPredicate, distanceKmExpression),
        getFacetCountSet(db, professionalInput, "sedation", ["published"], () => sql`services LIKE '%Published sedation option%'`, distanceKmExpression),
        getFacetCountSet(db, organizationInput, "veteranBranch", VETERANS_MILITARY_BRANCHES, value => veteransFacetPredicate("Veterans branch", value), distanceKmExpression),
        getFacetCountSet(db, organizationInput, "veteranEra", VETERANS_SERVICE_ERAS, value => veteransFacetPredicate("Veterans service era", value), distanceKmExpression),
        getFacetCountSet(db, organizationInput, "veteranBenefit", VETERANS_BENEFIT_CATEGORIES, value => veteransFacetPredicate("Veterans benefit", value), distanceKmExpression),
        getStateFacetCounts(db, input, distanceKmExpression),
        getFacetCountSet(db, input, "resourceTopic", DIRECTORY_RESOURCE_TOPIC_VALUES, value => resourceTopicFacetPredicate(value as DirectoryResourceTopic), distanceKmExpression),
        getDynamicDirectoryFacet(db, input, "category", distanceKmExpression),
      ]);

      return { profession, condition, insurance, language, ageGroup, visitType, availability, adaAccessible, sedation, veteranBranch, veteranEra, veteranBenefit, state, resourceTopic, category };
}

const COUNTS_TABLE = sql.raw("directory_counts_cache");
let countsTableReady: Promise<void> | null = null;
function ensureCountsTable(db: any) {
  countsTableReady ??= db.execute(sql`CREATE TABLE IF NOT EXISTS ${COUNTS_TABLE} (
    cache_key CHAR(64) NOT NULL PRIMARY KEY, input_json TEXT NOT NULL, payload LONGTEXT NOT NULL,
    hits INT NOT NULL DEFAULT 0, updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP)`).then(() => undefined).catch((error: unknown) => { countsTableReady = null; throw error; });
  return countsTableReady;
}
async function readStoredCounts(db: any, key: string): Promise<unknown | undefined> {
  try {
    await ensureCountsTable(db);
    const [row] = getDirectoryRows(await db.execute(sql`SELECT payload FROM ${COUNTS_TABLE} WHERE cache_key = ${key} AND updated_at > NOW() - INTERVAL 26 HOUR LIMIT 1`));
    if (!row) return undefined;
    void db.execute(sql`UPDATE ${COUNTS_TABLE} SET hits = hits + 1 WHERE cache_key = ${key}`).catch(() => undefined);
    return JSON.parse(String(row.payload));
  } catch {
    return undefined;
  }
}
async function storeCounts(db: any, key: string, input: Record<string, unknown>, payload: unknown) {
  try {
    await ensureCountsTable(db);
    await db.execute(sql`INSERT INTO ${COUNTS_TABLE} (cache_key, input_json, payload, hits, updated_at) VALUES (${key}, ${JSON.stringify(input)}, ${JSON.stringify(payload)}, 1, NOW())
      ON DUPLICATE KEY UPDATE payload = VALUES(payload), input_json = VALUES(input_json), updated_at = NOW()`);
  } catch { /* the in-memory cache still serves this server */ }
}

/** Daily: recompute the most-used saved count sets so visitors rarely wait for a fresh one. */
export async function refreshPopularDirectoryCounts(limit = 20) {
  const db = await getDb();
  if (!db) throw new Error("database unavailable");
  await ensureCountsTable(db);
  const rows = getDirectoryRows(await db.execute(sql`SELECT cache_key, input_json FROM ${COUNTS_TABLE} ORDER BY hits DESC, updated_at DESC LIMIT ${limit}`));
  await db.execute(sql`DELETE FROM ${COUNTS_TABLE} WHERE updated_at < NOW() - INTERVAL 3 DAY`);
  let refreshed = 0;
  for (const row of rows) {
    try {
      const input = directorySearchInputSchema.and(z.object({ professionalChoicesOnly: z.boolean().optional() })).parse(JSON.parse(String(row.input_json)));
      const payload = await computeDirectoryCounts(db, input);
      if (payload) { await storeCounts(db, String(row.cache_key), JSON.parse(String(row.input_json)), payload); refreshed += 1; }
    } catch { /* skip a bad saved input */ }
  }
  return { refreshed, of: rows.length };
}

const DIRECTORY_FACET_PROFESSIONS = [
  "Acupuncturist", "Allergist / Immunologist", "Behavior analyst", "Cardiologist", "Chiropractor", "Clinic/center",
  "Clinic/center, Physical Therapy", "Coach / Consultant", "Counselor", "Dentist", "Dermatology",
  "Dermatology, Pediatric Dermatology", "Dermatology, Procedural Dermatology", "Diagnostic Lab", "Dental hygienist",
  "Educator / Tutor", "Emergency Medicine", "ENT Specialist", "Gastroenterologist", "Genetics Clinic",
  "Hospice / Palliative Care", "Hospital", "Imaging Center", "Massage Therapist", "Medical Genetics, Clinical Genetics (m.d.)",
  "Naturopathic Doctor", "Neurologist", "Nurse practitioner", "Nurse Practitioner / PA", "Nutritionist / Dietitian", "OB/GYN",
  "Occupational Therapist", "Occupational Therapy Assistant", "Occupational Therapy Assistant, Feeding, Eating & Swallowing",
  "Oncologist", "Ophthalmologist", "Optometrist", "Oral surgeon", "Otolaryngology, Pediatric Otolaryngology",
  "Pain Medicine, Interventional Pain Medicine", "Pediatric Genetics Clinic", "Pediatric Medical Geneticist", "Pediatrician",
  "Pharmacist", "Physical Therapist", "Physical Therapy Assistant", "Physician", "Primary Care Physician", "Psychiatrist",
  "Psychologist", "Reading Specialist (special Education)", "Rheumatologist", "Sleep Clinic", "Social Worker", "Special educator",
  "Specialist", "Specialist/technologist, Audiology Assistant", "Speech-language pathologist", "Substance Abuse Counselor", "Surgeon",
  "Therapist", "Urologist",
] as const;
const DIRECTORY_FACET_INSURANCE = ["__unknown__", "Aetna", "Anthem BCBS", "Child Health Plus", "Cigna", "Emblem Health", "Empire BlueCross BlueShield", "Fidelis Care", "Healthfirst", "Medicaid", "Medicare", "Oscar Health", "Oxford", "Private insurance", "Self-pay", "UnitedHealthcare"] as const;
const DIRECTORY_FACET_AGE_GROUPS = ["children", "adolescents", "adults", "seniors"] as const;
const DIRECTORY_FACET_VISIT_TYPES = ["in_office", "telehealth"] as const;
const DIRECTORY_FACET_AVAILABILITY = ["accepting_new_patients", "waitlist"] as const;
const DIRECTORY_FACET_ADA = ["yes", "no"] as const;

function getDirectoryRows(result: any): any[] {
  return Array.isArray(result?.[0]) ? result[0] : Array.isArray(result) ? result : [];
}

function directoryStateNameExpression() {
  const expandedState = (hierarchy: typeof USA) => sql`CASE UPPER(TRIM(COALESCE(state, '')))
    ${sql.join(hierarchy.level2.map(({ value, label }) => sql`WHEN ${value.toUpperCase()} THEN ${label.toLowerCase()}`), sql` `)}
    ${hierarchy.region === "usa" ? sql`WHEN 'DISTRICT OF COLUMBIA' THEN 'washington d.c.' WHEN 'WASHINGTON DC' THEN 'washington d.c.'` : sql`WHEN 'QUEBEC' THEN 'québec' WHEN 'NEWFOUNDLAND AND LABRADOR' THEN 'newfoundland & labrador'`}
    ELSE LOWER(TRIM(COALESCE(state, ''))) END`;
  // Expand codes only in their own country; e.g. Australia's WA is not Washington.
  return sql`CASE
    WHEN LOWER(TRIM(country)) IN ('canada', 'ca') THEN ${expandedState(CANADA)}
    WHEN LOWER(TRIM(country)) IN ('usa', 'us', 'u.s.', 'u.s.a.', 'united states', 'united states of america') THEN ${expandedState(USA)}
    ELSE LOWER(TRIM(COALESCE(state, ''))) END`;
}

function directoryStateSelectionPredicate(stateCode: string, fullName: string | undefined, region: string | undefined) {
  const exact = fullName ? sql`(UPPER(TRIM(state)) = ${stateCode} OR LOWER(TRIM(state)) = LOWER(${fullName}))` : sql`UPPER(TRIM(state)) = ${stateCode}`;
  if (region === "canada" && stateCode === "QC") return sql`(${exact} OR LOWER(TRIM(state)) = 'quebec')`;
  if (region === "canada" && stateCode === "NL") return sql`(${exact} OR LOWER(TRIM(state)) = 'newfoundland and labrador')`;
  if (region !== "canada" && stateCode === "DC") return sql`(${exact} OR LOWER(TRIM(state)) IN ('district of columbia', 'washington dc'))`;
  return exact;
}

function directoryStateOrderBy() {
  // Keep this in SQL so the complete match set is ordered before LIMIT/OFFSET.
  const stateSortKey = directoryStateNameExpression();
  return sql`ORDER BY (NULLIF(TRIM(state), '') IS NULL) ASC,
    LOWER(TRIM(country)) ASC, ${stateSortKey} ASC, LOWER(TRIM(name)) ASC, id ASC`;
}

async function getStateFacetCounts(
  db: NonNullable<Awaited<ReturnType<typeof getDb>>>,
  input: DirectorySearchInput,
  distanceKmExpression: ReturnType<typeof sql>,
) {
  const normalizedRegion = sql`CASE
    WHEN LOWER(TRIM(country)) IN ('canada', 'ca') THEN 'canada'
    WHEN LOWER(TRIM(country)) IN ('usa', 'us', 'u.s.', 'u.s.a.', 'united states', 'united states of america') THEN 'usa'
    ELSE NULL END`;
  const result = await db.execute(sql`SELECT ${normalizedRegion} AS facetRegion,
    ${directoryStateNameExpression()} AS facetState, COUNT(*) AS total
    FROM directory_listings ${buildFacetWhere(input, "state", distanceKmExpression)}
    GROUP BY facetRegion, facetState`) as any;
  const values: Record<string, number> = {};
  const canonicalKeys = new Map<string, string>();
  for (const hierarchy of [USA, CANADA]) {
    for (const { label } of hierarchy.level2) {
      const key = `${hierarchy.region}:${label}`;
      values[key] = 0;
      canonicalKeys.set(`${hierarchy.region}:${label.toLowerCase()}`, key);
    }
  }
  let total = 0;
  for (const row of getDirectoryRows(result)) {
    const count = Number(row.total ?? 0);
    total += count;
    const key = canonicalKeys.get(`${row.facetRegion}:${row.facetState}`);
    if (key) values[key] += count;
  }
  return { total, values };
}

function workbookOrLegacyPredicate(workbook: ReturnType<typeof sql>, legacy: ReturnType<typeof sql>) {
  return sql`CASE WHEN sourceId LIKE ${`${NY_DENTAL_WORKBOOK_SOURCE_PREFIX}%`} THEN ${workbook} ELSE ${legacy} END`;
}

function conditionPredicate(terms: string[]) {
  const uniqueTerms = Array.from(new Set(terms.map(term => term.trim()).filter(Boolean)));
  const predicates = uniqueTerms.map(term => {
    // Short condition abbreviations (ADD, ASD, IDD) must be whole tokens, not
    // incidental text such as "address" or "additional" in a service description.
    const shortAlias = /^[a-z0-9]{2,4}$/i.test(term);
    const pattern = `(^|[^[:alnum:]])${term.toLowerCase()}([^[:alnum:]]|$)`;
    const likeTerm = `%${term}%`;
    return shortAlias
      ? workbookOrLegacyPredicate(sql`LOWER(COALESCE(conditions, '')) REGEXP ${pattern}`, sql`(LOWER(COALESCE(conditions, '')) REGEXP ${pattern} OR LOWER(COALESCE(description, '')) REGEXP ${pattern} OR LOWER(COALESCE(services, '')) REGEXP ${pattern} OR LOWER(COALESCE(specialties, '')) REGEXP ${pattern})`)
      : workbookOrLegacyPredicate(sql`conditions LIKE ${likeTerm}`, sql`(conditions LIKE ${likeTerm} OR description LIKE ${likeTerm} OR services LIKE ${likeTerm} OR specialties LIKE ${likeTerm})`);
  });
  return predicates.length > 0 ? sql`(${sql.join(predicates, sql` OR `)})` : sql`1 = 0`;
}

function selectedConditionPredicate(input: DirectorySearchInput) {
  // Synonyms of one condition are always OR; any/all applies only BETWEEN
  // independently selected conditions, never to a condition's aliases.
  const selected = Array.from(new Set([input.condition, ...(input.additionalConditions ?? [])].map(value => value?.trim()).filter((value): value is string => Boolean(value))));
  const groups = selected.map(value => conditionPredicate([
    ...getConditionSearchTerms(value), ...(value === input.condition?.trim() ? input.conditionTerms ?? [] : []),
  ]));
  if (!selected.length && input.conditionTerms?.length) groups.push(conditionPredicate(input.conditionTerms));
  return groups.length ? sql`(${sql.join(groups, input.conditionMatch === "all" ? sql` AND ` : sql` OR `)})` : null;
}

function fixedFacetText(columns: ReturnType<typeof sql>[]) {
  // Fixed catalogue terms never contain a newline. The separator prevents phrases
  // matching across field boundaries, while NULL fields behave like no match.
  return sql`CONCAT_WS(CHAR(10), ${sql.join(columns, sql`, `)})`;
}

function conditionFacetPredicate(option: string) {
  const terms = Array.from(new Set(getConditionSearchTerms(option).map(term => term.trim()).filter(Boolean)));
  // Keep general caller-provided LIKE patterns on the original path. Catalogue
  // labels are literal; reject optimization if future catalogue terms add wildcards.
  if (terms.some(term => /[%_\\\n\r]/.test(term))) return conditionPredicate(terms);
  const text = fixedFacetText([sql`conditions`, sql`description`, sql`services`, sql`specialties`]);
  const matches = (column: ReturnType<typeof sql>) => sql`(${sql.join(terms.map(term => /^[a-z0-9]{2,4}$/i.test(term)
    ? sql`LOWER(${column}) REGEXP ${`(^|[^[:alnum:]])${term.toLowerCase()}([^[:alnum:]]|$)`}`
    : sql`${column} LIKE ${`%${term}%`}`), sql` OR `)})`;
  return workbookOrLegacyPredicate(matches(sql`conditions`), matches(text));
}

function resourceTopicFacetPredicate(value: DirectoryResourceTopic) {
  const topic = DIRECTORY_RESOURCE_TOPICS.find(topic => topic.value === value)!;
  if (topic.terms.some(term => /[%_\\\n\r]/.test(term))) return resourceTopicPredicate(value);
  const text = fixedFacetText([sql`name`, sql`category`, sql`services`, sql`specialties`, sql`description`]);
  return sql`(${sql.join(topic.terms.map(term => sql`${text} LIKE ${`%${term}%`}`), sql` OR `)})`;
}

function resourceTopicPredicate(value: DirectoryResourceTopic) {
  const topic = DIRECTORY_RESOURCE_TOPICS.find(topic => topic.value === value)!;
  return sql`(${sql.join(topic.terms.map(term => {
    const pattern = `%${term}%`;
    return sql`(name LIKE ${pattern} OR category LIKE ${pattern} OR services LIKE ${pattern} OR specialties LIKE ${pattern} OR description LIKE ${pattern})`;
  }), sql` OR `)})`;
}

// Non-medical helpers, recognised from the listing's own category or specialties.
const SUPPORT_PROFESSION_PATTERN = "(advoca|attorney|lawyer|legal|coach|consultant|educator|tutor|teacher|special educat|reading specialist|financial|planner|housing|support group|mentor|navigator|case manag|life skills)";
// Clinical wording wins: a therapist or physician who also coaches stays with medical professionals.
const CLINICAL_PROFESSION_PATTERN = "(therap|physician|nurs|medicine|medical|pediatric|psychiatr|psycholog|dentist|dental|audiolog|speech|neurolog|surgeon|clinic|m\\.d\\.|cota|otr)";
function supportProfessionalPredicate() {
  return sql`((LOWER(COALESCE(category, '')) REGEXP ${SUPPORT_PROFESSION_PATTERN} OR LOWER(COALESCE(specialties, '')) REGEXP ${SUPPORT_PROFESSION_PATTERN})
    AND NOT (LOWER(COALESCE(category, '')) REGEXP ${CLINICAL_PROFESSION_PATTERN} OR LOWER(COALESCE(specialties, '')) REGEXP ${CLINICAL_PROFESSION_PATTERN} OR LOWER(COALESCE(name, '')) REGEXP ${CLINICAL_PROFESSION_PATTERN}))`;
}
function professionalGroupPredicate(group: "medical" | "support") {
  return group === "support" ? supportProfessionalPredicate() : sql`NOT ${supportProfessionalPredicate()}`;
}

function trustedDirectoryCoordinates() {
  // A geocode is not source evidence by itself. Require the retained source page,
  // numbered current address, matching reviewed snapshot, and valid coordinates.
  return sql`coordinateSource = 'published_street_address_geocode'
    AND coordinateAddress IS NOT NULL
    AND LOWER(TRIM(COALESCE(sourceUrl, ''))) REGEXP '^https?://'
    AND LENGTH(TRIM(COALESCE(address, ''))) >= 6 AND address REGEXP '[0-9]'
    AND TRIM(coordinateAddress) = TRIM(address)
    AND lat REGEXP '^-?[0-9]+([.][0-9]+)?$'
    AND lng REGEXP '^-?[0-9]+([.][0-9]+)?$'
    AND CAST(lat AS DECIMAL(10,7)) BETWEEN -90 AND 90
    AND CAST(lng AS DECIMAL(10,7)) BETWEEN -180 AND 180`;
}

// Approximate coordinates from the centre of the listing's ZIP code (old specialneeds.help behaviour).
// Used for distance and closest-first sorting only, never for map pins.
function zipCentroidCoordinates() {
  return sql`coordinateSource = 'zip_centroid'
    AND lat REGEXP '^-?[0-9]+([.][0-9]+)?$'
    AND lng REGEXP '^-?[0-9]+([.][0-9]+)?$'
    AND CAST(lat AS DECIMAL(10,7)) BETWEEN -90 AND 90
    AND CAST(lng AS DECIMAL(10,7)) BETWEEN -180 AND 180`;
}

function directoryDistanceExpression(input: DirectorySearchInput) {
  if (!Number.isFinite(input.originLat) || !Number.isFinite(input.originLng)) return sql`NULL`;
  return sql`CASE WHEN (${trustedDirectoryCoordinates()}) OR (${zipCentroidCoordinates()})
    THEN 6371.0088 * ACOS(LEAST(1, GREATEST(-1,
      COS(RADIANS(${input.originLat!})) * COS(RADIANS(CAST(lat AS DECIMAL(10,7))))
      * COS(RADIANS(CAST(lng AS DECIMAL(10,7))) - RADIANS(${input.originLng!}))
      + SIN(RADIANS(${input.originLat!})) * SIN(RADIANS(CAST(lat AS DECIMAL(10,7))))
    ))) ELSE NULL END`;
}

function professionPredicate(profession: string) {
  const normalizedProfession = profession.trim().toLowerCase();
  const escapedProfession = normalizedProfession.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
  const professionTokenPattern = `(^|[^[:alnum:]])${escapedProfession}([^[:alnum:]]|$)`;

  // A profession is a classification, not a loose keyword. In particular, a
  // provider must not appear in Dentist results because a description mentions
  // a dentist, dental referral, or dental history. Restrict the match to the
  // record's published category or specialty fields and require token boundaries
  // so "Dentistry" cannot masquerade as the profession "Dentist".
  return sql`(
    LOWER(TRIM(COALESCE(category, ''))) REGEXP ${professionTokenPattern}
    OR LOWER(COALESCE(specialties, '')) REGEXP ${professionTokenPattern}
  )`;
}

function veteransFacetPredicate(prefix: "Veterans branch" | "Veterans service era" | "Veterans benefit", value: string) {
  return sql`services LIKE ${`%${prefix}: ${value}%`}`;
}

function insurancePredicate(insurance: string) {
  if (insurance === "__unknown__") return sql`(insurance IS NULL OR TRIM(insurance) = '' OR TRIM(insurance) IN ('[]', 'null'))`;
  const term = `%${insurance}%`;
  return sql`insurance LIKE ${term}`;
}

function ageGroupPredicate(ageGroup: string) {
  if (ageGroup === "children") return sql`(description LIKE '%child%' OR description LIKE '%pediatric%' OR services LIKE '%child%' OR services LIKE '%pediatric%' OR specialties LIKE '%child%' OR specialties LIKE '%pediatric%')`;
  if (ageGroup === "teens" || ageGroup === "adolescents") return sql`(description LIKE '%teen%' OR description LIKE '%adolescent%' OR services LIKE '%teen%' OR services LIKE '%adolescent%' OR specialties LIKE '%teen%' OR specialties LIKE '%adolescent%')`;
  if (ageGroup === "adults") return sql`(description LIKE '%adult%' OR services LIKE '%adult%' OR specialties LIKE '%adult%')`;
  if (ageGroup === "seniors") return sql`(description LIKE '%senior%' OR description LIKE '%geriatric%' OR description LIKE '%older adult%' OR services LIKE '%senior%' OR services LIKE '%geriatric%' OR specialties LIKE '%senior%' OR specialties LIKE '%geriatric%')`;
  return sql`(description LIKE '%all age%' OR description LIKE '%all-age%' OR services LIKE '%all age%' OR services LIKE '%all-age%')`;
}

function visitTypePredicate(visitType: string) {
  const legacy = visitType === "telehealth"
    ? sql`(description LIKE '%telehealth%' OR description LIKE '%virtual visit%' OR description LIKE '%remote visit%' OR services LIKE '%telehealth%' OR services LIKE '%virtual%' OR services LIKE '%remote%')`
    : sql`(description LIKE '%in-office%' OR description LIKE '%in office%' OR services LIKE '%in-office%' OR services LIKE '%in office%')`;
  return workbookOrLegacyPredicate(visitType === "telehealth" ? sql`services LIKE '%Workbook telehealth: yes%'` : sql`1 = 0`, legacy);
}

function availabilityPredicate(availability: string) {
  return availability === "waitlist"
    ? sql`(description LIKE '%waitlist%' OR services LIKE '%waitlist%')`
    : sql`(description LIKE '%accepting new patient%' OR services LIKE '%accepting new patient%')`;
}

function adaPredicate(adaAccessible: string) {
  const legacy = adaAccessible === "no"
    ? sql`(description LIKE '%not ada accessible%' OR description LIKE '%not wheelchair accessible%' OR services LIKE '%not ada accessible%' OR services LIKE '%not wheelchair accessible%')`
    : sql`(description LIKE '%ada accessible%' OR description LIKE '%wheelchair accessible%' OR services LIKE '%ada accessible%' OR services LIKE '%wheelchair accessible%')`;
  return workbookOrLegacyPredicate(sql`services LIKE ${`%Workbook wheelchair access: ${adaAccessible}%`}`, legacy);
}

function buildFacetWhere(input: DirectorySearchInput, exclude: DirectoryFacetKey | null, distanceKmExpression: ReturnType<typeof sql>) {
  const { query, condition, conditionTerms, region, country, state, city, service, profession, insurance, language, ageGroup, visitType, availability, telehealth, adaAccessible, veteranBranch, veteranEra, veteranBenefit, sedationOnly, category, type, strictRadiusOnly, radiusKm } = input;
  const whereParts: ReturnType<typeof sql>[] = [
    sql`id REGEXP '^[0-9]+$'`,
    sql`TRIM(COALESCE(name, '')) <> '' AND TRIM(COALESCE(category, '')) <> '' AND TRIM(COALESCE(country, '')) <> '' AND (TRIM(COALESCE(city, '')) <> '' OR TRIM(COALESCE(state, '')) <> '' OR TRIM(COALESCE(address, '')) <> '')`,
    publicAutismSpeaksExclusion,
  ];
  const add = (facet: DirectoryFacetKey | null, part: ReturnType<typeof sql>) => {
    if (facet === null || facet !== exclude) whereParts.push(part);
  };
  const normalizedQuery = query?.trim() ?? "";
  const normalizedState = state?.trim().toUpperCase();
  const locationHierarchy = region === "canada" ? CANADA : USA;
  const stateNameByCode = Object.fromEntries(locationHierarchy.level2.map(({ value, label }) => [value.toUpperCase(), label]));
  const expandedStateName = normalizedState ? stateNameByCode[normalizedState] : undefined;
  const streetLikeQuery = /\d/.test(normalizedQuery) && /\b(?:st\.?|street|rd\.?|road|ave\.?|avenue|blvd\.?|boulevard|dr\.?|drive|ln\.?|lane|suite|ste\.?|postal|zip)\b/i.test(normalizedQuery);

  if (streetLikeQuery) add(null, sql`1 = 0`);
  if (normalizedQuery && !streetLikeQuery) {
    const likeQuery = `%${normalizedQuery}%`;
    add(null, sql`(name LIKE ${likeQuery} OR description LIKE ${likeQuery} OR services LIKE ${likeQuery} OR specialties LIKE ${likeQuery} OR conditions LIKE ${likeQuery} OR category LIKE ${likeQuery})`);
  }
  const conditionFilter = selectedConditionPredicate(input);
  if (conditionFilter) add("condition", conditionFilter);
  if (input.resourceTopic) add("resourceTopic", resourceTopicPredicate(input.resourceTopic));
  if (region && region !== "all") add(null, sql`region = ${region}`);
  if (country?.trim()) add(null, sql`LOWER(country) = LOWER(${country.trim()})`);
  if (normalizedState) add("state", directoryStateSelectionPredicate(normalizedState, expandedStateName, region));
  if (city?.trim()) add(null, sql`LOWER(city) = LOWER(${city.trim()})`);
  if (service?.trim()) {
    const serviceTerm = `%${service.trim()}%`;
    add(null, sql`(services LIKE ${serviceTerm} OR specialties LIKE ${serviceTerm} OR category LIKE ${serviceTerm} OR description LIKE ${serviceTerm})`);
  }
  if (profession?.trim()) add("profession", professionPredicate(profession.trim()));
  if (insurance?.trim()) add("insurance", insurancePredicate(insurance.trim()));
  if (language?.trim()) {
    const languageTerm = `%${language.trim()}%`;
    add("language", sql`languages LIKE ${languageTerm}`);
  }
  if (ageGroup) add("ageGroup", ageGroupPredicate(ageGroup));
  if (visitType) add("visitType", visitTypePredicate(visitType));
  if (availability) add("availability", availabilityPredicate(availability));
  if (telehealth === "yes") add(null, visitTypePredicate("telehealth"));
  if (telehealth === "no") add(null, workbookOrLegacyPredicate(sql`services LIKE '%Workbook telehealth: no%'`, sql`(description LIKE '%no telehealth%' OR description LIKE '%does not offer telehealth%' OR services LIKE '%no telehealth%' OR services LIKE '%does not offer telehealth%')`));
  if (adaAccessible) add("adaAccessible", adaPredicate(adaAccessible));
  if (veteranBranch?.trim()) add("veteranBranch", veteransFacetPredicate("Veterans branch", veteranBranch.trim()));
  if (veteranEra?.trim()) add("veteranEra", veteransFacetPredicate("Veterans service era", veteranEra.trim()));
  if (veteranBenefit?.trim()) add("veteranBenefit", veteransFacetPredicate("Veterans benefit", veteranBenefit.trim()));
  if (sedationOnly) add("sedation", sql`services LIKE '%Published sedation option%'`);
  if (category?.trim() && category !== "all") add("category", sql`LOWER(TRIM(category)) = LOWER(${category.trim()})`);
  if (type !== "all") add(null, sql`type = ${type}`);
  if (type === "Professional" && input.professionalGroup) add(null, professionalGroupPredicate(input.professionalGroup));
  if (strictRadiusOnly && Number.isFinite(input.originLat) && Number.isFinite(input.originLng) && radiusKm) {
    add(null, sql`${distanceKmExpression} <= ${radiusKm}`);
  }

  return sql`WHERE ${sql.join(whereParts, sql` AND `)}`;
}

async function getFacetCountSet(
  db: NonNullable<Awaited<ReturnType<typeof getDb>>>,
  input: DirectorySearchInput,
  facet: DirectoryFacetKey,
  options: readonly string[],
  predicate: (option: string) => ReturnType<typeof sql>,
  distanceKmExpression: ReturnType<typeof sql>,
) {
  // Imports repeat the same published classifications thousands of times. Apply
  // every active scope/safety predicate BEFORE grouping, then evaluate the exact
  // same classification predicate once per group, weighted by its full row count.
  // Keep sourceId's workbook/non-workbook branch separate without grouping on an
  // otherwise unique source identifier. No narrative becomes workbook evidence.
  const workbookClass = sql`CASE WHEN sourceId LIKE ${`${NY_DENTAL_WORKBOOK_SOURCE_PREFIX}%`} THEN ${NY_DENTAL_WORKBOOK_SOURCE_PREFIX} ELSE NULL END`;
  const groupedColumns = facet === "profession" ? sql`category, specialties`
    : facet === "condition" ? sql`conditions, description, services, specialties, ${workbookClass} AS sourceId`
    : null;
  // HEX keys prevent a case/accent-insensitive DB collation from merging source
  // strings whose REGEXP behavior differs; include the columns for strict SQL modes.
  // Group by the SELECT position for the source class so its parameters precede
  // the WHERE parameters, just as in the ungrouped aggregate.
  const groupBy = facet === "profession" ? sql`category, specialties, HEX(category), HEX(specialties)`
    : sql`conditions, description, services, specialties, HEX(conditions), HEX(description), HEX(services), HEX(specialties), 5`;
  const from = groupedColumns
    ? sql`(SELECT ${groupedColumns}, COUNT(*) AS facetWeight FROM directory_listings ${buildFacetWhere(input, facet, distanceKmExpression)} GROUP BY ${groupBy}) AS facetGroups`
    : sql`directory_listings ${buildFacetWhere(input, facet, distanceKmExpression)}`;
  const weight = groupedColumns ? sql`facetWeight` : sql`1`;
  const total = groupedColumns ? sql`COALESCE(SUM(facetWeight), 0)` : sql`COUNT(*)`;
  // Inlining fixed labels allows TiDB to compile constant expressions once. Keep
  // escaped profession patterns parameterized: MySQL literal backslash handling
  // must not change token matching. Caller-supplied filters always stay parameters.
  const selectParts = options.map((option, index) => {
    const match = predicate(option);
    if (facet !== "profession" || !/[\\^$.*+?()[\]{}|]/.test(option)) match.inlineParams();
    return sql`SUM(CASE WHEN ${match} THEN ${weight} ELSE 0 END) AS ${sql.raw(`facet_${index}`)}`;
  });
  const result = await db.execute(sql`SELECT ${total} AS total, ${sql.join(selectParts, sql`, `)} FROM ${from}`) as any;
  const row = getDirectoryRows(result)[0] ?? {};
  return {
    total: Number(row.total ?? 0),
    values: Object.fromEntries(options.map((option, index) => [option, Number(row[`facet_${index}`] ?? 0)])),
  };
}

async function getDynamicDirectoryFacet(
  db: NonNullable<Awaited<ReturnType<typeof getDb>>>, input: DirectorySearchInput,
  facet: "category" | "language", distanceKmExpression: ReturnType<typeof sql>,
) {
  const column = facet === "category" ? sql`category` : sql`languages`;
  const result = await db.execute(sql`SELECT ${column} AS facetValue, COUNT(*) AS total
    FROM directory_listings ${buildFacetWhere(input, facet, distanceKmExpression)} GROUP BY ${column}`);
  const values: Record<string, number> = facet === "language" ? { English: 0 } : {};
  let total = 0;
  for (const row of getDirectoryRows(result)) {
    const count = Number(row.total ?? 0);
    total += count;
    const raw = facet === "category" ? [row.facetValue] : safeParseJson(row.facetValue, []);
    const options = Array.isArray(raw) ? raw : typeof raw === "string" ? [raw] : [];
    for (const value of Array.from(new Set(options.filter((value): value is string => typeof value === "string").map(value => value.trim()).filter(value => value && value !== "null")))) {
      // Avoid prototype-key collisions in source-provided labels.
      Object.defineProperty(values, value, { value: (Object.hasOwn(values, value) ? values[value] : 0) + count, writable: true, enumerable: true, configurable: true });
    }
  }
  return { total, values };
}

export const directoryRouter = router({
  /** Explicit ZIP lookup only; no IP/device inference or visitor-location storage. */
  resolveUsZip: publicProcedure
    .input(z.object({ zip: z.string().trim().regex(/^\d{5}(?:-\d{4})?$/, "Enter a valid U.S. ZIP code.") }))
    .mutation(async ({ input }) => {
      const postalCode = input.zip.slice(0, 5);
      let timeout: ReturnType<typeof setTimeout> | undefined;
      let result: GeocodingResult;
      try {
        result = await Promise.race([
          makeRequest<GeocodingResult>("/maps/api/geocode/json", { components: `postal_code:${postalCode}|country:US` }),
          new Promise<never>((_, reject) => {
            timeout = setTimeout(() => reject(new Error("timeout")), 8_000);
          }),
        ]);
      } catch {
        // Provider messages can contain request URLs/credentials. Never surface them.
        throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "ZIP lookup is temporarily unavailable. Please try again." });
      } finally {
        if (timeout) clearTimeout(timeout);
      }
      if (result?.status === "ZERO_RESULTS") {
        throw new TRPCError({ code: "NOT_FOUND", message: "No U.S. location was found for that ZIP code." });
      }
      if (result?.status !== "OK" || !Array.isArray(result.results)) {
        throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "ZIP lookup is temporarily unavailable. Please try again." });
      }
      for (const candidate of result.results) {
        const components = candidate.address_components;
        if (!Array.isArray(components) || !candidate.types?.includes("postal_code")) continue;
        const component = (type: string) => components.find(item => item.types.includes(type));
        if (component("country")?.short_name !== "US" || component("postal_code")?.long_name.slice(0, 5) !== postalCode) continue;
        const lat = candidate.geometry?.location?.lat;
        const lng = candidate.geometry?.location?.lng;
        if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) continue;
        return { lat, lng, postalCode, state: component("administrative_area_level_1")?.short_name, city: component("locality")?.long_name ?? component("postal_town")?.long_name };
      }
      throw new TRPCError({ code: "NOT_FOUND", message: "No matching U.S. ZIP location was returned. Try another ZIP code." });
    }),

  /**
   * Search the DB-backed directory of 39,000+ organizations and professionals.
   * Supports keyword search, region/state/category/type filters, and pagination.
   */
  search: publicProcedure
    .input(directorySearchInputSchema)
    .query(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) return { results: [], total: 0 };

      const { query, condition, conditionTerms, region, country, state, city, service, profession, insurance, language, ageGroup, visitType, availability, telehealth, adaAccessible, veteranBranch, veteranEra, veteranBenefit, sedationOnly, category, type, sortBy, originLat, originLng, strictRadiusOnly, radiusKm, limit, offset } = input;
      const hasDistanceOrigin = Number.isFinite(originLat) && Number.isFinite(originLng);
      const q = query?.trim() ? `%${query.trim()}%` : null;
      const normalizedFreeText = query?.trim() ?? "";
      const likeQ = q ?? "%";

      // Build the WHERE conditions using sql template
      const hasQuery = !!q;
      const hasRegion = !!(region && region !== "all");
      const normalizedCountry = country?.trim();
      const hasCountry = !!normalizedCountry;
      const normalizedState = state?.trim().toUpperCase();
      const locationHierarchy = region === "canada" ? CANADA : USA;
      const stateNameByCode = Object.fromEntries(locationHierarchy.level2.map(({ value, label }) => [value.toUpperCase(), label]));
      const expandedStateName = normalizedState ? stateNameByCode[normalizedState] : undefined;
      const hasState = !!normalizedState;
      const normalizedCity = city?.trim();
      const hasCity = !!normalizedCity;
      const normalizedService = service?.trim();
      const hasService = !!normalizedService;
      const normalizedProfession = profession?.trim();
      const hasProfession = !!normalizedProfession;
      const normalizedInsurance = insurance?.trim();
      const hasInsurance = !!normalizedInsurance;
      const normalizedLanguage = language?.trim();
      const hasLanguage = !!normalizedLanguage;
      const hasPublishedSedation = sedationOnly === true;
      const hasCategory = !!(category?.trim() && category !== "all");
      const hasType = type !== "all";
      const streetLikeQuery = /\d/.test(normalizedFreeText) && /\b(?:st\.?|street|rd\.?|road|ave\.?|avenue|blvd\.?|boulevard|dr\.?|drive|ln\.?|lane|suite|ste\.?|postal|zip)\b/i.test(normalizedFreeText);
      const locationTermQuery = hasQuery && !streetLikeQuery
        ? await db.execute(sql`SELECT 1 FROM directory_listings WHERE LOWER(TRIM(city)) = LOWER(${normalizedFreeText}) OR LOWER(TRIM(state)) = LOWER(${normalizedFreeText}) OR LOWER(TRIM(country)) = LOWER(${normalizedFreeText}) LIMIT 1`) as unknown as [unknown[], unknown]
        : [[], null] as unknown as [unknown[], unknown];
      const exactLocationQuery = streetLikeQuery || locationTermQuery[0].length > 0;
      if (exactLocationQuery) {
        return { results: [], total: 0, queryRejectedAsLocation: true };
      }
      // Provider coordinates are trusted only when the row explicitly records that
      // they were derived from that listing's published street address. Visitor
      // coordinates are received only for this query and are never persisted.
      const distanceKmExpression = directoryDistanceExpression(input);

      // Compose WHERE clause pieces
      const whereParts: ReturnType<typeof sql>[] = [];
      // Historical imports contain a small number of shifted columns. A true public
      // directory listing has a numeric primary key, name, category, country, and at
      // least one location value. Apply this before counting, ordering, or rendering
      // so sparse source-detail filters cannot report records the UI must suppress.
      whereParts.push(sql`id REGEXP '^[0-9]+$'`);
      whereParts.push(sql`TRIM(COALESCE(name, '')) <> '' AND TRIM(COALESCE(category, '')) <> '' AND TRIM(COALESCE(country, '')) <> '' AND (TRIM(COALESCE(city, '')) <> '' OR TRIM(COALESCE(state, '')) <> '' OR TRIM(COALESCE(address, '')) <> '')`);
      whereParts.push(publicAutismSpeaksExclusion);
      if (hasQuery) {
        // Free-text search intentionally excludes address and geographic fields. Location
        // belongs to the dedicated country/state/city controls, not a provider match.
        whereParts.push(sql`(name LIKE ${likeQ} OR description LIKE ${likeQ} OR services LIKE ${likeQ} OR specialties LIKE ${likeQ} OR conditions LIKE ${likeQ} OR category LIKE ${likeQ})`);
      }
      const conditionFilter = selectedConditionPredicate(input);
      if (conditionFilter) whereParts.push(conditionFilter);
      if (input.resourceTopic) whereParts.push(resourceTopicPredicate(input.resourceTopic));
      if (hasRegion) {
        whereParts.push(sql`region = ${region}`);
      }
      if (hasCountry) {
        whereParts.push(sql`LOWER(country) = LOWER(${normalizedCountry!})`);
      }
      if (hasState) {
        whereParts.push(directoryStateSelectionPredicate(normalizedState!, expandedStateName, region));
      }
      if (hasCity) {
        whereParts.push(sql`LOWER(city) = LOWER(${normalizedCity!})`);
      }
      if (hasService) {
        const serviceTerm = `%${normalizedService}%`;
        whereParts.push(sql`(services LIKE ${serviceTerm} OR specialties LIKE ${serviceTerm} OR category LIKE ${serviceTerm} OR description LIKE ${serviceTerm})`);
      }
      if (hasProfession) {
        whereParts.push(professionPredicate(normalizedProfession!));
      }
      if (hasInsurance) {
        if (normalizedInsurance === "__unknown__") {
          whereParts.push(sql`(insurance IS NULL OR TRIM(insurance) = '' OR TRIM(insurance) IN ('[]', 'null'))`);
        } else {
          const insuranceTerm = `%${normalizedInsurance}%`;
          whereParts.push(sql`insurance LIKE ${insuranceTerm}`);
        }
      }
      if (hasLanguage) {
        const languageTerm = `%${normalizedLanguage}%`;
        whereParts.push(sql`languages LIKE ${languageTerm}`);
      }
      if (ageGroup === "children") {
        whereParts.push(sql`(description LIKE '%child%' OR description LIKE '%pediatric%' OR services LIKE '%child%' OR services LIKE '%pediatric%' OR specialties LIKE '%child%' OR specialties LIKE '%pediatric%')`);
      }
      if (ageGroup === "teens" || ageGroup === "adolescents") {
        whereParts.push(sql`(description LIKE '%teen%' OR description LIKE '%adolescent%' OR services LIKE '%teen%' OR services LIKE '%adolescent%' OR specialties LIKE '%teen%' OR specialties LIKE '%adolescent%')`);
      }
      if (ageGroup === "adults") {
        whereParts.push(sql`(description LIKE '%adult%' OR services LIKE '%adult%' OR specialties LIKE '%adult%')`);
      }
      if (ageGroup === "seniors") {
        whereParts.push(sql`(description LIKE '%senior%' OR description LIKE '%geriatric%' OR description LIKE '%older adult%' OR services LIKE '%senior%' OR services LIKE '%geriatric%' OR specialties LIKE '%senior%' OR specialties LIKE '%geriatric%')`);
      }
      if (ageGroup === "all_ages") {
        whereParts.push(sql`(description LIKE '%all age%' OR description LIKE '%all-age%' OR services LIKE '%all age%' OR services LIKE '%all-age%')`);
      }
      if (telehealth === "yes") {
        whereParts.push(visitTypePredicate("telehealth"));
      }
      if (telehealth === "no") {
        whereParts.push(workbookOrLegacyPredicate(sql`services LIKE '%Workbook telehealth: no%'`, sql`(description LIKE '%no telehealth%' OR description LIKE '%does not offer telehealth%' OR services LIKE '%no telehealth%' OR services LIKE '%does not offer telehealth%')`));
      }
      if (visitType === "telehealth") {
        whereParts.push(visitTypePredicate("telehealth"));
      }
      if (visitType === "in_office") {
        whereParts.push(visitTypePredicate("in_office"));
      }
      if (availability === "accepting_new_patients") {
        whereParts.push(sql`(description LIKE '%accepting new patient%' OR services LIKE '%accepting new patient%')`);
      }
      if (availability === "waitlist") {
        whereParts.push(sql`(description LIKE '%waitlist%' OR services LIKE '%waitlist%')`);
      }
      if (adaAccessible === "yes") {
        whereParts.push(adaPredicate("yes"));
      }
      if (adaAccessible === "no") {
        whereParts.push(adaPredicate("no"));
      }
      if (hasPublishedSedation) {
        whereParts.push(sql`services LIKE '%Published sedation option%'`);
      }
      if (veteranBranch?.trim()) whereParts.push(sql`services LIKE ${`%Veterans branch: ${veteranBranch.trim()}%`}`);
      if (veteranEra?.trim()) whereParts.push(sql`services LIKE ${`%Veterans service era: ${veteranEra.trim()}%`}`);
      if (veteranBenefit?.trim()) whereParts.push(sql`services LIKE ${`%Veterans benefit: ${veteranBenefit.trim()}%`}`);
      if (hasCategory) {
        whereParts.push(sql`LOWER(TRIM(category)) = LOWER(${category!.trim()})`);
      }
      if (hasType) {
        whereParts.push(sql`type = ${type}`);
      }
      if (type === "Professional" && input.professionalGroup) whereParts.push(professionalGroupPredicate(input.professionalGroup));
      if (strictRadiusOnly && hasDistanceOrigin && radiusKm) {
        whereParts.push(sql`${distanceKmExpression} <= ${radiusKm}`);
      }

      const whereClause = whereParts.length > 0
        ? sql`WHERE ${sql.join(whereParts, sql` AND `)}`
        : sql``;

      // Get total count
      const countResult = await db.execute(
        sql`SELECT COUNT(*) as cnt FROM directory_listings ${whereClause}`
      ) as any;
      const total = Number(countResult[0]?.[0]?.cnt ?? countResult[0]?.cnt ?? 0);

      // Get paginated results
      // Build ORDER BY based on sortBy
      const orderByClause = sortBy === "name_asc"
        ? sql`ORDER BY name ASC, id ASC`
        : sortBy === "name_desc"
        ? sql`ORDER BY name DESC, id ASC`
        : sortBy === "state_asc"
        ? directoryStateOrderBy()
        : sortBy === "newest"
        ? sql`ORDER BY id DESC`
        : sortBy === "distance" && hasDistanceOrigin
        ? sql`ORDER BY (${distanceKmExpression} IS NULL) ASC, ${distanceKmExpression} ASC, name ASC, id ASC`
        : sortBy === "distance"
        ? sql`ORDER BY featured DESC, verified DESC, rating DESC, name ASC, id ASC`
        : sql`ORDER BY featured DESC, verified DESC, rating DESC, name ASC, id ASC`;

      const rowsResult = await db.execute(
        sql`SELECT id, sourceId, sourceUrl, name, type, category, region, country, state, city,
                   address, phone, website, description, services, conditions, 
                   specialties, insurance, languages, rating, reviews, verified, featured,
                   CASE WHEN ${trustedDirectoryCoordinates()} THEN CAST(lat AS DECIMAL(10,7)) ELSE NULL END AS trustedLat,
                   CASE WHEN ${zipCentroidCoordinates()} THEN 1 ELSE 0 END AS approximateDistance,
                   CASE WHEN ${trustedDirectoryCoordinates()} THEN CAST(lng AS DECIMAL(10,7)) ELSE NULL END AS trustedLng,
                   ${distanceKmExpression} AS distanceKm
            FROM directory_listings 
            ${whereClause}
            ${orderByClause}
            LIMIT ${limit} OFFSET ${offset}`
      ) as any;

      const rawRows = Array.isArray(rowsResult[0]) ? rowsResult[0] : rowsResult;

      const seen = new Set<string>();
      const results = rawRows.flatMap((row: any) => {
        const normalizedType = normalizeDirectoryType(row.type);
        if (!hasMeaningfulDirectoryRecord(row, normalizedType)) return [];
        // Each eligible database ID is one counted listing. Shared practice sites
        // are not identities: distinct offices/providers must survive pagination.
        const dedupeKey = String(row.id);
        if (seen.has(dedupeKey)) return [];
        seen.add(dedupeKey);
        return [{
          id: row.id,
          sourceId: row.sourceId,
          sourceUrl: row.sourceUrl,
          workbookEvidence: nyDentalWorkbookBySourceId.get(row.sourceId) ?? null,
          name: String(row.name).trim(),
          type: normalizedType,
          category: String(row.category).trim(),
          region: row.region,
          country: String(row.country).trim(),
          state: typeof row.state === "string" ? row.state.trim() : null,
          city: typeof row.city === "string" ? row.city.trim() : null,
          address: typeof row.address === "string" ? row.address.trim() : null,
          phone: row.phone,
          website: row.website,
          description: row.description,
          services: safeParseJson(row.services, []),
          conditions: safeParseJson(row.conditions, []),
          specialties: safeParseJson(row.specialties, []),
          insurance: safeParseJson(row.insurance, []),
          lat: row.trustedLat != null && Number.isFinite(Number(row.trustedLat)) ? Number(row.trustedLat) : null,
          lng: row.trustedLng != null && Number.isFinite(Number(row.trustedLng)) ? Number(row.trustedLng) : null,
          coordinateSource: row.trustedLat != null && row.trustedLng != null ? "published_street_address_geocode" : null,
          coordinateAddress: row.trustedLat != null && row.trustedLng != null ? row.address : null,
          distanceKm: row.distanceKm != null && Number.isFinite(Number(row.distanceKm)) ? Number(row.distanceKm) : null,
          distanceApproximate: Number(row.approximateDistance) === 1,
          languages: safeParseJson(row.languages, []),
          rating: row.rating ? parseFloat(row.rating) : null,
          reviews: row.reviews ?? 0,
          verified: Boolean(row.verified),
          featured: Boolean(row.featured),
        }];
      });

      return { results, total };
    }),

  /**
   * Count complete public records matching each visible filter choice. Conditions,
   * topics, professions, insurance, categories and languages follow the requested
   * listing type; clinical/Veterans facets retain their own scopes. Each facet excludes only its own active value.
   */
  getFilterCounts: publicProcedure
    .input(directorySearchInputSchema.and(z.object({ professionalChoicesOnly: z.boolean().optional() })))
    .query(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) return null;

      return cachedDirectoryCounts(db, input, () => computeDirectoryCounts(db, input));
    }),

  /** One profession/state browse page, read from the precomputed browse index. */
  browsePage: publicProcedure
    .input(z.object({ slug: z.string().regex(/^[a-z0-9-]{1,64}$/), state: z.string().max(64).optional(), page: z.number().int().min(1).max(200).default(1) }))
    .query(async ({ input }) => getBrowsePage(input.slug, input.state ?? null, input.page)),

  /** Everything a listing's own page needs: public fields, similar listings nearby, and whether it is indexable. */
  getListingPage: publicProcedure
    .input(z.object({ id: z.number().int().positive() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;
      const result = await db.execute(sql`SELECT id, sourceId, sourceUrl, name, type, category, region, country, state, city,
          address, phone, website, description, services, conditions, specialties, insurance, languages, rating, reviews,
          verified, featured, ${LISTING_PAGE_INDEXABLE} AS indexable
        FROM directory_listings WHERE id = ${input.id} AND ${PUBLIC_LISTING_WHERE} LIMIT 1`) as any;
      const row = getDirectoryRows(result)[0];
      const type = row ? normalizeDirectoryType(row.type) : null;
      if (!row || !hasMeaningfulDirectoryRecord(row, type)) return null;
      const str = (value: unknown) => (typeof value === "string" && value.trim() ? value.trim() : null);
      const state = str(row.state);
      const category = str(row.category);
      let similar: Array<{ id: number; name: string; category: string | null; city: string | null; state: string | null }> = [];
      let similarTotal = 0;
      if (state && category) {
        // Exact column values (no functions on the columns) so the (state, category) index is used.
        const sameScope = sql`state = ${row.state} AND category = ${row.category} AND id <> ${input.id} AND type = ${row.type} AND ${PUBLIC_LISTING_WHERE}`;
        const [similarRows, countRows] = await Promise.all([
          db.execute(sql`SELECT id, name, category, city, state FROM directory_listings WHERE ${sameScope}
            ORDER BY (TRIM(COALESCE(city, '')) = ${str(row.city) ?? ""}) DESC, featured DESC, verified DESC, id ASC LIMIT 6`),
          db.execute(sql`SELECT COUNT(*) AS total FROM directory_listings WHERE ${sameScope}`),
        ]);
        similar = getDirectoryRows(similarRows).map((item: any) => ({ id: Number(item.id), name: String(item.name).trim(), category: str(item.category), city: str(item.city), state: str(item.state) }));
        similarTotal = Number(getDirectoryRows(countRows)[0]?.total ?? 0);
      }
      return {
        id: Number(row.id),
        name: String(row.name).trim(),
        type,
        category,
        country: str(row.country),
        state,
        city: str(row.city),
        address: str(row.address),
        phone: str(row.phone),
        website: str(row.website),
        sourceUrl: str(row.sourceUrl),
        description: str(row.description),
        services: safeParseJson(row.services, []) as string[],
        conditions: safeParseJson(row.conditions, []) as string[],
        specialties: safeParseJson(row.specialties, []) as string[],
        insurance: safeParseJson(row.insurance, []) as string[],
        languages: safeParseJson(row.languages, []) as string[],
        rating: row.rating ? parseFloat(row.rating) : null,
        reviews: Number(row.reviews ?? 0),
        verified: Boolean(row.verified),
        featured: Boolean(row.featured),
        indexable: Number(row.indexable) === 1,
        similar,
        similarTotal,
      };
    }),

  /** Get a single listing by ID */
  getListing: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;

      const result = await db.execute(
        sql`SELECT * FROM directory_listings WHERE id = ${input.id} AND ${publicAutismSpeaksExclusion} LIMIT 1`
      ) as any;
      const rows = Array.isArray(result[0]) ? result[0] : result;
      if (!rows[0]) return null;
      const row = rows[0];
      return {
        ...row,
        workbookEvidence: nyDentalWorkbookBySourceId.get(row.sourceId) ?? null,
        services: safeParseJson(row.services, []),
        conditions: safeParseJson(row.conditions, []),
        specialties: safeParseJson(row.specialties, []),
        insurance: safeParseJson(row.insurance, []),
        languages: safeParseJson(row.languages, []),
        verified: Boolean(row.verified),
        featured: Boolean(row.featured),
        rating: row.rating ? parseFloat(row.rating) : null,
      };
    }),

  /** Get counts per region for the directory stats */
  getRegionCounts: publicProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) return {};

      const result = await db.execute(
        sql`SELECT region, COUNT(*) as cnt FROM directory_listings WHERE ${publicAutismSpeaksExclusion} GROUP BY region`
      ) as any;
      const rows = Array.isArray(result[0]) ? result[0] : result;

      const counts: Record<string, number> = {};
      for (const row of rows) {
        counts[row.region] = Number(row.cnt);
      }
      return counts;
    }),

  /** Public, aggregate-only coverage snapshot for the directory UI. */
  getCoverageReport: publicProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) return { total: 0, addressPresent: 0, sourceRecord: 0, sourceLinked: 0, regions: [] as Array<{ region: string; total: number; professionals: number; organizations: number; addressPresent: number; sourceRecord: number; sourceLinked: number }> };
      const result = await db.execute(sql`
        SELECT region,
               COUNT(*) AS total,
               SUM(type = 'Professional') AS professionals,
               SUM(type = 'Organization') AS organizations,
               SUM(CASE WHEN address REGEXP '[0-9]' THEN 1 ELSE 0 END) AS addressPresent,
               SUM(CASE WHEN TRIM(COALESCE(sourceId, '')) <> '' THEN 1 ELSE 0 END) AS sourceRecord,
               SUM(CASE WHEN sourceUrl REGEXP '^https?://' AND address REGEXP '[0-9]' THEN 1 ELSE 0 END) AS sourceLinked
        FROM directory_listings
        WHERE id REGEXP '^[0-9]+$'
          AND TRIM(COALESCE(name, '')) <> ''
          AND TRIM(COALESCE(category, '')) <> ''
          AND TRIM(COALESCE(country, '')) <> ''
          AND (TRIM(COALESCE(city, '')) <> '' OR TRIM(COALESCE(state, '')) <> '' OR TRIM(COALESCE(address, '')) <> '')
          AND ${publicAutismSpeaksExclusion}
        GROUP BY region
        ORDER BY total DESC, region ASC
      `) as any;
      const rows = getDirectoryRows(result).map((row: any) => ({
        region: String(row.region ?? "all"),
        total: Number(row.total ?? 0),
        professionals: Number(row.professionals ?? 0),
        organizations: Number(row.organizations ?? 0),
        addressPresent: Number(row.addressPresent ?? 0),
        sourceRecord: Number(row.sourceRecord ?? 0),
        sourceLinked: Number(row.sourceLinked ?? 0),
      }));
      return {
        total: rows.reduce((sum: number, row: { total: number }) => sum + row.total, 0),
        addressPresent: rows.reduce((sum: number, row: { addressPresent: number }) => sum + row.addressPresent, 0),
        sourceRecord: rows.reduce((sum: number, row: { sourceRecord: number }) => sum + row.sourceRecord, 0),
        sourceLinked: rows.reduce((sum: number, row: { sourceLinked: number }) => sum + row.sourceLinked, 0),
        regions: rows,
      };
    }),

  /** Public: submit an organization suggestion */
  submitOrgSuggestion: publicProcedure
    .input(submitOrgSchema)
    .mutation(async ({ input }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");
      await db.insert(orgSuggestions).values({
        orgName: input.orgName,
        category: input.category,
        region: input.region,
        country: input.country,
        city: input.city,
        state: input.state ?? null,
        phone: input.phone ?? null,
        website: input.website || null,
        description: input.description,
        conditions: input.conditions ?? null,
        submitterName: input.submitterName,
        submitterEmail: input.submitterEmail,
        submitterRelationship: input.submitterRelationship ?? null,
        additionalNotes: input.additionalNotes ?? null,
        status: "pending",
      });
      return { success: true };
    }),

  /** Protected: list all suggestions (admin use) */
  listOrgSuggestions: adminProcedure
    .input(z.object({
      status: z.enum(["pending", "approved", "rejected", "all"]).default("pending"),
    }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      const rows = await db
        .select()
        .from(orgSuggestions)
        .where(input.status !== "all" ? eq(orgSuggestions.status, input.status) : undefined)
        .orderBy(desc(orgSuggestions.createdAt))
        .limit(200);
      return rows;
    }),

  /** Administrator: approve or reject one organization suggestion without publishing it automatically. */
  reviewOrgSuggestion: adminProcedure
    .input(z.object({
      id: z.number().int().positive(),
      status: z.enum(["approved", "rejected"]),
      adminNotes: z.string().max(3_000).optional(),
    }).superRefine((value, ctx) => {
      if (value.status === "rejected" && !value.adminNotes?.trim()) ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." });
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");
      const [suggestion] = await db.select().from(orgSuggestions).where(eq(orgSuggestions.id, input.id)).limit(1);
      if (!suggestion) throw new Error("Organization suggestion not found");
      await db.update(orgSuggestions).set({
        status: input.status,
        adminNotes: input.adminNotes?.trim() || null,
        reviewedAt: new Date(),
      }).where(eq(orgSuggestions.id, input.id));
      const emailDelivered = suggestion.status === "pending"
        ? await sendApplicantDecisionEmail({
            to: suggestion.submitterEmail,
            recipientName: suggestion.submitterName,
            submissionLabel: `organization suggestion for ${suggestion.orgName}`,
            decision: input.status,
            nextSteps: input.status === "approved"
              ? "Your suggestion has been approved for our directory process. We may contact the organization for any details needed before a public listing is finalized."
              : "You are welcome to reply with additional context or corrections if they would help a future review.",
            decisionNote: input.adminNotes,
          })
        : false;
      return { success: true, emailDelivered };
    }),

  /** Public: submit a feature request */
  submitFeatureRequest: publicProcedure
    .input(z.object({
      title: z.string().min(5).max(256),
      description: z.string().min(10).max(2000),
      category: z.enum(["general", "directory", "conditions", "tools", "mobile", "accessibility", "other"]).default("general"),
      priority: z.enum(["low", "medium", "high"]).default("medium"),
      submitterName: z.string().max(256).optional(),
      submitterEmail: z.string().email().max(320).optional().or(z.literal("")),
      websiteConfirm: z.string().max(512).optional(),
    }))
    .mutation(async ({ input }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
      const db = await getDb();
      if (!db) throw new Error("DB unavailable");
      await db.insert(featureRequests).values({
        title: input.title,
        description: input.description,
        category: input.category,
        priority: input.priority,
        submitterName: input.submitterName ?? null,
        submitterEmail: input.submitterEmail || null,
        status: "new",
        votes: 0,
      });
      return { success: true };
    }),

  /** Admin: list all feature requests */
  listFeatureRequests: protectedProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(featureRequests).orderBy(desc(featureRequests.createdAt));
    }),

  /** Admin: update feature request status */
  updateFeatureRequestStatus: adminProcedure
    .input(z.object({
      id: z.number(),
      status: z.enum(["new", "under_review", "planned", "in_progress", "completed", "declined"]),
      adminNotes: z.string().max(1000).optional(),
    }).superRefine((input, ctx) => {
      if (input.status === "declined" && !input.adminNotes?.trim()) {
        ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A denial note is required." });
      }
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("DB unavailable");
      await db.update(featureRequests)
        .set({ status: input.status, adminNotes: input.adminNotes ?? null })
        .where(eq(featureRequests.id, input.id));
      return { success: true };
    }),

  /** Public: get per-state and per-province listing counts for map tooltips */
  getStateCounts: publicProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) return {} as Record<string, number>;
      const rows = await db.execute(sql`
        SELECT state, COUNT(*) as cnt
        FROM directory_listings
        WHERE state IS NOT NULL AND state != '' AND ${publicAutismSpeaksExclusion}
        GROUP BY state
      `);
      const result: Record<string, number> = {};
      const data = Array.isArray(rows) ? rows[0] : rows;
      if (Array.isArray(data)) {
        for (const row of data as Array<{ state: string; cnt: number | string }>) {
          if (row.state) result[row.state] = Number(row.cnt);
        }
      }
      return result;
    }),

  /** Public: live U.S./Canada and state/province metrics for the homepage map. */
  getUsMapMetrics: publicProcedure
    .query(async () => {
      const db = await getDb();
      const empty = { total: 0, professionals: 0, organizations: 0, conditionGuides: conditions.length, conditionTaggedListings: 0 };
      if (!db) return { usa: empty, states: {} as Record<string, typeof empty>, canada: empty, provinces: {} as Record<string, typeof empty> };

      const [usaRows, stateRows, canadaRows, provinceRows] = await Promise.all([
        db.execute(sql`
          SELECT COUNT(*) AS total,
                 SUM(type = 'Professional') AS professionals,
                 SUM(type = 'Organization') AS organizations,
                 SUM(CASE WHEN conditions IS NOT NULL AND TRIM(conditions) NOT IN ('', '[]', 'null') THEN 1 ELSE 0 END) AS conditionTaggedListings
          FROM directory_listings
          WHERE region = 'usa' AND ${publicAutismSpeaksExclusion}
        `),
        db.execute(sql`
          SELECT state,
                 COUNT(*) AS total,
                 SUM(type = 'Professional') AS professionals,
                 SUM(type = 'Organization') AS organizations,
                 SUM(CASE WHEN conditions IS NOT NULL AND TRIM(conditions) NOT IN ('', '[]', 'null') THEN 1 ELSE 0 END) AS conditionTaggedListings
          FROM directory_listings
          WHERE region = 'usa' AND state IS NOT NULL AND state != '' AND ${publicAutismSpeaksExclusion}
          GROUP BY state
        `),
        db.execute(sql`
          SELECT COUNT(*) AS total,
                 SUM(type = 'Professional') AS professionals,
                 SUM(type = 'Organization') AS organizations,
                 SUM(CASE WHEN conditions IS NOT NULL AND TRIM(conditions) NOT IN ('', '[]', 'null') THEN 1 ELSE 0 END) AS conditionTaggedListings
          FROM directory_listings
          WHERE LOWER(region) = 'canada' AND ${publicAutismSpeaksExclusion}
        `),
        db.execute(sql`
          SELECT state,
                 COUNT(*) AS total,
                 SUM(type = 'Professional') AS professionals,
                 SUM(type = 'Organization') AS organizations,
                 SUM(CASE WHEN conditions IS NOT NULL AND TRIM(conditions) NOT IN ('', '[]', 'null') THEN 1 ELSE 0 END) AS conditionTaggedListings
          FROM directory_listings
          WHERE LOWER(region) = 'canada' AND state IS NOT NULL AND state != '' AND ${publicAutismSpeaksExclusion}
          GROUP BY state
        `),
      ]);

      const usaData = (Array.isArray(usaRows) ? usaRows[0] : usaRows) as unknown as Array<Record<string, number | string>>;
      const usaRow = usaData?.[0] ?? {};
      const normalize = (row: Record<string, number | string>) => ({
        total: Number(row.total ?? 0),
        professionals: Number(row.professionals ?? 0),
        organizations: Number(row.organizations ?? 0),
        conditionGuides: conditions.length,
        conditionTaggedListings: Number(row.conditionTaggedListings ?? 0),
      });
      const stateCodeByName = Object.fromEntries(USA.level2.map(({ value, label }) => [label.toUpperCase(), value]));
      const states: Record<string, ReturnType<typeof normalize>> = {};
      const stateData = (Array.isArray(stateRows) ? stateRows[0] : stateRows) as unknown as Array<Record<string, number | string>>;
      for (const row of stateData ?? []) {
        const rawState = String(row.state ?? "").trim().toUpperCase();
        const state = stateCodeByName[rawState] ?? rawState;
        if (!state) continue;
        const incoming = normalize(row);
        const existing = states[state];
        states[state] = existing
          ? {
              total: existing.total + incoming.total,
              professionals: existing.professionals + incoming.professionals,
              organizations: existing.organizations + incoming.organizations,
              conditionGuides: conditions.length,
              conditionTaggedListings: existing.conditionTaggedListings + incoming.conditionTaggedListings,
            }
          : incoming;
      }
      for (const { value } of USA.level2) {
        states[value] ??= { ...empty };
      }
      const canadaData = (Array.isArray(canadaRows) ? canadaRows[0] : canadaRows) as unknown as Array<Record<string, number | string>>;
      const canadaRow = canadaData?.[0] ?? {};
      const provinceCodeByName = {
        ...Object.fromEntries(CANADA.level2.map(({ value, label }) => [label.toUpperCase(), value])),
        "NEWFOUNDLAND AND LABRADOR": "NL",
        "NEWFOUNDLAND & LABRADOR": "NL",
        "QUEBEC": "QC",
        "QUÉBEC": "QC",
      } as Record<string, string>;
      const provinces: Record<string, ReturnType<typeof normalize>> = {};
      const provinceData = (Array.isArray(provinceRows) ? provinceRows[0] : provinceRows) as unknown as Array<Record<string, number | string>>;
      for (const row of provinceData ?? []) {
        const rawProvince = String(row.state ?? "").trim().toUpperCase();
        const province = provinceCodeByName[rawProvince] ?? rawProvince;
        if (!province) continue;
        const incoming = normalize(row);
        const existing = provinces[province];
        provinces[province] = existing
          ? {
              total: existing.total + incoming.total,
              professionals: existing.professionals + incoming.professionals,
              organizations: existing.organizations + incoming.organizations,
              conditionGuides: conditions.length,
              conditionTaggedListings: existing.conditionTaggedListings + incoming.conditionTaggedListings,
            }
          : incoming;
      }
      for (const { value } of CANADA.level2) {
        provinces[value] ??= { ...empty };
      }
      return { usa: normalize(usaRow), states, canada: normalize(canadaRow), provinces };
    }),
});


/** Public listing counts per US state for one browse-page filter (used by the sitemap). */
export async function countBrowsePageByState(filter: Record<string, unknown>) {
  const db = await getDb();
  if (!db) throw new Error("database unavailable");
  const input = directorySearchInputSchema.parse(filter);
  return getStateFacetCounts(db, input, directoryDistanceExpression(input));
}

// ---------------------------------------------------------------------------
// Browse-page index: which public listings belong on each /directory/:slug page,
// precomputed so a page (and its per-state counts) is one indexed lookup instead
// of a full scan. Rebuilt daily by cron; rebuilding swaps in a complete new table.
// ---------------------------------------------------------------------------
const BROWSE_INDEX = "directory_browse_index";

export async function rebuildBrowseIndex(pages: ReadonlyArray<{ slug: string; filter: Record<string, unknown> }>) {
  const db = await getDb();
  if (!db) throw new Error("database unavailable");
  const fresh = sql.raw(`${BROWSE_INDEX}_new`);
  await db.execute(sql`DROP TABLE IF EXISTS ${fresh}`);
  await db.execute(sql`CREATE TABLE ${fresh} (
    slug VARCHAR(64) NOT NULL, listing_id INT NOT NULL, state_name VARCHAR(128) NULL, rank_no INT NOT NULL,
    PRIMARY KEY (slug, listing_id), KEY slug_rank (slug, rank_no), KEY slug_state_rank (slug, state_name, rank_no))`);
  const counts: Record<string, number> = {};
  for (const page of pages) {
    const input = directorySearchInputSchema.parse(page.filter);
    const where = buildFacetWhere(input, null, directoryDistanceExpression(input));
    await db.execute(sql`INSERT INTO ${fresh} (slug, listing_id, state_name, rank_no)
      SELECT ${page.slug}, id,
        CASE WHEN LOWER(TRIM(country)) IN ('usa', 'us', 'u.s.', 'u.s.a.', 'united states', 'united states of america') THEN ${directoryStateNameExpression()} ELSE NULL END,
        ROW_NUMBER() OVER (ORDER BY featured DESC, verified DESC, rating DESC, name ASC, id ASC)
      FROM directory_listings ${where}`);
    const [row] = getDirectoryRows(await db.execute(sql`SELECT COUNT(*) AS total FROM ${fresh} WHERE slug = ${page.slug}`));
    counts[page.slug] = Number(row?.total ?? 0);
  }
  const live = sql.raw(BROWSE_INDEX);
  const old = sql.raw(`${BROWSE_INDEX}_old`);
  await db.execute(sql`CREATE TABLE IF NOT EXISTS ${live} LIKE ${fresh}`);
  await db.execute(sql`DROP TABLE IF EXISTS ${old}`);
  await db.execute(sql`RENAME TABLE ${live} TO ${old}, ${fresh} TO ${live}`);
  await db.execute(sql`DROP TABLE IF EXISTS ${old}`);
  browsePageCache.clear();
  return counts;
}

const browsePageCache = new Map<string, { at: number; value: unknown }>();
const BROWSE_CACHE_MS = 15 * 60 * 1000;

/** Per-state counts for every browse page (sitemap and page links). */
export async function browseStateCounts(): Promise<Record<string, Record<string, number>>> {
  const db = await getDb();
  if (!db) throw new Error("database unavailable");
  const rows = getDirectoryRows(await db.execute(sql`SELECT slug, COALESCE(state_name, '') AS state_name, COUNT(*) AS total FROM ${sql.raw(BROWSE_INDEX)} GROUP BY slug, state_name`));
  const out: Record<string, Record<string, number>> = {};
  for (const row of rows) (out[String(row.slug)] ??= {})[String(row.state_name)] = Number(row.total);
  return out;
}

export async function getBrowsePage(slug: string, stateName: string | null, page: number) {
  const key = `${slug}|${stateName ?? ""}|${page}`;
  const hit = browsePageCache.get(key);
  if (hit && Date.now() - hit.at < BROWSE_CACHE_MS) return hit.value as BrowsePageResult;
  const db = await getDb();
  if (!db) throw new Error("database unavailable");
  const table = sql.raw(BROWSE_INDEX);
  const scope = stateName ? sql`b.slug = ${slug} AND b.state_name = ${stateName.toLowerCase()}` : sql`b.slug = ${slug}`;
  const offset = (page - 1) * 24;
  const [rows, totals, states] = await Promise.all([
    db.execute(sql`SELECT l.id, l.name, l.category, l.city, l.state, l.phone, l.conditions
      FROM ${table} b JOIN directory_listings l ON l.id = b.listing_id
      WHERE ${scope} ORDER BY b.rank_no ASC LIMIT 24 OFFSET ${offset}`),
    db.execute(sql`SELECT COUNT(*) AS total FROM ${table} b WHERE ${scope}`),
    db.execute(sql`SELECT state_name, COUNT(*) AS total FROM ${table} WHERE slug = ${slug} AND state_name IS NOT NULL AND state_name <> '' GROUP BY state_name`),
  ]);
  const str = (value: unknown) => (typeof value === "string" && value.trim() ? value.trim() : null);
  const value: BrowsePageResult = {
    total: Number(getDirectoryRows(totals)[0]?.total ?? 0),
    results: getDirectoryRows(rows).map((row: any) => ({
      id: Number(row.id), name: String(row.name).trim(), category: str(row.category), city: str(row.city), state: str(row.state), phone: str(row.phone),
      conditions: (safeParseJson(row.conditions, []) as unknown[]).filter((item): item is string => typeof item === "string"),
    })),
    states: getDirectoryRows(states).map((row: any) => ({ state: String(row.state_name), count: Number(row.total) })),
  };
  browsePageCache.set(key, { at: Date.now(), value });
  return value;
}

export type BrowsePageResult = {
  total: number;
  results: Array<{ id: number; name: string; category: string | null; city: string | null; state: string | null; phone: string | null; conditions: string[] }>;
  states: Array<{ state: string; count: number }>;
};
