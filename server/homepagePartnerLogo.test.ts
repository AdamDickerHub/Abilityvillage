import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homeSource = readFileSync(new URL("../client/src/pages/Home.tsx", import.meta.url), "utf8");

describe("homepage partner-logo delivery", () => {
  it("uses the supplied sub-150KB VA and FASD United WebP assets rather than legacy oversized logo URLs", () => {
    expect(homeSource).toContain("/manus-storage/va-logo-user-optimized_4d45df17.webp");
    expect(homeSource).toContain("/manus-storage/fasd-united-logo-user-optimized_c08be8c2.webp");
    expect(homeSource).not.toContain("va-logo_859872bf.png");
    expect(homeSource).not.toContain("nofas-logo_cd5cade3.png");
  });
});
