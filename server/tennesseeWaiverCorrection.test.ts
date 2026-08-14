import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const afterParentDies = fs.readFileSync(path.resolve(process.cwd(), "client/src/pages/AfterParentDies.tsx"), "utf8");
const fundingStates = fs.readFileSync(path.resolve(process.cwd(), "client/src/pages/funding/FundingStates.tsx"), "utf8");

describe("Tennessee waiver corrections", () => {
  it("removes the obsolete Tennessee DIDD wait estimate and links the current ECF pathway", () => {
    expect(afterParentDies).toContain('agency: "Tennessee Disability & Aging / TennCare"');
    expect(afterParentDies).toContain("Current IDD pathway: ECF CHOICES");
    expect(afterParentDies).toContain("ECF Green Sheet");
    expect(afterParentDies).toContain("Groups 4–6 provide ongoing supports");
    expect(afterParentDies).toContain("Groups 7–8 are short-term stabilization pathways");
    expect(afterParentDies).toContain("not the new IDD enrollment track");
    expect(afterParentDies).not.toContain('{ state: "Tennessee", abbr: "TN", agency: "Tennessee DIDD"');
  });

  it("includes current Tennessee referral paths and program distinctions", () => {
    expect(afterParentDies).toContain("tn@ncsautism.net");
    expect(afterParentDies).toContain("Family Voices of Tennessee");
    expect(afterParentDies).toContain("The Arc Tennessee PASS");
    expect(afterParentDies).toContain("Katie Beckett");
    expect(afterParentDies).toContain("MAPs");
  });

  it("updates the state funding directory away from DIDD and closed-waiver labels", () => {
    expect(fundingStates).toContain("Tennessee Department of Disability and Aging (DDA)");
    expect(fundingStates).toContain("current IDD enrollment pathway");
    expect(fundingStates).not.toContain('dd: "Division of Intellectual Disabilities (DIDD)"');
    expect(fundingStates).not.toContain('waivers: ["DIDD Waiver"');
  });
});
