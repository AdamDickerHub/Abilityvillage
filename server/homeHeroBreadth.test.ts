import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const home = readFileSync(resolve(import.meta.dirname, "../client/src/pages/Home.tsx"), "utf8");
const hero = home.slice(
  home.indexOf('<section className="relative isolate overflow-hidden bg-slate-950">'),
  home.indexOf('<section className="border-b border-slate-200 bg-slate-50'),
);
const text = (value: string) => value.replace(/\s+/g, " ").trim();
const paragraphs = [...hero.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map((match) => text(match[1]));
const heading = text(hero.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "");
const eyebrow = paragraphs[0] ?? "";
const intro = paragraphs[1] ?? "";

 describe("Homepage hero breadth", () => {
  it("places the exact inclusive mission copy in the actual public hero", () => {
    expect(eyebrow).toBe("Practical resources for every stage of life.");
    expect(heading).toBe("One community. Many needs. A clearer path forward.");
    expect(intro).toBe("Ability Village helps individuals, families, caregivers, and communities find, understand, and use practical resources for real life. Explore guidance for health, education, everyday living, and work, alongside resources for veterans, accessibility, and belonging.");
    expect(hero).not.toContain("A clear starting place for disability support.");
  });

  it("retains the current hero MP4, logo poster, and original CTA destinations and labels", () => {
    expect(hero).toContain('<source src="/manus-storage/ability-village-community-overview-854w_fd03e9c4.mp4" type="video/mp4" />');
    expect(hero).toContain("poster={ABILITY_VILLAGE_LOGO.src}");
    expect(hero).toContain('aria-describedby="home-hero-video-summary"');
    expect(hero).toContain("controls");
    expect(hero).toContain("playsInline");
    expect(hero).toContain('preload="metadata"');
    expect(hero).not.toContain("autoPlay");
    const actions = [...hero.matchAll(/<Link href="([^"]+)"[^>]*>([\s\S]*?)<\/Link>/g)]
      .map((match) => ({ href: match[1], label: text(match[2].replace(/<[^>]+>/g, "")) }));
    expect(actions).toEqual([
      { href: "/start-with-your-situation", label: "Start here" },
      { href: "/hubs", label: "Explore our hubs" },
    ]);
  });

  it("adds no invented figures or service guarantees and leaves hub counts registry-derived", () => {
    const copy = `${eyebrow} ${heading} ${intro}`;
    expect(copy).not.toMatch(/\d|\b(?:thousands|millions|guaranteed|every solution|all solutions)\b/i);
    expect(home).toContain("action: `Browse ${HUB_ARCHITECTURE.length} hubs`");
    expect(home).toContain("View all {HUB_ARCHITECTURE.length} hubs");
    expect(home).toContain('description="Practical resource hubs for individuals, families, caregivers, and communities across health, education, everyday living, work, veterans, accessibility, and belonging."');
  });
});
