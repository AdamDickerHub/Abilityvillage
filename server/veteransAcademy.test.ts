import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { VETERANS_ACADEMY_MODULES, VETERANS_ACADEMY_PATH, VETERANS_ACADEMY_PROGRESS_KEY, getAcademyModule, parseAcademyProgress, ACADEMY_SCENARIOS, buildAcademyPracticePrompt, EMPTY_ACADEMY_PLAN, academyPlanText, academyModuleHref } from "../shared/veteransAcademy";
import { getVeteransAcademyMetadata, VETERANS_ACADEMY_TITLE } from "../shared/veteransAcademyMetadata";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
import { injectRouteCanonical } from "./_core/vite";
const html = readFileSync("client/index.html", "utf8");
const escaped = (value: string) => value.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const titles = ["Introduction to AI", "Communicating with AI", "Military-to-Civilian Career Transition", "Trusted Veteran Resources", "Veteran Entrepreneurship", "Accessible Technology", "Solving Real-World Problems with AI", "Your Next Steps"];
const onward = new Set(["/veterans/ai-transition", "/veterans/civilian-transition", "/veterans/employment", "/veterans/state-benefits", "/technology", "/veterans/international", "/resource-standards"]);
describe("Native source-reviewed Veterans Academy", () => {
  it("has exactly the observed eight-module sequence, not six marketing cards", () => {
    expect(VETERANS_ACADEMY_MODULES.map(m => m.id)).toEqual([1,2,3,4,5,6,7,8]);
    expect(VETERANS_ACADEMY_MODULES.map(m => m.title)).toEqual(titles);
    expect(VETERANS_ACADEMY_PROGRESS_KEY).toBe("abilityvillage-vet-ai-explored-v1");
  });
  for (const module of VETERANS_ACADEMY_MODULES) {
    it(`Module ${module.id} contains finished teaching, practice and two explained knowledge checks`, () => {
      expect(module.summary.length).toBeGreaterThan(40);
      expect(module.outcomes).toHaveLength(3); expect(module.concepts).toHaveLength(3);
      for (const concept of module.concepts) { expect(concept.heading).toBeTruthy(); expect(concept.text.length).toBeGreaterThan(120); }
      expect(module.practice.instructions).toHaveLength(3);
      expect(module.practice.examplePrompt.length).toBeGreaterThan(50);
      expect(module.practice.verification.length).toBeGreaterThanOrEqual(2);
      expect(module.checks).toHaveLength(2);
      for (const check of module.checks) {
        expect(check.options).toHaveLength(3); expect(new Set(check.options).size).toBe(3);
        expect(check.correctIndex).toBeGreaterThanOrEqual(0); expect(check.correctIndex).toBeLessThan(3);
        expect(check.explanation.length).toBeGreaterThan(30);
      }
      expect(getAcademyModule(String(module.id))).toBe(module);
    });
    it(`Module ${module.id} keeps original reviewed sources, safe scope and existing guide destinations`, () => {
      expect(module.sources.length).toBeGreaterThanOrEqual(1);
      for (const source of module.sources) {
        const url = new URL(source.url); expect(url.protocol).toBe("https:");
        expect(url.hostname).toMatch(/(^|\.)(nist\.gov|dol\.gov|va\.gov|sba\.gov|w3\.org|mynextmove\.org)$/);
        expect(source.reviewed).toBe("2026-11-09"); expect(source.scope.length).toBeGreaterThan(15); expect(source.note.length).toBeGreaterThan(30);
      }
      for (const link of module.onward) expect(onward.has(link.href)).toBe(true);
    });
  }
  it.each(["0","9","01","1x","1/2","constructor","__proto__","1?fake","", "-1", "1.0"])("rejects invented or malformed module %s", id => expect(getAcademyModule(id)).toBeUndefined());
});
describe("Progress stores only self-reported module numbers", () => {
  it.each([null, "", "{", "null", '{}', '["1"]', '[1,9]', '[0]', '[-1]', '[1.5]', '[true]', '[[1]]', '[{"answer":"private"}]'])("rejects absent/malformed/personal-data storage %s", raw => expect(parseAcademyProgress(raw)).toBeNull());
  it("accepts empty opt-in and sorts/deduplicates only exact numeric module IDs", () => {
    expect(parseAcademyProgress("[]")).toEqual([]);
    expect(parseAcademyProgress("[8,2,1,2,8]")).toEqual([1,2,8]);
    expect(parseAcademyProgress("[1,2,3,4,5,6,7,8]")).toHaveLength(8);
  });
});
describe("Real-world practice and visitor-owned action-plan exports", () => {
  it.each(ACADEMY_SCENARIOS)("%s prompt is fictional, bounded and includes verification", scenario => {
    const text = buildAcademyPracticePrompt(scenario.id);
    expect(text).toContain(scenario.context); expect(text).toContain(scenario.task); expect(text).toContain(scenario.check);
    expect(text).toContain("fictional context"); expect(text).toContain("do not invent"); expect(onward.has(scenario.onward)).toBe(true);
  });
  it("exports current editable values with privacy and honest empty states, not certification", () => {
    const plan = { ...EMPTY_ACADEMY_PLAN, focus:"Civilian career", goal:"  Practice a fictional example  ", firstStep:"Check one role", source:"Official source", support:"Ask a career adviser", review:"Next week" };
    const text = academyPlanText(plan);
    expect(text).toContain("My learning goal: Practice a fictional example"); expect(text).toContain("When I will review this: Next week");
    expect(text).toContain("not a completion record"); expect(text).toContain("Keep this document private");
    expect(academyPlanText(EMPTY_ACADEMY_PLAN)).toContain("Not added");
    expect(plan.goal).toBe("  Practice a fictional example  ");
    expect(academyPlanText({ ...plan, goal:"x".repeat(3000) })).not.toContain("x".repeat(1001));
  });
});
describe("Crawler-visible Academy titles and canonical URLs", () => {
  const paths = [VETERANS_ACADEMY_PATH, ...VETERANS_ACADEMY_MODULES.map(m=>academyModuleHref(m.id))];
  it.each(paths)("%s has exact title, Veterans image and one canonical before JavaScript", path => {
    const meta = getVeteransAcademyMetadata(path)!;
    for (const hostname of ["abilityvillage.com","veterans.abilityvillage.com"]) {
      const doc = injectRouteCanonical(html, path, hostname);
      expect(doc).toContain(`<title>${escaped(meta.title)} | Ability Village</title>`);
      expect(doc).toContain(`<link rel="canonical" href="https://abilityvillage.com${path}" />`);
      expect(doc).toContain(`https://abilityvillage.com${hubWebsiteContent.veterans.image}`);
      expect((doc.match(/property="og:title"/g)||[]).length).toBe(1);
      expect(doc).not.toContain('content="noindex, nofollow"');
    }
  });
  it("preserves non-Academy paths and private noindex, while invalid lesson IDs cannot pretend to exist", () => {
    expect(getVeteransAcademyMetadata("/veterans/ai-transition")).toBeUndefined();
    expect(getVeteransAcademyMetadata(VETERANS_ACADEMY_PATH)?.title).toBe(VETERANS_ACADEMY_TITLE);
    expect(injectRouteCanonical(html,"/admin/dental-candidates/new-york")).toContain('content="noindex, nofollow"');
    expect(injectRouteCanonical(html,`${VETERANS_ACADEMY_PATH}/9`)).toContain('content="noindex, nofollow"');
  });
});
