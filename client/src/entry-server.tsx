// Server rendering entry (built with `vite build --ssr`). Renders the same App
// the browser runs, for one URL, so crawlers and AI agents receive the real
// page body (headings, text, links) instead of an empty shell.
import "./ssrShims";
import { AsyncLocalStorage } from "node:async_hooks";
import { PassThrough } from "node:stream";
import { prerenderToNodeStream } from "react-dom/static";
import { QueryClient, QueryClientProvider, dehydrate } from "@tanstack/react-query";
import { httpLink } from "@trpc/client";
import superjson from "superjson";
import { Router } from "wouter";
import App from "./App";
import { trpc } from "@/lib/trpc";
import { SEO_PAGE_DEFAULTS } from "@shared/seoKeywordTitles";
import { fitDescription, fitTitle } from "@/components/SEO";

export type SsrHead = Record<string, unknown> & { title?: string; description?: string; canonical?: string; schemas?: object[] };
const headStore = new AsyncLocalStorage<{ head: SsrHead | null }>();
// SEO components call this during render; the last (innermost page) wins.
(globalThis as { __avSsrHead?: (head: SsrHead) => void }).__avSsrHead = head => {
  const store = headStore.getStore();
  if (store) store.head = head;
};

export type RenderOptions = { fetch?: typeof fetch };

/**
 * Two-pass render: pass 1 finds the data queries the page uses; those are run
 * in-process (public data only, via options.fetch → the tRPC router) and pass 2
 * renders with the data. The data is returned so the browser hydrates the same.
 */
export async function render(url: string, options: RenderOptions = {}): Promise<{ html: string; head: SsrHead | null; state: unknown; complete: boolean }> {
  const store = { head: null as SsrHead | null };
  return headStore.run(store, async () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: 60_000 } } });
    const trpcClient = trpc.createClient({ links: [httpLink({ url: "https://abilityvillage.com/api/trpc", transformer: superjson, fetch: options.fetch ?? (() => Promise.reject(new Error("no ssr fetch"))) })] });
    let html = await renderBody(url, queryClient, trpcClient);
    // Skip queries the page turned off for the server (enabled: false), e.g. slow or account-only reads.
    const isEnabled = (query: ReturnType<QueryClient["getQueryCache"]>["getAll"] extends () => Array<infer Q> ? Q : never) => {
      const enabled = (query.options as { enabled?: unknown }).enabled;
      return typeof enabled === "function" ? enabled(query) !== false : enabled !== false;
    };
    // Fetch the page's data, re-render, and repeat once more for data that depends on the first
    // (e.g. an article's related posts), all within one 3-second budget.
    const budgetEnds = Date.now() + 3000;
    for (let pass = 0; pass < 2 && options.fetch; pass++) {
      const pending = queryClient.getQueryCache().getAll().filter(query => query.state.status === "pending" && query.options.queryFn && isEnabled(query));
      const remaining = budgetEnds - Date.now();
      if (!pending.length || remaining <= 50) break;
      const deadline = new Promise(resolve => setTimeout(resolve, remaining));
      await Promise.race([Promise.allSettled(pending.map(query => queryClient.prefetchQuery({ queryKey: query.queryKey, queryFn: query.options.queryFn as never }))), deadline]);
      store.head = null;
      html = await renderBody(url, queryClient, trpcClient);
    }
    // Pages without their own SEO component: use the per-path defaults plus a breadcrumb trail.
    if (!store.head) {
      const pathname = new URL(url, "https://abilityvillage.com").pathname.replace(/\/$/, "") || "/";
      const preset = SEO_PAGE_DEFAULTS[pathname];
      if (preset) {
        const parts = pathname.split("/").filter(Boolean);
        const crumbs = parts.map((part, index) => ({
          "@type": "ListItem", position: index + 2,
          name: index === parts.length - 1 ? preset.title : part.replace(/[-_]+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
          item: `https://abilityvillage.com/${parts.slice(0, index + 1).join("/")}`,
        }));
        store.head = {
          title: fitTitle(`${preset.title} | Ability Village`),
          description: fitDescription(preset.description),
          canonical: `https://abilityvillage.com${pathname}`,
          type: "website",
          siteName: "Ability Village",
          schemas: [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://abilityvillage.com" }, ...crumbs] }],
        };
      }
    }
    const state = dehydrate(queryClient, { shouldDehydrateQuery: query => query.state.status === "success" });
    // superjson keeps Dates and other types intact for the browser.
    // A query still loading after the deadline, or one that failed, means the HTML may not show the real page.
    const complete = !queryClient.getQueryCache().getAll().some(query => (query.state.status === "pending" && Boolean(query.options.queryFn) && isEnabled(query)) || query.state.status === "error");
    return { html, head: store.head, state: state.queries.length ? superjson.stringify(state) : null, complete };
  });
}

async function renderBody(url: string, queryClient: QueryClient, trpcClient: ReturnType<typeof trpc.createClient>): Promise<string> {
  const parsed = new URL(url, "https://abilityvillage.com");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const { prelude } = await prerenderToNodeStream(
      <trpc.Provider client={trpcClient} queryClient={queryClient}>
        <QueryClientProvider client={queryClient}>
          <Router ssrPath={parsed.pathname} ssrSearch={parsed.search.replace(/^\?/, "")}>
            <App />
          </Router>
        </QueryClientProvider>
      </trpc.Provider>,
      { signal: controller.signal, onError: error => { if (process.env.AV_SSR_DEBUG) console.error("[ssr:onError]", error instanceof Error ? error.stack?.split("\n").slice(0, 4).join(" | ") : error); } }
    );
    const chunks: Buffer[] = [];
    const sink = new PassThrough();
    prelude.pipe(sink);
    for await (const chunk of sink) chunks.push(Buffer.from(chunk));
    return Buffer.concat(chunks).toString("utf8");
  } finally {
    clearTimeout(timer);
  }
}
