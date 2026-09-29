import { z } from "zod";
import { eq, and, like, or, desc, asc, inArray, sql, gte, lt } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { router, publicProcedure, adminProcedure } from "../_core/trpc";
import { getDb } from "../db";
import { events, eventRsvps } from "../../drizzle/schema";
import { notifyOwner, sendApplicantDecisionEmail } from "../_core/notification";
import { isHoneypotTriggered } from "../_core/antiSpam";
import { confirmationEmailShell, escapeEmailHtml, sendEmail } from "../_core/email";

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
      const today = new Date().toISOString().slice(0, 10);

      // Lazy expiration is intentional: the first public or admin read after an
      // event date marks stale upcoming records as past without a separate job.
      await db.update(events)
        .set({ status: "past" })
        .where(and(eq(events.status, "upcoming"), lt(events.dateStart, today)));

      const conditions: ReturnType<typeof eq>[] = [];

      if (input.status !== "all") {
        conditions.push(eq(events.status, input.status));
      }
      if (input.status === "upcoming") {
        conditions.push(gte(events.dateStart, today) as ReturnType<typeof eq>);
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
        .where(and(eq(events.id, input.id), inArray(events.status, ["upcoming", "past"])));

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

      const today = new Date().toISOString().slice(0, 10);
      return db
        .select()
        .from(events)
        .where(and(
          eq(events.seriesId, input.seriesId),
          eq(events.status, "upcoming"),
          gte(events.dateStart, today)
        ))
        .orderBy(asc(events.dateStart));
    }),

  // ── Get featured events ──────────────────────────────────────────────────
  getFeatured: publicProcedure
    .query(async () => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

      const today = new Date().toISOString().slice(0, 10);
      return db
        .select()
        .from(events)
        .where(and(eq(events.featured, true), eq(events.status, "upcoming"), gte(events.dateStart, today)))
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
      if (event.status !== "upcoming") {
        throw new TRPCError({ code: "BAD_REQUEST", message: "This event is not accepting RSVPs." });
      }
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

      void sendEmail({
        to: input.email,
        subject: `RSVP confirmed: ${event.title}`,
        text: `Hi ${input.name}, your RSVP for ${event.title} on ${event.dateDisplay ?? event.dateStart} is confirmed.`,
        html: confirmationEmailShell("Your RSVP is confirmed", `<p>Hi ${escapeEmailHtml(input.name)}, your RSVP for <strong>${escapeEmailHtml(event.title)}</strong> is confirmed.</p><p><strong>When:</strong> ${escapeEmailHtml(event.dateDisplay ?? event.dateStart)}${event.timeDisplay ? `<br/><strong>Time:</strong> ${escapeEmailHtml(event.timeDisplay)}` : ""}</p><p><strong>Guests:</strong> ${input.attendeeCount}</p>`),
      });

      return { success: true };
    }),

  // ── Submit a community event ─────────────────────────────────────────────
  submit: publicProcedure
    .input(z.object({
      title: z.string().min(5).max(512),
      organizer: z.string().min(2).max(256),
      submitterEmail: z.string().email().max(320),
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
        submitterEmail: input.submitterEmail,
      });

      // Notify owner
      try {
        await notifyOwner({
          title: `New Event Submission: ${input.title}`,
          content: `${input.organizer} submitted a new event: "${input.title}" on ${input.dateDisplay ?? input.dateStart}. Review the full submitter and description details before deciding.`,
          review: {
            queueLabel: "Events",
            itemLabel: `Event submission #${result.insertId} — ${input.title}`,
            reviewUrl: `https://abilityvillage.com/admin?tab=events&event=${result.insertId}`,
          },
        });
      } catch {
        // Non-fatal
      }

      void sendEmail({
        to: input.submitterEmail,
        subject: "We received your Ability Village event submission",
        text: `Thank you. We received your event submission for ${input.title}. It is under review and we will follow up within one to two business days.`,
        html: confirmationEmailShell("Your event is under review", `<p>Thank you for submitting <strong>${escapeEmailHtml(input.title)}</strong> to the Ability Village calendar.</p><p>Our team will review it within one to two business days. We will email you when there is an update.</p><p><strong>Organizer:</strong> ${escapeEmailHtml(input.organizer)}<br/><strong>Date:</strong> ${escapeEmailHtml(input.dateDisplay ?? input.dateStart)}</p>`),
      });

      return { success: true };
    }),

  // ── Admin: approve/reject submitted event ───────────────────────────────
  updateStatus: adminProcedure
    .input(z.object({
      id: z.number().int().positive(),
      status: z.enum(["upcoming", "past", "cancelled", "pending_review", "rejected"]),
      featured: z.boolean().optional(),
      adminNotes: z.string().max(3_000).optional(),
    }).superRefine((value, ctx) => {
      if (value.status === "rejected" && !value.adminNotes?.trim()) {
        ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." });
      }
    }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const [event] = await db.select().from(events).where(eq(events.id, input.id)).limit(1);
      if (!event) throw new TRPCError({ code: "NOT_FOUND", message: "Event not found." });

      await db.update(events)
        .set({
          status: input.status,
          ...(input.featured !== undefined ? { featured: input.featured } : {}),
          ...(input.adminNotes !== undefined ? { adminNotes: input.adminNotes.trim() || null } : {}),
          ...(input.status !== "pending_review" ? { reviewedByUserId: ctx.user.id, reviewedAt: new Date() } : {}),
        })
        .where(eq(events.id, input.id));

      const isDecision = input.status === "upcoming" || input.status === "rejected";
      const emailDelivered = event.status === "pending_review" && isDecision && Boolean(event.submitterEmail)
        ? await sendApplicantDecisionEmail({
            to: event.submitterEmail!,
            recipientName: event.organizer ?? "event organizer",
            submissionLabel: `event submission “${event.title}”`,
            decision: input.status === "upcoming" ? "approved" : "rejected",
            nextSteps: input.status === "upcoming"
              ? `Your event is now approved for the Ability Village calendar. It is scheduled for ${event.dateDisplay ?? event.dateStart}.`
              : "You may reply with corrected or additional information if you would like the team to reconsider it.",
            decisionNote: input.adminNotes,
          })
        : false;
      return { success: true, emailDelivered };
    }),

  // ── Admin: get all events including pending ──────────────────────────────
  adminList: adminProcedure
    .query(async () => {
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
