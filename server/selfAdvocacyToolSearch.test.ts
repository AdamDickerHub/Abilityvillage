import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  PRACTICAL_TOOL_CATEGORIES,
  PRACTICAL_TOOL_SEARCH_METADATA,
  filterPracticalTools,
  getPracticalToolCategory,
  normalizePracticalToolCategory,
  normalizePracticalToolSearch,
  practicalToolCategoryCounts,
  practicalToolHref,
} from "../shared/selfAdvocacyToolSearch";
import { SELF_ADVOCACY_PRACTICAL_TOOLS as tools, SELF_ADVOCACY_LEARNING_ROOT as root } from "../shared/selfAdvocacyLearning";

const ids = (query = "", category = "all") => filterPracticalTools(query, category).map(tool => tool.id);

describe("Source-only practical-tool search", () => {
  it("keeps the exact five existing tools and their original order/references", () => {
    expect(filterPracticalTools()).toEqual(tools);
    expect(filterPracticalTools()[0]).toBe(tools[0]);
    expect(new Set(Object.keys(PRACTICAL_TOOL_SEARCH_METADATA))).toEqual(new Set(tools.map(tool => tool.id)));
  });
  it("normalizes punctuation, repeated spaces, case and accents", () => {
    expect(normalizePracticalToolSearch("  MÉDICAL—APPOINTMENT!!  ")).toBe("medical appointment");
    expect(normalizePracticalToolSearch("follow-up")).toBe("follow up");
    expect(normalizePracticalToolSearch("---")).toBe("");
  });
  for (const [category, id] of [
    ["housing", "housing-support"], ["boundaries", "boundaries-conversation"],
    ["meetings", "meeting-preparation"], ["workplace", "workplace-accommodation"],
    ["medical", "medical-communication"],
  ]) it(`matches the exact ${category} category`, () => {
    expect(ids("", category)).toEqual([id]);
    expect(getPracticalToolCategory(id)).toBe(category);
  });
  for (const query of ["doctor", "MÉDICAL appointment", "medical appointments"]) it(`finds appointment guidance for ${query}`, () => {
    expect(ids(query, "medical")).toEqual(["medical-communication"]);
  });
  it("combines query/category and requires every search term", () => {
    expect(ids("work accommodations", "workplace")).toEqual(["workplace-accommodation"]);
    expect(ids("doctor", "housing")).toEqual([]);
    expect(ids("doctor UNMATCHED_PATIENT_TEST_ONLY")).toEqual([]);
    expect(ids("UNMATCHED_PATIENT_TEST_ONLY")).toEqual([]);
  });
  it("returns query-aware category counts independent of the selected category", () => {
    expect(practicalToolCategoryCounts()).toEqual({ all: 5, housing: 1, boundaries: 1, meetings: 1, workplace: 1, medical: 1 });
    const counts = practicalToolCategoryCounts("UNMATCHED_PATIENT_TEST_ONLY");
    expect(Object.values(counts)).toEqual([0, 0, 0, 0, 0, 0]);
    expect(practicalToolCategoryCounts("doctor").medical).toBe(1);
    expect(practicalToolCategoryCounts("doctor").all).toBe(filterPracticalTools("doctor").length);
  });
  it("falls back safely for unknown categories without inventing tool URLs", () => {
    expect(normalizePracticalToolCategory("invented")).toBe("all");
    expect(filterPracticalTools("", "invented")).toEqual(tools);
    expect(practicalToolHref("../../account?secret=1")).toBe(`${root}#practical-tools`);
    for (const tool of tools) expect(practicalToolHref(tool.id)).toBe(`${root}#tool-${tool.id}`);
  });
  it("searches authored text without mutating any tool or indexing private answers", () => {
    const snapshot = JSON.stringify(tools);
    for (const category of PRACTICAL_TOOL_CATEGORIES) filterPracticalTools("communication", category.id);
    expect(JSON.stringify(tools)).toBe(snapshot);
    const source = readFileSync("shared/selfAdvocacyToolSearch.ts", "utf8");
    expect(source).not.toMatch(/localStorage|sessionStorage|fetch\(|axios|worksheetEntries|window\.location/);
  });
});
