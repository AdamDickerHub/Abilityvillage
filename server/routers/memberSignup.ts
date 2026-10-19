import crypto from "node:crypto";
import { and, desc, eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { memberSignupRequests } from "../../drizzle/schema";
import { getDb } from "../db";
import { confirmationEmailShell, escapeEmailHtml, sendEmail } from "../_core/email";
import { isHoneypotTriggered } from "../_core/antiSpam";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const SIGNUP_CONFIRMATION_WINDOW_MS = 1000 * 60 * 60 * 24 * 7;
const statusSchema = z.enum(["awaiting_email_confirmation", "ready_for_review", "contacted", "closed"]);

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Administrator access required" });
  return next({ ctx });
});

const publicSignupInput = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(160),
  email: z.string().trim().email("Enter a valid email address.").max(320),
  confirmEmail: z.string().trim().email("Confirm your email address.").max(320),
  postalCode: z.string().trim().min(2, "Enter your ZIP or postal code.").max(20).regex(/^[A-Za-z0-9 -]+$/, "Use letters, numbers, spaces, or hyphens only."),
  streetAddress: z.string().trim().max(512).optional(),
  websiteConfirm: z.string().max(200).optional(),
}).superRefine((value, ctx) => {
  if (value.email.toLowerCase() !== value.confirmEmail.toLowerCase()) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["confirmEmail"], message: "Email addresses do not match." });
  }
});

const hashConfirmationToken = (token: string) => crypto.createHash("sha256").update(token).digest("hex");

export const memberSignupRouter = router({
  request: publicProcedure.input(publicSignupInput).mutation(async ({ input }) => {
    // Return the same neutral response for a honeypot entry and a valid request.
    if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, confirmationEmailDelivered: false };

    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Signup storage is unavailable." });

    const email = input.email.toLowerCase();
    const token = crypto.randomUUID();
    const tokenHash = hashConfirmationToken(token);
    const expiresAt = new Date(Date.now() + SIGNUP_CONFIRMATION_WINDOW_MS);
    const address = input.streetAddress?.trim() || null;

    await db.insert(memberSignupRequests).values({
      name: input.name,
      email,
      postalCode: input.postalCode.toUpperCase(),
      streetAddress: address,
      confirmationTokenHash: tokenHash,
      confirmationExpiresAt: expiresAt,
      emailConfirmedAt: null,
      status: "awaiting_email_confirmation",
      adminNotes: null,
      reviewedByUserId: null,
      reviewedAt: null,
    }).onDuplicateKeyUpdate({
      set: {
        name: input.name,
        postalCode: input.postalCode.toUpperCase(),
        streetAddress: address,
        confirmationTokenHash: tokenHash,
        confirmationExpiresAt: expiresAt,
        emailConfirmedAt: null,
        status: "awaiting_email_confirmation",
        adminNotes: null,
        reviewedByUserId: null,
        reviewedAt: null,
      },
    });

    const confirmUrl = `https://abilityvillage.com/signup/confirm?token=${token}`;
    const confirmationEmailDelivered = await sendEmail({
      to: email,
      subject: "Confirm your Ability Village signup request",
      text: `Thanks for requesting to join Ability Village. Confirm your email address to send your private request to the Ability Village team: ${confirmUrl}\n\nIf you did not request this, you can ignore this email.`,
      html: confirmationEmailShell("Confirm your signup request", `<p>Thanks for requesting to join Ability Village.</p><p>Please confirm your email address before your private request is available to the Ability Village team.</p><p><a href="${escapeEmailHtml(confirmUrl)}" style="display:inline-block;border-radius:8px;background:#0d6e6e;padding:10px 14px;color:#ffffff;text-decoration:none;font-weight:700">Confirm email</a></p><p>If you did not request this, you can ignore this email.</p>`),
    });

    return { success: true, confirmationEmailDelivered };
  }),

  confirm: publicProcedure.input(z.object({ token: z.string().uuid() })).mutation(async ({ input }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Signup storage is unavailable." });

    const tokenHash = hashConfirmationToken(input.token);
    const now = new Date();
    const [request] = await db.select().from(memberSignupRequests).where(eq(memberSignupRequests.confirmationTokenHash, tokenHash)).limit(1);

    if (!request || request.status !== "awaiting_email_confirmation" || !request.confirmationExpiresAt || request.confirmationExpiresAt < now) {
      return { success: false };
    }

    await db.update(memberSignupRequests).set({
      emailConfirmedAt: now,
      confirmationTokenHash: null,
      confirmationExpiresAt: null,
      status: "ready_for_review",
    }).where(eq(memberSignupRequests.id, request.id));
    return { success: true };
  }),

  adminList: adminProcedure.input(z.object({ status: statusSchema.optional() }).optional()).query(async ({ input }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Signup storage is unavailable." });

    const query = db.select().from(memberSignupRequests);
    const rows = input?.status
      ? await query.where(eq(memberSignupRequests.status, input.status)).orderBy(desc(memberSignupRequests.createdAt))
      : await query.orderBy(desc(memberSignupRequests.createdAt));
    return rows;
  }),

  adminUpdate: adminProcedure.input(z.object({
    id: z.number().int().positive(),
    status: z.enum(["contacted", "closed"]),
    adminNotes: z.string().trim().max(5000).optional(),
  })).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Signup storage is unavailable." });

    const [request] = await db.select({ id: memberSignupRequests.id, status: memberSignupRequests.status })
      .from(memberSignupRequests)
      .where(eq(memberSignupRequests.id, input.id))
      .limit(1);
    if (!request) throw new TRPCError({ code: "NOT_FOUND", message: "Signup request not found." });
    if (request.status === "awaiting_email_confirmation") throw new TRPCError({ code: "BAD_REQUEST", message: "The email address must be confirmed before review." });

    await db.update(memberSignupRequests).set({
      status: input.status,
      adminNotes: input.adminNotes || null,
      reviewedByUserId: ctx.user.id,
      reviewedAt: new Date(),
    }).where(and(eq(memberSignupRequests.id, input.id), eq(memberSignupRequests.status, request.status)));

    return { success: true };
  }),
});
