import { beforeEach, describe, expect, it, vi } from "vitest";
import { MySqlDialect } from "drizzle-orm/mysql-core";
import type { TrpcContext } from "./_core/context";

const mocks = vi.hoisted(() => ({
  env: { cookieSecret: "test-only-story-studio-secret" },
  insert: vi.fn(), countEmail: vi.fn(), list: vi.fn(), getMedia: vi.fn(),
  review: vi.fn(), withdraw: vi.fn(), adminWithdraw: vi.fn(),
  put: vi.fn(), sign: vi.fn(), getDb: vi.fn(),
}));
vi.mock("./_core/env", () => ({ ENV: mocks.env }));
vi.mock("./db", () => ({ getDb: mocks.getDb }));
vi.mock("./storage", () => ({ storagePut: mocks.put, storageGetSignedUrl: mocks.sign }));
vi.mock("./storyStudioDb", () => ({
  insertStoryStudioSubmission: mocks.insert,
  countRecentStoryStudioEmail: mocks.countEmail,
  listStoryStudioSubmissions: mocks.list,
  getStoryStudioMediaRecord: mocks.getMedia,
  reviewStoryStudioSubmission: mocks.review,
  withdrawStoryStudioSubmission: mocks.withdraw,
  adminWithdrawStoryStudioSubmission: mocks.adminWithdraw,
}));
import { storyStudioRouter } from "./routers/storyStudio";
import {
  MAX_STORY_MEDIA_BYTES, MAX_STORY_CIPHERTEXT_BYTES, STORY_STUDIO_CONSENT_VERSION,
  createStoryStudioRateLimiter, decryptStoryMedia, encryptStoryMedia,
  hashWithdrawalCode, issueWithdrawalCapability, normalizeStoryTopic,
  readStoryCiphertext, storyStudioSubmitInput, validateStoryMedia,
} from "./storyStudioSecurity";

const id = "672d523a-41ba-44af-8a15-9985c320254b";
const text = "A personal story about belonging and finding community together. ".repeat(2);
const webm = Buffer.from([0x1a, 0x45, 0xdf, 0xa3, 0, 0, 1, 2, 3, 4]);
let ipCounter = 0;
function context(role: "user" | "author" | "editor" | "admin" | null = null, ip?: string): TrpcContext {
  return {
    user: role ? { id: 81, role, openId: "studio-test", name: "Test", email: "admin@example.test", loginMethod: "test", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() } : null,
    req: { ip: ip ?? `test-ip-${++ipCounter}`, headers: { "x-forwarded-for": "ignored" } } as unknown as TrpcContext["req"],
    res: { setHeader: vi.fn() } as unknown as TrpcContext["res"],
  };
}
function input(overrides: Record<string, unknown> = {}) {
  return {
    title: "A story of belonging", content: text, format: "text" as const,
    displayName: "Test", identityPreference: "first_name" as const, contactEmail: " Writer@Example.test ",
    topic: "/history", consideration: false,
    adultConfirmed: true as const, reviewConsent: true as const, ownStoryConfirmed: true as const,
    reviewedStory: true as const, websiteConfirm: "", ...overrides,
  };
}
function caller(role: "user" | "author" | "editor" | "admin" | null = null, ip?: string) {
  return storyStudioRouter.createCaller(context(role, ip));
}
function audioInput() { return input({ format: "audio", content: null, media: { base64: webm.toString("base64"), mime: "audio/webm" } }); }

beforeEach(() => {
  vi.clearAllMocks();
  vi.unstubAllGlobals();
  mocks.env.cookieSecret = "test-only-story-studio-secret";
  mocks.insert.mockResolvedValue(undefined);
  mocks.countEmail.mockResolvedValue(0);
  mocks.list.mockResolvedValue([]);
  mocks.getMedia.mockResolvedValue(null);
  mocks.review.mockResolvedValue(true);
  mocks.withdraw.mockResolvedValue(undefined);
  mocks.adminWithdraw.mockResolvedValue(undefined);
  mocks.put.mockImplementation(async (key: string) => ({ key, url: "must-not-return-this-url" }));
  mocks.sign.mockResolvedValue("https://example.test/server-only-signed-ciphertext");
});

describe("Story Studio strict private intake", () => {
  it("persists text privately, normalizes email/topic and issues a one-time random capability", async () => {
    const result = await caller().submit(input());
    expect(result).toMatchObject({ success: true, receipt: { id: expect.any(String), withdrawalCode: expect.any(String) } });
    expect(Object.keys(result)).toEqual(["success", "receipt"]);
    expect(Object.keys(result.receipt!)).toEqual(["id", "withdrawalCode"]);
    const saved = mocks.insert.mock.calls[0][0];
    expect(saved).toMatchObject({ contactEmail: "writer@example.test", topic: "history", consideration: false,
      adultConfirmed: true, reviewConsent: true, ownStoryConfirmed: true, reviewedStory: true,
      consentVersion: STORY_STUDIO_CONSENT_VERSION, status: "received", mediaKey: null, wrappedMediaKey: null });
    expect(saved.withdrawalHash).toBe(hashWithdrawalCode(result.receipt!.withdrawalCode));
    expect(result.receipt!.withdrawalCode).toHaveLength(43);
    expect(saved).not.toHaveProperty("withdrawalCode");
    expect(saved).not.toHaveProperty("publicationConsent");
    expect(saved).not.toHaveProperty("websiteConfirm");
    expect(saved.createdAtMs).toBeGreaterThan(1_700_000_000_000);
    expect(saved.updatedAtMs).toBe(saved.createdAtMs);
    expect(mocks.put).not.toHaveBeenCalled();
    expect(mocks.getDb).not.toHaveBeenCalled();
  });
  it("overrides any anonymous display name before persistence", async () => {
    await caller().submit(input({ identityPreference: "anonymous", displayName: "Do not persist this" }));
    expect(mocks.insert.mock.calls[0][0].displayName).toBe("Anonymous");
  });
  it.each(["adultConfirmed", "reviewConsent", "ownStoryConfirmed", "reviewedStory"])("requires %s=true", async field => {
    await expect(caller().submit(input({ [field]: false }) as any)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    const value = input(); delete (value as any)[field];
    await expect(caller().submit(value as any)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(mocks.insert).not.toHaveBeenCalled();
  });
  it.each([
    { status: "published" }, { withdrawalHash: "a".repeat(64) }, { mediaKey: "public/path" },
    { role: "admin" }, { publicationConsent: true }, { wrappedMediaKey: "injected" },
    { title: "ab" }, { title: "x".repeat(161) }, { content: "short" },
    { content: "x".repeat(12_001) }, { displayName: "x".repeat(81) },
    { format: "photo" }, { topic: "/not-a-hub" }, { contactEmail: "invalid" },
    { contactEmail: null }, { contactEmail: "" }, { contactEmail: undefined },
  ])("rejects injected or invalid fields %#", async value => {
    await expect(caller().submit(input(value) as any)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(mocks.insert).not.toHaveBeenCalled(); expect(mocks.put).not.toHaveBeenCalled();
  });
  it("defaults consideration false and permits an anonymous empty display name", () => {
    const value = input({ identityPreference: "anonymous", displayName: "" });
    delete (value as any).consideration;
    expect(storyStudioSubmitInput.parse(value).consideration).toBe(false);
  });
  it("allows every canonical public hub topic including New Roots", () => {
    expect(normalizeStoryTopic("/new-roots")).toBe("new-roots");
    expect(normalizeStoryTopic("/veterans")).toBe("veterans");
    expect(normalizeStoryTopic("History Resource Hub")).toBe("history");
    expect(normalizeStoryTopic("general")).toBe("general");
  });
  it("honeypot returns an empty receipt with no database, upload or secret requirement", async () => {
    mocks.env.cookieSecret = "";
    expect(await caller().submit(input({ websiteConfirm: "bot-value" }))).toEqual({ success: true, receipt: null });
    expect(mocks.insert).not.toHaveBeenCalled(); expect(mocks.countEmail).not.toHaveBeenCalled();
    expect(mocks.put).not.toHaveBeenCalled(); expect(mocks.getDb).not.toHaveBeenCalled();
  });
  it("fails closed when the secret is missing", async () => {
    mocks.env.cookieSecret = "";
    await expect(caller().submit(input())).rejects.toMatchObject({ code: "INTERNAL_SERVER_ERROR" });
    expect(mocks.insert).not.toHaveBeenCalled();
  });
  it("limits the same req.ip to three attempts independent of forwarded headers", async () => {
    const c = caller(null, "rate-test");
    for (let i = 0; i < 3; i++) await c.submit(input());
    await expect(c.submit(input())).rejects.toMatchObject({ code: "TOO_MANY_REQUESTS" });
    expect(mocks.insert).toHaveBeenCalledTimes(3);
  });
  it("blocks the optional email burst limit before storage", async () => {
    mocks.countEmail.mockResolvedValue(5);
    await expect(caller().submit(audioInput() as any)).rejects.toMatchObject({ code: "TOO_MANY_REQUESTS" });
    expect(mocks.countEmail).toHaveBeenCalledWith("writer@example.test", expect.any(Number));
    expect(mocks.put).not.toHaveBeenCalled();
  });
  it("sanitizes storage/database exceptions without echoing content or credentials", async () => {
    mocks.insert.mockRejectedValue(new Error("do-not-echo-contact-or-secret"));
    try { await caller().submit(input()); throw new Error("expected failure"); }
    catch (error: any) {
      expect(error.code).toBe("INTERNAL_SERVER_ERROR");
      expect(error.message).toBe("Story Studio is temporarily unavailable.");
      expect(JSON.stringify(error)).not.toContain("do-not-echo");
    }
  });
});

describe("Media validation and private storage", () => {
  it("requires media for recordings and rejects media on text", async () => {
    await expect(caller().submit(input({ format: "audio" }) as any)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(caller().submit(input({ media: { base64: webm.toString("base64"), mime: "audio/webm" } }) as any)).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });
  it("stores only authenticated ciphertext and a wrapped key, never a plaintext URL", async () => {
    const result = await caller().submit(audioInput() as any);
    const [key, ciphertext, contentType] = mocks.put.mock.calls[0];
    expect(key).toMatch(/^private-story-studio\/[0-9a-f-]+\.bin$/);
    expect(contentType).toBe("application/octet-stream");
    expect(ciphertext.equals(webm)).toBe(false);
    const saved = mocks.insert.mock.calls[0][0];
    expect(saved.mediaKey).toBe(key); expect(saved.mediaBytes).toBe(webm.length);
    expect(decryptStoryMedia(ciphertext, saved.wrappedMediaKey, saved.id, mocks.env.cookieSecret)).toEqual(webm);
    expect(JSON.stringify(result)).not.toContain("private-story-studio");
    expect(JSON.stringify(result)).not.toContain("must-not-return");
    expect(result).not.toHaveProperty("wrappedMediaKey");
  });
  it.each([
    ["audio", "audio/wav", Buffer.from("RIFF1234WAVEpayload")],
    ["audio", "audio/ogg", Buffer.from("OggSpayload")],
    ["audio", "audio/mpeg", Buffer.from("ID3payload")],
    ["audio", "audio/mpeg", Buffer.from([0xff, 0xfb, 0x90, 0x00])],
    ["audio", "audio/webm", webm],
    ["video", "video/webm", webm],
    ["video", "video/mp4", Buffer.from("0000ftypisom")],
    ["audio", "audio/mp4", Buffer.from("0000ftypisom")],
    ["video", "video/quicktime", Buffer.from("0000ftypqt  ")],
  ])("accepts supported matching %s %s headers", (format, mime, bytes) => {
    expect(validateStoryMedia(format as "audio" | "video", (bytes as Buffer).toString("base64"), mime as string).bytes).toEqual(bytes);
  });
  it.each([
    ["audio", "audio/wav", webm.toString("base64")],
    ["video", "video/webm", Buffer.from("<svg>not video</svg>").toString("base64")],
    ["audio", "image/png", webm.toString("base64")],
    ["video", "audio/webm", webm.toString("base64")],
    ["audio", "audio/webm", "data:audio/webm;base64,GkXfow=="],
    ["audio", "audio/webm", "GkXfow==\n"],
    ["audio", "audio/webm", "%%%%"],
  ])("rejects wrong MIME, magic or malformed base64 %#", (format, mime, base64) => {
    expect(() => validateStoryMedia(format as any, base64, mime)).toThrow();
  });
  it("rejects actual media bytes above 25 MiB before storage", async () => {
    const oversized = Buffer.alloc(MAX_STORY_MEDIA_BYTES + 1); webm.copy(oversized);
    await expect(caller().submit(input({ format: "audio", media: { base64: oversized.toString("base64"), mime: "audio/webm" } }) as any)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(mocks.put).not.toHaveBeenCalled(); expect(mocks.insert).not.toHaveBeenCalled();
  });
  it("roundtrips with fresh per-object keys and rejects ciphertext/key/context/secret tampering", () => {
    const a = encryptStoryMedia(webm, id, "secret-one");
    const b = encryptStoryMedia(webm, id, "secret-one");
    expect(a.ciphertext.equals(b.ciphertext)).toBe(false);
    expect(a.wrappedMediaKey).not.toBe(b.wrappedMediaKey);
    expect(decryptStoryMedia(a.ciphertext, a.wrappedMediaKey, id, "secret-one")).toEqual(webm);
    const tampered = Buffer.from(a.ciphertext); tampered[tampered.length - 1] ^= 1;
    expect(() => decryptStoryMedia(tampered, a.wrappedMediaKey, id, "secret-one")).toThrow();
    expect(() => decryptStoryMedia(a.ciphertext, b.wrappedMediaKey, id, "secret-one")).toThrow();
    expect(() => decryptStoryMedia(a.ciphertext, a.wrappedMediaKey, "different-id", "secret-one")).toThrow();
    expect(() => decryptStoryMedia(a.ciphertext, a.wrappedMediaKey, id, "rotated-secret")).toThrow();
    expect(() => encryptStoryMedia(webm, id, "")).toThrow();
  });
  it("validates the full permitted 25 MiB without recursive-regex failure", () => {
    const maximum = Buffer.alloc(MAX_STORY_MEDIA_BYTES); webm.copy(maximum);
    expect(validateStoryMedia("audio", maximum.toString("base64"), "audio/webm").bytes.length).toBe(MAX_STORY_MEDIA_BYTES);
  });
  it("bounds ciphertext downloads by declared and streamed lengths", async () => {
    await expect(readStoryCiphertext(new Response(webm, { headers: { "content-length": String(MAX_STORY_CIPHERTEXT_BYTES + 1) } }))).rejects.toThrow();
    const oversized = new ReadableStream({ start(controller) { controller.enqueue(new Uint8Array(MAX_STORY_CIPHERTEXT_BYTES + 1)); controller.close(); } });
    await expect(readStoryCiphertext(new Response(oversized))).rejects.toThrow();
  });
});

describe("Admin-only review, explicit media access and public withdrawal", () => {
  it.each([null, "user", "author", "editor"] as const)("blocks all admin operations for %s before private access", async role => {
    const c = caller(role);
    await expect(c.adminList()).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(c.getMedia({ id })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(c.review({ id, status: "declined", adminNotes: "A valid private review note" })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(c.adminWithdraw({ id, confirm: true })).rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(mocks.list).not.toHaveBeenCalled(); expect(mocks.getMedia).not.toHaveBeenCalled();
    expect(mocks.review).not.toHaveBeenCalled(); expect(mocks.adminWithdraw).not.toHaveBeenCalled();
  });
  it("only exposes the six scoped procedures and no public read or publish capability", () => {
    expect(Object.keys(storyStudioRouter._def.procedures).sort()).toEqual(["adminList", "adminWithdraw", "getMedia", "review", "submit", "withdraw"].sort());
    expect(storyStudioRouter._def.procedures.getMedia._def.type).toBe("mutation");
  });
  it("returns plaintext media only on explicit admin request, rechecks withdrawal and does not return URLs or keys", async () => {
    const encrypted = encryptStoryMedia(webm, id, mocks.env.cookieSecret);
    mocks.getMedia.mockResolvedValue({ id, status: "received", mediaKey: "private-story-studio/test.bin", wrappedMediaKey: encrypted.wrappedMediaKey, mediaMime: "audio/webm", mediaBytes: webm.length });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(encrypted.ciphertext)));
    const ctx = context("admin");
    const result = await storyStudioRouter.createCaller(ctx).getMedia({ id });
    expect(result).toEqual({ base64: webm.toString("base64"), mime: "audio/webm" });
    expect(mocks.getMedia).toHaveBeenCalledTimes(2);
    expect(ctx.res.setHeader).toHaveBeenCalledWith("Cache-Control", "no-store, private");
    expect(Object.keys(result).sort()).toEqual(["base64", "mime"]);
  });
  it("blocks media when a withdrawal happens during download", async () => {
    const encrypted = encryptStoryMedia(webm, id, mocks.env.cookieSecret);
    mocks.getMedia.mockResolvedValueOnce({ id, status: "received", mediaKey: "private/test", wrappedMediaKey: encrypted.wrappedMediaKey, mediaMime: "audio/webm", mediaBytes: webm.length }).mockResolvedValueOnce({ id, status: "withdrawn" });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(encrypted.ciphertext)));
    await expect(caller("admin").getMedia({ id })).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
  it("blocks withdrawn/missing media before signing", async () => {
    mocks.getMedia.mockResolvedValue({ id, status: "withdrawn", mediaKey: "do-not-sign" });
    await expect(caller("admin").getMedia({ id })).rejects.toMatchObject({ code: "NOT_FOUND" });
    expect(mocks.sign).not.toHaveBeenCalled();
  });
  it("records a private review with admin and millisecond timestamp, never publishes", async () => {
    expect(await caller("admin").review({ id, status: "ready_for_contact", adminNotes: "  Valid private decision note  " })).toEqual({ success: true, status: "ready_for_contact" });
    expect(mocks.review).toHaveBeenCalledWith(id, "ready_for_contact", "Valid private decision note", 81, expect.any(Number));
    await expect(caller("admin").review({ id, status: "published", adminNotes: "Valid private decision note" } as any)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(caller("admin").review({ id, status: "declined", adminNotes: "short" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    mocks.review.mockResolvedValue(false);
    await expect(caller("admin").review({ id, status: "declined", adminNotes: "Valid private decision note" })).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
  it("withdrawal hashes capabilities and returns one generic response regardless of matching record", async () => {
    const code = issueWithdrawalCapability().withdrawalCode;
    expect(await caller().withdraw({ id, withdrawalCode: code })).toEqual({ success: true });
    expect(mocks.withdraw).toHaveBeenCalledWith(id, hashWithdrawalCode(code), expect.any(Number));
    expect(await caller().withdraw({ id, withdrawalCode: "a".repeat(43) })).toEqual({ success: true });
    await expect(caller().withdraw({ id, withdrawalCode: "short" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(caller().withdraw({ id, withdrawalCode: code, role: "admin" } as any)).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });
  it("requires explicit admin withdrawal confirmation", async () => {
    await expect(caller("admin").adminWithdraw({ id, confirm: false } as any)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(mocks.adminWithdraw).not.toHaveBeenCalled();
    expect(await caller("admin").adminWithdraw({ id, confirm: true })).toEqual({ success: true });
    expect(mocks.adminWithdraw).toHaveBeenCalledWith(id, expect.any(Number));
  });
});

describe("Pure bounded rate limits", () => {
  it("expires windows and fails closed at capacity rather than evicting a live limiter", () => {
    const limiter = createStoryStudioRateLimiter(1);
    for (let i = 0; i < 3; i++) limiter.consume("test-ip", "secret", 1000);
    expect(() => limiter.consume("test-ip", "secret", 1001)).toThrow();
    expect(() => limiter.consume("other-ip", "secret", 1001)).toThrow();
    expect(() => limiter.consume("other-ip", "secret", 901000)).not.toThrow();
    expect(() => limiter.consume("other-ip", "", 901000)).toThrow();
  });
});

describe("Scoped DB helpers using a fake getDb only", () => {
  const dialect = new MySqlDialect();
  it("explicitly projects safe admin DTO fields and caps newest-first list at 100", async () => {
    const dbModule = await vi.importActual<typeof import("./storyStudioDb")>("./storyStudioDb");
    const limit = vi.fn().mockResolvedValue([]);
    const orderBy = vi.fn().mockReturnValue({ limit });
    const from = vi.fn().mockReturnValue({ orderBy });
    const select = vi.fn().mockReturnValue({ from });
    mocks.getDb.mockResolvedValue({ select });
    await dbModule.listStoryStudioSubmissions();
    const projection = select.mock.calls[0][0];
    expect(projection).not.toHaveProperty("mediaKey");
    expect(projection).not.toHaveProperty("wrappedMediaKey");
    expect(projection).not.toHaveProperty("withdrawalHash");
    expect(projection).toHaveProperty("content");
    expect(limit).toHaveBeenCalledWith(100);
    expect(dialect.sqlToQuery(orderBy.mock.calls[0][0]).sql).toContain("desc");
  });
  it("withdrawal is one atomic hash-qualified mutation and shreds all personal/key material", async () => {
    const dbModule = await vi.importActual<typeof import("./storyStudioDb")>("./storyStudioDb");
    const where = vi.fn().mockResolvedValue([{ affectedRows: 1 }]);
    const set = vi.fn().mockReturnValue({ where });
    mocks.getDb.mockResolvedValue({ update: vi.fn().mockReturnValue({ set }) });
    await dbModule.withdrawStoryStudioSubmission(id, "a".repeat(64), 123456);
    const values = set.mock.calls[0][0];
    expect(values).toMatchObject({ status: "withdrawn", title: "", content: null, displayName: null, contactEmail: null,
      mediaKey: null, wrappedMediaKey: null, adminNotes: null, mediaMime: null, mediaBytes: null,
      identityPreference: null, format: null, topic: null, reviewedByUserId: null, updatedAtMs: 123456 });
    expect(values.withdrawalHash).toHaveLength(64); expect(values.withdrawalHash).not.toBe("a".repeat(64));
    expect(values).not.toHaveProperty("createdAtMs");
    const query = dialect.sqlToQuery(where.mock.calls[0][0]);
    expect(query.sql).toContain("withdrawal_hash"); expect(query.sql).toContain("status");
    expect(query.params).toEqual([id, "a".repeat(64), "withdrawn"]);
  });
  it("review cannot revive withdrawn rows and records attribution atomically", async () => {
    const dbModule = await vi.importActual<typeof import("./storyStudioDb")>("./storyStudioDb");
    const where = vi.fn().mockResolvedValue([{ affectedRows: 0 }]);
    const set = vi.fn().mockReturnValue({ where });
    mocks.getDb.mockResolvedValue({ update: vi.fn().mockReturnValue({ set }) });
    expect(await dbModule.reviewStoryStudioSubmission(id, "declined", "Review decision note", 81, 123456)).toBe(false);
    expect(set.mock.calls[0][0]).toMatchObject({ reviewedByUserId: 81, reviewedAtMs: 123456, updatedAtMs: 123456 });
    const query = dialect.sqlToQuery(where.mock.calls[0][0]);
    expect(query.sql).toContain("<>"); expect(query.params).toEqual([id, "withdrawn"]);
  });
  it("requires consideration in the same atomic update for ready_for_contact", async () => {
    const dbModule = await vi.importActual<typeof import("./storyStudioDb")>("./storyStudioDb");
    const where = vi.fn().mockResolvedValue([{ affectedRows: 0 }]);
    const set = vi.fn().mockReturnValue({ where });
    mocks.getDb.mockResolvedValue({ update: vi.fn().mockReturnValue({ set }) });
    expect(await dbModule.reviewStoryStudioSubmission(id, "ready_for_contact", "Separate permission conversation", 81, 123456)).toBe(false);
    const query = dialect.sqlToQuery(where.mock.calls[0][0]);
    expect(query.sql).toContain("consideration"); expect(query.params).toEqual([id, "withdrawn", true]);
  });
});
