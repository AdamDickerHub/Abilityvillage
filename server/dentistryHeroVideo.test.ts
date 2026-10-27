import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = "/home/ubuntu/abilityhub";
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

describe("Dentistry hero video", () => {
  it("uses a managed, user-supplied video in the right-side hero slot rather than embedding Google Photos", () => {
    const page = read("client/src/pages/Dentistry.tsx");
    const layout = read("client/src/components/PageLayout.tsx");
    expect(layout).toContain("heroAside?: ReactNode");
    expect(layout).toContain("heroImage && !heroAside");
    expect(layout).toContain("lg:grid-cols-[minmax(0,1fr)_minmax(18rem,.64fr)]");
    expect(page).toContain("heroAside={");
    expect(page).toContain("/manus-storage/ability-village-community-overview-silent-854w_7f096482.mp4");
    expect(page).toContain("/manus-storage/ability-village-community-overview-poster_8eebe010.jpg");
    expect(page).not.toContain("photos.app.goo.gl");
    expect(page).not.toContain("photos.google.com");
  });

  it("keeps the video explicitly user-controlled and supplies visible non-audio context", () => {
    const page = read("client/src/pages/Dentistry.tsx");
    expect(page).toContain("controls");
    expect(page).toContain("playsInline");
    expect(page).toContain('preload="metadata"');
    expect(page).toContain('aria-describedby="dentistry-hero-video-summary"');
    expect(page).toContain('id="dentistry-hero-video-heading"');
    expect(page).toContain('id="dentistry-hero-video-summary"');
    expect(page).toContain("silent illustrated overview");
    expect(page).toContain("It is not dental advice or a provider endorsement.");
    expect(page).not.toContain("autoPlay");
  });
});
