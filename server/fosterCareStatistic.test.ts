import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("foster-care statistic accuracy", () => {
  const page = readFileSync(new URL("../client/src/pages/foster-care/FosterChildrenDisabilities.tsx", import.meta.url), "utf8");

  it("uses the current 2024 AFCARS special-health-care-needs measure with its correct scope", () => {
    expect(page).toContain("27% of U.S. children and youth in foster care, from birth through age 21");
    expect(page).toContain("special health care need");
    expect(page).toContain("AFCARS");
    expect(page).toContain("2024");
  });

  it("does not present the former unscoped disability range and keeps a verifiable source link", () => {
    expect(page).not.toContain("30–60%");
    expect(page).toContain("childtrends.org/publications/children-youth-foster-care-special-health-care-need");
    expect(page).toContain("not a universal definition of disability");
  });
});
