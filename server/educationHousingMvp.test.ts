import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (relativePath: string) => readFileSync(resolve(root, relativePath), "utf8");

describe("Education and Housing planning MVPs", () => {
  it("keeps the education template local, printable, and informational", () => {
    const source = read("client/src/pages/EducationPlanningTemplate.tsx");
    expect(source).toContain("av-education-planning-template:v1");
    expect(source).toContain("Print template");
    expect(source).toContain("does not determine eligibility, accommodations, services, or legal rights");
    expect(source).toContain("Avoid entering a student’s full name");
  });

  it("keeps the housing comparison private, printable, and non-determinative", () => {
    const source = read("client/src/pages/HousingComparisonPlanner.tsx");
    expect(source).toContain("av-housing-comparison-planner:v1");
    expect(source).toContain("Print comparison");
    expect(source).toContain("does not predict availability, eligibility, cost, placement, or legal outcomes");
    expect(source).toContain("Do not enter an address, full name");
  });

  it("registers both MVP tools and connects them from their hubs", () => {
    const app = read("client/src/App.tsx");
    const education = read("client/src/pages/EducationHub.tsx");
    const housing = read("client/src/pages/HousingHub.tsx");
    expect(app).toContain('/tools/education-planning-template');
    expect(app).toContain('/tools/housing-comparison-planner');
    expect(education).toContain('/tools/education-planning-template');
    expect(housing).toContain('/tools/housing-comparison-planner');
  });
});
