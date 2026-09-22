import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { buildCrashReport } from "../client/src/lib/crashTelemetry";

const root = "/home/ubuntu/abilityhub";
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

describe("client crash telemetry", () => {
  it("redacts URLs, query values, and email addresses before creating a client report", () => {
    const report = buildCrashReport("window-error", new Error("Failed for https://example.test/private?token=secret at person@example.com"));
    expect(report.message).toBe("Failed for [URL] at [redacted]");
    expect(report.route).toBe("/");
    expect(report.fingerprint).toMatch(/^v1-window-error-[a-z0-9]+$/);
  });

  it("stores a bounded, aggregated crash summary without stack or visitor fields", () => {
    const router = read("server/routers/clientTelemetry.ts");
    const schema = read("drizzle/schema.ts");
    expect(router).toContain("reportCrash: publicProcedure");
    expect(router).toContain("occurrenceCount: existing.occurrenceCount + 1");
    expect(router).toContain("Crash route must not include query parameters");
    expect(router).not.toContain("stack:");
    expect(schema).toContain('mysqlTable("client_crash_events"');
    const crashTable = schema.slice(schema.indexOf('mysqlTable("client_crash_events"'), schema.indexOf("export type ClientCrashEvent"));
    expect(crashTable).not.toMatch(/(?:email|userId|ipAddress|stack)/i);
  });

  it("shows a safe recovery view rather than a verbose stack trace", () => {
    const boundary = read("client/src/components/ErrorBoundary.tsx");
    expect(boundary).toContain("We couldn’t open this page.");
    expect(boundary).toContain("Try again");
    expect(boundary).toContain("Go to homepage");
    expect(boundary).toContain("CrashTelemetryReporter");
    expect(boundary).not.toContain("error?.stack");
    expect(boundary).not.toContain("<pre");
  });
});
