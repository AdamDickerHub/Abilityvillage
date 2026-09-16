import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (relativePath: string) => readFileSync(resolve(root, relativePath), "utf8");

describe("Education Resource Hub checklist, finder, and printable family guide", () => {
  const tools = read("client/src/components/EducationSchoolSupportTools.tsx");
  const hub = read("client/src/pages/EducationHub.tsx");

  it("keeps school-support progress private to the visitor’s browser", () => {
    expect(tools).toContain('const STORAGE_KEY = "av-education-school-support-checklist:v1"');
    expect(tools).toContain("window.localStorage.getItem(STORAGE_KEY)");
    expect(tools).toContain("window.localStorage.setItem(STORAGE_KEY");
    expect(tools).toContain("Progress is saved only in this browser, not to your account or a school record.");
    expect(tools).toContain("Reset local progress");
  });

  it("provides accessible search and topic filters across IEP and 504 resources", () => {
    expect(tools).toContain('aria-label="Search Education Resource Hub resources"');
    expect(tools).toContain('aria-label="Filter Education Resource Hub resources by topic"');
    expect(tools).toContain('id: "iep"');
    expect(tools).toContain('id: "504"');
    expect(tools).toContain('href: "/education/iep"');
    expect(tools).toContain('href: "/education/504"');
    expect(tools).toContain("No resources match that search yet.");
  });

  it("offers the verified offline family checklist from the live hub", () => {
    expect(tools).toContain('href="/manus-storage/education-school-support-checklist_2175c572.pdf"');
    expect(tools).toContain("Download printable family checklist (PDF)");
    expect(hub).toContain("EducationSchoolSupportTools");
  });
});
