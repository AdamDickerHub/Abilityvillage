import express, { type Express, type Request, type Response } from "express";
import Stripe from "stripe";
import { sql } from "drizzle-orm";
import { getDb } from "./db";
import { notifyOwner } from "./_core/notification";

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Stripe is not configured");
  return new Stripe(key);
}

export async function completeSponsorshipCheckout(session: Stripe.Checkout.Session) {
  const campaignId = Number(session.metadata?.campaign_id ?? 0);
  if (!campaignId) return;
  const db = await getDb(); if (!db) throw new Error("Database unavailable");
  const existing = ((await db.execute(sql`SELECT status FROM sponsorship_campaigns WHERE id=${campaignId} LIMIT 1`)) as unknown as [Record<string, unknown>[], unknown])[0]?.[0];
  if (!existing || ["purchased", "pending_approval", "approved", "active"].includes(String(existing.status))) return;
  const paymentIntentId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null;
  await db.execute(sql`UPDATE sponsorship_campaigns SET status='purchased',stripe_customer_id=${typeof session.customer === "string" ? session.customer : session.customer?.id ?? null},stripe_checkout_session_id=${session.id},stripe_payment_intent_id=${paymentIntentId} WHERE id=${campaignId} AND status IN ('draft','pending_payment')`);
  await db.execute(sql`UPDATE sponsorship_placements SET status='pending_approval' WHERE campaign_id=${campaignId} AND status='draft'`);
  const campaign = ((await db.execute(sql`SELECT c.name,c.quote_cents,c.currency,sp.organization_name,sp.contact_name,sp.contact_email,GROUP_CONCAT(i.label SEPARATOR ', ') AS placements FROM sponsorship_campaigns c JOIN sponsor_profiles sp ON sp.id=c.sponsor_profile_id LEFT JOIN sponsorship_placements p ON p.campaign_id=c.id LEFT JOIN sponsorship_inventory i ON i.id=p.inventory_id WHERE c.id=${campaignId} GROUP BY c.id`)) as unknown as [Record<string, unknown>[], unknown])[0]?.[0];
  if (campaign) void notifyOwner({ title: `New AbilityVillage sponsor awaiting approval — ${String(campaign.organization_name)}`, content: `${String(campaign.organization_name)} completed secure checkout for “${String(campaign.name)}”. Contact: ${String(campaign.contact_name)} (${String(campaign.contact_email)}). Placements: ${String(campaign.placements ?? "not supplied")}. Amount: ${String(campaign.currency).toUpperCase()} ${Number(campaign.quote_cents ?? 0) / 100}. The campaign remains non-public until administrator approval.` });
}

/**
 * Confirms checkouts by asking Stripe directly, so payments complete without a webhook
 * (the Stripe account's webhook destinations are shared by every U-Suite app).
 * Safe to repeat: completion only moves draft/pending_payment campaigns.
 */
export async function confirmSponsorshipCheckout(sessionId: string): Promise<boolean> {
  const session = await getStripe().checkout.sessions.retrieve(sessionId);
  if (session.status !== "complete" || session.payment_status !== "paid") return false;
  await completeSponsorshipCheckout(session);
  return true;
}

/** Daily backup: settle any checkout that was paid but never confirmed in the browser. */
export async function sweepPendingSponsorshipCheckouts(): Promise<{ checked: number; completed: number }> {
  if (!process.env.STRIPE_SECRET_KEY) return { checked: 0, completed: 0 };
  const db = await getDb(); if (!db) throw new Error("Database unavailable");
  const rows = ((await db.execute(sql`SELECT stripe_checkout_session_id AS sessionId FROM sponsorship_campaigns WHERE status='pending_payment' AND stripe_checkout_session_id IS NOT NULL LIMIT 50`)) as unknown as [Record<string, unknown>[], unknown])[0] ?? [];
  let completed = 0;
  for (const row of rows) {
    try { if (await confirmSponsorshipCheckout(String(row.sessionId))) completed += 1; } catch (error) { console.error("[Sponsorship sweep]", error instanceof Error ? error.message : error); }
  }
  return { checked: rows.length, completed };
}

export function registerSponsorshipStripeWebhook(app: Express) {
  app.post("/api/stripe/webhook", express.raw({ type: "application/json" }), async (req: Request, res: Response) => {
    const signature = req.headers["stripe-signature"];
    if (typeof signature !== "string" || !process.env.STRIPE_WEBHOOK_SECRET) return res.status(400).send("Missing Stripe signature");
    let event: Stripe.Event;
    try { event = getStripe().webhooks.constructEvent(req.body, signature, process.env.STRIPE_WEBHOOK_SECRET); }
    catch (error) { return res.status(400).send(`Webhook Error: ${error instanceof Error ? error.message : "Invalid signature"}`); }
    try { if (event.type === "checkout.session.completed") await completeSponsorshipCheckout(event.data.object as Stripe.Checkout.Session); return res.json({ received: true }); }
    catch (error) { console.error("[Sponsorship Stripe webhook]", error); return res.status(500).json({ received: false }); }
  });
}
