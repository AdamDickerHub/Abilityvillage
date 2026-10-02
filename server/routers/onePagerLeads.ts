import { TRPCError } from "@trpc/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { onePagerLeads } from "../../drizzle/schema";
import { getDb } from "../db";
import { confirmationEmailShell, escapeEmailHtml, sendEmail } from "../_core/email";
import { notifyOwner } from "../_core/notification";
import { isHoneypotTriggered } from "../_core/antiSpam";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const audienceSchema = z.enum(["families", "veterans", "professionals"]);
const statusSchema = z.enum(["new", "contacted", "closed"]);

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
  }
  return next({ ctx });
});

const optionalText = (max: number) =>
  z.string().trim().max(max).optional().transform(value => value || undefined);

const labelForAudience = (audience: z.infer<typeof audienceSchema>) => {
  if (audience === "families") return "Families";
  if (audience === "veterans") return "Veterans & military families";
  return "Professionals & community partners";
};

export const onePagerLeadsRouter = router({
  submit: publicProcedure
    .input(z.object({
      audience: audienceSchema,
      name: z.string().trim().min(2, "Please enter your name.").max(128),
      email: z.string().trim().email("Please enter a valid email address.").max(320),
      organization: optionalText(256),
      message: optionalText(2000),
      consent: z.literal(true, { error: "Please confirm that Ability Village may follow up about this request." }),
      websiteConfirm: z.string().max(512).optional(),
    }))
    .mutation(async ({ input }) => {
      // Deliberately successful so bots cannot use this endpoint to distinguish a honeypot.
      if (isHoneypotTriggered(input.websiteConfirm)) {
        return { success: true, discarded: true, confirmationEmailSent: false } as const;
      }

      const db = await getDb();
      if (!db) {
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Lead capture is temporarily unavailable. Please try again shortly." });
      }

      const audienceLabel = labelForAudience(input.audience);
      const consentedAt = new Date();
      const result = await db.insert(onePagerLeads).values({
        audience: input.audience,
        name: input.name,
        email: input.email.toLowerCase(),
        organization: input.organization ?? null,
        message: input.message ?? null,
        consentedAt,
      });
      const leadId = Number(result[0].insertId);

      // Operational notification failures never block a visitor's request from being saved.
      void notifyOwner({
        title: `New ${audienceLabel} overview lead`,
        content: `${input.name}${input.organization ? ` from ${input.organization}` : ""} requested a follow-up from the ${audienceLabel} overview page.`,
        review: {
          queueLabel: "Overview leads",
          itemLabel: `Lead #${leadId}`,
          reviewUrl: "https://abilityvillage.com/admin/one-pager-leads",
        },
      }).catch(error => console.warn("[OnePagerLeads] Owner notification failed:", error));

      const confirmationEmailSent = await sendEmail({
        to: input.email.toLowerCase(),
        subject: "Thanks for connecting with Ability Village",
        text: `Hi ${input.name},\n\nThanks for reaching out through the Ability Village ${audienceLabel} overview. Our team has received your request and will review it.\n\nWe only use the information you submitted to follow up on this request.\n\nQuestions? Contact info@abilityvillage.com.`,
        html: confirmationEmailShell(
          "Thanks for connecting with Ability Village",
          `<p>Hi ${escapeEmailHtml(input.name)},</p><p>Thanks for reaching out through the Ability Village <strong>${escapeEmailHtml(audienceLabel)}</strong> overview. Our team has received your request and will review it.</p><p>We only use the information you submitted to follow up on this request.</p>`
        ),
      });

      return { success: true, discarded: false, confirmationEmailSent } as const;
    }),

  adminList: adminProcedure
    .input(z.object({ status: statusSchema.optional() }).optional())
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Lead storage is unavailable." });
      return db.select().from(onePagerLeads)
        .where(input?.status ? eq(onePagerLeads.status, input.status) : undefined)
        .orderBy(desc(onePagerLeads.createdAt));
    }),

  adminUpdate: adminProcedure
    .input(z.object({
      id: z.number().int().positive(),
      status: statusSchema,
      adminNotes: z.string().trim().max(4000).optional().transform(value => value || null),
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Lead storage is unavailable." });
      const result = await db.update(onePagerLeads).set({
        status: input.status,
        adminNotes: input.adminNotes,
        reviewedByUserId: ctx.user.id,
        reviewedAt: new Date(),
      }).where(eq(onePagerLeads.id, input.id));
      if (!result[0].affectedRows) throw new TRPCError({ code: "NOT_FOUND", message: "Lead not found." });
      return { success: true } as const;
    }),
});
