import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const source = (path: string) => readFileSync(resolve(root, path), "utf8");
const page = source("client/src/pages/StartWithYourSituation.tsx");
const home = source("client/src/pages/Home.tsx");

describe("Start Here redesign", () => {
  it("uses one welcoming H1 with a low-pressure first-time-visitor introduction", () => {
    expect(page).toContain('title="Start Here"');
    expect(page).toContain("What would make today easier?");
    expect(page).toContain("You do not need the right words, a diagnosis, or a complete plan to begin.");
    expect(page).toContain("Start with the closest question");
    expect(page).toContain('href="#starting-points"');
    expect(page).toContain('href="/hubs"');
    expect(page).toContain('breadcrumbs={[{ name: "Start Here", url: "/start-with-your-situation" }]}');
    expect(page).not.toContain("title=\"Start With Your Situation\"");
  });

  it("keeps six clear starting points connected to the right existing hubs", () => {
    [
      "I’m looking for support for myself",
      "I’m supporting a child or family member",
      "I need help with caregiving",
      "I have a school or learning question",
      "Looking for everyday support?",
      "None of these feels quite right?",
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
    expect(page).toContain("does not filter every guide or resource here");
    expect(page).toContain('[data-testid="location-selector-trigger"]');
    expect(page).toContain("Need immediate crisis or safety information?");
  });

  it("keeps Magazine and contribution paths secondary to support pathways", () => {
    expect(page).toContain("Discover Ability Village Magazine");
    expect(page).toContain('href="/magazine"');
    expect(page).toContain("free website resources remain available to everyone");
    expect(page).toContain("Want to contribute?");
    expect(page).toContain('href="/get-involved"');
  });

  it("uses one readable route list rather than repeating boxed-card grids", () => {
    expect(page).toContain("function StartingPointRow");
    expect(page).toContain("Choose the closest path.");
    expect(page).toContain("There is no perfect choice and no required order.");
    expect(page).not.toContain("min-h-[15rem]");
    expect(page).not.toContain("shadow-sm");
  });

  it("adds an optional, device-only path finder with specific route previews", () => {
    expect(page).toContain("function QuickPathFinder");
    expect(page).toContain("Not sure where to begin?");
    expect(page).toContain("Your choice stays on this page");
    expect(page).toContain('role="status"');
    expect(page).toContain('aria-live="polite"');
    expect(page).toContain('id="quick-path-suggestion"');
    expect(page).toContain('scrollIntoView({ behavior: "smooth", block: "nearest" })');
    expect(page).toContain("You’ll find rights, communication, work, planning, and everyday-life support.");
    expect(page).toContain("You’ll find family guides, care and school support, and help through changing needs.");
    expect(page).toContain("You’ll find care-planning tools, respite ideas, care-team preparation, and support for you.");
    expect(page).toContain("You’ll find education guides, school planning support, and practical next questions.");
    expect(page).not.toContain("localStorage");
    expect(page).not.toContain("sessionStorage");
    expect(page).not.toContain("trpc.");
  });

  it("adds a decorative Start Here sign beside the desktop welcome copy", () => {
    expect(page).toContain('data-testid="start-here-hero-sign"');
    expect(page).toContain("Ability Village");
    expect(page).toContain("Choose a path");
    expect(page).toContain("hidden min-h-[280px]");
  });

  it("keeps the redesigned homepage's first-visit paths clear while keeping hubs distinct", () => {
    // The home page redesign replaced the "Three ways to begin" Start Here block with a search,
    // two direct paths (directory and conditions), an always-visible crisis link, and the hub grid.
    expect(home).toContain("Disability support, guides and services in one place");
    expect(home).toContain('<Link href="/crisis-support"');
    expect(home).toContain("Need help now? Crisis support");
    expect(home).toContain("Find support near you");
    expect(home).toContain("Browse conditions");
    expect(home).toContain("Choose a hub");
    expect(home).toContain('href="/hubs"');
    expect(home.match(/<h1\b/g)).toHaveLength(1);
    expect(home).not.toContain("HERO_START_HERE_HUBS");
  });
});
