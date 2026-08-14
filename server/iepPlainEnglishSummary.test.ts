import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";

const { invokeMock } = vi.hoisted(() => ({ invokeMock: vi.fn() }));

vi.mock("./_core/llm", () => ({ invokeLLM: invokeMock }));

import { iepAnalyzerRouter } from "./routers/iepAnalyzer";

describe("plain-English IEP summaries", () => {
  it("asks the analyzer for a parent-friendly structured summary and returns it", async () => {
    invokeMock.mockResolvedValueOnce({
      choices: [{
        message: {
          content: JSON.stringify({
            overallScore: 72,
            strengthsCount: 1,
            issuesCount: 1,
            strengths: [{ title: "Clear service schedule", description: "The plan lists weekly speech support." }],
            issues: [{ severity: "medium", category: "goals", title: "Goal needs clearer measurement", description: "The goal does not show a baseline.", recommendation: "Ask the team to add starting data and a clear target." }],
            missingAccommodations: [],
            missingServices: [],
            questionsToAsk: ["What starting data will be used to measure progress?"],
            summary: "The plan includes useful services but needs a clearer way to measure one goal.",
            plainEnglishSummary: {
              headline: "A useful plan that needs one clearer goal",
              explanation: "Your child will receive speech support. One goal should explain the starting point and how the school will know progress is happening.",
              goodToKnow: ["Speech support is listed every week."],
              priorityNextSteps: ["Ask for starting data and a specific progress target."],
            },
          }),
        },
      }],
    });

    const caller = iepAnalyzerRouter.createCaller({ user: null } as never);
    const result = await caller.analyzeIEP({ iepText: "A".repeat(160) });

    expect(result.plainEnglishSummary.headline).toContain("clearer goal");
    expect(result.plainEnglishSummary.priorityNextSteps).toHaveLength(1);
    const systemPrompt = invokeMock.mock.calls[0]?.[0]?.messages?.[0]?.content as string;
    expect(systemPrompt).toContain("PLAIN-ENGLISH PARENT SUMMARY");
    expect(systemPrompt).toContain("sixth-grade reading level");
  });

  it("renders the parent-facing plain-English summary card with an appropriate limitation", () => {
    const source = readFileSync("client/src/pages/IEPAnalyzer.tsx", "utf8");
    expect(source).toContain("In Plain English");
    expect(source).toContain("Parent-friendly guide");
    expect(source).toContain("not legal or medical advice");
    expect(source).toContain("priorityNextSteps");
  });
});
