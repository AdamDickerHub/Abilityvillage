import { randomUUID } from "node:crypto";
import { TRPCError } from "@trpc/server";
import { ENV } from "../_core/env";
import { adminProcedure, publicProcedure, router } from "../_core/trpc";
import { storageGetSignedUrl, storagePut } from "../storage";
import {
  adminWithdrawStoryStudioSubmission, countRecentStoryStudioEmail, getStoryStudioMediaRecord,
  insertStoryStudioSubmission, listStoryStudioSubmissions, reviewStoryStudioSubmission,
  withdrawStoryStudioSubmission,
} from "../storyStudioDb";
import {
  STORY_STUDIO_CONSENT_VERSION, createStoryStudioRateLimiter, decryptStoryMedia, encryptStoryMedia,
  hashWithdrawalCode, issueWithdrawalCapability, normalizeStoryEmail, normalizeStoryTopic,
  readStoryCiphertext, storyStudioAdminWithdrawInput, storyStudioIdInput,
  storyStudioReviewInput, storyStudioSubmitInput, storyStudioWithdrawInput, validateStoryMedia,
} from "../storyStudioSecurity";

const submitLimiter = createStoryStudioRateLimiter();
function unavailable(): never {
  // Never attach storage/DB errors as causes: those can contain content, keys or signed URLs.
  throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Story Studio is temporarily unavailable." });
}
function mediaUnavailable(): never {
  throw new TRPCError({ code: "NOT_FOUND", message: "This story has no available media." });
}

export const storyStudioRouter = router({
  submit: publicProcedure.input(storyStudioSubmitInput).mutation(async ({ input, ctx }) => {
    ctx.res.setHeader?.("Cache-Control", "no-store, private");
    if (input.websiteConfirm?.trim()) return { success: true as const, receipt: null };
    // req.ip is resolved by the server's Express policy; never read forwarded headers here.
    submitLimiter.consume(ctx.req.ip, ENV.cookieSecret);
    const nowMs = Date.now();
    const id = randomUUID();
    const contactEmail = normalizeStoryEmail(input.contactEmail);
    const capability = issueWithdrawalCapability();
    let mediaKey: string | null = null;
    let wrappedMediaKey: string | null = null;
    let mediaMime: string | null = null;
    let mediaBytes: number | null = null;
    try {
      if (contactEmail && await countRecentStoryStudioEmail(contactEmail, nowMs - 24 * 60 * 60 * 1000) >= 5) {
        throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Please try again later." });
      }
      if (input.media && input.format !== "text") {
        const validated = validateStoryMedia(input.format, input.media.base64, input.media.mime);
        try {
          const encrypted = encryptStoryMedia(validated.bytes, id, ENV.cookieSecret);
          // The storage helper may append a suffix. Persist its key, never its URL.
          const stored = await storagePut(`private-story-studio/${id}.bin`, encrypted.ciphertext, "application/octet-stream");
          mediaKey = stored.key;
          wrappedMediaKey = encrypted.wrappedMediaKey;
          mediaMime = validated.mime;
          mediaBytes = validated.bytes.length;
        } finally { validated.bytes.fill(0); }
      }
      await insertStoryStudioSubmission({
        id, title: input.title, content: input.content || null, format: input.format,
        displayName: input.identityPreference === "anonymous" ? "Anonymous" : input.displayName,
        identityPreference: input.identityPreference, contactEmail,
        topic: normalizeStoryTopic(input.topic), consideration: input.consideration,
        consentVersion: STORY_STUDIO_CONSENT_VERSION,
        adultConfirmed: true, reviewConsent: true, ownStoryConfirmed: true, reviewedStory: true,
        mediaKey, mediaMime, mediaBytes, wrappedMediaKey,
        withdrawalHash: capability.withdrawalHash, status: "received",
        adminNotes: null, reviewedByUserId: null, reviewedAtMs: null,
        createdAtMs: nowMs, updatedAtMs: nowMs,
      });
      return { success: true as const, receipt: { id, withdrawalCode: capability.withdrawalCode } };
    } catch (error) {
      if (error instanceof TRPCError && ["BAD_REQUEST", "TOO_MANY_REQUESTS"].includes(error.code)) throw error;
      return unavailable();
    }
  }),

  withdraw: publicProcedure.input(storyStudioWithdrawInput).mutation(async ({ input, ctx }) => {
    ctx.res.setHeader?.("Cache-Control", "no-store, private");
    try {
      await withdrawStoryStudioSubmission(input.id, hashWithdrawalCode(input.withdrawalCode), Date.now());
    } catch { unavailable(); }
    // Missing ID, wrong code, previously withdrawn and valid capability look identical.
    return { success: true as const };
  }),

  adminList: adminProcedure.query(async ({ ctx }) => {
    ctx.res.setHeader?.("Cache-Control", "no-store, private");
    try { return await listStoryStudioSubmissions(); } catch { return unavailable(); }
  }),

  getMedia: adminProcedure.input(storyStudioIdInput).mutation(async ({ input, ctx }) => {
    // Only an explicit admin action decrypts a bounded object. No signed URL leaves the server.
    ctx.res.setHeader?.("Cache-Control", "no-store, private");
    let plaintext: Buffer | undefined;
    try {
      const record = await getStoryStudioMediaRecord(input.id);
      if (!record || record.status === "withdrawn" || !record.mediaKey || !record.wrappedMediaKey || !record.mediaMime || !record.mediaBytes) mediaUnavailable();
      const url = await storageGetSignedUrl(record.mediaKey);
      const response = await fetch(url, { signal: AbortSignal.timeout(15_000) });
      const ciphertext = await readStoryCiphertext(response);
      plaintext = decryptStoryMedia(ciphertext, record.wrappedMediaKey, input.id, ENV.cookieSecret);
      if (plaintext.length !== record.mediaBytes) mediaUnavailable();
      // Recheck after download/decryption: withdrawal may have occurred during I/O.
      const current = await getStoryStudioMediaRecord(input.id);
      if (!current || current.status === "withdrawn" || current.mediaKey !== record.mediaKey || current.wrappedMediaKey !== record.wrappedMediaKey) mediaUnavailable();
      return { base64: plaintext.toString("base64"), mime: record.mediaMime };
    } catch (error) {
      if (error instanceof TRPCError && error.code === "NOT_FOUND") throw error;
      return unavailable();
    } finally { plaintext?.fill(0); }
  }),

  review: adminProcedure.input(storyStudioReviewInput).mutation(async ({ input, ctx }) => {
    let changed: boolean;
    try { changed = await reviewStoryStudioSubmission(input.id, input.status, input.adminNotes, ctx.user.id, Date.now()); }
    catch { return unavailable(); }
    if (!changed) throw new TRPCError({ code: "NOT_FOUND", message: "No reviewable submission was found." });
    // No status is a publication or release decision; this does not contact anyone.
    return { success: true as const, status: input.status };
  }),

  adminWithdraw: adminProcedure.input(storyStudioAdminWithdrawInput).mutation(async ({ input }) => {
    try { await adminWithdrawStoryStudioSubmission(input.id, Date.now()); } catch { return unavailable(); }
    return { success: true as const };
  }),
});
