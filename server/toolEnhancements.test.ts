import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const projectFile = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

describe("therapist checklist enhancements", () => {
  const checklist = projectFile("client/src/pages/education/TherapistQuestionsChecklist.tsx");

  it("covers physical therapy, decision ratings, answer notes, and answer-quality guidance", () => {
    expect(checklist).toContain('category: "Physical Therapy (PT)"');
    expect(checklist).toContain("What does your evaluation look like");
    expect(checklist).toContain("How will we know when therapy is complete");
    expect(checklist).toContain("What happens if our therapist leaves");
    expect(checklist).toContain("Do you offer services in our preferred language");
    expect(checklist).toContain("Listen for:");
    expect(checklist).toContain("How did that answer feel?");
    expect(checklist).toContain("What did the provider say?");
  });

  it("shares only a blank checklist link and never serializes local private notes", () => {
    expect(checklist).toContain("Copy blank checklist link");
    expect(checklist).toContain("the copied link opens a blank checklist");
    expect(checklist).not.toContain("?cmp=${payload}");
    expect(checklist).not.toContain("btoa(encodeURIComponent(JSON.stringify(therapists)))");
  });

  it("offers a separate structured export page rather than exposing saved comparison data in a link", () => {
    const exportPage = projectFile("client/src/pages/education/TherapistComparisonExport.tsx");
    expect(checklist).toContain("Export structured PDF");
    expect(checklist).toContain("/education/therapist-questions-checklist/export");
    expect(exportPage).toContain("Private browser data");
    expect(exportPage).toContain("Download PDF / Print");
    expect(exportPage).toContain("window.print()");
  });

  it("gates therapist comparison email sharing behind a visible privacy confirmation", () => {
    const emailRouter = projectFile("server/routers/therapistComparison.ts");
    const exportPage = projectFile("client/src/pages/education/TherapistComparisonExport.tsx");
    expect(emailRouter).toContain("privacyConfirmed: z.literal(true)");
    expect(emailRouter).toContain("Choose at least one section to include.");
    expect(emailRouter).toContain("Please treat it as confidential");
    expect(exportPage).toContain("I confirm that I have permission to email the selected private information");
    expect(exportPage).toContain("Only the sections you selected were included.");
  });
});

describe("Speech Progress Tracker enhancements", () => {
  const landing = projectFile("client/src/pages/tools/SpeechTrackerLanding.tsx");
  const preview = projectFile("client/src/components/speech/SpeechTrackerPreview.tsx");
  const audioRouter = projectFile("server/routers/speechAudio.ts");
  const audioPanel = projectFile("client/src/components/speech/AudioUploadPanel.tsx");
  const dashboard = projectFile("client/src/pages/tools/SpeechTrackerDashboard.tsx");
  const account = projectFile("client/src/pages/Account.tsx");
  const privacyGuide = projectFile("client/src/pages/tools/SpeechTrackerAudioPrivacy.tsx");
  const consentAcknowledgment = projectFile("client/src/pages/tools/SpeechTrackerConsentAcknowledgment.tsx");
  const personHub = projectFile("client/src/pages/tools/SpeechTrackerPersonHub.tsx");

  it("centers primary onboarding on an all-ages, AAC-inclusive four-step cycle", () => {
    expect(landing).toContain("children, teens, and adults");
    expect(landing).toContain("AAC selections, signs, picture messages, gestures");
    expect(landing).toContain("Four gentle steps for noticing progress");
    expect(landing).toContain("Use the Questions to Ask a Therapist Checklist");
    expect(landing).toContain('<SpeechTrackerPreview />');
    expect(preview).toContain('role="img"');
    expect(preview).toContain("They do not include real people or records.");
  });

  it("uses descriptive calls to action and accessible heading color", () => {
    expect(landing).toContain("Create a free Speech Progress Tracker account");
    expect(landing).toContain("See how the Speech Progress Tracker works");
    expect(landing).toContain('color: "oklch(0.45 0.16 55)"');
    expect(landing).not.toMatch(/\b(favourite|practise|analysed|labelled)\b/i);
  });

  it("requires consent and provides a protected in-tool recording removal path", () => {
    expect(audioPanel).toContain("permission when they can give it");
    expect(audioPanel).toContain("can remove the recording and its analysis");
    expect(audioRouter).toContain("deleteRecording: protectedProcedure");
    expect(audioRouter).toContain('access !== "primary" && access !== "caregiver"');
    expect(audioRouter).toContain("Only a primary caregiver or editing caregiver can remove a recording.");
  });

  it("shows a one-time first-visit tracker prompt without regressing the detailed-guide dismissal", () => {
    expect(dashboard).toContain("av-first-tracker-visit:${user.id}");
    expect(dashboard).toContain("Create first profile");
    expect(dashboard).toContain("dismissFirstTrackerPrompt(); setCreateOpen(true);");
    expect(dashboard).toContain('localStorage.getItem("spt-guide-dismissed") !== "1"');
    expect(dashboard).toContain("guideOpen && !firstTrackerPromptOpen");
    expect(account).toContain("av-first-sign-in-onboarding:${user.id}");
    expect(account).toContain("Start Speech Progress Tracker");
  });

  it("documents consent, retention, removal, and sharing choices in a linked caregiver privacy guide", () => {
    expect(landing).toContain("Read the Audio Records & Privacy Guide");
    expect(audioPanel).toContain("Read the Audio Records & Privacy Guide");
    expect(privacyGuide).toContain("There is currently no automatic fixed retention window.");
    expect(privacyGuide).toContain("A primary or editing caregiver can remove a recording");
    expect(privacyGuide).toContain("Shared tracker views are read-only, time-limited, and can be revoked");
    expect(privacyGuide).toContain("AAC selections, signs, picture messages, gestures");
  });

  it("offers a printable optional acknowledgment and links it from recording-related surfaces", () => {
    expect(audioPanel).toContain("Print optional consent acknowledgment");
    expect(privacyGuide).toContain("Print optional consent acknowledgment");
    expect(consentAcknowledgment).toContain("It is not a requirement to use the Speech Progress Tracker");
    expect(consentAcknowledgment).toContain("This optional form is prepared in your browser");
    expect(consentAcknowledgment).toContain("window.print()");
  });

  it("prompts primary caregivers to review expiring shared access and provides renew or revoke choices", () => {
    expect(personHub).toContain("Review access:");
    expect(personHub).toContain("Review access before this link expires");
    expect(personHub).toContain("Renew for 30 days");
    expect(personHub).toContain("Revoke access");
    expect(personHub).toContain("share-access-management");
  });
});

describe("Veterans crisis situations guide", () => {
  const guide = projectFile("client/src/pages/veterans/VeteransCrisisSituations.tsx");
  const veteransHub = projectFile("client/src/pages/Veterans.tsx");
  // Hub navigation now comes from the Veterans hub-website header (stacked under
  // the main navigation), whose urgent-help link points at this guide.
  const header = projectFile("client/src/components/HubWebsiteHeader.tsx");
  const hubWebsiteContent = projectFile("shared/hubWebsiteContent.ts");

  it("uses clear emergency escalation, official Veteran support routes, and a print-ready fifty-situation structure", () => {
    expect(guide).toContain("If there is immediate danger, call 911");
    expect(guide).toContain("988 then press 1");
    expect(guide).toContain("877-424-3838");
    expect(guide).toContain("text 838255");
    expect(guide).toContain("window.print()");
    expect(guide).toContain("Veterans Crisis Line");
    expect(guide).toContain("VA National Call Center for Homeless Veterans");
    expect(guide).toContain("Emergency Veteran crisis hotline");
    expect(guide).toContain('href="sms:838255"');
    expect(guide).toContain("TTY users can use a preferred relay service or dial 711, then 988");
    expect(guide).toContain("See overseas numbers");
  });

  it("features the guide in the Veterans hub and both desktop and mobile Veterans navigation", () => {
    expect(veteransHub).toContain('href: "/veterans/crisis-situations"');
    expect(veteransHub).toContain("Top 50 Crisis Situations");
    expect(hubWebsiteContent).toContain('crisisHref: "/veterans/crisis-situations#emergency-hotlines"');
    expect(header).toContain("const crisisHref = getHubWebsiteCrisisHref(websiteKey);");
    // One urgent-help link in the desktop bar and one in the mobile menu.
    expect(header.match(/href=\{crisisHref\}/g)).toHaveLength(2);
  });
});
