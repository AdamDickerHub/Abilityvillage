import { z } from "zod";
import { router, publicProcedure } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";
import { TRPCError } from "@trpc/server";

const IEP_ANALYSIS_SCHEMA = {
  type: "object",
  properties: {
    overallScore: { type: "number", description: "Overall IEP quality score from 0-100" },
    strengthsCount: { type: "number", description: "Number of strengths identified" },
    issuesCount: { type: "number", description: "Number of issues/gaps identified" },
    strengths: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          description: { type: "string" },
        },
        required: ["title", "description"],
        additionalProperties: false,
      },
    },
    issues: {
      type: "array",
      items: {
        type: "object",
        properties: {
          severity: { type: "string", enum: ["high", "medium", "low"] },
          category: { type: "string", enum: ["goals", "accommodations", "services", "rights", "language", "transition", "other"] },
          title: { type: "string" },
          description: { type: "string" },
          recommendation: { type: "string" },
        },
        required: ["severity", "category", "title", "description", "recommendation"],
        additionalProperties: false,
      },
    },
    missingAccommodations: { type: "array", items: { type: "string" } },
    missingServices: { type: "array", items: { type: "string" } },
    questionsToAsk: { type: "array", items: { type: "string" } },
    summary: { type: "string", description: "2-3 sentence overall summary of the IEP analysis" },
    plainEnglishSummary: {
      type: "object",
      properties: {
        headline: { type: "string", description: "A short, calm parent-friendly headline" },
        explanation: { type: "string", description: "A plain-English explanation of what the IEP says and what it means in everyday terms" },
        goodToKnow: { type: "array", items: { type: "string" }, description: "Up to 3 clear strengths or useful details" },
        priorityNextSteps: { type: "array", items: { type: "string" }, description: "Up to 3 practical next steps or questions" },
      },
      required: ["headline", "explanation", "goodToKnow", "priorityNextSteps"],
      additionalProperties: false,
    },
  },
  required: ["overallScore", "strengthsCount", "issuesCount", "strengths", "issues", "missingAccommodations", "missingServices", "questionsToAsk", "summary", "plainEnglishSummary"],
  additionalProperties: false,
};

export const iepAnalyzerRouter = router({
  analyzeIEP: publicProcedure
    .input(z.object({
      iepText: z.string().min(100).max(20000),
      childAge: z.number().min(3).max(22).optional(),
      primaryCondition: z.string().max(128).optional(),
      state: z.string().max(64).optional(),
    }))
    .mutation(async ({ input }) => {
      const contextInfo = [
        input.childAge ? `Child's age: ${input.childAge}` : "",
        input.primaryCondition ? `Primary disability: ${input.primaryCondition}` : "",
        input.state ? `State: ${input.state}` : "",
      ].filter(Boolean).join(", ");

      const systemPrompt = `You are an expert special education advocate and IEP specialist with 20 years of experience reviewing IEPs under IDEA (Individuals with Disabilities Education Act). 

Your job is to analyze IEP documents and identify:
1. STRENGTHS — what the IEP does well
2. ISSUES — gaps, weak language, missing components, or rights violations
3. MISSING ACCOMMODATIONS — common accommodations that should be present but aren't
4. MISSING SERVICES — related services that should be considered
5. QUESTIONS TO ASK — specific questions parents should raise at the next IEP meeting
6. PLAIN-ENGLISH PARENT SUMMARY — explain what the IEP says in everyday language, what looks useful, and the most important next questions.

Be specific, practical, and parent-friendly. Focus on actionable recommendations. Score the IEP from 0-100 where 70+ is adequate, 85+ is strong, and below 50 needs significant revision.

For plainEnglishSummary, use calm, supportive language at about a sixth-grade reading level. Spell out or briefly explain jargon such as "accommodation," "related service," or "measurable goal." Do not make legal conclusions, diagnose, or state that a school violated the law. Describe concerns as items to clarify, consider, or discuss with the IEP team.

Common IEP issues to watch for:
- Goals that are not SMART (Specific, Measurable, Achievable, Relevant, Time-bound)
- Missing baseline data for goals
- Vague language like "will improve" without measurable criteria
- Missing related services (speech, OT, PT, counseling) for the disability type
- No Extended School Year (ESY) consideration
- Missing transition planning for students 14+
- Placement not justified as Least Restrictive Environment (LRE)
- Missing behavior intervention plan (BIP) when behavior impacts learning
- No mention of assistive technology evaluation
- Missing Prior Written Notice (PWN) references`;

      const userPrompt = `Please analyze the following IEP document${contextInfo ? ` (${contextInfo})` : ""}:

---
${input.iepText}
---

Provide a comprehensive analysis following the JSON schema. Be specific about which sections of the IEP have issues and give concrete, actionable recommendations.`;

      try {
        const response = await invokeLLM({
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "iep_analysis",
              strict: true,
              schema: IEP_ANALYSIS_SCHEMA,
            },
          },
        });

        const content = response.choices?.[0]?.message?.content;
        if (!content) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "No response from AI" });

        const analysis = typeof content === "string" ? JSON.parse(content) : content;
        return analysis;
      } catch (err) {
        if (err instanceof TRPCError) throw err;
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "AI analysis failed. Please try again." });
      }
    }),
});
