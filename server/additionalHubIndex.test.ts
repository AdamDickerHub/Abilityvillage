import { describe, expect, it } from "vitest";
import { ADDITIONAL_HUBS } from "../shared/additionalHubIndex";
import { buildAdditionalHubIndex } from "../scripts/generate-additional-hub-index";

describe("additional hub index", () => {
  it("matches the full hub content (run scripts/generate-additional-hub-index.ts if not)", () => {
    expect(ADDITIONAL_HUBS).toEqual(buildAdditionalHubIndex());
  });
});
