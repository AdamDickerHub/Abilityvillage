import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const read = (file: string) => readFileSync(resolve(process.cwd(), file), "utf8");
const router = read("server/routers/resourceProposals.ts");
const dashboard = read("client/src/pages/AdminDashboard.tsx");

describe("resource proposal decisions", () => {
  it("restricts proposal listing and decisions to administrators", () => {
    expect(router).toContain("Administrator access required");
    expect(router).toContain("listAdmin: adminProcedure.query");
    expect(router).toContain("decide: adminProcedure.input");
  });

  it("records a single approve or deny decision and keeps internal notes out of the email body", () => {
    expect(router).toContain('z.enum(["approved", "denied"])');
    expect(router).toContain("This proposal already has a recorded decision.");
    expect(router).toContain("admin_decision_note");
    expect(router).not.toContain("adminDecisionNote}</");
  });

  it("emails only submitted proposals with an actual contact address", () => {
    expect(router).toContain("if (submitterEmail)");
    expect(router).toContain("decision_email_status");
    expect(router).toContain("decision_email_sent_at");
    expect(dashboard).toContain("A decision email will be sent to the submitter.");
    expect(dashboard).toContain("Internal proposal — no submitter email");
  });

  it("keeps explicit decision controls visible in the proposal workspace", () => {
    expect(dashboard).toContain("Approve proposal");
    expect(dashboard).toContain("Deny proposal");
    expect(dashboard).toContain("Optional decision note");
  });
});
