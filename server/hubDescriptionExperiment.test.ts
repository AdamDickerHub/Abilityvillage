import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homePage = readFileSync(new URL("../client/src/pages/Home.tsx", import.meta.url), "utf8");
const experimentRouter = readFileSync(new URL("./routers/hubDescriptionExperiment.ts", import.meta.url), "utf8");
const experimentSchema = readFileSync(new URL("../drizzle/schema.ts", import.meta.url), "utf8");
const experimentReport = readFileSync(new URL("../client/src/pages/AdminHubDescriptionExperiment.tsx", import.meta.url), "utf8");

describe("homepage hub-description experiment", () => {
  it("keeps recent hub history visitor-controlled and removable", () => {
    expect(homePage).toContain("Clear recent hubs");
    expect(homePage).toContain("window.localStorage.removeItem(recentStorageKey)");
  });

  it("uses daily aggregate counters without visitor-level identifiers", () => {
    expect(experimentSchema).toContain("hub_description_experiment_metrics");
    expect(experimentRouter).toContain("daily aggregate counters");
    expect(experimentRouter).not.toContain("userId");
    expect(experimentRouter).not.toContain("openId");
    expect(experimentRouter).toContain("onDuplicateKeyUpdate");
  });

  it("preserves keyboard-visible and reduced-motion-friendly hub-card affordances", () => {
    expect(homePage).toContain("borderLeftColor: hub.color");
    expect(homePage).toContain("motion-reduce:transform-none");
    expect(homePage).toContain("focus-visible:ring-2");
  });

  it("keeps favorite hubs browser-local and gives visitors a clear removal control", () => {
    expect(homePage).toContain("abilityvillage.favoriteHubIds.v1");
    expect(homePage).toContain("Clear favorites");
    expect(homePage).toContain("toggleFavoriteHub");
  });

  it("provides a 30-day, aggregate-only review guide before selecting a permanent variant", () => {
    expect(experimentReport).toContain("30-day review guide");
    expect(experimentReport).toContain("Continue collecting until");
    expect(experimentReport).toContain("Compare directionally");
  });
});
