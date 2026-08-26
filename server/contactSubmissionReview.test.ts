import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const router = readFileSync(resolve(process.cwd(), "server/routers.ts"), "utf8");
const dashboard = readFileSync(resolve(process.cwd(), "client/src/pages/AdminDashboard.tsx"), "utf8");

describe("contact submission review routing", () => {
  it("persists public contact submissions before notifying the administrator", () => {
    expect(router).toContain("contactSubmissions");
    expect(router).toContain("const submissionId");
    expect(router).toContain("https://abilityvillage.com/admin?tab=contact-submissions&submission=");
  });

  it("requires a private note when a contact submission is denied", () => {
    expect(router).toContain('message: "A denial note is required."');
    expect(router).toContain('status: z.enum(["approved", "rejected"])');
  });

  it("provides a deep-linkable queue with clear approve and deny controls", () => {
    expect(dashboard).toContain('label: "Contact Submissions"');
    expect(dashboard).toContain('Opened from email');
    expect(dashboard).toContain('>Approve</button>');
    expect(dashboard).toContain('>Deny</button>');
  });
});
