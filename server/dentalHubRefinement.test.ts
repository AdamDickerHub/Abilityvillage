import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Dental and Self-Advocates hub refinements", () => {
  const dentistry = readFileSync(new URL("../client/src/pages/Dentistry.tsx", import.meta.url), "utf8");
  const selfAdvocates = readFileSync(new URL("../client/src/pages/SelfAdvocates.tsx", import.meta.url), "utf8");

  it("puts a sensory-friendly dentist starting point before directory discovery", () => {
    expect(dentistry).toContain('id="sensory-dentist-start-heading"');
    expect(dentistry).toContain("Finding a sensory-friendly dentist");
    expect(dentistry.indexOf("sensory-dentist-start-heading")).toBeLessThan(dentistry.indexOf("HubLocalDiscovery hubName=\"dental care\""));
    expect(dentistry).toContain("Approval for inclusion is not clinical verification.");
  });

  it("keeps New York discovery in the approved workbook and retains the sedation guide without unsupported oral-surgery claims", () => {
    expect(dentistry).toContain("Directory-reported sedation options");
    expect(dentistry).toContain('href={`${NEW_YORK_DENTIST_DIRECTORY_HREF}?sedation=yes`}');
    expect(dentistry).toContain("NY_DENTAL_WORKBOOK_PATH");
    expect(dentistry).toContain("nyDentalWorkbookOnly");
    expect(dentistry).not.toContain("Published%20oral-surgery%20or%20extraction%20service");
    expect(dentistry).toContain("Wait times change frequently.");
  });

  it("adds the Open Dental Chair family pathway without presenting it as a clinical recommendation or provider certification", () => {
    expect(dentistry).toContain('id="open-dental-chair-pathway"');
    expect(dentistry).toContain("Open the Dental Chair family access pathway");
    expect(dentistry).toContain("Plan the visit around the person—not just the procedure");
    expect(dentistry).toContain("not a provider certification or a clinical recommendation");
    expect(dentistry).toContain("Share what helps before the appointment");
    expect(dentistry).toContain("Agree on a predictable visit plan");
    expect(dentistry).toContain("Ask about fit, scope, and the next referral");
    expect(dentistry).toContain("www.aapd.org/research/oral-health-policies--recommendations/management-of-dental-patients-with-special-health-care-needs");
    expect(dentistry).toContain("www.nidcr.nih.gov/health-info/developmental-disabilities");
  });

  it("provides concise accessible tooltip examples for common accommodation conversations", () => {
    expect(dentistry).toContain('from "@/components/ui/tooltip"');
    expect(dentistry).toContain("const ACCOMMODATION_EXAMPLES");
    expect(dentistry).toContain("Common accommodation examples");
    expect(dentistry).toContain("Quieter arrival");
    expect(dentistry).toContain("Sensory changes");
    expect(dentistry).toContain("Communication & choice");
    expect(dentistry).toContain("Break or stop plan");
    expect(dentistry).toContain("TooltipTrigger asChild");
    expect(dentistry).toContain('aria-label={`${label}: show example`}');
    expect(dentistry).toContain("not services every practice can provide");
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
    // The old "4 Pillars" block was replaced by the adult-led learning path; the rest of the hub remains.
    expect(selfAdvocates).toContain("What do you need today?");
    expect(selfAdvocates).toContain("<SelfAdvocacyLearningEntry />");
  });
});
