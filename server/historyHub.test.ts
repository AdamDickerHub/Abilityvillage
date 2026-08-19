import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(import.meta.dirname, "..");

describe("child-friendly History Hub", () => {
  it("keeps the History Hub separate from the canonical community-hub architecture", () => {
    const historyHub = readFileSync(resolve(root, "client/src/pages/HistoryHub.tsx"), "utf8");
    const registry = readFileSync(resolve(root, "shared/communityHubs.ts"), "utf8");
    expect(historyHub).toContain('title="History Hub"');
    expect(historyHub).toContain('href="/history/what-was-9-11"');
    expect(registry).not.toContain('href: "/history"');
  });

  it("uses supportive, non-graphic and non-discriminatory 9/11 learning framing", () => {
    const lesson = readFileSync(resolve(root, "client/src/pages/History911.tsx"), "utf8");
    expect(lesson).toContain("without graphic details");
    expect(lesson).toContain("It is unfair and historically wrong to blame Muslims");
    expect(lesson).toContain('id="grown-ups"');
    expect(lesson).toContain("Ages 5–7");
    expect(lesson).toContain("trusted adult");
  });

  it("registers both public routes and exposes the hub through Resources and the sitemap", () => {
    const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
    const resources = readFileSync(resolve(root, "client/src/pages/Resources.tsx"), "utf8");
    const sitemap = readFileSync(resolve(root, "server/sitemap.ts"), "utf8");
    expect(app).toContain('path="/history" component={HistoryHub}');
    expect(app).toContain('path="/history/what-was-9-11" component={History911}');
    expect(resources).toContain('title: "History Hub"');
    expect(sitemap).toContain('{ url: "/history", priority: "0.7"');
    expect(sitemap).toContain('{ url: "/history/what-was-9-11", priority: "0.7"');
  });
});
