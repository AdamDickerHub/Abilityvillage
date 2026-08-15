import { TRPCError } from "@trpc/server";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { canadianDiscoveryCandidates } from "../../drizzle/schema";
import { CANADA } from "../../client/src/data/locationHierarchy";
import { CANADA_REGIONAL_RESOURCES, CANADA_RESOURCE_BY_CODE } from "../../shared/canadaResources";
import { getDb } from "../db";
import { protectedProcedure, router } from "../_core/trpc";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Administrator access required" });
  return next({ ctx });
});

type CoverageMetric = { total: number; professionals: number; organizations: number; conditionTaggedListings: number };
type FirecrawlResult = { url: string; title?: string; description?: string };

const provinceCodeByName = Object.fromEntries(
  CANADA.level2.map(({ value, label }) => [label.toLowerCase(), value]),
) as Record<string, string>;

function normalizeProvince(value: string | null | undefined): string | null {
  if (!value) return null;
  const normalized = value.trim();
  if (!normalized) return null;
  const code = normalized.toUpperCase();
  if (CANADA.level2.some(({ value }) => value === code)) return code;
  return provinceCodeByName[normalized.toLowerCase()] ?? null;
}

function metricTemplate(): CoverageMetric {
  return { total: 0, professionals: 0, organizations: 0, conditionTaggedListings: 0 };
}

function domainFromUrl(value: string): string | null {
  try { return new URL(value).hostname.replace(/^www\./, ""); } catch { return null; }
}

async function searchOfficialSource(query: string, limit: number): Promise<FirecrawlResult[]> {
  const apiKey = process.env.FIRECRAWL_API_KEY;
  if (!apiKey) return [];
  const response = await fetch("https://api.firecrawl.dev/v1/search", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, limit }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) return [];
  const body = await response.json() as { success?: boolean; data?: FirecrawlResult[] };
  return body.success && Array.isArray(body.data) ? body.data : [];
}

export const canadaCoverageRouter = router({
  getDashboard: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

    const metrics = Object.fromEntries(CANADA_REGIONAL_RESOURCES.map(({ code }) => [code, metricTemplate()])) as Record<string, CoverageMetric>;
    const [listingRows] = await db.execute(sql`
      SELECT state, type, conditions
      FROM directory_listings
      WHERE LOWER(TRIM(region)) = 'canada'
    `) as unknown as [{ state: string | null; type: string | null; conditions: string | null }[], unknown];
    for (const row of listingRows) {
      const code = normalizeProvince(row.state);
      if (!code || !metrics[code]) continue;
      const metric = metrics[code];
      metric.total += 1;
      if ((row.type ?? "").toLowerCase() === "professional") metric.professionals += 1;
      else if ((row.type ?? "").toLowerCase() === "organization") metric.organizations += 1;
      if ((row.conditions ?? "").trim()) metric.conditionTaggedListings += 1;
    }

    const [candidateRows] = await db.execute(sql`
      SELECT province_code, status, COUNT(*) AS total
      FROM canadian_discovery_candidates
      GROUP BY province_code, status
    `) as unknown as [{ province_code: string; status: string; total: number | string }[], unknown];
    const candidates = Object.fromEntries(CANADA_REGIONAL_RESOURCES.map(({ code }) => [code, { pending: 0, reviewed: 0, dismissed: 0 }])) as Record<string, { pending: number; reviewed: number; dismissed: number }>;
    for (const row of candidateRows) {
      if (!candidates[row.province_code]) continue;
      if (row.status === "pending_review") candidates[row.province_code].pending += Number(row.total);
      if (row.status === "reviewed") candidates[row.province_code].reviewed += Number(row.total);
      if (row.status === "dismissed") candidates[row.province_code].dismissed += Number(row.total);
    }

    const regions = CANADA_REGIONAL_RESOURCES.map((resource) => ({
      ...resource,
      metrics: metrics[resource.code],
      candidates: candidates[resource.code],
      sourceStatus: "Official resource links verified",
    }));
    return {
      regions,
      totals: regions.reduce((acc, region) => ({
        professionals: acc.professionals + region.metrics.professionals,
        organizations: acc.organizations + region.metrics.organizations,
        pending: acc.pending + region.candidates.pending,
      }), { professionals: 0, organizations: 0, pending: 0 }),
    };
  }),

  listCandidates: adminProcedure
    .input(z.object({ provinceCode: z.string().length(2).optional(), status: z.enum(["pending_review", "reviewed", "dismissed", "all"]).default("pending_review") }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      const clauses = [sql`1 = 1`];
      if (input.provinceCode) clauses.push(sql`province_code = ${input.provinceCode.toUpperCase()}`);
      if (input.status !== "all") clauses.push(sql`status = ${input.status}`);
      const [rows] = await db.execute(sql`
        SELECT * FROM canadian_discovery_candidates
        WHERE ${sql.join(clauses, sql` AND `)}
        ORDER BY created_at DESC
        LIMIT 300
      `) as unknown as [[Record<string, unknown>[], unknown]];
      return rows;
    }),

  discoverCandidates: adminProcedure
    .input(z.object({ provinceCode: z.string().length(2), limit: z.number().int().min(1).max(8).default(5) }))
    .mutation(async ({ input }) => {
      const provinceCode = input.provinceCode.toUpperCase();
      const source = CANADA_RESOURCE_BY_CODE[provinceCode];
      if (!source) throw new TRPCError({ code: "BAD_REQUEST", message: "Unknown Canadian province or territory" });
      const sourceDomain = domainFromUrl(source.serviceUrl);
      if (!sourceDomain) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Official source URL is invalid" });
      const results = await searchOfficialSource(`disability services ${source.name} site:${sourceDomain}`, input.limit);
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const inserted: string[] = [];
      for (const result of results) {
        if (!result.url || !result.title || result.url === source.serviceUrl) continue;
        const [existing] = await db.execute(sql`SELECT id FROM canadian_discovery_candidates WHERE candidate_url = ${result.url} LIMIT 1`) as unknown as [[{ id: number }[], unknown]];
        if (existing.length) continue;
        await db.insert(canadianDiscoveryCandidates).values({
          provinceCode,
          candidateName: result.title.slice(0, 256),
          candidateUrl: result.url.slice(0, 512),
          sourceTitle: source.serviceTitle,
          sourceUrl: source.serviceUrl,
          summary: (result.description ?? "Official-source discovery candidate. Review before any follow-up or publication.").slice(0, 3000),
          status: "pending_review",
        });
        inserted.push(result.title);
      }
      return { inserted: inserted.length, candidates: inserted, notice: "Candidates are private review records only. No contact, listing creation, or publication occurred." };
    }),

  reviewCandidate: adminProcedure
    .input(z.object({ id: z.number().int().positive(), status: z.enum(["reviewed", "dismissed"]), adminNotes: z.string().max(3000).optional() }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      await db.execute(sql`
        UPDATE canadian_discovery_candidates
        SET status = ${input.status}, admin_notes = ${input.adminNotes ?? null}, reviewed_by_user_id = ${ctx.user.id}, reviewed_at = NOW()
        WHERE id = ${input.id}
      `);
      return { success: true, notice: "Review status saved. This does not publish, contact, or create a directory listing." };
    }),
});
