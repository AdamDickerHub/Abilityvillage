import { describe, expect, it } from "vitest";
import { buildRouteHead, getRouteMeta } from "./routeMeta";

describe("crawler-visible route metadata", () => {
  it("emits a self-referential canonical and route-specific metadata for priority public pages", () => {
    const head = buildRouteHead("/benefits-guide");
    expect(head).toContain("Disability Benefits Guide | Ability Village");
    expect(head).toContain('rel="canonical" href="https://abilityvillage.com/benefits-guide"');
    expect(head).toContain('property="og:url" content="https://abilityvillage.com/benefits-guide"');
    expect(head).toContain("@AbilityVillage");
  });

  it("keeps supported directory collection pages canonical while noindexing filtered and private views", () => {
    expect(getRouteMeta("/directory?type=Professional").canonicalPath).toBe("/directory?type=Professional");
    expect(getRouteMeta("/directory?type=Professional").noindex).toBeFalsy();
    expect(getRouteMeta("/directory?q=occupational%20therapy").noindex).toBe(true);
    expect(getRouteMeta("/admin/resource-proposals").noindex).toBe(true);
  });

  it("gives condition and article routes readable route-specific titles and their own canonical paths", () => {
    expect(getRouteMeta("/conditions/autism-spectrum-disorder").canonicalPath).toBe("/conditions/autism-spectrum-disorder");
    expect(getRouteMeta("/conditions/autism-spectrum-disorder").title).toContain("Autism Spectrum Disorder");
    expect(getRouteMeta("/blog/iep-meeting-guide").title).toContain("IEP Meeting Guide");
    expect(getRouteMeta("/blog/iep-meeting-guide").type).toBe("article");
  });
});
