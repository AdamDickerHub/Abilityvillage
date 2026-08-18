import { createHash, randomBytes } from "node:crypto";

export const OUTRANK_TOKEN_SETTING_KEY = "security.outrankWebhookTokenSha256";

export function hashOutrankToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function issueOutrankToken() {
  return randomBytes(32).toString("base64url");
}
