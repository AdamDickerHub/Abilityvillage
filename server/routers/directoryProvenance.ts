import { sql } from "drizzle-orm";
import { z } from "zod";
import { directorySourceEvidence } from "../../drizzle/schema";
import { getDb } from "../db";
import { adminProcedure, router } from "../_core/trpc";

function rowsOf(result: unknown): any[] {
  return Array.isArray((result as any)?.[0]) ? (result as any)[0] : Array.isArray(result) ? result : [];
}

const candidateInput = z.object({
  query: z.string().max(160).optional(),
  offset: z.number().int().min(0).default(0),
  limit: z.number().int().min(1).max(50).default(20),
});

/**
 * A private administrative review queue for associating a retained public source
 * page with an existing numbered address. The URL is never guessed or bulk-filled
 * from the provider website: a reviewer explicitly confirms it and persists the
 * address geocode produced from that same published address.
 */
export const directoryProvenanceRouter = router({
  adminSummary: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) return { candidates: 0, sourceLinked: 0, coordinateReady: 0 };
    const result = await db.execute(sql`
      SELECT
        SUM(CASE WHEN (sourceUrl IS NULL OR TRIM(sourceUrl) = '') AND address REGEXP '[0-9]' AND website REGEXP '^https?://' THEN 1 ELSE 0 END) AS candidates,
        SUM(CASE WHEN sourceUrl REGEXP '^https?://' AND address REGEXP '[0-9]' THEN 1 ELSE 0 END) AS sourceLinked,
        SUM(CASE WHEN sourceUrl REGEXP '^https?://' AND coordinateSource = 'published_street_address_geocode' AND lat REGEXP '^-?[0-9]+(\\.[0-9]+)?$' AND lng REGEXP '^-?[0-9]+(\\.[0-9]+)?$' THEN 1 ELSE 0 END) AS coordinateReady
      FROM directory_listings
    `);
    const row = rowsOf(result)[0] ?? {};
    return {
      candidates: Number(row.candidates ?? 0),
      sourceLinked: Number(row.sourceLinked ?? 0),
      coordinateReady: Number(row.coordinateReady ?? 0),
    };
  }),

  adminCandidates: adminProcedure.input(candidateInput).query(async ({ input }) => {
    const db = await getDb();
    if (!db) return { records: [], total: 0 };
    const query = input.query?.trim() ?? "";
    const queryPredicate = query ? sql`AND (name LIKE ${`%${query}%`} OR city LIKE ${`%${query}%`} OR state LIKE ${`%${query}%`} OR country LIKE ${`%${query}%`})` : sql``;
    const condition = sql`
      (sourceUrl IS NULL OR TRIM(sourceUrl) = '')
      AND address REGEXP '[0-9]'
      AND website REGEXP '^https?://'
      ${queryPredicate}
    `;
    const countResult = await db.execute(sql`SELECT COUNT(*) AS total FROM directory_listings WHERE ${condition}`);
    const total = Number(rowsOf(countResult)[0]?.total ?? 0);
    const result = await db.execute(sql`
      SELECT id, name, type, category, region, country, state, city, address, website, phone
      FROM directory_listings
      WHERE ${condition}
      ORDER BY name ASC, id ASC
      LIMIT ${input.limit} OFFSET ${input.offset}
    `);
    return { records: rowsOf(result), total };
  }),

  adminConfirmEvidence: adminProcedure.input(z.object({
    listingId: z.number().int().positive(),
    sourceUrl: z.string().url().max(1024),
    sourceTitle: z.string().max(512).optional(),
    reviewerNotes: z.string().max(3_000).optional(),
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
    addressConfirmed: z.literal(true),
  })).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database unavailable");
    const recordResult = await db.execute(sql`
      SELECT id, address FROM directory_listings
      WHERE id = ${input.listingId}
      LIMIT 1
    `);
    const record = rowsOf(recordResult)[0];
    const address = typeof record?.address === "string" ? record.address.trim() : "";
    if (!record || address.length < 6 || !/\d/.test(address)) {
      throw new Error("This listing does not have a numbered address eligible for source verification.");
    }
    const now = new Date();
    await db.execute(sql`
      UPDATE directory_listings
      SET sourceUrl = ${input.sourceUrl.trim()},
          lat = ${String(input.latitude)},
          lng = ${String(input.longitude)},
          coordinateSource = 'published_street_address_geocode',
          coordinateAddress = ${address},
          coordinatesVerifiedAt = ${now}
      WHERE id = ${input.listingId}
    `);
    await db.insert(directorySourceEvidence).values({
      listingId: input.listingId,
      sourceUrl: input.sourceUrl.trim(),
      sourceTitle: input.sourceTitle?.trim() || null,
      addressSnapshot: address,
      reviewerNotes: input.reviewerNotes?.trim() || null,
      verifiedByUserId: ctx.user.id,
      verifiedAt: now,
    }).onDuplicateKeyUpdate({
      set: {
        sourceUrl: input.sourceUrl.trim(),
        sourceTitle: input.sourceTitle?.trim() || null,
        addressSnapshot: address,
        reviewerNotes: input.reviewerNotes?.trim() || null,
        verifiedByUserId: ctx.user.id,
        verifiedAt: now,
        updatedAt: now,
      },
    });
    return { success: true, listingId: input.listingId };
  }),
});
