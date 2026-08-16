import fs from "node:fs";

const queries = JSON.parse(fs.readFileSync("/home/ubuntu/extract_hub_product_queries.json", "utf8")).results;
const covers = JSON.parse(fs.readFileSync("/home/ubuntu/source_hub_book_covers.json", "utf8")).results;
const normalize = value => value.trim().toLowerCase();
const coverByLabel = new Map(covers.filter(entry => entry.output?.cover_url).map(entry => [normalize(entry.input.split(" — ")[1]), entry.output]));
const records = {};

for (const page of queries) {
  const cards = JSON.parse(page.output.cards_json);
  for (const card of cards) {
    const cover = coverByLabel.get(normalize(card.label));
    if (cover) records[card.query] = {
      title: cover.title,
      author: cover.author,
      isbn13: cover.isbn13,
      coverUrl: cover.cover_url,
      amazonQuery: cover.amazon_query,
    };
  }
}

const source = `export type HubBookCover = { title: string; author: string; isbn13: string; coverUrl: string; amazonQuery: string }\n\nexport const HUB_BOOK_COVERS: Record<string, HubBookCover> = ${JSON.stringify(records, null, 2)} as const;\n`;
fs.writeFileSync("/home/ubuntu/abilityhub/client/src/data/hubBookCovers.ts", source);
console.log(`Generated ${Object.keys(records).length} verified hub book-cover records.`);
