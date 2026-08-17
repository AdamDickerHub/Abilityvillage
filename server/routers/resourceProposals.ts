import { TRPCError } from "@trpc/server";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "../db";
import { confirmationEmailShell, escapeEmailHtml, sendEmail } from "../_core/email";
import { protectedProcedure, router } from "../_core/trpc";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Administrator access required" });
  }
  return next({ ctx });
});

const asRows = (result: unknown) => (result as [Record<string, unknown>[], unknown])[0] ?? [];

function toProposal(row: Record<string, unknown>) {
  const sources = String(row.official_sources ?? "")
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const [label, url] = line.split("|");
      return { label: label?.trim() ?? "Official source", url: url?.trim() ?? "" };
    });

  return {
    id: Number(row.id),
    title: String(row.title),
    summary: String(row.summary),
    rationale: row.rationale ? String(row.rationale) : "",
    safeguards: row.safeguards ? String(row.safeguards) : "",
    sources,
    sourceKind: String(row.source_kind) as "internal" | "submitted",
    submitterName: row.submitter_name ? String(row.submitter_name) : null,
    submitterEmail: row.submitter_email ? String(row.submitter_email) : null,
    status: String(row.status) as "pending" | "approved" | "denied",
    adminDecisionNote: row.admin_decision_note ? String(row.admin_decision_note) : "",
    decidedAt: row.decided_at ? new Date(String(row.decided_at)) : null,
    decisionEmailStatus: String(row.decision_email_status) as "not_applicable" | "pending" | "sent" | "failed",
  };
}

export const resourceProposalsRouter = router({
  listAdmin: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const rows = asRows(await db.execute(sql`SELECT * FROM resource_proposals ORDER BY CASE status WHEN 'pending' THEN 0 ELSE 1 END, created_at DESC`));
    return rows.map(toProposal);
  }),

  decide: adminProcedure.input(z.object({
    id: z.number().int().positive(),
    decision: z.enum(["approved", "denied"]),
    adminDecisionNote: z.string().trim().max(2000).optional(),
  })).mutation(async ({ ctx, input }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

    const rows = asRows(await db.execute(sql`SELECT * FROM resource_proposals WHERE id = ${input.id} LIMIT 1`));
    const proposal = rows[0];
    if (!proposal) throw new TRPCError({ code: "NOT_FOUND", message: "Resource proposal not found" });
    if (String(proposal.status) !== "pending") {
      throw new TRPCError({ code: "BAD_REQUEST", message: "This proposal already has a recorded decision." });
    }

    const submitterEmail = proposal.submitter_email ? String(proposal.submitter_email) : null;
    const emailRequired = Boolean(submitterEmail);
    await db.execute(sql`
      UPDATE resource_proposals
      SET status = ${input.decision}, admin_decision_note = ${input.adminDecisionNote || null},
          decided_by_user_id = ${ctx.user.id}, decided_at = NOW(),
          decision_email_status = ${emailRequired ? "pending" : "not_applicable"}
      WHERE id = ${input.id}
    `);

    let emailSent = false;
    if (submitterEmail) {
      const approved = input.decision === "approved";
      const title = escapeEmailHtml(String(proposal.title));
      emailSent = await sendEmail({
        to: submitterEmail,
        subject: `Ability Village resource proposal ${approved ? "approved" : "not approved"}: ${String(proposal.title)}`,
        text: approved
          ? `Thank you for your resource proposal, ${String(proposal.submitter_name || "there")}. Ability Village has approved “${String(proposal.title)}” for a separate content-planning review. Approval does not mean the proposal is public yet. We will contact you if further information is needed.`
          : `Thank you for your resource proposal, ${String(proposal.submitter_name || "there")}. Ability Village is not moving forward with “${String(proposal.title)}” at this time. We appreciate the time you took to share it.`,
        html: confirmationEmailShell(
          approved ? "Your resource proposal has been approved" : "Resource proposal decision",
          approved
            ? `<p>Thank you for your proposal. Ability Village has approved <strong>${title}</strong> for a separate content-planning review.</p><p>Approval does not mean the proposal is public yet. We will contact you if further information is needed.</p>`
            : `<p>Thank you for your proposal. Ability Village is not moving forward with <strong>${title}</strong> at this time.</p><p>We appreciate the time you took to share it.</p>`,
        ),
      });
      await db.execute(sql`
        UPDATE resource_proposals
        SET decision_email_status = ${emailSent ? "sent" : "failed"},
            decision_email_sent_at = ${emailSent ? new Date() : null}
        WHERE id = ${input.id}
      `);
    }

    return { success: true, emailSent, emailRequired };
  }),
});
