import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const dashboardSource = readFileSync(
  resolve(process.cwd(), "client/src/pages/AdminDashboard.tsx"),
  "utf8",
);

describe("administrator workspace navigation", () => {
  it("groups the crowded areas into a review-first workspace", () => {
    expect(dashboardSource).toContain('label: "Review & approvals"');
    expect(dashboardSource).toContain('label: "Content & outreach"');
    expect(dashboardSource).toContain('label: "People & insights"');
    expect(dashboardSource).toContain('id: "review-center"');
  });

  it("keeps approval actions and AI Search History visible from the workspace overview", () => {
    expect(dashboardSource).toContain("Review, approve & reject");
    expect(dashboardSource).toContain("Open AI Search History");
    expect(dashboardSource).toContain("AI search history");
  });

  it("keeps a direct sponsorship-management entry in desktop and mobile navigation", () => {
    const sponsorshipEntries = dashboardSource.match(/\/admin\/sponsorships/g) ?? [];
    expect(sponsorshipEntries.length).toBeGreaterThanOrEqual(2);
  });
});
