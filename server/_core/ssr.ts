import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "../routers";

// In-process tRPC for server rendering: anonymous context (no cookies, no
// user), so only public procedures return data. Never reaches the network.
const ssrFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
  const request = new Request(typeof input === "string" || input instanceof URL ? input.toString() : input.url, init);
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req: request,
    router: appRouter,
    createContext: () => ({
      req: { headers: {}, cookies: {}, ip: "127.0.0.1", get: () => undefined, protocol: "https", hostname: "abilityvillage.com" } as never,
      res: { cookie: () => undefined, clearCookie: () => undefined, setHeader: () => undefined } as never,
      user: null,
    }),
    onError: () => undefined,
  });
}) as typeof fetch;

// Loads the Vite SSR bundle (dist/server/entry-server.js) at runtime. The
// bundle is optional: without it pages are served as the client shell.
export type SsrHead = Record<string, unknown> & { title?: string; description?: string; canonical?: string; image?: string; imageAlt?: string; type?: string; siteName?: string; schemas?: object[] };
type Render = (url: string, options?: { fetch?: typeof fetch }) => Promise<{ html: string; head: SsrHead | null; state?: unknown }>;
let renderer: Render | null | undefined;

async function load(): Promise<Render | null> {
  if (renderer !== undefined) return renderer;
  const candidates = [
    process.env.SSR_ENTRY,
    path.resolve(import.meta.dirname, "ssr", "entry-server.js"),
    path.resolve(process.cwd(), "dist", "server", "entry-server.js"),
  ].filter((value): value is string => Boolean(value));
  const found = candidates.find(candidate => fs.existsSync(candidate));
  try {
    renderer = found ? ((await import(pathToFileURL(found).href)) as { render: Render }).render : null;
  } catch (error) {
    console.error("[ssr] failed to load renderer", error instanceof Error ? error.message : error);
    renderer = null;
  }
  return renderer;
}

/** Server-renders the page body for a URL, or null when unavailable/failed. */
export async function renderPageBody(url: string, options: { data?: boolean } = {}): Promise<{ html: string; head: SsrHead | null; state?: unknown; complete?: boolean } | null> {
  const render = await load();
  if (!render) return null;
  try {
    // data:false renders once without database reads: fast, for titles and static text.
    return await render(url, options.data === false ? {} : { fetch: ssrFetch });
  } catch (error) {
    console.error("[ssr] render failed", url.split("?")[0], error instanceof Error ? error.message.slice(0, 200) : error);
    return null;
  }
}

const esc = (value: unknown) => String(value ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function setMeta(page: string, attr: "name" | "property", key: string, value: unknown) {
  if (value === undefined || value === null || value === "") return page;
  const tag = `<meta ${attr}="${key}" content="${esc(value)}" />`;
  const re = new RegExp(`<meta\\s+${attr}="${key.replace(/[.:]/g, "\\$&")}"\\s+content="[^"]*"\\s*/?>`, "i");
  return re.test(page) ? page.replace(re, tag) : page.replace("</head>", `    ${tag}\n  </head>`);
}

/** Writes the page's own title, description, social tags and JSON-LD into the HTML head. */
export function applySsrHead(page: string, head: SsrHead | null): string {
  if (!head) return page;
  let out = page;
  if (head.title) out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(head.title)}</title>`);
  out = setMeta(out, "name", "description", head.description);
  out = setMeta(out, "property", "og:title", head.title);
  out = setMeta(out, "property", "og:description", head.description);
  out = setMeta(out, "property", "og:type", head.type === "article" ? "article" : head.type);
  out = setMeta(out, "property", "og:site_name", head.siteName);
  out = setMeta(out, "name", "twitter:title", head.title);
  out = setMeta(out, "name", "twitter:description", head.description);
  // A page may only make itself stricter: its own noindex wins, it can never lift one.
  if (typeof head.robots === "string" && /\bnoindex\b/.test(head.robots)) out = setMeta(out, "name", "robots", head.robots);
  // Honour a page's own canonical, on this site only, where it names a more exact URL than the request:
  // a republished blog article's original, a listing's id-and-name URL, a browse page's ?page=N.
  if (typeof head.canonical === "string" && /^https:\/\/abilityvillage\.com\/(?:blog\/[^/?#]+|directory\/listing\/\d+-[a-z0-9-]+|directory\/[a-z0-9-]+(?:\/[a-z0-9-]+)?\?page=\d+)$/.test(head.canonical)) {
    const href = esc(head.canonical);
    out = out.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${href}" />`);
    out = setMeta(out, "property", "og:url", head.canonical);
  }
  if (Array.isArray(head.schemas) && head.schemas.length) {
    const scripts = head.schemas.map(schema => `<script type="application/ld+json" data-av-jsonld="true">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`).join("\n    ");
    out = out.replace("</head>", `    ${scripts}\n  </head>`);
  }
  return out;
}

/** Embeds server-fetched query data (superjson text) so the browser hydrates with the same content. */
export function injectQueryState(page: string, state: unknown): string {
  if (typeof state !== "string" || !state) return page;
  const literal = JSON.stringify(state).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return page.replace("</body>", `<script>window.__AV_QUERY_STATE__=${literal}</script>\n</body>`);
}
