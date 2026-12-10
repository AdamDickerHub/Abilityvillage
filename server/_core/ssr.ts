import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

// Loads the Vite SSR bundle (dist/server/entry-server.js) at runtime. The
// bundle is optional: without it pages are served as the client shell.
export type SsrHead = Record<string, unknown> & { title?: string; description?: string; canonical?: string; image?: string; imageAlt?: string; type?: string; siteName?: string; schemas?: object[] };
type Render = (url: string) => Promise<{ html: string; head: SsrHead | null }>;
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
export async function renderPageBody(url: string): Promise<{ html: string; head: SsrHead | null } | null> {
  const render = await load();
  if (!render) return null;
  try {
    return await render(url);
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
  if (Array.isArray(head.schemas) && head.schemas.length) {
    const scripts = head.schemas.map(schema => `<script type="application/ld+json" data-av-jsonld="true">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`).join("\n    ");
    out = out.replace("</head>", `    ${scripts}\n  </head>`);
  }
  return out;
}
