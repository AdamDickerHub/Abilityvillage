import { beforeEach, describe, expect, it, vi } from "vitest";

const { getDbMock, insertMock, valuesMock } = vi.hoisted(() => ({
  getDbMock: vi.fn(),
  insertMock: vi.fn(),
  valuesMock: vi.fn(),
}));

vi.mock("../server/db", () => ({ getDb: getDbMock }));

import { downloadsRouter, DOWNLOAD_RESOURCES } from "./routers/downloads";

describe("protected downloads", () => {
  beforeEach(() => {
    valuesMock.mockResolvedValue(undefined);
    insertMock.mockReturnValue({ values: valuesMock });
    getDbMock.mockResolvedValue({ insert: insertMock });
    vi.clearAllMocks();
    valuesMock.mockResolvedValue(undefined);
    insertMock.mockReturnValue({ values: valuesMock });
    getDbMock.mockResolvedValue({ insert: insertMock });
  });

  it("uses a fixed allowlist of downloadable resources instead of accepting arbitrary URLs", () => {
    expect(Object.keys(DOWNLOAD_RESOURCES)).toEqual([
      "planning-checklist",
      "ability-village-flyer",
      "letter-of-intent-template",
      "aac-conversation-checklist",
    ]);
    expect(Object.values(DOWNLOAD_RESOURCES).every((resource) => resource.url.startsWith("/manus-storage/"))).toBe(true);
  });

  it("logs the authenticated account, resource, and normalized source page before returning the approved resource URL", async () => {
    const caller = downloadsRouter.createCaller({ user: { id: 71, role: "user" } } as any);
    const result = await caller.request({ resourceKey: "planning-checklist", sourcePath: "planning/after-parent-dies" });

    expect(insertMock).toHaveBeenCalledTimes(1);
    expect(valuesMock).toHaveBeenCalledWith(expect.objectContaining({
      userId: 71,
      resourceKey: "planning-checklist",
      resourceLabel: "Planning Checklist",
      sourcePath: "/planning/after-parent-dies",
    }));
    expect(result).toEqual(expect.objectContaining({
      filename: "Ability-Village-Planning-Checklist.pdf",
      url: DOWNLOAD_RESOURCES["planning-checklist"].url,
    }));
  });

  it("makes the AAC family-and-school checklist available only through the tracked protected-download allowlist", async () => {
    const caller = downloadsRouter.createCaller({ user: { id: 72, role: "user" } } as any);
    const result = await caller.request({ resourceKey: "aac-conversation-checklist", sourcePath: "/blog/what-aac-evidence-says-about-communication-and-access" });

    expect(valuesMock).toHaveBeenCalledWith(expect.objectContaining({
      userId: 72,
      resourceKey: "aac-conversation-checklist",
      resourceLabel: "AAC Conversation Checklist for Families and Schools",
    }));
    expect(result.filename).toBe("Ability-Village-AAC-Conversation-Checklist.pdf");
    expect(result.url).toContain("ability-village-aac-conversation-checklist_");
  });

  it("does not permit a non-administrator to request download activity", async () => {
    const caller = downloadsRouter.createCaller({ user: { id: 71, role: "user" } } as any);
    await expect(caller.adminActivity({ limit: 20 })).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});
