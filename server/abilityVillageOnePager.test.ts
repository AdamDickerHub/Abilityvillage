import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { COMMUNITY_HUB_COUNT, COMMUNITY_HUB_REGISTRY } from "../shared/communityHubs";
import { injectRouteCanonical } from "./_core/vite";

const root = process.cwd();
const page = readFileSync(resolve(root, "client/src/pages/AbilityVillageOnePager.tsx"), "utf8");
const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
const footer = readFileSync(resolve(root, "client/src/components/Footer.tsx"), "utf8");
const template = readFileSync(resolve(root, "client/index.html"), "utf8");

describe("Ability Village one-page overview", () => {
  it("uses the canonical hub registry and presents every Resource Hub without a duplicate hand-maintained list", () => {
    expect(page).toContain('COMMUNITY_HUB_REGISTRY');
    expect(page).toContain('COMMUNITY_HUB_COUNT');
    expect(COMMUNITY_HUB_REGISTRY).toHaveLength(COMMUNITY_HUB_COUNT);
    expect(COMMUNITY_HUB_REGISTRY).toHaveLength(16);

    for (const hub of COMMUNITY_HUB_REGISTRY) {
      expect(page).not.toContain(`label: "${hub.label}"`);
    }
  });

  it("keeps practical starting, directory, resource, contact, and fact-sheet pathways visible", () => {
    for (const path of [
      "/start-with-your-situation",
      "/directory",
      "/resources",
      "/contact",
      "/about/fact-sheet",
    ]) {
      expect(page).toContain(`\"${path}\"`);
    }
    expect(page).toContain("Print / save as PDF");
    expect(page).toContain("One community. Many needs. A clearer path forward.");
  });

  it("registers an accessible public route and makes it discoverable from the footer", () => {
    expect(app).toContain('import AbilityVillageOnePager from "./pages/AbilityVillageOnePager"');
    expect(app).toContain('<Route path="/about/one-pager" component={AbilityVillageOnePager} />');
    expect(footer).toContain('["Ability Village Overview", "/about/one-pager"]');
  });

  it("delivers overview-specific crawler metadata before client-side rendering", () => {
    const document = injectRouteCanonical(template, "/about/one-pager?utm_source=partner");
    expect(document).toContain("Ability Village Overview — A Clearer Path to Support");
    expect(document).toContain("Resource Hubs, a searchable directory, practical guides");
    expect(document).toContain('<link rel="canonical" href="https://abilityvillage.com/about/one-pager" />');
    expect(document).toContain('<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />');
  });
});
