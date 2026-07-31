/**
 * Directory router — handles public organization suggestion submissions
 * and admin review of those submissions.
 */
import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { orgSuggestions } from "../../drizzle/schema";
import { eq, desc } from "drizzle-orm";

const submitOrgSchema = z.object({
  // Organization details
  orgName: z.string().min(2).max(256),
  category: z.string().min(1).max(128),
  region: z.string().min(1).max(64),
  country: z.string().min(1).max(128),
  city: z.string().min(1).max(128),
  state: z.string().max(128).optional(),
  phone: z.string().max(32).optional(),
  website: z.string().url().max(512).optional().or(z.literal("")),
  description: z.string().min(10).max(2000),
  conditions: z.string().max(1000).optional(),
  // Submitter contact
  submitterName: z.string().min(2).max(256),
  submitterEmail: z.string().email().max(320),
  submitterRelationship: z.string().max(128).optional(),
  additionalNotes: z.string().max(1000).optional(),
});

export const directoryRouter = router({
  /** Public: anyone can submit an organization suggestion */
  submitOrgSuggestion: publicProcedure
    .input(submitOrgSchema)
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");
      await db.insert(orgSuggestions).values({
        orgName: input.orgName,
        category: input.category,
        region: input.region,
        country: input.country,
        city: input.city,
        state: input.state ?? null,
        phone: input.phone ?? null,
        website: input.website || null,
        description: input.description,
        conditions: input.conditions ?? null,
        submitterName: input.submitterName,
        submitterEmail: input.submitterEmail,
        submitterRelationship: input.submitterRelationship ?? null,
        additionalNotes: input.additionalNotes ?? null,
        status: "pending",
      });
      return { success: true };
    }),

  /** Protected: list all suggestions (admin use) */
  listOrgSuggestions: protectedProcedure
    .input(z.object({
      status: z.enum(["pending", "approved", "rejected", "all"]).default("pending"),
    }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      const rows = await db
        .select()
        .from(orgSuggestions)
        .where(input.status !== "all" ? eq(orgSuggestions.status, input.status) : undefined)
        .orderBy(desc(orgSuggestions.createdAt))
        .limit(200);
      return rows;
    }),
});
