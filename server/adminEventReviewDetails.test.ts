import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const project = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(project, path), "utf8");

describe("event submission review detail", () => {
  it("keeps the complete submitted event record inside the administrator-only review list", () => {
    const router = read("server/routers/events.ts");
    const schema = read("drizzle/schema.ts");

    expect(router).toContain("adminList: adminProcedure");
    expect(router).toContain("updateStatus: adminProcedure");
    expect(schema).toContain('description: text("description")');
    expect(schema).toContain('submitterEmail: varchar("submitterEmail", { length: 320 })');
    expect(schema).toContain("submittedBy: int(\"submittedBy\")");
  });

  it("gives administrators enough context to make an informed event decision", () => {
    const dashboard = read("client/src/pages/AdminDashboard.tsx");

    expect(dashboard).toContain("Review details");
    expect(dashboard).toContain("Review before deciding");
    expect(dashboard).toContain("Submitted by");
    expect(dashboard).toContain("Submitted description");
    expect(dashboard).toContain("Event logistics");
    expect(dashboard).toContain("Links and topics");
    expect(dashboard).toContain("Optional approval note");
    expect(dashboard).toContain("Reject with reason");
    expect(dashboard).toContain("setExpandedEventSubmission");
    expect(dashboard).toContain('get("event")');
    expect(dashboard).toContain("directEventSubmissionId");
  });
});
