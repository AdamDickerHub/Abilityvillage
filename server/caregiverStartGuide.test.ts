import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("guided Caregiver Hub starting point", () => {
  it("uses plain-language choices, an uncertainty option, private local state, safety framing, and existing resource routes", () => {
    const guide = source("../client/src/components/CaregiverStartGuide.tsx");
    const hub = source("../client/src/pages/Caregivers.tsx");
    expect(guide).toContain("I do not know what is going on");
    expect(guide).toContain("I’m still not sure");
    expect(guide).toContain("unless you choose to save a private starting plan");
    expect(guide).toContain("local emergency services");
    expect(guide).toContain("/tools/appointment-preparation");
    expect(guide).toContain("/tools/caregiver-respite-planner");
    expect(guide).toContain('id="caregiver-situation"');
    expect(guide).toContain('<select id="caregiver-need"');
    expect(guide).toContain('type="checkbox"');
    expect(guide).not.toContain('rounded-full border px-3 py-2');
    expect(hub).toContain("<CaregiverStartGuide />");
    expect(hub).toContain("<CaregiverQuickActions />");
    expect(hub).toContain("#caregiver-practical");
  });
});
