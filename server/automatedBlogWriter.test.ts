import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { retrieveAvailableSources } from "./automatedBlogWriter";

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
    expect(handler).toContain("retrieveAvailableSources(recipe.sources)");
    expect(handler).toContain("No configured authoritative sources were retrievable");
    expect(handler).toContain("Writer output omitted required source references");
    expect(handler).toContain("getBlogPostByTitleAdmin(recipe.title)");
    expect(handler).toContain("source_or_writer_unavailable");
    expect(handler).toContain("Do not add statistics, eligibility rules, deadlines, phone numbers, or services not stated in the sources");
  });

  it("retains a readable authoritative source when another source blocks retrieval", async () => {
    const readableHtml = `<article>${"Official source material ".repeat(20)}</article>`;
    vi.stubGlobal("fetch", vi.fn()
      .mockResolvedValueOnce(new Response(readableHtml, { status: 200 }))
      .mockResolvedValueOnce(new Response("Blocked", { status: 403 })));

    await expect(retrieveAvailableSources([
      { name: "Accessible official source", url: "https://accessible.example.org" },
      { name: "Blocked official source", url: "https://blocked.example.org" },
    ])).resolves.toMatchObject([{ name: "Accessible official source", url: "https://accessible.example.org" }]);
    vi.unstubAllGlobals();
  });

  it("refuses to continue when no configured authoritative source can be retrieved", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Blocked", { status: 403 })));
    await expect(retrieveAvailableSources([{ name: "Blocked official source", url: "https://blocked.example.org" }]))
      .rejects.toThrow("No configured authoritative sources were retrievable");
    vi.unstubAllGlobals();
  });
});
