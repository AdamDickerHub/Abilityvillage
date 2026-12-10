import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

// The homepage hero video section was intentionally removed in the home redesign
// (hub grid, directory and conditions). These checks keep the overview video from
// resurfacing as an autoplaying or third-party-hosted embed.
describe("Homepage hero video", () => {
  it("no longer embeds the overview video on the homepage or the Dentistry hero", () => {
    const home = read("client/src/pages/Home.tsx");
    const dentistry = read("client/src/pages/Dentistry.tsx");
    expect(home).not.toContain("<video");
    expect(home).not.toContain("autoPlay");
    expect(home).not.toContain("photos.app.goo.gl");
    expect(home).not.toContain("photos.google.com");
    expect(dentistry).not.toContain("ability-village-community-overview-silent-854w");
    expect(dentistry).not.toContain("dentistry-hero-video-heading");
    expect(dentistry).not.toContain("heroAside={");
  });
});
