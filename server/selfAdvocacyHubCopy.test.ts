import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { SELF_ADVOCACY_CHAPTERS, selfAdvocacyChapterHref, getSelfAdvocacyLearningMetadata } from "../shared/selfAdvocacyLearning";
import { getSelfAdvocacyChapterCopy, SELF_ADVOCACY_DIRECT_CHAPTER_LABELS, SELF_ADVOCACY_TODAY_CHOICES, SELF_ADVOCACY_COMMUNICATION_CARD_PROMPTS, SELF_ADVOCACY_LANDING_TITLE, SELF_ADVOCACY_LANDING_INTRO } from "../shared/selfAdvocacyHubCopy";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
import { HUB_PAGE_TITLES } from "../shared/hubTitles";
import { injectRouteCanonical } from "./_core/vite";
const read = (file: string) => readFileSync(file, "utf8");
const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
describe("Supplied autistic-adult website copy with contributor approval boundaries", () => {
  it("uses the supplied audience H1 while retaining hub/menu identity and image", () => {
    const hub = hubWebsiteContent["self-advocates"];
    expect(hub.name).toBe("Neurodivergent Adults & Self-Advocacy");
    expect(hub.landingTitle).toBe(SELF_ADVOCACY_LANDING_TITLE);
    expect(hub.description).toBe(SELF_ADVOCACY_LANDING_INTRO);
    expect(hub.seoTitle).toBe(HUB_PAGE_TITLES["self-advocates"].seoTitle);
    expect(hub.image).toBe("/manus-storage/self-advocates-web_325ab9e1.jpg");
    expect(read("client/src/components/PageLayout.tsx")).toContain("rootWebsite?.landingTitle ?? rootWebsite?.name");
    expect(read("client/src/components/HubWebsiteHero.tsx")).toContain("hub.landingTitle === title");
  });
  it.each(SELF_ADVOCACY_CHAPTERS)("$id preserves original title and route beneath the supplied direct label", chapter => {
    const copy = getSelfAdvocacyChapterCopy(chapter.id)!;
    expect(copy.subtitle).toBe(chapter.title); expect(copy.number).toBe(chapter.number);
    expect(copy.href).toBe(selfAdvocacyChapterHref(chapter.id));
    expect(copy.label).toBe(SELF_ADVOCACY_DIRECT_CHAPTER_LABELS[chapter.number - 1].label);
    const meta = getSelfAdvocacyLearningMetadata(copy.href)!;
    expect(meta.title).toBe(`${copy.label} — Self-Advocacy Learning | Ability Village`);
    expect(meta.noindex).toBe(false);
    const html = injectRouteCanonical(read("client/index.html"), copy.href, "neurodiversity.abilityvillage.com");
    expect(html).toContain(`<title>${escape(meta.title)}</title>`);
    expect(html).toContain(`href="https://abilityvillage.com${copy.href}"`);
  });
  it("maps all six supplied starting choices to existing topics and practical tools", () => {
    expect(SELF_ADVOCACY_TODAY_CHOICES).toHaveLength(6);
    expect(SELF_ADVOCACY_TODAY_CHOICES.map(item => item.href)).toEqual([
      selfAdvocacyChapterHref("finding-my-voice"), selfAdvocacyChapterHref("trust-and-boundaries"),
      "/self-advocates/learning#tool-workplace-accommodation", "/self-advocates/learning#tool-medical-communication",
      "/self-advocates/learning#tool-meeting-preparation", "/self-advocates/learning#tool-housing-support",
    ]);
    expect(SELF_ADVOCACY_COMMUNICATION_CARD_PROMPTS).toEqual(["I communicate best by …", "It helps me when you …", "When I need more time, I might …"]);
    expect(getSelfAdvocacyChapterCopy("meet-sue")).toBeNull();
  });
  it("keeps the original chapter body free of unapproved contributor and character words", () => {
    expect(JSON.stringify(SELF_ADVOCACY_CHAPTERS)).not.toMatch(/Sue Bayley|Silent Silkie|Advocating Annie|When I pause and meet myself/);
    expect(read("client/src/pages/self-advocates/SelfAdvocacyLearningChapter.tsx")).toContain("SelfAdvocacyWorksheet");
    const sources = ["client/src/pages/SelfAdvocates.tsx", "client/src/components/SelfAdvocacyLearningEntry.tsx", "client/src/components/SelfAdvocacyContributorVoices.tsx", "client/src/pages/self-advocates/SelfAdvocacyLearning.tsx", "client/src/pages/self-advocates/SelfAdvocacyLearningChapter.tsx"].map(read).join("\n");
    expect(sources).not.toContain("When I pause and meet myself with compassion rather than judgment");
    expect(sources).not.toMatch(/Silent Silkie|Advocating Annie|href=[^\n]*\.pdf/);
    expect(sources).toContain("In Our Own Words");
    expect(sources).toContain("Meet Sue Bayley");
    expect(sources).toMatch(/approv/i);
  });
});
