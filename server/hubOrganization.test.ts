import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("structured hub organization", () => {
  it("uses structured section links rather than rounded bubble navigation", () => {
    const toc = source("../client/src/components/HubHeroTableOfContents.tsx");
    const secondary = source("../client/src/components/HubSecondaryNavigation.tsx");
    // The redesigned hero shows a bordered three-path grid with remaining topics behind a disclosure.
    expect(toc).toContain('aria-label="Explore this hub"');
    expect(toc).toContain("md:grid-cols-3 md:divide-x md:divide-slate-200");
    expect(toc).toContain("Choose the path that feels useful today.");
    expect(toc).toContain("More ways to explore this hub");
    expect(toc).not.toContain("rounded-full");
    expect(secondary).toContain("divide-x divide-slate-200");
    expect(secondary).not.toContain("rounded-full border border-slate-200");
  });

  it("keeps the Education Resource Hub’s quick paths structured and removes its duplicate tool-pill strip", () => {
    const education = source("../client/src/pages/EducationHub.tsx");
    expect(education).toContain('title: "School supports", detail: "IEP, 504, evaluations, accommodations, and meeting preparation."');
    expect(education).toContain("Prepare for a school meeting");
    expect(education).not.toContain("IEP Tools Quick Strip");
    expect(education).not.toContain('<HubSecondaryNavigation title="On this hub"');
  });
});
