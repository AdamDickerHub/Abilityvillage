import { describe, expect, it } from "vitest";
import { HUB_WEBSITE_INDEX, PUBLIC_HUB_WEBSITE_KEYS } from "../shared/hubWebsiteIndex";
import { ADDITIONAL_HUB_NAMES, HUB_NAV, HUB_NAV_GROUPS } from "../shared/hubNavIndex";
import { PUBLIC_HUB_WEBSITE_KEYS as SOURCE_KEYS } from "../shared/hubWebsiteContent";
import { buildHubWebsiteIndex } from "../scripts/generate-hub-website-index";
import { buildHubNavIndex } from "../scripts/generate-hub-nav-index";

// The menu, footer, home page and SEO tags read these small generated indexes
// instead of the full hub content. If one fails, rerun its generator script.
describe("generated hub indexes", () => {
  it("hub website index matches hubWebsiteContent (scripts/generate-hub-website-index.ts)", () => {
    expect(HUB_WEBSITE_INDEX).toEqual(buildHubWebsiteIndex());
    expect(PUBLIC_HUB_WEBSITE_KEYS).toEqual([...SOURCE_KEYS]);
  });

  it("hub navigation index matches hubArchitecture (scripts/generate-hub-nav-index.ts)", () => {
    const fresh = buildHubNavIndex();
    expect(HUB_NAV_GROUPS).toEqual(fresh.groups);
    expect(HUB_NAV).toEqual(fresh.hubs);
    expect(ADDITIONAL_HUB_NAMES).toEqual(fresh.additional);
  });
});
