import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const component = readFileSync(resolve(root, "client/src/components/HubStartHereVideo.tsx"), "utf8");
const pathways = readFileSync(resolve(root, "client/src/components/HubTaskPathways.tsx"), "utf8");

describe("leading hub Start Here videos", () => {
  it("limits optional guides to the four approved hub routes", () => {
    for (const hub of ["parents", "caregivers", "education", "veterans"]) {
      expect(component).toContain(`${hub}: {`);
    }
    expect(component).not.toContain("foster-care: {");
    expect(pathways).toContain("<HubStartHereVideo hub={hub} />");
  });

  it("uses managed video and caption assets without autoplay or sound claims", () => {
    expect(component).toContain("/manus-storage/parents-start-here_41fa4ca6.mp4");
    expect(component).toContain("/manus-storage/caregivers-start-here_fbb7ba59.mp4");
    expect(component).toContain("/manus-storage/education-start-here_4f6e9df0.mp4");
    expect(component).toContain("/manus-storage/veterans-start-here_08747f93.mp4");
    expect(component).toContain("/manus-storage/parents-planning-desk_8688de4c.png");
    expect(component).toContain("poster={guide.posterSrc}");
    expect(component).toContain('kind="captions"');
    expect(component).toContain("controls");
    expect(component).toContain('preload="metadata"');
    expect(component).toContain("playsInline");
    expect(component).not.toContain("autoPlay");
    expect(component).toContain("This silent guide mirrors the three paths above");
  });

  it("provides the full three-step content as a visible transcript", () => {
    expect(component).toContain("Read the video transcript");
    expect(component).toContain("New diagnosis or changing needs");
    expect(component).toContain("Respite & backup care");
    expect(component).toContain("Prepare for an IEP or support meeting");
    expect(component).toContain("Benefits, health & everyday needs");
    expect(component).toContain("Choose one next step.");
  });
});
