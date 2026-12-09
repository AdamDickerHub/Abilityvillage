import { TRPCError } from "@trpc/server";
import type { Request } from "express";
import { z } from "zod";
import { BRAND_AGREEMENT_VERSION } from "../../shared/brandAuthorization";
import { adminProcedure, protectedProcedure, publicProcedure, router } from "../_core/trpc";
import {
  brandAuthorizationStore, brandActionSchema, brandDraftSchema, brandIdSchema,
  brandReasonSchema, brandRevisionSchema,
} from "../brandAuthorizationStore";

const FIXED_MUTATION_ORIGINS = ["https://abilityvillage.com", "https://www.abilityvillage.com"];

/**
 * CSRF defense is additive to real session + role checks. Never derive trusted
 * origins from Host, Forwarded, X-Forwarded-Host, Referer or a request parameter.
 * Operators may explicitly configure exact HTTPS frontend/managed Preview
 * origins in BRAND_AUTHORIZATION_TRUSTED_ORIGINS (comma separated, server only).
 * A cross-site iframe's own same-origin fetch is allowed; cross-site POSTs are not.
 */
export function assertBrandMutationOrigin(req: Pick<Request, "headers">, configured = process.env.BRAND_AUTHORIZATION_TRUSTED_ORIGINS ?? ""): void {
  const site = req.headers["sec-fetch-site"];
  if (Array.isArray(site) || (site !== undefined && site !== "same-origin" && site !== "same-site" && site !== "none")) {
    throw new TRPCError({ code: "FORBIDDEN", message: "Cross-site brand authorization mutations are not permitted." });
  }
  const origin = req.headers.origin;
  // Non-browser callers may omit Origin; normal session authorization still applies.
  if (origin === undefined) return;
  const allowed = new Set(FIXED_MUTATION_ORIGINS);
  for (const value of configured.split(",").map(item => item.trim()).filter(Boolean)) {
    try {
      const url = new URL(value);
      if (url.protocol === "https:" && url.origin === value && !url.username && !url.password) allowed.add(value);
    } catch { /* Bad server configuration never creates a permissive fallback. */ }
  }
  if (Array.isArray(origin) || !allowed.has(origin)) {
    throw new TRPCError({ code: "FORBIDDEN", message: "Use the authorized Ability Village frontend to change brand permissions." });
  }
}

const noCachePublic = publicProcedure.use(({ ctx, next }) => {
  ctx.res.setHeader("Cache-Control", "no-store, max-age=0");
  return next({ ctx });
});
const noCacheAdmin = adminProcedure.use(({ ctx, next }) => {
  ctx.res.setHeader("Cache-Control", "private, no-store, max-age=0");
  return next({ ctx });
});
const noCacheHolder = protectedProcedure.use(({ ctx, next }) => {
  ctx.res.setHeader("Cache-Control", "private, no-store, max-age=0");
  return next({ ctx });
});

const adminMutation = noCacheAdmin.use(({ ctx, next }) => {
  assertBrandMutationOrigin(ctx.req);
  return next({ ctx });
});
const holderMutation = noCacheHolder.use(({ ctx, next }) => {
  assertBrandMutationOrigin(ctx.req);
  return next({ ctx });
});
const idInput = z.object({ id: brandIdSchema }).strict();

/** Dependency injection is for isolated fixtures, not a login/permission bypass. */
export function createBrandAuthorizationRouter(store: typeof brandAuthorizationStore = brandAuthorizationStore) {
  return router({
    // Malformed, missing records and drafts are deliberately indistinguishable.
    publicVerification: noCachePublic.input(z.object({ id: z.string().max(100) }).strict())
      .query(({ input }) => store.getPublicBrandVerification(input.id)),
    // Newest 200 only; this endpoint is not an unbounded historical export.
    adminList: noCacheAdmin.query(({ ctx }) => store.adminList(ctx.user)),
    adminDetail: noCacheAdmin.input(idInput).query(({ ctx, input }) => store.adminDetail(ctx.user, input.id)),
    adminUsers: noCacheAdmin.input(z.object({ query: z.string().trim().max(200) }).strict())
      .query(({ ctx, input }) => store.adminUsers(ctx.user, input.query)),
    create: adminMutation.input(brandDraftSchema).mutation(({ ctx, input }) => store.create(ctx.user, input)),
    updateDraft: adminMutation.input(brandDraftSchema.extend({ id: brandIdSchema, revision: brandRevisionSchema }).strict())
      .mutation(({ ctx, input }) => store.updateDraft(ctx.user, input)),
    action: adminMutation.input(brandActionSchema).mutation(({ ctx, input }) => store.action(ctx.user, input)),
    mine: noCacheHolder.query(({ ctx }) => store.mine(ctx.user.id)),
    acceptAgreement: holderMutation.input(z.object({
      id: brandIdSchema, revision: brandRevisionSchema, version: z.literal(BRAND_AGREEMENT_VERSION),
    }).strict()).mutation(({ ctx, input }) => store.acceptAgreement(ctx.user.id, input)),
    requestRenewal: holderMutation.input(z.object({
      id: brandIdSchema, revision: brandRevisionSchema, note: brandReasonSchema,
    }).strict()).mutation(({ ctx, input }) => store.requestRenewal(ctx.user.id, input)),
  });
}

export const brandAuthorizationRouter = createBrandAuthorizationRouter();
