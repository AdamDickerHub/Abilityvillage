import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("automated blog writer safeguards", () => {
  const handler = readFileSync(new URL("./automatedBlogWriter.ts", import.meta.url), "utf8");
  const schema = readFileSync(new URL("../drizzle/schema.ts", import.meta.url), "utf8");
  const entrypoint = readFileSync(new URL("./_core/index.ts", import.meta.url), "utf8");

  it("uses only a task-identity-bound cron callback and idempotent writer records", () => {
    expect(handler).toContain("!user.isCron || !user.taskUid");
    expect(handler).toContain("WHERE schedule_cron_task_uid=${user.taskUid}");
    expect(handler).toContain("already completed today");
    expect(schema).toContain('mysqlTable("automated_blog_writers"');
    expect(schema).toContain('mysqlTable("automated_blog_writer_runs"');
    expect(schema).toContain('uniqueIndex("automated_blog_writer_run_unique")');
    expect(entrypoint).toContain('app.post("/api/scheduled/automated-blog-writer", automatedBlogWriterHandler)');
  });

  it("uses only retrievable authoritative sources, references, duplicate checks, and constrained structured output", () => {
    expect(handler).toContain('model: "gpt-5-mini"');
    expect(handler).toContain("Promise.allSettled(recipe.sources.map(sourceExcerpt))");
    expect(handler).toContain("No configured authoritative sources were retrievable");
    expect(handler).toContain("Writer output omitted required source references");
    expect(handler).toContain("getBlogPostByTitleAdmin(recipe.title)");
    expect(handler).toContain("source_or_writer_unavailable");
    expect(handler).toContain("Do not add statistics, eligibility rules, deadlines, phone numbers, or services not stated in the sources");
  });
});
