import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const page = () => readFileSync(new URL("../client/src/pages/FosterCare.tsx", import.meta.url), "utf8");

describe("Foster Care hub statistic", () => {
  it("uses the scoped 2024 AFCARS special-health-care-needs statistic instead of an unsupported range", () => {
    const source = page();
    expect(source).toContain('value: "27%"');
    expect(source).toContain("diagnosed special health care need in 2024");
    expect(source).toContain("childtrends.org/publications/children-youth-foster-care-special-health-care-need");
    expect(source).not.toContain("30–40%");
    expect(source).not.toContain("30-40% have disabilities");
  });
});
