import { TRPCError } from "@trpc/server";
import { desc, eq, isNull } from "drizzle-orm";
import { z } from "zod";
import { clientCrashEvents } from "../../drizzle/schema";
import { getDb } from "../db";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const ALLOWED_SOURCES = ["error-boundary", "window-error", "unhandled-rejection"] as const;

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
  return next({ ctx });
});

const forbiddenContent = /(?:\bhttps?:\/\/|\b(?:token|password|secret|authorization|cookie|email|postal|zip)\b|[?&][^\s]+)/i;

function normalizeRoute(route: string) {
  const path = route.split("?")[0].split("#")[0].trim();
  return path.startsWith("/") ? path.slice(0, 512) : "/";
}

function normalizeMessage(message: string) {
  return message
    .replace(/https?:\/\/\S+/gi, "[URL]")
    .replace(/[?&][A-Za-z0-9_-]+=[^\s&]+/g, "[parameter]")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 512);
}

export const clientTelemetryRouter = router({
  /**
   * Accepts only redacted, browser-generated crash summaries. No stack traces,
   * query strings, account information, form values, or client identifiers are
   * accepted or stored.
   */
  reportCrash: publicProcedure
    .input(z.object({
      fingerprint: z.string().trim().min(8).max(255).regex(/^[a-z0-9:_-]+$/i),
      errorSource: z.enum(ALLOWED_SOURCES),
      message: z.string().trim().min(1).max(512),
      route: z.string().trim().min(1).max(512),
    }))
    .mutation(async ({ input }) => {
      if (forbiddenContent.test(input.route)) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Crash route must not include query parameters or sensitive content." });
      }
      const message = normalizeMessage(input.message);
      if (!message || forbiddenContent.test(message)) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Crash message contains unsupported content." });
      }

      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Crash telemetry storage is unavailable." });
      const now = new Date();
      const [existing] = await db.select().from(clientCrashEvents)
        .where(eq(clientCrashEvents.fingerprint, input.fingerprint))
        .limit(1);

      if (existing) {
        await db.update(clientCrashEvents).set({
          occurrenceCount: existing.occurrenceCount + 1,
          lastSeenAt: now,
          acknowledgedAt: null,
        }).where(eq(clientCrashEvents.id, existing.id));
        return { accepted: true, duplicate: true };
      }

      await db.insert(clientCrashEvents).values({
        fingerprint: input.fingerprint,
        errorSource: input.errorSource,
        message,
        route: normalizeRoute(input.route),
        occurrenceCount: 1,
        firstSeenAt: now,
        lastSeenAt: now,
      });
      return { accepted: true, duplicate: false };
    }),

  adminSummary: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Crash telemetry storage is unavailable." });
    const events = await db.select().from(clientCrashEvents);
    const last24Hours = Date.now() - 24 * 60 * 60 * 1000;
    return {
      uniqueEvents: events.length,
      openEvents: events.filter(event => !event.acknowledgedAt).length,
      occurrences: events.reduce((sum, event) => sum + event.occurrenceCount, 0),
      recentEvents: events.filter(event => event.lastSeenAt.getTime() >= last24Hours).length,
    };
  }),

  adminList: adminProcedure
    .input(z.object({ openOnly: z.boolean().optional().default(false), limit: z.number().int().min(1).max(100).optional().default(50) }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Crash telemetry storage is unavailable." });
      return db.select().from(clientCrashEvents)
        .where(input.openOnly ? isNull(clientCrashEvents.acknowledgedAt) : undefined)
        .orderBy(desc(clientCrashEvents.lastSeenAt))
        .limit(input.limit);
    }),

  acknowledge: adminProcedure
    .input(z.object({ id: z.number().int().positive() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Crash telemetry storage is unavailable." });
      const [event] = await db.select().from(clientCrashEvents).where(eq(clientCrashEvents.id, input.id)).limit(1);
      if (!event) throw new TRPCError({ code: "NOT_FOUND", message: "Crash event not found." });
      await db.update(clientCrashEvents).set({ acknowledgedAt: new Date() }).where(eq(clientCrashEvents.id, input.id));
      return { success: true };
    }),
});

export const crashTelemetryInternals = { normalizeRoute, normalizeMessage };
