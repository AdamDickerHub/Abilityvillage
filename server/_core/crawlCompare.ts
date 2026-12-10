import http from "node:http";
import type { AddressInfo } from "node:net";
import type { Pool, RowDataPacket } from "mysql2/promise";
import inventory from "../../hub-reorganization-route-inventory.json";

// Pre-switch check: fetches every inventory route and every URL in the live
// sitemaps from both the live Manus site and this deployment (served
// in-process on localhost, since the deployment URL is login-protected), and
// records status code, <title> and redirect target differences.

const LIVE = "https://abilityvillage.com";

const titleOf = (html: string) => (/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? "").replace(/\s+/g, " ").trim();

async function fetchPage(url: string) {
  try {
    const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15_000), headers: { "User-Agent": "AbilityVillageMigrationCheck/1.0" } });
    const type = response.headers.get("content-type") ?? "";
    const body = type.includes("html") ? await response.text() : (await response.arrayBuffer(), "");
    let location = response.headers.get("location") ?? "";
    if (location.startsWith(LIVE)) location = location.slice(LIVE.length) || "/";
    return { status: response.status, title: titleOf(body), location };
  } catch (error) {
    return { status: 0, title: error instanceof Error ? error.message.slice(0, 80) : "error", location: "" };
  }
}

async function sitemapPaths(): Promise<string[]> {
  const paths = new Set<string>();
  const index = await fetch(`${LIVE}/sitemap.xml`, { signal: AbortSignal.timeout(30_000) }).then(r => r.text()).catch(() => "");
  const sections = Array.from(index.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
  for (const section of sections) {
    const xml = await fetch(section, { signal: AbortSignal.timeout(30_000) }).then(r => r.text()).catch(() => "");
    for (const m of Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g))) {
      try { paths.add(new URL(m[1]).pathname); } catch { /* skip */ }
    }
  }
  return Array.from(paths);
}

export async function crawlRoutes(): Promise<string[]> {
  const fromInventory = (inventory as { routes: Array<{ path: string }> }).routes.map(r => r.path).filter(p => p.startsWith("/") && !p.includes(":"));
  const extra = ["/robots.txt", "/sitemap.xml", "/ads.txt", "/sitemap-directory-professionals.xml", "/sitemap-directory-organizations.xml", "/this-page-does-not-exist-404"];
  return Array.from(new Set([...fromInventory, ...extra, ...(await sitemapPaths())])).sort();
}

export async function crawlBatch(target: Pool, deploymentKey: string, budgetMs: number) {
  const started = Date.now();
  await target.query(`CREATE TABLE IF NOT EXISTS _av_crawl_results (
    run_key VARCHAR(64) NOT NULL, path VARCHAR(512) NOT NULL,
    live_status INT, new_status INT, live_title VARCHAR(300), new_title VARCHAR(300), live_location VARCHAR(512), new_location VARCHAR(512), ok BOOLEAN,
    PRIMARY KEY (run_key, path(255)))`);
  // The route list is fetched once per run key and cached in the database.
  await target.query("CREATE TABLE IF NOT EXISTS _av_crawl_routes (run_key VARCHAR(64) PRIMARY KEY, routes LONGTEXT NOT NULL)");
  const [cached] = await target.query<RowDataPacket[]>("SELECT routes FROM _av_crawl_routes WHERE run_key = ?", [deploymentKey]);
  let routes: string[];
  if (cached[0]) routes = JSON.parse(String(cached[0].routes));
  else {
    routes = await crawlRoutes();
    await target.query("INSERT IGNORE INTO _av_crawl_routes (run_key, routes) VALUES (?, ?)", [deploymentKey, JSON.stringify(routes)]);
  }
  const [done] = await target.query<RowDataPacket[]>("SELECT path FROM _av_crawl_results WHERE run_key = ?", [deploymentKey]);
  const seen = new Set(done.map(r => String(r.path)));
  const todo = routes.filter(p => !seen.has(p));

  const { createApp } = await import("./app");
  const server = http.createServer(createApp());
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  const local = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  try {
    for (let i = 0; i < todo.length && Date.now() - started < budgetMs; i += 12) {
      await Promise.all(todo.slice(i, i + 12).map(async path => {
        const [live, mine] = await Promise.all([fetchPage(`${LIVE}${path}`), fetchPage(`${local}${path}`)]);
        const ok = live.status === mine.status && live.title === mine.title && live.location === mine.location;
        await target.query(
          "INSERT IGNORE INTO _av_crawl_results (run_key, path, live_status, new_status, live_title, new_title, live_location, new_location, ok) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
          [deploymentKey, path, live.status, mine.status, live.title.slice(0, 300), mine.title.slice(0, 300), live.location.slice(0, 512), mine.location.slice(0, 512), ok]
        );
      }));
    }
  } finally {
    server.close();
  }
  const [summary] = await target.query<RowDataPacket[]>("SELECT COUNT(*) AS n, SUM(ok) AS ok FROM _av_crawl_results WHERE run_key = ?", [deploymentKey]);
  const [bad] = await target.query<RowDataPacket[]>("SELECT path, live_status, new_status, live_location, new_location FROM _av_crawl_results WHERE run_key = ? AND (live_status <> new_status OR COALESCE(live_location,'') <> COALESCE(new_location,'')) ORDER BY path LIMIT 200", [deploymentKey]);
  const [titles] = await target.query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM _av_crawl_results WHERE run_key = ? AND live_status = new_status AND live_title <> new_title", [deploymentKey]);
  const checked = Number(summary[0]?.n ?? 0);
  return { total: routes.length, checked, matching: Number(summary[0]?.ok ?? 0), titleChanges: Number(titles[0]?.n ?? 0), done: checked >= routes.length, statusOrRedirectDiffs: bad };
}
