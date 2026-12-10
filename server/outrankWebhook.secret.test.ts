import express from "express";
import { createServer } from "node:http";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { ENV } from "./_core/env";
import { hasValidOutrankToken, registerOutrankWebhook } from "./outrankWebhook";

let server: ReturnType<typeof createServer> | undefined;
let baseUrl = "";
// The configured-token checks need the real OUTRANK webhook secret in the
// environment; without it they are skipped (the token-matching unit test still runs).
const tokenConfigured = /.{32,}/.test(ENV.outrankWebhookToken ?? "");

beforeAll(async () => {
  if (!tokenConfigured) return;
  const app = express();
  app.use(express.json());
  registerOutrankWebhook(app);
  server = createServer(app);
  await new Promise<void>(resolve => server!.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Webhook test server did not start.");
  baseUrl = `http://127.0.0.1:${address.port}`;
});

afterAll(async () => {
  if (server) await new Promise<void>(resolve => server!.close(() => resolve()));
});

describe("configured Outrank webhook token", () => {
  it.skipIf(!tokenConfigured)("exposes only configuration readiness, never the configured token", async () => {
    const response = await fetch(`${baseUrl}/api/webhooks/outrank/status`);
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ configured: true });
  });

  it.skipIf(!tokenConfigured)("authenticates the configured token at the HTTP receiver", async () => {
    const response = await fetch(`${baseUrl}/api/webhooks/outrank`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${ENV.outrankWebhookToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ event_type: "update_article", data: {} }),
    });

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toMatchObject({ error: "Malformed Outrank webhook payload." });
  });

  it("uses constant-time exact matching for Bearer tokens", () => {
    expect(hasValidOutrankToken("Bearer configured-token", "configured-token")).toBe(true);
    expect(hasValidOutrankToken("Bearer configured-token-extra", "configured-token")).toBe(false);
    expect(hasValidOutrankToken("Token configured-token", "configured-token")).toBe(false);
  });
});
