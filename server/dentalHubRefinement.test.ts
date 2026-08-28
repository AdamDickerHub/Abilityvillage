import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Dental and Self-Advocates hub refinements", () => {
  const dentistry = readFileSync(new URL("../client/src/pages/Dentistry.tsx", import.meta.url), "utf8");
  const selfAdvocates = readFileSync(new URL("../client/src/pages/SelfAdvocates.tsx", import.meta.url), "utf8");

  it("puts a sensory-friendly dentist starting point before directory discovery", () => {
    expect(dentistry).toContain('id="sensory-dentist-start-heading"');
    expect(dentistry).toContain("Finding a sensory-friendly dentist");
    expect(dentistry.indexOf("sensory-dentist-start-heading")).toBeLessThan(dentistry.indexOf("HubLocalDiscovery hubName=\"inclusive dental care\""));
    expect(dentistry).toContain("A listing is not a clinical recommendation.");
  });

  it("links New York visitors to source-published sedation and oral-surgery discovery paths", () => {
    expect(dentistry).toContain("Published sedation options");
    expect(dentistry).toContain("Published oral-surgery options");
    expect(dentistry).toContain("Published%20oral-surgery%20or%20extraction%20service");
    expect(dentistry).toContain("Wait times change frequently.");
  });

  it("shows detected-country funding options first and keeps international comparison voluntary", () => {
    expect(dentistry).toContain("const { country: detectedCountry, state: detectedState } = useGeo()");
    expect(dentistry).toContain("localizedFundingOptions");
    expect(dentistry).toContain("Compare international funding options");
    expect(dentistry).toContain("localizedFundingOptions.map");
  });

  it("removes only the Self-Advocates local directory search box", () => {
    expect(selfAdvocates).not.toContain("HubLocalDiscovery");
    expect(selfAdvocates).toContain("Open My Life Plan Organizer");
    expect(selfAdvocates).toContain("The 4 Pillars of Self-Advocacy");
  });
});
