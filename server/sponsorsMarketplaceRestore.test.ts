import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const sponsorsPage = readFileSync(resolve(process.cwd(), "client/src/pages/Sponsors.tsx"), "utf8");

describe("Sponsor AbilityVillage marketplace", () => {
  it("uses the campaign marketplace rather than the legacy tiered inquiry-only page", () => {
    expect(sponsorsPage).toContain("Sponsor AbilityVillage");
    expect(sponsorsPage).toContain("Marketplace inventory");
    expect(sponsorsPage).toContain("Campaign cart");
    expect(sponsorsPage).not.toContain("Partner With the World's Leading Disability Resource Hub");
  });

  it("offers condition, guide, legal-financial, hub, and directory discovery opportunities", () => {
    expect(sponsorsPage).toContain("All condition pages");
    expect(sponsorsPage).toContain("Guide & resource library");
    expect(sponsorsPage).toContain("Legal & financial resources");
    expect(sponsorsPage).toContain("Community hub sponsorship");
    expect(sponsorsPage).toContain("Directory & local discovery");
  });

  it("keeps sponsorship requests approval-first and does not promise publication or payment", () => {
    expect(sponsorsPage).toContain("Approval-first placements");
    expect(sponsorsPage).toContain("does not purchase a placement, charge a card, or guarantee approval");
    expect(sponsorsPage).toContain("requires sponsor-profile review, creative review");
  });
});
