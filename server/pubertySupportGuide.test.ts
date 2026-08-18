import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const app = readFileSync(new URL("../client/src/App.tsx", import.meta.url), "utf8");
const guide = readFileSync(new URL("../client/src/pages/PubertySupportGuide.tsx", import.meta.url), "utf8");
const parents = readFileSync(new URL("../client/src/pages/Parents.tsx", import.meta.url), "utf8");

describe("Puberty Support Guide", () => {
  it("registers the canonical public route", () => {
    expect(app).toContain('path="/guides/puberty-support"');
    expect(app).toContain('component={PubertySupportGuide}');
  });

  it("keeps clinician, autonomy, consent, and emergency safeguards visible", () => {
    expect(guide).toContain("Educational information only");
    expect(guide).toContain("health, preferences, communication, privacy, and rights");
    expect(guide).toContain("Communication & consent");
    expect(guide).toContain("call or text 988");
  });

  it("keeps a prominent contextual entry in the Parents hub", () => {
    expect(parents).toContain('href="/guides/puberty-support"');
    expect(parents).toContain("Open the Puberty Support Guide");
  });
});
