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

test("admin triage remains individual and pending-first rather than adding bulk publication", () => {
  const moderation = source("client/src/pages/AdminMigrationSubmissions.tsx");
  expect(moderation).toContain("const [pendingOnly, setPendingOnly] = useState(true)");
  expect(moderation).toContain("Pending first");
  expect(moderation).toContain("Every decision remains individual.");
  expect(moderation).not.toContain("Bulk approve");
  expect(moderation).not.toContain("bulkPublish");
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
