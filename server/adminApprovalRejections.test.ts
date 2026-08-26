import { expect, test } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (file: string) => readFileSync(resolve(root, file), "utf8");

test("all primary admin queues enforce and expose rejection notes", () => {
  const dashboard = read("client/src/pages/AdminDashboard.tsx");
  const events = read("server/routers/events.ts");
  const community = read("server/routers/community.ts");
  const reviews = read("server/routers/reviews.ts");
  const directory = read("server/routers/directory.ts");

  expect(dashboard).toContain("Rejection note");
  expect(dashboard).toContain("Reject event");
  expect(dashboard).toContain("Reject claim");
  expect(dashboard).toContain("Reject community question");
  expect(dashboard).toContain("Reject professional review");
  expect(dashboard).toContain('label: "Contact Submissions"');
  expect(dashboard).toContain('Deny feature request');
  expect(dashboard).toContain("Newsletter status is not an approval queue.");
  expect(events).toContain('status: z.enum(["upcoming", "past", "cancelled", "pending_review", "rejected"])');
  expect(events).toContain("A rejection note is required.");
  expect(community).toContain('status: input.approve ? "active" : "rejected"');
  expect(community).toContain('status: input.approve ? "approved" : "rejected"');
  expect(reviews).toContain('status: input.approve ? "approved" : "rejected"');
  expect(directory).toContain("reviewOrgSuggestion");
  expect(directory).toContain("A denial note is required.");
});
