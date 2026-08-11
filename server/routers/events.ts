import { z } from "zod";
import { eq, and, like, or, desc, asc, inArray, sql } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { getDb } from "../db";
import { events, eventRsvps } from "../../drizzle/schema";
import { notifyOwner } from "../_core/notification";
import { isHoneypotTriggered } from "../_core/antiSpam";

export const eventsRouter = router({
  // ── List events with search + filters ───────────────────────────────────
  list: publicProcedure
    .input(z.object({
      search: z.string().optional(),
      type: z.string().optional(),       // eventType filter
      isFree: z.boolean().optional(),
      isVirtual: z.boolean().optional(),
      country: z.string().optional(),
      status: z.enum(["upcoming", "past", "all"]).default("upcoming"),
      limit: z.number().int().min(1).max(500).default(100),
      offset: z.number().int().min(0).default(0),
    }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      const conditions: ReturnType<typeof eq>[] = [];

      if (input.status !== "all") {
        conditions.push(eq(events.status, input.status));
      }
      if (input.type && input.type !== "all") {
        conditions.push(eq(events.eventType, input.type as typeof events.eventType._.data));
      }
      if (input.isFree === true) {
        conditions.push(eq(events.isFree, true));
      }
      if (input.isVirtual === true) {
        conditions.push(eq(events.isVirtual, true));
      }
      if (input.country) {
        conditions.push(like(events.country, `%${input.country}%`));
      }
      if (input.search) {
        const q = `%${input.search}%`;
        conditions.push(
          or(
            like(events.title, q),
            like(events.organizer, q),
            like(events.description, q),
            like(events.location, q),
            like(events.tags, q),
          )!
        );
      }

      const rows = await db
        .select()
        .from(events)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(asc(events.dateStart), asc(events.id))
        .limit(input.limit)
        .offset(input.offset);

      return rows;
    }),

  // ── Get single event by ID ───────────────────────────────────────────────
  getById: publicProcedure
    .input(z.object({ id: z.number().int().positive() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      const [event] = await db
        .select()
        .from(events)
        .where(eq(events.id, input.id));

      if (!event) throw new TRPCError({ code: "NOT_FOUND", message: "Event not found" });

      // Get RSVP count
      const [rsvpCount] = await db
        .select({ count: sql<number>`count(*)` })
        .from(eventRsvps)
        .where(eq(eventRsvps.eventId, input.id));

      return { ...event, rsvpCount: rsvpCount?.count ?? 0 };
    }),

  // ── Get events in a series ───────────────────────────────────────────────
  getSeries: publicProcedure
    .input(z.object({ seriesId: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      return db
        .select()
        .from(events)
        .where(and(
          eq(events.seriesId, input.seriesId),
          eq(events.status, "upcoming")
        ))
        .orderBy(asc(events.dateStart));
    }),

  // ── Get featured events ──────────────────────────────────────────────────
  getFeatured: publicProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      return db
        .select()
        .from(events)
        .where(and(eq(events.featured, true), eq(events.status, "upcoming")))
        .orderBy(asc(events.dateStart))
        .limit(6);
    }),

  // ── RSVP to an event ────────────────────────────────────────────────────
  rsvp: publicProcedure
    .input(z.object({
      eventId: z.number().int().positive(),
      name: z.string().min(2).max(256),
      email: z.string().email(),
      attendeeCount: z.number().int().min(1).max(20).default(1),
      notes: z.string().max(1000).optional(),
      websiteConfirm: z.string().max(512).optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      // Check event exists and is RSVPable (not a webinar)
      const [event] = await db.select().from(events).where(eq(events.id, input.eventId));
      if (!event) throw new TRPCError({ code: "NOT_FOUND", message: "Event not found" });
      if (event.eventType === "webinar" || event.eventType === "virtual") {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Please register via the event website for webinars" });
      }

      await db.insert(eventRsvps).values({
        eventId: input.eventId,
        userId: ctx.user?.id ?? null,
        name: input.name,
        email: input.email,
        attendeeCount: input.attendeeCount,
        notes: input.notes ?? null,
      });

      // Notify owner
      try {
        await notifyOwner({
          title: `New RSVP: ${event.title}`,
          content: `${input.name} (${input.email}) RSVPed for "${event.title}" on ${event.dateDisplay ?? event.dateStart}. Party of ${input.attendeeCount}.`
        });
      } catch {
        // Non-fatal
      }

      return { success: true };
    }),

  // ── Submit a community event ─────────────────────────────────────────────
  submit: publicProcedure
    .input(z.object({
      title: z.string().min(5).max(512),
      organizer: z.string().min(2).max(256),
      description: z.string().min(20).max(2000),
      dateStart: z.string().min(1),
      dateDisplay: z.string().optional(),
      timeDisplay: z.string().optional(),
      location: z.string().optional(),
      city: z.string().optional(),
      state: z.string().optional(),
      country: z.string().optional(),
      isVirtual: z.boolean().default(false),
      isHybrid: z.boolean().default(false),
      eventType: z.enum([
        "conference", "expo", "workshop", "webinar", "support_group",
        "adaptive_sports", "community", "virtual", "hybrid", "other"
      ]),
      isFree: z.boolean().default(false),
      priceDisplay: z.string().optional(),
      website: z.string().url().optional().or(z.literal("")),
      registrationUrl: z.string().url().optional().or(z.literal("")),
      tags: z.array(z.string()).optional(),
      conditions: z.array(z.string()).optional(),
      websiteConfirm: z.string().max(512).optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      const [result] = await db.insert(events).values({
        title: input.title,
        organizer: input.organizer,
        description: input.description,
        dateStart: input.dateStart,
        dateDisplay: input.dateDisplay ?? input.dateStart,
        timeDisplay: input.timeDisplay ?? null,
        location: input.location ?? null,
        city: input.city ?? null,
        state: input.state ?? null,
        country: input.country ?? null,
        isVirtual: input.isVirtual,
        isHybrid: input.isHybrid,
        eventType: input.eventType,
        isFree: input.isFree,
        priceDisplay: input.priceDisplay ?? null,
        website: input.website || null,
        registrationUrl: input.registrationUrl || null,
        tags: input.tags ? JSON.stringify(input.tags) : null,
        conditions: input.conditions ? JSON.stringify(input.conditions) : null,
        status: "pending_review",
        source: "submitted",
        submittedBy: ctx.user?.id ?? null,
      });

      // Notify owner
      try {
        await notifyOwner({
          title: `New Event Submission: ${input.title}`,
          content: `${input.organizer} submitted a new event: "${input.title}" on ${input.dateDisplay ?? input.dateStart}. Review in admin panel.`
        });
      } catch {
        // Non-fatal
      }

      return { success: true };
    }),

  // ── Admin: approve/reject submitted event ───────────────────────────────
  updateStatus: protectedProcedure
    .input(z.object({
      id: z.number().int().positive(),
      status: z.enum(["upcoming", "past", "cancelled", "pending_review"]),
      featured: z.boolean().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      await db.update(events)
        .set({
          status: input.status,
          ...(input.featured !== undefined ? { featured: input.featured } : {}),
        })
        .where(eq(events.id, input.id));

      return { success: true };
    }),

  // ── Admin: get all events including pending ──────────────────────────────
  adminList: protectedProcedure
    .query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      return db.select().from(events).orderBy(desc(events.createdAt)).limit(500);
    }),

  // ── Get RSVP count for an event ──────────────────────────────────────────
  getRsvpCount: publicProcedure
    .input(z.object({ eventId: z.number().int().positive() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      const [result] = await db
        .select({ count: sql<number>`count(*)` })
        .from(eventRsvps)
        .where(eq(eventRsvps.eventId, input.eventId));

      return { count: result?.count ?? 0 };
    }),
});
