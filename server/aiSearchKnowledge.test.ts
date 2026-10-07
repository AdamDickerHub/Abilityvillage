import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { AI_RESULT_TYPES, CORE_SITE_MAP } from "./routers/aiSearch";

const routerSource = readFileSync(resolve(process.cwd(), "server/routers/aiSearch.ts"), "utf8");

describe("AI search knowledge map", () => {
  it("includes the current high-value guides, hubs, tools, and community destinations", () => {
    [
      "/benefits-guide",
      "/caregivers/benefits-guide",
      "/veterans/benefits-guide",
      "/education/school-options-guide",
      "/housing/provider-checklist",
      "/resources/parent-library",
      "/tools/speech-progress-tracker",
      "/community/ask",
      "/events",
      "/technology/vision",
    ].forEach((route) => expect(CORE_SITE_MAP).toContain(route));
  });

  it("supports typed result cards for live articles, events, and community discussions", () => {
    expect(AI_RESULT_TYPES).toEqual(expect.arrayContaining(["article", "event", "community"]));
  });

  it("routes postpartum and PSI searches to the Women’s Health guide while preserving the emergency boundary", () => {
    expect(CORE_SITE_MAP).toContain("/womens-health/postpartum");
    expect(CORE_SITE_MAP).toContain("Postpartum Support International (PSI) HelpLine");
    expect(CORE_SITE_MAP).toContain("1-800-944-4773");
    expect(CORE_SITE_MAP).toContain("971-203-7773");
    expect(CORE_SITE_MAP).toContain("PSI is not a crisis hotline");
    expect(routerSource).toContain("For postpartum, perinatal, maternal mental-health, or PSI requests");
  });
});
