#!/usr/bin/env node
// Builds the list of indexable static pages for /sitemap-pages.xml from the
// app's own route registry, so new pages are never left out of the sitemap.
// A route is included only when it is indexable, not a redirect, not a form /
// confirmation / private tool state, and its server-rendered canonical URL
// points to itself. Runs after the SSR build (needs dist/server).
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const registry = await readFile(path.join(root, "shared", "clientRouteRegistry.ts"), "utf8");
const staticRoutes = JSON.parse(/export const CLIENT_STATIC_ROUTES = (\[[\s\S]*?\]) as const/.exec(registry)[1]);
const redirects = new Set(Object.keys(JSON.parse(/export const CLIENT_LITERAL_REDIRECTS = (\{[\s\S]*?\}) as const/.exec(registry)?.[1] ?? "{}")));

const EXCLUDE = [
  /\/(submit|confirm|export|consent-acknowledgment|sharing)$/,
  /^\/future-care-plan\/(start|circle|dashboard|track|navigator|assessment)$/,
  /^\/(newsletter|signup)\//,
  /^\/(login|signup|forgot|reset|404)$/,
  /^\/petiton_for_dental_care$/,
];

const { render } = await import(pathToFileURL(path.join(root, "dist", "server", "entry-server.js")).href);
const pages = [];
const skipped = [];
for (const route of staticRoutes) {
  if (redirects.has(route) || EXCLUDE.some(re => re.test(route))) continue;
  let head = null;
  try {
    head = (await render(route)).head;
  } catch {
    skipped.push(`${route} (render failed)`);
    continue;
  }
  if (!head) {
    // Pages without an SEO component use the server's head (self-canonical).
    if (/^\/(admin|editors)(\/|$)|\/dashboard$/.test(route)) { skipped.push(`${route} (private)`); continue; }
    pages.push(route);
    continue;
  }
  if (/noindex/.test(String(head.robots ?? ""))) continue;
  const canonical = new URL(String(head.canonical ?? `https://abilityvillage.com${route}`)).pathname.replace(/\/$/, "") || "/";
  if (canonical !== route) { skipped.push(`${route} (canonical ${canonical})`); continue; }
  pages.push(route);
}

const file = path.join(root, "server", "generatedSitemapPages.json");
await writeFile(file, JSON.stringify(pages.sort(), null, 0) + "\n");
console.log(`Sitemap pages: ${pages.length} indexable static routes. Skipped ${skipped.length}: ${skipped.slice(0, 40).join(", ")}`);
process.exit(0);
