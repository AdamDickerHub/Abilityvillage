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

import { notifyOwner } from "./_core/notification";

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

  it("keeps community contributions and pending events out of public results", () => {
    const community = readFileSync(new URL("./routers/community.ts", import.meta.url), "utf8");
    const events = readFileSync(new URL("./routers/events.ts", import.meta.url), "utf8");

    expect(community).toContain('eq(communityAnswers.status, "approved")');
    expect(community).toContain('title: "New community question awaiting approval"');
    expect(community).toContain('title: "New community answer awaiting approval"');
    expect(events).toContain('inArray(events.status, ["upcoming", "past"])');
    expect(events).toContain('event.status !== "upcoming"');
  });
});
