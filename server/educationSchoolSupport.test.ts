import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (relativePath: string) => readFileSync(resolve(root, relativePath), "utf8");

describe("Education Resource Hub school-support starting pathway", () => {
  const source = read("client/src/pages/EducationHub.tsx");

  it("gives families an immediate, child-centered school-support entry point", () => {
    expect(source).toContain('id="school-support-start"');
    expect(source).toContain("My child is struggling at school—where do I start?");
    expect(source).toContain("Start with what you can see—not the label.");
    expect(source).toContain("Address immediate safety, health, and personal-care needs.");
    expect(source).toContain("temporary written plan");
  });

  it("includes a concrete written request and routes to existing support tools", () => {
    expect(source).toContain("requesting a comprehensive initial special-education evaluation under IDEA");
    expect(source).toContain('href="/education/iep"');
    expect(source).toContain('href="/education/504"');
    expect(source).toContain('href="/iep-prep"');
    expect(source).toContain("https://www.parentcenterhub.org/find-your-center/");
  });

  it("keeps the guidance informational and acknowledges state-level variation", () => {
    expect(source).toContain("does not determine eligibility, services, accommodations, or legal rights");
    expect(source).toContain("State procedures and timelines may differ");
    expect(source).toContain("Prior Written Notice");
  });
});
