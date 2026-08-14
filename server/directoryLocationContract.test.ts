import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";

const caller = appRouter.createCaller({ user: null } as never);

describe("directory location filtering contract", () => {
  it("matches state abbreviations and full state names while returning only professionals", async () => {
    const result = await caller.directory.search({
      region: "usa",
      stateTerms: ["NY", "New York"],
      type: "Professional",
      limit: 5,
    });

    expect(result.total).toBeGreaterThan(0);
    expect(result.results).toHaveLength(5);
    expect(result.results.every(row => row.type === "Professional")).toBe(true);
    expect(result.results.every(row => ["NY", "New York"].includes(row.state ?? ""))).toBe(true);
  });

  it("accepts city and ZIP/postal-code text through the complete database search", async () => {
    const cityResult = await caller.directory.search({ query: "Iowa City", region: "usa", type: "Professional", limit: 5 });
    const zipResult = await caller.directory.search({ query: "52242", region: "usa", type: "Professional", limit: 5 });

    expect(cityResult.total).toBeGreaterThan(0);
    expect(zipResult.total).toBeGreaterThan(0);
    expect(cityResult.results.every(row => row.type === "Professional")).toBe(true);
    expect(zipResult.results.every(row => row.type === "Professional")).toBe(true);
  });

  it("keeps complete state result sets available through database pagination", async () => {
    const firstPage = await caller.directory.search({
      region: "usa",
      stateTerms: ["NY", "New York"],
      type: "Professional",
      limit: 50,
      offset: 0,
    });
    const secondPage = await caller.directory.search({
      region: "usa",
      stateTerms: ["NY", "New York"],
      type: "Professional",
      limit: 50,
      offset: 50,
    });

    expect(firstPage.total).toBeGreaterThan(50);
    expect(firstPage.results).toHaveLength(50);
    expect(secondPage.results.length).toBeGreaterThan(0);
    expect(secondPage.results[0]?.id).not.toBe(firstPage.results[0]?.id);
  });
});
