import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const appSource = readFileSync("client/src/App.tsx", "utf8");
const guideSource = readFileSync("client/src/pages/PubertySupportGuide.tsx", "utf8");
const parentsSource = readFileSync("client/src/pages/Parents.tsx", "utf8");

describe("puberty support guide", () => {
  it("registers the promised public guide route", () => {
    expect(appSource).toContain('path="/guides/puberty-support"');
    expect(appSource).toContain("component={PubertySupportGuide}");
    expect(parentsSource).toContain('href="/guides/puberty-support"');
    expect(parentsSource).toContain("Open Puberty Support Guide");
  });

  it("retains clinician, autonomy, privacy, and urgent-care boundaries", () => {
    expect(guideSource).toContain("Educational support, not a treatment plan");
    expect(guideSource).toContain("The goal is the young person’s health, comfort, access, and autonomy");
    expect(guideSource).toContain("Privacy, consent, and body safety");
    expect(guideSource).toContain("Get urgent medical help for severe or sudden symptoms.");
    expect(guideSource).toContain("No medication, hormone, procedure, or surgery should be treated as a behavior consequence");
  });
});
