import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { COMMUNITY_HUB_REGISTRY } from "../../shared/communityHubs";
import { HUB_RESOURCE_SHELVES } from "../../shared/hubResources";
import { getLastVisitedHub, getSavedHubResources, getSavedHubResource, recordLastVisitedHub, removeSavedHubResource, saveHubResource } from "../db";
import { protectedProcedure, router } from "../_core/trpc";

const validHubKeys = new Set(COMMUNITY_HUB_REGISTRY.map((hub) => hub.href));
const hubKeyInput = z.string().refine((value) => validHubKeys.has(value), "Unknown community hub");
const resourceInput = z.object({ hubKey: hubKeyInput, resourceIndex: z.number().int().min(0).max(2) });

function resolveResource(hubKey: string, resourceIndex: number) {
  const resource = HUB_RESOURCE_SHELVES[hubKey]?.items[resourceIndex];
  if (!resource) throw new TRPCError({ code: "NOT_FOUND", message: "Resource not found" });
  return resource;
}

function amazonSearchUrl(query: string) {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=specialnee06a-20`;
}

export const hubResourcesRouter = router({
  listSaved: protectedProcedure.query(async ({ ctx }) => getSavedHubResources(ctx.user.id)),

  toggleSaved: protectedProcedure.input(resourceInput).mutation(async ({ ctx, input }) => {
    const existing = await getSavedHubResource(ctx.user.id, input.hubKey, input.resourceIndex);
    if (existing) {
      await removeSavedHubResource(ctx.user.id, input.hubKey, input.resourceIndex);
      return { saved: false } as const;
    }
    const resource = resolveResource(input.hubKey, input.resourceIndex);
    await saveHubResource({ userId: ctx.user.id, hubKey: input.hubKey, resourceIndex: input.resourceIndex, resourceTitle: resource.title, resourceKind: resource.kind, resourceUrl: amazonSearchUrl(resource.query) });
    return { saved: true } as const;
  }),

  recordVisit: protectedProcedure.input(z.object({ hubKey: hubKeyInput })).mutation(async ({ ctx, input }) => {
    await recordLastVisitedHub(ctx.user.id, input.hubKey);
    return { success: true } as const;
  }),

  getLastVisited: protectedProcedure.query(async ({ ctx }) => getLastVisitedHub(ctx.user.id)),
});
