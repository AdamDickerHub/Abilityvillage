import fs from "node:fs";

for (const filename of [
  "openlibrary-911.json",
  "openlibrary-smashers.json",
  "openlibrary-story-world.json",
]) {
  const source = `/home/ubuntu/webdev-static-assets/history-books/${filename}`;
  const data = JSON.parse(fs.readFileSync(source, "utf8"));
  const matches = (data.docs ?? []).slice(0, 3).map((doc) => ({
    title: doc.title,
    author: doc.author_name?.[0] ?? "Unknown author",
    coverId: doc.cover_i ?? null,
    firstPublished: doc.first_publish_year ?? null,
  }));
  console.log(JSON.stringify({ filename, matches }, null, 2));
}
