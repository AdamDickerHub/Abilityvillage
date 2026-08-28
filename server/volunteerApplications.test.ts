import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("volunteer application workflow", () => {
  const schema = readFileSync(new URL("../drizzle/schema.ts", import.meta.url), "utf8");
  const router = readFileSync(new URL("../server/routers.ts", import.meta.url), "utf8");
  const volunteers = readFileSync(new URL("../client/src/pages/Volunteers.tsx", import.meta.url), "utf8");
  const admin = readFileSync(new URL("../client/src/pages/AdminDashboard.tsx", import.meta.url), "utf8");
  const getInvolved = readFileSync(new URL("../client/src/pages/GetInvolved.tsx", import.meta.url), "utf8");

  it("persists public applications in a private, reviewable table", () => {
    expect(schema).toContain('mysqlTable("volunteer_applications"');
    expect(schema).toContain('mysqlEnum("status", ["pending", "approved", "rejected"])');
    expect(schema).toContain("privacyConfirmed");
    expect(router).toContain("submitApplication: publicProcedure");
    expect(router).toContain("status: \"pending\"");
    expect(router).toContain("isHoneypotTriggered(input.websiteConfirm)");
  });

  it("sends a direct owner-review notification and protects admin review actions", () => {
    expect(router).toContain("queueLabel: \"Volunteer applications\"");
    expect(router).toContain("tab=volunteer-applications&application=${applicationId}");
    expect(router).toContain("adminListApplications: adminProcedure");
    expect(router).toContain("adminReviewApplication: adminProcedure");
    expect(router).toContain("A rejection note is required.");
  });

  it("sends decision emails without automatically assigning a role", () => {
    expect(router).toContain("sendApplicantDecisionEmail");
    expect(router).toContain("does not automatically assign a role");
    expect(volunteers).toContain("does not automatically place you in a volunteer role");
  });

  it("exposes the form and the private review workspace through clear navigation", () => {
    expect(volunteers).toContain('id="volunteer-application"');
    expect(volunteers).toContain("HoneypotField");
    expect(volunteers).toContain("Send volunteer application");
    expect(getInvolved).toContain('href: "/volunteers#volunteer-application"');
    expect(admin).toContain('"volunteer-applications"');
    expect(admin).toContain("Volunteer Applications");
    expect(admin).toContain("Opened from email");
  });

  it("uses visible status tags and status-specific application filters in the private queue", () => {
    expect(admin).toContain("function VolunteerApplicationStatusTag");
    expect(admin).toContain("Pending review");
    expect(admin).toContain("Filter by status");
    expect(admin).toContain("volunteerStatusCounts");
    expect(admin).toContain("aria-pressed={volunteerStatusFilter === status}");
  });
});
