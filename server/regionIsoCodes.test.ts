import { describe, expect, it } from "vitest";
import * as full from "../client/src/data/regions";
import * as slim from "../client/src/data/regionIsoCodes";

describe("region ISO codes", () => {
  it("match the full region data", () => {
    for (const [name, codes] of Object.entries(slim)) {
      expect([...codes].sort(), name).toEqual([...(full as unknown as Record<string, Set<string>>)[name]].sort());
    }
  });
});
