import { TRPCError } from "@trpc/server";
import { and, asc, desc, eq, isNull, lte, or, sql } from "drizzle-orm";
import { z } from "zod";
import {
  cmsAffiliateLinks,
  cmsEditorPermissions,
  cmsMedia,
  cmsNavigationItems,
  cmsPages,
  cmsPageSections,
  cmsRedirects,
  cmsRevisions,
  cmsSettings,
  events,
  newsletterSubscribers,
  practiceSubmissions,
  searchQueries,
  users,
} from "../../drizzle/schema";
import { getDb } from "../db";
import { ENV } from "../_core/env";
import { invokeLLM } from "../_core/llm";
import { storagePut } from "../storage";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { CMS_EDITOR_SCOPES, getCmsEditorScopeState, requireCmsScope, type CmsEditorScope } from "../cmsPermissions";

const cmsPageStatus = z.enum(["draft", "review", "published", "scheduled", "archived", "deleted"]);
const sectionType = z.enum(["hero", "text", "rich_text", "image", "image_text", "video", "cta", "cards", "features", "comparison", "faq", "statistics", "logo_grid", "team", "blog_feed", "resources", "form", "newsletter", "contact", "embed"]);
const cmsRole = z.enum(["user", "author", "editor", "admin"]);

function isOwner(openId: string) {
  return Boolean(ENV.ownerOpenId) && openId === ENV.ownerOpenId;
}

function requireCmsAuthor(user: { role: string; openId: string }) {
  if (user.role === "author" || user.role === "editor" || user.role === "admin" || isOwner(user.openId)) return;
  throw new TRPCError({ code: "FORBIDDEN", message: "CMS author access required" });
}

function requireCmsEditor(user: { role: string; openId: string }) {
  if (user.role === "editor" || user.role === "admin" || isOwner(user.openId)) return;
  throw new TRPCError({ code: "FORBIDDEN", message: "CMS editor access required" });
}

function requireCmsAdmin(user: { role: string; openId: string }) {
  if (user.role === "admin" || isOwner(user.openId)) return;
  throw new TRPCError({ code: "FORBIDDEN", message: "CMS administrator access required" });
}

const cmsAuthorProcedure = protectedProcedure.use(({ ctx, next }) => {
  requireCmsAuthor(ctx.user);
  return next({ ctx });
});
const cmsEditorProcedure = protectedProcedure.use(({ ctx, next }) => {
  requireCmsEditor(ctx.user);
  return next({ ctx });
});
const cmsAdminProcedure = protectedProcedure.use(({ ctx, next }) => {
  requireCmsAdmin(ctx.user);
  return next({ ctx });
});
const cmsScopeProcedure = (scope: CmsEditorScope) => protectedProcedure.use(async ({ ctx, next }) => {
  await requireCmsScope(ctx.user, scope);
  return next({ ctx });
});
const cmsPagesProcedure = cmsScopeProcedure("pages");
const cmsMediaProcedure = cmsScopeProcedure("media");
const cmsAffiliateProcedure = cmsScopeProcedure("affiliates");
const cmsAiProcedure = cmsScopeProcedure("ai_drafts");

async function revision(entityType: string, entityId: string | number, action: "created" | "updated" | "published" | "unpublished" | "scheduled" | "deleted" | "restored", snapshot: unknown, userId: number) {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
  await db.insert(cmsRevisions).values({ entityType, entityId: String(entityId), action, snapshot: JSON.stringify(snapshot), changedByUserId: userId });
}

function validateSectionData(value: string) {
  try {
    const parsed = JSON.parse(value);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("object required");
    return JSON.stringify(parsed);
  } catch {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Section data must be a valid JSON object" });
  }
}

const pageInput = z.object({
  id: z.number().optional(),
  title: z.string().min(2).max(256),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase words separated by hyphens").max(256),
  template: z.string().max(64).default("standard"),
  status: cmsPageStatus.default("draft"),
  seoTitle: z.string().max(160).nullable().optional(),
  metaDescription: z.string().max(320).nullable().optional(),
  canonicalUrl: z.string().url().max(512).nullable().optional(),
  indexable: z.boolean().default(true),
  followLinks: z.boolean().default(true),
  ogTitle: z.string().max(160).nullable().optional(),
  ogDescription: z.string().max(320).nullable().optional(),
  socialImage: z.string().max(1024).nullable().optional(),
  schemaType: z.string().max(64).default("WebPage"),
  customSchema: z.string().max(50_000).nullable().optional(),
  breadcrumbEnabled: z.boolean().default(true),
  scheduledAt: z.date().nullable().optional(),
});

export const cmsRouter = router({
  dashboard: cmsAuthorProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) return { pages: 0, drafts: 0, media: 0, redirects: 0, leads: 0, pendingApprovals: 0 };
    const authorFilter = ctx.user.role === "author" ? eq(cmsPages.authorUserId, ctx.user.id) : undefined;
    const [pages, drafts, media, redirects, leads, pendingPractice, pendingEvents] = await Promise.all([
      db.select({ count: sql<number>`count(*)` }).from(cmsPages).where(authorFilter),
      db.select({ count: sql<number>`count(*)` }).from(cmsPages).where(authorFilter ? and(authorFilter, eq(cmsPages.status, "draft")) : eq(cmsPages.status, "draft")),
      db.select({ count: sql<number>`count(*)` }).from(cmsMedia).where(isNull(cmsMedia.deletedAt)),
      db.select({ count: sql<number>`count(*)` }).from(cmsRedirects).where(eq(cmsRedirects.active, true)),
      db.select({ count: sql<number>`count(*)` }).from(newsletterSubscribers).where(isNull(newsletterSubscribers.unsubscribedAt)),
      db.select({ count: sql<number>`count(*)` }).from(practiceSubmissions).where(eq(practiceSubmissions.status, "pending")),
      db.select({ count: sql<number>`count(*)` }).from(events).where(eq(events.status, "pending_review")),
    ]);
    return { pages: Number(pages[0]?.count ?? 0), drafts: Number(drafts[0]?.count ?? 0), media: Number(media[0]?.count ?? 0), redirects: Number(redirects[0]?.count ?? 0), leads: Number(leads[0]?.count ?? 0), pendingApprovals: Number(pendingPractice[0]?.count ?? 0) + Number(pendingEvents[0]?.count ?? 0) };
  }),

  eventSeries: router({
    createOnline: cmsAdminProcedure.input(z.object({
      title: z.string().min(3).max(512),
      description: z.string().min(10).max(12_000),
      organizer: z.string().max(256).optional(),
      firstDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD"),
      timeDisplay: z.string().min(2).max(128),
      occurrenceCount: z.number().int().min(2).max(52).default(12),
      intervalWeeks: z.number().int().min(1).max(12).default(1),
      registrationUrl: z.string().url().max(512),
      tags: z.array(z.string().max(80)).max(12).default([]),
      conditions: z.array(z.string().max(120)).max(24).default([]),
      featured: z.boolean().default(false),
    })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const start = new Date(`${input.firstDate}T12:00:00Z`);
      if (Number.isNaN(start.getTime())) throw new TRPCError({ code: "BAD_REQUEST", message: "Choose a valid first date" });
      const seriesId = `cms-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
      const rows = Array.from({ length: input.occurrenceCount }, (_, index) => {
        const occurrence = new Date(start);
        occurrence.setUTCDate(start.getUTCDate() + index * input.intervalWeeks * 7);
        const dateStart = occurrence.toISOString().slice(0, 10);
        return {
          seriesId,
          title: input.title,
          organizer: input.organizer || "Ability Village",
          description: input.description,
          dateStart,
          dateDisplay: occurrence.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }),
          timeDisplay: input.timeDisplay,
          location: "Online",
          country: "Online",
          isVirtual: true,
          isHybrid: false,
          eventType: "virtual" as const,
          tags: JSON.stringify(input.tags),
          conditions: JSON.stringify(input.conditions),
          isFree: true,
          priceDisplay: "Free",
          registrationUrl: input.registrationUrl,
          website: input.registrationUrl,
          status: "upcoming" as const,
          source: "admin" as const,
          featured: input.featured,
          submittedBy: ctx.user.id,
        };
      });
      await db.insert(events).values(rows);
      await revision("event_series", seriesId, "created", { ...input, occurrenceCount: rows.length }, ctx.user.id);
      return { seriesId, count: rows.length };
    }),
  }),

  permissions: router({
    mine: cmsAuthorProcedure.query(async ({ ctx }) => getCmsEditorScopeState(ctx.user)),
    list: cmsAdminProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      const [people, assignments] = await Promise.all([
        db.select({ id: users.id, name: users.name, email: users.email, role: users.role }).from(users).where(sql`${users.role} IN ('author', 'editor')`).orderBy(asc(users.name)),
        db.select().from(cmsEditorPermissions),
      ]);
      const assignmentsByUser = new Map(assignments.map(item => [item.userId, item]));
      return people.map(person => {
        const assignment = assignmentsByUser.get(person.id);
        return {
          ...person,
          scopes: assignment ? (() => { try { const value = JSON.parse(assignment.scopes); return Array.isArray(value) ? value.filter((scope): scope is CmsEditorScope => typeof scope === "string" && (CMS_EDITOR_SCOPES as readonly string[]).includes(scope)) : []; } catch { return []; } })() : (person.role === "editor" ? [...CMS_EDITOR_SCOPES] : ["pages", "media"]),
          hasCustomPermissions: Boolean(assignment),
          updatedAt: assignment?.updatedAt ?? null,
        };
      });
    }),
    save: cmsAdminProcedure.input(z.object({ userId: z.number(), scopes: z.array(z.enum(CMS_EDITOR_SCOPES)).max(CMS_EDITOR_SCOPES.length) })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const [person] = await db.select({ id: users.id, role: users.role }).from(users).where(eq(users.id, input.userId)).limit(1);
      if (!person || (person.role !== "editor" && person.role !== "author")) throw new TRPCError({ code: "BAD_REQUEST", message: "Choose an existing author or editor account" });
      const values = { scopes: JSON.stringify(Array.from(new Set(input.scopes))), updatedByUserId: ctx.user.id };
      const [existing] = await db.select({ id: cmsEditorPermissions.id }).from(cmsEditorPermissions).where(eq(cmsEditorPermissions.userId, input.userId)).limit(1);
      if (existing) await db.update(cmsEditorPermissions).set(values).where(eq(cmsEditorPermissions.id, existing.id));
      else await db.insert(cmsEditorPermissions).values({ userId: input.userId, ...values });
      await revision("editor_permissions", input.userId, "updated", { userId: input.userId, scopes: input.scopes }, ctx.user.id);
      return { success: true };
    }),
  }),

  pages: router({
    list: cmsPagesProcedure.input(z.object({ query: z.string().max(128).optional(), includeDeleted: z.boolean().default(false) }).optional()).query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) return [];
      const conditions = [] as any[];
      if (!input?.includeDeleted) conditions.push(isNull(cmsPages.deletedAt));
      if (ctx.user.role === "author") conditions.push(eq(cmsPages.authorUserId, ctx.user.id));
      const rows = await db.select().from(cmsPages).where(conditions.length ? and(...conditions) : undefined).orderBy(desc(cmsPages.updatedAt));
      const query = input?.query?.trim().toLowerCase();
      return query ? rows.filter(row => row.title.toLowerCase().includes(query) || row.slug.includes(query)) : rows;
    }),
    get: cmsPagesProcedure.input(z.object({ id: z.number() })).query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) return null;
      const page = await db.select().from(cmsPages).where(eq(cmsPages.id, input.id)).limit(1);
      const record = page[0] ?? null;
      if (record && ctx.user.role === "author" && record.authorUserId !== ctx.user.id) throw new TRPCError({ code: "FORBIDDEN" });
      return record;
    }),
    save: cmsPagesProcedure.input(pageInput).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const requestedStatus = input.status;
      if (ctx.user.role === "author" && ["published", "scheduled", "archived", "deleted"].includes(requestedStatus)) throw new TRPCError({ code: "FORBIDDEN", message: "Authors can submit drafts or review-ready pages only" });
      if (requestedStatus === "scheduled" && !input.scheduledAt) throw new TRPCError({ code: "BAD_REQUEST", message: "Choose a publish date and time for scheduled pages" });
      const values = { ...input, authorUserId: ctx.user.id, publishedAt: requestedStatus === "published" ? new Date() : null, scheduledAt: requestedStatus === "scheduled" ? input.scheduledAt ?? null : null };
      if (input.id !== undefined) {
        const pageId = input.id;
        const existing = await db.select().from(cmsPages).where(eq(cmsPages.id, pageId)).limit(1);
        if (!existing[0]) throw new TRPCError({ code: "NOT_FOUND" });
        if (ctx.user.role === "author" && existing[0].authorUserId !== ctx.user.id) throw new TRPCError({ code: "FORBIDDEN" });
        const { id, ...update } = values;
        await db.update(cmsPages).set(update).where(eq(cmsPages.id, pageId));
        await revision("page", pageId, requestedStatus === "published" ? "published" : requestedStatus === "scheduled" ? "scheduled" : "updated", update, ctx.user.id);
        return { id: pageId, created: false };
      }
      const result = await db.insert(cmsPages).values(values);
      const id = Number(result[0].insertId);
      await revision("page", id, "created", values, ctx.user.id);
      return { id, created: true };
    }),
    duplicate: cmsPagesProcedure.input(z.object({ id: z.number() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const original = await db.select().from(cmsPages).where(eq(cmsPages.id, input.id)).limit(1);
      if (!original[0]) throw new TRPCError({ code: "NOT_FOUND" });
      const source = original[0];
      const slug = `${source.slug}-copy-${Date.now().toString().slice(-5)}`;
      const result = await db.insert(cmsPages).values({ ...source, id: undefined, title: `${source.title} (Copy)`, slug, status: "draft", publishedAt: null, scheduledAt: null, authorUserId: ctx.user.id, createdAt: undefined, updatedAt: undefined });
      const newId = Number(result[0].insertId);
      const sections = await db.select().from(cmsPageSections).where(eq(cmsPageSections.pageId, input.id));
      if (sections.length) await db.insert(cmsPageSections).values(sections.map(({ id, createdAt, updatedAt, ...section }) => ({ ...section, pageId: newId })));
      await revision("page", newId, "created", { duplicatedFrom: input.id }, ctx.user.id);
      return { id: newId };
    }),
    softDelete: cmsPagesProcedure.input(z.object({ id: z.number() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db.update(cmsPages).set({ status: "deleted", deletedAt: new Date() }).where(eq(cmsPages.id, input.id));
      await revision("page", input.id, "deleted", { deletedAt: new Date() }, ctx.user.id);
      return { success: true };
    }),
    restore: cmsPagesProcedure.input(z.object({ id: z.number() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db.update(cmsPages).set({ status: "draft", deletedAt: null }).where(eq(cmsPages.id, input.id));
      await revision("page", input.id, "restored", {}, ctx.user.id);
      return { success: true };
    }),
  }),

  sections: router({
    list: cmsPagesProcedure.input(z.object({ pageId: z.number() })).query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(cmsPageSections).where(eq(cmsPageSections.pageId, input.pageId)).orderBy(asc(cmsPageSections.sortOrder));
    }),
    replace: cmsPagesProcedure.input(z.object({ pageId: z.number(), sections: z.array(z.object({ id: z.number().optional(), sectionType, visible: z.boolean().default(true), data: z.string().max(100_000) })).max(60) })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const sections = input.sections.map((section, sortOrder) => ({ pageId: input.pageId, sectionType: section.sectionType, visible: section.visible, sortOrder, data: validateSectionData(section.data) }));
      await db.delete(cmsPageSections).where(eq(cmsPageSections.pageId, input.pageId));
      if (sections.length) await db.insert(cmsPageSections).values(sections);
      await revision("page_sections", input.pageId, "updated", sections, ctx.user.id);
      return { success: true };
    }),
  }),

  media: router({
    list: cmsMediaProcedure.input(z.object({ query: z.string().max(128).optional(), folder: z.string().max(128).optional() }).optional()).query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      const conditions = [isNull(cmsMedia.deletedAt)];
      if (input?.folder) conditions.push(eq(cmsMedia.folder, input.folder));
      const rows = await db.select().from(cmsMedia).where(and(...conditions)).orderBy(desc(cmsMedia.createdAt));
      const query = input?.query?.trim().toLowerCase();
      return query ? rows.filter(row => `${row.filename} ${row.altText ?? ""} ${row.caption ?? ""}`.toLowerCase().includes(query)) : rows;
    }),
    upload: cmsMediaProcedure.input(z.object({ filename: z.string().min(1).max(256), mimeType: z.enum(["image/jpeg", "image/png", "image/webp", "image/gif"]), base64Data: z.string().min(20).max(5_000_000), folder: z.string().max(128).default("general"), altText: z.string().max(512).optional(), caption: z.string().max(2000).optional() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const bytes = Buffer.from(input.base64Data, "base64");
      if (!bytes.length || bytes.length > 3_500_000) throw new TRPCError({ code: "BAD_REQUEST", message: "Choose an image smaller than 3.5 MB" });
      const extension = input.filename.split(".").pop()?.replace(/[^a-z0-9]/gi, "") || "image";
      const { key, url } = await storagePut(`cms-media/${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`, bytes, input.mimeType);
      const result = await db.insert(cmsMedia).values({ filename: input.filename, storageKey: key, url, mimeType: input.mimeType, sizeBytes: bytes.length, folder: input.folder, altText: input.altText, caption: input.caption, uploadedByUserId: ctx.user.id });
      const id = Number(result[0].insertId);
      await revision("media", id, "created", { filename: input.filename, url }, ctx.user.id);
      return { id, key, url };
    }),
    update: cmsMediaProcedure.input(z.object({ id: z.number(), folder: z.string().max(128).optional(), altText: z.string().max(512).nullable().optional(), caption: z.string().max(2000).nullable().optional(), description: z.string().max(5000).nullable().optional() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const { id, ...update } = input;
      await db.update(cmsMedia).set(update).where(eq(cmsMedia.id, id));
      await revision("media", id, "updated", update, ctx.user.id);
      return { success: true };
    }),
    remove: cmsMediaProcedure.input(z.object({ id: z.number() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db.update(cmsMedia).set({ deletedAt: new Date() }).where(eq(cmsMedia.id, input.id));
      await revision("media", input.id, "deleted", {}, ctx.user.id);
      return { success: true };
    }),
  }),

  navigation: router({
    listPublic: publicProcedure.input(z.object({ menu: z.enum(["main", "footer", "utility"]) })).query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(cmsNavigationItems).where(and(eq(cmsNavigationItems.menu, input.menu), eq(cmsNavigationItems.visible, true))).orderBy(asc(cmsNavigationItems.sortOrder));
    }),
    list: cmsAdminProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(cmsNavigationItems).orderBy(asc(cmsNavigationItems.menu), asc(cmsNavigationItems.sortOrder));
    }),
    save: cmsAdminProcedure.input(z.object({ id: z.number().optional(), menu: z.enum(["main", "footer", "utility"]), parentId: z.number().nullable().optional(), label: z.string().min(1).max(128), href: z.string().min(1).max(512), pageId: z.number().nullable().optional(), sortOrder: z.number().int().min(0).default(0), visible: z.boolean().default(true), external: z.boolean().default(false) })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      if (!input.external && !input.href.startsWith("/")) throw new TRPCError({ code: "BAD_REQUEST", message: "Internal navigation links must start with /" });
      if (input.id) {
        const { id, ...update } = input;
        await db.update(cmsNavigationItems).set(update).where(eq(cmsNavigationItems.id, id));
        await revision("navigation", id, "updated", update, ctx.user.id);
        return { id };
      }
      const result = await db.insert(cmsNavigationItems).values(input);
      const id = Number(result[0].insertId);
      await revision("navigation", id, "created", input, ctx.user.id);
      return { id };
    }),
    remove: cmsAdminProcedure.input(z.object({ id: z.number() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db.delete(cmsNavigationItems).where(eq(cmsNavigationItems.id, input.id));
      await revision("navigation", input.id, "deleted", {}, ctx.user.id);
      return { success: true };
    }),
  }),

  settings: router({
    listPublic: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(cmsSettings).orderBy(asc(cmsSettings.settingGroup), asc(cmsSettings.label));
    }),
    list: cmsAdminProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(cmsSettings).orderBy(asc(cmsSettings.settingGroup), asc(cmsSettings.label));
    }),
    save: cmsAdminProcedure.input(z.object({ settingKey: z.string().regex(/^[a-z0-9._-]+$/).max(128), settingGroup: z.string().min(1).max(64), label: z.string().min(1).max(256), value: z.string().max(50_000) })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const existing = await db.select().from(cmsSettings).where(eq(cmsSettings.settingKey, input.settingKey)).limit(1);
      if (existing[0]) await db.update(cmsSettings).set({ ...input, updatedByUserId: ctx.user.id }).where(eq(cmsSettings.id, existing[0].id));
      else await db.insert(cmsSettings).values({ ...input, updatedByUserId: ctx.user.id });
      await revision("setting", input.settingKey, "updated", input, ctx.user.id);
      return { success: true };
    }),
  }),

  redirects: router({
    list: cmsAdminProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(cmsRedirects).orderBy(desc(cmsRedirects.updatedAt));
    }),
    save: cmsAdminProcedure.input(z.object({ id: z.number().optional(), sourcePath: z.string().regex(/^\//).max(512), destinationPath: z.string().min(1).max(512), statusCode: z.enum(["301", "302"]).default("301"), active: z.boolean().default(true) })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      if (input.sourcePath === input.destinationPath) throw new TRPCError({ code: "BAD_REQUEST", message: "A redirect cannot point to itself" });
      if (!(input.destinationPath.startsWith("/") || input.destinationPath.startsWith("https://"))) throw new TRPCError({ code: "BAD_REQUEST", message: "Redirect destinations must be an internal path or HTTPS URL" });
      if (input.id) {
        const { id, ...update } = input;
        await db.update(cmsRedirects).set(update).where(eq(cmsRedirects.id, id));
        await revision("redirect", id, "updated", update, ctx.user.id);
        return { id };
      }
      const result = await db.insert(cmsRedirects).values({ ...input, createdByUserId: ctx.user.id });
      const id = Number(result[0].insertId);
      await revision("redirect", id, "created", input, ctx.user.id);
      return { id };
    }),
    remove: cmsAdminProcedure.input(z.object({ id: z.number() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db.delete(cmsRedirects).where(eq(cmsRedirects.id, input.id));
      await revision("redirect", input.id, "deleted", {}, ctx.user.id);
      return { success: true };
    }),
  }),

  affiliates: router({
    list: cmsAffiliateProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(cmsAffiliateLinks).orderBy(asc(cmsAffiliateLinks.name));
    }),
    save: cmsAffiliateProcedure.input(z.object({ id: z.number().optional(), name: z.string().min(1).max(256), destinationUrl: z.string().url().max(1024), affiliateUrl: z.string().url().max(1024), network: z.string().max(128).nullable().optional(), campaign: z.string().max(128).nullable().optional(), active: z.boolean().default(true), notes: z.string().max(5000).nullable().optional() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      if (input.id) {
        const { id, ...update } = input;
        await db.update(cmsAffiliateLinks).set({ ...update, updatedByUserId: ctx.user.id }).where(eq(cmsAffiliateLinks.id, id));
        await revision("affiliate", id, "updated", update, ctx.user.id);
        return { id };
      }
      const result = await db.insert(cmsAffiliateLinks).values({ ...input, updatedByUserId: ctx.user.id });
      const id = Number(result[0].insertId);
      await revision("affiliate", id, "created", input, ctx.user.id);
      return { id };
    }),
  }),

  revisions: router({
    list: cmsEditorProcedure.input(z.object({ entityType: z.string().max(64), entityId: z.string().max(128) })).query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(cmsRevisions).where(and(eq(cmsRevisions.entityType, input.entityType), eq(cmsRevisions.entityId, input.entityId))).orderBy(desc(cmsRevisions.createdAt));
    }),
  }),

  leads: cmsAdminProcedure.query(async () => {
    const db = await getDb();
    if (!db) return { newsletter: 0, practice: 0, search: 0 };
    const [newsletter, practice, search] = await Promise.all([
      db.select({ count: sql<number>`count(*)` }).from(newsletterSubscribers).where(isNull(newsletterSubscribers.unsubscribedAt)),
      db.select({ count: sql<number>`count(*)` }).from(practiceSubmissions),
      db.select({ count: sql<number>`count(*)` }).from(searchQueries),
    ]);
    return { newsletter: Number(newsletter[0]?.count ?? 0), practice: Number(practice[0]?.count ?? 0), search: Number(search[0]?.count ?? 0) };
  }),

  forms: router({
    overview: cmsAdminProcedure.query(async () => {
      const db = await getDb();
      if (!db) return { newsletter: [], practice: [] };
      const [newsletter, practice] = await Promise.all([
        db.select({ id: newsletterSubscribers.id, email: newsletterSubscribers.email, name: newsletterSubscribers.name, region: newsletterSubscribers.region, confirmed: newsletterSubscribers.confirmed, subscribedAt: newsletterSubscribers.subscribedAt }).from(newsletterSubscribers).where(isNull(newsletterSubscribers.unsubscribedAt)).orderBy(desc(newsletterSubscribers.subscribedAt)).limit(50),
        db.select({ id: practiceSubmissions.id, firstName: practiceSubmissions.firstName, lastName: practiceSubmissions.lastName, email: practiceSubmissions.email, organization: practiceSubmissions.organization, practiceType: practiceSubmissions.practiceType, status: practiceSubmissions.status, createdAt: practiceSubmissions.createdAt }).from(practiceSubmissions).orderBy(desc(practiceSubmissions.createdAt)).limit(50),
      ]);
      return { newsletter, practice };
    }),
    reviewPractice: cmsAdminProcedure.input(z.object({ id: z.number(), status: z.enum(["approved", "rejected"]), adminNotes: z.string().max(5_000).nullable().optional() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const values = { status: input.status, adminNotes: input.adminNotes ?? null, verifiedAt: input.status === "approved" ? new Date() : null } as const;
      await db.update(practiceSubmissions).set(values).where(eq(practiceSubmissions.id, input.id));
      await revision("practice_submission", input.id, "updated", values, ctx.user.id);
      return { success: true };
    }),
  }),

  authors: cmsEditorProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    return db.select({ id: users.id, name: users.name, email: users.email, role: users.role }).from(users).where(sql`${users.role} IN ('author', 'editor', 'admin')`).orderBy(asc(users.name));
  }),

  aiDraft: cmsAiProcedure.input(z.object({ task: z.enum(["improve", "rewrite", "faq", "seo", "schema", "related"]) , content: z.string().min(10).max(40_000), context: z.string().max(2_000).optional() })).mutation(async ({ input }) => {
    const instructions: Record<string, string> = {
      improve: "Improve clarity, accessibility, and structure while retaining factual meaning.",
      rewrite: "Rewrite in plain, compassionate language for families and caregivers.",
      faq: "Create 5 concise FAQs with answers grounded only in the given content.",
      seo: "Return a JSON object with seoTitle (30–60 chars) and metaDescription (50–160 chars).",
      schema: "Return valid JSON-LD only, using an appropriate WebPage, Article, FAQPage, or Service type supported by the content.",
      related: "Suggest 5 related Ability Village content topics as a JSON array of short titles.",
    };
    const result = await invokeLLM({ messages: [{ role: "system", content: "You are a careful CMS draft assistant. Never invent medical, legal, or financial facts. Output draft material only; it always requires editorial review." }, { role: "user", content: `${instructions[input.task]}\n\nContext: ${input.context ?? "Ability Village"}\n\nContent:\n${input.content}` }] });
    return { draft: typeof result === "string" ? result : JSON.stringify(result) };
  }),

  publicPage: publicProcedure.input(z.object({ slug: z.string().min(1).max(256) })).query(async ({ input }) => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "This page is temporarily unavailable. Please try again shortly." });
    const now = new Date();
    const visibility = and(
      eq(cmsPages.slug, input.slug),
      isNull(cmsPages.deletedAt),
      or(
        eq(cmsPages.status, "published"),
        and(eq(cmsPages.status, "scheduled"), lte(cmsPages.scheduledAt, now))
      )
    );
    const pages = await db.select().from(cmsPages).where(visibility).limit(1);
    const page = pages[0];
    if (!page) return null;
    const sections = await db.select().from(cmsPageSections).where(and(eq(cmsPageSections.pageId, page.id), eq(cmsPageSections.visible, true))).orderBy(asc(cmsPageSections.sortOrder));
    return { page, sections };
  }),
});
