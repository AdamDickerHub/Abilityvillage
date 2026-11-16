import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = "/home/ubuntu/abilityhub";
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

describe("Homepage hero video", () => {
  it("uses the managed user-supplied video in the right side of the homepage hero, not Google Photos or the Dentistry hero", () => {
    const home = read("client/src/pages/Home.tsx");
    const dentistry = read("client/src/pages/Dentistry.tsx");
    expect(home).toContain('aria-labelledby="home-hero-video-heading"');
    expect(home).toContain("lg:grid-cols-[minmax(0,1.08fr)_minmax(19rem,.64fr)]");
    expect(home).toContain("/manus-storage/ability-village-community-overview-854w_fd03e9c4.mp4");
    expect(home).toContain("poster={ABILITY_VILLAGE_LOGO.src}");
    expect(home).toContain("object-contain");
    expect(home).not.toContain("ability-village-community-overview-poster_8eebe010.jpg");
    expect(home).not.toContain("photos.app.goo.gl");
    expect(home).not.toContain("photos.google.com");
    expect(dentistry).not.toContain("ability-village-community-overview-silent-854w");
    expect(dentistry).not.toContain("dentistry-hero-video-heading");
    expect(dentistry).not.toContain("heroAside={");
  });

  it("keeps the audible homepage video explicitly user-controlled and provides visible context", () => {
    const home = read("client/src/pages/Home.tsx");
    expect(home).toContain("controls");
    expect(home).toContain("playsInline");
    expect(home).toContain('preload="metadata"');
    expect(home).toContain('aria-describedby="home-hero-video-summary"');
    expect(home).toContain('id="home-hero-video-heading"');
    expect(home).toContain('id="home-hero-video-summary"');
    expect(home).toContain("1:10 · overview video");
    expect(home).toContain("An illustrated overview");
    expect(home).toContain("It does not provide individual guidance or a recommendation.");
    expect(home).not.toContain("autoPlay");
  });
});
