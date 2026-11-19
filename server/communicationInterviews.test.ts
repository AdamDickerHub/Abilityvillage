import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { COMMUNICATION_RECORDINGS as records } from "../shared/communicationInterviews";
import { COMMUNICATION_COMPANION_GUIDES as guides } from "../shared/communicationCompanionGuides";
const source = (p: string) =>
  readFileSync(new URL("../" + p, import.meta.url), "utf8");
describe("Supplied Communication & Accessibility recording library", () => {
  it("contains eight exact independently reviewed recording identities", () => {
    expect(records).toHaveLength(8);
    expect(records.map(r => r.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    for (const r of records) {
      expect(r.verified).toBe(true);
      expect(r.reviewedAt).toBe("2026-11-19");
      expect(r.publisher).toBeTruthy();
      expect(r.summary.length).toBeGreaterThan(140);
      expect(r.captionStatus).toBeTruthy();
      expect(r.verificationNote).toBeTruthy();
      for (const l of r.links) expect(new URL(l.url).protocol).toBe("https:");
    }
  });
  it("distinguishes commercial testimonials and actual source text alternatives", () => {
    expect(records[1].commercialNote).toMatch(/testimonial|promotional/i);
    expect(records[5].kind).toBe("audio");
    expect(records[0].kind).toBe("video");
    for (const n of [1, 3, 4, 5])
      expect(records.find(r => r.number === n)?.transcriptUrl).toMatch(
        /^https:/
      );
    expect(
      records.every(
        r =>
          r.captionStatus.toLowerCase().includes("verif") ||
          r.captionStatus.toLowerCase().includes("confirm")
      )
    ).toBe(true);
  });
  it("loads no iframe/player, tracks no notes and republishes no transcript", () => {
    const c = source("client/src/components/CommunicationInterviewLibrary.tsx");
    expect(c).not.toMatch(
      /<iframe|<video|<audio|localStorage|sessionStorage|useMutation|dangerouslySetInnerHTML|fetch\(/
    );
    expect(c).toContain("commercialNote");
    expect(c).toContain("captionStatus");
    expect(c).toContain("summary");
    expect(c).toContain("communication-recording-");
    const root = source("client/src/pages/AdditionalHub.tsx");
    expect(root).toMatch(
      /data\.id\s*===\s*"communication-accessibility"\s*&&\s*(?:\(\s*)?<CommunicationInterviewLibrary\b/
    );
    expect(root).toContain("AdditionalHubChecklist");
    expect(root).toContain("additional-hub-resources");
  });
  it("offers four original product-neutral guides with official source links", () => {
    expect(guides.map(g => g.title)).toEqual([
      "Hearing Communication Needs Card",
      "Travel Access Checklist",
      "Accessible Video Calling Guide",
      "Business Effective Communication Audit",
    ]);
    for (const g of guides) {
      expect(g.steps.length).toBeGreaterThanOrEqual(4);
      expect(g.note).toBeTruthy();
      expect(g.sourceLinks.length).toBeGreaterThan(0);
      for (const l of g.sourceLinks)
        expect(["www.ada.gov", "www.w3.org"]).toContain(
          new URL(l.url).hostname
        );
    }
    expect(
      guides.find(g => g.id === "travel-access-checklist")?.note
    ).toContain("every airline");
    expect(
      guides.find(g => g.id === "business-effective-communication-audit")?.note
    ).toContain("primary-consideration");
  });
});
