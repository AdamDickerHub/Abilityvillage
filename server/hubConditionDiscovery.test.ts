import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (relative: string) => fs.readFileSync(path.join(root, relative), "utf8");

describe("hub condition discovery", () => {
  const component = read("client/src/components/ConditionToHubCards.tsx");
  const education = read("client/src/pages/EducationHub.tsx");
  const veterans = read("client/src/pages/Veterans.tsx");

  it("provides a reusable accessible condition-guide card primitive", () => {
    expect(component).toContain('data-testid="condition-to-hub-cards"');
    expect(component).toContain("Open condition guide");
    expect(component).toContain("focus-visible:ring-2");
  });

  it("adds education-relevant condition paths without replacing education guidance", () => {
    expect(education).toContain("ConditionToHubCards");
    for (const href of ["/conditions/dyslexia", "/conditions/adhd", "/conditions/autism-spectrum-disorder", "/conditions/learning-disabilities"]) {
      expect(education).toContain(href);
    }
    expect(education).toContain("They do not determine IEP or 504 eligibility");
  });

  // The Veterans hub was reorganized into a stage-first navigator and no longer renders the
  // condition-guide cards; the dedicated crisis guide and Veterans Crisis Line must remain.
  it("keeps the dedicated Veterans crisis guide and crisis line on the reorganized hub", () => {
    expect(veterans).toContain("988 then press 1");
    expect(veterans).toContain("Call 988, press 1. Text 838255.");
    expect(veterans).toContain('href="/veterans/crisis-situations#top-50-issues"');
  });
});
