import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homePage = readFileSync(new URL("../client/src/pages/Home.tsx", import.meta.url), "utf8");
const experimentRouter = readFileSync(new URL("./routers/hubDescriptionExperiment.ts", import.meta.url), "utf8");
const experimentSchema = readFileSync(new URL("../drizzle/schema.ts", import.meta.url), "utf8");
const experimentReport = readFileSync(new URL("../client/src/pages/AdminHubDescriptionExperiment.tsx", import.meta.url), "utf8");

describe("homepage hub-description experiment", () => {
  it("uses daily aggregate counters without visitor-level identifiers", () => {
    expect(experimentSchema).toContain("hub_description_experiment_metrics");
    expect(experimentRouter).toContain("daily aggregate counters");
    expect(experimentRouter).not.toContain("userId");
    expect(experimentRouter).not.toContain("openId");
    expect(experimentRouter).toContain("onDuplicateKeyUpdate");
  });

  // The redesigned home page dropped recent/favorite hub history (and its
  // browser storage); hub cards remain keyboard-visible links.
  it("preserves keyboard-visible hub-card affordances", () => {
    expect(homePage).toContain("ORDERED_HUBS.map");
    expect(homePage).toContain("focus-visible:ring-2");
    expect(homePage).not.toContain("localStorage");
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
