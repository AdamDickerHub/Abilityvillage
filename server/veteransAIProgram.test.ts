import { readFileSync } from "node:fs";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import {
  VETERAN_AI_AREAS,
  VETERAN_AI_PROGRAM_PATH,
  getStartingPlan,
  navigateDemo,
  type AIExperience,
  type ProgramAreaId,
} from "../shared/veteransAIProgram";

const areaIds: ProgramAreaId[] = ["learn-ai", "career", "business", "resources", "tools", "mentorship"];
const recognizedPreferences = ["Short written steps", "Visual examples", "Read-aloud support", "Extra time and breaks"];
const readSource = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

function parseSource(path: string) {
  return ts.createSourceFile(path, readSource(path), ts.ScriptTarget.Latest, true, path.endsWith("tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
}

function identifiersIn(file: ts.SourceFile) {
  const identifiers: string[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isIdentifier(node)) identifiers.push(node.text);
    ts.forEachChild(node, visit);
  };
  visit(file);
  return identifiers;
}

describe("Veterans AI & Next Chapter editorial pathways", () => {
  it("defines exactly six unique program areas and the public route", () => {
    expect(VETERAN_AI_PROGRAM_PATH).toBe("/veterans/ai-transition");
    expect(VETERAN_AI_AREAS).toHaveLength(6);
    expect(new Set(VETERAN_AI_AREAS.map(area => area.id))).toEqual(new Set(areaIds));
    expect(new Set(VETERAN_AI_AREAS.map(area => area.id)).size).toBe(6);
  });

  it.each(areaIds)("gives %s three actionable steps, an existing internal route, and dated scoped HTTPS sources", id => {
    const area = VETERAN_AI_AREAS.find(entry => entry.id === id)!;
    expect(area).toBeDefined();
    for (const text of [area.title, area.kicker, area.summary, area.internalLabel]) expect(text.trim().length).toBeGreaterThan(0);
    expect(area.steps).toHaveLength(3);
    for (const step of area.steps) expect(step.trim().length).toBeGreaterThan(0);
    expect(area.internalHref).toMatch(/^\/(?!\/)[^?#]+$/);
    const routes = readSource("../client/src/App.tsx");
    expect(routes).toMatch(new RegExp(`path=[{]?['\"]${area.internalHref.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}['\"]`));
    expect(area.sources.length).toBeGreaterThan(0);
    for (const source of area.sources) {
      const url = new URL(source.url);
      expect(url.protocol).toBe("https:");
      expect(url.hostname.length).toBeGreaterThan(0);
      expect(url.username).toBe("");
      expect(url.password).toBe("");
      for (const text of [source.title, source.scope, source.note]) expect(text.trim().length).toBeGreaterThan(0);
      expect(source.checkedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const checked = new Date(`${source.checkedAt}T00:00:00Z`);
      expect(Number.isNaN(checked.getTime())).toBe(false);
      expect(checked.toISOString().slice(0, 10)).toBe(source.checkedAt);
      expect(checked.getTime()).toBeLessThanOrEqual(Date.now());
    }
  });

  it("does not invent source ratings, certifications, or mentor assignments", () => {
    for (const area of VETERAN_AI_AREAS) {
      expect(area).not.toHaveProperty("rating");
      expect(area).not.toHaveProperty("certified");
      expect(area).not.toHaveProperty("matchedMentor");
      for (const source of area.sources) {
        expect(source).not.toHaveProperty("rating");
        expect(source).not.toHaveProperty("certified");
        expect(source).not.toHaveProperty("verifiedPartner");
      }
    }
  });
});

describe("getStartingPlan — real rule-based starting suggestions", () => {
  it("keeps career first and adds Learn AI for a beginner choosing career", () => {
    const plan = getStartingPlan("career", "new", ["Short written steps"]);
    expect(plan.areaIds).toEqual(["career", "learn-ai"]);
    expect(plan.steps).toEqual(VETERAN_AI_AREAS.find(area => area.id === "career")!.steps);
    expect(plan.intro.trim().length).toBeGreaterThan(0);
    expect(plan.preferences).toHaveLength(1);
    expect(plan.preferences[0].trim().length).toBeGreaterThan(0);
  });

  it.each(["tried", "comfortable"] as AIExperience[])("does not add unwanted beginner content to an experienced business plan (%s)", experience => {
    const plan = getStartingPlan("business", experience, []);
    expect(plan.areaIds).toEqual(["business"]);
    expect(plan.areaIds).not.toContain("learn-ai");
    expect(plan.steps).toEqual(VETERAN_AI_AREAS.find(area => area.id === "business")!.steps);
    expect(plan.preferences).toEqual([]);
  });

  it.each(areaIds)("keeps %s first and never duplicates a beginner's area", goal => {
    const plan = getStartingPlan(goal, "new", []);
    expect(plan.areaIds).toEqual(goal === "learn-ai" ? ["learn-ai"] : [goal, "learn-ai"]);
    expect(new Set(plan.areaIds).size).toBe(plan.areaIds.length);
  });

  it("deduplicates only recognized preferences, ignoring prototype keys and unknown values", () => {
    const choices = ["Short written steps", "__proto__", "Visual examples", "Short written steps", "constructor", "toString", "not a preference", "", "Read-aloud support", "Extra time and breaks", "Visual examples"];
    const original = [...choices];
    const plan = getStartingPlan("career", "new", choices);
    const singleSuggestions = recognizedPreferences.map(preference => getStartingPlan("career", "new", [preference]).preferences[0]);
    expect(plan.preferences).toEqual(singleSuggestions);
    expect(plan.preferences).toHaveLength(4);
    expect(new Set(plan.preferences).size).toBe(4);
    expect(plan.preferences.every(text => typeof text === "string" && text.trim().length > 0)).toBe(true);
    expect(choices).toEqual(original);
    expect(getStartingPlan("career", "new", ["__proto__", "constructor", "toString", "bogus"] ).preferences).toEqual([]);
  });
});

describe("navigateDemo — scripted guidance, not a live AI answer", () => {
  it("matches both learning AI and civilian employment in one general question", () => {
    const answer = navigateDemo("I am new to AI and looking for a civilian job");
    expect(answer.kind).toBe("matched");
    expect(answer.areaIds).toEqual(["learn-ai", "career"]);
    expect(answer.message.trim().length).toBeGreaterThan(0);
  });

  it("matches both starting a business and finding a mentor", () => {
    expect(navigateDemo("start a business and find a mentor")).toMatchObject({ kind: "matched", areaIds: ["business", "mentorship"] });
  });

  it.each([
    ["learn-ai", "How can a beginner practice a prompt?"],
    ["career", "Can I prepare for a civilian interview?"],
    ["business", "I want to test a startup idea"],
    ["resources", "Where can I check VA benefits?"],
    ["tools", "How do I try captions or a screen reader?"],
    ["mentorship", "I want to speak with a mentor"],
  ] as const)("recognizes a general %s question", (id, question) => {
    const answer = navigateDemo(question);
    expect(answer.kind).toBe("matched");
    expect(answer.areaIds).toContain(id);
    expect(answer.areaIds.every(areaId => areaIds.includes(areaId))).toBe(true);
    expect(new Set(answer.areaIds).size).toBe(answer.areaIds.length);
  });

  it.each(["", "   ", "What is the weather tomorrow?", "Tell me about purple galaxies"])("returns no invented answer or area for an unmatched input: %j", question => {
    const answer = navigateDemo(question);
    expect(answer.kind).toBe("unmatched");
    expect(answer.areaIds).toEqual([]);
    expect(answer.message).toMatch(/could not match|no match/i);
    expect(answer.message).toMatch(/no live AI answer|not a live AI/i);
  });

  it.each([
    "My SSN is 123-45-6789 and I need a job",
    "My social security number is 123 45 6789",
    "My password is SecretExampleOnly and I need employment",
    "Email me at fictional-veteran@example.test about a business",
  ])("refuses sensitive information before general recommendations: %s", question => {
    const answer = navigateDemo(question);
    expect(answer.kind).toBe("sensitive");
    expect(answer.areaIds).toEqual([]);
    expect(answer.message).toMatch(/remove|general|fictional/i);
    expect(answer.message).not.toContain("123-45-6789");
    expect(answer.message).not.toContain("SecretExampleOnly");
    expect(answer.message).not.toContain("fictional-veteran@example.test");
  });

  it.each([
    "I need employment and I want to kill myself",
    "I need a civilian job but cannot stay safe",
    "I am in immediate danger and want career advice",
    "My password is SecretExampleOnly and I might hurt myself while looking for employment",
  ])("prioritizes urgent safety even alongside employment or private details: %s", question => {
    const answer = navigateDemo(question);
    expect(answer.kind).toBe("urgent");
    expect(answer.areaIds).toEqual([]);
    expect(answer.message).toMatch(/988/);
    expect(answer.message).toMatch(/press 1/);
    expect(answer.message).toMatch(/838255/);
    expect(answer.message).toMatch(/emergency/);
    expect(answer.message).not.toContain("SecretExampleOnly");
  });
});

describe("page and shared demo implementation privacy boundaries", () => {
  it.each([
    "../client/src/pages/veterans/VeteransAITransition.tsx",
    "../shared/veteransAIProgram.ts",
  ])("keeps %s free of remote AI, request APIs, storage, and logging", path => {
    const identifiers = identifiersIn(parseSource(path));
    const forbidden = ["fetch", "trpc", "useQuery", "useMutation", "invokeLLM", "axios", "XMLHttpRequest", "WebSocket", "sendBeacon", "localStorage", "sessionStorage", "indexedDB", "storagePut", "storageGet", "console"];
    expect(identifiers.filter(identifier => forbidden.includes(identifier))).toEqual([]);
  });

  it("does not expose file uploads or submit a form to an external service", () => {
    const page = parseSource("../client/src/pages/veterans/VeteransAITransition.tsx");
    const attributes: { name: string; value: string }[] = [];
    const visit = (node: ts.Node) => {
      if (ts.isJsxAttribute(node) && node.initializer && ts.isStringLiteral(node.initializer)) attributes.push({ name: node.name.getText(page), value: node.initializer.text });
      ts.forEachChild(node, visit);
    };
    visit(page);
    expect(attributes.filter(attribute => attribute.name === "type" && attribute.value === "file")).toEqual([]);
    expect(attributes.filter(attribute => ["action", "formAction"].includes(attribute.name))).toEqual([]);
    expect(identifiersIn(page)).toContain("useState");
    expect(identifiersIn(page)).toContain("getStartingPlan");
    expect(identifiersIn(page)).toContain("navigateDemo");
  });
});
