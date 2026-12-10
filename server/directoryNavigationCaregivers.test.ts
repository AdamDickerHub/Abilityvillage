import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Ability Village directory navigation and caregiver resources", () => {
  const home = readFileSync(new URL("../client/src/pages/Home.tsx", import.meta.url), "utf8");
  const directory = readFileSync(new URL("../client/src/pages/Directory.tsx", import.meta.url), "utf8");
  const caregivers = readFileSync(new URL("../client/src/pages/Caregivers.tsx", import.meta.url), "utf8");
  const navigation = readFileSync(new URL("../client/src/components/MainNavigation.tsx", import.meta.url), "utf8");
  const signIn = readFileSync(new URL("../client/src/components/ProtectedDownloadButton.tsx", import.meta.url), "utf8");

  it("keeps condition, directory, and resource paths on the redesigned home page and the directory-purpose explanation", () => {
    // The redesigned home page replaced the old Start Here block with a hub grid,
    // a directory search, and condition guides.
    expect(home).toContain('href="/conditions"');
    expect(home).toContain('href="/directory"');
    expect(home).toContain('href: "/resources"');
    expect(home).toContain("Find professionals and organizations");
    expect(home).toContain("Condition guides");
    expect(directory).toContain('id="why-use-this-directory"');
    expect(directory).toContain("Your country, state or province, and city selections are authoritative.");
    expect(directory).toContain("not streets or location labels");
  });

  it("puts the hub grid and crisis link above the fold and explains the guest account path", () => {
    expect(home).toContain("ORDERED_HUBS.map");
    expect(home.indexOf('href="/crisis-support"')).toBeLessThan(home.indexOf('role="search"'));
    expect(home.indexOf('role="search"')).toBeLessThan(home.indexOf("ORDERED_HUBS.map"));
    expect(navigation).toContain("Sign in");
    expect(signIn).toContain("Ability Village does not issue a separate site password");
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
