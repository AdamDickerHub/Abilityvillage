import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homeSource = readFileSync(new URL("../client/src/pages/Home.tsx", import.meta.url), "utf8");

describe("homepage partner-logo delivery", () => {
  // The redesigned home page removed the partner-logo strip; it must not bring back
  // the legacy oversized logo files.
  it("does not reference legacy oversized partner logo URLs", () => {
    expect(homeSource).not.toContain("va-logo_859872bf.png");
    expect(homeSource).not.toContain("nofas-logo_cd5cade3.png");
  });
});
