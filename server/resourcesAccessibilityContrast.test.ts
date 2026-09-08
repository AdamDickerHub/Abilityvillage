import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (relativePath: string) => readFileSync(resolve(root, relativePath), "utf8");

describe("Resources page accessibility contrast", () => {
  const resources = read("client/src/pages/Resources.tsx");
  const document = read("client/index.html");

  it("uses readable text, borders, link labels, and focus indicators instead of color-only card cues", () => {
    expect(resources).toContain("border-2 border-slate-300 bg-white");
    expect(resources).toContain("hover:border-slate-700");
    expect(resources).toContain("focus-visible:ring-4 focus-visible:ring-slate-900/30");
    expect(resources).toContain("font-bold text-slate-950 text-sm underline");
    expect(resources).toContain("text-xs text-slate-700 leading-relaxed");
    expect(resources).toContain("bg-slate-900 px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-white");
    expect(resources).toContain("View resource <ArrowRight");
  });

  it("overrides the floating accessibility launcher with a high-contrast orange control and visible focus state", () => {
    expect(document).toContain(".a11yw-launcher {");
    expect(document).toContain("background: #f97316 !important;");
    expect(document).toContain("color: #111827 !important;");
    expect(document).toContain("border: 2px solid #7c2d12 !important;");
    expect(document).toContain(".a11yw-launcher:focus-visible");
    expect(document).toContain("outline: 4px solid #111827 !important;");
  });
});
