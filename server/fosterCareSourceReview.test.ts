import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("quarterly foster-care source review", () => {
  const handler = readFileSync(new URL("../server/scheduledFosterCareSourceReview.ts", import.meta.url), "utf8");
  // Routes are registered on the shared Express app (server/_core/app.ts) since the Vercel move.
  const entrypoint = readFileSync(new URL("../server/_core/app.ts", import.meta.url), "utf8");
  const schema = readFileSync(new URL("../drizzle/schema.ts", import.meta.url), "utf8");

  it("uses a cron-only callback and resolves the monitor by the authenticated task UID", () => {
    expect(entrypoint).toContain('app.post("/api/scheduled/foster-care-source-review", fosterCareSourceReviewHandler)');
    expect(handler).toContain("if (!user?.isCron || !user.taskUid)");
    expect(handler).toContain("WHERE schedule_cron_task_uid=${user.taskUid}");
  });

  it("is idempotent for heartbeat retries and does not auto-change site copy", () => {
    expect(schema).toContain("foster_care_source_review_period_unique");
    expect(handler).toContain("already reviewed this quarter");
    expect(handler).toContain("never edits user-facing text or database content automatically");
    expect(handler).not.toContain("publishDraft");
  });

  it("records a review outcome and alerts the owner for human follow-up", () => {
    expect(handler).toContain("source_unavailable");
    expect(handler).toContain("needs_review");
    expect(handler).toContain("notifyOwner");
    expect(handler).toContain("Foster-care source monitoring");
  });
});
