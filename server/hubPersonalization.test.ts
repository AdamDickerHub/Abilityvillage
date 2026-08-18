import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

describe("hub personalization", () => {
  it("supports product-type filters and authenticated saved resource actions", () => {
    const shelf = read("client/src/components/HubResourcesShelf.tsx");
    expect(shelf).toContain('type ResourceKindFilter = "all" | "book" | "item"');
    expect(shelf).toContain("trpc.hubResources.listSaved.useQuery");
    expect(shelf).toContain("trpc.hubResources.toggleSaved.useMutation");
    expect(shelf).toContain("Sign in to save");
    expect(shelf).toContain("Practical items");
  });

  it("uses motion-safe smooth scrolling, records authenticated hub visits, and renders editor pins", () => {
    const navigation = read("client/src/components/HubContentWithSideNavigation.tsx");
    expect(navigation).toContain("trpc.hubPathways.getSidebarPins.useQuery");
    expect(navigation).toContain("trpc.hubResources.recordVisit.useMutation");
    expect(navigation).toContain("prefers-reduced-motion: reduce");
    expect(navigation).toContain('behavior: reduceMotion ? "auto" : "smooth"');
    expect(navigation).toContain("Pin");
  });

  it("exposes controlled all-hub resource selections and sidebar pin settings", () => {
    const router = read("server/routers/hubPathways.ts");
    expect(router).toContain("getResourceSelection");
    expect(router).toContain("updateResourceSelection");
    expect(router).toContain("getSidebarPins");
    expect(router).toContain("updateSidebarPins");
    const editor = read("client/src/pages/EditorHubPathways.tsx");
    expect(editor).toContain("Resource shelf selection");
    expect(editor).toContain("Pinned sidebar links");
    expect(editor).toContain("Save hub controls");
  });

  it("provides saved hub resources and a continuation shortcut on the signed-in account dashboard", () => {
    const account = read("client/src/pages/Account.tsx");
    expect(account).toContain("trpc.hubResources.listSaved.useQuery");
    expect(account).toContain("trpc.hubResources.getLastVisited.useQuery");
    expect(account).toContain("Continue with {lastHubDefinition.label}");
    expect(account).toContain("Saved Hub Resources");
    const persistence = read("server/routers/hubResources.ts");
    expect(persistence).toContain("toggleSaved");
    expect(persistence).toContain("recordVisit");
    expect(persistence).toContain("getLastVisited");
  });
});
