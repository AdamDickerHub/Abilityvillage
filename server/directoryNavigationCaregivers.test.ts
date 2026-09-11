import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Ability Village directory navigation and caregiver resources", () => {
  const home = readFileSync(new URL("../client/src/pages/Home.tsx", import.meta.url), "utf8");
  const directory = readFileSync(new URL("../client/src/pages/Directory.tsx", import.meta.url), "utf8");
  const caregivers = readFileSync(new URL("../client/src/pages/Caregivers.tsx", import.meta.url), "utf8");

  it("adds the branded three-step Start Here path and direct directory-purpose explanation", () => {
    expect(home).toContain("Ability Village Start Here");
    expect(home).toContain("Find a condition");
    expect(home).toContain("Find professionals");
    expect(home).toContain("Explore resources");
    expect(home).toContain('href="/conditions"');
    expect(home).toContain('href="/directory"');
    expect(home).toContain('href="/resources"');
    expect(home).toContain("Why use this directory?");
    expect(home).toContain('href="/directory#why-use-this-directory"');
    expect(directory).toContain('id="why-use-this-directory"');
    expect(directory).toContain("Your country, state or province, and city selections are authoritative.");
    expect(directory).toContain("not streets or location labels");
  });

  it("adds direct caregiver-support sources without presenting eligibility as individualized advice", () => {
    expect(caregivers).toContain("Eldercare Locator");
    expect(caregivers).toContain("National Family Caregiver Support Program");
    expect(caregivers).toContain("VA Caregiver Support Program");
    expect(caregivers).toContain("Canadian Centre for Caregiving Excellence");
    expect(caregivers).toContain("Carers Trust — Local Carer Services");
    expect(caregivers).toContain("Carer Gateway");
    expect(caregivers).toContain("https://eldercare.acl.gov/");
    expect(caregivers).toContain("https://www.caregiver.va.gov/");
    expect(caregivers).toContain("https://www.carergateway.gov.au/");
  });
});
