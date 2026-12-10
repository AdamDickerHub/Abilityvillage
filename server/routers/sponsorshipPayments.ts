import Stripe from "stripe";
import { TRPCError } from "@trpc/server";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "../db";
import { protectedProcedure, router } from "../_core/trpc";
import { confirmSponsorshipCheckout } from "../sponsorshipStripe";

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Secure payments are not configured yet." });
  return new Stripe(key);
}

export const sponsorshipPaymentsRouter = router({
  createCheckout: protectedProcedure.input(z.object({ campaignId: z.number().int().positive() })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const campaign = asCampaign((await db.execute(sql`SELECT c.*,sp.organization_name,sp.contact_email,GROUP_CONCAT(i.label SEPARATOR ' + ') AS placement_label FROM sponsorship_campaigns c JOIN sponsor_profiles sp ON sp.id=c.sponsor_profile_id LEFT JOIN sponsorship_placements p ON p.campaign_id=c.id LEFT JOIN sponsorship_inventory i ON i.id=p.inventory_id WHERE c.id=${input.campaignId} AND c.user_id=${ctx.user.id} GROUP BY c.id LIMIT 1`)) as unknown);
    if (!campaign) throw new TRPCError({ code: "NOT_FOUND", message: "Campaign not found" });
    if (!["draft", "pending_payment"].includes(String(campaign.status))) throw new TRPCError({ code: "BAD_REQUEST", message: "This campaign is not ready for checkout." });
    const origin = ctx.req.headers.origin || `${ctx.req.protocol}://${ctx.req.get("host")}`;
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment", customer_email: String(campaign.contact_email), client_reference_id: String(ctx.user.id), allow_promotion_codes: true,
      line_items: [{ price_data: { currency: String(campaign.currency || "usd"), product_data: { name: `AbilityVillage sponsorship: ${String(campaign.name)}`, description: String(campaign.placement_label ?? "Selected placements").slice(0, 500) }, unit_amount: Number(campaign.quote_cents) }, quantity: 1 }],
      metadata: { campaign_id: String(campaign.id), user_id: String(ctx.user.id) }, success_url: `${origin}/sponsors?checkout=success&campaign=${campaign.id}`, cancel_url: `${origin}/sponsors?checkout=cancelled&campaign=${campaign.id}`,
    });
    await db.execute(sql`UPDATE sponsorship_campaigns SET status='pending_payment',stripe_checkout_session_id=${session.id} WHERE id=${Number(campaign.id)} AND user_id=${ctx.user.id}`);
    if (!session.url) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Secure checkout could not be created." });
    return { url: session.url };
  }),
  /** Called when the buyer returns from Stripe: checks the payment with Stripe and completes it. */
  confirmCheckout: protectedProcedure.input(z.object({ campaignId: z.number().int().positive() })).mutation(async ({ input, ctx }) => {
    const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const campaign = asCampaign((await db.execute(sql`SELECT status, stripe_checkout_session_id AS sessionId FROM sponsorship_campaigns WHERE id=${input.campaignId} AND user_id=${ctx.user.id} LIMIT 1`)) as unknown);
    if (!campaign) throw new TRPCError({ code: "NOT_FOUND", message: "Campaign not found" });
    if (String(campaign.status) !== "pending_payment" || !campaign.sessionId) return { paid: String(campaign.status) !== "draft" && String(campaign.status) !== "pending_payment" };
    getStripe();
    return { paid: await confirmSponsorshipCheckout(String(campaign.sessionId)) };
  }),
});

function asCampaign(result: unknown): Record<string, unknown> | null {
  return ((result as [Record<string, unknown>[], unknown])[0] ?? [])[0] ?? null;
}
