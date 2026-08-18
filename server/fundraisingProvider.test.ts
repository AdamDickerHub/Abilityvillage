import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getFundraisingEmailTemplate, hasValidFundraisingProviderToken, parseFundraisingWebhook } from "./fundraisingProvider";

const givePage = readFileSync(new URL("../client/src/pages/Give.tsx", import.meta.url), "utf8");
const pendingPanel = readFileSync(new URL("../client/src/components/DonationPendingPanel.tsx", import.meta.url), "utf8");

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

  it("keeps public contribution controls explicitly pending and avoids live-payment or charity claims", () => {
    expect(givePage).toContain("No donation processing, progress numbers, or donor statistics are displayed");
    expect(givePage).not.toContain(">Donate now<");
    expect(givePage).not.toContain("Charitable giving remains");
    expect(pendingPanel).toContain("Financial contributions are not active yet.");
    expect(pendingPanel).toContain("No contribution processing is available");
  });
});
