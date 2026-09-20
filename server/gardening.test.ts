import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(import.meta.dirname, "..");
const page = readFileSync(resolve(root, "client/src/pages/Gardening.tsx"), "utf8");
const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
const header = readFileSync(resolve(root, "client/src/components/Header.tsx"), "utf8");
const footer = readFileSync(resolve(root, "client/src/components/Footer.tsx"), "utf8");
const home = readFileSync(resolve(root, "client/src/pages/Home.tsx"), "utf8");

describe("Gardening for Every Ability area", () => {
  it("registers a public gardening route and makes it discoverable from navigation and the homepage", () => {
    expect(app).toContain('path="/gardening"');
    expect(header).toContain("Gardening for Every Ability");
    expect(footer).toContain('["Gardening for Every Ability", "/gardening"]');
    expect(home).toContain("Gardening for Every Ability, created with Patrice");
    expect(home).toContain('href="/gardening"');
  });

  it("credits Patrice and preserves the supplied creator image and public destination", () => {
    expect(page).toContain('PATRICE_IMAGE = "/manus-storage/patrice_b89ac5c3.jpg"');
    expect(page).toContain("Created with Patrice");
    expect(page).toContain("The Gardening Grandma");
    expect(page).toContain('GARDENING_GRANDMA_URL = "https://thegardeninggrandma.com"');
    expect(page).toContain("Patrice, the Gardening Grandma, sitting in a garden");
  });

  it("includes the accessible pop-up checklist and both supplied demonstration destinations", () => {
    expect(page).toContain("Your Pop-Up Garden Checklist");
    expect(page).toContain("CHECKLIST_STORAGE_KEY");
    expect(page).toContain("saved only on this device");
    expect(page).toContain("Garden Climate &amp; Season Navigator");
    expect(page).toContain("AI Mentor: Pop-Up Garden Checklist");
    expect(page).toContain("1GT2ThOc_Ol06eT6HxId29TW4y3X_f5e9");
    expect(page).toContain("16xckcdfg6q837NrIuf3HNM_pT5NPaq67");
    expect(page).toContain('target="_blank"');
    expect(page).toContain('rel="noreferrer"');
  });

  it("uses inclusive garden guidance without implying that a large outdoor garden is required", () => {
    expect(page).toContain("A windowsill herb, countertop sprout, container, flower, or shared food garden");
    expect(page).toContain("Make the garden fit the person—not the other way around.");
    expect(page).toContain("Make it a sensory fit");
    expect(page).toContain("Fresh food is only one part of the story.");
  });
});
