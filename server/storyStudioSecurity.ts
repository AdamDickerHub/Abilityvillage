import { createCipheriv, createDecipheriv, createHash, createHmac, hkdfSync, randomBytes } from "node:crypto";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { COMMUNITY_HUB_REGISTRY } from "../shared/communityHubs";
import { PUBLIC_HUB_WEBSITE_KEYS, hubWebsiteContent } from "../shared/hubWebsiteContent";

export const STORY_STUDIO_CONSENT_VERSION = "story-studio-2026-11-24";
export const MAX_STORY_MEDIA_BYTES = 25 * 1024 * 1024;
export const MAX_STORY_CIPHERTEXT_BYTES = MAX_STORY_MEDIA_BYTES + 29;
const MAX_BASE64_LENGTH = 4 * Math.ceil(MAX_STORY_MEDIA_BYTES / 3);
const topics = new Map<string, string>([["general", "general"]]);
for (const hub of COMMUNITY_HUB_REGISTRY) {
  for (const alias of [hub.id, hub.href, hub.label]) topics.set(alias.toLowerCase(), hub.id);
}
for (const key of PUBLIC_HUB_WEBSITE_KEYS) {
  const hub = hubWebsiteContent[key];
  for (const alias of [key, hub.rootPath, hub.name]) topics.set(alias.toLowerCase(), key);
}

export const storyStudioSubmitInput = z.object({
  title: z.string().trim().min(3).max(160),
  content: z.string().trim().max(12_000).nullable().optional(),
  format: z.enum(["text", "audio", "video"]),
  displayName: z.string().trim().max(80),
  identityPreference: z.enum(["first_name", "pseudonym", "anonymous"]),
  contactEmail: z.string().trim().max(320).email(),
  topic: z.string().trim().max(64).refine(value => topics.has(value.toLowerCase()), "Choose a Community topic or general").optional(),
  consideration: z.boolean().default(false),
  adultConfirmed: z.literal(true),
  reviewConsent: z.literal(true),
  ownStoryConfirmed: z.literal(true),
  reviewedStory: z.literal(true),
  websiteConfirm: z.string().max(512).optional(),
  media: z.object({
    base64: z.string().min(4).max(MAX_BASE64_LENGTH),
    mime: z.string().trim().max(80),
  }).strict().optional(),
}).strict().superRefine((value, context) => {
  if (value.identityPreference !== "anonymous" && !value.displayName) {
    context.addIssue({ code: "custom", path: ["displayName"], message: "Choose a display name" });
  }
  if (value.format === "text") {
    if (!value.content || value.content.length < 50) context.addIssue({ code: "custom", path: ["content"], message: "Write at least 50 characters" });
    if (value.media) context.addIssue({ code: "custom", path: ["media"], message: "Text stories cannot include media" });
  } else if (!value.media) {
    context.addIssue({ code: "custom", path: ["media"], message: "Audio and video stories require media" });
  }
});
export type StoryStudioSubmitInput = z.infer<typeof storyStudioSubmitInput>;
export const storyStudioIdInput = z.object({ id: z.string().uuid() }).strict();
export const storyStudioWithdrawInput = z.object({
  id: z.string().uuid(), withdrawalCode: z.string().min(40).max(64).regex(/^[A-Za-z0-9_-]+$/),
}).strict();
export const storyStudioReviewInput = z.object({
  id: z.string().uuid(),
  status: z.enum(["needs_follow_up", "ready_for_contact", "declined"]),
  adminNotes: z.string().trim().min(10).max(4_000),
}).strict();
export const storyStudioAdminWithdrawInput = z.object({ id: z.string().uuid(), confirm: z.literal(true) }).strict();

export function normalizeStoryTopic(topic?: string) { return topic ? topics.get(topic.toLowerCase())! : null; }
export function normalizeStoryEmail(email?: string | null) { return email?.trim().toLowerCase() || null; }
export function hashWithdrawalCode(code: string) { return createHash("sha256").update(code).digest("hex"); }
export function issueWithdrawalCapability() {
  const withdrawalCode = randomBytes(32).toString("base64url");
  return { withdrawalCode, withdrawalHash: hashWithdrawalCode(withdrawalCode) };
}

function requireSecret(secret: string) {
  if (!secret.trim()) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Story Studio is temporarily unavailable." });
}

/** Fixed-window, process-local abuse control. Only HMACs are retained, never raw IPs.
 * At capacity new identities fail closed instead of evicting live rate limits.
 * Multi-instance deployments need a shared gateway limiter in addition to this one.
 */
export function createStoryStudioRateLimiter(maxIdentities = 10_000) {
  const entries = new Map<string, { count: number; expiresAt: number }>();
  return {
    consume(ip: string | undefined, secret: string, now = Date.now()) {
      requireSecret(secret);
      entries.forEach((value, key) => { if (value.expiresAt <= now) entries.delete(key); });
      const key = createHmac("sha256", secret).update("story-studio:rate:v1\0").update(ip || "unknown").digest("hex");
      let entry = entries.get(key);
      if (!entry) {
        if (entries.size >= maxIdentities) throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Please try again later." });
        entry = { count: 0, expiresAt: now + 15 * 60 * 1000 };
        entries.set(key, entry);
      }
      if (entry.count >= 3) throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Please try again later." });
      entry.count += 1;
    },
  };
}

function badMedia(): never { throw new TRPCError({ code: "BAD_REQUEST", message: "Use a supported audio or video file (maximum 25 MiB)." }); }
const MIME_TYPES = {
  audio: ["audio/mpeg", "audio/mp3", "audio/wav", "audio/x-wav", "audio/wave", "audio/ogg", "audio/webm", "audio/mp4"],
  video: ["video/mp4", "video/webm", "video/quicktime"],
} as const;
export function validateStoryMedia(format: "audio" | "video", base64: string, mimeInput: string) {
  const mime = mimeInput.trim().toLowerCase();
  if (!(MIME_TYPES[format] as readonly string[]).includes(mime)) badMedia();
  // Require canonical base64, not permissive Buffer decoding or a data URL.
  const padding = base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0;
  const decodedLength = base64.length / 4 * 3 - padding;
  // A simple character-class scan avoids recursive regex stacks on 35 MiB inputs.
  if (base64.length > MAX_BASE64_LENGTH || decodedLength > MAX_STORY_MEDIA_BYTES || base64.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(base64)) badMedia();
  const bytes = Buffer.from(base64, "base64");
  if (!bytes.length || bytes.length > MAX_STORY_MEDIA_BYTES || bytes.toString("base64") !== base64) badMedia();
  const prefix = (value: string) => bytes.subarray(0, value.length).equals(Buffer.from(value));
  const webm = bytes.length >= 4 && bytes.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3]));
  const mp4 = bytes.length >= 12 && bytes.toString("ascii", 4, 8) === "ftyp";
  const wav = bytes.length >= 12 && prefix("RIFF") && bytes.toString("ascii", 8, 12) === "WAVE";
  const ogg = bytes.length >= 4 && prefix("OggS");
  const mp3 = (bytes.length >= 3 && prefix("ID3")) || (bytes.length >= 4 && bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0 && (bytes[1] & 0x18) !== 0x08 && (bytes[1] & 0x06) !== 0 && (bytes[2] >> 4) !== 0 && (bytes[2] >> 4) !== 15 && (bytes[2] & 0x0c) !== 0x0c);
  const valid = mime.endsWith("/webm") ? webm : mime.endsWith("/mp4") || mime === "video/quicktime" ? mp4 : mime === "audio/ogg" ? ogg : ["audio/wav", "audio/x-wav", "audio/wave"].includes(mime) ? wav : mp3;
  if (!valid) badMedia();
  return { bytes, mime };
}

/** Versioned AES-256-GCM envelope: version byte, 12-byte nonce, 16-byte tag,
 * ciphertext. AAD binds both envelopes to the receipt and purpose.
 * JWT_SECRET rotation REQUIRES migrating wrapped keys with the old secret;
 * there is deliberately no plaintext fallback or credential mutation here.
 */
function wrappingKey(secret: string) {
  requireSecret(secret);
  return Buffer.from(hkdfSync("sha256", secret, "ability-village:story-studio:2026-11-24", "media-envelope-key:v1", 32));
}
function seal(plaintext: Buffer, key: Buffer, aad: string) {
  const nonce = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, nonce);
  cipher.setAAD(Buffer.from(aad));
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  return Buffer.concat([Buffer.from([1]), nonce, cipher.getAuthTag(), ciphertext]);
}
function open(envelope: Buffer, key: Buffer, aad: string) {
  if (envelope.length < 29 || envelope[0] !== 1) throw new Error("Invalid encrypted media");
  const decipher = createDecipheriv("aes-256-gcm", key, envelope.subarray(1, 13));
  decipher.setAAD(Buffer.from(aad));
  decipher.setAuthTag(envelope.subarray(13, 29));
  return Buffer.concat([decipher.update(envelope.subarray(29)), decipher.final()]);
}
export function encryptStoryMedia(plaintext: Buffer, id: string, secret: string) {
  if (!plaintext.length || plaintext.length > MAX_STORY_MEDIA_BYTES) badMedia();
  const wrapKey = wrappingKey(secret);
  const objectKey = randomBytes(32);
  try {
    return {
      ciphertext: seal(plaintext, objectKey, `story-studio:media:v1:${id}`),
      wrappedMediaKey: seal(objectKey, wrapKey, `story-studio:key:v1:${id}`).toString("base64"),
    };
  } finally { objectKey.fill(0); wrapKey.fill(0); }
}
export function decryptStoryMedia(ciphertext: Buffer, wrappedMediaKey: string, id: string, secret: string) {
  if (ciphertext.length > MAX_STORY_CIPHERTEXT_BYTES || wrappedMediaKey.length !== 84) throw new Error("Invalid encrypted media");
  const wrapKey = wrappingKey(secret);
  let objectKey: Buffer | undefined;
  try {
    objectKey = open(Buffer.from(wrappedMediaKey, "base64"), wrapKey, `story-studio:key:v1:${id}`);
    if (objectKey.length !== 32) throw new Error("Invalid encrypted media");
    return open(ciphertext, objectKey, `story-studio:media:v1:${id}`);
  } finally { objectKey?.fill(0); wrapKey.fill(0); }
}

/** Never allocate an unbounded download if object storage returns bad data. */
export async function readStoryCiphertext(response: Response) {
  if (!response.ok || !response.body) throw new Error("Media unavailable");
  const declared = response.headers.get("content-length");
  if (declared && Number(declared) > MAX_STORY_CIPHERTEXT_BYTES) { await response.body.cancel(); throw new Error("Media too large"); }
  const reader = response.body.getReader();
  const chunks: Buffer[] = [];
  let length = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_STORY_CIPHERTEXT_BYTES) { await reader.cancel(); throw new Error("Media too large"); }
      chunks.push(Buffer.from(value));
    }
    return Buffer.concat(chunks, length);
  } finally { reader.releaseLock(); }
}
