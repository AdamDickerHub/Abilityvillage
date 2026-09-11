import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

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
});
