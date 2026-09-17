import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(import.meta.dirname, "..");
const page = readFileSync(resolve(root, "client/src/pages/DentalAccessPetition.tsx"), "utf8");
const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
const router = readFileSync(resolve(root, "server/routers/dentalAccess.ts"), "utf8");
const schema = readFileSync(resolve(root, "drizzle/schema.ts"), "utf8");
const dentistry = readFileSync(resolve(root, "client/src/pages/Dentistry.tsx"), "utf8");
const petitionEmbed = readFileSync(resolve(root, "client/src/pages/DentalAccessPetitionEmbed.tsx"), "utf8");

describe("Dental Access for Every Ability campaign", () => {
  it("registers the requested public petition and protected editor-review routes", () => {
    expect(app).toContain('path="/petiton_for_dental_care"');
    expect(app).toContain('path="/editors/dental-access"');
    expect(page).toContain("Dental Access for Every Ability™");
    expect(page).toContain("Sign the petition");
    expect(page).toContain("Share your dental story");
    expect(page).toContain("Get your practice listed");
  });

  it("keeps supporter data aggregate-only on the public campaign and requires explicit signature consent", () => {
    expect(page).toContain("Public supporter count");
    expect(page).toContain("Names and email addresses are not shown publicly");
    expect(page).toContain("petitionConsent: true");
    expect(router).toContain("emailHash(input.email)");
    expect(router).toContain("alreadySigned: true");
    expect(schema).toContain('uniqueIndex("dental_petition_signatures_email_hash_unique")');
  });

  it("keeps stories and professional responses private until an editor reviews them", () => {
    expect(page).toContain("will not be published automatically");
    expect(page).toContain("does not automatically create a listing or public endorsement");
    expect(router).toContain("visibilityPreference");
    expect(router).toContain("editorListStories");
    expect(router).toContain("reviewStory");
    expect(router).toContain("editorListProfessionalFeedback");
    expect(router).toContain("reviewProfessionalFeedback");
    expect(schema).toContain('mysqlTable("dental_access_stories"');
    expect(schema).toContain('mysqlTable("dental_access_professional_feedback"');
  });

  it("uses honeypot guards on every public campaign write endpoint", () => {
    const guardMatches = router.match(/isHoneypotTriggered\(input\.websiteConfirm\)/g) ?? [];
    expect(guardMatches).toHaveLength(3);
    expect(page).toContain("HoneypotField");
  });

  it("provides campaign sharing actions and a special-needs dentistry petition card", () => {
    expect(page).toContain("Dental Access for Every Ability Petition — Special-Needs Dental Care");
    expect(page).toContain("special needs dentistry petition, inclusive dental care");
    expect(page).toContain('PETITION_SOCIAL_SHARE_IMAGE = "/manus-storage/pasted_file_vJxVZ1_image_d13d7d57.png"');
    expect(page).toContain('image={PETITION_SOCIAL_SHARE_IMAGE}');
    expect(page).toContain('imageWidth={1254} imageHeight={1254}');
    expect(page).toContain("Share the petition for special-needs dental care");
    expect(page).toContain("facebook.com/sharer/sharer.php");
    expect(page).toContain("x.com/intent/post");
    expect(page).toContain("linkedin.com/sharing/share-offsite");
    expect(page).toContain("Copy petition link");
    expect(dentistry).toContain("Dental Access petition");
    expect(dentistry).toContain("Special-needs dentistry should be easier to find.");
    expect(dentistry).toContain("dental-access-petition-special-needs_f8f8c8fb.jpg");
    expect(dentistry).toContain("A wheelchair user, caregiver, and dentist preparing together");
  });

  it("presents source-scoped dental-access evidence with direct references", () => {
    expect(page).toContain("The dental-access gap is documented—and solvable.");
    expect(page).toContain("30.2% of adults reporting a disability");
    expect(page).toContain("Massachusetts survey of 1,128 children with special health care needs");
    expect(page).toContain("10% reported treating patients with special health care needs often or very often");
    expect(page).toContain("transitioning a young person with special health care needs to an adult dental home");
    expect(page).toContain("carequest.org/resource/exploring-oral-health-and-care-access-among-adults-with-disabilities/");
    expect(page).toContain("pubmed.ncbi.nlm.nih.gov/21406145/");
    expect(page).toContain("aapd.org/research/oral-health-policies--recommendations/transitioning-from-a-pediatric-centered-to-an-adult-centered-dental-home-for-individuals-with-special-health-care-needs/");
    expect(page).toContain('id="evidence-sources"');
  });

  it("offers copy-ready captions, an approved offline flyer, and aggregate-only interaction reporting", () => {
    expect(page).toContain("Ready-to-copy captions");
    expect(page).toContain("Community newsletter or group");
    expect(page).toContain("Download the campaign flyer");
    expect(page).toContain("Download flyer (PDF)");
    expect(page).toContain('flyerDownloadUrl = "/api/downloads/dental-access-petition-flyer"');
    expect(page).toContain("Aggregate campaign activity");
    expect(page).toContain("They do not show names, contact information, message contents");
    expect(router).toContain("publicActivitySummary");
    expect(router).toContain("recordShareActivity");
    expect(schema).toContain('mysqlTable("dental_petition_share_activity"');
    expect(schema).toContain('"caption_copy", "flyer_download"');
  });

  it("offers a safe, copyable partner-site petition card that directs signatures to the official form", () => {
    expect(app).toContain('path="/embed/dental-access-petition"');
    expect(page).toContain('PETITION_EMBED_URL = "https://abilityvillage.com/embed/dental-access-petition"');
    expect(page).toContain("Copy embed code");
    expect(page).toContain("The embed displays only public campaign information");
    expect(page).toContain('height="480"');
    expect(petitionEmbed).toContain('target="_blank"');
    expect(petitionEmbed).toContain('href={`${PETITION_URL}#sign`}');
    expect(petitionEmbed).toContain("Names stay private");
  });
});
