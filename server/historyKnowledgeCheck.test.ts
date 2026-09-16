import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const readProjectFile = (relativePath: string) =>
  fs.readFileSync(path.resolve(process.cwd(), relativePath), "utf8");

describe("History Resource Hub knowledge check", () => {
  it("uses a browser-local, no-score learning interaction with explanatory feedback", () => {
    const component = readProjectFile("client/src/components/HistoryKnowledgeCheck.tsx");
    expect(component).toContain("There is no score.");
    expect(component).toContain("useState<Record<number, number>>({})");
    expect(component).toContain("Let’s look again.");
    expect(component).toContain("wrong to blame a whole religion or group");
  });

  it("places the interactive check after the lesson reflection and before adult guidance", () => {
    const page = readProjectFile("client/src/pages/History911.tsx");
    const quizIndex = page.indexOf("<HistoryKnowledgeCheck />");
    expect(quizIndex).toBeGreaterThan(page.indexOf('id="remembering"'));
    expect(quizIndex).toBeLessThan(page.indexOf('id="grown-ups"'));
  });
});
