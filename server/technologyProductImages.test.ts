import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const read = (relativePath: string) =>
  fs.readFileSync(path.resolve(process.cwd(), relativePath), "utf8");

describe("Assistive Technology product images", () => {
  it("gives every device category a managed visual and keeps representative-image context clear", () => {
    const page = read("client/src/pages/Technology.tsx");

    expect(page).toContain('/manus-storage/aac-proloquo2go_61dd6de9.webp');
    expect(page).toContain('/manus-storage/hearing-aid_2bf13477.webp');
    expect(page).toContain('/manus-storage/vision-orcam_9eba4e17.webp');
    expect(page).toContain('/manus-storage/mobility-permobil_9c4bc25a.webp');
    expect(page).toContain("representative image for the");
    expect(page).toContain('loading="lazy"');
  });

  it("keeps product links source-aware and affiliate context visible", () => {
    const page = read("client/src/pages/Technology.tsx");

    expect(page).toContain("Affiliate disclosure:");
    expect(page).toContain("not medical recommendations");
    expect(page).toContain('rel="noopener noreferrer sponsored"');
    expect(page).toContain("const AMAZON_ASSOCIATES_TAG = \"specialnee06a-20\"");
    expect(page).toContain('id="everyday-access-tools"');
    expect(page).toContain("Explore common everyday access products");
    expect(page).toContain("Echo Dot smart speaker");
    expect(page).toContain("Adaptive utensil set");
  });
});
