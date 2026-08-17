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

async function completeSponsorshipCheckout(session: Stripe.Checkout.Session) {
  const campaignId = Number(session.metadata?.campaign_id ?? 0);
  if (!campaignId) return;
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const paymentIntentId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null;
  await db.execute(sql`UPDATE sponsorship_campaigns SET status='purchased', stripe_customer_id=${typeof session.customer === "string" ? session.customer : session.customer?.id ?? null}, stripe_checkout_session_id=${session.id}, stripe_payment_intent_id=${paymentIntentId} WHERE id=${campaignId} AND status IN ('draft','pending_payment')`);
  await db.execute(sql`UPDATE sponsorship_placements SET status='pending_approval' WHERE campaign_id=${campaignId} AND status='draft'`);
  const [rows] = await db.execute(sql`SELECT c.name, c.quote_cents, c.currency, sp.organization_name, sp.contact_name, sp.contact_email, sp.website_url, GROUP_CONCAT(i.label SEPARATOR ', ') AS placements FROM sponsorship_campaigns c JOIN sponsor_profiles sp ON sp.id=c.sponsor_profile_id LEFT JOIN sponsorship_placements p ON p.campaign_id=c.id LEFT JOIN sponsorship_inventory i ON i.id=p.inventory_id WHERE c.id=${campaignId} GROUP BY c.id`) as unknown as [Record<string, unknown>[], unknown];
  const campaign = rows[0];
  if (campaign) {
    void notifyOwner({
      title: `New AbilityVillage sponsor awaiting approval — ${String(campaign.organization_name)}`,
      content: `${String(campaign.organization_name)} completed sponsorship checkout for “${String(campaign.name)}”. Contact: ${String(campaign.contact_name)} (${String(campaign.contact_email)}). Website: ${String(campaign.website_url ?? "not supplied")}. Placements: ${String(campaign.placements ?? "not supplied")}. Amount: ${String(campaign.currency).toUpperCase()} ${Number(campaign.quote_cents ?? 0) / 100}. The campaign remains non-public until administrator approval.`,
    });
  }
}

export function registerSponsorshipStripeWebhook(app: Express) {
  app.post("/api/stripe/webhook", express.raw({ type: "application/json" }), async (req: Request, res: Response) => {
    const signature = req.headers["stripe-signature"];
    if (typeof signature !== "string" || !process.env.STRIPE_WEBHOOK_SECRET) return res.status(400).send("Missing Stripe signature");
    let event: Stripe.Event;
    try {
      event = getStripe().webhooks.constructEvent(req.body, signature, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (error) {
      return res.status(400).send(`Webhook Error: ${error instanceof Error ? error.message : "Invalid signature"}`);
    }
    if (event.id.startsWith("evt_test_")) {
      console.log("[Webhook] Test event detected, returning verification response");
      return res.json({ verified: true });
    }
    try {
      if (event.type === "checkout.session.completed") await completeSponsorshipCheckout(event.data.object as Stripe.Checkout.Session);
      return res.json({ received: true });
    } catch (error) {
      console.error("[Sponsorship Stripe webhook]", error);
      return res.status(500).json({ received: false });
    }
  });
}
