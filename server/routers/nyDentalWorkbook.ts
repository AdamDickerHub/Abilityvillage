import { z } from "zod";
import { sql } from "drizzle-orm";
import { getDb } from "../db";
import { publicProcedure, router } from "../_core/trpc";
import { NY_DENTAL_CATEGORIES, matchesNyDentalWorkbookRecord, type NyDentalWorkbookResult } from "../../shared/nyDentalWorkbook";
import { nyDentalWorkbookRecords } from "../data/nyDentalWorkbookData";

export const nyDentalWorkbookSearchSchema = z.object({
  category: z.enum(["all", "developmental-intellectual", "physical", "neurological", "cognitive", "sensory-communication", "complex-medical", "general"]).default("all"),
  query: z.string().max(200).optional(), location: z.string().max(200).optional(), county: z.string().max(200).optional(), specificNeed: z.string().max(300).optional(),
  evidence: z.enum(["all", "provider", "directory"]).default("all"),
  age: z.enum(["all", "children", "teens", "adults", "seniors", "unknown"]).default("all"),
  wheelchairAccess: z.enum(["all", "yes", "no", "unknown"]).default("all"),
  sedation: z.enum(["all", "yes", "no", "unknown"]).default("all"),
  newPatients: z.enum(["all", "yes", "no", "unknown"]).default("all"),
  insurance: z.string().max(160).optional(),
  telehealth: z.enum(["all", "yes", "no", "unknown"]).default("all"),
  offset: z.number().int().min(0).default(0), limit: z.number().int().min(1).max(50).default(20),
  sort: z.enum(["name", "name-desc"]).default("name"),
});
export const nyDentalWorkbookBySourceId = new Map(nyDentalWorkbookRecords.map(record => [record.sourceId, record]));

export const nyDentalWorkbookRouter = router({
  search: publicProcedure.input(nyDentalWorkbookSearchSchema).query(async ({ input }) => {
    const db = await getDb();
    const empty = { results: [] as NyDentalWorkbookResult[], total: 0, collectionTotal: 0, allCategoryTotal: 0, categoryCounts: Object.fromEntries(NY_DENTAL_CATEGORIES.map(category => [category.id, 0])), counties: [] as string[], specificNeeds: [] as string[], databaseAvailable: false };
    if (!db) return empty;
    // Membership requires both an actual published row and an exact manifest ID.
    // No wildcard matches, uploaded source text, private candidates or legacy NY rows can enter this collection.
    const result = await db.execute(sql`SELECT id, sourceId FROM directory_listings
      WHERE sourceId IN (${sql.join(nyDentalWorkbookRecords.map(record => sql`${record.sourceId}`), sql`, `)})
        AND state = 'NY' AND region = 'usa' AND country = 'United States' AND type = 'Professional'`);
    const rows = (Array.isArray((result as any)?.[0]) ? (result as any)[0] : result) as { id: number; sourceId: string }[];
    const publishedIds = new Map(rows.map(row => [row.sourceId, Number(row.id)]));
    const published = nyDentalWorkbookRecords.flatMap(record => {
      const listingId = publishedIds.get(record.sourceId);
      return listingId && Number.isInteger(listingId) ? [{ ...record, listingId }] : [];
    });
    const filtered = published.filter(record => matchesNyDentalWorkbookRecord(record, input));
    filtered.sort((a, b) => (input.sort === "name-desc" ? -1 : 1) * a.name.localeCompare(b.name) || a.workbookId.localeCompare(b.workbookId));
    const categoryCounts = Object.fromEntries(NY_DENTAL_CATEGORIES.map(category => [category.id,
      published.filter(record => matchesNyDentalWorkbookRecord(record, { ...input, category: category.id })).length,
    ]));
    return {
      results: filtered.slice(input.offset, input.offset + input.limit), total: filtered.length, collectionTotal: published.length,
      allCategoryTotal: published.filter(record => matchesNyDentalWorkbookRecord(record, { ...input, category: "all" })).length,
      categoryCounts, counties: Array.from(new Set(published.map(record => record.county).filter(Boolean))).sort(),
      specificNeeds: Array.from(new Set(published.flatMap(record => record.specificNeeds))).sort(), databaseAvailable: true,
    };
  }),
});
