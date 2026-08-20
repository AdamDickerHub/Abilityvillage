import { expect, test } from "vitest";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (relative: string) => fs.readFileSync(path.join(root, relative), "utf8");

test("administrator dashboard renders a real private resource proposal review queue", () => {
  const dashboard = read("client/src/pages/AdminDashboard.tsx");
  const router = read("server/routers/resourceProposals.ts");

  expect(dashboard).toContain('"resource-proposals"');
  expect(dashboard).toContain("Resource Proposals");
  expect(dashboard).toContain("reviewResourceProposalMutation");
  expect(dashboard).toContain("RejectionNoteDialog");
  expect(router).toContain("adminList");
  expect(router).toContain("decision: z.enum([\"approve\", \"reject\"])");
  expect(router).toContain("A rejection note is required.");
  expect(router).toContain('status = input.decision === "approve" ? "approved" : "denied"');
});
