import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (relative: string) => fs.readFileSync(path.join(root, relative), "utf8");

describe("Benefits Appeal-Readiness Toolkit", () => {
  const toolkit = read("client/src/pages/BenefitsAppealReadiness.tsx");
  const app = read("client/src/App.tsx");

  it("keeps planning browser-local, printable, and explicitly non-filing", () => {
    expect(toolkit).toContain('key: "av-benefits-appeal-readiness:v1"');
    expect(toolkit).toContain("window.print()");
    expect(toolkit).toContain("It does not submit an appeal");
    expect(toolkit).toContain("Avoid account numbers");
    expect(toolkit).toContain("Your decision notice and local program instructions control your process and deadline");
  });

  it("provides practical decision, deadline, records, questions, and submission prompts", () => {
    for (const phrase of ["Notice date", "Deadline shown on notice", "What records might help?", "Questions to ask", "Keep a copy of everything you submit"]) {
      expect(toolkit).toContain(phrase);
    }
  });

  it("registers the canonical public route and connects the priority resource surfaces", () => {
    expect(app).toContain('path="/benefits/appeal-readiness"');
    // Caregivers became a progressive start-guide page and routes funding questions through /funding instead.
    for (const page of ["client/src/pages/FundingHub.tsx", "client/src/pages/Parents.tsx", "client/src/pages/Advocates.tsx"]) {
      expect(read(page)).toContain("AppealReadinessCta");
    }
    expect(read("client/src/pages/ParentResourceLibrary.tsx")).toContain("benefits/appeal-readiness");
  });
});
