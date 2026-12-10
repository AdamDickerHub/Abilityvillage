import { z } from "zod";
import { router, publicProcedure } from "../_core/trpc";
import { TRPCError } from "@trpc/server";

interface FirecrawlResult {
  url: string;
  title: string;
  description?: string;
  publishedAt?: string;
}

async function searchFirecrawl(query: string, limit = 5): Promise<FirecrawlResult[]> {
  const apiKey = process.env.FIRECRAWL_API_KEY;
  if (!apiKey) return [];

  const res = await fetch("https://api.firecrawl.dev/v1/search", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, limit }),
    signal: AbortSignal.timeout(12000),
  });

  if (!res.ok) {
    console.warn(`[conditionNews] Firecrawl search failed: HTTP ${res.status} ${(await res.text().catch(() => "")).slice(0, 160)}`);
    return [];
  }

  const data = await res.json() as { success: boolean; data?: FirecrawlResult[] };
  return data.success && Array.isArray(data.data) ? data.data : [];
}

// Trusted news domains for disability/health news
const TRUSTED_DOMAINS = [
  "autism.org", "cdc.gov", "nih.gov", "nimh.nih.gov",
  "aaidd.org", "ndss.org", "epilepsy.com", "nami.org", "chadd.org",
  "adaa.org", "cerebralpalsy.org", "mda.org", "spinabifidaassociation.org",
  "fraxa.org", "rett.org", "disabilityrightsadvocates.org", "understood.org",
  "specialolympics.org", "easterseals.com", "thearc.org", "asha.org",
  "aota.org", "apta.org", "medicalnewstoday.com", "healthline.com",
  "webmd.com", "mayoclinic.org", "sciencedaily.com", "pubmed.ncbi.nlm.nih.gov",
];

function isTrustedSource(url: string): boolean {
  try {
    const hostname = new URL(url).hostname.replace("www.", "");
    return TRUSTED_DOMAINS.some(d => hostname === d || hostname.endsWith(`.${d}`));
  } catch {
    return false;
  }
}

function getDomainName(url: string): string {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return url;
  }
}

export const conditionNewsRouter = router({
  getConditionNews: publicProcedure
    .input(z.object({
      conditionName: z.string().min(2).max(128),
      conditionSlug: z.string().min(2).max(128),
      limit: z.number().min(3).max(8).default(5),
    }))
    .query(async ({ input }) => {
      const year = new Date().getFullYear();
      const query = `${input.conditionName} research news treatment ${year - 1} ${year}`;

      try {
        const results = await searchFirecrawl(query, 10);

        // Filter and rank results
        const filtered = results
          .filter(r => r.title && r.url && r.description)
          .map(r => ({
            url: r.url,
            title: r.title,
            description: (r.description ?? "").slice(0, 200).replace(/\n+/g, " ").trim(),
            source: getDomainName(r.url),
            trusted: isTrustedSource(r.url),
            publishedAt: r.publishedAt ?? null,
          }))
          // Trusted sources first
          .sort((a, b) => (b.trusted ? 1 : 0) - (a.trusted ? 1 : 0))
          .slice(0, input.limit);

        return { articles: filtered, conditionName: input.conditionName };
      } catch {
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to fetch news" });
      }
    }),
});
