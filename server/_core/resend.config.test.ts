import { describe, expect, it } from "vitest";

const apiKey = process.env.RESEND_API_KEY;
const fromEmail = process.env.RESEND_FROM_EMAIL;

describe("Resend confirmation-email configuration", () => {
  // Live credential check: it calls the Resend API with the deployment's real key, so it only
  // runs where RESEND_API_KEY and RESEND_FROM_EMAIL are configured (for example a Vercel
  // environment pulled locally). It is skipped in plain local/CI runs without those secrets.
  it.skipIf(!apiKey || !fromEmail)("accepts the configured API key and sender identity", async () => {
    expect(apiKey, "RESEND_API_KEY must be configured").toBeTruthy();
    expect(fromEmail, "RESEND_FROM_EMAIL must be configured").toContain("@");

    const response = await fetch("https://api.resend.com/domains", {
      headers: { Authorization: `Bearer ${apiKey}` },
    });

    expect(response.ok, `Resend credential check failed with ${response.status}`).toBe(true);
  }, 20_000);
});
