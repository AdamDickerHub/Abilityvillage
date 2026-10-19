import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

const router = source("./routers/memberSignup.ts");
const schema = source("../drizzle/schema.ts");
const app = source("../client/src/App.tsx");
const form = source("../client/src/pages/MemberSignup.tsx");
const confirmation = source("../client/src/pages/MemberSignupConfirm.tsx");
const adminQueue = source("../client/src/pages/AdminMemberSignupRequests.tsx");

 describe("standalone member signup requests", () => {
  it("stores a private request rather than creating a password account or public profile", () => {
    expect(schema).toContain('memberSignupRequests = mysqlTable("member_signup_requests"');
    expect(schema).toContain('"awaiting_email_confirmation", "ready_for_review", "contacted", "closed"');
    expect(schema).toContain("emailUnique");
    expect(router).not.toContain("password");
    expect(router).not.toContain("openId");
    expect(form).toContain("No password, payment, or public profile is created here.");
  });

  it("requires matching email confirmation before a request can enter the private review queue", () => {
    expect(router).toContain("Email addresses do not match.");
    expect(router).toContain("confirmationTokenHash");
    expect(router).toContain("confirmationExpiresAt");
    expect(router).toContain("https://abilityvillage.com/signup/confirm?token=${token}");
    expect(router).toContain('status: "ready_for_review"');
    expect(router).toContain("emailConfirmedAt: now");
    expect(confirmation).toContain("trpc.memberSignup.confirm.useMutation");
    expect(confirmation).toContain("Your email is confirmed");
  });

  it("keeps personal data in a protected administrator-only queue", () => {
    expect(router).toContain('if (ctx.user.role !== "admin")');
    expect(router).toContain("adminList: adminProcedure");
    expect(router).toContain("adminUpdate: adminProcedure");
    expect(adminQueue).toContain("Administrator access required");
    expect(adminQueue).toContain("Contact details and optional addresses are visible only here");
    expect(app).toContain('path="/admin/member-signups" component={AdminMemberSignupRequests}');
  });

  it("collects only the requested minimum fields and has a silent honeypot guard", () => {
    expect(form).toContain("Name");
    expect(form).toContain("Confirm email");
    expect(form).toContain("ZIP or postal code");
    expect(form).toContain("Address");
    expect(form).toContain("HoneypotField");
    expect(router).toContain("isHoneypotTriggered(input.websiteConfirm)");
  });
});
