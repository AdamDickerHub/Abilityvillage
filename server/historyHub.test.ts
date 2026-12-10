import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(import.meta.dirname, "..");

describe("child-friendly History Resource Hub", () => {
  it("promotes the History Resource Hub into the canonical community-hub architecture", () => {
    const historyHub = readFileSync(resolve(root, "client/src/pages/HistoryHub.tsx"), "utf8");
    const registry = readFileSync(resolve(root, "shared/communityHubs.ts"), "utf8");
    expect(historyHub).toContain('title="History Resource Hub"');
    expect(historyHub).toContain('href="/history/what-was-9-11"');
    expect(historyHub).toContain('section="community"');
    expect(historyHub).toContain('breadcrumb={[{ label: "History Resource Hub", href: "/history" }]}');
    expect(registry).toContain('href: "/history"');
  });

  it("shows visible history-learning book covers after the introductory learning content", () => {
    const historyHub = readFileSync(resolve(root, "client/src/pages/HistoryHub.tsx"), "utf8");
    expect(historyHub).toContain('id="history-books"');
    expect(historyHub).toContain("story-of-the-world-cover_1a850f82.jpg");
    expect(historyHub).toContain("history-smashers-underground-railroad-cover_32edef41.jpg");
    expect(historyHub).toContain("history-smashers-mayflower-cover_b7c27fee.jpg");
    expect(historyHub.indexOf('id="history-books"')).toBeGreaterThan(historyHub.indexOf('id="start-here"'));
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
    const registry = readFileSync(resolve(root, "shared/communityHubs.ts"), "utf8");
    const sitemap = readFileSync(resolve(root, "server/sitemap.ts"), "utf8");
    expect(app).toContain('path="/history" component={HistoryHub}');
    expect(app).toContain('path="/history/what-was-9-11" component={History911}');
    // Resources now sends visitors to the hub directory rather than listing each hub itself.
    expect(resources).toContain('<Link href="/hubs"');
    expect(resources).toContain("Explore by Hub");
    // Hub roots enter the sitemap through the community-hub registry; the lesson is listed directly.
    expect(registry).toContain('href: "/history"');
    expect(sitemap).toContain('...COMMUNITY_HUB_REGISTRY.map(({ href }) => ({ url: href, priority: "0.8"');
    expect(sitemap).toContain('{ url: "/history/what-was-9-11", priority: "0.7"');
  });
});
