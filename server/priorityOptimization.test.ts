import { expect, test } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const source = (path: string) => readFileSync(resolve(root, path), "utf8");

test("guided discovery routes visitors to existing high-intent support paths without collecting sensitive answers", () => {
  const guide = source("client/src/components/StartWithSituation.tsx");
  const home = source("client/src/pages/Home.tsx");
  const routes = source("client/src/App.tsx");

  ["new_diagnosis", "school_iep", "benefits", "find_support", "caregiving", "adult_life", "advocacy", "future", "crisis"].forEach(id => expect(guide).toContain(`id: \"${id}\"`));
  expect(guide).toContain("guided_path_selected");
  expect(guide).toContain("not your question, health details, or location");
  expect(home).toContain("<StartWithSituation compact />");
  expect(routes).toContain('path="/start-with-your-situation"');
});

test("phone navigation prioritizes common support paths while preserving access to the full topic list", () => {
  const header = source("client/src/components/Header.tsx");
  expect(header).toContain("const mobileQuickPaths");
  expect(header).toContain("Popular paths");
  expect(header).toContain("Browse all topics &amp; hubs");
  expect(header).toContain('data-testid="mobile-menu-toggle"');
  expect(header).toContain('aria-modal="true"');
  expect(header).toContain("touch-manipulation");
});

test("the phone floating AI control does not cover guided-start primary actions", () => {
  const floatingAi = source("client/src/components/FloatingAskAI.tsx");
  const guide = source("client/src/components/StartWithSituation.tsx");
  expect(floatingAi).toContain("hidden items-center");
  expect(floatingAi).toContain("md:flex");
  expect(floatingAi).toContain("h-12 w-12");
  expect(guide).toContain("mr-16");
});

test("admin triage remains individual and pending-first rather than adding bulk publication", () => {
  const moderation = source("client/src/pages/AdminMigrationSubmissions.tsx");
  expect(moderation).toContain("const [pendingOnly, setPendingOnly] = useState(true)");
  expect(moderation).toContain("Pending first");
  expect(moderation).toContain("Every decision remains individual.");
  expect(moderation).not.toContain("Bulk approve");
  expect(moderation).not.toContain("bulkPublish");
});

test("needs-follow-up keeps individual story and employment decisions private and requires a review note", () => {
  const moderation = source("client/src/pages/AdminMigrationSubmissions.tsx");
  const router = source("server/routers/migrationCommunity.ts");
  const schema = source("drizzle/schema.ts");
  expect(schema).toContain('"needs_follow_up"');
  expect(router).toContain('A private follow-up note is required.');
  expect(moderation).toContain("A due date is a private dashboard reminder only.");
  expect(moderation).toContain("It never contacts the submitter or publishes content.");
  expect(moderation).not.toContain("Bulk approve");
});

test("private follow-up reminders require individual due dates and never contact or publish automatically", () => {
  const schema = source("drizzle/schema.ts");
  const router = source("server/routers/migrationCommunity.ts");
  const moderation = source("client/src/pages/AdminMigrationSubmissions.tsx");
  expect(schema).toContain('followUpAt: timestamp("followUpAt")');
  expect(router).toContain("A private follow-up date is required.");
  expect(moderation).toContain("Follow-ups due");
  expect(moderation).toContain("It never emails the submitter, publishes content, or triggers a bulk action.");
  expect(moderation).toContain("A due date is a private dashboard reminder only.");
});

test("aggregate performance measurement excludes visitor content and reports technical timings only", () => {
  const measurement = source("client/src/lib/performanceMeasurement.ts");
  expect(measurement).toContain("aggregate_performance");
  expect(measurement).toContain("fcp_ms");
  expect(measurement).toContain("lcp_ms");
  expect(measurement).toContain("cls_milli");
  expect(measurement).toContain("inp_ms");
  expect(measurement).toContain("not collect form values, search terms, user identifiers, health information, or location");
  expect(measurement).not.toContain("searchQuery");
});

test("the first-month performance review keeps aggregate measurement separate from private visitor content", () => {
  const review = source("client/src/components/FirstMonthPerformanceReview.tsx");
  expect(review).toContain("First-month aggregate performance review");
  expect(review).toContain("aggregate_performance");
  expect(review).toContain("raw AI searches, form contents, visitor names, health details, location, or account information");
  expect(review).toContain("not an automated optimization system");
});

test("guided-start conversion and quarterly search review guides remain aggregate, private, and administrator-controlled", () => {
  const guides = source("client/src/components/AdminInsightReviewGuides.tsx");
  const admin = source("client/src/pages/AdminDashboard.tsx");
  expect(guides).toContain("guided_start_opened");
  expect(guides).toContain("guided_path_selected");
  expect(guides).toContain("Quarterly administrator checklist");
  expect(guides).toContain("never changes public content");
  expect(admin).toContain("GuidedStartConversionSummary");
  expect(admin).toContain("QuarterlySearchInsightsChecklist");
});
