/**
 * Tests for the auth.legacyLogin tRPC procedure.
 *
 * Uses the exact same mock pattern as speech.test.ts (proven working).
 * The key: mock "./_core/env" with lowercase `env` key (not ENV) to avoid
 * sdk.ts constructor crash, and mock sdk separately.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// ── Hoisted mocks ────────────────────────────────────────────────────────────

const mockSupabaseSignIn = vi.hoisted(() => vi.fn());
const mockGetUserByEmail = vi.hoisted(() => vi.fn().mockResolvedValue(undefined));
const mockUpsertUser = vi.hoisted(() => vi.fn().mockResolvedValue(undefined));
const mockCreateSessionToken = vi.hoisted(() =>
  vi.fn().mockResolvedValue("mock-session-token")
);

vi.mock("@supabase/supabase-js", () => ({
  createClient: vi.fn(() => ({
    auth: { signInWithPassword: mockSupabaseSignIn },
  })),
}));

// Mock env with lowercase key — matches the pattern in speech.test.ts
vi.mock("./_core/env", () => ({
  env: {
    DATABASE_URL: "mysql://test:test@localhost:3306/test",
    JWT_SECRET: "test-secret-32-chars-long-padding!",
    VITE_APP_ID: "test-app-id",
    OAUTH_SERVER_URL: "https://oauth.test",
    VITE_OAUTH_PORTAL_URL: "https://auth.test",
    OWNER_OPEN_ID: "owner-open-id",
    OWNER_NAME: "Owner",
    BUILT_IN_FORGE_API_URL: "https://forge.test",
    BUILT_IN_FORGE_API_KEY: "forge-key",
    VITE_FRONTEND_FORGE_API_KEY: "frontend-key",
    VITE_FRONTEND_FORGE_API_URL: "https://forge.test",
    VITE_ANALYTICS_ENDPOINT: "",
    VITE_ANALYTICS_WEBSITE_ID: "",
    VITE_APP_LOGO: "",
    VITE_APP_TITLE: "Ability Village",
  },
  // Also export ENV (uppercase) so sdk.ts doesn't crash
  ENV: {
    appId: "test-app-id",
    cookieSecret: "test-secret-32-chars-long-padding!",
    databaseUrl: "mysql://test:test@localhost:3306/test",
    oAuthServerUrl: "https://oauth.test",
    ownerOpenId: "owner-open-id",
    isProduction: false,
    forgeApiUrl: "https://forge.test",
    forgeApiKey: "forge-key",
    supabaseUrl: "https://test.supabase.co",
    supabaseServiceRoleKey: "service-role-key",
  },
}));

vi.mock("./_core/cookies", () => ({
  getSessionCookieOptions: vi.fn().mockReturnValue({
    httpOnly: true,
    path: "/",
    sameSite: "none" as const,
    secure: true,
  }),
}));

vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(undefined),
}));

// Mock db — only the helpers used by legacyLogin
vi.mock("./db", () => ({
  getDb: vi.fn().mockReturnValue(null),
  upsertUser: mockUpsertUser,
  getUserByOpenId: vi.fn().mockResolvedValue(null),
  getUserByEmail: mockGetUserByEmail,
  getAllUsers: vi.fn().mockResolvedValue([]),
  getPracticeSubmissions: vi.fn().mockResolvedValue([]),
  createPracticeSubmission: vi.fn().mockResolvedValue(undefined),
  updateSubmissionStatus: vi.fn().mockResolvedValue(undefined),
  getApprovedListings: vi.fn().mockResolvedValue([]),
  getPublishedBlogPosts: vi.fn().mockResolvedValue([]),
  getSavedListings: vi.fn().mockResolvedValue([]),
  saveListing: vi.fn().mockResolvedValue(undefined),
  removeSavedListing: vi.fn().mockResolvedValue(undefined),
  getBlogPosts: vi.fn().mockResolvedValue([]),
  getBlogPost: vi.fn().mockResolvedValue(null),
  createBlogPost: vi.fn().mockResolvedValue(undefined),
  updateBlogPost: vi.fn().mockResolvedValue(undefined),
  deleteBlogPost: vi.fn().mockResolvedValue(undefined),
  getClaimRequests: vi.fn().mockResolvedValue([]),
  updateClaimStatus: vi.fn().mockResolvedValue(undefined),
  getApprovedClaimByUserId: vi.fn().mockResolvedValue(null),
  getApprovedClaimListingIds: vi.fn().mockResolvedValue([]),
  createNewsletterSubscriber: vi.fn().mockResolvedValue(undefined),
  confirmNewsletterSubscriber: vi.fn().mockResolvedValue(undefined),
  unsubscribeNewsletter: vi.fn().mockResolvedValue(undefined),
  getAllNewsletterSubscribers: vi.fn().mockResolvedValue([]),
  getNewsletterSubscriberCount: vi.fn().mockResolvedValue(0),
}));

// ── Context helpers ──────────────────────────────────────────────────────────

function createAnonContext(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: { cookie: "" } } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
      cookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

// ── Tests ────────────────────────────────────────────────────────────────────

describe("auth.legacyLogin", () => {
  let mockRes: { cookie: ReturnType<typeof vi.fn>; clearCookie: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    vi.clearAllMocks();
    mockGetUserByEmail.mockResolvedValue(undefined);
    mockCreateSessionToken.mockResolvedValue("mock-session-token");
    mockRes = { cookie: vi.fn(), clearCookie: vi.fn() };
  });

  function makeCaller() {
    const ctx: TrpcContext = {
      user: null,
      req: { protocol: "https", headers: { cookie: "" } } as TrpcContext["req"],
      res: mockRes as unknown as TrpcContext["res"],
    };
    return appRouter.createCaller(ctx);
  }

  it("returns success and sets a session cookie for valid credentials", async () => {
    mockSupabaseSignIn.mockResolvedValue({
      data: {
        user: {
          id: "supabase-uuid-123",
          email: "user@example.com",
          user_metadata: { display_name: "Test User" },
        },
      },
      error: null,
    });

    const caller = makeCaller();
    const result = await caller.auth.legacyLogin({
      email: "user@example.com",
      password: "correct-password",
    });

    expect(result.success).toBe(true);
    expect(result.email).toBe("user@example.com");
    expect(result.name).toBe("Test User");

    // Should upsert with snh_ prefixed openId
    expect(mockUpsertUser).toHaveBeenCalledWith(
      expect.objectContaining({
        openId: "snh_supabase-uuid-123",
        email: "user@example.com",
      })
    );

    // Should set the session cookie
    expect(mockRes.cookie).toHaveBeenCalled();
  });

  it("uses existing Ability Village openId when the email already exists in the DB", async () => {
    mockSupabaseSignIn.mockResolvedValue({
      data: {
        user: {
          id: "supabase-uuid-456",
          email: "existing@example.com",
          user_metadata: {},
        },
      },
      error: null,
    });

    mockGetUserByEmail.mockResolvedValue({
      openId: "manus-open-id-existing",
      email: "existing@example.com",
      name: "Existing User",
    });

    const caller = makeCaller();
    const result = await caller.auth.legacyLogin({
      email: "existing@example.com",
      password: "correct-password",
    });

    expect(result.success).toBe(true);

    // Should use the existing Manus openId, not the snh_ one
    expect(mockUpsertUser).toHaveBeenCalledWith(
      expect.objectContaining({
        openId: "manus-open-id-existing",
      })
    );
  });

  it("throws UNAUTHORIZED for invalid credentials", async () => {
    mockSupabaseSignIn.mockResolvedValue({
      data: { user: null },
      error: { message: "Invalid login credentials" },
    });

    const caller = makeCaller();
    await expect(
      caller.auth.legacyLogin({ email: "bad@example.com", password: "wrong" })
    ).rejects.toThrow();

    expect(mockRes.cookie).not.toHaveBeenCalled();
  });

  it("falls back to email prefix as display name when user_metadata is empty", async () => {
    mockSupabaseSignIn.mockResolvedValue({
      data: {
        user: {
          id: "supabase-uuid-789",
          email: "noname@example.com",
          user_metadata: {},
        },
      },
      error: null,
    });

    const caller = makeCaller();
    const result = await caller.auth.legacyLogin({
      email: "noname@example.com",
      password: "correct-password",
    });

    expect(result.name).toBe("noname");
  });
});
