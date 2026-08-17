import { describe, expect, it } from "vitest";
import { getFundraisingEmailTemplate, hasValidFundraisingProviderToken, parseFundraisingWebhook } from "./fundraisingProvider";

describe("fundraising provider pending-mode safeguards", () => {
  it("requires an exact bearer token when a future provider is configured", () => {
    expect(hasValidFundraisingProviderToken("Bearer token-123", "token-123")).toBe(true);
    expect(hasValidFundraisingProviderToken("Bearer other", "token-123")).toBe(false);
    expect(hasValidFundraisingProviderToken("Bearer token-123", "")).toBe(false);
  });

  it("accepts only a minimal provider event identity and never expects donor details", () => {
    expect(parseFundraisingWebhook({ event_id: "event-12345678", event_type: "contribution.completed", data: { opaque_reference: "x" } })).toMatchObject({
      event_id: "event-12345678",
      event_type: "contribution.completed",
    });
    expect(() => parseFundraisingWebhook({ event_type: "contribution.completed" })).toThrow();
  });

  it("keeps donor acknowledgments prepared but not sent until provider activation", () => {
    expect(getFundraisingEmailTemplate("acknowledgment", { campaignName: "Build the Village" }).text).toContain("only after an approved fundraising provider confirms");
  });
});
