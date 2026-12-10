import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

describe("School Safety & Emergency Planning guide", () => {
  const guide = read("client/src/pages/education/SchoolSafetyEmergencyGuide.tsx");
  const hub = read("client/src/pages/EducationHub.tsx");
  const sitemapPages = read("server/generatedSitemapPages.json");
  const app = read("client/src/App.tsx");

  it("preserves both the family and individualized-support planning paths", () => {
    expect(guide).toContain("Family and student pathway");
    expect(guide).toContain("Disabled, neurodivergent, and individual-support pathway");
    expect(guide).toContain("Plan by function—not by diagnosis");
    expect(guide).toContain("Report a safety concern without stigma");
    expect(guide).toContain("Trauma-informed drill supports");
    expect(guide).toContain("Reunification and recovery");
  });

  it("keeps urgent guidance clear, non-alarmist, and subject to school and responder directions", () => {
    expect(guide).toContain("In immediate danger, call 911");
    expect(guide).toContain("For an emotional or suicidal crisis");
    expect(guide).toContain(">988</a>");
    expect(guide).toContain("does not replace a school emergency operations plan");
    expect(guide).toContain("Never treat disability-related behavior as a profile for violence.");
    expect(guide).toContain("The goal is not to make a child feel afraid.");
  });

  it("hosts both supplied printable guides on Ability Village storage", () => {
    expect(guide).toContain("Ability_Village_School_Threats_and_Emergency_Safety_Guide_Families_Students_ab7287fb.pdf");
    expect(guide).toContain("Ability_Village_School_Threats_and_Emergency_Safety_Guide_Disabilities_Special_Needs_8f18fe73.pdf");
  });

  it("makes the guide discoverable from Education, the sitemap, and its direct route", () => {
    expect(hub).toContain('title: "School Safety & Emergency Planning"');
    expect(hub).toContain('href: "/education/school-safety-emergency-guide"');
    expect(sitemapPages).toContain('"/education/school-safety-emergency-guide"');
    expect(app).toContain('path="/education/school-safety-emergency-guide"');
  });
});
