import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

describe("My Life Plan Organizer and expanded local discovery", () => {
  it("keeps My Life Plan browser-local, printable, and explicitly informational", () => {
    const source = read("client/src/pages/MyLifePlanOrganizer.tsx");
    expect(source).toContain("abilityvillage-my-life-plan-v1");
    expect(source).toContain("window.localStorage");
    expect(source).toContain("window.print()");
    expect(source).toContain("not legal, medical, housing, benefits, or service advice");
    expect(source).toContain("My voice and communication");
  });

  it("links the organizer from Self-Advocates and registers its public route", () => {
    expect(read("client/src/pages/SelfAdvocates.tsx")).toContain('href="/tools/my-life-plan"');
    expect(read("client/src/App.tsx")).toContain('path="/tools/my-life-plan"');
  });

  it("extends the reusable country, region, and city directory discovery control to the approved hubs", () => {
    for (const page of ["Parents.tsx", "Caregivers.tsx", "FosterCare.tsx", "Technology.tsx"]) {
      expect(read(`client/src/pages/${page}`)).toContain("HubLocalDiscovery");
    }
    const sharedDiscovery = read("client/src/components/HubLocalDiscovery.tsx");
    expect(sharedDiscovery).toContain('params.set("region", "usa")');
    expect(sharedDiscovery).toContain('params.set("country", country)');
    expect(sharedDiscovery).toContain('params.set("city", city.trim())');
  });
});
