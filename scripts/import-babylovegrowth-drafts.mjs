import mysql from "mysql2/promise";

const API_BASE = "https://api.babylovegrowth.ai/api/integrations";
const limit = 20;
const apiKey = process.env.BABYLOVEGROWTH_API_KEY;
const databaseUrl = process.env.DATABASE_URL;

if (!apiKey || !databaseUrl) {
  throw new Error("BabyLoveGrowth API key or database connection is not configured.");
}

const categoryFor = article => {
  const value = String(article.category ?? "").toLowerCase().replace(/\s+/g, "_");
  const allowed = new Set(["advocacy", "legislation", "research", "technology", "caregiving", "education", "health", "community", "veterans", "foster_care"]);
  if (allowed.has(value)) return value;
  const text = `${article.title ?? ""} ${article.slug ?? ""}`.toLowerCase();
  if (/veteran|va\b/.test(text)) return "veterans";
  if (/school|iep|education/.test(text)) return "education";
  if (/caregiv/.test(text)) return "caregiving";
  if (/health|medical|therapy/.test(text)) return "health";
  if (/tech|assistive|aac/.test(text)) return "technology";
  if (/foster/.test(text)) return "foster_care";
  return "community";
};

const providerFetch = async path => {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "X-API-Key": apiKey, "Content-Type": "application/json" },
  });
  if (!response.ok) throw new Error(`BabyLoveGrowth returned HTTP ${response.status}`);
  return response.json();
};

const listPayload = await providerFetch(`/v1/articles?limit=${limit}&offset=0`);
const summaries = Array.isArray(listPayload) ? listPayload : listPayload.articles ?? listPayload.data ?? [];
const connection = await mysql.createConnection(databaseUrl);
let imported = 0;
let updated = 0;
let skipped = 0;

try {
  for (const summary of summaries) {
    if (!summary?.id || !summary?.slug) { skipped++; continue; }
    const article = await providerFetch(`/v1/articles/${encodeURIComponent(summary.id)}`);
    const markdown = String(article.content_markdown ?? "").trim();
    if (!article.title?.trim() || markdown.length < 200) { skipped++; continue; }

    const [rows] = await connection.execute("SELECT id FROM blog_posts WHERE slug = ? LIMIT 1", [summary.slug]);
    const tags = Array.isArray(article.tags) ? article.tags.join(", ") : String(article.tags ?? "BabyLoveGrowth");
    const values = [
      article.title.trim(),
      String(article.meta_description ?? markdown.replace(/[#*_`]/g, "").replace(/\s+/g, " ").slice(0, 300)).slice(0, 500),
      markdown,
      categoryFor(article),
      tags.slice(0, 512),
      "BabyLoveGrowth import — awaiting Ability Village approval",
      article.hero_image_url ? String(article.hero_image_url).slice(0, 512) : null,
      "BabyLoveGrowth",
      String(summary.id).slice(0, 255),
      String(article.languageCode ?? "en").slice(0, 16),
      article.meta_description ? String(article.meta_description).slice(0, 1000) : null,
      article.jsonLd ? JSON.stringify(article.jsonLd) : null,
      article.faqJsonLd ? JSON.stringify(article.faqJsonLd) : null,
      Math.max(1, Math.ceil(markdown.split(/\s+/).length / 200)),
    ];

    if (rows.length) {
      await connection.execute(
        "UPDATE blog_posts SET title=?, excerpt=?, content=?, category=?, tags=?, author=?, coverImage=?, externalSource=?, externalArticleId=?, languageCode=?, metaDescription=?, jsonLd=?, faqJsonLd=?, readingTime=?, published=0, publishedAt=NULL WHERE id=?",
        [...values, rows[0].id],
      );
      updated++;
    } else {
      await connection.execute(
        "INSERT INTO blog_posts (title, slug, excerpt, content, category, tags, author, coverImage, externalSource, externalArticleId, languageCode, metaDescription, jsonLd, faqJsonLd, published, publishedAt, readingTime, country) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, NULL, ?, 'all')",
        [values[0], summary.slug, ...values.slice(1)],
      );
      imported++;
    }
  }
  console.log(JSON.stringify({ imported, updated, skipped, totalProviderSummaries: summaries.length, approvalRequired: true }));
} finally {
  await connection.end();
}
