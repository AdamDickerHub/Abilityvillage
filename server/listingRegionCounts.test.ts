import { describe, expect, it } from "vitest";
import { listings } from "../client/src/data/listings";
import { REGION_LABELS } from "../client/src/data/listingMeta";

describe("listing region counts", () => {
  it("match the static listings", () => {
    for (const [region, info] of Object.entries(REGION_LABELS)) {
      expect(info.count, region).toBe(listings.filter(listing => listing.region === region).length);
    }
  });
});
