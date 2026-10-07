import { z } from "zod";
import { asc, count, desc, eq, max } from "drizzle-orm";
import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import { invokeLLM } from "../_core/llm";
import { getDb } from "../db";
import { blogPosts, communityQuestions, events, searchQueries } from "../../drizzle/schema";
import { conditions } from "../../client/src/data/conditions";

export const AI_RESULT_TYPES = [
  "condition", "hub", "tool", "resource", "planning", "directory", "article", "event", "community",
] as const;

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
  return next();
});

type SearchInsightResponse = {
  answer: string;
  results: Array<{ title: string; description: string; href: string; type: (typeof AI_RESULT_TYPES)[number] }>;
  followUps: string[];
};

async function recordSearchInsight(input: { query: string; sourcePage?: string; userRegion?: string; sessionId?: string; userId?: number | null; response: SearchInsightResponse }) {
  try {
    const db = await getDb();
    if (!db) return;
    const retentionUntil = new Date();
    retentionUntil.setFullYear(retentionUntil.getFullYear() + 1);
    await db.insert(searchQueries).values({
      query: input.query.slice(0, 2000),
      queryNormalized: input.query.toLowerCase().trim().slice(0, 512),
      sourcePage: input.sourcePage ?? "home",
      responseSummary: input.response.answer?.slice(0, 512),
      resultCount: input.response.results?.length ?? 0,
      primaryResultHref: input.response.results?.[0]?.href ?? null,
      resultTypes: input.response.results?.map(result => result.type).join(",").slice(0, 256) || null,
      userId: input.userId ?? null,
      userRegion: input.userRegion ?? null,
      sessionId: input.sessionId ?? null,
      retentionUntil,
    });
  } catch (dbError) {
    console.error("[aiSearch] Failed to track private search insight:", dbError);
  }
}

// Condition names and exact slugs are generated from the same source used by the Conditions A–Z page.
// This prevents condition routing from drifting when new condition pages are added.
export const CONDITION_INDEX = conditions
  .map((condition) => {
    const aliases = condition.alsoKnownAs?.length ? `; also known as ${condition.alsoKnownAs.join(", ")}` : "";
    return `${condition.name} → /conditions/${condition.slug}${aliases}`;
  })
  .join("\n");

// Curated public routes. Keep this focused on visitor-facing destinations; account-only implementation routes
// are intentionally excluded so the assistant never directs a visitor into a protected workflow.
export const CORE_SITE_MAP = `
ABILITY VILLAGE — CURRENT CONTENT DIRECTORY
Website: https://abilityvillage.com
Tagline: Your trusted source for answers, resources and support.

== FIND PROFESSIONAL SUPPORT ==
/directory — Search 39,504+ professionals and organizations across 100+ countries. Use /directory?q=[term] for a condition, service, organization, coach, or keyword.
/professionals — Professional support overview, including a dedicated coaches section.
/dentistry — Inclusive dentistry hub. Related guides: /dentistry/sensory-friendly, /dentistry/sedation, /dentistry/oral-health, /dentistry/insurance, /dentistry/international, /dentistry/resource-pack.

== CONDITIONS A–Z ==
/conditions — Full index of 120+ disability and special-needs conditions. Every condition detail page has guidance on signs, supports, therapy, school rights, financial benefits, daily living, FAQs, and related books.
When a condition is named, use its exact route from the condition index below.

== FAMILY & COMMUNITY HUBS ==
/parents — Parents hub. Key pages: /parents/newly-diagnosed, /parents/school-rights, /parents/therapy, /parents/financial, /parents/emotional, /parents/siblings, /parents/single-parents, /parents/international, /parents/resource-pack.
/caregivers — Caregivers hub. Key pages: /caregivers/family, /caregivers/professional, /caregivers/burnout, /caregivers/respite, /caregivers/legal-financial, /caregivers/paid-programs, /caregivers/end-of-life, /caregivers/international, /caregivers/benefits-guide, /caregivers/resource-pack.
/veterans — Veterans hub. Key pages: /veterans/benefits, /veterans/benefits-guide, /veterans/mental-health, /veterans/housing, /veterans/transportation, /veterans/employment, /veterans/legal, /veterans/women, /veterans/caregivers, /veterans/international, /veterans/resource-pack.
/foster-care — Foster Care hub. Key pages: /foster-care/parents, /foster-care/children-disabilities, /foster-care/financial, /foster-care/agencies, /foster-care/legal, /foster-care/transition, /foster-care/adoption, /foster-care/support, /foster-care/trauma, /foster-care/mental-health, /foster-care/international, /foster-care/resource-pack.
/self-advocates — Self-Advocates hub. Key pages: /self-advocates/rights, /self-advocates/employment, /self-advocates/housing, /self-advocates/healthcare, /self-advocates/college, /self-advocates/voting, /self-advocates/international, /self-advocates/resource-pack.
/advocates — Advocates & Legal hub. Key pages: /advocates/ada, /advocates/iep, /advocates/employment, /advocates/housing, /advocates/legal-aid, /advocates/international, /advocates/resource-pack.
/volunteers — Volunteer opportunities and ways to get involved.

== EDUCATION ==
/education — Education hub, covering early intervention through college and vocational training.
/education/iep — IEP rights, meetings, and support.
/education/504 — Section 504 accommodations.
/education/early-intervention — Early intervention support.
/education/college — College accommodations and disability support offices.
/education/vocational — Vocational, transition, and employment preparation.
/education/homeschooling — Homeschooling guidance.
/education/international — Education rights and supports outside the U.S.
/education/school-options-guide — Supportive Minds School Options Parent Guide.
/education/school-questions-checklist — Interactive questions-to-ask-a-school checklist.
/education/therapist-questions-checklist — Interactive questions-to-ask-a-therapist checklist.
/education/resource-pack — Printable education resource pack.
/iep-prep — IEP Meeting Prep Wizard.
/iep-analyzer — Rate My IEP AI Analyzer.

== FUNDING, BENEFITS & HOUSING ==
/funding — Funding & grants hub. Key pages: /funding/federal, /funding/states, /funding/waivers, /funding/grants, /funding/able-trusts, /funding/canada, /funding/uk-europe, /funding/international.
/benefits-guide — Disability Benefits Guide: SSI, SSDI, Medicaid, ABLE accounts, special needs trusts, and state programs.
/benefits-calculator — Benefits Eligibility Calculator.
/financial-benefits — Financial benefits overview.
/grants — Grants and financial assistance.
/housing — Housing hub. Key pages: /housing/section-8, /housing/supported-living, /housing/group-homes, /housing/modifications, /housing/aging-out, /housing/senior, /housing/veterans, /housing/international, /housing/provider-checklist, /housing/resource-pack.
/housing-waitlists — Housing waitlists guide.

== ASSISTIVE TECHNOLOGY, HEALTH & DAILY LIVING ==
/technology — Assistive Technology hub. Key pages: /technology/aac, /technology/hearing, /technology/vision, /technology/mobility, /technology/apps, /technology/schools, /technology/funding, /technology/resource-pack.
/womens-health — Women’s Health Resource Hub. Key postpartum pages: /womens-health/postpartum and /womens-health/postpartum-checklist. For non-emergency postpartum information, support, and local referrals, Postpartum Support International (PSI) HelpLine: call 1-800-944-4773 (press 1 En Español or 2 English); text “Help” to 800-944-4773 in English or 971-203-7773 en Español. PSI is not a crisis hotline. For immediate danger call emergency services; in the U.S. call or text 988 for emotional crisis support.
/tools/speech-progress-tracker — Speech Progress Tracker for caregivers, families, and speech-language professionals; includes profiles, practice, progress reports, picture naming, audio recording, and time-limited SLP sharing.
/compare — Compare conditions side by side.
/toolkit — My Disability Toolkit personalized resource dashboard.

== PLANNING, LEGAL & LIFE TRANSITIONS ==
/planning-ahead — Long-term planning for a child or adult with a disability.
/letter-of-intent — Interactive Letter of Intent builder.
/future-planning — Future Planning Guide.
/after-parent-dies — Immediate and future-care guidance after a parent dies.
/future-care-plan — Future Care Plan workspace.
/special-needs-trust — Special Needs Trust guide.
/guardianship — Guardianship guide.
/able-accounts — ABLE Accounts guide.
/transition-timeline — Transition Planning Timeline from birth through adulthood.
/playbooks — Life-stage planning playbooks: /playbooks/early-intervention, /playbooks/school-age, /playbooks/transition, /playbooks/adult, /playbooks/senior.

== RESOURCES, COMMUNITY & UPDATES ==
/resources — Central resource library.
/resources/parent-library — Parent Resource Library with resource packs, printable tools, guides, and checklists.
/community/ask — Community Q&A board with parent, caregiver, veteran, housing, foster-care, education, and technology discussions.
/events — Events calendar for webinars, conferences, support groups, workshops, and adaptive sports.
/events/submit — Submit an event for admin approval.
/support-groups — Support groups directory.
/blog — News, guides, research, and advocacy articles.
/find-help — Comprehensive Find Help guide.
/crisis — Urgent crisis resources. For immediate danger, tell the visitor to call their local emergency number; in the U.S. and Canada, 988 is the crisis and suicide lifeline.
/es — Spanish-language resources.

== ABOUT & PARTICIPATION ==
/about — About Ability Village.
/about/fact-sheet — Press and fact sheet.
/contact — Contact Ability Village.
/sponsors — Sponsor and partnership information.
/list-your-practice — Submit a professional or organization for admin review.
`;

function compact(value: string | null | undefined, maxLength = 180): string {
  return (value ?? "").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function csvCell(value: unknown): string {
  const raw = value instanceof Date ? value.toISOString() : String(value ?? "");
  const guarded = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  return `"${guarded.replace(/"/g, '""')}"`;
}

async function buildLiveContentIndex(): Promise<string> {
  const db = await getDb();
  if (!db) return "Live articles, events, and community discussions are temporarily unavailable. Use the public routes above.";

  try {
    const [recentArticles, upcomingEvents, popularQuestions] = await Promise.all([
      db.select({ slug: blogPosts.slug, title: blogPosts.title, category: blogPosts.category, excerpt: blogPosts.excerpt })
        .from(blogPosts)
        .where(eq(blogPosts.published, true))
        .orderBy(desc(blogPosts.publishedAt), desc(blogPosts.id))
        .limit(16),
      db.select({ id: events.id, title: events.title, dateDisplay: events.dateDisplay, dateStart: events.dateStart, eventType: events.eventType, isVirtual: events.isVirtual })
        .from(events)
        .where(eq(events.status, "upcoming"))
        .orderBy(asc(events.dateStart), asc(events.id))
        .limit(16),
      db.select({ id: communityQuestions.id, title: communityQuestions.title, conditionTag: communityQuestions.conditionTag, roleTag: communityQuestions.roleTag, answerCount: communityQuestions.answerCount })
        .from(communityQuestions)
        .where(eq(communityQuestions.status, "active"))
        .orderBy(desc(communityQuestions.upvotes), desc(communityQuestions.answerCount), desc(communityQuestions.id))
        .limit(15),
    ]);

    const articles = recentArticles.length
      ? recentArticles.map((article) => `- ${article.title} → /blog/${article.slug} (${article.category}; ${compact(article.excerpt)})`).join("\n")
      : "- No published articles currently available.";
    const calendar = upcomingEvents.length
      ? upcomingEvents.map((event) => `- ${event.title} → /events/${event.id} (${event.eventType}; ${event.dateDisplay ?? event.dateStart}${event.isVirtual ? "; virtual" : ""})`).join("\n")
      : "- No upcoming events currently available.";
    const questions = popularQuestions.length
      ? popularQuestions.map((question) => `- ${question.title} → /community/ask?q=${question.id} (${question.roleTag ?? "community"}; ${question.conditionTag ?? "general"}; ${question.answerCount} answers)`).join("\n")
      : "- No active community questions currently available.";

    return `
== LIVE CONTENT (generated at search time) ==
RECENT PUBLISHED BLOG ARTICLES:
${articles}

UPCOMING EVENTS:
${calendar}

ACTIVE COMMUNITY QUESTIONS:
${questions}
`;
  } catch (error) {
    console.error("[aiSearch] Could not build live content index:", error);
    return "Live articles, events, and community discussions are temporarily unavailable. Use the public routes above.";
  }
}

export const aiSearchRouter = router({
  search: publicProcedure
    .input(z.object({
      query: z.string().min(1).max(500),
      sourcePage: z.string().optional().default("home"),
      userRegion: z.string().optional(),
      sessionId: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const { query, sourcePage, userRegion, sessionId } = input;

      try {
        const liveContentIndex = await buildLiveContentIndex();
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: `You are the AI search assistant for Ability Village (abilityvillage.com), a comprehensive global disability and special-needs resource website. Help visitors find the best existing Ability Village resources.

${CORE_SITE_MAP}

== CONDITION INDEX ==
${CONDITION_INDEX}

${liveContentIndex}

RESPONSE RULES:
- Be warm, respectful, strengths-based, and practical. Answer in 2–4 concise sentences; do not diagnose, promise outcomes, or present information as legal, medical, or financial advice.
- Return only routes listed in the content directory, condition index, or live content index. Never invent a URL.
- Provide 2–5 results, ordered from the most specific destination to broader support.
- If a condition is named, link to its exact condition route from CONDITION INDEX whenever available.
- Match key intents to the most specific pages: money/benefits → /benefits-guide and /benefits-calculator; IEP/school → /education, /education/iep, and /iep-prep; college accommodations → /education/college; veterans → /veterans and the relevant veterans subpage; foster care → /foster-care and relevant subpage; caregiving → /caregivers and relevant subpage; housing → /housing and relevant subpage; legal rights → /advocates; long-term planning → /planning-ahead or /future-care-plan; speech practice/SLP sharing → /tools/speech-progress-tracker.
- Use a current live blog article, event, or community question only when it closely matches the visitor’s request.
- For urgent self-harm, suicide, abuse, or immediate danger, lead with emergency support: call local emergency services; in the U.S. and Canada, call or text 988. Then include /crisis.
- For postpartum, perinatal, maternal mental-health, or PSI requests, direct visitors to /womens-health/postpartum. Describe PSI as a non-emergency information, support, and local-referral resource; use emergency services or 988 when there is immediate danger or emotional crisis.
- Use acronym knowledge: IEP = Individualized Education Program; 504 = Section 504 accommodation plan; SSI = Supplemental Security Income; SSDI = Social Security Disability Insurance; ABLE = Achieving a Better Life Experience savings account; SNT = Special Needs Trust; HCBS = Home and Community-Based Services; ASD = Autism Spectrum Disorder; ADHD = Attention-Deficit/Hyperactivity Disorder; ABA = Applied Behavior Analysis; SLP = Speech-Language Pathologist; OT = Occupational Therapist; PT = Physical Therapist; BCBA = Board Certified Behavior Analyst; PCAFC = Program of Comprehensive Assistance for Family Caregivers; VR&E = Vocational Rehabilitation and Employment; FMLA = Family and Medical Leave Act; AAC = Augmentative and Alternative Communication; IDEA = Individuals with Disabilities Education Act.
- Return ONLY valid JSON matching the schema exactly.`,
            },
            { role: "user", content: query },
          ],
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "search_response",
              strict: true,
              schema: {
                type: "object",
                properties: {
                  answer: { type: "string", description: "A helpful, empathetic 2–4 sentence answer" },
                  results: {
                    type: "array",
                    description: "2–5 relevant current Ability Village destinations",
                    items: {
                      type: "object",
                      properties: {
                        title: { type: "string" },
                        description: { type: "string" },
                        href: { type: "string", description: "A relative Ability Village URL beginning with /" },
                        type: { type: "string", enum: [...AI_RESULT_TYPES] },
                      },
                      required: ["title", "description", "href", "type"],
                      additionalProperties: false,
                    },
                  },
                  followUps: { type: "array", items: { type: "string" }, description: "3–4 useful related questions" },
                },
                required: ["answer", "results", "followUps"],
                additionalProperties: false,
              },
            },
          },
        });

        const content = response.choices?.[0]?.message?.content;
        if (!content) throw new Error("No response from LLM");
        const parsed = JSON.parse(typeof content === "string" ? content : JSON.stringify(content));

        const typedResponse = parsed as SearchInsightResponse;
        await recordSearchInsight({ query, sourcePage, userRegion, sessionId, userId: (ctx as any)?.user?.id ?? null, response: typedResponse });
        return typedResponse;
      } catch (error) {
        console.error("[aiSearch] LLM error:", error);
        const fallback: SearchInsightResponse = {
          answer: "I’m here to help you find current disability resources across Ability Village. Start with a condition, benefit, school need, housing concern, or type of support.",
          results: [
            { title: "Conditions A–Z", description: "Browse 120+ detailed condition guides", href: "/conditions", type: "condition" as const },
            { title: "Professional Directory", description: "Find professionals and organizations worldwide", href: "/directory", type: "directory" as const },
            { title: "Disability Benefits Guide", description: "Explore SSI, Medicaid, ABLE, and other benefits", href: "/benefits-guide", type: "resource" as const },
            { title: "Find Help", description: "Choose the right Ability Village support path", href: "/find-help", type: "resource" as const },
          ],
          followUps: ["What benefits could I explore?", "How do I prepare for an IEP meeting?", "Find autism specialists near me", "What housing options are available?"],
        };
        await recordSearchInsight({ query, sourcePage, userRegion, sessionId, userId: (ctx as any)?.user?.id ?? null, response: fallback });
        return fallback;
      }
    }),

  getTopQueries: adminProcedure
    .input(z.object({ limit: z.number().min(1).max(100).default(50) }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      const results = await db.execute(
        `SELECT queryNormalized, COUNT(*) as count, MAX(createdAt) as lastSearched FROM search_queries GROUP BY queryNormalized ORDER BY count DESC LIMIT ${input.limit}`,
      );
      return (results[0] as unknown) as Array<{ queryNormalized: string; count: number; lastSearched: Date }>;
    }),

  getTopicFrequency: adminProcedure
    .input(z.object({
      insightStatus: z.enum(["new", "reviewing", "planned", "addressed", "not_actionable"]).optional(),
      limit: z.number().int().min(1).max(25).default(10),
    }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];

      const fields = {
        topic: searchQueries.queryNormalized,
        count: count(searchQueries.id),
        lastSearched: max(searchQueries.createdAt),
      };
      return input.insightStatus
        ? db.select(fields).from(searchQueries).where(eq(searchQueries.insightStatus, input.insightStatus)).groupBy(searchQueries.queryNormalized).orderBy(desc(count(searchQueries.id))).limit(input.limit)
        : db.select(fields).from(searchQueries).groupBy(searchQueries.queryNormalized).orderBy(desc(count(searchQueries.id))).limit(input.limit);
    }),

  getRecentSearches: adminProcedure
    .input(z.object({ limit: z.number().min(1).max(100).default(50) }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(searchQueries).orderBy(desc(searchQueries.createdAt)).limit(input.limit);
    }),

  getInsights: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) return { total: 0, pending: 0, noResult: 0, dueForRetentionReview: 0 };
    const rows = await db.select().from(searchQueries).orderBy(desc(searchQueries.createdAt)).limit(500);
    const now = new Date();
    return {
      total: rows.length,
      pending: rows.filter(row => row.insightStatus === "new" || row.insightStatus === "reviewing").length,
      noResult: rows.filter(row => (row.resultCount ?? 0) === 0).length,
      dueForRetentionReview: rows.filter(row => row.retentionUntil && row.retentionUntil <= now).length,
    };
  }),

  exportInsights: adminProcedure
    .input(z.object({
      insightStatus: z.enum(["new", "reviewing", "planned", "addressed", "not_actionable"]).optional(),
      limit: z.number().int().min(1).max(1000).default(1000),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Search insights are temporarily unavailable" });

      const fields = {
        id: searchQueries.id,
        query: searchQueries.query,
        sourcePage: searchQueries.sourcePage,
        resultCount: searchQueries.resultCount,
        primaryResultHref: searchQueries.primaryResultHref,
        resultTypes: searchQueries.resultTypes,
        insightStatus: searchQueries.insightStatus,
        adminNotes: searchQueries.adminNotes,
        createdAt: searchQueries.createdAt,
        reviewedAt: searchQueries.reviewedAt,
        retentionUntil: searchQueries.retentionUntil,
      };
      const rows = input.insightStatus
        ? await db.select(fields).from(searchQueries).where(eq(searchQueries.insightStatus, input.insightStatus)).orderBy(desc(searchQueries.createdAt)).limit(input.limit)
        : await db.select(fields).from(searchQueries).orderBy(desc(searchQueries.createdAt)).limit(input.limit);

      const header = [
        "Search ID",
        "Search question",
        "Source page",
        "Result count",
        "Primary route",
        "Result types",
        "Insight status",
        "Private admin notes",
        "Searched at (UTC)",
        "Reviewed at (UTC)",
        "Retention review date (UTC)",
      ];
      const csv = [header, ...rows.map(row => [
        row.id,
        row.query,
        row.sourcePage,
        row.resultCount,
        row.primaryResultHref,
        row.resultTypes,
        row.insightStatus,
        row.adminNotes,
        row.createdAt,
        row.reviewedAt,
        row.retentionUntil,
      ])].map(line => line.map(csvCell).join(",")).join("\r\n");

      return { csv, rowCount: rows.length };
    }),

  exportTopicFrequency: adminProcedure
    .input(z.object({
      insightStatus: z.enum(["new", "reviewing", "planned", "addressed", "not_actionable"]).optional(),
      limit: z.number().int().min(1).max(500).default(500),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Search insights are temporarily unavailable" });

      const fields = {
        topic: searchQueries.queryNormalized,
        searchCount: count(searchQueries.id),
        lastSearched: max(searchQueries.createdAt),
      };
      const rows = input.insightStatus
        ? await db.select(fields).from(searchQueries).where(eq(searchQueries.insightStatus, input.insightStatus)).groupBy(searchQueries.queryNormalized).orderBy(desc(count(searchQueries.id))).limit(input.limit)
        : await db.select(fields).from(searchQueries).groupBy(searchQueries.queryNormalized).orderBy(desc(count(searchQueries.id))).limit(input.limit);

      const header = ["Normalized search topic", "Search count", "Last searched (UTC)", "Insight status filter"];
      const statusLabel = input.insightStatus ?? "all statuses";
      const csv = [header, ...rows.map(row => [row.topic, row.searchCount, row.lastSearched, statusLabel])]
        .map(line => line.map(csvCell).join(","))
        .join("\r\n");

      return { csv, rowCount: rows.length };
    }),

  updateInsight: adminProcedure
    .input(z.object({ id: z.number().int().positive(), insightStatus: z.enum(["new", "reviewing", "planned", "addressed", "not_actionable"]), adminNotes: z.string().max(2000).optional() }))
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db.update(searchQueries).set({ insightStatus: input.insightStatus, adminNotes: input.adminNotes ?? null, reviewedByUserId: ctx.user.id, reviewedAt: new Date() }).where(eq(searchQueries.id, input.id));
      return { success: true };
    }),
});
