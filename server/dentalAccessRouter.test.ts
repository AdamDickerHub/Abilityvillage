import { describe, expect, it, vi } from "vitest";

const harness = vi.hoisted(() => {
  const state = { hasSignature: false, signatureValues: [] as Array<Record<string, unknown>>, storyValues: [] as Array<Record<string, unknown>> };
  const db = {
    select: vi.fn((projection: Record<string, unknown>) => ({
      from: vi.fn(() => {
        if ("total" in projection) return Promise.resolve([{ total: state.hasSignature ? 1 : 0 }]);
        return {
          where: vi.fn(() => ({
            limit: vi.fn(async () => state.hasSignature ? [{ id: 73 }] : []),
          })),
        };
      }),
    })),
    insert: vi.fn((table: { [key: string]: unknown }) => ({
      values: vi.fn(async (values: Record<string, unknown>) => {
        if ("emailHash" in table) {
          state.hasSignature = true;
          state.signatureValues.push(values);
        } else {
          state.storyValues.push(values);
        }
        return [{ insertId: state.signatureValues.length + state.storyValues.length }];
      }),
    })),
  };
  return { state, getDb: vi.fn(async () => db), db };
});

vi.mock("./db", () => ({ getDb: harness.getDb }));
vi.mock("./_core/notification", () => ({ notifyOwner: vi.fn(async () => true) }));
vi.mock("./_core/email", () => ({
  sendEmail: vi.fn(async () => true),
  escapeEmailHtml: (value: string) => value,
  confirmationEmailShell: (_title: string, body: string) => body,
}));

import { dentalAccessRouter } from "./routers/dentalAccess";

const publicContext = { user: null } as any;
const visitorContext = { user: { id: 4, role: "user" } } as any;

describe("Dental Access petition router", () => {
  it("requires explicit consent and returns only aggregate information after a private signature", async () => {
    harness.state.hasSignature = false;
    harness.state.signatureValues.length = 0;
    const caller = dentalAccessRouter.createCaller(publicContext);
    await expect(caller.signPetition({
      fullName: "Jordan Smith", email: "JORDAN@example.com", supporterType: "community_member", petitionConsent: false,
    } as any)).rejects.toMatchObject({ message: expect.stringContaining("expected true") });

    await expect(caller.signPetition({
      fullName: "Jordan Smith", email: "JORDAN@example.com", supporterType: "community_member", petitionConsent: true,
    })).resolves.toEqual({ success: true, blocked: false, alreadySigned: false, signatureCount: 1 });
    expect(harness.state.signatureValues[0]).toMatchObject({ fullName: "Jordan Smith", email: "jordan@example.com" });
    expect(harness.state.signatureValues[0].emailHash).toEqual(expect.any(String));
  });

  it("does not add a second record when a normalized email has already signed", async () => {
    harness.state.hasSignature = true;
    const caller = dentalAccessRouter.createCaller(publicContext);
    await expect(caller.signPetition({
      fullName: "Jordan Smith", email: "jordan@example.com", supporterType: "community_member", petitionConsent: true,
    })).resolves.toEqual({ success: true, blocked: false, alreadySigned: true, signatureCount: 1 });
  });

  it("silently blocks honeypots and stores story permissions only in a private intake record", async () => {
    harness.state.hasSignature = false;
    harness.state.storyValues.length = 0;
    const caller = dentalAccessRouter.createCaller(publicContext);
    await expect(caller.submitStory({
      email: "story@example.com", supporterType: "parent_or_caregiver", story: "This is a sufficiently detailed private story for editorial review and privacy testing.", visibilityPreference: "anonymous", contactPermission: false, storyConsent: true, websiteConfirm: "bot data",
    })).resolves.toMatchObject({ success: true, blocked: true });
    expect(harness.state.storyValues).toHaveLength(0);

    await expect(caller.submitStory({
      email: "story@example.com", supporterType: "parent_or_caregiver", story: "This is a sufficiently detailed private story for editorial review and privacy testing.", visibilityPreference: "anonymous", contactPermission: false, storyConsent: true,
    })).resolves.toMatchObject({ success: true, blocked: false });
    expect(harness.state.storyValues[0]).toMatchObject({ visibilityPreference: "anonymous", contactPermission: false });
  });

  it("keeps campaign review access restricted to editors and administrators", async () => {
    const visitorCaller = dentalAccessRouter.createCaller(visitorContext);
    await expect(visitorCaller.editorSummary()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});
