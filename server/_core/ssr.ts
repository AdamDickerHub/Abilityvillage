import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

// Loads the Vite SSR bundle (dist/server/entry-server.js) at runtime. The
// bundle is optional: without it pages are served as the client shell.
type Render = (url: string) => Promise<string>;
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
export async function renderPageBody(url: string): Promise<string | null> {
  const render = await load();
  if (!render) return null;
  try {
    return await render(url);
  } catch (error) {
    console.error("[ssr] render failed", url.split("?")[0], error instanceof Error ? error.message.slice(0, 200) : error);
    return null;
  }
}
