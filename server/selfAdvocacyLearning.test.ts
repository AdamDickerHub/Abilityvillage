import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import {
  SELF_ADVOCACY_CHAPTERS as chapters,
  SELF_ADVOCACY_PRACTICAL_TOOLS as tools,
  SELF_ADVOCACY_TOPIC_GROUPS as groups,
  SELF_ADVOCACY_LEARNING_ROOT as root,
  selfAdvocacyChapterHref,
  getSelfAdvocacyChapter,
  getSelfAdvocacyLearningMetadata,
  buildSelfAdvocacyWorksheetText,
} from "../shared/selfAdvocacyLearning";
import { createPublicPageResponseResolver } from "./publicPageResponse";
import { injectRouteCanonical } from "./_core/vite";
import { getHubWebsite } from "../shared/hubWebsite";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";

const template = readFileSync("client/index.html", "utf8");
const read = (file: string) => readFileSync(file, "utf8");
const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

describe("Original self-advocacy direction integration", () => {
  it("contains twelve independent topics and five original practical tools with no fixed-order grading", () => {
    expect(chapters).toHaveLength(12); expect(tools).toHaveLength(5);
    expect(chapters.map(c => c.number)).toEqual(Array.from({ length: 12 }, (_, i) => i + 1));
    expect(new Set([...chapters, ...tools].map(c => c.id)).size).toBe(17);
    expect(groups).toHaveLength(6);
    expect(groups.flatMap(g => [...g.chapters]).sort((a, b) => a - b)).toEqual(chapters.map(c => c.number));
  });
  it.each([...chapters, ...tools])("$id provides complete original practical content without held identities or assets", item => {
    expect(item.intro.length).toBeGreaterThan(0); expect(item.sections.length).toBeGreaterThanOrEqual(2);
    expect(item.steps.length).toBeGreaterThanOrEqual(2); expect(item.prompts.length).toBeGreaterThanOrEqual(3);
    expect(item.tips.length).toBeGreaterThan(0);
    for (const section of item.sections) { expect(section.title.trim()).not.toBe(""); expect(section.paragraphs.length).toBeGreaterThan(0); }
    const publicText = JSON.stringify(item);
    expect(publicText).not.toMatch(/Sue Bayley|Silent Silkie|Advocating Annie|Nurturing Nora|Untangled|Sioux|Misunderstood No More|drive\.google\.com|\.pdf|\/originals\//i);
    for (const link of item.relatedLinks) expect(link.href).toMatch(/^\/(self-advocates\/(rights|employment|healthcare|housing|crisis-support)|tools\/my-life-plan)/);
  });
  it.each(chapters)("$id has exact metadata, own lookup and public route identity", async chapter => {
    const path = selfAdvocacyChapterHref(chapter.id);
    expect(getSelfAdvocacyChapter(chapter.id)).toBe(chapter);
    const meta = getSelfAdvocacyLearningMetadata(path)!;
    expect(meta.noindex).toBe(false); expect(meta.description).toBe(chapter.summary);
    expect(meta.canonicalPath).toBe(path);
    const db = vi.fn(); const resolve = createPublicPageResponseResolver({ getDb: db as any });
    const response = await resolve(path);
    expect(response.status).toBe(200); expect(response.title).toBe(meta.title); expect(db).not.toHaveBeenCalled();
    const html = injectRouteCanonical(template, path, "neurodiversity.abilityvillage.com");
    expect(html).toContain(`<title>${escape(meta.title)}</title>`);
    expect(html).toContain(`rel="canonical" href="https://abilityvillage.com${path}"`);
    expect(html).toContain(hubWebsiteContent["self-advocates"].image);
    expect(html.match(/property="og:title"/g)).toHaveLength(1);
    expect(html).not.toMatch(/name="robots" content="noindex/);
  });
  it("has indexable overview, real404 misses and private noindex without DB reads", async () => {
    const db = vi.fn(); const resolve = createPublicPageResponseResolver({ getDb: db as any });
    expect((await resolve(root)).status).toBe(200);
    expect(getSelfAdvocacyLearningMetadata(root)?.noindex).toBe(false);
    for (const path of [`${root}/not-an-approved-topic`, `${root}/meet-sue`, `${root}/character-gallery`]) expect((await resolve(path)).status).toBe(404);
    expect(getSelfAdvocacyLearningMetadata(`${root}/missing`)?.noindex).toBe(true);
    expect((await resolve("/admin")).robots).toBe("noindex, nofollow");
    expect(db).not.toHaveBeenCalled();
  });
  it.each([...chapters, ...tools])("$id exports only currently supplied visitor text and blank skips", item => {
    const text = buildSelfAdvocacyWorksheetText(item, ["Changed current entry", ""]);
    expect(text).toContain("Changed current entry"); expect(text).toContain("[Optional — leave blank or skip]");
    expect(text).toContain(item.title); expect(text).toContain("not sent to Ability Village");
    expect(text).not.toContain("undefined");
    expect(buildSelfAdvocacyWorksheetText(item, [])).not.toContain("Changed current entry");
  });
  it("preserves root identity, exact alias and existing tool/crisis links while promoting learning", () => {
    expect(getHubWebsite("neurodiversity.abilityvillage.com")?.key).toBe("self-advocates");
    expect(getHubWebsite("neurodivergence.abilityvillage.com")).toBeNull();
    const hub = hubWebsiteContent["self-advocates"];
    expect(hub.name).toBe("Neurodivergent Adults & Self-Advocacy");
    expect(hub.navigation[0].href).toBe(root);
    expect(hub.navigation.some(n => n.href === "/tools/my-life-plan")).toBe(true);
    expect(hub.crisisHref).toBe("/self-advocates/crisis-support#crisis-guide");
    const app = read("client/src/App.tsx"); expect(app).toContain('path="/self-advocates/learning/:chapter"');
    expect(app).toContain('path="/self-advocates/rights"');
    const sitemap = read("server/sitemap.ts"); expect(sitemap).toContain("...SELF_ADVOCACY_CHAPTERS.map");
    expect(sitemap).not.toContain("meet-sue"); expect(sitemap).not.toContain("character-gallery");
  });
  it("new worksheet has no persistence, account or server-submission code", () => {
    const source = read("client/src/components/SelfAdvocacyWorksheet.tsx");
    expect(source).not.toMatch(/localStorage|sessionStorage|document\.cookie|fetch\(|trpc\.|useMutation|sendBeacon/);
    expect(source).toContain("buildSelfAdvocacyWorksheetText");
    expect(source).toContain("URL.revokeObjectURL");
    expect(source).toContain("@media print");
  });
});
