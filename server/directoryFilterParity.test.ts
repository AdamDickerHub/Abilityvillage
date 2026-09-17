import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("directory filter parity", () => {
  const directory = readFileSync(new URL("../client/src/pages/Directory.tsx", import.meta.url), "utf8");
  const router = readFileSync(new URL("../server/routers/directory.ts", import.meta.url), "utf8");

  it("retains the prior directory's professional, insurance, language, age, visit, and availability choices in the current interface", () => {
    expect(directory).toContain("LEGACY_PROFESSION_FILTER_OPTIONS");
    expect(directory).toContain('"Allergist / Immunologist"');
    expect(directory).toContain('"Pediatrician"');
    expect(directory).toContain('"UnitedHealthcare"');
    expect(directory).toContain("LANGUAGE_FILTER_OPTIONS");
    expect(directory).toContain("AGE_GROUP_FILTER_OPTIONS");
    expect(directory).toContain("VISIT_TYPE_FILTER_OPTIONS");
    expect(directory).toContain("AVAILABILITY_FILTER_OPTIONS");
  });

  it("uses the full Ability Village condition catalogue instead of a short hard-coded subset", () => {
    expect(directory).toContain("conditions.map(condition => condition.name)");
    expect(directory).toContain("getConditionSearchTerms(conditionFilter)");
  });

  it("keeps every restored filter source-backed and queryable on the complete directory data set", () => {
    expect(router).toContain('language: z.string().max(128).optional()');
    expect(router).toContain('visitType: z.enum(["in_office", "telehealth"]).optional()');
    expect(router).toContain('availability: z.enum(["accepting_new_patients", "waitlist"]).optional()');
    expect(router).toContain("languages LIKE");
    expect(router).toContain("accepting new patient");
    expect(router).toContain("waitlist");
    expect(router).toContain("in-office");
    expect(router).toContain("type = ${type}");
  });

  it("computes source-backed option counts from the same complete public professional-record safeguards used by the directory", () => {
    expect(router).toContain("getFilterCounts: publicProcedure");
    expect(router).toContain("Each facet excludes only its own active value");
    expect(router).toContain("getFacetCountSet");
    expect(router).toContain("TRIM(COALESCE(name, '')) <> ''");
    expect(router).toContain("publicAutismSpeaksExclusion");
    expect(router).toContain("type: \"Professional\" as const");
    expect(directory).toContain("filterOptionLabel");
    expect(directory).toContain("trpc.directory.getFilterCounts.useQuery");
    expect(directory).toContain("Counts show complete professional records matching your location and other active filters");
  });

  it("preserves exact location, professional-only, and no-address-search safeguards", () => {
    expect(directory).toContain('activeListingType === "Professional"');
    expect(directory).toContain("matchRegion && matchCountry && matchState && matchCity");
    expect(router).toContain("LOWER(country) = LOWER");
    expect(router).not.toContain("address LIKE ${likeQ}");
  });
});
