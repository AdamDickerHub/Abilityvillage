import { randomBytes } from "node:crypto";
import { TRPCError } from "@trpc/server";
import { and, count, desc, eq, gte, ne, sql } from "drizzle-orm";
import { storyStudioSubmissions } from "../drizzle/schema";
import { getDb } from "./db";

export type StoryStudioSubmission = typeof storyStudioSubmissions.$inferSelect;
export type NewStoryStudioSubmission = typeof storyStudioSubmissions.$inferInsert;
async function studioDb() {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Story Studio is temporarily unavailable." });
  return db;
}
export async function insertStoryStudioSubmission(values: NewStoryStudioSubmission) {
  const db = await studioDb();
  await db.insert(storyStudioSubmissions).values(values);
}
export async function countRecentStoryStudioEmail(email: string, sinceMs: number) {
  const db = await studioDb();
  const [result] = await db.select({ total: count() }).from(storyStudioSubmissions)
    .where(and(eq(storyStudioSubmissions.contactEmail, email), gte(storyStudioSubmissions.createdAtMs, sinceMs)));
  return result?.total ?? 0;
}
/** Explicit DTO projection: never load envelope keys, storage paths or capability hashes into the list. */
export async function listStoryStudioSubmissions() {
  const db = await studioDb();
  const s = storyStudioSubmissions;
  return db.select({
    id: s.id, title: s.title, content: s.content, format: s.format, displayName: s.displayName,
    identityPreference: s.identityPreference, contactEmail: s.contactEmail, topic: s.topic,
    consideration: s.consideration, consentVersion: s.consentVersion,
    adultConfirmed: s.adultConfirmed, reviewConsent: s.reviewConsent,
    ownStoryConfirmed: s.ownStoryConfirmed, reviewedStory: s.reviewedStory,
    mediaMime: s.mediaMime, mediaBytes: s.mediaBytes,
    hasMedia: sql<boolean>`${s.mediaKey} is not null`.mapWith(Boolean),
    status: s.status, adminNotes: s.adminNotes, reviewedByUserId: s.reviewedByUserId,
    createdAtMs: s.createdAtMs, updatedAtMs: s.updatedAtMs, reviewedAtMs: s.reviewedAtMs,
  }).from(s).orderBy(desc(s.createdAtMs)).limit(100);
}
/** Server-only media envelope metadata, never returned directly by a procedure. */
export async function getStoryStudioMediaRecord(id: string) {
  const db = await studioDb();
  const s = storyStudioSubmissions;
  const [record] = await db.select({
    id: s.id, status: s.status, mediaKey: s.mediaKey, wrappedMediaKey: s.wrappedMediaKey,
    mediaMime: s.mediaMime, mediaBytes: s.mediaBytes,
  }).from(s).where(eq(s.id, id)).limit(1);
  return record ?? null;
}
export async function reviewStoryStudioSubmission(id: string, status: "needs_follow_up" | "ready_for_contact" | "declined", adminNotes: string, userId: number, nowMs: number) {
  const db = await studioDb();
  const s = storyStudioSubmissions;
  // Atomic condition prevents a concurrent withdrawal from being revived or repopulated with notes.
  // A feature-permission conversation requires the separate optional consideration choice.
  const [result] = await db.update(s).set({ status, adminNotes, reviewedByUserId: userId, reviewedAtMs: nowMs, updatedAtMs: nowMs })
    .where(and(eq(s.id, id), ne(s.status, "withdrawn"), status === "ready_for_contact" ? eq(s.consideration, true) : undefined));
  return result.affectedRows > 0;
}
export function storyStudioWithdrawalValues(nowMs: number) {
  return {
    status: "withdrawn" as const, title: "", content: null, format: null,
    displayName: null, identityPreference: null, contactEmail: null, topic: null,
    consideration: false, consentVersion: "", adultConfirmed: false, reviewConsent: false,
    ownStoryConfirmed: false, reviewedStory: false,
    mediaKey: null, mediaMime: null, mediaBytes: null, wrappedMediaKey: null,
    // Replace the mandatory unique hash with unrelated random bits, revoking the capability.
    withdrawalHash: randomBytes(32).toString("hex"),
    adminNotes: null, reviewedByUserId: null, updatedAtMs: nowMs,
  };
}
export async function withdrawStoryStudioSubmission(id: string, withdrawalHash: string, nowMs: number) {
  const db = await studioDb();
  const s = storyStudioSubmissions;
  // A single indexed SQL mutation verifies the capability before crypto-shredding.
  await db.update(s).set(storyStudioWithdrawalValues(nowMs))
    .where(and(eq(s.id, id), eq(s.withdrawalHash, withdrawalHash), ne(s.status, "withdrawn")));
}
export async function adminWithdrawStoryStudioSubmission(id: string, nowMs: number) {
  const db = await studioDb();
  const s = storyStudioSubmissions;
  await db.update(s).set(storyStudioWithdrawalValues(nowMs)).where(and(eq(s.id, id), ne(s.status, "withdrawn")));
}
