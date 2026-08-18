import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

describe("independent living and featured hub resources", () => {
  it("keeps the independent-living worksheet browser-local, printable, and informational", () => {
    const source = read("client/src/pages/IndependentLivingPlanner.tsx");
    expect(source).toContain("abilityvillage-independent-living-plan-v1");
    expect(source).toContain("window.localStorage");
    expect(source).toContain("window.print()");
    expect(source).toContain("does not determine eligibility");
    expect(source).toContain("Independent Living: Work & Home Plan");
  });

  it("registers and links the independent-living worksheet from Self-Advocates", () => {
    expect(read("client/src/App.tsx")).toContain('path="/tools/independent-living-plan"');
    expect(read("client/src/pages/SelfAdvocates.tsx")).toContain('href="/tools/independent-living-plan"');
  });

  it("extends reusable country-first discovery to the Men’s Health and Women’s Health hubs", () => {
    const source = read("client/src/pages/HealthHubs.tsx");
    expect(source).toContain('import HubLocalDiscovery from "@/components/HubLocalDiscovery"');
    expect(source).toContain("mens health disability accessible care");
    expect(source).toContain("womens health disability accessible care");
  });

  it("provides safe defaults and secure editor-controlled featured cards for all canonical hubs", () => {
    const defaults = read("shared/hubFeaturedResources.ts");
    const registry = read("shared/communityHubs.ts");
    const router = read("server/routers/hubPathways.ts");
    const editor = read("client/src/pages/EditorHubPathways.tsx");
    const layout = read("client/src/components/PageLayout.tsx");
    const registeredHubCount = (registry.match(/href: "\//g) ?? []).length;
    const defaultHubCount = (defaults.match(/^  "\//gm) ?? []).length;
    expect(registeredHubCount).toBe(15);
    expect(defaultHubCount).toBe(registeredHubCount);
    expect(router).toContain("getFeaturedResource: publicProcedure");
    expect(router).toContain("updateFeaturedResource: protectedProcedure");
    expect(router).toContain('requireCmsScope(ctx.user, "site_content")');
    expect(editor).toContain("FEATURED_HUBS = COMMUNITY_HUB_REGISTRY");
    expect(editor).toContain("Save featured resource");
    expect(layout).toContain("<HubFeaturedResource hubKey={breadcrumb[0].href}");
  });
});
