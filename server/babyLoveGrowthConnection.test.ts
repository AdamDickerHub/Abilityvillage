import { describe, expect, it } from "vitest";

describe("BabyLoveGrowth API credential", () => {
  it("can authenticate to the article-list endpoint", async () => {
    const apiKey = process.env.BABYLOVEGROWTH_API_KEY;
    expect(apiKey).toBeTruthy();

    const response = await fetch("https://api.babylovegrowth.ai/api/integrations/v1/articles?limit=1&offset=0", {
      headers: {
        "X-API-Key": apiKey ?? "",
        "Content-Type": "application/json",
      },
    });

    expect(response.ok).toBe(true);
  }, 30_000);
});
