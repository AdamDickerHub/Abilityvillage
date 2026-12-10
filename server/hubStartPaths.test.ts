import { expect, test } from "vitest";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (relative: string) => fs.readFileSync(path.join(root, relative), "utf8");

test("older hubs now lead with a tailored first-step path before optional products", () => {
  // Each hub now uses its own first-step section (Foster Care: a task-based start panel;
  // Self-Advocates: "What do you need today?" choices; Volunteers: the shared GuidedStartCta).
  const expectations = [
    ["client/src/pages/FosterCare.tsx", "What is the decision in front of you?", 'href: "/foster-care/parents"'],
    ["client/src/pages/SelfAdvocates.tsx", "What do you need today?", "SELF_ADVOCACY_TODAY_CHOICES.map"],
    ["client/src/pages/Volunteers.tsx", 'actionLabel="Explore volunteer roles"', 'href="#volunteer-roles"'],
  ] as const;

  for (const [page, firstStep, pathMarker] of expectations) {
    const source = read(page);
    expect(source).toContain(firstStep);
    expect(source).toContain(pathMarker);
    const products = source.indexOf("<HubProductCollection");
    expect(products).toBeGreaterThan(-1);
    expect(source.indexOf(firstStep)).toBeLessThan(products);
    expect(source.indexOf(pathMarker)).toBeLessThan(products);
  }
  expect(read("client/src/pages/Volunteers.tsx")).toContain("<GuidedStartCta");
});
