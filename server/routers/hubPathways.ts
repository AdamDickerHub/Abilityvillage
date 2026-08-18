import { eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { cmsSettings } from "../../drizzle/schema";
import { COMMUNITY_HUB_REGISTRY } from "../../shared/communityHubs";
import { getDb } from "../db";
import { requireCmsScope } from "../cmsPermissions";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";

const validHubKeys = new Set(COMMUNITY_HUB_REGISTRY.map((hub) => hub.href));
const hubKeyInput = z.string().refine((value) => validHubKeys.has(value), "Unknown community hub");
const orderInput = z.array(z.string().regex(/^#[a-z0-9-]+$/)).min(1).max(12).refine((hrefs) => new Set(hrefs).size === hrefs.length, "Each section may appear only once");
const recommendationInput = z.array(z.string().regex(/^#[a-z0-9-]+$/)).max(4).refine((hrefs) => new Set(hrefs).size === hrefs.length, "Each recommended section may appear only once");

function settingKeyFor(hubKey: string) {
  return `hub_pathway_order.${hubKey.slice(1).replace(/\//g, ".")}`;
}

function recommendationSettingKeyFor(hubKey: string) {
  return `hub_pathway_recommendations.${hubKey.slice(1).replace(/\//g, ".")}`;
}

export const hubPathwaysRouter = router({
  getOrder: publicProcedure
    .input(z.object({ hubKey: hubKeyInput }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return { hrefs: [] as string[], recommendedHrefs: [] as string[], hasSavedRecommendations: false };
      const [setting] = await db.select({ value: cmsSettings.value })
        .from(cmsSettings)
        .where(eq(cmsSettings.settingKey, settingKeyFor(input.hubKey)))
        .limit(1);
      const [recommendationSetting] = await db.select({ value: cmsSettings.value })
        .from(cmsSettings)
        .where(eq(cmsSettings.settingKey, recommendationSettingKeyFor(input.hubKey)))
        .limit(1);
      try {
        const hrefs = setting ? orderInput.parse(JSON.parse(setting.value)) : [];
        const recommendedHrefs = recommendationSetting ? recommendationInput.parse(JSON.parse(recommendationSetting.value)) : [];
        return { hrefs, recommendedHrefs, hasSavedRecommendations: Boolean(recommendationSetting) };
      } catch {
        return { hrefs: [] as string[], recommendedHrefs: [] as string[], hasSavedRecommendations: Boolean(recommendationSetting) };
      }
    }),

  updateOrder: protectedProcedure
    .input(z.object({ hubKey: hubKeyInput, hrefs: orderInput }))
    .mutation(async ({ input, ctx }) => {
      await requireCmsScope(ctx.user, "site_content");
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Pathway settings are unavailable" });
      const settingKey = settingKeyFor(input.hubKey);
      const value = JSON.stringify(input.hrefs);
      const [existing] = await db.select({ id: cmsSettings.id })
        .from(cmsSettings)
        .where(eq(cmsSettings.settingKey, settingKey))
        .limit(1);
      if (existing) {
        await db.update(cmsSettings).set({ value, updatedByUserId: ctx.user.id, updatedAt: new Date() }).where(eq(cmsSettings.id, existing.id));
      } else {
        await db.insert(cmsSettings).values({
          settingKey,
          settingGroup: "hub_navigation",
          label: `Pathway order: ${input.hubKey}`,
          value,
          updatedByUserId: ctx.user.id,
        });
      }
      return { success: true } as const;
    }),

  updateRecommendations: protectedProcedure
    .input(z.object({ hubKey: hubKeyInput, hrefs: recommendationInput }))
    .mutation(async ({ input, ctx }) => {
      await requireCmsScope(ctx.user, "site_content");
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Pathway settings are unavailable" });
      const settingKey = recommendationSettingKeyFor(input.hubKey);
      const value = JSON.stringify(input.hrefs);
      const [existing] = await db.select({ id: cmsSettings.id })
        .from(cmsSettings)
        .where(eq(cmsSettings.settingKey, settingKey))
        .limit(1);
      if (existing) {
        await db.update(cmsSettings).set({ value, updatedByUserId: ctx.user.id, updatedAt: new Date() }).where(eq(cmsSettings.id, existing.id));
      } else {
        await db.insert(cmsSettings).values({ settingKey, settingGroup: "hub_navigation", label: `Recommended pathways: ${input.hubKey}`, value, updatedByUserId: ctx.user.id });
      }
      return { success: true } as const;
    }),
});
