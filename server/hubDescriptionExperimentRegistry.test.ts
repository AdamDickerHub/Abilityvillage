import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { requireCmsScope } from "./cmsPermissions";

describe("homepage hub description metric registry", () => {
  const registry = readFileSync(new URL("../shared/communityHubs.ts", import.meta.url), "utf8");
  const router = readFileSync(new URL("../server/routers/hubDescriptionExperiment.ts", import.meta.url), "utf8");
  const heroNavigation = readFileSync(new URL("../client/src/components/HubHeroTableOfContents.tsx", import.meta.url), "utf8");

  it("accepts every canonical community hub, including History", () => {
    const ids = [...registry.matchAll(/\{ id: "([^"]+)"/g)].map((match) => match[1]);
    expect(ids).toHaveLength(16);
    for (const id of ids) expect(router).toContain(`"${id}"`);
    expect(router).toContain('"history"');
  });

  it("gives every canonical community hub a specific Start Here path and purpose explanation", () => {
    const paths = [...registry.matchAll(/href: "([^"]+)"/g)].map((match) => match[1]);
    expect(paths).toHaveLength(16);
    for (const path of paths) expect(heroNavigation).toContain(`"${path}": [`);
    expect(heroNavigation).toContain("Why use this hub?");
    expect(heroNavigation).toContain("COMMUNITY_HUBS.find");
  });

  it("uses a structured, high-contrast shared hero with keyboard-reachable paths and keeps Housing resources below its hero", () => {
    const pageLayout = readFileSync(new URL("../client/src/components/PageLayout.tsx", import.meta.url), "utf8");
    const housingHub = readFileSync(new URL("../client/src/pages/HousingHub.tsx", import.meta.url), "utf8");
    const pathwaysRouter = readFileSync(new URL("../server/routers/hubPathways.ts", import.meta.url), "utf8");

    expect(pageLayout).toContain("bg-slate-50");
    expect(pageLayout).toContain("text-slate-950");
    expect(pageLayout).not.toContain("opacity: 0.88");
    expect(heroNavigation).toContain('aria-label="Choose a starting path in this hub"');
    expect(heroNavigation).toContain("focus:ring-2");
    expect(heroNavigation).toContain("<details");
    expect(housingHub.indexOf("{/* HERO */}")).toBeLessThan(housingHub.indexOf("<HubProductCollection"));
    expect(housingHub).toContain("border-b border-slate-200 bg-slate-50");
    expect(heroNavigation).toContain("canEdit && hubKey");
    expect(heroNavigation).toContain("updateOrder.mutateAsync");
    expect(heroNavigation).toContain("updateRecommendations.mutateAsync");
    expect(pathwaysRouter).toContain('requireCmsScope(ctx.user, "site_content")');
    expect(pathwaysRouter).toContain("settingKeyFor(input.hubKey)");
    expect(pathwaysRouter).toContain("recommendationSettingKeyFor(input.hubKey)");
  });

  it("keeps the redesigned hero pathway editor available to an authorized administrator", async () => {
    await expect(requireCmsScope({ id: 1, role: "admin", openId: "test-administrator" }, "site_content"))
      .resolves.toMatchObject({ isAdministrator: true, scopes: expect.arrayContaining(["site_content"]) });
  });
});
