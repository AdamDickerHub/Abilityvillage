import type { Express, Request, Response } from "express";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { ENV } from "./_core/env";
import { getDb } from "./db";

const webhookSchema = z.object({
  event_id: z.string().min(8).max(255),
  event_type: z.string().min(3).max(128),
  data: z.record(z.string(), z.unknown()).default({}),
});

export function hasValidFundraisingProviderToken(authorization: string | undefined, configuredToken: string) {
  return Boolean(configuredToken) && authorization === `Bearer ${configuredToken}`;
}

export function parseFundraisingWebhook(payload: unknown) {
  return webhookSchema.parse(payload);
}

export function getFundraisingEmailTemplate(kind: "acknowledgment" | "provider_connected", values: { campaignName?: string } = {}) {
  if (kind === "provider_connected") {
    return {
      subject: "AbilityVillage fundraising connection is ready for review",
      text: "A fundraising provider connection is ready for an administrator review. Donation processing remains disabled until the provider configuration is approved.",
    };
  }

  return {
    subject: "Thank you for supporting AbilityVillage",
    text: `Thank you for your support${values.campaignName ? ` of ${values.campaignName}` : ""}. This acknowledgment is prepared for use only after an approved fundraising provider confirms a completed contribution.`,
  };
}

export function registerFundraisingProviderWebhook(app: Express) {
  app.post("/api/webhooks/fundraising/gofundme-pro", async (req: Request, res: Response) => {
    if (!ENV.gofundmeProWebhookToken) {
      return res.status(503).json({ error: "Fundraising provider integration is pending configuration." });
    }
    if (!hasValidFundraisingProviderToken(req.header("authorization"), ENV.gofundmeProWebhookToken)) {
      return res.status(401).json({ error: "Invalid provider access token." });
    }

    try {
      const event = parseFundraisingWebhook(req.body);
      const db = await getDb();
      if (!db) return res.status(503).json({ error: "Fundraising audit storage is unavailable." });

      await db.execute(sql`
        INSERT INTO fundraising_webhook_events (providerEventId, providerEventType, status, processedAt)
        VALUES (${event.event_id}, ${event.event_type}, 'ignored', NOW())
        ON DUPLICATE KEY UPDATE providerEventId = providerEventId
      `);

      return res.status(202).json({
        received: true,
        status: "ignored",
        message: "Event recorded for idempotency. Donation processing is disabled until the provider connection is explicitly activated.",
      });
    } catch (error) {
      const message = error instanceof z.ZodError ? "Malformed provider webhook payload." : "Unable to record provider webhook event.";
      return res.status(400).json({ error: message });
    }
  });
}
