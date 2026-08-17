import { beforeEach, describe, expect, it, vi } from "vitest";

const { getDbMock, executeMock } = vi.hoisted(() => ({ getDbMock: vi.fn(), executeMock: vi.fn() }));
vi.mock("../server/db", () => ({ getDb: getDbMock }));

import { approvalsRouter } from "./routers/approvals";

describe("global candidate coverage priorities", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns normalized private candidate coverage totals to an administrator without creating listings", async () => {
    executeMock.mockResolvedValueOnce([[{ country: "Uganda", region: "africa", professionals: "101", organizations: "28", total: "129" }]]);
    getDbMock.mockResolvedValue({ execute: executeMock });

    const caller = approvalsRouter.createCaller({ user: { id: 1, role: "admin" } } as any);
    await expect(caller.globalCoverage()).resolves.toEqual([{ country: "Uganda", region: "africa", professionals: 101, organizations: 28, total: 129 }]);
    expect(executeMock).toHaveBeenCalledTimes(1);
  });

  it("keeps country coverage data private from non-administrator callers", async () => {
    const caller = approvalsRouter.createCaller({ user: { id: 2, role: "user" } } as any);
    await expect(caller.globalCoverage()).rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(executeMock).not.toHaveBeenCalled();
  });
});
