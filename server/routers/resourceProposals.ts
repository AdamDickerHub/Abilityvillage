import { TRPCError } from "@trpc/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { resourceProposals } from "../../drizzle/schema";
import { getDb } from "../db";
import { notifyOwner } from "../_core/notification";
import { adminProcedure, publicProcedure, router } from "../_core/trpc";

const proposalInput = z.object({
  title: z.string().min(5).max(256),
  summary: z.string().min(20).max(8_000),
  rationale: z.string().max(8_000).optional(),
  safeguards: z.string().max(8_000).optional(),
  officialSources: z.string().max(8_000).optional(),
  submitterName: z.string().max(256).optional(),
  submitterEmail: z.string().email().max(320).optional(),
});

const reviewInput = z.object({
  id: z.number().int().positive(),
  decision: z.enum(["approve", "reject"]),
  adminNotes: z.string().max(3_000).optional(),
}).superRefine((value, ctx) => {
  if (value.decision === "reject" && !value.adminNotes?.trim()) {
    ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." });
  }
});

export const resourceProposalsRouter = router({
  submit: publicProcedure.input(proposalInput).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const result = await db.insert(resourceProposals).values({
      title: input.title,
      summary: input.summary,
      rationale: input.rationale ?? null,
      safeguards: input.safeguards ?? null,
      officialSources: input.officialSources ?? null,
      sourceKind: "submitted",
      submitterName: input.submitterName ?? ctx.user?.name ?? null,
      submitterEmail: input.submitterEmail ?? ctx.user?.email ?? null,
      status: "pending",
    });
    void notifyOwner({
      title: "New resource proposal awaiting approval",
      content: `“${input.title}” is private and awaiting an individual administrator decision.`,
    });
    return { id: Number(result[0].insertId), success: true };
  }),

  adminList: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    return db.select().from(resourceProposals).orderBy(desc(resourceProposals.createdAt)).limit(300);
  }),

  review: adminProcedure.input(reviewInput).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    const status = input.decision === "approve" ? "approved" : "denied";
    await db.update(resourceProposals).set({
      status,
      adminDecisionNote: input.adminNotes?.trim() || null,
      decidedByUserId: ctx.user.id,
      decidedAt: new Date(),
    }).where(eq(resourceProposals.id, input.id));
    return { success: true, status };
  }),
});
