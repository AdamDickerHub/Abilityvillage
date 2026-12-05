import "dotenv/config";
import { readFile, writeFile } from "node:fs/promises";
import { sql } from "drizzle-orm";
import { getDb } from "../server/db";
import { makeRequest, type GeocodingResult } from "../server/_core/map";
import { validateDirectoryStreetGeocode, type DirectoryCoordinateCandidate } from "../server/directoryCoordinateEvidence";

type Candidate = DirectoryCoordinateCandidate & { id: number };
type Reviewed = { listing: Candidate; coordinate: ReturnType<typeof validateDirectoryStreetGeocode>; status: string };
const reviewPath = "/home/ubuntu/reports/directory-restoration/coordinate-review.json";
const mode = process.argv[2];
if (!["review", "apply"].includes(mode)) throw new Error("Use review or apply; this utility never imports records.");
const db = await getDb();
if (!db) throw new Error("Database unavailable.");
function rows(result: any): any[] { return Array.isArray(result[0]) ? result[0] : result; }
try {
  if (mode === "review") {
    const candidates = rows(await db.execute(sql`SELECT id, address, city, state, country, sourceUrl FROM directory_listings
      WHERE type = 'Professional' AND region = 'usa' AND id REGEXP '^[0-9]+$'
      AND TRIM(COALESCE(name, '')) <> '' AND TRIM(COALESCE(category, '')) <> ''
      AND TRIM(COALESCE(state, '')) <> ''
      AND sourceUrl REGEXP '^https?://' AND LENGTH(TRIM(address)) >= 6 AND TRIM(address) REGEXP '^[0-9]'
      AND LOWER(name) NOT LIKE '%autism speaks%' AND LOWER(COALESCE(website, '')) NOT LIKE '%autismspeaks.org%'
      AND (lat IS NULL OR TRIM(lat) = '' OR lng IS NULL OR TRIM(lng) = '') ORDER BY id LIMIT 147`)) as Candidate[];
    if (candidates.length > 146) throw new Error("Candidate bound changed; review before increasing the limit.");
    const reviewed: Reviewed[] = []; let next = 0;
    await Promise.all(Array.from({ length: 3 }, async () => {
      while (next < candidates.length) {
        const raw = candidates[next++]; const listing = { ...raw, city: raw.city ?? "" }; let timer: ReturnType<typeof setTimeout> | undefined;
        let coordinate: Reviewed["coordinate"] = null; let status = "rejected";
        try {
          const result = await Promise.race([
            makeRequest<GeocodingResult>("/maps/api/geocode/json", { address: [listing.address, listing.city, listing.state, listing.country].join(", "), components: "country:US" }),
            new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error("timeout")), 12000); }),
          ]);
          coordinate = validateDirectoryStreetGeocode(listing, result); status = coordinate ? "accepted" : result.status === "OK" ? "rejected-nonexact" : "no-precise-result";
        } catch { status = "lookup-failed"; } finally { if (timer) clearTimeout(timer); }
        reviewed.push({ listing, coordinate, status });
        if (reviewed.length % 20 === 0 || reviewed.length === candidates.length) console.log(`Reviewed ${reviewed.length}/${candidates.length}; strict accepted ${reviewed.filter(row => row.coordinate).length}.`);
        await new Promise(resolve => setTimeout(resolve, 125));
      }
    }));
    reviewed.sort((a, b) => a.listing.id - b.listing.id);
    await writeFile(reviewPath, JSON.stringify({ reviewedAt: new Date().toISOString(), candidates: candidates.length, accepted: reviewed.filter(row => row.coordinate).length, reviewed }, null, 2) + "\n");
    console.log(`Review complete; no database writes. Saved ${reviewPath}.`);
  } else {
    const review = JSON.parse(await readFile(reviewPath, "utf8")) as { reviewedAt: string; candidates: number; reviewed: Reviewed[] };
    if (review.candidates > 146 || Date.now() - Date.parse(review.reviewedAt) > 3600000) throw new Error("Review is stale or exceeds the authorized bound.");
    let updated = 0;
    for (const { listing, coordinate, status } of review.reviewed) {
      if (!coordinate || status !== "accepted") continue;
      const result = await db.execute(sql`UPDATE directory_listings SET lat = ${coordinate.lat}, lng = ${coordinate.lng}, coordinateSource = ${coordinate.coordinateSource}, coordinateAddress = ${coordinate.coordinateAddress}
        WHERE id = ${listing.id} AND address = ${listing.address} AND sourceUrl = ${listing.sourceUrl}
        AND COALESCE(city, '') = ${listing.city} AND state = ${listing.state} AND country = ${listing.country}
        AND (lat IS NULL OR TRIM(lat) = '' OR lng IS NULL OR TRIM(lng) = '') AND type = 'Professional' AND region = 'usa'`) as any;
      updated += Number(result[0]?.affectedRows ?? result.affectedRows ?? 0);
    }
    await writeFile("/home/ubuntu/reports/directory-restoration/coordinate-apply.json", JSON.stringify({ appliedAt: new Date().toISOString(), reviewed: review.candidates, accepted: review.reviewed.filter(row => row.coordinate).length, updated }, null, 2) + "\n");
    console.log(`Restored ${updated} existing records; no new listings or non-coordinate fields changed.`);
  }
} finally { await db.$client.end(); }
