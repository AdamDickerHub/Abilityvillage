/**
 * Speech Progress Tracker — tRPC Router
 *
 * Privacy-first, dignity-first caregiver tool for tracking speech development.
 * All records are private and health-adjacent. Access is role-gated.
 *
 * Phase 1: Caregiver-led Track → Practise → Re-track workflow.
 * No automated audio recognition in this release.
 */

import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { eq, and, desc, isNull, sql, inArray } from "drizzle-orm";
import { router, protectedProcedure, publicProcedure } from "../_core/trpc";
import { getDb } from "../db";
import {
  speechPersons,
  speechSessions,
  speechAttempts,
  speechSoundProfile,
  speechWordInventory,
  speechPracticeTargets,
  speechPersonalWords,
  speechShareLinks,
  speechAuditLog,
  speechCaregiverAccess,
  speechAudioRecordings,
  type SpeechWordInventory,
} from "../../drizzle/schema";
import type { SpeechAnalysisResult } from "./speechAudio";
import crypto from "crypto";

// ─── DB helper ───────────────────────────────────────────────────────────────

async function requireDb() {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
  return db;
}

// ─── Access helper ───────────────────────────────────────────────────────────

/** Check if a user has access to a person's records. Returns the access role. */
async function getPersonAccess(
  personId: number,
  userId: number
): Promise<"primary" | "caregiver" | "professional" | "view_only" | null> {
  const db = await requireDb();

  const person = await db
    .select({ id: speechPersons.id, userId: speechPersons.userId })
    .from(speechPersons)
    .where(and(eq(speechPersons.id, personId), isNull(speechPersons.deletedAt)))
    .limit(1);

  if (person.length === 0) return null;
  if (person[0].userId === userId) return "primary";

  const access = await db
    .select({ role: speechCaregiverAccess.role })
    .from(speechCaregiverAccess)
    .where(
      and(
        eq(speechCaregiverAccess.personId, personId),
        eq(speechCaregiverAccess.caregiverId, userId),
        isNull(speechCaregiverAccess.revokedAt)
      )
    )
    .limit(1);

  if (access.length > 0) return access[0].role as "caregiver" | "professional" | "view_only";
  return null;
}

/** Write an audit log entry. Non-blocking — errors are swallowed. */
async function auditLog(
  personId: number,
  actorId: number | null,
  actorType: "primary_caregiver" | "caregiver" | "professional" | "view_only" | "share_link" | "system",
  action: string,
  details?: Record<string, unknown>
) {
  try {
    const db = await requireDb();
    await db.insert(speechAuditLog).values({
      personId,
      actorId,
      actorType,
      action,
      details: details ? JSON.stringify(details) : null,
    });
  } catch {
    // Audit log failures must never block the main operation
  }
}

/** Update the word inventory for a person based on a confirmed attempt. */
async function updateWordInventory(
  personId: number,
  targetWord: string,
  score: "clear" | "close" | "not_yet",
  attemptType: "spontaneous" | "imitated" | "unknown"
) {
  const db = await requireDb();
  const word = targetWord.toLowerCase().trim();

  const existing = await db
    .select()
    .from(speechWordInventory)
    .where(and(eq(speechWordInventory.personId, personId), eq(speechWordInventory.word, word)))
    .limit(1);

  const clearDelta = score === "clear" ? 1 : 0;
  const closeDelta = score === "close" ? 1 : 0;
  const notYetDelta = score === "not_yet" ? 1 : 0;
  const spontDelta = attemptType === "spontaneous" ? 1 : 0;
  const imitDelta = attemptType === "imitated" ? 1 : 0;

  if (existing.length === 0) {
    let status: "consistent" | "close" | "emerging" | "not_yet" | "not_observed" = "not_observed";
    if (score === "clear") status = "emerging";
    else if (score === "close") status = "close";
    else if (score === "not_yet") status = "not_yet";

    await db.insert(speechWordInventory).values({
      personId,
      word,
      status,
      totalAttempts: 1,
      clearCount: clearDelta,
      closeCount: closeDelta,
      notYetCount: notYetDelta,
      spontaneousCount: spontDelta,
      imitatedCount: imitDelta,
      lastAttemptAt: new Date(),
    });
  } else {
    const e = existing[0];
    const newClear = e.clearCount + clearDelta;
    const newClose = e.closeCount + closeDelta;
    const newTotal = e.totalAttempts + 1;

    let newStatus = e.status;
    if (newClear >= 3) newStatus = "consistent";
    else if (newClear >= 1 && newClose >= 2) newStatus = "close";
    else if (newClear >= 1) newStatus = "emerging";

    await db
      .update(speechWordInventory)
      .set({
        status: newStatus,
        totalAttempts: newTotal,
        clearCount: newClear,
        closeCount: newClose,
        notYetCount: e.notYetCount + notYetDelta,
        spontaneousCount: e.spontaneousCount + spontDelta,
        imitatedCount: e.imitatedCount + imitDelta,
        lastAttemptAt: new Date(),
      })
      .where(eq(speechWordInventory.id, e.id));
  }
}

function parseJsonArray(raw: string | null | undefined): string[] {
  try { return JSON.parse(raw ?? "[]"); } catch { return []; }
}

// ─── Router ─────────────────────────────────────────────────────────────────

export const speechRouter = router({

  // ── Person Profiles ────────────────────────────────────────────────────────

  createPerson: protectedProcedure
    .input(z.object({
      name: z.string().min(1).max(256),
      pronouns: z.string().max(64).optional(),
      dateOfBirth: z.string().max(32).optional(),
      primaryCondition: z.string().max(128).optional(),
      communicationMethods: z.array(z.string()).default([]),
      aacDevices: z.array(z.string()).default([]),
      notes: z.string().max(2000).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await requireDb();
      const [result] = await db.insert(speechPersons).values({
        userId: ctx.user.id,
        name: input.name,
        pronouns: input.pronouns,
        dateOfBirth: input.dateOfBirth,
        primaryCondition: input.primaryCondition,
        communicationMethods: JSON.stringify(input.communicationMethods),
        aacDevices: JSON.stringify(input.aacDevices),
        notes: input.notes,
      });
      const personId = (result as { insertId: number }).insertId;
      await auditLog(personId, ctx.user.id, "primary_caregiver", "create_person");
      return { id: personId };
    }),

  getPersons: protectedProcedure
    .query(async ({ ctx }) => {
      const db = await requireDb();

      const owned = await db
        .select()
        .from(speechPersons)
        .where(and(eq(speechPersons.userId, ctx.user.id), isNull(speechPersons.deletedAt)))
        .orderBy(desc(speechPersons.createdAt));

      const invitedAccess = await db
        .select({ personId: speechCaregiverAccess.personId, role: speechCaregiverAccess.role })
        .from(speechCaregiverAccess)
        .where(
          and(
            eq(speechCaregiverAccess.caregiverId, ctx.user.id),
            isNull(speechCaregiverAccess.revokedAt)
          )
        );

      const invitedPersonIds = invitedAccess.map((a: { personId: number }) => a.personId);
      const invited = invitedPersonIds.length > 0
        ? await db
            .select()
            .from(speechPersons)
            .where(
              and(
                isNull(speechPersons.deletedAt),
                sql`${speechPersons.id} IN (${sql.join(invitedPersonIds.map((id: number) => sql`${id}`), sql`, `)})`
              )
            )
        : [];

      const parse = (p: typeof owned[0]) => ({
        ...p,
        communicationMethods: parseJsonArray(p.communicationMethods),
        aacDevices: parseJsonArray(p.aacDevices),
        isOwner: p.userId === ctx.user.id,
      });

      return {
        owned: owned.map(parse),
        invited: invited.map((p: typeof owned[0]) => ({
          ...parse(p),
          accessRole: invitedAccess.find((a: { personId: number; role: string }) => a.personId === p.id)?.role ?? "view_only",
        })),
      };
    }),

  getPerson: protectedProcedure
    .input(z.object({ personId: z.number() }))
    .query(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (!role) throw new TRPCError({ code: "NOT_FOUND", message: "Person not found or access denied." });

      const db = await requireDb();
      const [person] = await db
        .select()
        .from(speechPersons)
        .where(and(eq(speechPersons.id, input.personId), isNull(speechPersons.deletedAt)))
        .limit(1);

      if (!person) throw new TRPCError({ code: "NOT_FOUND" });

      await auditLog(input.personId, ctx.user.id, role === "primary" ? "primary_caregiver" : role, "view_profile");

      return {
        ...person,
        communicationMethods: parseJsonArray(person.communicationMethods),
        aacDevices: parseJsonArray(person.aacDevices),
        accessRole: role,
      };
    }),

  updatePerson: protectedProcedure
    .input(z.object({
      personId: z.number(),
      name: z.string().min(1).max(256).optional(),
      pronouns: z.string().max(64).optional(),
      dateOfBirth: z.string().max(32).optional(),
      primaryCondition: z.string().max(128).optional(),
      communicationMethods: z.array(z.string()).optional(),
      aacDevices: z.array(z.string()).optional(),
      notes: z.string().max(2000).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (role !== "primary") throw new TRPCError({ code: "FORBIDDEN", message: "Only the primary caregiver can update this profile." });

      const db = await requireDb();
      const updates: Record<string, unknown> = {};
      if (input.name !== undefined) updates.name = input.name;
      if (input.pronouns !== undefined) updates.pronouns = input.pronouns;
      if (input.dateOfBirth !== undefined) updates.dateOfBirth = input.dateOfBirth;
      if (input.primaryCondition !== undefined) updates.primaryCondition = input.primaryCondition;
      if (input.communicationMethods !== undefined) updates.communicationMethods = JSON.stringify(input.communicationMethods);
      if (input.aacDevices !== undefined) updates.aacDevices = JSON.stringify(input.aacDevices);
      if (input.notes !== undefined) updates.notes = input.notes;

      await db.update(speechPersons).set(updates as any).where(eq(speechPersons.id, input.personId));
      await auditLog(input.personId, ctx.user.id, "primary_caregiver", "update_person");
      return { success: true };
    }),

  // ── Sessions ───────────────────────────────────────────────────────────────

  startSession: protectedProcedure
    .input(z.object({
      personId: z.number(),
      sessionType: z.enum(["track", "practice", "both"]).default("track"),
      context: z.string().max(256).optional(),
      notes: z.string().max(1000).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (!role || role === "view_only") throw new TRPCError({ code: "FORBIDDEN", message: "You do not have permission to start a session for this person." });

      const db = await requireDb();
      const [result] = await db.insert(speechSessions).values({
        personId: input.personId,
        caregiverId: ctx.user.id,
        sessionType: input.sessionType,
        context: input.context,
        notes: input.notes,
      });

      const sessionId = (result as { insertId: number }).insertId;
      await auditLog(input.personId, ctx.user.id, role === "primary" ? "primary_caregiver" : "caregiver", "start_session", { sessionId });
      return { id: sessionId };
    }),

  completeSession: protectedProcedure
    .input(z.object({
      sessionId: z.number(),
      notes: z.string().max(1000).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await requireDb();
      const [session] = await db
        .select()
        .from(speechSessions)
        .where(eq(speechSessions.id, input.sessionId))
        .limit(1);

      if (!session) throw new TRPCError({ code: "NOT_FOUND" });

      const role = await getPersonAccess(session.personId, ctx.user.id);
      if (!role || role === "view_only") throw new TRPCError({ code: "FORBIDDEN" });

      await db.update(speechSessions).set({
        completedAt: new Date(),
        notes: input.notes ?? session.notes,
      }).where(eq(speechSessions.id, input.sessionId));

      return { success: true };
    }),

  getSessions: protectedProcedure
    .input(z.object({ personId: z.number(), limit: z.number().min(1).max(50).default(20) }))
    .query(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (!role) throw new TRPCError({ code: "NOT_FOUND" });

      const db = await requireDb();
      return db
        .select()
        .from(speechSessions)
        .where(eq(speechSessions.personId, input.personId))
        .orderBy(desc(speechSessions.createdAt))
        .limit(input.limit);
    }),

  getSession: protectedProcedure
    .input(z.object({ sessionId: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await requireDb();
      const [session] = await db
        .select()
        .from(speechSessions)
        .where(eq(speechSessions.id, input.sessionId))
        .limit(1);

      if (!session) throw new TRPCError({ code: "NOT_FOUND" });

      const role = await getPersonAccess(session.personId, ctx.user.id);
      if (!role) throw new TRPCError({ code: "NOT_FOUND" });

      const attempts = await db
        .select()
        .from(speechAttempts)
        .where(eq(speechAttempts.sessionId, input.sessionId))
        .orderBy(speechAttempts.createdAt);

      return { session, attempts };
    }),

  // ── Attempts ───────────────────────────────────────────────────────────────

  recordAttempt: protectedProcedure
    .input(z.object({
      sessionId: z.number(),
      targetWord: z.string().min(1).max(256),
      attemptType: z.enum(["spontaneous", "imitated", "unknown"]).default("unknown"),
      caregiverScore: z.enum(["clear", "close", "not_yet", "not_sure", "no_attempt", "declined"]),
      soundedLike: z.string().max(512).optional(),
      beginningHeard: z.boolean().optional(),
      middleHeard: z.boolean().optional(),
      endingHeard: z.boolean().optional(),
      syllablesHeard: z.number().int().min(1).max(10).optional(),
      context: z.string().max(256).optional(),
      notes: z.string().max(1000).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await requireDb();
      const [session] = await db
        .select()
        .from(speechSessions)
        .where(eq(speechSessions.id, input.sessionId))
        .limit(1);

      if (!session) throw new TRPCError({ code: "NOT_FOUND" });

      const role = await getPersonAccess(session.personId, ctx.user.id);
      if (!role || role === "view_only") throw new TRPCError({ code: "FORBIDDEN" });

      const [result] = await db.insert(speechAttempts).values({
        sessionId: input.sessionId,
        personId: session.personId,
        caregiverId: ctx.user.id,
        targetWord: input.targetWord.toLowerCase().trim(),
        attemptType: input.attemptType,
        caregiverScore: input.caregiverScore,
        soundedLike: input.soundedLike,
        beginningHeard: input.beginningHeard,
        middleHeard: input.middleHeard,
        endingHeard: input.endingHeard,
        syllablesHeard: input.syllablesHeard,
        context: input.context,
        notes: input.notes,
        confirmationStatus: "unreviewed",
      });

      return { id: (result as { insertId: number }).insertId };
    }),

  confirmAttempt: protectedProcedure
    .input(z.object({
      attemptId: z.number(),
      confirmationStatus: z.enum(["confirmed", "edited", "discarded", "unable_to_determine"]),
      editedScore: z.enum(["clear", "close", "not_yet", "not_sure", "no_attempt", "declined"]).optional(),
      editNotes: z.string().max(500).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await requireDb();
      const [attempt] = await db
        .select()
        .from(speechAttempts)
        .where(eq(speechAttempts.id, input.attemptId))
        .limit(1);

      if (!attempt) throw new TRPCError({ code: "NOT_FOUND" });

      const role = await getPersonAccess(attempt.personId, ctx.user.id);
      if (!role || role === "view_only") throw new TRPCError({ code: "FORBIDDEN" });

      const finalScore = input.editedScore ?? attempt.caregiverScore;
      const updates: Record<string, unknown> = { confirmationStatus: input.confirmationStatus };

      if (input.confirmationStatus === "edited" && input.editedScore) {
        updates.originalScore = attempt.caregiverScore;
        updates.caregiverScore = input.editedScore;
        updates.caregiverEdits = JSON.stringify({ reason: input.editNotes, editedAt: new Date().toISOString() });
      }

      await db.update(speechAttempts).set(updates as any).where(eq(speechAttempts.id, input.attemptId));

      if (
        (input.confirmationStatus === "confirmed" || input.confirmationStatus === "edited") &&
        (finalScore === "clear" || finalScore === "close" || finalScore === "not_yet")
      ) {
        await updateWordInventory(attempt.personId, attempt.targetWord, finalScore, attempt.attemptType);
      }

      await auditLog(attempt.personId, ctx.user.id, role === "primary" ? "primary_caregiver" : "caregiver", "confirm_attempt", {
        attemptId: input.attemptId,
        status: input.confirmationStatus,
      });

      return { success: true };
    }),

  // ── Sound Profile ──────────────────────────────────────────────────────────

  getSoundProfile: protectedProcedure
    .input(z.object({ personId: z.number() }))
    .query(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (!role) throw new TRPCError({ code: "NOT_FOUND" });

      const db = await requireDb();
      return db
        .select()
        .from(speechSoundProfile)
        .where(eq(speechSoundProfile.personId, input.personId))
        .orderBy(speechSoundProfile.sound, speechSoundProfile.position);
    }),

  // ── Word Inventory ─────────────────────────────────────────────────────────

  getWordInventory: protectedProcedure
    .input(z.object({ personId: z.number() }))
    .query(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (!role) throw new TRPCError({ code: "NOT_FOUND" });

      const db = await requireDb();
      return db
        .select()
        .from(speechWordInventory)
        .where(eq(speechWordInventory.personId, input.personId))
        .orderBy(desc(speechWordInventory.clearCount), desc(speechWordInventory.closeCount));
    }),

  // ── Practice Targets ───────────────────────────────────────────────────────

  getPracticeTargets: protectedProcedure
    .input(z.object({ personId: z.number() }))
    .query(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (!role) throw new TRPCError({ code: "NOT_FOUND" });

      const db = await requireDb();
      return db
        .select()
        .from(speechPracticeTargets)
        .where(
          and(
            eq(speechPracticeTargets.personId, input.personId),
            eq(speechPracticeTargets.status, "active")
          )
        )
        .orderBy(desc(speechPracticeTargets.createdAt));
    }),

  generateTargets: protectedProcedure
    .input(z.object({ personId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (!role || role === "view_only") throw new TRPCError({ code: "FORBIDDEN" });

      const db = await requireDb();
      const inventory = await db
        .select()
        .from(speechWordInventory)
        .where(eq(speechWordInventory.personId, input.personId))
        .orderBy(desc(speechWordInventory.closeCount), desc(speechWordInventory.clearCount));

      const closeWords = inventory.filter((w: SpeechWordInventory) => w.status === "close").slice(0, 2);
      const emergingWords = inventory.filter((w: SpeechWordInventory) => w.status === "emerging").slice(0, 2);
      const meaningfulWords = inventory.filter((w: SpeechWordInventory) => w.isMeaningful && w.status === "not_observed").slice(0, 1);

      const candidates = [...closeWords, ...emergingWords, ...meaningfulWords].slice(0, 2);

      if (candidates.length === 0) {
        return {
          targets: [],
          message: "No practice targets could be generated yet. Try recording a few tracking sessions first so the tool can learn what sounds are emerging.",
        };
      }

      await db
        .update(speechPracticeTargets)
        .set({ status: "dismissed" })
        .where(
          and(
            eq(speechPracticeTargets.personId, input.personId),
            eq(speechPracticeTargets.recommendedBy, "system"),
            eq(speechPracticeTargets.status, "active")
          )
        );

      const newTargets = [];
      for (const word of candidates) {
        const w = word as SpeechWordInventory;
        const reason = w.status === "close"
          ? `This word is close to being produced clearly — practising it now may help it become more consistent.`
          : w.isMeaningful
          ? `This is a personally meaningful word. Practising familiar, important words can be motivating.`
          : `This word is beginning to emerge. Gentle practice may help it become more reliable.`;

        const [result] = await db.insert(speechPracticeTargets).values({
          personId: input.personId,
          createdBy: ctx.user.id,
          targetWord: w.word,
          recommendedBy: "system",
          reason,
          status: "active",
        });

        newTargets.push({
          id: (result as { insertId: number }).insertId,
          targetWord: w.word,
          reason,
          status: w.status,
        });
      }

      return {
        targets: newTargets,
        message: `Based on recent observations, here ${newTargets.length === 1 ? "is a suggested word" : "are suggested words"} to practise.`,
      };
    }),

  acceptTarget: protectedProcedure
    .input(z.object({
      personId: z.number(),
      targetWord: z.string().min(1).max(256),
      targetSound: z.string().max(16).optional(),
      targetPosition: z.enum(["initial", "medial", "final", "any"]).optional(),
      reason: z.string().max(500).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (!role || role === "view_only") throw new TRPCError({ code: "FORBIDDEN" });

      const db = await requireDb();
      const [result] = await db.insert(speechPracticeTargets).values({
        personId: input.personId,
        createdBy: ctx.user.id,
        targetWord: input.targetWord.toLowerCase().trim(),
        targetSound: input.targetSound,
        targetPosition: input.targetPosition,
        recommendedBy: "caregiver",
        reason: input.reason ?? "Caregiver-selected target.",
        status: "active",
      });

      return { id: (result as { insertId: number }).insertId };
    }),

  // ── Personal Words ─────────────────────────────────────────────────────────

  addPersonalWord: protectedProcedure
    .input(z.object({
      personId: z.number(),
      word: z.string().min(1).max(256),
      category: z.enum(["person", "food", "activity", "place", "item", "safety", "requesting", "work_program", "other"]).default("other"),
      notes: z.string().max(500).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (!role || role === "view_only") throw new TRPCError({ code: "FORBIDDEN" });

      const db = await requireDb();
      const [result] = await db.insert(speechPersonalWords).values({
        personId: input.personId,
        addedBy: ctx.user.id,
        word: input.word.toLowerCase().trim(),
        category: input.category,
        notes: input.notes,
      });

      await db
        .update(speechWordInventory)
        .set({ isMeaningful: true, meaningfulCategory: input.category })
        .where(and(
          eq(speechWordInventory.personId, input.personId),
          eq(speechWordInventory.word, input.word.toLowerCase().trim())
        ));

      return { id: (result as { insertId: number }).insertId };
    }),

  getPersonalWords: protectedProcedure
    .input(z.object({ personId: z.number() }))
    .query(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (!role) throw new TRPCError({ code: "NOT_FOUND" });

      const db = await requireDb();
      return db
        .select()
        .from(speechPersonalWords)
        .where(eq(speechPersonalWords.personId, input.personId))
        .orderBy(speechPersonalWords.category, speechPersonalWords.word);
    }),

  // ── Progress Dashboard ─────────────────────────────────────────────────────

  getProgressDashboard: protectedProcedure
    .input(z.object({ personId: z.number() }))
    .query(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (!role) throw new TRPCError({ code: "NOT_FOUND" });

      const db = await requireDb();

      const sessions = await db
        .select()
        .from(speechSessions)
        .where(eq(speechSessions.personId, input.personId));

      const completedSessions = sessions.filter((s: typeof sessions[0]) => s.completedAt !== null);

      const inventory = await db
        .select()
        .from(speechWordInventory)
        .where(eq(speechWordInventory.personId, input.personId));

      const consistentWords = inventory.filter((w: SpeechWordInventory) => w.status === "consistent");
      const closeWords = inventory.filter((w: SpeechWordInventory) => w.status === "close");
      const emergingWords = inventory.filter((w: SpeechWordInventory) => w.status === "emerging");

      const recentAttempts = await db
        .select()
        .from(speechAttempts)
        .where(
          and(
            eq(speechAttempts.personId, input.personId),
            eq(speechAttempts.confirmationStatus, "confirmed")
          )
        )
        .orderBy(desc(speechAttempts.createdAt))
        .limit(200);

      const clearAttempts = recentAttempts.filter((a: typeof recentAttempts[0]) => a.caregiverScore === "clear");
      const closeAttempts = recentAttempts.filter((a: typeof recentAttempts[0]) => a.caregiverScore === "close");
      const notYetAttempts = recentAttempts.filter((a: typeof recentAttempts[0]) => a.caregiverScore === "not_yet");
      const spontaneousAttempts = recentAttempts.filter((a: typeof recentAttempts[0]) => a.attemptType === "spontaneous");

      const activeTargets = await db
        .select()
        .from(speechPracticeTargets)
        .where(
          and(
            eq(speechPracticeTargets.personId, input.personId),
            eq(speechPracticeTargets.status, "active")
          )
        );

      const recentSessions = sessions
        .filter((s: typeof sessions[0]) => s.completedAt !== null)
        .sort((a: typeof sessions[0], b: typeof sessions[0]) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 10);

      return {
        summary: {
          totalSessions: completedSessions.length,
          totalAttempts: recentAttempts.length,
          consistentWords: consistentWords.length,
          closeWords: closeWords.length,
          emergingWords: emergingWords.length,
          totalWordsTracked: inventory.length,
          activeTargets: activeTargets.length,
          spontaneousAttempts: spontaneousAttempts.length,
          clearAttempts: clearAttempts.length,
          closeAttempts: closeAttempts.length,
          notYetAttempts: notYetAttempts.length,
        },
        wordInventory: {
          consistent: consistentWords.map((w: SpeechWordInventory) => ({ word: w.word, clearCount: w.clearCount, isMeaningful: w.isMeaningful })),
          close: closeWords.map((w: SpeechWordInventory) => ({ word: w.word, closeCount: w.closeCount, isMeaningful: w.isMeaningful })),
          emerging: emergingWords.map((w: SpeechWordInventory) => ({ word: w.word, clearCount: w.clearCount, isMeaningful: w.isMeaningful })),
        },
        recentSessions: recentSessions.map((s: typeof sessions[0]) => ({
          id: s.id,
          sessionType: s.sessionType,
          createdAt: s.createdAt,
          completedAt: s.completedAt,
          context: s.context,
          notes: s.notes,
        })),
        activeTargets: activeTargets.map((t: typeof activeTargets[0]) => ({
          id: t.id,
          targetWord: t.targetWord,
          reason: t.reason,
          recommendedBy: t.recommendedBy,
          practiceSessionCount: t.practiceSessionCount,
        })),
      };
    }),

  // ── Share Links ────────────────────────────────────────────────────────────

  createShareLink: protectedProcedure
    .input(z.object({
      personId: z.number(),
      label: z.string().max(256).optional(),
      accessLevel: z.enum(["view_only", "report_only"]).default("report_only"),
      expiresInDays: z.number().int().min(1).max(90).default(30),
    }))
    .mutation(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (role !== "primary") throw new TRPCError({ code: "FORBIDDEN", message: "Only the primary caregiver can create share links." });

      const db = await requireDb();
      const token = crypto.randomBytes(32).toString("hex");
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + input.expiresInDays);

      await db.insert(speechShareLinks).values({
        personId: input.personId,
        createdBy: ctx.user.id,
        token,
        accessLevel: input.accessLevel,
        label: input.label,
        expiresAt,
      });

      await auditLog(input.personId, ctx.user.id, "primary_caregiver", "create_share_link", { accessLevel: input.accessLevel, expiresInDays: input.expiresInDays });
      return { token, expiresAt };
    }),

  getShareLinks: protectedProcedure
    .input(z.object({ personId: z.number() }))
    .query(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (role !== "primary") throw new TRPCError({ code: "FORBIDDEN" });

      const db = await requireDb();
      return db
        .select()
        .from(speechShareLinks)
        .where(eq(speechShareLinks.personId, input.personId))
        .orderBy(desc(speechShareLinks.createdAt));
    }),

  revokeShareLink: protectedProcedure
    .input(z.object({ linkId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await requireDb();
      const [link] = await db
        .select()
        .from(speechShareLinks)
        .where(eq(speechShareLinks.id, input.linkId))
        .limit(1);

      if (!link) throw new TRPCError({ code: "NOT_FOUND" });

      const role = await getPersonAccess(link.personId, ctx.user.id);
      if (role !== "primary") throw new TRPCError({ code: "FORBIDDEN" });

      await db.update(speechShareLinks).set({ revokedAt: new Date() }).where(eq(speechShareLinks.id, input.linkId));
      await auditLog(link.personId, ctx.user.id, "primary_caregiver", "revoke_share_link", { linkId: input.linkId });
      return { success: true };
    }),

  renewShareLink: protectedProcedure
    .input(z.object({ linkId: z.number(), expiresInDays: z.number().int().min(1).max(365).default(30) }))
    .mutation(async ({ ctx, input }) => {
      const db = await requireDb();
      const [link] = await db
        .select()
        .from(speechShareLinks)
        .where(eq(speechShareLinks.id, input.linkId))
        .limit(1);
      if (!link) throw new TRPCError({ code: "NOT_FOUND" });
      if (link.revokedAt) throw new TRPCError({ code: "BAD_REQUEST", message: "Cannot renew a revoked link." });
      const role = await getPersonAccess(link.personId, ctx.user.id);
      if (role !== "primary") throw new TRPCError({ code: "FORBIDDEN" });
      const newExpiry = new Date();
      newExpiry.setDate(newExpiry.getDate() + input.expiresInDays);
      await db
        .update(speechShareLinks)
        .set({ expiresAt: newExpiry })
        .where(eq(speechShareLinks.id, input.linkId));
      await auditLog(link.personId, ctx.user.id, "primary_caregiver", "renew_share_link", { linkId: input.linkId, expiresAt: newExpiry });
      return { expiresAt: newExpiry };
    }),

  // ── Caregiver Invite ──────────────────────────────────────────────────────

  inviteCaregiver: protectedProcedure
    .input(z.object({
      personId: z.number(),
      inviteeEmail: z.string().email().max(256),
      role: z.enum(["caregiver", "professional", "view_only"]).default("caregiver"),
      message: z.string().max(500).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (role !== "primary") throw new TRPCError({ code: "FORBIDDEN", message: "Only the primary caregiver can invite others." });

      const db = await requireDb();
      const [person] = await db
        .select({ name: speechPersons.name })
        .from(speechPersons)
        .where(eq(speechPersons.id, input.personId))
        .limit(1);

      if (!person) throw new TRPCError({ code: "NOT_FOUND" });

      const token = crypto.randomBytes(32).toString("hex");
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 14); // 14-day invite window

      await db.insert(speechCaregiverAccess).values({
        personId: input.personId,
        caregiverId: null, // placeholder until accepted
        inviteEmail: input.inviteeEmail,
        role: input.role,
        inviteToken: token,
        inviteTokenExpiry: expiresAt,
        invitedAt: new Date(),
      });

      await auditLog(input.personId, ctx.user.id, "primary_caregiver", "invite_caregiver", { email: input.inviteeEmail, role: input.role });

      const inviteUrl = `${process.env.VITE_OAUTH_PORTAL_URL ? '' : ''}/tools/speech-progress-tracker/invite/${token}`;
      return { token, inviteUrl, expiresAt, personName: person.name };
    }),

  getInviteByToken: protectedProcedure
    .input(z.object({ token: z.string().length(64) }))
    .query(async ({ ctx: _ctx, input }) => {
      const db = await requireDb();
      const [access] = await db
        .select({
          id: speechCaregiverAccess.id,
          personId: speechCaregiverAccess.personId,
          role: speechCaregiverAccess.role,
          inviteTokenExpiry: speechCaregiverAccess.inviteTokenExpiry,
          acceptedAt: speechCaregiverAccess.acceptedAt,
          revokedAt: speechCaregiverAccess.revokedAt,
          personName: speechPersons.name,
          personCondition: speechPersons.primaryCondition,
        })
        .from(speechCaregiverAccess)
        .innerJoin(speechPersons, eq(speechCaregiverAccess.personId, speechPersons.id))
        .where(eq(speechCaregiverAccess.inviteToken, input.token))
        .limit(1);

      if (!access) throw new TRPCError({ code: "NOT_FOUND", message: "Invite not found or has expired." });
      if (access.revokedAt) throw new TRPCError({ code: "FORBIDDEN", message: "This invite has been revoked." });
      if (access.acceptedAt) throw new TRPCError({ code: "CONFLICT", message: "This invite has already been accepted." });
      if (access.inviteTokenExpiry && new Date(access.inviteTokenExpiry) < new Date()) {
        throw new TRPCError({ code: "FORBIDDEN", message: "This invite has expired." });
      }

      return {
        id: access.id,
        personId: access.personId,
        personName: access.personName,
        personCondition: access.personCondition,
        role: access.role,
        expiresAt: access.inviteTokenExpiry,
      };
    }),

  acceptInvite: protectedProcedure
    .input(z.object({ token: z.string().length(64) }))
    .mutation(async ({ ctx, input }) => {
      const db = await requireDb();
      const [access] = await db
        .select()
        .from(speechCaregiverAccess)
        .where(eq(speechCaregiverAccess.inviteToken, input.token))
        .limit(1);

      if (!access) throw new TRPCError({ code: "NOT_FOUND", message: "Invite not found." });
      if (access.revokedAt) throw new TRPCError({ code: "FORBIDDEN", message: "This invite has been revoked." });
      if (access.acceptedAt) throw new TRPCError({ code: "CONFLICT", message: "This invite has already been accepted." });
      if (access.inviteTokenExpiry && new Date(access.inviteTokenExpiry) < new Date()) {
        throw new TRPCError({ code: "FORBIDDEN", message: "This invite has expired." });
      }

      await db.update(speechCaregiverAccess).set({
        caregiverId: ctx.user.id,
        acceptedAt: new Date(),
        inviteToken: null,
      }).where(eq(speechCaregiverAccess.id, access.id));

      await auditLog(access.personId, ctx.user.id, access.role, "accept_invite", { accessId: access.id });
      return { personId: access.personId, role: access.role };
    }),

  getCaregiverAccess: protectedProcedure
    .input(z.object({ personId: z.number() }))
    .query(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (role !== "primary") throw new TRPCError({ code: "FORBIDDEN" });

      const db = await requireDb();
      return db
        .select({
          id: speechCaregiverAccess.id,
          role: speechCaregiverAccess.role,
          inviteEmail: speechCaregiverAccess.inviteEmail,
          acceptedAt: speechCaregiverAccess.acceptedAt,
          revokedAt: speechCaregiverAccess.revokedAt,
          inviteTokenExpiry: speechCaregiverAccess.inviteTokenExpiry,
          invitedAt: speechCaregiverAccess.invitedAt,
        })
        .from(speechCaregiverAccess)
        .where(eq(speechCaregiverAccess.personId, input.personId))
        .orderBy(desc(speechCaregiverAccess.invitedAt));
    }),

  revokeAccess: protectedProcedure
    .input(z.object({ accessId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await requireDb();
      const [access] = await db
        .select()
        .from(speechCaregiverAccess)
        .where(eq(speechCaregiverAccess.id, input.accessId))
        .limit(1);

      if (!access) throw new TRPCError({ code: "NOT_FOUND" });

      const role = await getPersonAccess(access.personId, ctx.user.id);
      if (role !== "primary") throw new TRPCError({ code: "FORBIDDEN" });

      await db.update(speechCaregiverAccess).set({ revokedAt: new Date() }).where(eq(speechCaregiverAccess.id, input.accessId));
      await auditLog(access.personId, ctx.user.id, "primary_caregiver", "revoke_access", { accessId: input.accessId });
      return { success: true };
    }),

  // ── Progress Timeline ──────────────────────────────────────────────────────

  getProgressTimeline: protectedProcedure
    .input(z.object({ personId: z.number() }))
    .query(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (!role) throw new TRPCError({ code: "NOT_FOUND" });

      const db = await requireDb();

      // All completed sessions ordered by date
      const sessions = await db
        .select()
        .from(speechSessions)
        .where(and(
          eq(speechSessions.personId, input.personId),
          sql`${speechSessions.completedAt} IS NOT NULL`
        ))
        .orderBy(speechSessions.createdAt);

      // All confirmed attempts ordered by date
      const attempts = await db
        .select()
        .from(speechAttempts)
        .where(and(
          eq(speechAttempts.personId, input.personId),
          eq(speechAttempts.confirmationStatus, "confirmed")
        ))
        .orderBy(speechAttempts.createdAt);

      // Build per-session data points
      const sessionPoints = sessions.map((s: typeof sessions[0]) => {
        const sessionAttempts = attempts.filter((a: typeof attempts[0]) => a.sessionId === s.id);
        const clearCount = sessionAttempts.filter((a: typeof attempts[0]) => a.caregiverScore === "clear").length;
        const closeCount = sessionAttempts.filter((a: typeof attempts[0]) => a.caregiverScore === "close").length;
        const notYetCount = sessionAttempts.filter((a: typeof attempts[0]) => a.caregiverScore === "not_yet").length;
        const spontaneousCount = sessionAttempts.filter((a: typeof attempts[0]) => a.attemptType === "spontaneous").length;
        return {
          sessionId: s.id,
          date: s.createdAt,
          sessionType: s.sessionType,
          totalAttempts: sessionAttempts.length,
          clearCount,
          closeCount,
          notYetCount,
          spontaneousCount,
        };
      });

      // Build cumulative word inventory growth over time
      // Track when each word first appeared as clear/close/emerging
      const wordFirstSeen: Record<string, { date: Date; status: string }> = {};
      for (const attempt of attempts) {
        const word = attempt.targetWord;
        const score = attempt.caregiverScore;
        if (score === "clear" || score === "close" || score === "not_yet") {
          if (!wordFirstSeen[word]) {
            wordFirstSeen[word] = { date: new Date(attempt.createdAt), status: score };
          }
        }
      }

      // Sort sessions by date and compute cumulative word count at each session
      const sortedSessions = [...sessions].sort(
        (a: typeof sessions[0], b: typeof sessions[0]) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );

      const inventoryGrowth = sortedSessions.map((s: typeof sessions[0]) => {
        const sessionDate = new Date(s.createdAt);
        const wordsKnownByThen = Object.values(wordFirstSeen).filter(
          (w) => w.date <= sessionDate
        );
        return {
          date: s.createdAt,
          totalWords: wordsKnownByThen.length,
          consistentWords: wordsKnownByThen.filter((w) => w.status === "clear").length,
          emergingWords: wordsKnownByThen.filter((w) => w.status !== "clear").length,
        };
      });

      return { sessionPoints, inventoryGrowth };
    }),

  // ── Export ─────────────────────────────────────────────────────────────────

  getExportData: protectedProcedure
    .input(z.object({ personId: z.number() }))
    .query(async ({ ctx, input }) => {
      const role = await getPersonAccess(input.personId, ctx.user.id);
      if (!role) throw new TRPCError({ code: "NOT_FOUND" });

      const db = await requireDb();
      const [person] = await db
        .select()
        .from(speechPersons)
        .where(eq(speechPersons.id, input.personId))
        .limit(1);

      if (!person) throw new TRPCError({ code: "NOT_FOUND" });

      const sessions = await db
        .select()
        .from(speechSessions)
        .where(eq(speechSessions.personId, input.personId))
        .orderBy(speechSessions.createdAt);

      const attempts = await db
        .select()
        .from(speechAttempts)
        .where(and(
          eq(speechAttempts.personId, input.personId),
          eq(speechAttempts.confirmationStatus, "confirmed")
        ))
        .orderBy(speechAttempts.createdAt);

      const inventory = await db
        .select()
        .from(speechWordInventory)
        .where(eq(speechWordInventory.personId, input.personId))
        .orderBy(desc(speechWordInventory.clearCount));

      await auditLog(input.personId, ctx.user.id, role === "primary" ? "primary_caregiver" : role, "export_data");

      return {
        disclaimer: "Family-reported, non-clinical observation record. This is not a diagnosis, formal speech assessment or replacement for a qualified speech-language pathologist.",
        person: {
          name: person.name,
          pronouns: person.pronouns,
          primaryCondition: person.primaryCondition,
          communicationMethods: parseJsonArray(person.communicationMethods),
          aacDevices: parseJsonArray(person.aacDevices),
        },
        exportDate: new Date().toISOString(),
        sessions: sessions.map((s: typeof sessions[0]) => ({
          date: s.createdAt,
          type: s.sessionType,
          context: s.context,
          notes: s.notes,
          completed: !!s.completedAt,
        })),
        wordInventory: inventory.map((w: SpeechWordInventory) => ({
          word: w.word,
          status: w.status,
          totalAttempts: w.totalAttempts,
          clearCount: w.clearCount,
          closeCount: w.closeCount,
          isMeaningful: w.isMeaningful,
          category: w.meaningfulCategory,
          lastAttempt: w.lastAttemptAt,
        })),
        attempts: attempts.map((a: typeof attempts[0]) => ({
          date: a.createdAt,
          word: a.targetWord,
          type: a.attemptType,
          score: a.caregiverScore,
          soundedLike: a.soundedLike,
          beginningHeard: a.beginningHeard,
          middleHeard: a.middleHeard,
          endingHeard: a.endingHeard,
          syllablesHeard: a.syllablesHeard,
          context: a.context,
          notes: a.notes,
        })),
      };
    }),

  // ── Public shared view (for SLPs / read-only recipients) ─────────────────
  getSharedView: publicProcedure
    .input(z.object({ token: z.string().min(1) }))
    .query(async ({ input }) => {
      const db = await requireDb();
      const [link] = await db
        .select()
        .from(speechShareLinks)
        .where(eq(speechShareLinks.token, input.token))
        .limit(1);
      if (!link) throw new TRPCError({ code: "NOT_FOUND", message: "Share link not found or has expired." });
      if (link.revokedAt) throw new TRPCError({ code: "FORBIDDEN", message: "This share link has been revoked." });
      if (link.expiresAt && new Date(link.expiresAt) < new Date()) {
        throw new TRPCError({ code: "FORBIDDEN", message: "This share link has expired." });
      }
      const [person] = await db
        .select({ id: speechPersons.id, name: speechPersons.name })
        .from(speechPersons)
        .where(eq(speechPersons.id, link.personId))
        .limit(1);
      if (!person) throw new TRPCError({ code: "NOT_FOUND" });

      // Track access: update lastAccessedAt and increment accessCount (fire-and-forget)
      db.update(speechShareLinks)
        .set({
          lastAccessedAt: new Date(),
          accessCount: (link.accessCount ?? 0) + 1,
        })
        .where(eq(speechShareLinks.id, link.id))
        .catch(() => { /* non-critical, ignore errors */ });

      const inventory = await db
        .select()
        .from(speechWordInventory)
        .where(eq(speechWordInventory.personId, link.personId));
      const sessions = await db
        .select()
        .from(speechSessions)
        .where(eq(speechSessions.personId, link.personId))
        .orderBy(desc(speechSessions.createdAt))
        .limit(10);
      // Fetch attempt counts per session for the summary
      const sessionIds = sessions.map((s) => s.id);
      const sessionAttempts = sessionIds.length > 0
        ? await db
            .select({ sessionId: speechAttempts.sessionId, caregiverScore: speechAttempts.caregiverScore })
            .from(speechAttempts)
            .where(inArray(speechAttempts.sessionId, sessionIds))
        : [];
      // Sound profile is a per-sound row model
      const soundRows = await db
        .select()
        .from(speechSoundProfile)
        .where(eq(speechSoundProfile.personId, link.personId))
        .orderBy(speechSoundProfile.sound);

      // Aggregate AI sound insights from recent audio recordings
      const audioRows = await db
        .select()
        .from(speechAudioRecordings)
        .where(
          and(
            eq(speechAudioRecordings.personId, link.personId),
            eq(speechAudioRecordings.analysisStatus, "done")
          )
        )
        .orderBy(desc(speechAudioRecordings.createdAt))
        .limit(10);

      let soundInsights: {
        solidSounds: string[];
        emergingSounds: string[];
        notYetSounds: string[];
        activePatterns: Array<{ pattern: string; description: string; count: number }>;
        suggestedNextWords: Array<{ word: string; reason: string }>;
        recordingCount: number;
      } | null = null;

      if (audioRows.length > 0) {
        const allSolid = new Set<string>();
        const allEmerging = new Set<string>();
        const allNotYet = new Set<string>();
        const allPatterns = new Map<string, { description: string; count: number }>();
        const allSuggestedWords = new Map<string, { reason: string; count: number }>();

        for (const rec of audioRows) {
          if (!rec.analysisJson) continue;
          const a = JSON.parse(rec.analysisJson) as SpeechAnalysisResult;
          a.soundInventory.solid.forEach((s) => allSolid.add(s));
          a.soundInventory.emerging.forEach((s) => allEmerging.add(s));
          a.soundInventory.notYet.forEach((s) => allNotYet.add(s));
          for (const p of a.substitutionPatterns) {
            const ex = allPatterns.get(p.pattern);
            if (ex) ex.count++;
            else allPatterns.set(p.pattern, { description: p.description, count: 1 });
          }
          for (const w of a.suggestedNextWords) {
            const ex = allSuggestedWords.get(w.word);
            if (ex) ex.count++;
            else allSuggestedWords.set(w.word, { reason: w.reason, count: 1 });
          }
        }

        soundInsights = {
          solidSounds: Array.from(allSolid),
          emergingSounds: Array.from(allEmerging),
          notYetSounds: Array.from(allNotYet),
          activePatterns: Array.from(allPatterns.entries())
            .sort((a, b) => b[1].count - a[1].count)
            .map(([pattern, { description, count }]) => ({ pattern, description, count })),
          suggestedNextWords: Array.from(allSuggestedWords.entries())
            .sort((a, b) => b[1].count - a[1].count)
            .slice(0, 8)
            .map(([word, { reason }]) => ({ word, reason })),
          recordingCount: audioRows.length,
        };
      }

      const displayName = person.name.split(" ")[0];
      return {
        displayName,
        accessLevel: link.accessLevel,
        label: link.label,
        expiresAt: link.expiresAt,
        lastAccessedAt: link.lastAccessedAt,
        accessCount: (link.accessCount ?? 0) + 1, // return the incremented value
        wordInventory: inventory.map((w: SpeechWordInventory) => ({
          word: w.word,
          status: w.status,
          totalAttempts: w.totalAttempts,
          clearCount: w.clearCount,
          closeCount: w.closeCount,
          isMeaningful: w.isMeaningful,
          category: w.meaningfulCategory,
        })),
        sessionCount: sessions.length,
        recentSessions: sessions.map((s) => {
          const attemptsForSession = sessionAttempts.filter((a) => a.sessionId === s.id);
          const clearAttempts = attemptsForSession.filter((a) => a.caregiverScore === "clear").length;
          const closeAttempts = attemptsForSession.filter((a) => a.caregiverScore === "close").length;
          return {
            date: s.createdAt,
            context: s.context,
            notes: s.notes,
            completed: !!s.completedAt,
            totalAttempts: attemptsForSession.length,
            clearAttempts,
            closeAttempts,
          };
        }),
        soundProfile: soundRows.map((r) => ({
          sound: r.sound,
          position: r.position,
          status: r.status,
          confirmedSessionCount: r.confirmedSessionCount,
        })),
        soundInsights,
      };
    }),
});
