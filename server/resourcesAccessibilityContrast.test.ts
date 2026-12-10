import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (relativePath: string) => readFileSync(resolve(root, relativePath), "utf8");

describe("Resources page accessibility contrast", () => {
  const resources = read("client/src/pages/Resources.tsx");
  const document = read("client/index.html");

  it("uses readable text, borders, link labels, and focus indicators instead of color-only card cues", () => {
    // Redesigned resource cards: visible border, a text type label, an underlined
    // text link label, and a visible focus ring (no color-only cues).
    expect(resources).toContain("rounded-2xl border border-slate-200 bg-white p-5");
    expect(resources).toContain("hover:border-teal-300");
    expect(resources).toContain("focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2");
    expect(resources).toContain('text-xs font-bold uppercase tracking-[0.13em] text-teal-800">{resource.type}');
    expect(resources).toContain("text-sm leading-6 text-slate-600");
    expect(resources).toContain("text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4\">Open resource <ArrowRight");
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
