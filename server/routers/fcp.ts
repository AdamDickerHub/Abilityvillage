/**
 * Future Care Plan (FCP) tRPC Router
 *
 * All procedures are scoped to the authenticated user — no family can access
 * another family's data. Every query filters by userId.
 */
import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { notifyOwner } from "../_core/notification";
import { isHoneypotTriggered } from "../_core/antiSpam";
import {
  familyProfiles,
  fcpAssessments,
  fcpAssessmentAnswers,
  fcpPlans,
  fcpPlanSections,
  fcpTeamMembers,
  fcpNavigatorRequests,
  fcpSponsorInquiries,
} from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import crypto from "crypto";

// ─────────────────────────────────────────────────────────────────────────────
// ASSESSMENT QUESTIONS (static definition, scored server-side)
// ─────────────────────────────────────────────────────────────────────────────

export const ASSESSMENT_QUESTIONS = [
  // Emergency Readiness
  { id: "eq1", category: "emergency", weight: 10, text: "If you became unavailable today, is there someone who could safely provide immediate support for your loved one?" },
  { id: "eq2", category: "emergency", weight: 8, text: "Does that person know your loved one's daily routines, communication methods, and essential needs?" },
  { id: "eq3", category: "emergency", weight: 8, text: "Is there a written emergency plan that a new caregiver could follow without guidance?" },
  // Medical
  { id: "med1", category: "medical", weight: 7, text: "Are all medications, dosages, allergies, and pharmacy contacts documented in an accessible place?" },
  { id: "med2", category: "medical", weight: 6, text: "Do key people in your support circle have contact information for your loved one's physicians and specialists?" },
  { id: "med3", category: "medical", weight: 6, text: "Are there written protocols for seizures, medical emergencies, or other urgent health situations?" },
  // Backup Caregiving
  { id: "bc1", category: "backup_caregiving", weight: 8, text: "Have you identified a backup caregiver if your primary backup person cannot help?" },
  { id: "bc2", category: "backup_caregiving", weight: 7, text: "Has your backup caregiver met your loved one and spent meaningful time together?" },
  // Legal & Decision-Making
  { id: "leg1", category: "legal", weight: 7, text: "Has a future guardian or decision-making supporter been identified and agreed to the role?" },
  { id: "leg2", category: "legal", weight: 6, text: "Do you have a will, letter of intent, special needs trust, or other legal planning documents in place?" },
  { id: "leg3", category: "legal", weight: 5, text: "Are important legal documents stored safely and accessible to the right people?" },
  // Financial
  { id: "fin1", category: "financial", weight: 6, text: "Is there a financial plan (trust, savings, or benefits) to support your loved one after your death or incapacity?" },
  { id: "fin2", category: "financial", weight: 5, text: "Are disability benefits, government programs, and renewal dates documented?" },
  // Housing
  { id: "hou1", category: "housing", weight: 6, text: "Have you considered where your loved one will live if they can no longer live with you?" },
  { id: "hou2", category: "housing", weight: 5, text: "Are you on any housing waitlists or actively exploring future living options?" },
  // Communication & Documentation
  { id: "com1", category: "communication", weight: 7, text: "Is your loved one's communication method (AAC, sign language, letterboard, etc.) documented for new caregivers?" },
  { id: "com2", category: "communication", weight: 5, text: "Does your loved one's voice and preferences appear in any planning documents?" },
  // Support Circle
  { id: "sc1", category: "support_circle", weight: 6, text: "Do you have a circle of at least 3 people who are committed to supporting your loved one?" },
  { id: "sc2", category: "support_circle", weight: 5, text: "Have you had a conversation with siblings or extended family about future care roles?" },
  // Annual Review
  { id: "rev1", category: "review", weight: 4, text: "Has your plan been reviewed or updated in the past 12 months?" },
];

// Score an assessment based on answers
function scoreAssessment(answers: { questionId: string; answer: string }[]) {
  const answerMap = new Map(answers.map((a) => [a.questionId, a.answer]));
  const categoryScores: Record<string, { score: number; total: number; pct: number }> = {};
  let totalWeighted = 0;
  let maxWeighted = 0;

  for (const q of ASSESSMENT_QUESTIONS) {
    const answer = answerMap.get(q.id) ?? "dont_know";
    const points = answer === "yes" ? q.weight : answer === "partial" ? q.weight * 0.5 : 0;
    totalWeighted += points;
    maxWeighted += q.weight;

    if (!categoryScores[q.category]) {
      categoryScores[q.category] = { score: 0, total: 0, pct: 0 };
    }
    categoryScores[q.category].score += points;
    categoryScores[q.category].total += q.weight;
  }

  // Compute per-category percentages
  for (const cat of Object.keys(categoryScores)) {
    const c = categoryScores[cat];
    c.pct = Math.round((c.score / c.total) * 100);
  }

  const overallScore = Math.round((totalWeighted / maxWeighted) * 100);
  const tier =
    overallScore >= 80 ? "well_developed" :
    overallScore >= 55 ? "building_strong" :
    overallScore >= 30 ? "important_gaps" :
    "immediate_attention";

  return { score: overallScore, tier, categoryScores };
}

// Compute plan section completion percentage
function computeSectionCompletion(sectionKey: string, data: Record<string, unknown>): number {
  const requiredFields: Record<string, string[]> = {
    identity: ["preferredName", "dateOfBirth", "strengths", "interests", "goals"],
    communication: ["primaryMethod", "yesNoMethod", "distressSignals", "processingTime"],
    daily_life: ["weekdayRoutine", "morningRoutine", "bedtimeRoutine", "eating"],
    health: ["allergies", "medications", "emergencyInstructions", "physicians"],
    sensory_behavioural: ["sensoryPreferences", "knownTriggers", "calmingStrategies", "positiveStrategies"],
    legal: ["decisionMakingArrangement", "willStatus", "documentLocations"],
    finances: ["incomeAndBenefits", "financialContact", "trustInfo"],
    housing: ["currentLiving", "preferredFutureLiving", "accessibilityNeeds"],
  };

  const fields = requiredFields[sectionKey] ?? [];
  if (fields.length === 0) return 0;
  const filled = fields.filter((f) => {
    const val = data[f];
    return val !== undefined && val !== null && val !== "";
  }).length;
  return Math.round((filled / fields.length) * 100);
}

// ─────────────────────────────────────────────────────────────────────────────
// ROUTER
// ─────────────────────────────────────────────────────────────────────────────

export const fcpRouter = router({
  // ── Family Profiles ──────────────────────────────────────────────────────

  getProfiles: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    return db
      .select()
      .from(familyProfiles)
      .where(eq(familyProfiles.userId, ctx.user.id));
  }),

  createProfile: protectedProcedure
    .input(z.object({
      personName: z.string().min(1).max(256),
      personDob: z.string().optional(),
      personPronouns: z.string().optional(),
      country: z.string().optional(),
      stateProvince: z.string().optional(),
      city: z.string().optional(),
      primaryCondition: z.string().optional(),
      additionalConditions: z.string().optional(), // JSON array string
      planTitle: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const [profile] = await db
        .insert(familyProfiles)
        .values({ ...input, userId: ctx.user.id });
      const profileId = (profile as any).insertId as number;

      // Auto-create an empty plan for this profile
      await db.insert(fcpPlans).values({
        familyProfileId: profileId,
        userId: ctx.user.id,
      });

      return { profileId };
    }),

  updateProfile: protectedProcedure
    .input(z.object({
      profileId: z.number(),
      personName: z.string().min(1).max(256).optional(),
      personDob: z.string().optional(),
      personPronouns: z.string().optional(),
      country: z.string().optional(),
      stateProvince: z.string().optional(),
      city: z.string().optional(),
      primaryCondition: z.string().optional(),
      additionalConditions: z.string().optional(), // JSON array string
      planTitle: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { profileId, ...updates } = input;
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      await db
        .update(familyProfiles)
        .set(updates)
        .where(and(eq(familyProfiles.id, profileId), eq(familyProfiles.userId, ctx.user.id)));
      return { ok: true };
    }),

  // ── Assessment ───────────────────────────────────────────────────────────

  getQuestions: publicProcedure.query(async () => {
    return ASSESSMENT_QUESTIONS;
  }),

  startAssessment: protectedProcedure
    .input(z.object({ familyProfileId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      // Verify ownership
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const [profile] = await db
        .select()
        .from(familyProfiles)
        .where(and(eq(familyProfiles.id, input.familyProfileId), eq(familyProfiles.userId, ctx.user.id)));
      if (!profile) throw new TRPCError({ code: "FORBIDDEN" });

      const result = await db.insert(fcpAssessments).values({
        familyProfileId: input.familyProfileId,
        userId: ctx.user.id,
        status: "in_progress",
      });
      return { assessmentId: (result[0] as any).insertId as number };
    }),

  saveAnswer: protectedProcedure
    .input(z.object({
      assessmentId: z.number(),
      questionId: z.string(),
      category: z.string(),
      answer: z.enum(["yes", "no", "partial", "dont_know"]),
      notes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      // Verify ownership
      const [assessment] = await db
        .select()
        .from(fcpAssessments)
        .where(and(eq(fcpAssessments.id, input.assessmentId), eq(fcpAssessments.userId, ctx.user.id)));
      if (!assessment) throw new TRPCError({ code: "FORBIDDEN" });

      // Upsert: delete existing answer for this question then insert
      await db
        .delete(fcpAssessmentAnswers)
        .where(and(
          eq(fcpAssessmentAnswers.assessmentId, input.assessmentId),
          eq(fcpAssessmentAnswers.questionId, input.questionId)
        ));

      await db.insert(fcpAssessmentAnswers).values({
        assessmentId: input.assessmentId,
        questionId: input.questionId,
        category: input.category,
        answer: input.answer,
        notes: input.notes,
      });

      return { ok: true };
    }),

  completeAssessment: protectedProcedure
    .input(z.object({ assessmentId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const [assessment] = await db
        .select()
        .from(fcpAssessments)
        .where(and(eq(fcpAssessments.id, input.assessmentId), eq(fcpAssessments.userId, ctx.user.id)));
      if (!assessment) throw new TRPCError({ code: "FORBIDDEN" });

      const answers = await db
        .select()
        .from(fcpAssessmentAnswers)
        .where(eq(fcpAssessmentAnswers.assessmentId, input.assessmentId));

      const { score, tier, categoryScores } = scoreAssessment(answers);

      await db
        .update(fcpAssessments)
        .set({
          status: "completed",
          score,
          tier: tier as "immediate_attention" | "important_gaps" | "building_strong" | "well_developed",
          categoryScores: JSON.stringify(categoryScores),
          completedAt: new Date(),
        })
        .where(eq(fcpAssessments.id, input.assessmentId));

      return { score, tier, categoryScores };
    }),

  getAssessmentResults: protectedProcedure
    .input(z.object({ assessmentId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const [assessment] = await db
        .select()
        .from(fcpAssessments)
        .where(and(eq(fcpAssessments.id, input.assessmentId), eq(fcpAssessments.userId, ctx.user.id)));
      if (!assessment) throw new TRPCError({ code: "NOT_FOUND" });

      const answers = await db
        .select()
        .from(fcpAssessmentAnswers)
        .where(eq(fcpAssessmentAnswers.assessmentId, input.assessmentId));

      return {
        assessment,
        answers,
        categoryScores: assessment.categoryScores
          ? JSON.parse(assessment.categoryScores)
          : null,
      };
    }),

  getLatestAssessment: protectedProcedure
    .input(z.object({ familyProfileId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) return null;
      const assessments = await db
        .select()
        .from(fcpAssessments)
        .where(and(
          eq(fcpAssessments.familyProfileId, input.familyProfileId),
          eq(fcpAssessments.userId, ctx.user.id)
        ));
      if (assessments.length === 0) return null;
      // Return most recent
      return assessments.sort((a: typeof assessments[0], b: typeof assessments[0]) => b.createdAt.getTime() - a.createdAt.getTime())[0];
    }),

  // ── Plan Builder ─────────────────────────────────────────────────────────

  getPlan: protectedProcedure
    .input(z.object({ familyProfileId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) return null;
      const [plan] = await db
        .select()
        .from(fcpPlans)
        .where(and(
          eq(fcpPlans.familyProfileId, input.familyProfileId),
          eq(fcpPlans.userId, ctx.user.id)
        ));
      if (!plan) return null;

      const sections = await db
        .select()
        .from(fcpPlanSections)
        .where(eq(fcpPlanSections.planId, plan.id));

      return { plan, sections };
    }),

  savePlanSection: protectedProcedure
    .input(z.object({
      familyProfileId: z.number(),
      sectionKey: z.enum(["identity", "communication", "daily_life", "health", "sensory_behavioural", "legal", "finances", "housing"]),
      data: z.record(z.string(), z.unknown()),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const [plan] = await db
        .select()
        .from(fcpPlans)
        .where(and(
          eq(fcpPlans.familyProfileId, input.familyProfileId),
          eq(fcpPlans.userId, ctx.user.id)
        ));
      if (!plan) throw new TRPCError({ code: "NOT_FOUND", message: "Plan not found" });

      const completionPct = computeSectionCompletion(input.sectionKey, input.data);
      const dataStr = JSON.stringify(input.data);

      // Check if section exists
      const [existing] = await db
        .select()
        .from(fcpPlanSections)
        .where(and(
          eq(fcpPlanSections.planId, plan.id),
          eq(fcpPlanSections.sectionKey, input.sectionKey)
        ));

      if (existing) {
        await db
          .update(fcpPlanSections)
          .set({ data: dataStr, completionPct, lastEditedAt: new Date() })
          .where(eq(fcpPlanSections.id, existing.id));
      } else {
        await db.insert(fcpPlanSections).values({
          planId: plan.id,
          sectionKey: input.sectionKey,
          data: dataStr,
          completionPct,
          lastEditedAt: new Date(),
        });
      }

      // Recompute overall plan completion
      const allSections = await db
        .select()
        .from(fcpPlanSections)
        .where(eq(fcpPlanSections.planId, plan.id));

      const totalSections = 8;
      const totalPct = allSections.reduce((sum: number, s: typeof allSections[0]) => sum + s.completionPct, 0);
      const overallPct = Math.round(totalPct / totalSections);

      await db
        .update(fcpPlans)
        .set({ completionPct: overallPct })
        .where(eq(fcpPlans.id, plan.id));

      return { ok: true, completionPct, overallPct };
    }),

  // ── Circle of Support ────────────────────────────────────────────────────

  getTeamMembers: protectedProcedure
    .input(z.object({ familyProfileId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) return [];
      const [plan] = await db
        .select()
        .from(fcpPlans)
        .where(and(
          eq(fcpPlans.familyProfileId, input.familyProfileId),
          eq(fcpPlans.userId, ctx.user.id)
        ));
      if (!plan) return [];

      return db
        .select()
        .from(fcpTeamMembers)
        .where(and(
          eq(fcpTeamMembers.planId, plan.id),
          eq(fcpTeamMembers.ownerId, ctx.user.id)
        ));
    }),

  addTeamMember: protectedProcedure
    .input(z.object({
      familyProfileId: z.number(),
      name: z.string().min(1),
      email: z.string().email(),
      phone: z.string().optional(),
      relationship: z.string().optional(),
      role: z.enum([
        "emergency_contact", "future_guardian", "backup_guardian",
        "daily_support", "sibling", "medical_coordinator",
        "financial_contact", "housing_coordinator", "communication_supporter",
        "advocate", "friend", "attorney", "financial_planner",
        "case_manager", "navigator", "other"
      ]),
      responsibilities: z.string().optional(),
      allowedSections: z.array(z.string()).optional(),
      isBackup: z.boolean().optional(),
      backupForRole: z.string().optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const [plan] = await db
        .select()
        .from(fcpPlans)
        .where(and(
          eq(fcpPlans.familyProfileId, input.familyProfileId),
          eq(fcpPlans.userId, ctx.user.id)
        ));
      if (!plan) throw new TRPCError({ code: "NOT_FOUND" });

      const inviteToken = crypto.randomBytes(32).toString("hex");
      const inviteTokenExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

      const { familyProfileId, allowedSections, ...memberData } = input;
      const [result] = await db.insert(fcpTeamMembers).values({
        ...memberData,
        planId: plan.id,
        ownerId: ctx.user.id,
        allowedSections: JSON.stringify(allowedSections ?? []),
        inviteToken,
        inviteTokenExpiry,
      });

      return { memberId: (result as any).insertId as number, inviteToken };
    }),

  updateTeamMember: protectedProcedure
    .input(z.object({
      memberId: z.number(),
      name: z.string().optional(),
      phone: z.string().optional(),
      relationship: z.string().optional(),
      responsibilities: z.string().optional(),
      allowedSections: z.array(z.string()).optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { memberId, allowedSections, ...updates } = input;
      const updateData: Record<string, unknown> = { ...updates };
      if (allowedSections !== undefined) {
        updateData.allowedSections = JSON.stringify(allowedSections);
      }
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      await db
        .update(fcpTeamMembers)
        .set(updateData)
        .where(and(eq(fcpTeamMembers.id, memberId), eq(fcpTeamMembers.ownerId, ctx.user.id)));
      return { ok: true };
    }),

  removeTeamMember: protectedProcedure
    .input(z.object({ memberId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      await db
        .delete(fcpTeamMembers)
        .where(and(eq(fcpTeamMembers.id, input.memberId), eq(fcpTeamMembers.ownerId, ctx.user.id)));
      return { ok: true };
    }),

  // ── Navigator Requests ───────────────────────────────────────────────────

  submitNavigatorRequest: publicProcedure
    .input(z.object({
      name: z.string().min(1),
      email: z.string().email(),
      phone: z.string().optional(),
      preferredContact: z.enum(["email", "phone", "either"]).default("email"),
      bestTime: z.string().optional(),
      location: z.string().optional(),
      helpType: z.enum(["assessment", "plan_building", "legal", "financial", "housing", "crisis", "general", "other"]),
      urgency: z.enum(["urgent", "soon", "planning_ahead"]).default("planning_ahead"),
      accessibilityNeeds: z.string().optional(),
      languageNeeds: z.string().optional(),
      message: z.string().optional(),
      consentToContact: z.boolean().default(true),
      userId: z.number().optional(),
      familyProfileId: z.number().optional(),
      websiteConfirm: z.string().max(512).optional(),
    }))
    .mutation(async ({ input }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) return { requestId: undefined, blocked: true };
      const { websiteConfirm: _websiteConfirm, ...navigatorRequest } = input;
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const [result] = await db.insert(fcpNavigatorRequests).values(navigatorRequest);
      const requestId = (result as any).insertId as number;

      // Notify owner of new navigator request
      const urgencyLabel = input.urgency === "urgent" ? "🚨 URGENT" : input.urgency === "soon" ? "⚡ Soon" : "📅 Planning Ahead";
      const helpTypeLabel = input.helpType.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      await notifyOwner({
        title: `New Navigator Request — ${urgencyLabel}`,
        content: [
          `Name: ${input.name}`,
          `Email: ${input.email}`,
          input.phone ? `Phone: ${input.phone}` : null,
          `Help needed: ${helpTypeLabel}`,
          `Urgency: ${urgencyLabel}`,
          input.location ? `Location: ${input.location}` : null,
          input.preferredContact ? `Preferred contact: ${input.preferredContact}` : null,
          input.bestTime ? `Best time: ${input.bestTime}` : null,
          input.message ? `\nMessage:\n${input.message}` : null,
          input.accessibilityNeeds ? `Accessibility needs: ${input.accessibilityNeeds}` : null,
          input.languageNeeds ? `Language needs: ${input.languageNeeds}` : null,
          `\nRequest ID: #${requestId}`,
        ].filter(Boolean).join("\n"),
      }).catch(() => { /* non-blocking — don't fail the request if notification fails */ });

      return { requestId };
    }),

  // ── Sponsor Inquiries ────────────────────────────────────────────────────

  submitSponsorInquiry: publicProcedure
    .input(z.object({
      organizationName: z.string().min(1),
      contactName: z.string().min(1),
      email: z.string().email(),
      phone: z.string().optional(),
      website: z.string().optional(),
      sponsorshipInterest: z.string().optional(),
      budget: z.enum(["under_5k", "5k_25k", "25k_100k", "over_100k", "unknown"]).optional(),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const [result] = await db.insert(fcpSponsorInquiries).values(input);
      return { inquiryId: (result as any).insertId as number };
    }),

  // ── Gap Analysis ─────────────────────────────────────────────────────────

  getGapAnalysis: protectedProcedure
    .input(z.object({ familyProfileId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      const [plan] = await db
        .select()
        .from(fcpPlans)
        .where(and(
          eq(fcpPlans.familyProfileId, input.familyProfileId),
          eq(fcpPlans.userId, ctx.user.id)
        ));

      const sections = plan
        ? await db.select().from(fcpPlanSections).where(eq(fcpPlanSections.planId, plan.id))
        : [];

      const teamMembers = plan
        ? await db.select().from(fcpTeamMembers).where(and(
            eq(fcpTeamMembers.planId, plan.id),
            eq(fcpTeamMembers.ownerId, ctx.user.id)
          ))
        : [];

      const latestAssessments = await db
        .select()
        .from(fcpAssessments)
        .where(and(
          eq(fcpAssessments.familyProfileId, input.familyProfileId),
          eq(fcpAssessments.userId, ctx.user.id)
        ));

      const latestAssessment = latestAssessments.length > 0
        ? latestAssessments.sort((a: typeof latestAssessments[0], b: typeof latestAssessments[0]) => b.createdAt.getTime() - a.createdAt.getTime())[0]
        : null;

      // Critical roles check
      const criticalRoles = ["emergency_contact", "future_guardian", "daily_support"];
      const filledRoles = teamMembers.map((m: typeof teamMembers[0]) => m.role);
      const missingCriticalRoles = criticalRoles.filter((r) => !filledRoles.includes(r as any));

      const sectionMap = Object.fromEntries(sections.map((s: typeof sections[0]) => [s.sectionKey, s.completionPct]));

      return {
        plan,
        overallCompletion: plan?.completionPct ?? 0,
        sections: {
          identity: sectionMap.identity ?? 0,
          communication: sectionMap.communication ?? 0,
          daily_life: sectionMap.daily_life ?? 0,
          health: sectionMap.health ?? 0,
          sensory_behavioural: sectionMap.sensory_behavioural ?? 0,
          legal: sectionMap.legal ?? 0,
          finances: sectionMap.finances ?? 0,
          housing: sectionMap.housing ?? 0,
        },
        teamSize: teamMembers.length,
        missingCriticalRoles,
        assessmentScore: latestAssessment?.score ?? null,
        assessmentTier: latestAssessment?.tier ?? null,
        hasEmergencyPlan: (sectionMap.health ?? 0) > 30,
        hasLegalPlan: (sectionMap.legal ?? 0) > 30,
        hasFinancialPlan: (sectionMap.finances ?? 0) > 30,
      };
    }),

  // ── Public Navigator Request Status Lookup ───────────────────────────────
  // No auth required — families look up their request by ID.
  // We return only safe, non-sensitive fields (no email/phone).

  getNavigatorRequestStatus: publicProcedure
    .input(z.object({ requestId: z.number().int().positive() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      const [request] = await db
        .select({
          id: fcpNavigatorRequests.id,
          status: fcpNavigatorRequests.status,
          helpType: fcpNavigatorRequests.helpType,
          urgency: fcpNavigatorRequests.urgency,
          location: fcpNavigatorRequests.location,
          assignedTo: fcpNavigatorRequests.assignedTo,
          adminNotes: fcpNavigatorRequests.adminNotes,
          createdAt: fcpNavigatorRequests.createdAt,
          updatedAt: fcpNavigatorRequests.updatedAt,
        })
        .from(fcpNavigatorRequests)
        .where(eq(fcpNavigatorRequests.id, input.requestId));

      if (!request) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Request not found. Please check your Request ID." });
      }

      return request;
    }),
});
