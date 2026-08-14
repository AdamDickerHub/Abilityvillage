/**
 * Directory router — handles:
 *  1. DB-backed listing search (39,000+ records from the directory)
 *  2. Public organization suggestion submissions
 *  3. Admin review of suggestions
 */
import { z } from "zod";
import { sql } from "drizzle-orm";
import { adminProcedure, publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { makeRequest, type DistanceMatrixResult, type GeocodingResult } from "../_core/map";
import { directoryListingReviews, featureRequests, orgSuggestions } from "../../drizzle/schema";
import { eq, desc } from "drizzle-orm";
import { isHoneypotTriggered } from "../_core/antiSpam";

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
  try { return JSON.parse(val); } catch { return fallback; }
}

const COVERAGE_PRIORITIES = [
  { key: "fasd", label: "Fetal Alcohol Spectrum Disorder", terms: ["Fetal Alcohol Spectrum Disorder", "FASD", "fetal alcohol"], targetPerRegion: 10 },
  { key: "ptsd", label: "PTSD / Post-Traumatic Stress Disorder", terms: ["PTSD", "post-traumatic stress", "post traumatic stress"], targetPerRegion: 10 },
  { key: "cerebral-palsy", label: "Cerebral Palsy", terms: ["Cerebral Palsy"], targetPerRegion: 10 },
  { key: "down-syndrome", label: "Down Syndrome", terms: ["Down Syndrome", "Trisomy 21"], targetPerRegion: 10 },
] as const;

const COVERAGE_REGIONS = [
  "usa", "canada", "uk", "europe", "africa", "south-america",
  "middle-east", "asia-pacific", "central-america", "caribbean",
] as const;

type PriorityCoverageKey = (typeof COVERAGE_PRIORITIES)[number]["key"];

function conditionMatchClause(terms: readonly string[]) {
  return sql`(${sql.join(terms.map(term => {
    const likeTerm = `%${term}%`;
    return sql`(conditions LIKE ${likeTerm} OR description LIKE ${likeTerm} OR services LIKE ${likeTerm} OR specialties LIKE ${likeTerm})`;
  }), sql` OR `)})`;
}

type CityDistance = { key: string; km: number };
const proximityCache = new Map<string, { expiresAt: number; distances: Map<string, number> }>();
const PROXIMITY_CACHE_TTL_MS = 1000 * 60 * 30;

function cityKey(row: { city?: string | null; state?: string | null; country?: string | null }) {
  return [row.city?.trim(), row.state?.trim(), row.country?.trim()].filter(Boolean).join(" | ");
}

async function getCityDistances(origin: string, rows: Array<{ city?: string | null; state?: string | null; country?: string | null }>) {
  const uniqueDestinations = Array.from(new Set(rows.map(cityKey).filter(Boolean)));
  const cacheKey = `${origin.toLowerCase()}::${uniqueDestinations.join("||")}`;
  const cached = proximityCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.distances;

  const distances = new Map<string, number>();
  const batches = Array.from({ length: Math.ceil(uniqueDestinations.length / 25) }, (_, index) => uniqueDestinations.slice(index * 25, index * 25 + 25));

  for (let index = 0; index < batches.length; index += 4) {
    const group = batches.slice(index, index + 4);
    const responses = await Promise.all(group.map(destinations =>
      makeRequest<DistanceMatrixResult>("/maps/api/distancematrix/json", {
        origins: origin,
        destinations: destinations.map(destination => destination.split(" | ").join(", ")).join("|"),
        mode: "driving",
        units: "metric",
      }).catch(() => null)
    ));
    responses.forEach((response, responseIndex) => {
      if (!response?.rows?.[0]) return;
      const destinations = group[responseIndex];
      response.rows[0].elements.forEach((element, elementIndex) => {
        if (element.status === "OK" && typeof element.distance?.value === "number") {
          distances.set(destinations[elementIndex], element.distance.value / 1000);
        }
      });
    });
  }

  proximityCache.set(cacheKey, { expiresAt: Date.now() + PROXIMITY_CACHE_TTL_MS, distances });
  return distances;
}

export const directoryRouter = router({
  /** Resolve a visitor-entered ZIP or postal code only for the current proximity search. */
  resolvePostalLocation: publicProcedure
    .input(z.object({ postalCode: z.string().trim().min(3).max(32) }))
    .mutation(async ({ input }) => {
      const response = await makeRequest<GeocodingResult>("/maps/api/geocode/json", { address: input.postalCode });
      const result = response.results?.[0];
      if (!result) return { found: false as const };

      const findComponent = (type: string, useShort = false) => {
        const component = result.address_components.find(item => item.types.includes(type));
        return component ? (useShort ? component.short_name : component.long_name) : undefined;
      };

      return {
        found: true as const,
        formattedAddress: result.formatted_address,
        country: findComponent("country"),
        state: findComponent("administrative_area_level_1", true),
        latitude: result.geometry.location.lat,
        longitude: result.geometry.location.lng,
      };
    }),

  /**
   * Search the DB-backed directory of 39,000+ organizations and professionals.
   * Supports keyword search, region/state/category/type filters, and pagination.
   */
  search: publicProcedure
    .input(z.object({
      query: z.string().max(200).optional(),
      condition: z.string().max(200).optional(),
      conditionTerms: z.array(z.string().max(200)).max(12).optional(),
      region: z.string().max(64).optional(),
      country: z.string().max(128).optional(),
      state: z.string().max(8).optional(),
      stateTerms: z.array(z.string().max(128)).max(4).optional(),
      category: z.string().max(128).optional(),
      type: z.enum(["Organization", "Professional", "all"]).default("all"),
      sortBy: z.enum(["relevance", "name_asc", "name_desc", "newest", "distance"]).default("relevance"),
      origin: z.string().max(256).optional(),
      limit: z.number().min(1).max(50).default(20),
      offset: z.number().min(0).default(0),
    }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return { results: [], total: 0 };

      const { query, condition, conditionTerms, region, country, state, stateTerms, category, type, sortBy, origin, limit, offset } = input;
      const q = query?.trim() ? `%${query.trim()}%` : null;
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
      const hasCountry = !!country?.trim();
      const normalizedStateTerms = Array.from(new Set(
        [state, ...(stateTerms ?? [])]
          .map(term => term?.trim().toUpperCase())
          .filter((term): term is string => Boolean(term))
      ));
      const hasState = normalizedStateTerms.length > 0;
      const hasCategory = !!(category?.trim() && category !== "all");
      const hasType = type !== "all";
      const wantsDistance = sortBy === "distance" && Boolean(origin?.trim());

      // Compose WHERE clause pieces
      const whereParts: ReturnType<typeof sql>[] = [];
      if (hasQuery) {
        whereParts.push(sql`(name LIKE ${likeQ} OR description LIKE ${likeQ} OR city LIKE ${likeQ} OR address LIKE ${likeQ} OR services LIKE ${likeQ} OR specialties LIKE ${likeQ})`);
      }
      if (hasCondition) {
        const conditionPredicates = normalizedConditionTerms.map(term => {
          const likeTerm = `%${term}%`;
          return sql`(conditions LIKE ${likeTerm} OR description LIKE ${likeTerm} OR services LIKE ${likeTerm} OR specialties LIKE ${likeTerm})`;
        });
        whereParts.push(sql`(${sql.join(conditionPredicates, sql` OR `)})`);
      }
      if (hasRegion) {
        whereParts.push(sql`region = ${region}`);
      }
      if (hasCountry) {
        whereParts.push(sql`country = ${country!.trim()}`);
      }
      if (hasState) {
        whereParts.push(sql`UPPER(state) IN (${sql.join(normalizedStateTerms.map(term => sql`${term}`), sql`, `)})`);
      }
      if (hasCategory) {
        whereParts.push(sql`category LIKE ${`%${category}%`}`);
      }
      if (hasType) {
        whereParts.push(sql`type = ${type}`);
      }

      const whereClause = whereParts.length > 0
        ? sql`WHERE ${sql.join(whereParts, sql` AND `)}`
        : sql``;

      // Get total count
      const countResult = await db.execute(
        sql`SELECT COUNT(*) as cnt FROM directory_listings ${whereClause}`
      ) as any;
      const total = Number(countResult[0]?.[0]?.cnt ?? countResult[0]?.cnt ?? 0);

      // ZIP/postal proximity sorting is intentionally bounded to a resolved state or country.
      // This prevents an unfiltered global distance request from generating thousands of map calls.
      const canSortByDistance = wantsDistance && (hasState || hasCountry);

      // Get paginated results
      // Build ORDER BY based on sortBy
      const orderByClause = sortBy === "name_asc"
        ? sql`ORDER BY name ASC`
        : sortBy === "name_desc"
        ? sql`ORDER BY name DESC`
        : sortBy === "newest"
        ? sql`ORDER BY id DESC`
        : sql`ORDER BY featured DESC, verified DESC, rating DESC, name ASC`;

      const rowsResult = await db.execute(
        sql`SELECT id, sourceId, name, type, category, region, country, state, city, 
                   address, phone, website, description, services, conditions, 
                   specialties, insurance, languages, rating, reviews, verified, featured
            FROM directory_listings 
            ${whereClause}
            ${orderByClause}
            ${canSortByDistance ? sql`` : sql`LIMIT ${limit} OFFSET ${offset}`}`
      ) as any;

      const rawRows = Array.isArray(rowsResult[0]) ? rowsResult[0] : rowsResult;

      let pageRows = rawRows;
      let distanceByCity = new Map<string, number>();
      if (canSortByDistance) {
        distanceByCity = await getCityDistances(origin!.trim(), rawRows);
        pageRows = [...rawRows].sort((a: any, b: any) => {
          const aDistance = distanceByCity.get(cityKey(a)) ?? Number.POSITIVE_INFINITY;
          const bDistance = distanceByCity.get(cityKey(b)) ?? Number.POSITIVE_INFINITY;
          return aDistance - bDistance || Number(Boolean(b.verified)) - Number(Boolean(a.verified)) || String(a.name).localeCompare(String(b.name));
        }).slice(offset, offset + limit);
      }

      const results = pageRows.map((row: any) => ({
        id: row.id,
        sourceId: row.sourceId,
        name: row.name,
        type: row.type,
        category: row.category,
        region: row.region,
        country: row.country,
        state: row.state,
        city: row.city,
        address: row.address,
        phone: row.phone,
        website: row.website,
        description: row.description,
        services: safeParseJson(row.services, []),
        conditions: safeParseJson(row.conditions, []),
        specialties: safeParseJson(row.specialties, []),
        insurance: safeParseJson(row.insurance, []),
        languages: safeParseJson(row.languages, []),
        rating: row.rating ? parseFloat(row.rating) : null,
        reviews: row.reviews ?? 0,
        verified: Boolean(row.verified),
        featured: Boolean(row.featured),
        distanceKm: canSortByDistance ? distanceByCity.get(cityKey(row)) ?? null : null,
      }));

      return {
        results,
        total,
        proximity: wantsDistance
          ? canSortByDistance
            ? { active: true, origin: origin!.trim(), locatedResults: rawRows.filter((row: any) => distanceByCity.has(cityKey(row))).length, totalResults: total }
            : { active: false, reason: "Choose a country or state/province with your ZIP/postal code before sorting by proximity." }
          : null,
      };
    }),

  /** Get a single listing by ID */
  getListing: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;

      const result = await db.execute(
        sql`SELECT * FROM directory_listings WHERE id = ${input.id} LIMIT 1`
      ) as any;
      const rows = Array.isArray(result[0]) ? result[0] : result;
      if (!rows[0]) return null;
      const row = rows[0];
      return {
        ...row,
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
        sql`SELECT region, COUNT(*) as cnt FROM directory_listings GROUP BY region`
      ) as any;
      const rows = Array.isArray(result[0]) ? result[0] : result;

      const counts: Record<string, number> = {};
      for (const row of rows) {
        counts[row.region] = Number(row.cnt);
      }
      return counts;
    }),

  /** Public: complete professional counts for homepage-map region badges. */
  getProfessionalRegionCounts: publicProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) return {} as Record<string, number>;
      const result = await db.execute(
        sql`SELECT region, COUNT(*) as cnt FROM directory_listings WHERE type = 'Professional' GROUP BY region`
      ) as any;
      const rows = Array.isArray(result[0]) ? result[0] : result;
      const counts: Record<string, number> = {};
      for (const row of rows) counts[row.region] = Number(row.cnt);
      return counts;
    }),

  /** Public: complete professional counts for homepage-map country tooltips. */
  getProfessionalCountryCounts: publicProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) return {} as Record<string, number>;
      const result = await db.execute(
        sql`SELECT country, COUNT(*) as cnt FROM directory_listings WHERE type = 'Professional' GROUP BY country`
      ) as any;
      const rows = Array.isArray(result[0]) ? result[0] : result;
      const counts: Record<string, number> = {};
      for (const row of rows) counts[String(row.country).toLowerCase()] = Number(row.cnt);
      return counts;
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
  listOrgSuggestions: protectedProcedure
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
  updateFeatureRequestStatus: protectedProcedure
    .input(z.object({
      id: z.number(),
      status: z.enum(["new", "under_review", "planned", "in_progress", "completed", "declined"]),
      adminNotes: z.string().max(1000).optional(),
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
        WHERE state IS NOT NULL AND state != '' AND type = 'Professional'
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

  /** Administrator-only coverage view for prioritized condition gaps by region. */
  getPriorityCoverage: adminProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) return [];

      return Promise.all(COVERAGE_PRIORITIES.map(async priority => {
        const rowsResult = await db.execute(sql`
          SELECT region,
                 SUM(CASE WHEN type = 'Professional' THEN 1 ELSE 0 END) AS professionalCount,
                 SUM(CASE WHEN type = 'Professional' AND verified = 1 THEN 1 ELSE 0 END) AS verifiedProfessionalCount,
                 COUNT(*) AS totalMatches
          FROM directory_listings
          WHERE ${conditionMatchClause(priority.terms)}
          GROUP BY region
          ORDER BY professionalCount ASC, totalMatches ASC
        `) as any;
        const rows = (Array.isArray(rowsResult[0]) ? rowsResult[0] : rowsResult) as Array<Record<string, unknown>>;
        const regionRows = new Map(rows.map(row => [String(row.region ?? ""), row]));
        const regions = COVERAGE_REGIONS.map(region => {
          const row = regionRows.get(region);
          const professionalCount = Number(row?.professionalCount ?? 0);
          const verifiedProfessionalCount = Number(row?.verifiedProfessionalCount ?? 0);
          return {
            region,
            professionalCount,
            verifiedProfessionalCount,
            totalMatches: Number(row?.totalMatches ?? 0),
            target: priority.targetPerRegion,
            gap: Math.max(0, priority.targetPerRegion - professionalCount),
            verifiedGap: Math.max(0, priority.targetPerRegion - verifiedProfessionalCount),
          };
        });
        return {
          key: priority.key,
          label: priority.label,
          targetPerRegion: priority.targetPerRegion,
          totalProfessionalMatches: regions.reduce((sum, region) => sum + region.professionalCount, 0),
          totalVerifiedProfessionalMatches: regions.reduce((sum, region) => sum + region.verifiedProfessionalCount, 0),
          totalMatches: regions.reduce((sum, region) => sum + region.totalMatches, 0),
          regions,
        };
      }));
    }),

  /** Administrator-only review queue. Only verified non-professional records appear. */
  getClassificationCandidates: adminProcedure
    .input(z.object({ condition: z.enum(["cerebral-palsy", "down-syndrome"]) }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      const priority = COVERAGE_PRIORITIES.find(item => item.key === input.condition);
      if (!priority) return [];
      const rowsResult = await db.execute(sql`
        SELECT id, name, type, category, region, country, state, city, website,
               verified, description, services, conditions, specialties
        FROM directory_listings
        WHERE verified = 1
          AND (type IS NULL OR type != 'Professional')
          AND ${conditionMatchClause(priority.terms)}
        ORDER BY name ASC
        LIMIT 100
      `) as any;
      const rows = Array.isArray(rowsResult[0]) ? rowsResult[0] : rowsResult;
      return (rows as any[]).map(row => ({
        ...row,
        verified: Boolean(Number(row.verified)),
        conditions: safeParseJson(row.conditions, []),
        services: safeParseJson(row.services, []),
        specialties: safeParseJson(row.specialties, []),
      }));
    }),

  /**
   * Reclassify a verified record after administrator review and retain an audit row.
   * This cannot publish, create, or alter an unverified record.
   */
  reclassifyVerifiedListing: adminProcedure
    .input(z.object({
      listingId: z.number().int().positive(),
      condition: z.enum(["Cerebral Palsy", "Down Syndrome"]),
      reason: z.string().trim().min(20).max(1000),
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");
      const priority = COVERAGE_PRIORITIES.find(item => item.label === input.condition);
      if (!priority) throw new Error("Unsupported condition review");

      const listingResult = await db.execute(sql`
        SELECT id, type, verified
        FROM directory_listings
        WHERE id = ${input.listingId}
          AND verified = 1
          AND ${conditionMatchClause(priority.terms)}
        LIMIT 1
      `) as any;
      const rows = Array.isArray(listingResult[0]) ? listingResult[0] : listingResult;
      const listing = (rows as any[])[0];
      if (!listing || Number(listing.verified) !== 1) throw new Error("Only verified matching listings can be reclassified");
      if (listing.type === "Professional") throw new Error("This listing is already classified as a professional");

      await db.execute(sql`UPDATE directory_listings SET type = 'Professional' WHERE id = ${input.listingId} AND verified = 1`);
      await db.insert(directoryListingReviews).values({
        listingId: input.listingId,
        condition: input.condition,
        previousType: listing.type ?? null,
        newType: "Professional",
        reason: input.reason,
        reviewedBy: ctx.user.id,
      });
      return { success: true, previousType: listing.type ?? null };
    }),
});
