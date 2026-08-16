import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.resolve(import.meta.dirname, "..");
const read = (relative: string) => fs.readFileSync(path.join(root, relative), "utf8");

describe("Postpartum Support Quick-Start and segmented sitemap discovery", () => {
  const page = read("client/src/pages/womens-health/PostpartumSupport.tsx");
  const app = read("client/src/App.tsx");
  const sitemap = read("server/sitemap.ts");
  const healthHubs = read("client/src/pages/HealthHubs.tsx");
  const parents = read("client/src/pages/Parents.tsx");
  const parentLibrary = read("client/src/pages/ParentResourceLibrary.tsx");

  it("registers the public printable resource and provides safe, official support boundaries", () => {
    expect(app).toContain('path="/womens-health/postpartum-support"');
    expect(page).toContain("National Maternal Mental Health Hotline");
    expect(page).toContain("1-833-TLC-MAMA (1-833-852-6262)");
    expect(page).toContain("call or text 988");
    expect(page).toContain("cannot tell you what you are experiencing, diagnose a condition");
    expect(page).toContain("window.print()");
    expect(page).toContain("@media print");
  });

  it("is discoverable from approved health, parent, and library pathways", () => {
    expect(healthHubs).toContain("PostpartumSupportCta");
    expect(parents).toContain("PostpartumSupportCta");
    expect(parentLibrary).toContain('title: "Postpartum Support Quick-Start"');
    expect(parentLibrary).toContain('href: "/womens-health/postpartum-support"');
  });

  it("exposes a Search Console sitemap index with separate canonical content sets", () => {
    for (const path of ["/sitemap-general.xml", "/sitemap-hubs-guides.xml", "/sitemap-conditions.xml", "/sitemap-professionals.xml", "/sitemap-organizations.xml", "/sitemap-content.xml"]) {
      expect(sitemap).toContain(`"${path}"`);
    }
    expect(sitemap).toContain('url: "/womens-health/postpartum-support", priority: "0.9"');
    expect(sitemap).toContain('url: "/directory?type=Professional"');
    expect(sitemap).toContain('url: "/directory?type=Organization"');
    expect(sitemap).toContain("Sitemap: ${SITE_URL}/sitemap.xml");
  });

  it("keeps individual listing records out of the sitemap until canonical detail pages exist", () => {
    expect(sitemap).not.toContain("directoryListings");
    expect(sitemap).toContain("professionalCollectionPages");
    expect(sitemap).toContain("organizationCollectionPages");
  });
});
