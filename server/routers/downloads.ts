import { TRPCError } from "@trpc/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { downloadEvents, users } from "../../drizzle/schema";
import { getDb } from "../db";
import { protectedProcedure, router } from "../_core/trpc";

export const DOWNLOAD_RESOURCES = {
  "planning-checklist": {
    label: "Planning Checklist",
    filename: "Ability-Village-Planning-Checklist.pdf",
    url: "/manus-storage/planning-checklist_493caf67.pdf",
  },
  "ability-village-flyer": {
    label: "Ability Village Promotional Flyer",
    filename: "Ability-Village-Flyer.pdf",
    url: "/manus-storage/abilityhub-flyer-letter_beba6fa3.pdf",
  },
  "letter-of-intent-template": {
    label: "Letter of Intent Template",
    filename: "Letter-of-Intent-Template.pdf",
    url: "/manus-storage/letter-of-intent-template_4dcd60f1.pdf",
  },
  "aac-conversation-checklist": {
    label: "AAC Conversation Checklist for Families and Schools",
    filename: "Ability-Village-AAC-Conversation-Checklist.pdf",
    url: "/manus-storage/ability-village-aac-conversation-checklist_e20bc17f.pdf",
  },
} as const;

export type DownloadResourceKey = keyof typeof DOWNLOAD_RESOURCES;

const resourceKeySchema = z.enum([
  "planning-checklist",
  "ability-village-flyer",
  "letter-of-intent-template",
  "aac-conversation-checklist",
]);

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
  return next({ ctx });
});

export const downloadsRouter = router({
  request: protectedProcedure
    .input(z.object({ resourceKey: resourceKeySchema, sourcePath: z.string().max(512) }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Download service is unavailable" });
      const resource = DOWNLOAD_RESOURCES[input.resourceKey];
      await db.insert(downloadEvents).values({
        userId: ctx.user.id,
        resourceKey: input.resourceKey,
        resourceLabel: resource.label,
        sourcePath: input.sourcePath.startsWith("/") ? input.sourcePath : `/${input.sourcePath}`,
      });
      return { url: resource.url, filename: resource.filename, label: resource.label };
    }),

  adminActivity: adminProcedure
    .input(z.object({ limit: z.number().int().min(1).max(200).default(100) }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      return db.select({
        id: downloadEvents.id,
        resourceKey: downloadEvents.resourceKey,
        resourceLabel: downloadEvents.resourceLabel,
        sourcePath: downloadEvents.sourcePath,
        createdAt: downloadEvents.createdAt,
        userId: users.id,
        userName: users.name,
        userEmail: users.email,
      }).from(downloadEvents)
        .innerJoin(users, eq(downloadEvents.userId, users.id))
        .orderBy(desc(downloadEvents.createdAt))
        .limit(input.limit);
    }),
});
