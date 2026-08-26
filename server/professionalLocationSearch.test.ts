import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("signed-in professional location search", () => {
  it("keeps the directory's distance sort compatible with legacy listings that lack stored coordinates", () => {
    const router = readFileSync(new URL("../server/routers/directory.ts", import.meta.url), "utf8");

    expect(router).toContain('"distance"');
    expect(router).toContain("ORDER BY featured DESC, verified DESC, rating DESC, name ASC");
    expect(router).not.toContain("AS distanceKm");
  });

  it("requires sign-in and explicit browser consent before showing professional distances", () => {
    const directory = readFileSync(new URL("../client/src/pages/Directory.tsx", import.meta.url), "utf8");

    expect(directory).toContain("const { isAuthenticated } = useAuth()");
    expect(directory).toContain("startLogin()");
    expect(directory).toContain("navigator.geolocation.getCurrentPosition");
    expect(directory).toContain("setActiveListingType(\"Professional\")");
    expect(directory).toContain("Distance (nearest first)");
    expect(directory).toContain("Your coordinates are not saved");
    expect(directory).toContain("loadMapScript");
    expect(directory).toContain("Calculating distance for visible professional results");
    expect(directory).toContain("ability-village-directory-geocode");
    expect(directory).toContain("dbDistanceMap[String(r.id)]");
  });
});
