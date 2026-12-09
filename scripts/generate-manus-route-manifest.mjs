#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
const registry = await readFile(new URL("../shared/clientRouteRegistry.ts", import.meta.url), "utf8");
const routes = [...registry.matchAll(/export const CLIENT_(?:STATIC|DYNAMIC)_ROUTES = (\[[\s\S]*?\]) as const/g)]
  .flatMap(match => JSON.parse(match[1])).map(path => ({ path }));
if (!routes.length || routes.length > 1000) throw new Error("Invalid source-derived page manifest size.");
const content = JSON.stringify({ routes }, null, 2) + "\n";
const file = new URL("../client/public/manus-routes.json", import.meta.url);
let previous;
try { previous = await readFile(file, "utf8"); } catch (error) { if (error.code !== "ENOENT") throw error; }
if (process.argv.includes("--check")) {
  if (previous !== content) throw new Error("Page manifest is stale.");
} else if (previous !== content) await writeFile(file, content);
console.log(`Manus page manifest: ${routes.length} source-derived routes.`);
