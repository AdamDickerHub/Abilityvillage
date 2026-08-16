import { expect, test } from "vitest";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (relative: string) => fs.readFileSync(path.join(root, relative), "utf8");

test("older hubs now lead with a tailored first-step path before optional products", () => {
  const expectations = [
    ["client/src/pages/FosterCare.tsx", "Explore foster care paths", "/foster-care/parents"],
    ["client/src/pages/SelfAdvocates.tsx", "Start with your rights", "/self-advocates/rights"],
    ["client/src/pages/Volunteers.tsx", "Explore volunteer roles", "#volunteer-roles"],
  ] as const;

  for (const [page, actionLabel, href] of expectations) {
    const source = read(page);
    expect(source).toContain("GuidedStartCta");
    expect(source).toContain(`actionLabel=\"${actionLabel}\"`);
    expect(source).toContain(`href=\"${href}\"`);
    expect(source.indexOf("GuidedStartCta")).toBeLessThan(source.indexOf("HubProductCollection title"));
  }
});
