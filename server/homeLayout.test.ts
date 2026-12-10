import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";

const home = readFileSync(new URL("../client/src/pages/Home.tsx", import.meta.url), "utf8");

describe("home page: hubs, directory and conditions first", () => {
  it("has one H1, an always-visible crisis link and a search that works without JavaScript", () => {
    expect(home.match(/<h1/g)?.length).toBe(1);
    expect(home).toContain('href="/crisis-support"');
    expect(home).toContain('<form action="/directory" method="get" role="search"');
    expect(home).toContain('name="q"');
  });

  it("links every hub, the directory and the condition guides", () => {
    expect(home).toContain("HUB_ARCHITECTURE.filter");
    expect(HUB_ARCHITECTURE.length).toBeGreaterThanOrEqual(32);
    expect(home).toContain('href="/directory"');
    expect(home).toContain('href="/conditions"');
    expect(home).toContain("/conditions/${item.slug}");
  });

  it("keeps guides in their hubs and home free of long modules", () => {
    expect(home).toContain("Guides by topic");
    expect(home).not.toMatch(/<video|PRACTICAL_TOOLS|CONTRIBUTION_PATHS|NewsletterSignup/);
  });
});
