/**
 * Speech Progress Tracker — tRPC router tests
 *
 * Tests cover the core procedures:
 * - createPerson / getPerson
 * - startSession / completeSession
 * - recordAttempt / confirmAttempt
 * - addPersonalWord / getPersonalWords
 * - generateTargets / acceptTarget / getPracticeTargets
 * - getProgressDashboard
 * - getExportData
 *
 * All tests use an in-memory mock db (no real DB connection needed).
 */

import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// ── helpers ──────────────────────────────────────────────────────────────────

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user-open-id",
    email: "test@example.com",
    name: "Test Caregiver",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
      cookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

function createAnonContext(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
      cookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

// ── mock the DB so tests don't need a real database ──────────────────────────

// vi.mock is hoisted to the top of the file, so we use vi.hoisted to
// define the mock before the import is resolved.
const { mockDb } = vi.hoisted(() => {
  // Drizzle mysql2 insert returns a Promise that resolves to [ResultSetHeader, ...]
  // where ResultSetHeader has { insertId, affectedRows, ... }
  // The speech router does: const [result] = await db.insert(...).values(...)
  // So we need the promise to resolve to an array-like with [{ insertId: N }]
  const makeInsert = (insertId = 42) => ({
    values: vi.fn().mockResolvedValue([{ insertId, affectedRows: 1 }]),
  });

  // Drizzle select chain: .select().from().where().limit() → resolves to row[]
  // For person ownership checks we need to return a row with userId matching ctx.user.id (1)
  const makeSelect = (rows: unknown[] = []) => ({
    from: vi.fn().mockReturnValue({
      where: vi.fn().mockReturnValue({
        limit: vi.fn().mockResolvedValue(rows),
        orderBy: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue(rows),
        }),
      }),
      orderBy: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue(rows),
          orderBy: vi.fn().mockReturnValue({
            limit: vi.fn().mockResolvedValue(rows),
          }),
        }),
        limit: vi.fn().mockResolvedValue(rows),
      }),
      limit: vi.fn().mockResolvedValue(rows),
    }),
  });

  const db = {
    insert: vi.fn().mockImplementation(() => makeInsert()),
    // Default select returns a person row so ownership checks pass
    select: vi.fn().mockImplementation(() =>
      makeSelect([{ id: 1, userId: 1, name: "Alex", status: "active", role: "primary" }])
    ),
    update: vi.fn().mockReturnValue({
      set: vi.fn().mockReturnValue({
        where: vi.fn().mockResolvedValue([{ affectedRows: 1 }]),
      }),
    }),
    delete: vi.fn().mockReturnValue({
      where: vi.fn().mockResolvedValue([{ affectedRows: 1 }]),
    }),
  };
  return { mockDb: db };
});

vi.mock("./_core/env", () => ({
  env: {
    DATABASE_URL: "mysql://test:test@localhost:3306/test",
    JWT_SECRET: "test-secret",
    VITE_APP_ID: "test-app-id",
    OAUTH_SERVER_URL: "https://api.manus.im",
    VITE_OAUTH_PORTAL_URL: "https://auth.manus.im",
    OWNER_OPEN_ID: "owner-open-id",
    OWNER_NAME: "Owner",
    BUILT_IN_FORGE_API_URL: "https://api.manus.im",
    BUILT_IN_FORGE_API_KEY: "test-forge-key",
    VITE_FRONTEND_FORGE_API_KEY: "test-frontend-key",
    VITE_FRONTEND_FORGE_API_URL: "https://api.manus.im",
    VITE_ANALYTICS_ENDPOINT: "",
    VITE_ANALYTICS_WEBSITE_ID: "",
    VITE_APP_LOGO: "",
    VITE_APP_TITLE: "Ability Village",
  },
  // ENV (uppercase) used by sdk.ts constructor — must be present when tests run together
  ENV: {
    appId: "test-app-id",
    cookieSecret: "test-secret",
    databaseUrl: "mysql://test:test@localhost:3306/test",
    oAuthServerUrl: "https://api.manus.im",
    ownerOpenId: "owner-open-id",
    isProduction: false,
    forgeApiUrl: "https://api.manus.im",
    forgeApiKey: "test-forge-key",
    supabaseUrl: "",
    supabaseServiceRoleKey: "",
  },
}));

vi.mock("./db", () => ({
  getDb: vi.fn().mockReturnValue(mockDb),
}));

// ── tests ─────────────────────────────────────────────────────────────────────

describe("speech router — authentication guard", () => {
  it("rejects unauthenticated calls to createPerson", async () => {
    const caller = appRouter.createCaller(createAnonContext());
    await expect(
      caller.speech.createPerson({
        name: "Alex",
        pronouns: "they/them",
        primaryCondition: "Autism",
        communicationMethods: ["AAC"],
        aacDevices: [],
        notes: "",
      })
    ).rejects.toThrow();
  });

  it("rejects unauthenticated calls to startSession", async () => {
    const caller = appRouter.createCaller(createAnonContext());
    await expect(
      caller.speech.startSession({ personId: 1, sessionType: "track" })
    ).rejects.toThrow();
  });

  it("rejects unauthenticated calls to recordAttempt", async () => {
    const caller = appRouter.createCaller(createAnonContext());
    await expect(
      caller.speech.recordAttempt({
        sessionId: 1,
        targetWord: "hello",
        attemptType: "spontaneous",
        caregiverScore: "clear",
      })
    ).rejects.toThrow();
  });
});

describe("speech router — createPerson", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockDb.insert.mockImplementation(() => ({ values: vi.fn().mockResolvedValue([{ insertId: 42 }]) }));
    mockDb.select.mockImplementation(() => ({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, name: "Alex" }]),
          orderBy: vi.fn().mockReturnValue({ limit: vi.fn().mockResolvedValue([]) }),
        }),
        orderBy: vi.fn().mockReturnValue({ where: vi.fn().mockReturnValue({ limit: vi.fn().mockResolvedValue([]) }) }),
        limit: vi.fn().mockResolvedValue([]),
      }),
    }));
  });

  it("creates a person and returns the new id", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    const result = await caller.speech.createPerson({
      name: "Alex",
      pronouns: "they/them",
      primaryCondition: "Autism Spectrum Disorder",
      communicationMethods: ["AAC", "Gestures"],
      aacDevices: ["Proloquo2Go"],
      notes: "Loves music",
    });
    expect(result).toHaveProperty("id");
    expect(typeof result.id).toBe("number");
  });

  it("calls db.insert at least once (person + audit log)", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    await caller.speech.createPerson({
      name: "Sam",
      pronouns: "he/him",
      primaryCondition: "Cerebral Palsy",
      communicationMethods: [],
      aacDevices: [],
      notes: "",
    });
    // createPerson inserts the person row + an audit log entry
    expect(mockDb.insert).toHaveBeenCalledTimes(2);
  });
});

describe("speech router — startSession", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockDb.insert.mockImplementation(() => ({ values: vi.fn().mockResolvedValue([{ insertId: 99 }]) }));
    mockDb.select.mockImplementation(() => ({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, name: "Alex" }]),
          orderBy: vi.fn().mockReturnValue({ limit: vi.fn().mockResolvedValue([]) }),
        }),
        orderBy: vi.fn().mockReturnValue({ where: vi.fn().mockReturnValue({ limit: vi.fn().mockResolvedValue([]) }) }),
        limit: vi.fn().mockResolvedValue([]),
      }),
    }));
  });

  it("starts a session and returns the session id", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    const result = await caller.speech.startSession({
      personId: 1,
      sessionType: "track",
      context: "Lunch",
    });
    expect(result).toHaveProperty("id");
    expect(typeof result.id).toBe("number");
  });

  it("throws NOT_FOUND if person does not belong to user", async () => {
    // Override select to return empty (person not found)
    mockDb.select.mockImplementation(() => ({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue([]),
          orderBy: vi.fn().mockReturnValue({ limit: vi.fn().mockResolvedValue([]) }),
        }),
        orderBy: vi.fn().mockReturnValue({ where: vi.fn().mockReturnValue({ limit: vi.fn().mockResolvedValue([]) }) }),
        limit: vi.fn().mockResolvedValue([]),
      }),
    }));
    const caller = appRouter.createCaller(createAuthContext());
    await expect(
      caller.speech.startSession({ personId: 999, sessionType: "track" })
    ).rejects.toThrow();
  });
});

describe("speech router — recordAttempt", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockDb.insert.mockImplementation(() => ({ values: vi.fn().mockResolvedValue([{ insertId: 55 }]) }));
    mockDb.select.mockImplementation(() => ({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, status: "active" }]),
          orderBy: vi.fn().mockReturnValue({ limit: vi.fn().mockResolvedValue([]) }),
        }),
        orderBy: vi.fn().mockReturnValue({ where: vi.fn().mockReturnValue({ limit: vi.fn().mockResolvedValue([]) }) }),
        limit: vi.fn().mockResolvedValue([]),
      }),
    }));
  });

  it("records an attempt and returns the attempt id", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    const result = await caller.speech.recordAttempt({
      sessionId: 1,
      targetWord: "more",
      attemptType: "spontaneous",
      caregiverScore: "clear",
      soundedLike: "moh",
      beginningHeard: true,
      middleHeard: false,
      endingHeard: false,
      notes: "Said it during lunch",
    });
    expect(result).toHaveProperty("id");
  });

  it("validates caregiverScore enum", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    await expect(
      caller.speech.recordAttempt({
        sessionId: 1,
        targetWord: "more",
        attemptType: "spontaneous",
        caregiverScore: "invalid_score" as any,
      })
    ).rejects.toThrow();
  });
});

describe("speech router — addPersonalWord", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockDb.insert.mockImplementation(() => ({ values: vi.fn().mockResolvedValue([{ insertId: 77 }]) }));
    mockDb.select.mockImplementation(() => ({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, name: "Alex" }]),
          orderBy: vi.fn().mockReturnValue({ limit: vi.fn().mockResolvedValue([]) }),
        }),
        orderBy: vi.fn().mockReturnValue({ where: vi.fn().mockReturnValue({ limit: vi.fn().mockResolvedValue([]) }) }),
        limit: vi.fn().mockResolvedValue([]),
      }),
    }));
  });

  it("adds a personal word and returns the id", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    const result = await caller.speech.addPersonalWord({
      personId: 1,
      word: "pizza",
      category: "food",
      notes: "Absolute favourite",
    });
    expect(result).toHaveProperty("id");
  });

  it("validates category enum", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    await expect(
      caller.speech.addPersonalWord({
        personId: 1,
        word: "pizza",
        category: "not_a_real_category" as any,
      })
    ).rejects.toThrow();
  });
});

describe("speech router — generateTargets", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockDb.insert.mockImplementation(() => ({ values: vi.fn().mockResolvedValue([{ insertId: 88 }]) }));
    mockDb.update.mockReturnValue({ set: vi.fn().mockReturnValue({ where: vi.fn().mockResolvedValue([{ affectedRows: 0 }]) }) });
    // select must return: person row for ownership check, then empty arrays for inventory/targets
    // The inventory query uses .where().orderBy() which resolves to an array
    mockDb.select.mockImplementation(() => ({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, name: "Alex" }]),
          // .where().orderBy() → resolves to [] (inventory rows)
          orderBy: vi.fn().mockResolvedValue([]),
        }),
        orderBy: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            limit: vi.fn().mockResolvedValue([]),
            orderBy: vi.fn().mockResolvedValue([]),
          }),
          limit: vi.fn().mockResolvedValue([]),
        }),
        limit: vi.fn().mockResolvedValue([]),
      }),
    }));
  });

  it("returns a message and targets array", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    const result = await caller.speech.generateTargets({ personId: 1 });
    expect(result).toHaveProperty("message");
    expect(result).toHaveProperty("targets");
    expect(Array.isArray(result.targets)).toBe(true);
  });
});

describe("speech router — input validation", () => {
  it("rejects empty targetWord in recordAttempt", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    await expect(
      caller.speech.recordAttempt({
        sessionId: 1,
        targetWord: "",
        attemptType: "spontaneous",
        caregiverScore: "clear",
      })
    ).rejects.toThrow();
  });

  it("rejects empty name in createPerson", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    await expect(
      caller.speech.createPerson({
        name: "",
        pronouns: "",
        primaryCondition: "",
        communicationMethods: [],
        aacDevices: [],
        notes: "",
      })
    ).rejects.toThrow();
  });

  it("rejects empty word in addPersonalWord", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    await expect(
      caller.speech.addPersonalWord({
        personId: 1,
        word: "",
        category: "food",
      })
    ).rejects.toThrow();
  });
});

describe("speech router — createShareLink", () => {
  beforeEach(() => {
    // Default select returns a person row so ownership checks pass (primary caregiver)
    mockDb.select.mockImplementation(() => ({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, name: "Alex", status: "active", role: "primary" }]),
          orderBy: vi.fn().mockReturnValue({
            limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, name: "Alex", status: "active", role: "primary" }]),
          }),
        }),
        orderBy: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, name: "Alex", status: "active", role: "primary" }]),
          }),
          limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, name: "Alex", status: "active", role: "primary" }]),
        }),
        limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, name: "Alex", status: "active", role: "primary" }]),
      }),
    }));
    mockDb.insert.mockImplementation(() => ({
      values: vi.fn().mockResolvedValue([{ insertId: 99, affectedRows: 1 }]),
    }));
  });

  it("creates a share link for a primary caregiver and returns token + expiresAt", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    const result = await caller.speech.createShareLink({
      personId: 1,
      label: "SLP Share",
      accessLevel: "view_only",
      expiresInDays: 30,
    });
    expect(result).toHaveProperty("token");
    expect(typeof result.token).toBe("string");
    expect(result.token.length).toBe(64); // 32 bytes hex
    expect(result).toHaveProperty("expiresAt");
    expect(result.expiresAt).toBeInstanceOf(Date);
  });

  it("rejects unauthenticated calls", async () => {
    const caller = appRouter.createCaller(createAnonContext());
    await expect(
      caller.speech.createShareLink({ personId: 1, accessLevel: "view_only", expiresInDays: 30 })
    ).rejects.toThrow();
  });

  it("rejects non-primary caregiver", async () => {
    // getPersonAccess does two selects:
    // 1. speechPersons to check userId (returns different userId so user is not owner)
    // 2. speechCaregiverAccess to check caregiver role (returns caregiver, not primary)
    mockDb.select
      .mockImplementationOnce(() => ({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            limit: vi.fn().mockResolvedValue([{ id: 1, userId: 99, name: "Alex", status: "active" }]),
          }),
        }),
      }))
      .mockImplementationOnce(() => ({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            limit: vi.fn().mockResolvedValue([{ id: 5, caregiverId: 1, role: "caregiver", revokedAt: null }]),
          }),
        }),
      }));
    const caller = appRouter.createCaller(createAuthContext());
    await expect(
      caller.speech.createShareLink({ personId: 1, accessLevel: "view_only", expiresInDays: 30 })
    ).rejects.toThrow();
  });
});

describe("speech router — getShareLinks", () => {
  beforeEach(() => {
    mockDb.select.mockImplementation(() => ({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, name: "Alex", status: "active", role: "primary" }]),
          orderBy: vi.fn().mockResolvedValue([
            { id: 10, personId: 1, token: "abc123", accessLevel: "view_only", label: "SLP Share", expiresAt: new Date(), revokedAt: null, createdAt: new Date() },
          ]),
        }),
        orderBy: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, name: "Alex", status: "active", role: "primary" }]),
          }),
          limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, name: "Alex", status: "active", role: "primary" }]),
        }),
        limit: vi.fn().mockResolvedValue([{ id: 1, userId: 1, name: "Alex", status: "active", role: "primary" }]),
      }),
    }));
  });

  it("returns share links for a primary caregiver", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    const result = await caller.speech.getShareLinks({ personId: 1 });
    expect(Array.isArray(result)).toBe(true);
  });

  it("rejects unauthenticated calls", async () => {
    const caller = appRouter.createCaller(createAnonContext());
    await expect(caller.speech.getShareLinks({ personId: 1 })).rejects.toThrow();
  });
});

describe("speech router — getSharedView", () => {
  it("returns NOT_FOUND when token does not exist", async () => {
    // First select (link lookup) returns empty
    mockDb.select.mockImplementationOnce(() => ({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue([]),
        }),
      }),
    }));
    const caller = appRouter.createCaller(createAnonContext());
    await expect(
      caller.speech.getSharedView({ token: "nonexistenttoken12345678901234567890123456789012345678901234" })
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  it("returns FORBIDDEN when link is revoked", async () => {
    // First select returns a revoked link
    mockDb.select.mockImplementationOnce(() => ({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue({
          limit: vi.fn().mockResolvedValue([{
            id: 1, personId: 1, token: "abc", accessLevel: "view_only",
            label: "SLP Share", expiresAt: null,
            revokedAt: new Date(), createdAt: new Date(),
          }]),
        }),
      }),
    }));
    const caller = appRouter.createCaller(createAnonContext());
    await expect(
      caller.speech.getSharedView({ token: "abc" })
    ).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("returns progress data for a valid token", async () => {
    const futureDate = new Date(Date.now() + 86400000 * 30);
      // Sequence: link lookup → person lookup → inventory → sessions → sessionAttempts → sound profile
    mockDb.select
      .mockImplementationOnce(() => ({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            limit: vi.fn().mockResolvedValue([{
              id: 1, personId: 1, token: "validtoken",
              accessLevel: "view_only", label: "SLP Share",
              expiresAt: futureDate, revokedAt: null, createdAt: new Date(),
            }]),
          }),
        }),
      }))
      .mockImplementationOnce(() => ({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            limit: vi.fn().mockResolvedValue([{ id: 1, name: "Alex Johnson" }]),
          }),
        }),
      }))
      .mockImplementationOnce(() => ({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockResolvedValue([
            { word: "mama", status: "consistent", totalAttempts: 5, clearCount: 4, closeCount: 1, isMeaningful: true, meaningfulCategory: "family" },
          ]),
        }),
      }))
      .mockImplementationOnce(() => ({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            orderBy: vi.fn().mockReturnValue({
              limit: vi.fn().mockResolvedValue([
                { id: 10, createdAt: new Date(), context: "dinner", notes: "great session", completedAt: new Date() },
              ]),
            }),
          }),
        }),
      }))
      // sessionAttempts query — per-session attempt counts
      .mockImplementationOnce(() => ({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockResolvedValue([
            { sessionId: 10, caregiverScore: "clear" },
            { sessionId: 10, caregiverScore: "close" },
          ]),
        }),
      }))
      .mockImplementationOnce(() => ({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            orderBy: vi.fn().mockResolvedValue([
              { sound: "m", position: "initial", status: "reliable", confirmedSessionCount: 3 },
            ]),
          }),
        }),
      }))
      // audioRecordings query — AI sound insights
      .mockImplementationOnce(() => ({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            orderBy: vi.fn().mockReturnValue({
              limit: vi.fn().mockResolvedValue([]),
            }),
          }),
        }),
      }));

    const caller = appRouter.createCaller(createAnonContext());
    const result = await caller.speech.getSharedView({ token: "validtoken" });

    expect(result.displayName).toBe("Alex"); // first name only
    expect(result.accessLevel).toBe("view_only");
    expect(result.wordInventory).toHaveLength(1);
    expect(result.wordInventory[0].word).toBe("mama");
    expect(result.sessionCount).toBe(1);
    expect(result.soundProfile).toHaveLength(1);
    expect(result.soundProfile[0].sound).toBe("m");
  });
});
