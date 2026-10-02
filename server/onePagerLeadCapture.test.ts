import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const schema = readFileSync(resolve(root, "drizzle/schema.ts"), "utf8");
const router = readFileSync(resolve(root, "server/routers/onePagerLeads.ts"), "utf8");
const form = readFileSync(resolve(root, "client/src/components/AudienceLeadCapture.tsx"), "utf8");
const adminPage = readFileSync(resolve(root, "client/src/pages/AdminOnePagerLeads.tsx"), "utf8");
const audiencePage = readFileSync(resolve(root, "client/src/pages/AudienceOnePager.tsx"), "utf8");
const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");

describe("tailored overview lead capture", () => {
  it("stores only deliberately submitted lead details and internal review metadata", () => {
    expect(schema).toContain('mysqlTable("one_pager_leads"');
    const table = schema.slice(schema.indexOf('mysqlTable("one_pager_leads"'), schema.indexOf("export type OnePagerLead"));
    expect(table).toContain('audience');
    expect(table).toContain('name');
    expect(table).toContain('email');
    expect(table).toContain('consentedAt');
    expect(table).toContain('adminNotes');
    expect(table).not.toMatch(/ipAddress|ip_address|sessionId|session_id|browserFingerprint|userId/);
  });

  it("requires consent, silently discards honeypot traffic, and protects lead review", () => {
    expect(router).toContain('consent: z.literal(true');
    expect(router).toContain('isHoneypotTriggered(input.websiteConfirm)');
    expect(router).toContain('return { success: true, discarded: true');
    expect(router).toContain('const adminProcedure = protectedProcedure.use');
    expect(router).toContain('ctx.user.role !== "admin"');
    expect(router).toContain('adminList: adminProcedure');
    expect(router).toContain('adminUpdate: adminProcedure');
  });

  it("confirms receipt, sends private operational notification, and does not claim newsletter enrollment", () => {
    expect(router).toContain('notifyOwner');
    expect(router).toContain('sendEmail');
    expect(router).toContain('Thanks for connecting with Ability Village');
    expect(form).toContain('We will not add you to a newsletter or sell your information.');
    expect(form).toContain('HoneypotField');
    expect(form).toContain('I agree that Ability Village may contact me about this specific request.');
  });

  it("places an audience-aware form at the bottom of every tailored overview and exposes an admin queue", () => {
    expect(audiencePage).toContain('<AudienceLeadCapture audience={audience.key}');
    expect(audiencePage).toContain('tracking.track("lead-capture", "submit")');
    expect(app).toContain('<Route path="/admin/one-pager-leads" component={AdminOnePagerLeads} />');
    expect(adminPage).toContain('Overview leads');
    expect(adminPage).toContain('Private lead queue');
    expect(adminPage).toContain('Mark contacted');
    expect(adminPage).toContain('Private admin notes');
  });
});
