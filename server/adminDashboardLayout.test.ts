import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const dashboard = readFileSync(new URL("../client/src/pages/AdminDashboard.tsx", import.meta.url), "utf8");

describe("administrator dashboard restoration", () => {
  it("keeps the familiar dashboard summary and direct approval workspace access", () => {
    expect(dashboard).toContain("Admin Dashboard");
    expect(dashboard).toContain("Pending Approvals");
    expect(dashboard).toContain("Open Unified Approval Inbox");
    expect(dashboard).toContain('href="/admin/approvals"');
    expect(dashboard).toContain("Review Sponsorships");
    expect(dashboard).toContain('href="/admin/sponsorships"');
  });

  it("uses a fixed count-based sidebar on desktop with an accessible mobile selector", () => {
    expect(dashboard).toContain('label: "Practice Submissions"');
    expect(dashboard).toContain('label: "Search Analytics"');
    expect(dashboard).toContain('label: "Resource Proposals"');
    expect(dashboard).toContain('lg:hidden');
    expect(dashboard).toContain('lg:sticky lg:top-[104px] lg:block');
    expect(dashboard).toContain("Review queues");
    expect(dashboard).not.toContain('hidden gap-1 overflow-x-auto py-2 md:flex');
  });
});
