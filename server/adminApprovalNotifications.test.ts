import { readFileSync } from "node:fs";
import { describe, expect, it, vi, beforeEach } from "vitest";

const { sendEmailMock } = vi.hoisted(() => ({ sendEmailMock: vi.fn().mockResolvedValue(true) }));

vi.mock("./_core/email", () => ({
  sendEmail: sendEmailMock,
  confirmationEmailShell: (title: string, body: string) => `${title}:${body}`,
  escapeEmailHtml: (value: string) => value,
}));

vi.mock("./_core/env", () => ({
  ENV: { forgeApiUrl: "https://forge.example", forgeApiKey: "test-key" },
}));

import { notifyOwner, sendApplicantDecisionEmail } from "./_core/notification";

describe("universal submission approval safeguards", () => {
  beforeEach(() => {
    sendEmailMock.mockClear();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
  });

  it("emails Adam Dicker for every owner notification that requires review", async () => {
    await notifyOwner({
      title: "New submission awaiting approval",
      content: "A visitor submitted private content for administrator review.",
    });

    expect(sendEmailMock).toHaveBeenCalledWith(expect.objectContaining({
      to: "adam.dicker@gmail.com",
      subject: "[Ability Village review] New submission awaiting approval",
    }));
  });

  it("puts the exact review queue, item, and direct review link in administrator emails", async () => {
    await notifyOwner({
      title: "Ability Village Contact: Join the Directory from Quianna Taylor",
      content: "A directory contact request is awaiting review.",
      review: {
        queueLabel: "Directory contact requests",
        itemLabel: "Contact submission #42 — Join the Directory from Quianna Taylor",
        reviewUrl: "https://abilityvillage.com/admin?tab=contact-submissions&submission=42",
      },
    });

    expect(sendEmailMock).toHaveBeenCalledWith(expect.objectContaining({
      text: expect.stringContaining("Review queue: Directory contact requests"),
      html: expect.stringContaining("Open this exact submission"),
    }));
    expect(sendEmailMock.mock.calls.at(-1)?.[0]?.html).toContain("submission=42");
  });

  it("routes legacy event and review notifications to their named admin queue instead of the dashboard root", async () => {
    await notifyOwner({ title: "New Event Submission: Inclusive Art Day", content: "A new event requires review." });
    expect(sendEmailMock.mock.calls.at(-1)?.[0]?.text).toContain("Review queue: Events");
    expect(sendEmailMock.mock.calls.at(-1)?.[0]?.text).toContain("tab=events");

    await notifyOwner({ title: "New community question awaiting approval", content: "A community question requires review." });
    expect(sendEmailMock.mock.calls.at(-1)?.[0]?.text).toContain("Review queue: Community Q&A");
    expect(sendEmailMock.mock.calls.at(-1)?.[0]?.text).toContain("tab=community-qa");
  });

  it("keeps community contributions and pending events out of public results", () => {
    const community = readFileSync(new URL("./routers/community.ts", import.meta.url), "utf8");
    const events = readFileSync(new URL("./routers/events.ts", import.meta.url), "utf8");

    expect(community).toContain('eq(communityAnswers.status, "approved")');
    expect(community).toContain('title: "New community question awaiting approval"');
    expect(community).toContain('title: "New community answer awaiting approval"');
    expect(events).toContain('inArray(events.status, ["upcoming", "past"])');
    expect(events).toContain('event.status !== "upcoming"');
  });

  it("sends a polished approval email with a submission-specific next step", async () => {
    await sendApplicantDecisionEmail({
      to: "applicant@example.com",
      recipientName: "Taylor",
      submissionLabel: "Directory participation request",
      decision: "approved",
      nextSteps: "Our team will contact you if any additional listing details are needed.",
      decisionNote: "We are glad to welcome you to the Ability Village community.",
    });

    expect(sendEmailMock).toHaveBeenCalledWith(expect.objectContaining({
      to: "applicant@example.com",
      subject: "Good news — your Directory participation request was approved",
      text: expect.stringMatching(/A note from your reviewer[\s\S]*What happens next/),
      html: expect.stringContaining("Your submission was approved"),
    }));
  });

  it("wires decision emails and safe newsletter confirmation resends into review routes", () => {
    const rootRouter = readFileSync(new URL("./routers.ts", import.meta.url), "utf8");
    const events = readFileSync(new URL("./routers/events.ts", import.meta.url), "utf8");
    const directory = readFileSync(new URL("./routers/directory.ts", import.meta.url), "utf8");
    const dashboard = readFileSync(new URL("../client/src/pages/AdminDashboard.tsx", import.meta.url), "utf8");

    expect(rootRouter).toContain("sendApplicantDecisionEmail");
    expect(rootRouter).toContain("resendConfirmation");
    expect(rootRouter).toContain("Confirm your Ability Village newsletter subscription");
    expect(events).toContain("sendApplicantDecisionEmail");
    expect(directory).toContain("sendApplicantDecisionEmail");
    expect(dashboard).toContain("Resend confirmation");
    expect(dashboard).toContain("Email update:");
  });

  it("supports personal approval notes, an aggregate pending badge, and a pending Contact Submissions filter", () => {
    const rootRouter = readFileSync(new URL("./routers.ts", import.meta.url), "utf8");
    const dashboard = readFileSync(new URL("../client/src/pages/AdminDashboard.tsx", import.meta.url), "utf8");

    expect(rootRouter).toContain("approvalMessage: z.string().max(3000).optional()");
    expect(rootRouter).toContain('decisionNote: input.status === "approved" ? input.approvalMessage : input.adminNotes');
    expect(dashboard).toContain("ApprovalMessageDialog");
    expect(dashboard).toContain("totalPendingApprovalCount} submissions require approval");
    expect(dashboard).toContain("Pending review");
    expect(dashboard).toContain("contactStatusFilter");
  });
});
