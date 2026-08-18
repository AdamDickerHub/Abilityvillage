import { eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { cmsSettings } from "../../drizzle/schema";
import { COMMUNITY_HUB_REGISTRY } from "../../shared/communityHubs";
import { DEFAULT_HUB_FEATURED_RESOURCES, type HubFeaturedResource } from "../../shared/hubFeaturedResources";
import { getDb } from "../db";
import { requireCmsScope } from "../cmsPermissions";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const validHubKeys = new Set(COMMUNITY_HUB_REGISTRY.map((hub) => hub.href));
const hubKeyInput = z.string().refine((value) => validHubKeys.has(value), "Unknown community hub");
const orderInput = z.array(z.string().regex(/^#[a-z0-9-]+$/)).min(1).max(12).refine((hrefs) => new Set(hrefs).size === hrefs.length, "Each section may appear only once");
const recommendationInput = z.array(z.string().regex(/^#[a-z0-9-]+$/)).max(4).refine((hrefs) => new Set(hrefs).size === hrefs.length, "Each recommended section may appear only once");
const resourceSelectionInput = z.array(z.number().int().min(0).max(2)).min(1).max(3).refine((indexes) => new Set(indexes).size === indexes.length, "Each resource may appear only once");
const sidebarPinInput = z.array(z.object({ label: z.string().trim().min(2).max(56), href: z.string().trim().regex(/^(#|\/(?!\/))/, "Use an internal section or site-relative link") })).max(4).refine((pins) => new Set(pins.map((pin) => pin.href)).size === pins.length, "Each pinned link may appear only once");
const featuredResourceInput = z.object({
  title: z.string().trim().min(3).max(100),
  description: z.string().trim().min(10).max(300),
  href: z.string().trim().regex(/^\/(?!\/)/, "Use a site-relative link starting with /").max(500),
  ctaLabel: z.string().trim().min(2).max(60),
});

function settingKeyFor(hubKey: string) { return `hub_pathway_order.${hubKey.slice(1).replace(/\//g, ".")}`; }
function recommendationSettingKeyFor(hubKey: string) { return `hub_pathway_recommendations.${hubKey.slice(1).replace(/\//g, ".")}`; }
function featuredResourceSettingKeyFor(hubKey: string) { return `hub_featured_resource.${hubKey.slice(1).replace(/\//g, ".")}`; }
function resourceSelectionSettingKeyFor(hubKey: string) { return `hub_resource_selection.${hubKey.slice(1).replace(/\//g, ".")}`; }
function sidebarPinsSettingKeyFor(hubKey: string) { return `hub_sidebar_pins.${hubKey.slice(1).replace(/\//g, ".")}`; }

async function saveSetting({ settingKey, settingGroup, label, value, userId }: { settingKey: string; settingGroup: string; label: string; value: string; userId: number }) {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Hub settings are unavailable" });
  const [existing] = await db.select({ id: cmsSettings.id }).from(cmsSettings).where(eq(cmsSettings.settingKey, settingKey)).limit(1);
  if (existing) await db.update(cmsSettings).set({ value, updatedByUserId: userId, updatedAt: new Date() }).where(eq(cmsSettings.id, existing.id));
  else await db.insert(cmsSettings).values({ settingKey, settingGroup, label, value, updatedByUserId: userId });
}

async function getStoredValue(hubKey: string, settingKey: string) {
  const db = await getDb();
  if (!db) return undefined;
  const [setting] = await db.select({ value: cmsSettings.value }).from(cmsSettings).where(eq(cmsSettings.settingKey, settingKey)).limit(1);
  return setting?.value;
}

export const hubPathwaysRouter = router({
  getOrder: publicProcedure.input(z.object({ hubKey: hubKeyInput })).query(async ({ input }) => {
    const db = await getDb();
    if (!db) return { hrefs: [] as string[], recommendedHrefs: [] as string[], hasSavedRecommendations: false };
    const [setting] = await db.select({ value: cmsSettings.value }).from(cmsSettings).where(eq(cmsSettings.settingKey, settingKeyFor(input.hubKey))).limit(1);
    const [recommendationSetting] = await db.select({ value: cmsSettings.value }).from(cmsSettings).where(eq(cmsSettings.settingKey, recommendationSettingKeyFor(input.hubKey))).limit(1);
    try { return { hrefs: setting ? orderInput.parse(JSON.parse(setting.value)) : [], recommendedHrefs: recommendationSetting ? recommendationInput.parse(JSON.parse(recommendationSetting.value)) : [], hasSavedRecommendations: Boolean(recommendationSetting) }; }
    catch { return { hrefs: [] as string[], recommendedHrefs: [] as string[], hasSavedRecommendations: Boolean(recommendationSetting) }; }
  }),

  getFeaturedResource: publicProcedure.input(z.object({ hubKey: hubKeyInput })).query(async ({ input }) => {
    const fallback = DEFAULT_HUB_FEATURED_RESOURCES[input.hubKey];
    const value = await getStoredValue(input.hubKey, featuredResourceSettingKeyFor(input.hubKey));
    if (!value) return { resource: fallback, hasSavedResource: false };
    try { return { resource: featuredResourceInput.parse(JSON.parse(value)) as HubFeaturedResource, hasSavedResource: true }; }
    catch { return { resource: fallback, hasSavedResource: false }; }
  }),

  getResourceSelection: publicProcedure.input(z.object({ hubKey: hubKeyInput })).query(async ({ input }) => {
    const value = await getStoredValue(input.hubKey, resourceSelectionSettingKeyFor(input.hubKey));
    if (!value) return { visibleIndexes: [0, 1, 2], hasSavedSelection: false };
    try { return { visibleIndexes: resourceSelectionInput.parse(JSON.parse(value)), hasSavedSelection: true }; }
    catch { return { visibleIndexes: [0, 1, 2], hasSavedSelection: false }; }
  }),

  getSidebarPins: publicProcedure.input(z.object({ hubKey: hubKeyInput })).query(async ({ input }) => {
    const value = await getStoredValue(input.hubKey, sidebarPinsSettingKeyFor(input.hubKey));
    if (!value) return { pins: [], hasSavedPins: false };
    try { return { pins: sidebarPinInput.parse(JSON.parse(value)), hasSavedPins: true }; }
    catch { return { pins: [], hasSavedPins: false }; }
  }),

  updateOrder: protectedProcedure.input(z.object({ hubKey: hubKeyInput, hrefs: orderInput })).mutation(async ({ input, ctx }) => {
    await requireCmsScope(ctx.user, "site_content");
    await saveSetting({ settingKey: settingKeyFor(input.hubKey), settingGroup: "hub_navigation", label: `Pathway order: ${input.hubKey}`, value: JSON.stringify(input.hrefs), userId: ctx.user.id });
    return { success: true } as const;
  }),

  updateRecommendations: protectedProcedure.input(z.object({ hubKey: hubKeyInput, hrefs: recommendationInput })).mutation(async ({ input, ctx }) => {
    await requireCmsScope(ctx.user, "site_content");
    await saveSetting({ settingKey: recommendationSettingKeyFor(input.hubKey), settingGroup: "hub_navigation", label: `Recommended pathways: ${input.hubKey}`, value: JSON.stringify(input.hrefs), userId: ctx.user.id });
    return { success: true } as const;
  }),

  updateFeaturedResource: protectedProcedure.input(z.object({ hubKey: hubKeyInput, resource: featuredResourceInput })).mutation(async ({ input, ctx }) => {
    await requireCmsScope(ctx.user, "site_content");
    await saveSetting({ settingKey: featuredResourceSettingKeyFor(input.hubKey), settingGroup: "hub_content", label: `Featured resource: ${input.hubKey}`, value: JSON.stringify(input.resource), userId: ctx.user.id });
    return { success: true } as const;
  }),

  updateResourceSelection: protectedProcedure.input(z.object({ hubKey: hubKeyInput, visibleIndexes: resourceSelectionInput })).mutation(async ({ input, ctx }) => {
    await requireCmsScope(ctx.user, "site_content");
    await saveSetting({ settingKey: resourceSelectionSettingKeyFor(input.hubKey), settingGroup: "hub_content", label: `Resource shelf selection: ${input.hubKey}`, value: JSON.stringify(input.visibleIndexes), userId: ctx.user.id });
    return { success: true } as const;
  }),

  updateSidebarPins: protectedProcedure.input(z.object({ hubKey: hubKeyInput, pins: sidebarPinInput })).mutation(async ({ input, ctx }) => {
    await requireCmsScope(ctx.user, "site_content");
    await saveSetting({ settingKey: sidebarPinsSettingKeyFor(input.hubKey), settingGroup: "hub_navigation", label: `Sidebar pins: ${input.hubKey}`, value: JSON.stringify(input.pins), userId: ctx.user.id });
    return { success: true } as const;
  }),
});
