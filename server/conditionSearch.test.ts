import { describe, expect, test } from "vitest";
import { getConditionSearchTerms } from "../shared/conditionSearch";

describe("condition search terms", () => {
  test("maps common autism and ADHD abbreviations to their broader directory terms", () => {
    expect(getConditionSearchTerms("ASD")).toEqual(expect.arrayContaining(["ASD", "autism"]));
    expect(getConditionSearchTerms("ADHD / ADD")).toEqual(expect.arrayContaining(["ADHD", "attention deficit"]));
  });

  test("preserves an unknown condition as a safe exact-term search", () => {
    expect(getConditionSearchTerms("Example Condition")).toEqual(["Example Condition"]);
  });
});
