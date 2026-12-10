import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { retrieveAvailableSources } from "./automatedBlogWriter";

describe("automated blog writer safeguards", () => {
  const handler = readFileSync(new URL("./automatedBlogWriter.ts", import.meta.url), "utf8");
  const schema = readFileSync(new URL("../drizzle/schema.ts", import.meta.url), "utf8");
  // Routes are registered in the shared app factory used by both the dev server and Vercel.
  const entrypoint = readFileSync(new URL("./_core/app.ts", import.meta.url), "utf8");

  it("uses only a task-identity-bound cron callback and idempotent writer records", () => {
    expect(handler).toContain("authenticateCronRequest(req)");
    expect(handler).toContain("!user?.isCron || !user.taskUid");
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
    expect(handler).toContain("https://r.jina.ai/http://");
    expect(handler).toContain("citations remain the canonical URL");
    expect(handler).toContain("No configured authoritative sources were retrievable");
    expect(handler).toContain("Writer output omitted required source references");
    expect(handler).toContain("getBlogPostByTitleAdmin(recipe.title)");
    expect(handler).toContain("source_or_writer_unavailable");
    expect(handler).toContain("Do not add statistics, eligibility rules, deadlines, phone numbers, or services not stated in the sources");
  });

  it("retains a readable authoritative source when another source and its reader fallback both block retrieval", async () => {
    const readableHtml = `<article>${"Official source material ".repeat(20)}</article>`;
    vi.stubGlobal("fetch", vi.fn()
      .mockResolvedValueOnce(new Response(readableHtml, { status: 200 }))
      .mockResolvedValueOnce(new Response("Blocked", { status: 403 }))
      .mockResolvedValueOnce(new Response("Blocked", { status: 403 })));

    await expect(retrieveAvailableSources([
      { name: "Accessible official source", url: "https://accessible.example.org" },
      { name: "Blocked official source", url: "https://blocked.example.org" },
    ])).resolves.toMatchObject([{ name: "Accessible official source", url: "https://accessible.example.org" }]);
    vi.unstubAllGlobals();
  });

  it("reads an authoritative source through the controlled fallback while retaining its canonical citation URL", async () => {
    const readableText = `Title: Official guidance\n\n${"Official source material ".repeat(20)}`;
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response("Access denied", { status: 403 }))
      .mockResolvedValueOnce(new Response(readableText, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(retrieveAvailableSources([
      { name: "Official source", url: "https://official.example.org/guidance" },
    ])).resolves.toEqual([{
      name: "Official source",
      url: "https://official.example.org/guidance",
      text: expect.stringContaining("Official source material"),
    }]);
    expect(fetchMock.mock.calls[1]?.[0]).toBe("https://r.jina.ai/http://https://official.example.org/guidance");
    vi.unstubAllGlobals();
  });

  it("refuses to continue when no configured authoritative source can be retrieved", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Blocked", { status: 403 })));
    await expect(retrieveAvailableSources([{ name: "Blocked official source", url: "https://blocked.example.org" }]))
      .rejects.toThrow("No configured authoritative sources were retrievable");
    vi.unstubAllGlobals();
  });
});
