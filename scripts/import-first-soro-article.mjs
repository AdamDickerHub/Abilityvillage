import mysql from "mysql2/promise";

const sourceUrl = "https://app.trysoro.com/api/embed/a71d414f-95d0-4f89-aed1-9047a1106b57/article/d65b9c83-ba5c-4ad0-9d4d-a60c094b744b";
const slug = "special-needs-support-next-step";

const response = await fetch(sourceUrl);
if (!response.ok) throw new Error(`Soro source returned ${response.status}`);
const source = await response.json();
if (!source?.content || typeof source.content !== "string") throw new Error("Soro source did not return article content");

const content = `${source.content}\n\n---\n\n*Provider provenance: originally published through the Soro article provider at ${sourceUrl} on August 17, 2026. Republished on Ability Village for accessibility and resource discovery.*`;
const connection = await mysql.createConnection(process.env.DATABASE_URL);
try {
  await connection.execute(
    `INSERT INTO blog_posts (slug, title, excerpt, content, category, tags, author, coverImage, published, publishedAt, readingTime, country)
     VALUES (?, ?, ?, ?, 'community', ?, ?, ?, true, '2026-08-17 09:27:23', 7, 'all')
     ON DUPLICATE KEY UPDATE title=VALUES(title), excerpt=VALUES(excerpt), content=VALUES(content), category=VALUES(category), tags=VALUES(tags), author=VALUES(author), coverImage=VALUES(coverImage), published=true, publishedAt=VALUES(publishedAt), readingTime=VALUES(readingTime), country=VALUES(country)`,
    [
      slug,
      "Special Needs Support Starts With the Next Step",
      "Clear, practical support for families and self-advocates navigating school, health care, benefits, planning, and community support options.",
      content,
      "disability support, caregivers, self-advocacy, education, benefits, Soro",
      "Soro syndicated article",
      "https://afocirmbqdxnkyescnev.supabase.co/storage/v1/object/public/featured-images/3bee5f80-312c-4958-b13a-a4cf853dfe6b/d65b9c83-ba5c-4ad0-9d4d-a60c094b744b.webp",
    ],
  );
  console.log(JSON.stringify({ slug, sourceUrl, imported: true }));
} finally {
  await connection.end();
}
