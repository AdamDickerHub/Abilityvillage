import { describe, expect, it, vi } from "vitest";
// Any accidental production DB access is a test failure, not a live connection.
vi.mock("./db", () => ({ getDb: vi.fn(() => { throw new Error("Production DB forbidden in brand tests"); }) }));
import { BRAND_AGREEMENT_VERSION, BRAND_ASSETS, BRAND_HUBS } from "../shared/brandAuthorization";
import type { BrandAuthorizationRow, NewBrandAuthorizationEvent } from "../drizzle/brandAuthorizationSchema";
import type { BrandDraftInput, BrandEvent } from "../shared/brandAuthorization";
import {
  applyBrandAction, brandAuthorizationFromRow, brandPublicProjection, createBrandAuthorizationStore,
  normalizeBrandDraft, type BrandPersistence, type BrandTransaction,
} from "./brandAuthorizationStore";
import { assertBrandMutationOrigin, createBrandAuthorizationRouter } from "./routers/brandAuthorization";
import type { TrpcContext } from "./_core/context";

const NOW = 1796832000000;
const ID = "AVB-12345678-1234-4123-8123-123456789abc";
const ADMIN = { id: 1, role: "admin" };
const HOLDER = 2;
const draft: BrandDraftInput = {
  orgName: "Example community partner", website: "https://example.org/about",
  relationship: "partner", hubId: null, holderUserId: HOLDER, assetKeys: ["logo"],
  domains: ["https://example.org"], scope: "Display in the organization's partner section.",
  expiresAtMs: NOW + 86400000, privateNotes: "Private administrative assessment",
};
function row(overrides: Partial<BrandAuthorizationRow> = {}): BrandAuthorizationRow {
  return {
    ...draft, id: ID, status: "draft", agreementVersion: BRAND_AGREEMENT_VERSION,
    acceptedAgreementVersion: null, acceptedAtMs: null, createdAtMs: NOW - 1000,
    updatedAtMs: NOW - 1000, approvedAtMs: null, approvedByUserId: null,
    revision: 1, renewalRequestedAtMs: null, ...overrides,
  };
}
function active(overrides: Partial<BrandAuthorizationRow> = {}) {
  return row({ status: "approved", acceptedAgreementVersion: BRAND_AGREEMENT_VERSION,
    acceptedAtMs: NOW - 100, approvedAtMs: NOW - 500, approvedByUserId: 1, ...overrides });
}

/** Serializable, copy-on-write fixture with atomic audit rollback; no SQL/network. */
class Fixture implements BrandPersistence {
  rows = new Map<string, BrandAuthorizationRow>();
  history: BrandEvent[] = [];
  accounts = new Set([1, 2, 3]);
  failAudit = false;
  failRead = false;
  locks = 0;
  private queue = Promise.resolve();
  constructor(initial: BrandAuthorizationRow[] = []) {
    for (const record of initial) this.rows.set(record.id, structuredClone(record));
  }
  async read(id: string) {
    if (this.failRead) throw new Error("DB unavailable");
    return structuredClone(this.rows.get(id) ?? null);
  }
  async list(holderUserId?: number) {
    if (this.failRead) throw new Error("DB unavailable");
    return Array.from(this.rows.values()).filter(record => holderUserId === undefined || record.holderUserId === holderUserId)
      .sort((a, b) => b.createdAtMs - a.createdAtMs).map(record => structuredClone(record));
  }
  async events(id: string) { return structuredClone(this.history.filter(event => event.authorizationId === id)); }
  async searchUsers(_query: string) { return Array.from({ length: 30 }, (_, index) => ({ id: index + 1, name: `Registered ${index}`, email: `u${index}@example.org` })); }
  async transaction<T>(work: (tx: BrandTransaction) => Promise<T>): Promise<T> {
    const previous = this.queue;
    let release!: () => void;
    this.queue = new Promise<void>(resolve => { release = resolve; });
    await previous;
    const rows = structuredClone(this.rows);
    const events = structuredClone(this.history);
    try {
      const result = await work({
        lock: async id => { this.locks += 1; return structuredClone(rows.get(id) ?? null); },
        userExists: async id => this.accounts.has(id),
        insert: async record => {
          if (rows.has(record.id)) throw new Error("Duplicate ID");
          rows.set(record.id, structuredClone(record));
        },
        replace: async (record, expectedRevision) => {
          if (rows.get(record.id)?.revision !== expectedRevision) throw new Error("Conditional update conflict");
          rows.set(record.id, structuredClone(record));
        },
        append: async (event: NewBrandAuthorizationEvent) => {
          if (this.failAudit) throw new Error("Audit insert unavailable");
          if (events.some(existing => existing.authorizationId === event.authorizationId && existing.revision === event.revision)) throw new Error("Duplicate audit revision");
          events.push({ ...event, id: events.length + 1, fromStatus: event.fromStatus ?? null } as BrandEvent);
        },
      });
      this.rows = rows;
      this.history = events;
      return result;
    } finally { release(); }
  }
}
function setup(initial: BrandAuthorizationRow[] = []) {
  const fixture = new Fixture(initial);
  const store = createBrandAuthorizationStore(fixture, { now: () => NOW, id: () => ID });
  return { fixture, store };
}
function context(role: "admin" | "user" | "editor" | null, id = HOLDER, headers: Record<string, string | string[]> = {}): TrpcContext {
  return {
    user: role ? { id, role, openId: `fixture-${id}`, name: "Fixture", email: "fixture@example.org", loginMethod: "fixture", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() } : null,
    req: { headers, protocol: "https" } as TrpcContext["req"],
    res: { setHeader: vi.fn() } as unknown as TrpcContext["res"],
  };
}

describe("brand scope validation", () => {
  it("normalizes exact HTTPS origins and a valid existing material", () => {
    const result = normalizeBrandDraft({ ...draft, domains: ["https://EXAMPLE.org/"], orgName: " Example organization " }, NOW);
    expect(result.domains).toEqual(["https://example.org"]);
    expect(result.orgName).toBe("Example organization");
  });
  it.each(["https://*.example.org", "http://example.org", "https://example.org/path", "https://user@example.org", "https://127.0.0.1", "https://localhost", "https://example.org:8443"])("rejects invalid authorized origin %s", origin => {
    expect(() => normalizeBrandDraft({ ...draft, domains: [origin] }, NOW)).toThrow();
  });
  it("rejects duplicates, unapproved website, missing hub, mismatched hub and seal", () => {
    expect(() => normalizeBrandDraft({ ...draft, domains: ["https://EXAMPLE.org", "https://example.org/"] }, NOW)).toThrow();
    expect(() => normalizeBrandDraft({ ...draft, website: "https://another.org" }, NOW)).toThrow();
    expect(() => normalizeBrandDraft({ ...draft, relationship: "hub_leader" }, NOW)).toThrow();
    const hubAsset = BRAND_ASSETS.find(asset => asset.hubId !== null && asset.available)!;
    expect(() => normalizeBrandDraft({ ...draft, hubId: BRAND_HUBS.find(hub => hub.id !== hubAsset.hubId)!.id, assetKeys: [hubAsset.key] }, NOW)).toThrow();
    expect(() => normalizeBrandDraft({ ...draft, assetKeys: ["seal"] }, NOW)).toThrow();
  });
  it("bounds input and enforces future expiry within two years", () => {
    expect(() => normalizeBrandDraft({ ...draft, orgName: "x".repeat(201) }, NOW)).toThrow();
    expect(() => normalizeBrandDraft({ ...draft, privateNotes: "x".repeat(5001) }, NOW)).toThrow();
    expect(() => normalizeBrandDraft({ ...draft, expiresAtMs: NOW }, NOW)).toThrow();
    expect(() => normalizeBrandDraft({ ...draft, expiresAtMs: NOW + 733 * 86400000 }, NOW)).toThrow();
  });
});

describe("brand public and holder projections", () => {
  it("returns null for malformed, unknown and draft IDs", async () => {
    const { store } = setup([row()]);
    expect(await store.getPublicBrandVerification("not-an-id")).toBeNull();
    expect(await store.getPublicBrandVerification("AVB-12345678-1234-4123-8123-123456789abd")).toBeNull();
    expect(await store.getPublicBrandVerification(ID)).toBeNull();
  });
  it("uses an exact public whitelist without account, acceptance or notes", () => {
    const publicRecord = brandPublicProjection(active(), NOW)!;
    expect(Object.keys(publicRecord).sort()).toEqual(["id", "orgName", "website", "relationship", "hubId", "domains", "scope", "expiresAtMs", "approvedAtMs", "updatedAtMs", "effectiveStatus", "checkedAtMs", "assets"].sort());
    expect(JSON.stringify(publicRecord)).not.toContain(draft.privateNotes);
    expect(publicRecord.assets).toEqual([{ key: "logo", label: "Ability Village logo" }]);
  });
  it("requires current agreement version and real nonfuture acceptance timestamp for active", () => {
    expect(brandAuthorizationFromRow(active(), NOW).effectiveStatus).toBe("active");
    expect(brandAuthorizationFromRow(active({ acceptedAtMs: null }), NOW).effectiveStatus).toBe("awaiting_agreement");
    expect(brandAuthorizationFromRow(active({ acceptedAtMs: NOW + 1 }), NOW).effectiveStatus).toBe("awaiting_agreement");
    expect(brandAuthorizationFromRow(active({ acceptedAgreementVersion: "old" }), NOW).effectiveStatus).toBe("awaiting_agreement");
    expect(brandAuthorizationFromRow(active({ expiresAtMs: NOW }), NOW).effectiveStatus).toBe("expired");
  });
  it("holder listing includes only assigned holder rows and removes administrative data", async () => {
    const { store } = setup([active(), active({ id: "AVB-12345678-1234-4123-8123-123456789abd", holderUserId: 3 })]);
    const mine = await store.mine(HOLDER);
    expect(mine).toHaveLength(1);
    expect(mine[0].id).toBe(ID);
    expect(mine[0]).not.toHaveProperty("privateNotes");
    expect(mine[0]).not.toHaveProperty("approvedByUserId");
  });
  it("hosted material is exact-selected, active and available; inactive never serves", async () => {
    const { store, fixture } = setup([active()]);
    expect((await store.approvedBrandMaterial(ID, "logo"))?.asset.key).toBe("logo");
    expect(await store.approvedBrandMaterial(ID, "ollie")).toBeNull();
    expect(await store.approvedBrandMaterial(ID, "seal")).toBeNull();
    for (const record of [row(), active({ approvedAtMs: null }), active({ status: "suspended" }), active({ status: "revoked" }), active({ expiresAtMs: NOW }), active({ acceptedAtMs: null })]) {
      fixture.rows.set(ID, record);
      expect(await store.approvedBrandMaterial(ID, "logo")).toBeNull();
    }
  });
  it("database failures are explicit service unavailable, never empty success", async () => {
    const { fixture, store } = setup([active()]);
    fixture.failRead = true;
    await expect(store.getBrandAuthorization(ID)).rejects.toMatchObject({ code: "SERVICE_UNAVAILABLE" });
    await expect(store.getPublicBrandVerification(ID)).rejects.toMatchObject({ code: "SERVICE_UNAVAILABLE" });
    await expect(store.mine(HOLDER)).rejects.toMatchObject({ code: "SERVICE_UNAVAILABLE" });
    await expect(store.adminList(ADMIN)).rejects.toMatchObject({ code: "SERVICE_UNAVAILABLE" });
  });
});

describe("transactional authorization lifecycle", () => {
  it("creates only a draft and atomically appends actor/revision audit", async () => {
    const { fixture, store } = setup();
    const created = await store.create(ADMIN, draft);
    expect(created.status).toBe("draft");
    expect(created.effectiveStatus).toBe("draft");
    expect(created.id).toBe(ID);
    expect(fixture.history).toMatchObject([{ actorUserId: ADMIN.id, action: "create", fromStatus: null, toStatus: "draft", revision: 1 }]);
  });
  it("rejects an unregistered holder without row or event mutation", async () => {
    const { fixture, store } = setup();
    await expect(store.create(ADMIN, { ...draft, holderUserId: 99 })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(fixture.rows.size).toBe(0);
    expect(fixture.history).toHaveLength(0);
  });
  it("draft updates audit revision; approved/revoked records cannot have scope edited", async () => {
    const { fixture, store } = setup([row()]);
    const updated = await store.updateDraft(ADMIN, { ...draft, orgName: "Updated organization", id: ID, revision: 1 });
    expect(updated.revision).toBe(2);
    expect(fixture.history[0].action).toBe("update_draft");
    fixture.rows.set(ID, active());
    await expect(store.updateDraft(ADMIN, { ...draft, id: ID, revision: 1 })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    fixture.rows.set(ID, active({ status: "revoked" }));
    await expect(store.updateDraft(ADMIN, { ...draft, id: ID, revision: 1 })).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });
  it("approval is explicit, validates scope and does not auto-accept agreement", async () => {
    const { fixture, store } = setup([row()]);
    const approved = await store.action(ADMIN, { id: ID, revision: 1, action: "approve", note: "Reviewed the relationship and exact scope" });
    expect(approved.status).toBe("approved");
    expect(approved.effectiveStatus).toBe("awaiting_agreement");
    expect(approved.approvedByUserId).toBe(ADMIN.id);
    expect(fixture.history[0].actorUserId).toBe(ADMIN.id);
    fixture.rows.set(ID, row({ assetKeys: ["seal"] }));
    await expect(store.action(ADMIN, { id: ID, revision: 1, action: "approve", note: "Reviewed" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });
  it("only the assigned holder may accept, and acceptance is audited", async () => {
    const { fixture, store } = setup([active({ acceptedAtMs: null, acceptedAgreementVersion: null })]);
    await expect(store.acceptAgreement(ADMIN.id, { id: ID, revision: 1, version: BRAND_AGREEMENT_VERSION })).rejects.toMatchObject({ code: "FORBIDDEN" });
    const accepted = await store.acceptAgreement(HOLDER, { id: ID, revision: 1, version: BRAND_AGREEMENT_VERSION });
    expect(accepted.effectiveStatus).toBe("active");
    expect(accepted.acceptedAtMs).toBe(NOW);
    expect(fixture.history[0]).toMatchObject({ actorUserId: HOLDER, action: "accept_agreement", revision: 2 });
  });
  it("cannot accept obsolete, suspended, draft, expired or revoked agreements", async () => {
    const { fixture, store } = setup([active({ acceptedAtMs: null, acceptedAgreementVersion: null })]);
    await expect(store.acceptAgreement(HOLDER, { id: ID, revision: 1, version: "obsolete" })).rejects.toMatchObject({ code: "CONFLICT" });
    for (const record of [row(), active({ status: "suspended" }), active({ status: "revoked" }), active({ expiresAtMs: NOW })]) {
      fixture.rows.set(ID, record);
      await expect(store.acceptAgreement(HOLDER, { id: ID, revision: 1, version: BRAND_AGREEMENT_VERSION })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    }
    expect(fixture.history).toHaveLength(0);
  });
  it("suspends approved only; resumes unexpired suspended only", () => {
    expect(applyBrandAction(active(), { id: ID, revision: 1, action: "suspend", note: "Needs review" }, 1, NOW).status).toBe("suspended");
    expect(() => applyBrandAction(row(), { id: ID, revision: 1, action: "suspend", note: "Needs review" }, 1, NOW)).toThrow();
    expect(applyBrandAction(active({ status: "suspended" }), { id: ID, revision: 1, action: "resume", note: "Resolved" }, 1, NOW).status).toBe("approved");
    expect(() => applyBrandAction(active({ status: "suspended", expiresAtMs: NOW }), { id: ID, revision: 1, action: "resume", note: "Resolved" }, 1, NOW)).toThrow();
  });
  it("renews effectively expired approved/suspended and preserves suspension", () => {
    for (const status of ["approved", "suspended"] as const) {
      const renewed = applyBrandAction(active({ status, expiresAtMs: NOW - 1 }), { id: ID, revision: 1, action: "renew", expiresAtMs: NOW + 86400000, note: "Renewal reviewed" }, 1, NOW);
      expect(renewed.status).toBe(status);
      expect(renewed.expiresAtMs).toBe(NOW + 86400000);
    }
    expect(() => applyBrandAction(active(), { id: ID, revision: 1, action: "renew", expiresAtMs: NOW + 1, note: "Renewal reviewed" }, 1, NOW)).toThrow();
    expect(() => applyBrandAction(row(), { id: ID, revision: 1, action: "renew", expiresAtMs: NOW + 2 * 86400000, note: "Renewal reviewed" }, 1, NOW)).toThrow();
  });
  it("renewal of an old agreement requires new acceptance", () => {
    const renewed = applyBrandAction(active({ agreementVersion: "old", acceptedAgreementVersion: "old" }), { id: ID, revision: 1, action: "renew", expiresAtMs: NOW + 2 * 86400000, note: "New term reviewed" }, 1, NOW);
    expect(renewed.agreementVersion).toBe(BRAND_AGREEMENT_VERSION);
    expect(renewed.acceptedAgreementVersion).toBeNull();
    expect(renewed.acceptedAtMs).toBeNull();
  });
  it("revokes any nonrevoked state, and revoked is terminal for every action", () => {
    for (const status of ["draft", "approved", "suspended"] as const) {
      expect(applyBrandAction(row({ status }), { id: ID, revision: 1, action: "revoke", note: "Permission withdrawn" }, 1, NOW).status).toBe("revoked");
    }
    for (const action of ["approve", "suspend", "resume", "renew", "revoke"] as const) {
      expect(() => applyBrandAction(active({ status: "revoked" }), { id: ID, revision: 1, action, note: "Reviewed" }, 1, NOW)).toThrow();
    }
  });
  it("keeps revoked never-approved drafts private while retaining admin records and audit", async () => {
    const { fixture, store } = setup([row()]);
    const revoked = await store.action(ADMIN, { id: ID, revision: 1, action: "revoke", note: "Withdrawn before approval" });
    expect(revoked.status).toBe("revoked");
    expect(revoked.approvedAtMs).toBeNull();
    expect(await store.getPublicBrandVerification(ID)).toBeNull();
    const publicCaller = createBrandAuthorizationRouter(store).createCaller(context(null));
    expect(await publicCaller.publicVerification({ id: ID })).toBeNull();
    expect((await store.adminDetail(ADMIN, ID)).authorization.orgName).toBe(draft.orgName);
    expect(fixture.history).toMatchObject([{ action: "revoke", fromStatus: "draft", toStatus: "revoked", revision: 2 }]);
  });
  it("keeps previously approved revoked relationships publicly verifiable without display permission", async () => {
    const { store } = setup([active()]);
    await store.action(ADMIN, { id: ID, revision: 1, action: "revoke", note: "Approved relationship ended" });
    expect(await store.getPublicBrandVerification(ID)).toMatchObject({ id: ID, orgName: draft.orgName, effectiveStatus: "revoked", approvedAtMs: NOW - 500 });
    expect(await store.approvedBrandMaterial(ID, "logo")).toBeNull();
  });
  it("requires a reason for every administrative action and bounds reason length", () => {
    for (const note of ["", "   ", "x".repeat(1001)]) {
      expect(() => applyBrandAction(active(), { id: ID, revision: 1, action: "revoke", note }, 1, NOW)).toThrow();
    }
  });
  it("holder renewal request records pending only; admin renewal clears pending", async () => {
    const { fixture, store } = setup([active({ status: "suspended", expiresAtMs: NOW - 1 })]);
    const requested = await store.requestRenewal(HOLDER, { id: ID, revision: 1, note: "Please review another term" });
    expect(requested.status).toBe("suspended");
    expect(requested.expiresAtMs).toBe(NOW - 1);
    expect(requested.renewalRequestedAtMs).toBe(NOW);
    expect(fixture.history[0].action).toBe("request_renewal");
    const renewed = await store.action(ADMIN, { id: ID, revision: 2, action: "renew", expiresAtMs: NOW + 86400000, note: "Term approved" });
    expect(renewed.status).toBe("suspended");
    expect(renewed.renewalRequestedAtMs).toBeNull();
  });
  it("renewal requests cannot cross holders, duplicate pending, or change draft/revoked", async () => {
    const { fixture, store } = setup([active()]);
    await expect(store.requestRenewal(3, { id: ID, revision: 1, note: "Request" })).rejects.toMatchObject({ code: "FORBIDDEN" });
    fixture.rows.set(ID, active({ renewalRequestedAtMs: NOW - 1 }));
    await expect(store.requestRenewal(HOLDER, { id: ID, revision: 1, note: "Request" })).rejects.toMatchObject({ code: "CONFLICT" });
    for (const record of [row(), active({ status: "revoked" })]) {
      fixture.rows.set(ID, record);
      await expect(store.requestRenewal(HOLDER, { id: ID, revision: 1, note: "Request" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    }
  });
  it("rolls back both row and audit when audit insertion fails", async () => {
    const { fixture, store } = setup([row()]);
    fixture.failAudit = true;
    await expect(store.action(ADMIN, { id: ID, revision: 1, action: "approve", note: "Reviewed" })).rejects.toMatchObject({ code: "SERVICE_UNAVAILABLE" });
    expect(fixture.rows.get(ID)?.status).toBe("draft");
    expect(fixture.rows.get(ID)?.revision).toBe(1);
    expect(fixture.history).toHaveLength(0);
    const empty = setup();
    empty.fixture.failAudit = true;
    await expect(empty.store.create(ADMIN, draft)).rejects.toMatchObject({ code: "SERVICE_UNAVAILABLE" });
    expect(empty.fixture.rows.size).toBe(0);
  });
  it("locks concurrent changes and rejects stale revocation instead of losing approval", async () => {
    const { fixture, store } = setup([row()]);
    const results = await Promise.allSettled([
      store.action(ADMIN, { id: ID, revision: 1, action: "approve", note: "Reviewed" }),
      store.action(ADMIN, { id: ID, revision: 1, action: "revoke", note: "Withdrawn" }),
    ]);
    expect(results[0].status).toBe("fulfilled");
    expect(results[1]).toMatchObject({ status: "rejected", reason: { code: "CONFLICT" } });
    expect(fixture.locks).toBe(2);
    expect(fixture.history).toHaveLength(1);
    expect(fixture.rows.get(ID)?.revision).toBe(2);
    const revoked = await store.action(ADMIN, { id: ID, revision: 2, action: "revoke", note: "Withdrawn after refreshed review" });
    expect(revoked.status).toBe("revoked");
    expect(fixture.history).toHaveLength(2);
  });
  it("admin lists are newest200 and user search max20", async () => {
    const records = Array.from({ length: 205 }, (_, index) => row({ id: `fixture-${index}`, createdAtMs: NOW + index }));
    const { store } = setup(records);
    const listed = await store.adminList(ADMIN);
    expect(listed).toHaveLength(200);
    expect(listed[0].id).toBe("fixture-204");
    expect(await store.adminUsers(ADMIN, "registered")).toHaveLength(20);
  });
});

describe("brand RPC access and CSRF", () => {
  it.each([null, "user", "editor"] as const)("rejects admin APIs for %s", async role => {
    const { store } = setup([active()]);
    const caller = createBrandAuthorizationRouter(store).createCaller(context(role));
    await expect(caller.adminList()).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.adminDetail({ id: ID })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.adminUsers({ query: "registered" })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.create(draft)).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
  it("requires real login for holder APIs and has no agent/backdoor role", async () => {
    const { store } = setup([active()]);
    const caller = createBrandAuthorizationRouter(store).createCaller(context(null));
    await expect(caller.mine()).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    await expect(caller.requestRenewal({ id: ID, revision: 1, note: "Please review" })).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    await expect(store.create({ id: 99, role: "agent" }, draft)).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(store.create({ id: 99, role: "owner" }, draft)).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
  it("public and protected query and mutation responses are noncacheable", async () => {
    const { store } = setup([active()]);
    const ctx = context("admin", ADMIN.id);
    const caller = createBrandAuthorizationRouter(store).createCaller(ctx);
    await caller.publicVerification({ id: ID });
    expect(ctx.res.setHeader).toHaveBeenCalledWith("Cache-Control", "no-store, max-age=0");
    await caller.adminList();
    await caller.mine();
    await caller.action({ id: ID, revision: 1, action: "suspend", note: "Review required" });
    expect(ctx.res.setHeader).toHaveBeenCalledWith("Cache-Control", "private, no-store, max-age=0");
  });
  it("returns null for any malformed public ID without leaking draft scope", async () => {
    const { store } = setup([row()]);
    const caller = createBrandAuthorizationRouter(store).createCaller(context(null));
    expect(await caller.publicVerification({ id: "x".repeat(100) })).toBeNull();
    await expect(caller.publicVerification({ id: "x".repeat(101) })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(await caller.publicVerification({ id: ID })).toBeNull();
  });
  it("accepts only exact fixed origins or explicitly configured HTTPS preview origins", () => {
    expect(() => assertBrandMutationOrigin({ headers: { origin: "https://abilityvillage.com", "sec-fetch-site": "same-origin" } })).not.toThrow();
    expect(() => assertBrandMutationOrigin({ headers: { origin: "https://www.abilityvillage.com" } })).not.toThrow();
    expect(() => assertBrandMutationOrigin({ headers: { origin: "https://preview.manus.computer" } }, "https://preview.manus.computer")).not.toThrow();
    expect(() => assertBrandMutationOrigin({ headers: {} })).not.toThrow();
    for (const origin of ["https://evil.example", "https://abilityvillage.com.evil.example", "https://abilityvillage.com/", "null", "http://localhost:3000"]) {
      expect(() => assertBrandMutationOrigin({ headers: { origin, host: new URL(origin === "null" ? "https://evil.example" : origin).host, "x-forwarded-host": "abilityvillage.com", "x-forwarded-proto": "https" } })).toThrow();
    }
    expect(() => assertBrandMutationOrigin({ headers: { origin: "http://evil.example" } }, "http://evil.example")).toThrow();
  });
  it("rejects cross-site fetches and repeated origins even with allowed origin", () => {
    expect(() => assertBrandMutationOrigin({ headers: { origin: "https://abilityvillage.com", "sec-fetch-site": "cross-site" } })).toThrow();
    // Deliberately invalid transport input; keep its runtime array intact.
    expect(() => assertBrandMutationOrigin({ headers: { origin: ["https://abilityvillage.com", "https://evil.example"] } as unknown as TrpcContext["req"]["headers"] })).toThrow();
  });
  it("checks CSRF on admin and holder mutations before writing", async () => {
    const { fixture, store } = setup([active()]);
    const router = createBrandAuthorizationRouter(store);
    const headers = { origin: "https://evil.example", host: "evil.example" };
    const administrator = router.createCaller(context("admin", ADMIN.id, headers));
    const holder = router.createCaller(context("user", HOLDER, headers));
    await expect(administrator.action({ id: ID, revision: 1, action: "revoke", note: "Withdraw" })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(holder.requestRenewal({ id: ID, revision: 1, note: "Renew" })).rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(fixture.history).toHaveLength(0);
    expect(fixture.rows.get(ID)?.status).toBe("approved");
  });
  it("admin holder calls still cannot accept for another holder", async () => {
    const { fixture, store } = setup([active({ acceptedAtMs: null, acceptedAgreementVersion: null })]);
    const caller = createBrandAuthorizationRouter(store).createCaller(context("admin", ADMIN.id));
    await expect(caller.acceptAgreement({ id: ID, revision: 1, version: BRAND_AGREEMENT_VERSION })).rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(fixture.history).toHaveLength(0);
  });
  it("rejects undeclared fields, oversized arrays and revision-less mutations", async () => {
    const { store } = setup([active()]);
    const caller = createBrandAuthorizationRouter(store).createCaller(context("admin", ADMIN.id));
    await expect(caller.create({ ...draft, status: "approved" } as never)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(caller.create({ ...draft, domains: Array.from({ length: 11 }, (_, index) => `https://d${index}.org`) })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(caller.action({ id: ID, action: "revoke", note: "Withdraw" } as never)).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });
});
