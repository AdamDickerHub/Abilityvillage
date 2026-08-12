/**
 * Speech Audio Router
 *
 * Handles audio file uploads, Whisper transcription, and LLM-based
 * speech analysis for the Speech Progress Tracker.
 *
 * Clinical framework based on standard phonological process categories:
 * solid / emerging / not-yet sounds, substitution patterns, word shape
 * analysis, suggested next words, and caregiver encouragement.
 *
 * Privacy principles:
 * - Audio is stored in S3 with consent flag required
 * - Transcription is EXACT — never corrected or "fixed"
 * - Analysis uses clinical categories only, no personal identifiers in prompts
 */

import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { eq, and, desc } from "drizzle-orm";
import { router, protectedProcedure } from "../_core/trpc";
import { getDb } from "../db";
import {
  speechAudioRecordings,
  speechPersons,
  speechCaregiverAccess,
  speechWordInventory,
  speechSoundProfile,
  speechAttempts,
  type SpeechAudioRecording,
} from "../../drizzle/schema";
import { storagePut } from "../storage";
import { transcribeAudio } from "../_core/voiceTranscription";
import { invokeLLM } from "../_core/llm";
import { isNull } from "drizzle-orm";

// ─── DB helper ───────────────────────────────────────────────────────────────

async function requireDb() {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
  return db;
}

// ─── Access helper ────────────────────────────────────────────────────────────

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
  if (access.length === 0) return null;
  return access[0].role as "caregiver" | "professional" | "view_only";
}

// ─── Analysis JSON schema ─────────────────────────────────────────────────────

export interface SpeechAnalysisResult {
  transcribedText: string;
  soundInventory: {
    solid: string[];
    emerging: string[];
    notYet: string[];
  };
  substitutionPatterns: Array<{
    pattern: string;
    description: string;
    example: string;
  }>;
  wordAttemptQuality: "clear" | "close_approximation" | "substitution_present" | "unclear" | "no_attempt";
  wordShapeAnalysis: {
    syllableCount: number;
    syllableStructure: string;
    finalSoundPresent: boolean;
    stressPattern: "correct" | "reduced" | "collapsed";
    notes: string;
  };
  suggestedNextWords: Array<{
    word: string;
    reason: string;
    soundsUsed: string[];
  }>;
  wordsToEncourage: Array<{
    word: string;
    whyItWorks: string;
  }>;
  encouragementMessage: string;
  slpNotes: string;
}

// ─── LLM analysis helper ──────────────────────────────────────────────────────

async function runSpeechAnalysis(params: {
  transcribedText: string;
  targetWord: string;
  existingSoundProfile: Array<{ sound: string; position: string; status: string }>;
  existingWordInventory: Array<{ word: string; status: string; clearCount: number; closeCount: number }>;
}): Promise<SpeechAnalysisResult> {
  const { transcribedText, targetWord, existingSoundProfile, existingWordInventory } = params;

  // Build a compact profile summary for context (no names, no PII)
  const solidSounds = existingSoundProfile
    .filter((s) => s.status === "reliable")
    .map((s) => `${s.sound}(${s.position})`)
    .join(", ") || "none recorded yet";

  const emergingSounds = existingSoundProfile
    .filter((s) => s.status === "emerging")
    .map((s) => `${s.sound}(${s.position})`)
    .join(", ") || "none recorded yet";

  const masteredWords = existingWordInventory
    .filter((w) => w.status === "consistent" || w.status === "close")
    .map((w) => w.word)
    .slice(0, 20)
    .join(", ") || "none recorded yet";

  const systemPrompt = `You are a clinical speech-language pathology assistant helping caregivers track and understand speech development.

You analyse audio transcriptions using standard phonological process categories. You never correct transcriptions — the exact text is the evidence.

CLINICAL FRAMEWORK:
Sound categories:
- SOLID: consistently produced accurately (p, b, t, d, m, n, w, h, f, s, j-as-in-juice, r, final consonants k/t/d/n/m/p/ng, accurate vowels)
- EMERGING: ~50% accurate, on the cusp, highest-value practice targets (g, v, ch are common examples)
- NOT YET: substitutions are developmental patterns, not errors (initial k→t, l→r/w/h, z→sh, v at word start, th→d/f, consonant clusters)

Substitution patterns to identify:
- velar fronting: k/g → t/d
- cluster reduction: dropping a consonant from a blend
- gliding of L: l → r, w, or h
- stopping of TH: th → d or f
- final consonant deletion
- weak syllable deletion
- backing: t/d → k/g

Word shape principles:
- 1–2 syllable words are most reliable
- Words ending in vowel (-y, -o, -ee) or nasal (-n, -m) have reliable endings
- Repeated-syllable words (mama, papa, Mimi, Poppy) guarantee success
- Brand-new words with extra unstressed beats tend to collapse
- Final consonants are often more reliable than initial ones

Suggested next words should use only SOLID sounds, be 1–2 syllables, and avoid the person's known difficult patterns.

Encouragement messages should be warm, specific, and caregiver-facing — name what went well, note what is emerging without framing it as wrong, give one concrete next step.

NEVER include any personal names or identifying information in your response.
ALWAYS respond with valid JSON matching the exact schema provided.`;

  const userPrompt = `Analyse this speech attempt:

TARGET WORD: "${targetWord}"
TRANSCRIBED (exact, do not correct): "${transcribedText}"

EXISTING SOUND PROFILE (from previous sessions):
- Solid/reliable sounds: ${solidSounds}
- Emerging sounds: ${emergingSounds}

WORDS ALREADY IN INVENTORY (mastered or close): ${masteredWords}

Provide a complete clinical analysis in this exact JSON format:
{
  "transcribedText": "<exact transcription as provided>",
  "soundInventory": {
    "solid": ["<sounds heard clearly in this attempt>"],
    "emerging": ["<sounds that appeared but inconsistently>"],
    "notYet": ["<sounds that were substituted or absent>"]
  },
  "substitutionPatterns": [
    {
      "pattern": "<pattern name>",
      "description": "<what it means clinically>",
      "example": "<what was heard vs what was expected>"
    }
  ],
  "wordAttemptQuality": "<clear|close_approximation|substitution_present|unclear|no_attempt>",
  "wordShapeAnalysis": {
    "syllableCount": <number>,
    "syllableStructure": "<e.g. CVC>",
    "finalSoundPresent": <true|false>,
    "stressPattern": "<correct|reduced|collapsed>",
    "notes": "<brief observation about word shape>"
  },
  "suggestedNextWords": [
    {
      "word": "<word>",
      "reason": "<why this word will be easier>",
      "soundsUsed": ["<sounds this word relies on>"]
    }
  ],
  "wordsToEncourage": [
    {
      "word": "<word from inventory or this attempt>",
      "whyItWorks": "<what makes this a success>"
    }
  ],
  "encouragementMessage": "<2-3 sentence warm caregiver message: what went well, what is emerging, one next step>",
  "slpNotes": "<brief clinical observation: patterns active, stimulability, recommended targets>"
}

Return ONLY the JSON object, no markdown, no explanation.`;

  const response = await invokeLLM({
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "speech_analysis",
        strict: true,
        schema: {
          type: "object",
          properties: {
            transcribedText: { type: "string" },
            soundInventory: {
              type: "object",
              properties: {
                solid: { type: "array", items: { type: "string" } },
                emerging: { type: "array", items: { type: "string" } },
                notYet: { type: "array", items: { type: "string" } },
              },
              required: ["solid", "emerging", "notYet"],
              additionalProperties: false,
            },
            substitutionPatterns: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  pattern: { type: "string" },
                  description: { type: "string" },
                  example: { type: "string" },
                },
                required: ["pattern", "description", "example"],
                additionalProperties: false,
              },
            },
            wordAttemptQuality: {
              type: "string",
              enum: ["clear", "close_approximation", "substitution_present", "unclear", "no_attempt"],
            },
            wordShapeAnalysis: {
              type: "object",
              properties: {
                syllableCount: { type: "number" },
                syllableStructure: { type: "string" },
                finalSoundPresent: { type: "boolean" },
                stressPattern: { type: "string", enum: ["correct", "reduced", "collapsed"] },
                notes: { type: "string" },
              },
              required: ["syllableCount", "syllableStructure", "finalSoundPresent", "stressPattern", "notes"],
              additionalProperties: false,
            },
            suggestedNextWords: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  word: { type: "string" },
                  reason: { type: "string" },
                  soundsUsed: { type: "array", items: { type: "string" } },
                },
                required: ["word", "reason", "soundsUsed"],
                additionalProperties: false,
              },
            },
            wordsToEncourage: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  word: { type: "string" },
                  whyItWorks: { type: "string" },
                },
                required: ["word", "whyItWorks"],
                additionalProperties: false,
              },
            },
            encouragementMessage: { type: "string" },
            slpNotes: { type: "string" },
          },
          required: [
            "transcribedText", "soundInventory", "substitutionPatterns",
            "wordAttemptQuality", "wordShapeAnalysis", "suggestedNextWords",
            "wordsToEncourage", "encouragementMessage", "slpNotes",
          ],
          additionalProperties: false,
        },
      },
    },
  });

  const content = response.choices?.[0]?.message?.content;
  if (!content) throw new Error("Empty LLM response");

  const parsed = typeof content === "string" ? JSON.parse(content) : content;
  return parsed as SpeechAnalysisResult;
}

// ─── Router ───────────────────────────────────────────────────────────────────

export const speechAudioRouter = router({
  /**
   * Upload an audio file for a word attempt.
   * Accepts base64-encoded audio data, uploads to S3, and triggers
   * transcription + analysis asynchronously.
   */
  uploadAudio: protectedProcedure
    .input(
      z.object({
        personId: z.number().int().positive(),
        sessionId: z.number().int().positive(),
        attemptId: z.number().int().positive().optional(),
        targetWord: z.string().min(1).max(256),
        // Base64-encoded audio file
        audioBase64: z.string().min(1),
        mimeType: z.enum(["audio/mpeg", "audio/mp3", "audio/wav", "audio/ogg", "audio/m4a", "audio/webm", "audio/mp4"]),
        originalFilename: z.string().max(512).optional(),
        fileSizeBytes: z.number().int().positive().max(16 * 1024 * 1024).optional(), // 16MB max
        consentGiven: z.boolean(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;

      // Verify access
      const access = await getPersonAccess(input.personId, userId);
      if (!access || access === "view_only") {
        throw new TRPCError({ code: "FORBIDDEN", message: "You do not have permission to upload audio for this person." });
      }

      if (!input.consentGiven) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Audio consent is required before uploading." });
      }

      // Decode base64 and upload to S3
      const audioBuffer = Buffer.from(input.audioBase64, "base64");
      const ext = input.mimeType.split("/")[1].replace("mpeg", "mp3");
      const fileKey = `speech-audio/${input.personId}/${input.sessionId}/${Date.now()}.${ext}`;

      const { key: audioKey, url: audioUrl } = await storagePut(fileKey, audioBuffer, input.mimeType);

      const db = await requireDb();

      // Insert the recording record
      const [inserted] = await db
        .insert(speechAudioRecordings)
        .values({
          attemptId: input.attemptId ?? null,
          sessionId: input.sessionId,
          personId: input.personId,
          uploadedBy: userId,
          targetWord: input.targetWord,
          audioKey,
          audioUrl,
          originalFilename: input.originalFilename ?? null,
          mimeType: input.mimeType,
          fileSizeBytes: input.fileSizeBytes ?? audioBuffer.length,
          transcriptionStatus: "pending",
          analysisStatus: "pending",
          consentGiven: true,
        })
        .$returningId();

      const recordingId = inserted.id;

      // Kick off transcription + analysis in the background (fire and forget)
      // We return immediately so the UI isn't blocked
      processAudioRecording(recordingId, audioUrl, input.targetWord, input.personId).catch((err) => {
        console.error(`[speechAudio] Background processing failed for recording ${recordingId}:`, err);
      });

      return {
        recordingId,
        audioUrl,
        status: "processing" as const,
        message: "Audio uploaded. Transcription and analysis will be ready shortly.",
      };
    }),

  /**
   * Get the analysis result for a specific recording.
   * Poll this after uploadAudio to check if processing is complete.
   */
  getRecording: protectedProcedure
    .input(z.object({ recordingId: z.number().int().positive() }))
    .query(async ({ ctx, input }) => {
      const db = await requireDb();
      const rows = await db
        .select()
        .from(speechAudioRecordings)
        .where(eq(speechAudioRecordings.id, input.recordingId))
        .limit(1);

      if (rows.length === 0) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Recording not found." });
      }

      const rec = rows[0];

      // Verify access
      const access = await getPersonAccess(rec.personId, ctx.user.id);
      if (!access) {
        throw new TRPCError({ code: "FORBIDDEN" });
      }

      const analysis: SpeechAnalysisResult | null = rec.analysisJson
        ? JSON.parse(rec.analysisJson)
        : null;

      return {
        id: rec.id,
        targetWord: rec.targetWord,
        audioUrl: rec.audioUrl,
        transcribedText: rec.transcribedText,
        transcriptionStatus: rec.transcriptionStatus,
        analysisStatus: rec.analysisStatus,
        analysis,
        createdAt: rec.createdAt,
      };
    }),

  /**
   * Remove an uploaded recording from the Speech Progress Tracker.
   * The storage key and all in-tool references are removed from the database,
   * making the private audio inaccessible through the application.
   */
  deleteRecording: protectedProcedure
    .input(z.object({ recordingId: z.number().int().positive() }))
    .mutation(async ({ ctx, input }) => {
      const db = await requireDb();
      const rows = await db
        .select({ id: speechAudioRecordings.id, personId: speechAudioRecordings.personId })
        .from(speechAudioRecordings)
        .where(eq(speechAudioRecordings.id, input.recordingId))
        .limit(1);
      const recording = rows[0];
      if (!recording) throw new TRPCError({ code: "NOT_FOUND", message: "Recording not found." });

      const access = await getPersonAccess(recording.personId, ctx.user.id);
      if (access !== "primary" && access !== "caregiver") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only a primary caregiver or editing caregiver can remove a recording." });
      }

      await db.delete(speechAudioRecordings).where(eq(speechAudioRecordings.id, input.recordingId));
      return { success: true, personId: recording.personId };
    }),

  /**
   * Get all recordings for a session.
   */
  getSessionRecordings: protectedProcedure
    .input(
      z.object({
        personId: z.number().int().positive(),
        sessionId: z.number().int().positive(),
      })
    )
    .query(async ({ ctx, input }) => {
      const access = await getPersonAccess(input.personId, ctx.user.id);
      if (!access) throw new TRPCError({ code: "FORBIDDEN" });

      const db = await requireDb();
      const rows = await db
        .select()
        .from(speechAudioRecordings)
        .where(
          and(
            eq(speechAudioRecordings.personId, input.personId),
            eq(speechAudioRecordings.sessionId, input.sessionId)
          )
        )
        .orderBy(desc(speechAudioRecordings.createdAt));

      return rows.map((rec) => ({
        id: rec.id,
        attemptId: rec.attemptId,
        targetWord: rec.targetWord,
        audioUrl: rec.audioUrl,
        transcribedText: rec.transcribedText,
        transcriptionStatus: rec.transcriptionStatus,
        analysisStatus: rec.analysisStatus,
        analysis: rec.analysisJson ? (JSON.parse(rec.analysisJson) as SpeechAnalysisResult) : null,
        createdAt: rec.createdAt,
      }));
    }),

  /**
   * Get all recordings for a person (for the Recordings history tab on PersonHub).
   */
  getPersonRecordings: protectedProcedure
    .input(
      z.object({
        personId: z.number().int().positive(),
        limit: z.number().int().min(1).max(100).default(50),
      })
    )
    .query(async ({ ctx, input }) => {
      const access = await getPersonAccess(input.personId, ctx.user.id);
      if (!access) throw new TRPCError({ code: "FORBIDDEN" });

      const db = await requireDb();
      const rows = await db
        .select()
        .from(speechAudioRecordings)
        .where(eq(speechAudioRecordings.personId, input.personId))
        .orderBy(desc(speechAudioRecordings.createdAt))
        .limit(input.limit);

      return rows.map((rec) => {
        const analysis: SpeechAnalysisResult | null = rec.analysisJson
          ? JSON.parse(rec.analysisJson)
          : null;
        return {
          id: rec.id,
          sessionId: rec.sessionId,
          targetWord: rec.targetWord,
          transcribedText: rec.transcribedText,
          analysisStatus: rec.analysisStatus,
          wordAttemptQuality: analysis?.wordAttemptQuality ?? null,
          solidSounds: analysis?.soundInventory?.solid ?? [],
          emergingSounds: analysis?.soundInventory?.emerging ?? [],
          createdAt: rec.createdAt,
        };
      });
    }),

  /**
   * Get the most recent analysis results for a person (across all sessions).
   * Used on the Progress Dashboard and PersonHub to show the latest insights.
   */
  getPersonInsights: protectedProcedure
    .input(
      z.object({
        personId: z.number().int().positive(),
        limit: z.number().int().min(1).max(20).default(5),
      })
    )
    .query(async ({ ctx, input }) => {
      const access = await getPersonAccess(input.personId, ctx.user.id);
      if (!access) throw new TRPCError({ code: "FORBIDDEN" });

      const db = await requireDb();
      const rows = await db
        .select()
        .from(speechAudioRecordings)
        .where(
          and(
            eq(speechAudioRecordings.personId, input.personId),
            eq(speechAudioRecordings.analysisStatus, "done")
          )
        )
        .orderBy(desc(speechAudioRecordings.createdAt))
        .limit(input.limit);

      if (rows.length === 0) return { recordings: [], aggregateSummary: null };

      // Aggregate across recent recordings
      const allSolid = new Set<string>();
      const allEmerging = new Set<string>();
      const allNotYet = new Set<string>();
      const allPatterns = new Map<string, { description: string; count: number }>();
      const allSuggestedWords = new Map<string, { reason: string; count: number }>();
      const allEncourageWords = new Map<string, { whyItWorks: string; count: number }>();
      let latestEncouragement = "";
      let latestSlpNotes = "";

      for (const rec of rows) {
        if (!rec.analysisJson) continue;
        const a = JSON.parse(rec.analysisJson) as SpeechAnalysisResult;

        a.soundInventory.solid.forEach((s) => allSolid.add(s));
        a.soundInventory.emerging.forEach((s) => allEmerging.add(s));
        a.soundInventory.notYet.forEach((s) => allNotYet.add(s));

        for (const p of a.substitutionPatterns) {
          const existing = allPatterns.get(p.pattern);
          if (existing) existing.count++;
          else allPatterns.set(p.pattern, { description: p.description, count: 1 });
        }

        for (const w of a.suggestedNextWords) {
          const existing = allSuggestedWords.get(w.word);
          if (existing) existing.count++;
          else allSuggestedWords.set(w.word, { reason: w.reason, count: 1 });
        }

        for (const w of a.wordsToEncourage) {
          const existing = allEncourageWords.get(w.word);
          if (existing) existing.count++;
          else allEncourageWords.set(w.word, { whyItWorks: w.whyItWorks, count: 1 });
        }

        if (!latestEncouragement) latestEncouragement = a.encouragementMessage;
        if (!latestSlpNotes) latestSlpNotes = a.slpNotes;
      }

      // Sort suggested words by frequency (most recommended across recordings first)
      const suggestedNextWords = Array.from(allSuggestedWords.entries())
        .sort((a, b) => b[1].count - a[1].count)
        .slice(0, 10)
        .map(([word, { reason }]) => ({ word, reason }));

      const wordsToEncourage = Array.from(allEncourageWords.entries())
        .sort((a, b) => b[1].count - a[1].count)
        .slice(0, 8)
        .map(([word, { whyItWorks }]) => ({ word, whyItWorks }));

      const activePatterns = Array.from(allPatterns.entries())
        .sort((a, b) => b[1].count - a[1].count)
        .map(([pattern, { description, count }]) => ({ pattern, description, count }));

      return {
        recordings: rows.map((rec) => ({
          id: rec.id,
          targetWord: rec.targetWord,
          transcribedText: rec.transcribedText,
          analysisStatus: rec.analysisStatus,
          wordAttemptQuality: rec.analysisJson
            ? (JSON.parse(rec.analysisJson) as SpeechAnalysisResult).wordAttemptQuality
            : null,
          createdAt: rec.createdAt,
        })),
        aggregateSummary: {
          solidSounds: Array.from(allSolid),
          emergingSounds: Array.from(allEmerging),
          notYetSounds: Array.from(allNotYet),
          activePatterns,
          suggestedNextWords,
          wordsToEncourage,
          latestEncouragement,
          latestSlpNotes,
          recordingCount: rows.length,
        },
      };
    }),
});

// ─── Background processing ────────────────────────────────────────────────────

async function processAudioRecording(
  recordingId: number,
  audioUrl: string,
  targetWord: string,
  personId: number
): Promise<void> {
  const db = await requireDb();

  // Step 1: Transcribe
  await db
    .update(speechAudioRecordings)
    .set({ transcriptionStatus: "processing" })
    .where(eq(speechAudioRecordings.id, recordingId));

  let transcribedText: string;
  try {
    // Build the full URL for Whisper (audioUrl is a relative /manus-storage/ path)
    const baseUrl = process.env.BUILT_IN_FORGE_API_URL?.replace(/\/+$/, "") ?? "";
    // Get a presigned URL for the stored audio
    const presignResp = await fetch(`${baseUrl}/v1/storage/presign/get?path=${encodeURIComponent(audioUrl.replace("/manus-storage/", ""))}`, {
      headers: { Authorization: `Bearer ${process.env.BUILT_IN_FORGE_API_KEY}` },
    });
    const { url: presignedUrl } = await presignResp.json() as { url: string };

    const result = await transcribeAudio({
      audioUrl: presignedUrl,
      language: "en",
      prompt: `The person is attempting to say the word: "${targetWord}". Transcribe exactly what you hear, including any approximations or substitutions. Do not correct the speech.`,
    });
    if ("error" in result) {
      throw new Error(result.details ?? result.error ?? "Transcription failed");
    }
    transcribedText = result.text?.trim() ?? "";

    await db
      .update(speechAudioRecordings)
      .set({ transcribedText, transcriptionStatus: "done" })
      .where(eq(speechAudioRecordings.id, recordingId));
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    await db
      .update(speechAudioRecordings)
      .set({ transcriptionStatus: "failed", transcriptionError: msg, analysisStatus: "skipped" })
      .where(eq(speechAudioRecordings.id, recordingId));
    return;
  }

  // Step 2: Fetch existing profile for context
  let existingSoundProfile: Array<{ sound: string; position: string; status: string }> = [];
  let existingWordInventory: Array<{ word: string; status: string; clearCount: number; closeCount: number }> = [];

  try {
    const soundRows = await db
      .select({
        sound: speechSoundProfile.sound,
        position: speechSoundProfile.position,
        status: speechSoundProfile.status,
      })
      .from(speechSoundProfile)
      .where(eq(speechSoundProfile.personId, personId));
    existingSoundProfile = soundRows;

    const wordRows = await db
      .select({
        word: speechWordInventory.word,
        status: speechWordInventory.status,
        clearCount: speechWordInventory.clearCount,
        closeCount: speechWordInventory.closeCount,
      })
      .from(speechWordInventory)
      .where(eq(speechWordInventory.personId, personId));
    existingWordInventory = wordRows;
  } catch {
    // Non-fatal — proceed with empty profile
  }

  // Step 3: Run LLM analysis
  await db
    .update(speechAudioRecordings)
    .set({ analysisStatus: "processing" })
    .where(eq(speechAudioRecordings.id, recordingId));

  try {
    const analysis = await runSpeechAnalysis({
      transcribedText,
      targetWord,
      existingSoundProfile,
      existingWordInventory,
    });

    await db
      .update(speechAudioRecordings)
      .set({
        analysisJson: JSON.stringify(analysis),
        analysisStatus: "done",
      })
      .where(eq(speechAudioRecordings.id, recordingId));
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    await db
      .update(speechAudioRecordings)
      .set({ analysisStatus: "failed", analysisError: msg })
      .where(eq(speechAudioRecordings.id, recordingId));
  }
}
