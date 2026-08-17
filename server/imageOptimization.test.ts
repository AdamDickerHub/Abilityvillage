import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const home = readFileSync("client/src/pages/Home.tsx", "utf8");
const seo = readFileSync("client/src/components/SEO.tsx", "utf8");
const html = readFileSync("client/index.html", "utf8");

describe("audited image optimization", () => {
  it("uses the supplied optimized hero in the homepage and social metadata", () => {
    const optimizedHero = "ability-village-hero-optimized_05e6b5a4.webp";
    expect(home).toContain(optimizedHero);
    expect(seo).toContain(optimizedHero);
    expect(html).toContain(optimizedHero);
    expect(home).not.toContain("hero-main_4305d6b6.jpg");
  });

  it("keeps the audited multi-megabyte section photos out of the homepage source", () => {
    for (const legacyName of [
      "section-caregivers_fd2e5261.jpg",
      "section-parents_c076b6d3.jpg",
      "section-advocates_a6dce518.jpg",
      "section-volunteers_521c466e.jpg",
      "section-dentistry_f5baa58d.jpg",
      "section-foster-care_3706788a.jpg",
      "section-technology_8c889e01.jpg",
      "section-veterans_7db60993.jpg",
    ]) {
      expect(home).not.toContain(legacyName);
    }
    expect(home).toContain("section-caregivers_fd2e5261-optimized_22be0546.webp");
    expect(home).toContain("section-parents_c076b6d3-optimized_7748d2d3.webp");
    expect(home).toContain("section-veterans_7db60993-optimized_e7710c9a.webp");
  });
});
