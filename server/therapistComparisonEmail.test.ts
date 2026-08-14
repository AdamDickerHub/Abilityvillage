import { beforeEach, describe, expect, it, vi } from "vitest";

const { sendEmailMock } = vi.hoisted(() => ({ sendEmailMock: vi.fn() }));

vi.mock("./_core/email", () => ({
  sendEmail: sendEmailMock,
  escapeEmailHtml: (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"),
  confirmationEmailShell: (title: string, body: string) => `<h1>${title}</h1>${body}`,
}));

import { appRouter } from "./routers";

const context = {
  user: { id: 41, name: "Alex Parent", email: "alex@example.com", role: "user" },
  req: { protocol: "https", headers: {} },
  res: {},
} as any;

const therapist = {
  name: "Jordan Lee, SLP",
  specialty: "Communication First Clinic",
  location: "Austin, TX",
  notes: "Call about after-school appointments.",
  checked: ["t1"],
  responses: { t1: { rating: "good-fit" as const, note: "Eight years of AAC experience." } },
};

describe("therapistComparison.shareByEmail", () => {
  beforeEach(() => {
    sendEmailMock.mockReset();
  });

  it("requires explicit privacy confirmation before delivery", async () => {
    const caller = appRouter.createCaller(context);
    await expect(caller.therapistComparison.shareByEmail({
      recipientEmail: "slp@example.com",
      privacyConfirmed: false as true,
      includedSections: { providerDetails: true, decisionRatings: false, responseNotes: false, overallNotes: false },
      therapists: [therapist],
    })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(sendEmailMock).not.toHaveBeenCalled();
  });

  it("sends only the explicitly selected private sections to the named recipient", async () => {
    sendEmailMock.mockResolvedValue(true);
    const caller = appRouter.createCaller(context);
    await expect(caller.therapistComparison.shareByEmail({
      recipientEmail: "slp@example.com",
      recipientName: "Morgan",
      privacyConfirmed: true,
      includedSections: { providerDetails: true, decisionRatings: true, responseNotes: false, overallNotes: false },
      therapists: [therapist],
    })).resolves.toEqual({ delivered: true });

    expect(sendEmailMock).toHaveBeenCalledWith(expect.objectContaining({
      to: "slp@example.com",
      subject: "Private therapist comparison summary from Ability Village",
    }));
    const sent = sendEmailMock.mock.calls[0][0];
    expect(sent.html).toContain("Jordan Lee, SLP");
    expect(sent.html).toContain("Decision signals");
    expect(sent.html).not.toContain("Eight years of AAC experience.");
    expect(sent.html).not.toContain("Call about after-school appointments.");
  });

  it("reports a safe delivery failure without pretending the comparison was sent", async () => {
    sendEmailMock.mockResolvedValue(false);
    const caller = appRouter.createCaller(context);
    await expect(caller.therapistComparison.shareByEmail({
      recipientEmail: "slp@example.com",
      privacyConfirmed: true,
      includedSections: { providerDetails: true, decisionRatings: false, responseNotes: false, overallNotes: false },
      therapists: [therapist],
    })).rejects.toMatchObject({ code: "INTERNAL_SERVER_ERROR" });
  });
});
