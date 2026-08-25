import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const viteDelivery = readFileSync(resolve(process.cwd(), "server/_core/vite.ts"), "utf8");
const baseDocument = readFileSync(resolve(process.cwd(), "client/index.html"), "utf8");
const shopPage = readFileSync(resolve(process.cwd(), "client/src/pages/Merchandise.tsx"), "utf8");
const seo = readFileSync(resolve(process.cwd(), "client/src/components/SEO.tsx"), "utf8");

describe("crawler-visible page preview images", () => {
  it("provides a compact branded fallback image in the base document and client SEO helper", () => {
    expect(baseDocument).toContain('ability-village-link-preview_aa85d366.jpg');
    expect(baseDocument).toContain('property="og:image:alt"');
    expect(baseDocument).toContain('name="twitter:image:alt"');
    expect(seo).toContain('ability-village-link-preview_aa85d366.jpg');
  });

  it("uses a dedicated product image for crawler-visible shop previews", () => {
    expect(shopPage).toContain('ability-village-shop-preview_92b590c7.jpg');
    expect(viteDelivery).toContain('ability-village-shop-preview_92b590c7.jpg');
    expect(viteDelivery).toContain('path === "/shop"');
    expect(viteDelivery).toContain('Wear the Message — Ability Village Shirts');
  });

  it("rewrites title, description, Open Graph, Twitter, image, and canonical tags before application delivery", () => {
    for (const selector of [
      'meta property="og:title"',
      'meta property="og:description"',
      'meta property="og:image"',
      'meta name="twitter:title"',
      'meta name="twitter:description"',
      'meta name="twitter:image"',
      'link rel="canonical"',
    ]) {
      expect(viteDelivery).toContain(selector);
    }
  });
});
