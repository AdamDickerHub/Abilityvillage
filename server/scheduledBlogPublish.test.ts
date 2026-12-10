import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("scheduled blog publisher safeguards", () => {
  const handler = readFileSync(new URL("../server/scheduledBlogPublish.ts", import.meta.url), "utf8");
  const db = readFileSync(new URL("../server/db.ts", import.meta.url), "utf8");

  it("requires the cron identity and makes duplicate retries a successful no-op", () => {
    // Cron identity now comes from the Vercel Cron bearer secret (server/_core/cron.ts).
    expect(handler).toContain("authenticateCronRequest(req)");
    expect(handler).toContain("if (!user?.isCron)");
    expect(handler).toContain("getBlogPostByTitleAdmin(title.trim())");
    expect(handler).toContain("getBlogPostBySlugAdmin(slug)");
    expect(handler).toContain('skipped: "already_exists"');
    expect(db).toContain("export async function getBlogPostByTitleAdmin");
  });
});
