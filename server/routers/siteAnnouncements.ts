import { TRPCError } from "@trpc/server";
import { and, asc, desc, eq, gte, isNull, lte, or } from "drizzle-orm";
import { z } from "zod";
import { siteAnnouncements } from "../../drizzle/schema";
import { getDb, readPublicData } from "../db";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
  return next({ ctx });
});

const placements = ["sitewide", "homepage"] as const;
const audiences = ["all", "signed_in", "signed_out"] as const;
const tones = ["teal", "blue", "amber", "rose"] as const;
const statuses = ["draft", "published", "archived"] as const;

function validCtaUrl(value: string | null | undefined) {
  if (!value) return true;
  if (value.startsWith("/")) return !value.startsWith("//");
  try {
    const url = new URL(value);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}

const announcementInput = z.object({
  title: z.string().trim().min(3).max(160),
  message: z.string().trim().min(8).max(600),
  ctaLabel: z.string().trim().max(80).nullable().optional(),
  ctaUrl: z.string().trim().max(1024).nullable().optional(),
  placement: z.enum(placements),
  audience: z.enum(audiences),
  tone: z.enum(tones),
  dismissible: z.boolean().default(true),
  status: z.enum(statuses),
  startsAt: z.date().nullable().optional(),
  endsAt: z.date().nullable().optional(),
}).superRefine((value, context) => {
  const label = value.ctaLabel?.trim();
  const url = value.ctaUrl?.trim();
  if (Boolean(label) !== Boolean(url)) {
    context.addIssue({ code: z.ZodIssueCode.custom, message: "A call-to-action label and link must be supplied together.", path: label ? ["ctaUrl"] : ["ctaLabel"] });
  }
  if (!validCtaUrl(url)) {
    context.addIssue({ code: z.ZodIssueCode.custom, message: "Links must be a site path or an HTTPS URL.", path: ["ctaUrl"] });
  }
  if (value.startsAt && value.endsAt && value.endsAt <= value.startsAt) {
    context.addIssue({ code: z.ZodIssueCode.custom, message: "The end time must be after the start time.", path: ["endsAt"] });
  }
});

function cleanOptional(value: string | null | undefined) {
  const trimmed = value?.trim();
  return trimmed || null;
}

export const siteAnnouncementsRouter = router({
  active: publicProcedure.query(async () => {
    const now = new Date();
    return readPublicData("active site announcements", db => db.select({
        id: siteAnnouncements.id,
        title: siteAnnouncements.title,
        message: siteAnnouncements.message,
        ctaLabel: siteAnnouncements.ctaLabel,
        ctaUrl: siteAnnouncements.ctaUrl,
        placement: siteAnnouncements.placement,
        audience: siteAnnouncements.audience,
        tone: siteAnnouncements.tone,
        dismissible: siteAnnouncements.dismissible,
        startsAt: siteAnnouncements.startsAt,
        endsAt: siteAnnouncements.endsAt,
        updatedAt: siteAnnouncements.updatedAt,
      }).from(siteAnnouncements).where(and(
        eq(siteAnnouncements.status, "published"),
        or(isNull(siteAnnouncements.startsAt), lte(siteAnnouncements.startsAt, now)),
        or(isNull(siteAnnouncements.endsAt), gte(siteAnnouncements.endsAt, now)),
      )).orderBy(asc(siteAnnouncements.startsAt), desc(siteAnnouncements.updatedAt)), () => []);
  }),

  adminList: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Notification storage is unavailable." });
    return db.select().from(siteAnnouncements).orderBy(desc(siteAnnouncements.updatedAt));
  }),

  create: adminProcedure.input(announcementInput).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Notification storage is unavailable." });
    await db.insert(siteAnnouncements).values({
      title: input.title,
      message: input.message,
      ctaLabel: cleanOptional(input.ctaLabel),
      ctaUrl: cleanOptional(input.ctaUrl),
      placement: input.placement,
      audience: input.audience,
      tone: input.tone,
      dismissible: input.dismissible,
      status: input.status,
      startsAt: input.startsAt ?? null,
      endsAt: input.endsAt ?? null,
      createdByUserId: ctx.user.id,
      updatedByUserId: ctx.user.id,
    });
    return { success: true };
  }),

  update: adminProcedure.input(announcementInput.safeExtend({ id: z.number().int().positive() })).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Notification storage is unavailable." });
    const [existing] = await db.select({ id: siteAnnouncements.id }).from(siteAnnouncements).where(eq(siteAnnouncements.id, input.id)).limit(1);
    if (!existing) throw new TRPCError({ code: "NOT_FOUND", message: "Notification not found." });
    await db.update(siteAnnouncements).set({
      title: input.title,
      message: input.message,
      ctaLabel: cleanOptional(input.ctaLabel),
      ctaUrl: cleanOptional(input.ctaUrl),
      placement: input.placement,
      audience: input.audience,
      tone: input.tone,
      dismissible: input.dismissible,
      status: input.status,
      startsAt: input.startsAt ?? null,
      endsAt: input.endsAt ?? null,
      updatedByUserId: ctx.user.id,
    }).where(eq(siteAnnouncements.id, input.id));
    return { success: true };
  }),

  archive: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input, ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Notification storage is unavailable." });
    const result = await db.update(siteAnnouncements).set({ status: "archived", updatedByUserId: ctx.user.id }).where(eq(siteAnnouncements.id, input.id));
    if (!result[0].affectedRows) throw new TRPCError({ code: "NOT_FOUND", message: "Notification not found." });
    return { success: true };
  }),
});
