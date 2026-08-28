import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Family Caregiver action pathways", () => {
  const page = readFileSync(new URL("../client/src/pages/caregivers/CaregiversFamily.tsx", import.meta.url), "utf8");

  it("turns high-level guidance into step-by-step actions with scripts and preparation prompts", () => {
    expect(page).toContain("A practical plan for your first two weeks");
    expect(page).toContain("const ACTION_STEPS");
    expect(page).toContain("Do this:");
    expect(page).toContain("Prepare:");
    expect(page).toContain("Try saying:");
    expect(page).toContain("Make a one-page care snapshot");
    expect(page).toContain("Create a respite back-up plan");
  });

  it("connects each step to an appropriate next pathway without making medical, legal, or eligibility determinations", () => {
    expect(page).toContain('href: "/caregivers/benefits-guide"');
    expect(page).toContain('href: "/caregivers/legal-financial"');
    expect(page).toContain('href: "/caregivers/respite"');
    expect(page).toContain("not medical, legal, or eligibility advice");
  });

  it("links families to practical external respite, caregiver, and financial or legal planning resources", () => {
    expect(page).toContain("https://archrespite.org/caregiver-resources/planning-for-respite/");
    expect(page).toContain("https://www.caregiveraction.org/financial-and-legal-tools/");
    expect(page).toContain("https://www.caregiver.org/");
  });
});
