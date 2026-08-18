import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const projectRoot = path.resolve(import.meta.dirname, "..");
const read = (relativePath: string) => fs.readFileSync(path.join(projectRoot, relativePath), "utf8");

describe("Assistive Technology functional-needs guide", () => {
  it("keeps planning data private, printable, and non-prescriptive", () => {
    const page = read("client/src/pages/AssistiveTechnologyNeedsGuide.tsx");
    expect(page).toContain('key: "av-assistive-technology-needs-guide:v1"');
    expect(page).toContain("Private by design.");
    expect(page).toContain("does not select, prescribe, or guarantee funding");
    expect(page).toContain("window.print()");
    expect(page).toContain("/technology/aac");
  });

  it("connects the guide from the Assistive Technology hub", () => {
    expect(read("client/src/pages/Technology.tsx")).toContain("/tools/assistive-technology-needs-guide");
    expect(read("client/src/App.tsx")).toContain("AssistiveTechnologyNeedsGuide");
  });
});
