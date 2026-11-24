import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";
import { CLIENT_STATIC_ROUTES } from "../shared/clientRouteRegistry";
import { accessibilityBase, accessibilityContext, chromiumOptions, openAccessibilityPage, scanAccessibility, ACCESSIBILITY_SMOKE_ROUTES } from "../server/accessibilityScan";

const args = process.argv.slice(2);
const value = (name: string, fallback: string) => args.find(arg => arg.startsWith(name + "="))?.slice(name.length + 1) || fallback;
const base = accessibilityBase();
const widths = value("--widths", "1280").split(",").map(Number);
const full = args.includes("--all-public");
const requestedConcurrency = Number(value("--concurrency", "2"));
const concurrency = Math.max(1, Math.min(3, requestedConcurrency));
const output = path.resolve(value("--output", "test-results/accessibility/audit"));
const limit = Number(value("--limit", "10000"));
const explicitRoutes = value("--routes", "").split(",").filter(Boolean);
if (!widths.length || widths.some(width => !Number.isInteger(width) || width < 240 || width > 3840) || !Number.isInteger(requestedConcurrency) || requestedConcurrency < 1 || !Number.isInteger(limit) || limit < 1 || explicitRoutes.some(route => !route.startsWith("/") || route.startsWith("//"))) throw new Error("Use integer widths 240–3840, positive integer concurrency/limit, and same-site /paths.");
const paths = (explicitRoutes.length ? explicitRoutes : full ? CLIENT_STATIC_ROUTES.filter(route => !/^\/(?:admin|account|dashboard|editors?|login|signup|auth|oauth|unsubscribe|checkout|payment|share-your-story\/withdraw)(?:\/|$)/.test(route)) : ACCESSIBILITY_SMOKE_ROUTES).slice(0, limit);
const tasks = paths.flatMap(route => widths.map(width => ({ route, width })));
fs.mkdirSync(output, { recursive: true });
const browser = await chromium.launch(chromiumOptions);
let cursor = 0, done = 0;
const results: any[] = [];
try {
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (cursor < tasks.length) {
      const index = cursor++, task = tasks[index];
      const context = await accessibilityContext(browser, task.width);
      const page = await context.newPage();
      const errors: string[] = [];
      page.on("pageerror", error => errors.push(error.message));
      try {
        const status = await openAccessibilityPage(page, base, task.route);
        const scan = await scanAccessibility(page);
        const result = { ...task, status, actualPath: new URL(page.url()).pathname, title: await page.title(), ...scan, errors };
        results[index] = result;
        fs.writeFileSync(path.join(output, `${index.toString().padStart(4, "0")}.json`), JSON.stringify(result, null, 2) + "\n");
        console.log(`[${++done}/${tasks.length}] ${task.width}px ${task.route}: ${scan.violations.reduce((count, item) => count + item.nodes.length, 0)} violations; ${scan.incomplete.reduce((count, item) => count + item.nodes.length, 0)} manual-review nodes`);
      } catch (error) {
        results[index] = { ...task, error: String(error), errors };
        console.error(`[${++done}/${tasks.length}] ${task.width}px ${task.route}: SCAN ERROR ${error}`);
      } finally { await context.close(); }
    }
  }));
} finally { await browser.close(); }
fs.writeFileSync(path.join(output, "results.json"), JSON.stringify({ base, scannedAt: new Date().toISOString(), rules: "Form names, visible-name matching, and text contrast; no blanket exclusions", results }, null, 2) + "\n");
const total = results.reduce((n, r) => n + (r.violations || []).reduce((m: number, v: any) => m + v.nodes.length, 0), 0);
const failed = results.filter(r => r.error || r.status !== 200 || r.errors.length);
const lines = ["# Ability Village automated accessibility audit", "", `Scanned ${results.length} page/viewport cases at ${base}. Found ${total} confirmed rule-node violations and ${failed.length} scan/navigation/runtime errors. This is automated evidence, not a full WCAG compliance assessment. Inconclusive contrast results require manual review. Private authenticated interfaces are not represented by anonymous scans.`, "", "All writes/submissions, geolocation and analytics were blocked; browser state was isolated.", ""];
for (const result of results) {
  if (result.error || result.violations?.length || result.errors.length) {
    lines.push(`## ${result.route} — ${result.width}px`, "");
    if (result.error) lines.push(`Scan error: ${result.error}`, "");
    for (const item of result.violations || []) for (const node of item.nodes) lines.push(`- **${item.rule}**: \`${JSON.stringify(node.target)}\` — ${node.message.replace(/\n/g, " ")}`, "");
    for (const error of result.errors) lines.push(`Runtime error: ${error}`, "");
  }
}
lines.push("## Scanner documentation", "", "- https://playwright.dev/docs/accessibility-testing", "- https://dequeuniversity.com/rules/axe/4.8/color-contrast", "");
fs.writeFileSync(path.join(output, "report.md"), lines.join("\n"));
console.log(`Finished: ${total} violations; ${failed.length} scan errors. Report: ${output}/report.md`);
if (!args.includes("--report-only") && (total || failed.length)) process.exitCode = 1;
