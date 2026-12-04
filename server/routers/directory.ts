/**
 * Directory router — handles:
 *  1. DB-backed listing search (39,000+ records from the directory)
 *  2. Public organization suggestion submissions
 *  3. Admin review of suggestions
 */
import { z } from "zod";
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

// Ability Village's public Resource Alignment Policy excludes Autism Speaks from
// directory discovery. Keep any legacy import rows out of public search, direct
// detail responses, and public counts without destructively purging audit history.
const publicAutismSpeaksExclusion = sql`LOWER(name) NOT LIKE '%autism speaks%'
  AND LOWER(COALESCE(website, '')) NOT LIKE '%autismspeaks.org%'
  AND LOWER(COALESCE(sourceUrl, '')) NOT LIKE '%autismspeaks.org%'`;

const directorySearchInputSchema = z.object({
  query: z.string().max(200).optional(),
  condition: z.string().max(200).optional(),
  conditionTerms: z.array(z.string().max(200)).max(12).optional(),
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
  category: z.string().max(128).optional(),
  type: z.enum(["Organization", "Professional", "all"]).default("all"),
  sortBy: z.enum(["relevance", "name_asc", "name_desc", "newest", "distance", "state_asc"]).default("relevance"),
  originLat: z.number().min(-90).max(90).optional(),
  originLng: z.number().min(-180).max(180).optional(),
  strictRadiusOnly: z.boolean().optional().default(false),
  radiusKm: z.number().positive().max(5000).optional(),
  limit: z.number().min(1).max(50).default(20),
  offset: z.number().min(0).default(0),
});

type DirectorySearchInput = z.infer<typeof directorySearchInputSchema>;
type DirectoryFacetKey = "state" | "profession" | "condition" | "insurance" | "language" | "ageGroup" | "visitType" | "availability" | "adaAccessible" | "sedation" | "veteranBranch" | "veteranEra" | "veteranBenefit";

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
    const likeTerm = `%${term}%`;
    return workbookOrLegacyPredicate(sql`conditions LIKE ${likeTerm}`, sql`(conditions LIKE ${likeTerm} OR description LIKE ${likeTerm} OR services LIKE ${likeTerm} OR specialties LIKE ${likeTerm})`);
  });
  return predicates.length > 0 ? sql`(${sql.join(predicates, sql` OR `)})` : sql`1 = 0`;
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
    if (facet !== exclude) whereParts.push(part);
  };
  const normalizedQuery = query?.trim() ?? "";
  const normalizedConditionTerms = Array.from(new Set([condition, ...(conditionTerms ?? [])].map(term => term?.trim()).filter((term): term is string => Boolean(term))));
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
  if (normalizedConditionTerms.length > 0) add("condition", conditionPredicate(normalizedConditionTerms));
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
  if (category?.trim() && category !== "all") add(null, sql`category LIKE ${`%${category.trim()}%`}`);
  if (type !== "all") add(null, sql`type = ${type}`);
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
  const selectParts = options.map((option, index) => sql`SUM(CASE WHEN ${predicate(option)} THEN 1 ELSE 0 END) AS ${sql.raw(`facet_${index}`)}`);
  const result = await db.execute(sql`SELECT COUNT(*) AS total, ${sql.join(selectParts, sql`, `)} FROM directory_listings ${buildFacetWhere(input, facet, distanceKmExpression)}`) as any;
  const row = getDirectoryRows(result)[0] ?? {};
  return {
    total: Number(row.total ?? 0),
    values: Object.fromEntries(options.map((option, index) => [option, Number(row[`facet_${index}`] ?? 0)])),
  };
}

export const directoryRouter = router({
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
      if (hasDistanceOrigin && !ctx.user) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Sign in to sort listings by distance." });
      }
      const q = query?.trim() ? `%${query.trim()}%` : null;
      const normalizedFreeText = query?.trim() ?? "";
      const normalizedConditionTerms = Array.from(new Set(
        [condition, ...(conditionTerms ?? [])]
          .map(term => term?.trim())
          .filter((term): term is string => Boolean(term))
      ));
      const likeQ = q ?? "%";

      // Build the WHERE conditions using sql template
      const hasQuery = !!q;
      const hasCondition = normalizedConditionTerms.length > 0;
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
      const distanceKmExpression = hasDistanceOrigin
        ? sql`CASE WHEN coordinateSource = 'published_street_address_geocode'
                    AND coordinateAddress IS NOT NULL
                    AND lat REGEXP '^-?[0-9]+(\\.[0-9]+)?$'
                    AND lng REGEXP '^-?[0-9]+(\\.[0-9]+)?$'
                   THEN 6371.0088 * ACOS(LEAST(1, GREATEST(-1,
                     COS(RADIANS(${originLat!})) * COS(RADIANS(CAST(lat AS DECIMAL(10,7))))
                     * COS(RADIANS(CAST(lng AS DECIMAL(10,7))) - RADIANS(${originLng!}))
                     + SIN(RADIANS(${originLat!})) * SIN(RADIANS(CAST(lat AS DECIMAL(10,7))))
                   ))) ELSE NULL END`
        : sql`NULL`;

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
      if (hasCondition) {
        whereParts.push(conditionPredicate(normalizedConditionTerms));
      }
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
        whereParts.push(sql`category LIKE ${`%${category}%`}`);
      }
      if (hasType) {
        whereParts.push(sql`type = ${type}`);
      }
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
        ? sql`ORDER BY name ASC`
        : sortBy === "name_desc"
        ? sql`ORDER BY name DESC`
        : sortBy === "state_asc"
        ? directoryStateOrderBy()
        : sortBy === "newest"
        ? sql`ORDER BY id DESC`
        : sortBy === "distance" && hasDistanceOrigin
        ? sql`ORDER BY (${distanceKmExpression} IS NULL) ASC, ${distanceKmExpression} ASC, name ASC`
        : sortBy === "distance"
        ? sql`ORDER BY featured DESC, verified DESC, rating DESC, name ASC`
        : sql`ORDER BY featured DESC, verified DESC, rating DESC, name ASC`;

      const rowsResult = await db.execute(
        sql`SELECT id, sourceId, sourceUrl, name, type, category, region, country, state, city,
                   address, phone, website, description, services, conditions, 
                   specialties, insurance, languages, rating, reviews, verified, featured,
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
        const dedupeKey = normalizedDirectoryKey(row.website)
          ? `website:${normalizedDirectoryKey(row.website)}`
          : [normalizedType, row.name, row.address, row.city, row.state, row.country].map(normalizedDirectoryKey).join("|");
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
          distanceKm: row.distanceKm != null && Number.isFinite(Number(row.distanceKm)) ? Number(row.distanceKm) : null,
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
   * Count complete public records matching each visible filter choice. Conditions
   * follow the requested listing type; provider and Veterans facets retain their
   * own scopes. Each facet excludes only its own active value.
   */
  getFilterCounts: publicProcedure
    .input(directorySearchInputSchema)
    .query(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) return null;

      const hasDistanceOrigin = Number.isFinite(input.originLat) && Number.isFinite(input.originLng);
      if (hasDistanceOrigin && !ctx.user) {
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Sign in to sort listings by distance." });
      }

      const normalizedFreeText = input.query?.trim() ?? "";
      const streetLikeQuery = /\d/.test(normalizedFreeText) && /\b(?:st\.?|street|rd\.?|road|ave\.?|avenue|blvd\.?|boulevard|dr\.?|drive|ln\.?|lane|suite|ste\.?|postal|zip)\b/i.test(normalizedFreeText);
      const locationTermQuery = normalizedFreeText && !streetLikeQuery
        ? await db.execute(sql`SELECT 1 FROM directory_listings WHERE LOWER(TRIM(city)) = LOWER(${normalizedFreeText}) OR LOWER(TRIM(state)) = LOWER(${normalizedFreeText}) OR LOWER(TRIM(country)) = LOWER(${normalizedFreeText}) LIMIT 1`) as unknown as [unknown[], unknown]
        : [[], null] as unknown as [unknown[], unknown];
      if (streetLikeQuery || locationTermQuery[0].length > 0) return null;

      const distanceKmExpression = hasDistanceOrigin
        ? sql`CASE WHEN coordinateSource = 'published_street_address_geocode'
                    AND coordinateAddress IS NOT NULL
                    AND lat REGEXP '^-?[0-9]+(\.[0-9]+)?$'
                    AND lng REGEXP '^-?[0-9]+(\.[0-9]+)?$'
                   THEN 6371.0088 * ACOS(LEAST(1, GREATEST(-1,
                     COS(RADIANS(${input.originLat!})) * COS(RADIANS(CAST(lat AS DECIMAL(10,7))))
                     * COS(RADIANS(CAST(lng AS DECIMAL(10,7))) - RADIANS(${input.originLng!}))
                     + SIN(RADIANS(${input.originLat!})) * SIN(RADIANS(CAST(lat AS DECIMAL(10,7))))
                   ))) ELSE NULL END`
        : sql`NULL`;
      const professionalInput = { ...input, type: "Professional" as const };
      const organizationInput = { ...input, type: "Organization" as const };
      const conditionOptions = Array.from(new Set(conditions.map(condition => condition.name))).sort((a, b) => a.localeCompare(b));

      const [profession, condition, insurance, language, ageGroup, visitType, availability, adaAccessible, sedation, veteranBranch, veteranEra, veteranBenefit, state] = await Promise.all([
        getFacetCountSet(db, professionalInput, "profession", DIRECTORY_FACET_PROFESSIONS, professionPredicate, distanceKmExpression),
        getFacetCountSet(db, input, "condition", conditionOptions, option => conditionPredicate(getConditionSearchTerms(option)), distanceKmExpression),
        getFacetCountSet(db, professionalInput, "insurance", DIRECTORY_FACET_INSURANCE, insurancePredicate, distanceKmExpression),
        getFacetCountSet(db, professionalInput, "language", ["English"], option => sql`languages LIKE ${`%${option}%`}`, distanceKmExpression),
        getFacetCountSet(db, professionalInput, "ageGroup", DIRECTORY_FACET_AGE_GROUPS, ageGroupPredicate, distanceKmExpression),
        getFacetCountSet(db, professionalInput, "visitType", DIRECTORY_FACET_VISIT_TYPES, visitTypePredicate, distanceKmExpression),
        getFacetCountSet(db, professionalInput, "availability", DIRECTORY_FACET_AVAILABILITY, availabilityPredicate, distanceKmExpression),
        getFacetCountSet(db, professionalInput, "adaAccessible", DIRECTORY_FACET_ADA, adaPredicate, distanceKmExpression),
        getFacetCountSet(db, professionalInput, "sedation", ["published"], () => sql`services LIKE '%Published sedation option%'`, distanceKmExpression),
        getFacetCountSet(db, organizationInput, "veteranBranch", VETERANS_MILITARY_BRANCHES, value => veteransFacetPredicate("Veterans branch", value), distanceKmExpression),
        getFacetCountSet(db, organizationInput, "veteranEra", VETERANS_SERVICE_ERAS, value => veteransFacetPredicate("Veterans service era", value), distanceKmExpression),
        getFacetCountSet(db, organizationInput, "veteranBenefit", VETERANS_BENEFIT_CATEGORIES, value => veteransFacetPredicate("Veterans benefit", value), distanceKmExpression),
        getStateFacetCounts(db, input, distanceKmExpression),
      ]);

      return { profession, condition, insurance, language, ageGroup, visitType, availability, adaAccessible, sedation, veteranBranch, veteranEra, veteranBenefit, state };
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
