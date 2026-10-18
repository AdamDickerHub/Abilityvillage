import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const source = (path: string) => readFileSync(resolve(root, path), "utf8");
const page = source("client/src/pages/StartWithYourSituation.tsx");
const home = source("client/src/pages/Home.tsx");

describe("Start Here redesign", () => {
  it("uses one welcoming H1 with a short, first-time-visitor introduction", () => {
    expect(page).toContain('title="Start Here"');
    expect(page).toContain("Welcome to Ability Village");
    expect(page).toContain("Find information, practical tools and support resources for life with a disability or additional support needs");
    expect(page).toContain("You don’t need to know the right terms or have everything figured out.");
    expect(page).toContain('href="#starting-points"');
    expect(page).toContain('href="/hubs"');
    expect(page).toContain('breadcrumbs={[{ name: "Start Here", url: "/start-with-your-situation" }]}');
    expect(page).not.toContain("title=\"Start With Your Situation\"");
  });

  it("keeps six clear starting points connected to the right existing hubs", () => {
    [
      "Support for myself",
      "Support for my child or family",
      "Help with caregiving",
      "School and learning",
      "Funding and everyday living",
      "Explore everything",
    ].forEach((label) => expect(page).toContain(label));
    [
      '/self-advocates',
      '/parents',
      '/foster-care',
      '/caregivers',
      '/education',
      '/funding',
      '/housing',
      '/technology',
      '/hubs',
    ].forEach((href) => expect(page.includes(`href="${href}"`) || page.includes(`href: "${href}"`)).toBe(true));
  });

  it("keeps practical shortcuts, urgent support, and location browsing honest", () => {
    [
      '/conditions',
      '/parents/newly-diagnosed',
      '/directory',
      '/advocates',
      '/veterans',
      '/future-planning',
      '/crisis',
    ].forEach((href) => expect(page.includes(`href="${href}"`) || page.includes(`href: "${href}"`)).toBe(true));
    expect(page).toContain("Programs and services vary by country and region.");
    expect(page).toContain("does not filter every guide or resource on this page");
    expect(page).toContain('[aria-label="Select your location"]');
    expect(page).toContain("Need immediate crisis or safety information?");
  });

  it("keeps Magazine and contribution paths secondary to support pathways", () => {
    expect(page).toContain("Discover Ability Village Magazine");
    expect(page).toContain('href="/magazine"');
    expect(page).toContain("Exploring the Magazine is optional");
    expect(page).toContain("Want to contribute?");
    expect(page).toContain('href="/get-involved"');
  });

  it("aligns the homepage first-visit action with Start Here while keeping hubs distinct", () => {
    expect(home).toContain("A clear starting place for disability support.");
    expect(home).toContain("Three ways to begin");
    expect(home).toContain('href="/start-with-your-situation"');
    expect(home).toContain("Explore our hubs");
    expect(home).toContain('href="/hubs"');
    expect(home).not.toContain("HERO_START_HERE_HUBS");
  });
});
