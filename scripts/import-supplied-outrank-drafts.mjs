import fs from "node:fs/promises";
import mysql from "mysql2/promise";

const articles = [
  { path: "/home/ubuntu/upload/10SpeechTherapyExercisesforEveryGoal.md", slug: "speech-therapy-exercises", category: "health" },
  { path: "/home/ubuntu/upload/504PlanRequirements_APracticalGuideforFamilies.md", slug: "504-plan-requirements", category: "education" },
];

function plainText(markdown) {
  return markdown.replace(/<[^>]*>/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[[^\]]*\]\([^)]*\)/g, " ").replace(/[#>*_`]/g, " ").replace(/\s+/g, " ").trim();
}

function articleValues(markdown) {
  const title = markdown.match(/^#\s+(.+)$/m)?.[1]?.trim();
  if (!title) throw new Error("Missing first-level Markdown title");
  const content = markdown.replace(/^#\s+.+\n*/, "").trim();
  const coverImage = markdown.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1] || markdown.match(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/i)?.[1] || null;
  const text = plainText(content);
  return { title, excerpt: text.slice(0, 500), content: markdown.trim(), coverImage, readingTime: Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 220)) };
}

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const connection = await mysql.createConnection(process.env.DATABASE_URL);
try {
  for (const article of articles) {
    const values = articleValues(await fs.readFile(article.path, "utf8"));
    const [existing] = await connection.execute("SELECT id FROM blog_posts WHERE slug = ? LIMIT 1", [article.slug]);
    if (existing.length) { console.log(`Skipped ${article.slug}: a Blog record already exists.`); continue; }
    await connection.execute(`INSERT INTO blog_posts (slug, title, excerpt, content, category, tags, author, coverImage, published, publishedAt, readingTime, country) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, NULL, ?, 'all')`, [article.slug, values.title, values.excerpt, values.content, article.category, "Outrank, manually recovered", "Outrank", values.coverImage, values.readingTime]);
    await connection.execute(`INSERT INTO outrank_delivery_receipts (event_type, article_slugs, article_count, outcome, summary) VALUES ('manual_markdown_import', ?, 1, 'manual_recovery', 'Administrator-supplied Outrank export imported as an unpublished review draft.')`, [article.slug]);
    console.log(`Created review draft: ${article.slug}`);
  }
} finally {
  await connection.end();
}
