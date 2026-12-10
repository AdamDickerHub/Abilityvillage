import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";
import { ADDITIONAL_HUBS } from "../shared/additionalHubIndex";

const root = process.cwd();
const component = readFileSync(resolve(root, "client/src/components/HubStartHereVideo.tsx"), "utf8");
// The video moved from the task pathways into the supplemental hub content below them.
const supplemental = readFileSync(resolve(root, "client/src/components/HubSupplementalContent.tsx"), "utf8");

// Start Here videos exist for the original 16 Resource Hubs. The site now has 32 hubs: the
// 12 single-page additional hubs and the later New Roots, Gardening, Faith and Finance hubs
// have no video, and the component renders nothing for them.
const LATER_HUB_IDS = new Set<string>([...ADDITIONAL_HUBS.map(hub => hub.id), "new-roots", "gardening", "faith", "finance"]);
const VIDEO_HUBS = HUB_ARCHITECTURE.filter(hub => !LATER_HUB_IDS.has(hub.id));

function hubConfigNeedle(hubId: string) {
  return hubId.includes("-") ? `"${hubId}": {` : `${hubId}: {`;
}

describe("Start Here videos across Resource Hubs", () => {
  it("provides one optional guide for every canonical hub", () => {
    expect(HUB_ARCHITECTURE).toHaveLength(32);
    expect(VIDEO_HUBS).toHaveLength(16);
    for (const hub of VIDEO_HUBS) {
      expect(component).toContain(hubConfigNeedle(hub.id));
    }
    for (const id of LATER_HUB_IDS) expect(component).not.toContain(hubConfigNeedle(id));
    expect(component).toContain("if (!guide) return null;");
    expect(supplemental).toContain("<HubStartHereVideo hub={hub} />");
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
    for (const hub of VIDEO_HUBS) {
      for (const topic of hub.topics) {
        expect(component).toContain(topic.label);
      }
    }
  });
});
