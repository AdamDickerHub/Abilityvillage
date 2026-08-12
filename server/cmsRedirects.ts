import type { Express, NextFunction, Request, Response } from "express";
import { and, eq } from "drizzle-orm";
import { cmsRedirects } from "../drizzle/schema";
import { getDb } from "./db";

type RedirectEntry = { destinationPath: string; statusCode: "301" | "302" };

let cache = new Map<string, RedirectEntry>();
let refreshedAt = 0;
const CACHE_TTL_MS = 30_000;

async function refreshRedirectCache() {
  if (Date.now() - refreshedAt < CACHE_TTL_MS) return;
  const db = await getDb();
  if (!db) return;
  const rows = await db.select({ sourcePath: cmsRedirects.sourcePath, destinationPath: cmsRedirects.destinationPath, statusCode: cmsRedirects.statusCode }).from(cmsRedirects).where(eq(cmsRedirects.active, true));
  cache = new Map(rows.map(row => [row.sourcePath, { destinationPath: row.destinationPath, statusCode: row.statusCode as "301" | "302" }]));
  refreshedAt = Date.now();
}

function shouldSkip(path: string) {
  return path.startsWith("/api/") || path.startsWith("/assets/") || path.startsWith("/manus-storage/") || path.startsWith("/__manus__/") || path.includes(".");
}

export function registerCmsRedirects(app: Express) {
  app.use(async (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    if (shouldSkip(req.path)) return next();
    try {
      await refreshRedirectCache();
      const redirect = cache.get(req.path);
      if (!redirect) return next();
      const destination = redirect.destinationPath;
      if (!(destination.startsWith("/") || destination.startsWith("https://"))) return next();
      return res.redirect(Number(redirect.statusCode), destination);
    } catch {
      return next();
    }
  });
}

export function clearCmsRedirectCacheForTests() {
  cache = new Map();
  refreshedAt = 0;
}
