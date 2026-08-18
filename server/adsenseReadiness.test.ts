import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

describe("AdSense readiness trust and crawler signals", () => {
  it("registers stable public privacy, terms, accessibility, and editorial standards routes", () => {
    const app = read("client/src/App.tsx");
    expect(app).toContain('path="/privacy"');
    expect(app).toContain('path="/terms"');
    expect(app).toContain('path="/accessibility"');
    expect(app).toContain('path="/editorial-standards"');
  });

  it("links footer policy navigation to standalone public pages", () => {
    const footer = read("client/src/components/Footer.tsx");
    for (const href of ["/privacy", "/terms", "/accessibility", "/editorial-standards"]) {
      expect(footer).toContain(`href="${href}"`);
    }
  });

  it("provides original editorial accountability and correction guidance", () => {
    const standards = read("client/src/pages/EditorialStandards.tsx");
    expect(standards).toContain("Source-aware research");
    expect(standards).toContain("Corrections and updates");
    expect(standards).toContain("Independent editorial judgment");
    expect(standards).toContain("info@abilityvillage.com");
  });

  it("serves a plain-text llms guide and keeps the primary blog surface first-party", () => {
    const llms = read("client/public/llms.txt");
    const blog = read("client/src/pages/Blog.tsx");
    expect(llms).toContain("# Ability Village");
    expect(llms).toContain("Editorial Standards & Corrections");
    expect(llms).toContain("informational only");
    expect(blog).toContain("How we publish");
    expect(blog).not.toContain("app.trysoro.com/api/embed");
  });
});
