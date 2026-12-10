import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { canonicalPath, injectRouteCanonical } from "./_core/vite";

const root = resolve(import.meta.dirname, "..");

describe("crawler-visible canonicalization", () => {
  it("removes query strings, fragments, duplicate slashes, and trailing slashes from canonical paths", () => {
    expect(canonicalPath("/conditions/crohns-disease?source=search#overview"))
      .toBe("https://abilityvillage.com/conditions/crohns-disease");
    expect(canonicalPath("/advocates/international/"))
      .toBe("https://abilityvillage.com/advocates/international");
    expect(canonicalPath("//conditions//celiac-disease"))
      .toBe("https://abilityvillage.com/conditions/celiac-disease");
  });

  it("replaces homepage canonical and Open Graph URLs in the delivered HTML shell", () => {
    const template = readFileSync(resolve(root, "client/index.html"), "utf8");
    const page = injectRouteCanonical(template, "/conditions/bipolar-disorder?ref=search");
    const expected = "https://abilityvillage.com/conditions/bipolar-disorder";
    expect(page.match(/<link rel="canonical" href=/g)).toHaveLength(1);
    expect(page).toContain(`<link rel="canonical" href="${expected}" />`);
    expect(page).toContain(`<meta property="og:url" content="${expected}" />`);
    expect(page).not.toContain('<link rel="canonical" href="https://abilityvillage.com" />');
  });

  it("normalizes absolute and relative SEO component URLs without creating a duplicate origin", () => {
    const seo = readFileSync(resolve(root, "client/src/components/SEO.tsx"), "utf8");
    const condition = readFileSync(resolve(root, "client/src/pages/ConditionDetail.tsx"), "utf8");
    expect(seo).toContain('getCanonicalUrl } from "@shared/canonicalUrl"');
    expect(seo).toContain('const fullUrl = getCanonicalUrl(url, requestUrl)');
    // Condition pages now render their canonical through the shared SEO component.
    expect(condition).toContain('import SEO from "@/components/SEO"');
    expect(condition).toContain("url={`/conditions/${condition.slug}`}");
    expect(condition).not.toContain('document.querySelector(\'link[rel="canonical"]\')');
  });
});
