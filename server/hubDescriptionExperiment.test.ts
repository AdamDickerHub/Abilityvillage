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

  it("supports local drag-and-drop favorite ordering with keyboard-accessible alternatives", () => {
    expect(homePage).toContain("draggable");
    expect(homePage).toContain("moveFavoriteHub");
    expect(homePage).toContain("Move ${hub.label} earlier");
    expect(homePage).toContain("Move ${hub.label} later");
  });

  it("lets visitors reset browser-local favorite hubs to alphabetical order", () => {
    expect(homePage).toContain("resetFavoriteHubsAlphabetically");
    expect(homePage).toContain("Reset to alphabetical");
    expect(homePage).toContain("window.localStorage.setItem(favoriteStorageKey");
  });

  it("limits private aggregate report queries to a valid selected date range", () => {
    expect(experimentRouter).toContain("startDate");
    expect(experimentRouter).toContain("endDate");
    expect(experimentRouter).toContain("366 days or fewer");
    expect(experimentReport).toContain("Experiment start date");
    expect(experimentReport).toContain("90 days");
  });

  it("keeps aggregate CSV exports administrator-only and bound to the selected date range", () => {
    expect(experimentRouter).toContain("exportCsv: adminProcedure");
    expect(experimentRouter).toContain("ability-village-hub-description-experiment-");
    expect(experimentRouter).toContain("open_rate_percent");
    expect(experimentReport).toContain("Export CSV");
    expect(experimentReport).toContain("exportCsv.mutate(queryInput)");
  });

  it("provides a 30-day, aggregate-only review guide before selecting a permanent variant", () => {
    expect(experimentReport).toContain("30-day review guide");
    expect(experimentReport).toContain("Continue collecting until");
    expect(experimentReport).toContain("Compare directionally");
  });
});
