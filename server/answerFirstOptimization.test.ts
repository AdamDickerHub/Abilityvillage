import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.resolve(import.meta.dirname, "..");
const read = (relative: string) => fs.readFileSync(path.join(root, relative), "utf8");

describe("answer-first SEO, AEO, GEO, and search-experience improvements", () => {
  it("uses a reusable visible direct-answer block with an inspectable source link", () => {
    const component = read("client/src/components/DirectAnswer.tsx");
    expect(component).toContain("Quick answer");
    expect(component).toContain("sourceHref");
    expect(component).toContain('target="_blank"');
    expect(component).toContain("aria-labelledby");
  });

  it("places concise source-aware answers on high-intent benefits, education, housing, and caregiver paths", () => {
    const expected = [
      ["client/src/pages/DisabilityBenefitsGuide.tsx", "What is the best first step when disability benefits are confusing?", "https://www.ssa.gov/benefits/"],
      ["client/src/pages/EducationHub.tsx", "How do I start getting school support for my child?", "https://sites.ed.gov/idea/"],
      ["client/src/pages/HousingHub.tsx", "What housing paths can a person with a disability explore?", "https://www.hud.gov/helping-americans"],
      ["client/src/pages/Caregivers.tsx", "Where should a caregiver begin when support feels overwhelming?", "https://acl.gov/programs/support-caregivers"],
    ];
    for (const [file, question, source] of expected) {
      const page = read(file);
      expect(page).toContain("DirectAnswer");
      expect(page).toContain(question);
      expect(page).toContain(source);
    }
  });

  it("keeps Housing free planning, crisis, rights, and related guidance ahead of optional products", () => {
    const housing = read("client/src/pages/HousingHub.tsx");
    expect(housing.indexOf("Housing Crisis Resources")).toBeLessThan(housing.indexOf('HubProductCollection title="Books and practical resources"'));
    expect(housing.indexOf("Related Resources")).toBeLessThan(housing.indexOf('HubProductCollection title="Books and practical resources"'));
  });

  it("replaces dated 2024 public benefit figures with current-source-aware 2026 or variable guidance", () => {
    const benefits = read("client/src/pages/DisabilityBenefitsGuide.tsx");
    expect(benefits).toContain("$994/mo");
    expect(benefits).toContain("$1,690/mo");
    expect(benefits).not.toContain('value: "$943/mo"');
    expect(benefits).not.toContain('value: "$18K/yr"');
    expect(benefits).toContain("Annual contribution limits change");
  });

  it("keeps the visible benefits source review aligned with complete HowTo and FAQ structured data", () => {
    const benefits = read("client/src/pages/DisabilityBenefitsGuide.tsx");
    expect(benefits).toContain('"@type": "HowTo"');
    expect(benefits).toContain('"@type": "FAQPage"');
    expect(benefits).toContain("Official-source review");
    expect(benefits).toContain("https://www.ssa.gov/ssi/text-benefits-ussi.htm");
    expect(benefits).toContain("https://www.ssa.gov/oact/cola/sga.html");
  });
});
