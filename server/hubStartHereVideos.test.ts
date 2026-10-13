import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";

const root = process.cwd();
const component = readFileSync(resolve(root, "client/src/components/HubStartHereVideo.tsx"), "utf8");
const pathways = readFileSync(resolve(root, "client/src/components/HubTaskPathways.tsx"), "utf8");

function hubConfigNeedle(hubId: string) {
  return hubId.includes("-") ? `"${hubId}": {` : `${hubId}: {`;
}

describe("Start Here videos across Resource Hubs", () => {
  it("provides one optional guide for every canonical hub", () => {
    expect(HUB_ARCHITECTURE).toHaveLength(16);
    for (const hub of HUB_ARCHITECTURE) {
      expect(component).toContain(hubConfigNeedle(hub.id));
    }
    expect(pathways).toContain("<HubStartHereVideo hub={hub} />");
  });

  it("uses managed videos and posters with same-origin captions without autoplay or sound claims", () => {
    expect(component.match(/videoSrc: "\/manus-storage\/[^"\n]+\.mp4"/g)).toHaveLength(16);
    expect(component.match(/captionSrc: "\/start-here-captions\/[^"\n]+\.vtt"/g)).toHaveLength(16);
    expect(component.match(/posterSrc: "\/manus-storage\/[^"\n]+\.png"/g)).toHaveLength(16);
    expect(component).not.toContain('captionSrc: "/manus-storage/');
    expect(component).toContain("poster={guide.posterSrc}");
    expect(component).toContain('kind="captions"');
    expect(component).toContain("controls");
    expect(component).toContain('preload="metadata"');
    expect(component).toContain("playsInline");
    expect(component).not.toContain("autoPlay");
    expect(component).toContain("This silent guide mirrors the three paths above");
  });

  it("keeps every canonical three-step path available in a visible transcript", () => {
    expect(component).toContain("Read the video transcript");
    expect(component).toContain("Choose one next step.");
    for (const hub of HUB_ARCHITECTURE) {
      for (const topic of hub.topics) {
        expect(component).toContain(topic.label);
      }
    }
  });
});
