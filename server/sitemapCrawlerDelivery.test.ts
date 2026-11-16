import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const sitemap = readFileSync(resolve(process.cwd(), "server/sitemap.ts"), "utf8");

describe("crawler sitemap delivery", () => {
  it("exposes a canonical sitemap index and all public content section maps", () => {
    expect(sitemap).toContain('app.get("/sitemap.xml", indexHandler)');
    expect(sitemap).toContain("<sitemapindex xmlns=");
    expect(sitemap).toContain('path: "/sitemap-pages.xml"');
    expect(sitemap).toContain('path: "/sitemap-conditions.xml"');
    expect(sitemap).toContain('path: "/sitemap-blog.xml"');
    expect(sitemap).toContain('path: "/sitemap-events.xml"');
    expect(sitemap).toContain('path: "/sitemap-directory-professionals.xml"');
    expect(sitemap).toContain('path: "/sitemap-directory-organizations.xml"');
  });

  it("delivers explicit XML content types and a robots sitemap discovery directive", () => {
    expect(sitemap).toContain('"Content-Type", "application/xml; charset=utf-8"');
    expect(sitemap).toContain('"X-Content-Type-Options", "nosniff"');
    expect(sitemap).toContain('app.get("/robots.txt"');
    expect(sitemap).toContain("Sitemap: ${SITE_URL}/sitemap.xml");
  });

  it("keeps private routes out while covering canonical public content groups", () => {
    expect(sitemap).toContain('url: "/privacy"');
    expect(sitemap).toContain('url: "/editorial-standards"');
    expect(sitemap).toContain('WHERE published=true');
    expect(sitemap).toContain("WHERE status='upcoming'");
    expect(sitemap).toContain('async function buildDirectorySitemap()');
    expect(sitemap).not.toContain("status IN ('upcoming','ongoing')");
    expect(sitemap).not.toContain("WHERE type=${typeLabel}");
    expect(sitemap).not.toContain('url: "/admin"');
    expect(sitemap).not.toContain('url: "/account"');
  });
});
