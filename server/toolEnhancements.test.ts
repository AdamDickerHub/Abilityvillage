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
});

describe("Speech Progress Tracker enhancements", () => {
  const landing = projectFile("client/src/pages/tools/SpeechTrackerLanding.tsx");
  const preview = projectFile("client/src/components/speech/SpeechTrackerPreview.tsx");
  const audioRouter = projectFile("server/routers/speechAudio.ts");
  const audioPanel = projectFile("client/src/components/speech/AudioUploadPanel.tsx");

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
});
