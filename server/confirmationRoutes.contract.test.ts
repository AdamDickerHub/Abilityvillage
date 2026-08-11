import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const source = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

describe("submission confirmation-email routes", () => {
  it("wires contact and listing submissions to the configured email helper", () => {
    const router = source("server/routers.ts");
    expect(router).toContain('subject: "We received your Ability Village listing submission"');
    expect(router).toContain('subject: "We received your message — Ability Village"');
    expect(router).toMatch(/void sendEmail\(\{\s*to: input\.email,/);
  });

  it("wires event submission and RSVP confirmations to the configured email helper", () => {
    const events = source("server/routers/events.ts");
    expect(events).toContain('subject: `RSVP confirmed: ${event.title}`');
    expect(events).toContain('subject: "We received your Ability Village event submission"');
    expect(events).toContain("to: input.submitterEmail");
  });
});
