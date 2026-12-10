/**
 * Scheduled endpoint: POST /api/scheduled/publish-blog-post
 *
 * Called by the AGENT cron every 2 days. The agent writes a full article
 * and POSTs it here. This handler validates the cron auth, then inserts
 * the article into the blog_posts table and publishes it immediately.
 *
 * Expected body:
 *   { title, slug, excerpt, content, category, tags, author, readingTime, country }
 */
import { Request, Response } from "express";
import { authenticateCronRequest } from "./_core/cron";
import { createBlogPost, getBlogPostBySlugAdmin, getBlogPostByTitleAdmin } from "./db";

const VALID_CATEGORIES = [
  "advocacy", "legislation", "research", "technology", "caregiving",
  "education", "health", "community", "veterans", "foster_care"
] as const;

const VALID_COUNTRIES = ["all", "usa", "canada", "uk", "europe"] as const;

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 200);
}

export async function publishBlogPostHandler(req: Request, res: Response) {
  try {
    // Authenticate — must be a cron caller
    const user = authenticateCronRequest(req);
    if (!user?.isCron) {
      return res.status(403).json({ error: "cron-only endpoint" });
    }

    const {
      title,
      slug: rawSlug,
      excerpt,
      content,
      category,
      tags,
      author,
      readingTime,
      country,
    } = req.body ?? {};

    // Validate required fields
    if (!title || typeof title !== "string" || title.trim().length < 10) {
      return res.status(400).json({ error: "title required (min 10 chars)" });
    }
    if (!content || typeof content !== "string" || content.trim().length < 200) {
      return res.status(400).json({ error: "content required (min 200 chars)" });
    }
    if (!category || !VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({ error: `category must be one of: ${VALID_CATEGORIES.join(", ")}` });
    }

    // Build slug — use provided or auto-generate from title
    const slug = (rawSlug && typeof rawSlug === "string" && rawSlug.trim())
      ? rawSlug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-").slice(0, 200)
      : slugify(title.trim()) + "-" + Date.now().toString(36);

    // The platform can retry a cron response and the job may run again after a
    // timeout. Treat a title or explicit slug already present in the editorial
    // database as a successful no-op rather than creating duplicate articles.
    const [existingByTitle, existingBySlug] = await Promise.all([
      getBlogPostByTitleAdmin(title.trim()),
      getBlogPostBySlugAdmin(slug),
    ]);
    const existing = existingByTitle ?? existingBySlug;
    if (existing) {
      return res.json({ ok: true, skipped: "already_exists", slug: existing.slug, title: existing.title });
    }

    const resolvedCountry = VALID_COUNTRIES.includes(country) ? country : "all";
    const resolvedAuthor = (author && typeof author === "string") ? author.trim() : "Ability Village Team";
    const resolvedReadingTime = typeof readingTime === "number" && readingTime > 0 ? readingTime : Math.ceil(content.split(/\s+/).length / 200);

    await createBlogPost({
      slug,
      title: title.trim(),
      excerpt: excerpt ? String(excerpt).trim().slice(0, 500) : content.trim().slice(0, 300).replace(/\s+/g, " ") + "…",
      content: content.trim(),
      category,
      tags: tags ? String(tags).slice(0, 512) : null,
      author: resolvedAuthor,
      published: true,
      publishedAt: new Date(),
      readingTime: resolvedReadingTime,
      country: resolvedCountry,
    });

    console.log(`[blog-auto-publish] Published: "${title.trim()}" (slug: ${slug})`);
    return res.json({ ok: true, slug, title: title.trim() });

  } catch (err: any) {
    console.error("[blog-auto-publish] Error:", err);
    return res.status(500).json({
      error: err?.message ?? "Unknown error",
      timestamp: new Date().toISOString(),
    });
  }
}
