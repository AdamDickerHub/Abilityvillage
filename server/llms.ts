import type { Express, Request, Response } from "express";
import { staticPages } from "./sitemap";
import { renderPageBody } from "./_core/ssr";

// /llms.txt (a short map of the site for AI assistants, per llmstxt.org) and
// /llms-full.txt (the main guides' text). Built from the server-rendered pages,
// so they always match what visitors see. Cached in memory and at the edge.

const SITE = "https://abilityvillage.com";
type Entry = { path: string; title: string; description: string; text: string };
let cache: { at: number; entries: Entry[] } | null = null;
let building: Promise<Entry[]> | null = null;

const textOf = (html: string) => html
  .replace(/<(script|style|svg|nav|footer|header)[\s\S]*?<\/\1>/gi, " ")
  .replace(/<\/(p|h[1-6]|li|section|div)>/gi, "\n")
  .replace(/<[^>]+>/g, " ")
  .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ")
  .replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();

async function build(): Promise<Entry[]> {
  const paths = staticPages.map(page => page.url);
  const entries: Entry[] = [];
  // Static guide pages: one render pass with no database reads keeps this to about a second.
  for (let i = 0; i < paths.length; i += 24) {
    const batch = await Promise.all(paths.slice(i, i + 24).map(async path => {
      const rendered = await renderPageBody(path, { data: false });
      if (!rendered?.head?.title) return null;
      return { path, title: String(rendered.head.title).replace(/\s*\|\s*Ability Village.*$/, ""), description: String(rendered.head.description ?? ""), text: textOf(rendered.html) };
    }));
    entries.push(...batch.filter((entry): entry is Entry => entry !== null));
  }
  return entries;
}

async function entries() {
  if (cache && Date.now() - cache.at < 6 * 60 * 60 * 1000) return cache.entries;
  building ??= build().then(result => {
    cache = { at: Date.now(), entries: result };
    return result;
  }).finally(() => { building = null; });
  return building;
}

const SECTIONS: Array<[string, RegExp]> = [
  ["Start here", /^\/(|start-here|guides\/getting-started|guides\/using-ability-village|about|about\/fact-sheet)$/],
  ["Benefits and funding", /^\/(benefits|financial-benefits|funding|guides\/canada-benefits)/],
  ["Education", /^\/(education|iep)/],
  ["Caregivers and family", /^\/(caregivers|parents|kinship-care|foster-care|planning-ahead)/],
  ["Conditions and health", /^\/(conditions|health|brain-health|mental-health|autism)/],
  ["Directory and community", /^\/(directory|professionals|support-groups|events|podcasts|blog|magazine)/],
  ["Veterans", /^\/veterans/],
  ["Policies", /^\/(privacy|terms|accessibility|editorial-standards)$/],
];

export function registerLlmsRoutes(app: Express) {
  app.get("/llms.txt", async (_req: Request, res: Response) => {
    const list = await entries();
    const grouped = new Map<string, Entry[]>();
    for (const entry of list) {
      const section = SECTIONS.find(([, re]) => re.test(entry.path))?.[0] ?? "Hubs and guides";
      grouped.set(section, [...(grouped.get(section) ?? []), entry]);
    }
    const order = [...SECTIONS.map(([name]) => name), "Hubs and guides"];
    const body = [
      "# Ability Village",
      "",
      "> Free, plain-language guides, tools and a global directory for disabled people, families and caregivers: benefits, education (IEP/504), caregiving, housing, conditions, veterans and local help.",
      "",
      "Information is general and not medical, legal or financial advice. Full text of the main guides: " + `${SITE}/llms-full.txt`,
      "",
      ...order.filter(name => grouped.has(name)).flatMap(name => [`## ${name}`, "", ...grouped.get(name)!.map(e => `- [${e.title}](${SITE}${e.path})${e.description ? `: ${e.description}` : ""}`), ""]),
    ].join("\n");
    res.set({ "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" }).send(body);
  });

  app.get("/llms-full.txt", async (_req: Request, res: Response) => {
    const list = await entries();
    const body = ["# Ability Village: full text of the main guides", "", `Source: ${SITE}. General information, not professional advice.`, ""]
      .concat(list.map(e => `## ${e.title}\n\nURL: ${SITE}${e.path}\n\n${e.text.slice(0, 12000)}\n`)).join("\n");
    res.set({ "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" }).send(body);
  });
}
