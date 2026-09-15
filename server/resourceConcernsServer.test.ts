import { describe, expect, it, vi } from "vitest";

const harness = vi.hoisted(() => {
  const captured: { updates: Array<Record<string, unknown>> } = { updates: [] };
  const db = {
    select: vi.fn(() => ({ from: vi.fn(() => ({ where: vi.fn(() => ({ limit: vi.fn(async () => [{ id: 41 }]) })) })) })),
    update: vi.fn(() => ({ set: vi.fn((values: Record<string, unknown>) => { captured.updates.push(values); return { where: vi.fn(async () => undefined) }; }) })),
  };
  return { captured, getDb: vi.fn(async () => db) };
});

vi.mock("./db", () => ({ getDb: harness.getDb }));
vi.mock("./_core/notification", () => ({ notifyOwner: vi.fn(async () => true) }));

import { resourceConcernsRouter } from "./routers/resourceConcerns";

const editorContext = { user: { id: 27, role: "editor" } } as any;
const visitorContext = { user: { id: 28, role: "user" } } as any;

describe("resource concern editor workflow", () => {
  it("allows an authenticated editor to record reviewing and resolved states with private notes and timestamps", async () => {
    const caller = resourceConcernsRouter.createCaller(editorContext);
    await expect(caller.review({ id: 41, status: "reviewing", editorNotes: "Checking the linked public source." })).resolves.toEqual({ success: true, status: "reviewing" });
    await expect(caller.review({ id: 41, status: "resolved", editorNotes: "Reviewed the public source and updated the presentation." })).resolves.toEqual({ success: true, status: "resolved" });

    const reviewingUpdate = harness.captured.updates.at(-2);
    const resolvedUpdate = harness.captured.updates.at(-1);
    expect(reviewingUpdate).toMatchObject({ status: "reviewing", editorNotes: "Checking the linked public source.", reviewedByUserId: 27, resolvedAt: null });
    expect(reviewingUpdate?.reviewedAt).toBeInstanceOf(Date);
    expect(resolvedUpdate).toMatchObject({ status: "resolved", editorNotes: "Reviewed the public source and updated the presentation.", reviewedByUserId: 27 });
    expect(resolvedUpdate?.reviewedAt).toBeInstanceOf(Date);
    expect(resolvedUpdate?.resolvedAt).toBeInstanceOf(Date);
  });

  it("requires a private closing note and rejects non-editor review access", async () => {
    const editorCaller = resourceConcernsRouter.createCaller(editorContext);
    await expect(editorCaller.review({ id: 41, status: "not_actionable", editorNotes: "" })).rejects.toMatchObject({ message: expect.stringContaining("A private editor note is required") });

    const visitorCaller = resourceConcernsRouter.createCaller(visitorContext);
    await expect(visitorCaller.editorList()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});
