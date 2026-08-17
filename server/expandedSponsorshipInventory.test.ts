import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const read = (file: string) => readFileSync(resolve(process.cwd(), file), "utf8");

describe("expanded sponsorship inventory", () => {
  const seedScript = read("scripts/seed-expanded-sponsorship-inventory.mjs");
  const marketplace = read("client/src/pages/Sponsors.tsx");
  const sharedGuide = read("client/src/pages/OriginalSiteMigrationGuides.tsx");
  const guideActions = read("client/src/components/GuideActions.tsx");

  it("creates editable sponsorship opportunities for every canonical condition page", () => {
    expect(seedScript).toContain("conditionInventory: conditions.length");
    expect(seedScript).toContain("/conditions/${condition.slug}");
    expect(seedScript).toContain('"condition", "supporting_partner"');
  });

  it("includes guide, legal, and financial resource opportunities with heightened-review controls", () => {
    expect(seedScript).toContain("legal-advocacy-navigator-guide");
    expect(seedScript).toContain("taxes-credits-records-guide");
    expect(seedScript).toContain("sensitiveRules");
    expect(seedScript).toContain("No legal, financial, benefits, eligibility");
  });

  it("keeps sensitive opportunities discoverable only with prominent review guidance", () => {
    expect(marketplace).toContain("includeSensitive: true");
    expect(marketplace).toContain("Legal & financial");
    expect(marketplace).toContain("Heightened review required");
  });

  it("renders approved guide placements only through the shared context-aware sponsor component", () => {
    expect(sharedGuide).toContain('<SponsorPlacement context={guide.title} targetPath={path}');
    expect(guideActions).toContain('<SponsorPlacement context={guideTitle} targetPath={guideHref}');
  });
});
