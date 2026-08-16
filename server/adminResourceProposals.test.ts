import { expect, test } from "vitest";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (relative: string) => fs.readFileSync(path.join(root, relative), "utf8");

test("administrator dashboard records the published postpartum resource and keeps the next proposal private", () => {
  const dashboard = read("client/src/pages/AdminDashboard.tsx");

  expect(dashboard).toContain('"resource-proposals"');
  expect(dashboard).toContain("Private Resource Proposals");
  expect(dashboard).toContain("Postpartum Support Quick-Start");
  expect(dashboard).toContain("Approved and published");
  expect(dashboard).toContain("Publication record");
  expect(dashboard).toContain('href="/womens-health/postpartum-support"');
  expect(dashboard).toContain("Local Adaptive Recreation Finder Proposal");
  expect(dashboard).toContain("Awaiting administrator decision");
  expect(dashboard).toContain("Not public");
  expect(dashboard).toContain("No public route, navigation entry, sitemap record, or AI-search result has been created from it.");
  expect(dashboard).toContain("National Maternal Mental Health Hotline");
  expect(dashboard).toContain("988 Suicide &amp; Crisis Lifeline");
  expect(dashboard).toContain("Postpartum Support International");
});

test("administrator dashboard presents recurring public-hub check choices without activating a schedule", () => {
  const dashboard = read("client/src/pages/AdminDashboard.tsx");

  expect(dashboard).toContain("Recurring Public-Hub Check — Owner Decision Needed");
  expect(dashboard).toContain("No schedule has been created.");
  expect(dashboard).toContain("Release-time browser check");
  expect(dashboard).toContain("Quarterly live-site review");
  expect(dashboard).toContain("requires an owner-approved schedule before activation");
});
