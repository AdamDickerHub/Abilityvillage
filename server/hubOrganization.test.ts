import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("structured hub organization", () => {
  it("uses numbered section links rather than rounded bubble navigation", () => {
    const toc = source("../client/src/components/HubHeroTableOfContents.tsx");
    const secondary = source("../client/src/components/HubSecondaryNavigation.tsx");
    expect(toc).toContain('String(index + 1).padStart(2, "0")');
    expect(toc).toContain("Choose the path closest to your next step");
    expect(toc).toContain("See all {publicItems.length} hub topics");
    expect(secondary).toContain("divide-x divide-slate-200");
    expect(secondary).not.toContain("rounded-full border border-slate-200");
  });

  it("keeps the Education Resource Hub’s quick paths structured and removes its duplicate tool-pill strip", () => {
    const education = source("../client/src/pages/EducationHub.tsx");
    expect(education).toContain("Start with IEP and 504 support");
    expect(education).toContain("Prepare for a school meeting");
    expect(education).not.toContain("IEP Tools Quick Strip");
    expect(education).not.toContain('<HubSecondaryNavigation title="On this hub"');
  });
});
