import { describe, expect, it } from "vitest";
import { hashOutrankToken, issueOutrankToken, OUTRANK_TOKEN_SETTING_KEY } from "./outrankToken";

describe("Outrank administrator-issued tokens", () => {
  it("issues a high-entropy raw token while retaining only a deterministic SHA-256 hash", () => {
    const token = issueOutrankToken();
    expect(token).toMatch(/^[A-Za-z0-9_-]{40,}$/);
    expect(hashOutrankToken(token)).toMatch(/^[a-f0-9]{64}$/);
    expect(OUTRANK_TOKEN_SETTING_KEY).toBe("security.outrankWebhookTokenSha256");
  });

  it("invalidates an earlier token when a replacement hash is stored", () => {
    const first = issueOutrankToken();
    const replacement = issueOutrankToken();
    const storedHash = hashOutrankToken(replacement);
    expect(first).not.toBe(replacement);
    expect(hashOutrankToken(first)).not.toBe(storedHash);
    expect(hashOutrankToken(replacement)).toBe(storedHash);
  });
});
