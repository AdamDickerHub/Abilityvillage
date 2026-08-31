import fs from "node:fs/promises";
import mysql from "mysql2/promise";

const slug = "how-to-find-disability-peer-support-and-mentoring";
const article = JSON.parse(await fs.readFile("/home/ubuntu/article_peer_support_payload.json", "utf8"));
const connection = await mysql.createConnection(process.env.DATABASE_URL);

await connection.execute(
  `INSERT INTO blog_posts (slug, title, excerpt, content, category, tags, author, published, publishedAt, readingTime, country)
   VALUES (?, ?, ?, ?, ?, ?, ?, TRUE, NOW(), ?, ?)
   ON DUPLICATE KEY UPDATE
     title=VALUES(title), excerpt=VALUES(excerpt), content=VALUES(content),
     category=VALUES(category), tags=VALUES(tags), author=VALUES(author),
     published=TRUE, publishedAt=NOW(), readingTime=VALUES(readingTime), country=VALUES(country)`,
  [slug, article.title, article.excerpt, article.content, article.category, article.tags, article.author, article.readingTime, article.country],
);

await connection.end();
console.log(JSON.stringify({ ok: true, slug, publicationPath: `/blog/${slug}` }));
