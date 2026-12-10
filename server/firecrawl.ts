// Firecrawl search (API v2; v1 was retired). Returns web and news results in one shape.
export type FirecrawlSearchResult = { url: string; title: string; description?: string; publishedAt?: string };

type RawItem = { url?: string; title?: string; description?: string; snippet?: string; date?: string; publishedAt?: string };

export async function firecrawlSearch(query: string, options: { limit?: number; sources?: Array<"web" | "news">; timeoutMs?: number } = {}): Promise<FirecrawlSearchResult[]> {
  const apiKey = process.env.FIRECRAWL_API_KEY;
  if (!apiKey) return [];
  const response = await fetch("https://api.firecrawl.dev/v2/search", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, limit: options.limit ?? 5, sources: options.sources ?? ["web"] }),
    signal: AbortSignal.timeout(options.timeoutMs ?? 15_000),
  });
  if (!response.ok) {
    console.warn(`[firecrawl] search failed: HTTP ${response.status} ${(await response.text().catch(() => "")).slice(0, 160)}`);
    return [];
  }
  const body = await response.json() as { success?: boolean; data?: RawItem[] | { web?: RawItem[]; news?: RawItem[] } };
  if (!body.success || !body.data) return [];
  const items = Array.isArray(body.data) ? body.data : [...(body.data.news ?? []), ...(body.data.web ?? [])];
  return items
    .filter(item => item.url && item.title)
    .map(item => ({ url: item.url!, title: item.title!, description: item.description ?? item.snippet, publishedAt: item.publishedAt ?? item.date }));
}
