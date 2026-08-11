import { describe, expect, it } from "vitest";
import { AI_RESULT_TYPES, CORE_SITE_MAP } from "./routers/aiSearch";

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
});

