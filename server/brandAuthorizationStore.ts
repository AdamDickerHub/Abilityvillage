import { randomUUID } from "node:crypto";
import { TRPCError } from "@trpc/server";
import { and, desc, eq, like, or } from "drizzle-orm";
import { z } from "zod";
import { users } from "../drizzle/schema";
import { brandAuthorizations, brandAuthorizationEvents, type BrandAuthorizationRow, type NewBrandAuthorizationEvent } from "../drizzle/brandAuthorizationSchema";
import {
  BRAND_AGREEMENT_VERSION, BRAND_ID_PATTERN, BRAND_RELATIONSHIPS,
  getBrandAsset, getBrandEffectiveStatus, normalizeBrandOrigin, normalizeBrandWebsite, validateBrandScope,
  type BrandAction, type BrandAuthorization, type BrandDraftInput, type BrandEvent,
  type BrandHolderAuthorization, type BrandPublicVerification,
} from "../shared/brandAuthorization";
import { getDb } from "./db";

export const brandDraftSchema = z.object({
  orgName: z.string().trim().min(2).max(200),
  website: z.string().trim().min(1).max(2048),
  relationship: z.enum(BRAND_RELATIONSHIPS),
  hubId: z.string().trim().min(1).max(100).nullable(),
  holderUserId: z.number().int().positive().max(2147483647),
  assetKeys: z.array(z.string().min(1).max(100)).min(1).max(6),
  domains: z.array(z.string().trim().min(1).max(253)).min(1).max(10),
  scope: z.string().trim().min(10).max(2000),
  expiresAtMs: z.number().int().positive().max(Number.MAX_SAFE_INTEGER),
  privateNotes: z.string().trim().max(5000),
}).strict();
export const brandReasonSchema = z.string().trim().min(1, "A reason is required.").max(1000);
export const brandIdSchema = z.string().regex(BRAND_ID_PATTERN, "Invalid authorization ID.");
export const brandRevisionSchema = z.number().int().positive().max(2147483646);
export const brandActionSchema = z.object({
  id: brandIdSchema, revision: brandRevisionSchema,
  action: z.enum(["approve", "suspend", "resume", "renew", "revoke"]),
  note: brandReasonSchema,
  expiresAtMs: z.number().int().positive().max(Number.MAX_SAFE_INTEGER).optional(),
}).strict();
export type BrandActionInput = z.infer<typeof brandActionSchema>;
export type BrandActor = { id: number; role: string };
export type BrandRegisteredUser = { id: number; name: string | null; email: string | null };

function fail(code: "BAD_REQUEST" | "CONFLICT" | "NOT_FOUND" | "FORBIDDEN", message: string): never {
  throw new TRPCError({ code, message });
}
function admin(actor: BrandActor) {
  if (actor.role !== "admin") fail("FORBIDDEN", "Only administrators may issue brand permissions.");
}
function sameHolder(row: BrandAuthorizationRow, holderUserId: number) {
  if (row.holderUserId !== holderUserId) fail("FORBIDDEN", "This authorization is assigned to another account.");
}
function revisionMatches(row: BrandAuthorizationRow, revision: number) {
  brandRevisionSchema.parse(revision);
  if (row.revision !== revision) fail("CONFLICT", "This authorization changed. Reload before continuing.");
}

/** Pure validation shared by create, draft edits, approval, resume and renewal. */
export function normalizeBrandDraft(input: BrandDraftInput, now = Date.now()): BrandDraftInput {
  const parsed = brandDraftSchema.parse(input);
  try {
    const normalized = { ...parsed, website: normalizeBrandWebsite(parsed.website), domains: parsed.domains.map(normalizeBrandOrigin) };
    // Normalization can expand an international URL, so recheck bounded fields.
    const bounded = brandDraftSchema.parse(normalized);
    validateBrandScope(bounded, now);
    return bounded;
  } catch (error) {
    fail("BAD_REQUEST", error instanceof Error ? error.message : "Invalid authorization scope.");
  }
}

function draftFromRow(row: BrandAuthorizationRow): BrandDraftInput {
  return {
    orgName: row.orgName, website: row.website, relationship: row.relationship,
    hubId: row.hubId, holderUserId: row.holderUserId, assetKeys: row.assetKeys,
    domains: row.domains, scope: row.scope, expiresAtMs: row.expiresAtMs, privateNotes: row.privateNotes,
  };
}

/** Pure lifecycle transition. Revoked is terminal; suspension survives renewal. */
export function applyBrandAction(row: BrandAuthorizationRow, input: BrandActionInput, actorUserId: number, now = Date.now()): BrandAuthorizationRow {
  const parsed = brandActionSchema.parse(input);
  revisionMatches(row, parsed.revision);
  if (row.status === "revoked") fail("BAD_REQUEST", "Revoked authorizations cannot be changed or revived.");
  const next = { ...row, updatedAtMs: now, revision: row.revision + 1 };
  if (parsed.expiresAtMs !== undefined && parsed.action !== "renew") fail("BAD_REQUEST", "Only renewal may change expiry.");
  switch (parsed.action) {
    case "approve":
      if (row.status !== "draft") fail("BAD_REQUEST", "Only a draft may be approved.");
      normalizeBrandDraft(draftFromRow(row), now);
      next.status = "approved";
      next.approvedAtMs = now;
      next.approvedByUserId = actorUserId;
      next.agreementVersion = BRAND_AGREEMENT_VERSION;
      next.acceptedAgreementVersion = null;
      next.acceptedAtMs = null;
      break;
    case "suspend":
      if (row.status !== "approved") fail("BAD_REQUEST", "Only approved authorizations may be suspended.");
      next.status = "suspended";
      break;
    case "resume":
      if (row.status !== "suspended") fail("BAD_REQUEST", "Only suspended authorizations may be resumed.");
      normalizeBrandDraft(draftFromRow(row), now);
      next.status = "approved";
      break;
    case "renew":
      if (row.status !== "approved" && row.status !== "suspended") fail("BAD_REQUEST", "Only approved or suspended authorizations may be renewed.");
      if (parsed.expiresAtMs === undefined || parsed.expiresAtMs <= row.expiresAtMs) fail("BAD_REQUEST", "Renewal must extend the existing expiry.");
      next.expiresAtMs = parsed.expiresAtMs;
      normalizeBrandDraft(draftFromRow(next), now);
      next.renewalRequestedAtMs = null;
      next.agreementVersion = BRAND_AGREEMENT_VERSION;
      if (row.agreementVersion !== BRAND_AGREEMENT_VERSION) {
        next.acceptedAgreementVersion = null;
        next.acceptedAtMs = null;
      }
      break;
    case "revoke":
      next.status = "revoked";
      next.renewalRequestedAtMs = null;
      break;
  }
  return next;
}

function effectiveStatus(row: BrandAuthorizationRow, now: number) {
  const status = getBrandEffectiveStatus(row, now);
  if (status === "active" && (!Number.isSafeInteger(row.acceptedAtMs) || row.acceptedAtMs === null || row.acceptedAtMs <= 0 || row.acceptedAtMs > now)) return "awaiting_agreement" as const;
  return status;
}

export function brandAuthorizationFromRow(row: BrandAuthorizationRow, now = Date.now()): BrandAuthorization {
  return { ...row, effectiveStatus: effectiveStatus(row, now) };
}
export function brandHolderProjection(row: BrandAuthorizationRow, now = Date.now()): BrandHolderAuthorization {
  const { privateNotes: _privateNotes, approvedByUserId: _approver, ...holder } = brandAuthorizationFromRow(row, now);
  return holder;
}
export function brandPublicProjection(row: BrandAuthorizationRow, now = Date.now()): BrandPublicVerification | null {
  // Revoking a draft must not publish proposed details that were never approved.
  if (row.status === "draft" || row.approvedAtMs === null) return null;
  // Explicit allowlist: never spread private authorization/account/audit data.
  return {
    id: row.id, orgName: row.orgName, website: row.website, relationship: row.relationship,
    hubId: row.hubId, domains: [...row.domains], scope: row.scope, expiresAtMs: row.expiresAtMs,
    approvedAtMs: row.approvedAtMs, updatedAtMs: row.updatedAtMs,
    effectiveStatus: effectiveStatus(row, now), checkedAtMs: now,
    assets: row.assetKeys.flatMap(key => {
      const asset = getBrandAsset(key);
      return asset?.available && asset.src ? [{ key: asset.key, label: asset.label }] : [];
    }),
  };
}

/** Narrow injectable persistence boundary. Fixtures need no network or real DB. */
export interface BrandTransaction {
  lock(id: string): Promise<BrandAuthorizationRow | null>;
  userExists(id: number): Promise<boolean>;
  insert(row: BrandAuthorizationRow): Promise<void>;
  replace(row: BrandAuthorizationRow, expectedRevision: number): Promise<void>;
  append(event: NewBrandAuthorizationEvent): Promise<void>;
}
export interface BrandPersistence {
  read(id: string): Promise<BrandAuthorizationRow | null>;
  list(holderUserId?: number): Promise<BrandAuthorizationRow[]>;
  events(id: string): Promise<BrandEvent[]>;
  searchUsers(query: string): Promise<BrandRegisteredUser[]>;
  transaction<T>(work: (tx: BrandTransaction) => Promise<T>): Promise<T>;
}

async function requireDatabase() {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "Brand authorization service is unavailable." });
  return db;
}
const drizzlePersistence: BrandPersistence = {
  async read(id) {
    const db = await requireDatabase();
    const [row] = await db.select().from(brandAuthorizations).where(eq(brandAuthorizations.id, id)).limit(1);
    return row ?? null;
  },
  async list(holderUserId) {
    const db = await requireDatabase();
    const selection = db.select().from(brandAuthorizations);
    // Admin workspace is deliberately bounded to the newest 200 records.
    if (holderUserId === undefined) return selection.orderBy(desc(brandAuthorizations.createdAtMs), desc(brandAuthorizations.id)).limit(200);
    return selection.where(eq(brandAuthorizations.holderUserId, holderUserId)).orderBy(desc(brandAuthorizations.createdAtMs), desc(brandAuthorizations.id));
  },
  async events(id) {
    const db = await requireDatabase();
    return db.select().from(brandAuthorizationEvents).where(eq(brandAuthorizationEvents.authorizationId, id)).orderBy(desc(brandAuthorizationEvents.revision));
  },
  async searchUsers(query) {
    const db = await requireDatabase();
    // Escape SQL LIKE wildcard characters, in addition to Drizzle parameterization.
    const pattern = `%${query.replace(/[\\%_]/g, character => `\\${character}`)}%`;
    return db.select({ id: users.id, name: users.name, email: users.email }).from(users)
      .where(or(like(users.name, pattern), like(users.email, pattern))).orderBy(desc(users.id)).limit(20);
  },
  async transaction(work) {
    const db = await requireDatabase();
    return db.transaction(async dbTx => work({
      async lock(id) {
        const [row] = await dbTx.select().from(brandAuthorizations).where(eq(brandAuthorizations.id, id)).limit(1).for("update");
        return row ?? null;
      },
      async userExists(id) {
        const [row] = await dbTx.select({ id: users.id }).from(users).where(eq(users.id, id)).limit(1);
        return !!row;
      },
      async insert(row) { await dbTx.insert(brandAuthorizations).values(row); },
      async replace(row, expectedRevision) {
        const { id, ...values } = row;
        const [result] = await dbTx.update(brandAuthorizations).set(values).where(and(eq(brandAuthorizations.id, id), eq(brandAuthorizations.revision, expectedRevision)));
        if (result.affectedRows !== 1) fail("CONFLICT", "This authorization changed. Reload before continuing.");
      },
      async append(event) { await dbTx.insert(brandAuthorizationEvents).values(event); },
    }));
  },
};

/** Never turn a database failure into an empty read or successful mutation. */
async function available<T>(work: () => Promise<T>): Promise<T> {
  try { return await work(); }
  catch (error) {
    if (error instanceof TRPCError) throw error;
    if (error instanceof z.ZodError) throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid brand authorization input.", cause: error });
    throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "Brand authorization service is unavailable. Please retry later.", cause: error });
  }
}
function eventFor(row: BrandAuthorizationRow, actorUserId: number, action: string, fromStatus: BrandAuthorizationRow["status"] | null, note: string): NewBrandAuthorizationEvent {
  return { authorizationId: row.id, actorUserId, action, fromStatus, toStatus: row.status, note, createdAtMs: row.updatedAtMs, revision: row.revision };
}

export function createBrandAuthorizationStore(persistence: BrandPersistence, options: { now?: () => number; id?: () => string } = {}) {
  const clock = options.now ?? Date.now;
  const newId = options.id ?? (() => `AVB-${randomUUID()}`);
  async function mutate(id: string, revision: number, change: (row: BrandAuthorizationRow, tx: BrandTransaction, now: number) => Promise<{ next: BrandAuthorizationRow; actorId: number; action: string; note: string }>) {
    return available(() => persistence.transaction(async tx => {
      brandIdSchema.parse(id);
      const row = await tx.lock(id);
      if (!row) fail("NOT_FOUND", "Authorization not found.");
      revisionMatches(row, revision);
      const { next, actorId, action, note } = await change(row, tx, clock());
      await tx.replace(next, row.revision);
      await tx.append(eventFor(next, actorId, action, row.status, note));
      return next;
    }));
  }
  return {
    async getBrandAuthorization(id: string): Promise<BrandAuthorization | null> {
      if (!BRAND_ID_PATTERN.test(id)) return null;
      return available(async () => {
        const row = await persistence.read(id);
        return row ? brandAuthorizationFromRow(row, clock()) : null;
      });
    },
    async getPublicBrandVerification(id: string): Promise<BrandPublicVerification | null> {
      if (!BRAND_ID_PATTERN.test(id)) return null;
      return available(async () => {
        const row = await persistence.read(id);
        return row ? brandPublicProjection(row, clock()) : null;
      });
    },
    async approvedBrandMaterial(id: string, key: string) {
      if (!BRAND_ID_PATTERN.test(id)) return null;
      const asset = getBrandAsset(key);
      if (!asset?.available || !asset.src) return null;
      return available(async () => {
        const row = await persistence.read(id);
        const now = clock();
        if (!row || row.approvedAtMs === null || effectiveStatus(row, now) !== "active" || !row.assetKeys.includes(key) || (asset.hubId && asset.hubId !== row.hubId)) return null;
        return { authorization: brandPublicProjection(row, now)!, asset };
      });
    },
    async adminList(actor: BrandActor): Promise<BrandAuthorization[]> {
      admin(actor);
      return available(async () => (await persistence.list()).slice(0, 200).map(row => brandAuthorizationFromRow(row, clock())));
    },
    async adminDetail(actor: BrandActor, id: string): Promise<{ authorization: BrandAuthorization; events: BrandEvent[] }> {
      admin(actor);
      return available(async () => {
        brandIdSchema.parse(id);
        const row = await persistence.read(id);
        if (!row) fail("NOT_FOUND", "Authorization not found.");
        const events = await persistence.events(id);
        return { authorization: brandAuthorizationFromRow(row, clock()), events };
      });
    },
    async adminUsers(actor: BrandActor, query: string): Promise<BrandRegisteredUser[]> {
      admin(actor);
      return available(async () => {
        const parsed = z.string().trim().max(200).parse(query);
        return (await persistence.searchUsers(parsed)).slice(0, 20);
      });
    },
    async create(actor: BrandActor, input: BrandDraftInput): Promise<BrandAuthorization> {
      admin(actor);
      return available(() => persistence.transaction(async tx => {
        const now = clock();
        const draft = normalizeBrandDraft(input, now);
        if (!await tx.userExists(draft.holderUserId)) fail("BAD_REQUEST", "Assign an existing registered holder account.");
        const row: BrandAuthorizationRow = {
          ...draft, id: brandIdSchema.parse(newId()), status: "draft", agreementVersion: BRAND_AGREEMENT_VERSION,
          acceptedAgreementVersion: null, acceptedAtMs: null, createdAtMs: now, updatedAtMs: now,
          approvedAtMs: null, approvedByUserId: null, revision: 1, renewalRequestedAtMs: null,
        };
        await tx.insert(row);
        await tx.append(eventFor(row, actor.id, "create", null, "Draft created; no permission is active."));
        return brandAuthorizationFromRow(row, now);
      }));
    },
    async updateDraft(actor: BrandActor, input: BrandDraftInput & { id: string; revision: number }): Promise<BrandAuthorization> {
      admin(actor);
      const { id, revision, ...draft } = input;
      const row = await mutate(id, revision, async (existing, tx, now) => {
        if (existing.status !== "draft") fail("BAD_REQUEST", "Only drafts may be edited. Revoke and create a new draft for scope changes.");
        const normalized = normalizeBrandDraft(draft, now);
        if (!await tx.userExists(normalized.holderUserId)) fail("BAD_REQUEST", "Assign an existing registered holder account.");
        return { next: { ...existing, ...normalized, updatedAtMs: now, revision: existing.revision + 1 }, actorId: actor.id, action: "update_draft", note: "Draft scope updated; no permission is active." };
      });
      return brandAuthorizationFromRow(row, clock());
    },
    async action(actor: BrandActor, input: BrandActionInput): Promise<BrandAuthorization> {
      admin(actor);
      const row = await mutate(input.id, input.revision, async (existing, tx, now) => {
        const parsed = brandActionSchema.parse(input);
        if (parsed.action === "approve" && !await tx.userExists(existing.holderUserId)) fail("BAD_REQUEST", "The assigned holder account no longer exists.");
        return { next: applyBrandAction(existing, parsed, actor.id, now), actorId: actor.id, action: parsed.action, note: parsed.note };
      });
      return brandAuthorizationFromRow(row, clock());
    },
    async mine(holderUserId: number): Promise<BrandHolderAuthorization[]> {
      return available(async () => (await persistence.list(holderUserId))
        .filter(row => row.holderUserId === holderUserId).map(row => brandHolderProjection(row, clock())));
    },
    async acceptAgreement(holderUserId: number, input: { id: string; revision: number; version: string }): Promise<BrandHolderAuthorization> {
      const row = await mutate(input.id, input.revision, async (existing, _tx, now) => {
        sameHolder(existing, holderUserId);
        if (existing.status !== "approved" || existing.expiresAtMs <= now) fail("BAD_REQUEST", "Only unexpired approved permissions may accept an agreement.");
        if (input.version !== BRAND_AGREEMENT_VERSION || existing.agreementVersion !== input.version) fail("CONFLICT", "The usage agreement changed. Reload and review the current version.");
        if (existing.acceptedAgreementVersion === input.version && existing.acceptedAtMs !== null) fail("CONFLICT", "This agreement is already accepted.");
        return { next: { ...existing, acceptedAgreementVersion: input.version, acceptedAtMs: now, updatedAtMs: now, revision: existing.revision + 1 }, actorId: holderUserId, action: "accept_agreement", note: `Holder accepted ${input.version}.` };
      });
      return brandHolderProjection(row, clock());
    },
    async requestRenewal(holderUserId: number, input: { id: string; revision: number; note: string }): Promise<BrandHolderAuthorization> {
      const row = await mutate(input.id, input.revision, async (existing, _tx, now) => {
        sameHolder(existing, holderUserId);
        if (existing.status !== "approved" && existing.status !== "suspended") fail("BAD_REQUEST", "Only approved or suspended permissions may request renewal.");
        const note = brandReasonSchema.parse(input.note);
        if (existing.renewalRequestedAtMs !== null) fail("CONFLICT", "A renewal request is already pending.");
        return { next: { ...existing, renewalRequestedAtMs: now, updatedAtMs: now, revision: existing.revision + 1 }, actorId: holderUserId, action: "request_renewal", note };
      });
      return brandHolderProjection(row, clock());
    },
  };
}

export const brandAuthorizationStore = createBrandAuthorizationStore(drizzlePersistence);
export const getBrandAuthorization = brandAuthorizationStore.getBrandAuthorization;
export const getPublicBrandVerification = brandAuthorizationStore.getPublicBrandVerification;
export const approvedBrandMaterial = brandAuthorizationStore.approvedBrandMaterial;
