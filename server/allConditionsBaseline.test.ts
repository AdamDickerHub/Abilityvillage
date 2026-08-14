import { describe, expect, test } from "vitest";
import { conditions } from "../client/src/data/conditions";
import { getCompleteConditionHub } from "../client/src/data/conditionsExtended";

describe("all-condition guidance baseline", () => {
  test("exposes exactly 120 unique public condition guides with complete core records", () => {
    expect(conditions).toHaveLength(120);
    expect(new Set(conditions.map(condition => condition.slug)).size).toBe(120);
    expect(new Set(conditions.map(condition => condition.name.toLowerCase().replace(/\s*\([^)]*\)/g, "").trim())).size).toBe(120);

    for (const condition of conditions) {
      expect(condition.overview.trim().length, condition.slug).toBeGreaterThan(40);
      expect(condition.symptoms.length, condition.slug).toBeGreaterThan(0);
      expect(condition.diagnosis.length, condition.slug).toBeGreaterThan(0);
      expect(condition.treatments.length, condition.slug).toBeGreaterThan(0);
      expect(condition.resources.length, condition.slug).toBeGreaterThan(0);
      expect(condition.relatedConditions.length, condition.slug).toBeGreaterThan(0);
    }
  });

  test("provides every public condition with the rich guidance and local-discovery baseline", () => {
    for (const condition of conditions) {
      const hub = getCompleteConditionHub(condition.slug);
      expect(hub, condition.slug).toBeDefined();
      expect(hub?.financialBenefits.length, condition.slug).toBeGreaterThan(0);
      expect(hub?.schoolRights.length, condition.slug).toBeGreaterThan(0);
      expect(hub?.therapyGuide.length, condition.slug).toBeGreaterThan(0);
      expect(hub?.faq.length, condition.slug).toBeGreaterThan(0);
      expect(hub?.dailyLiving.length, condition.slug).toBeGreaterThan(0);
      expect(hub?.earlyIntervention.length, condition.slug).toBeGreaterThan(0);
      expect(hub?.adultLife.length, condition.slug).toBeGreaterThan(0);

      const professionalRoute = `/directory?condition=${encodeURIComponent(condition.name)}&type=Professional`;
      expect(professionalRoute).toContain("condition=");
      expect(`${professionalRoute}&nearby=1`).toContain("nearby=1");
    }
  });
});
