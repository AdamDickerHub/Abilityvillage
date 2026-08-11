import { describe, expect, it } from "vitest";

describe("Resend confirmation-email configuration", () => {
  it("accepts the configured API key and sender identity", async () => {
    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;

    expect(apiKey, "RESEND_API_KEY must be configured").toBeTruthy();
    expect(fromEmail, "RESEND_FROM_EMAIL must be configured").toContain("@");

    const response = await fetch("https://api.resend.com/domains", {
      headers: { Authorization: `Bearer ${apiKey}` },
    });

    expect(response.ok, `Resend credential check failed with ${response.status}`).toBe(true);
  }, 20_000);
});
