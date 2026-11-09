import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

describe("caregiver and foster transition planning tools", () => {
  it("keeps the caregiver respite plan browser-local, printable, and non-diagnostic", () => {
    const source = read("client/src/pages/CaregiverRespitePlanner.tsx");
    expect(source).toContain("abilityvillage-caregiver-respite-plan-v1");
    expect(source).toContain("window.localStorage");
    expect(source).toContain("window.print()");
    expect(source).toContain("does not diagnose burnout");
    expect(source).toContain("respite or benefits");
  });

  it("keeps the Foster Care transition planner browser-local, printable, and informational", () => {
    const source = read("client/src/pages/FosterCareTransitionPlanner.tsx");
    expect(source).toContain("abilityvillage-foster-care-transition-plan-v1");
    expect(source).toContain("window.localStorage");
    expect(source).toContain("window.print()");
    expect(source).toContain("does not determine eligibility");
    expect(source).toContain("Life After Foster Care Plan");
  });

  it("registers the tools and connects them from the requested hubs", () => {
    const app = read("client/src/App.tsx");
    expect(app).toContain('path="/tools/caregiver-respite-planner"');
    expect(app).toContain('path="/tools/foster-care-transition-plan"');
    expect(read("client/src/pages/Parents.tsx")).toContain('href="/tools/caregiver-respite-planner"');
    expect(read("client/src/pages/Caregivers.tsx")).toContain("<CaregiverQuickActions");
    expect(read("client/src/components/CaregiverQuickActions.tsx")).toContain('href: "/tools/caregiver-respite-planner"');
    expect(read("client/src/pages/FosterCare.tsx")).toContain('href: "/tools/foster-care-transition-plan"');
  });

  it("extends reusable country-first discovery to Advocates, Volunteers, and Medical Tourism", () => {
    for (const page of ["Advocates.tsx", "Volunteers.tsx", "MedicalTourism.tsx"]) {
      const source = read(`client/src/pages/${page}`);
      expect(source).toContain('import HubLocalDiscovery from "@/components/HubLocalDiscovery"');
      expect(source).toContain("<HubLocalDiscovery");
    }
  });
});
