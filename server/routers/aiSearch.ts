import { z } from "zod";
import { router, publicProcedure } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";
import { getDb } from "../db";
import { searchQueries } from "../../drizzle/schema";

// ─── Comprehensive site map for the AI to reference ───────────────────────────
const SITE_MAP = `
ABILITY VILLAGE — Complete Site Map
Website: abilityvillage.com
Tagline: Your trusted source for answers, resources and support.

== DIRECTORY ==
/directory — Search 28,971+ professionals and organizations across 100+ countries
/directory?q=autism — Search by condition
/directory?region=usa — Filter by region (usa, canada, uk, europe, africa, etc.)

== CONDITIONS A–Z (120+ conditions) ==
/conditions — Full conditions index
Key condition pages (format: /conditions/[slug]):
autism-spectrum-disorder, adhd, down-syndrome, cerebral-palsy, dyslexia, epilepsy,
fragile-x-syndrome, hearing-loss, intellectual-disability, muscular-dystrophy,
rett-syndrome, spina-bifida, traumatic-brain-injury, visual-impairment,
anxiety-disorder, bipolar-disorder, ocd, ptsd, depression, tourette-syndrome,
sensory-processing-disorder, selective-mutism, multiple-sclerosis, schizophrenia,
angelman-syndrome, williams-syndrome, prader-willi-syndrome, dyspraxia,
dyscalculia, dysgraphia, auditory-processing-disorder, spinal-muscular-atrophy,
hydrocephalus, deafblindness, learning-disabilities, nonverbal-learning-disorder,
postpartum-depression, fetal-alcohol-spectrum-disorder

== COMMUNITY HUBS ==
/veterans — Veterans Hub (VA benefits, mental health, housing, employment, legal, women, caregivers)
/veterans/benefits — VA Disability Benefits & Claims
/veterans/mental-health — PTSD, depression, suicide prevention
/veterans/housing — VA home loans, HUD-VASH, adapted housing
/veterans/transportation — DAV, VA transportation, adaptive vehicles
/veterans/employment — VR&E, vocational rehabilitation
/veterans/legal — VA appeals, disability attorneys
/veterans/women — Women veterans resources
/veterans/caregivers — PCAFC, caregiver stipends
/veterans/international — Canada, UK, Australia veteran resources
/veterans/resource-pack — Printable veterans resource pack

/foster-care — Foster Care Hub
/foster-care/parents — Becoming a foster parent
/foster-care/children-disabilities — Fostering children with disabilities
/foster-care/financial — Financial support, stipends, Medicaid
/foster-care/agencies — Finding foster care agencies
/foster-care/legal — Legal rights and protections
/foster-care/transition — Aging out of foster care
/foster-care/adoption — Adoption from foster care
/foster-care/international — International foster care
/foster-care/support — Support groups and respite care
/foster-care/trauma — Trauma-informed parenting
/foster-care/mental-health — Child mental health in foster care
/foster-care/resource-pack — Printable foster care resource pack

/parents — Parents Hub (newly diagnosed, school rights, therapy, financial, emotional support)
/parents/newly-diagnosed — First steps after diagnosis
/parents/school-rights — IEP, 504 plans, IDEA rights
/parents/therapy — Finding therapists and therapy types
/parents/financial — SSI, Medicaid, ABLE accounts
/parents/emotional — Emotional support for parents
/parents/siblings — Supporting siblings
/parents/single-parents — Single parent resources
/parents/international — International parent resources
/parents/resource-pack — Printable parents resource pack

/caregivers — Caregivers Hub (family caregivers, professional, burnout, respite, legal)
/caregivers/family — Family caregiver guide
/caregivers/professional — Professional caregiver credentials
/caregivers/burnout — Caregiver burnout prevention
/caregivers/respite — Respite care options
/caregivers/legal — Legal protections (FMLA, ADA)
/caregivers/financial — Paid caregiver programs
/caregivers/end-of-life — End of life planning
/caregivers/international — International caregiver resources
/caregivers/resource-pack — Printable caregivers resource pack

/self-advocates — Self-Advocates Hub (rights, employment, independent living, voting)
/advocates — Advocates & Legal Hub (disability rights, IEP advocacy, legal aid)
/technology — Assistive Technology Hub (AAC, hearing aids, vision aids, apps, smart home)
/dentistry — Inclusive Dentistry Hub (sensory-friendly, sedation, oral health)
/housing — Housing Hub (Section 8, supported living, group homes, home modifications)
/funding — Funding & Grants Hub (federal, state, Canada, UK/Europe, ABLE, waivers)
/education — Education Hub (early intervention, IEP, 504, college, vocational, homeschooling)

== PLANNING & LEGAL ==
/planning-ahead — Planning Ahead for your child with a disability
/letter-of-intent — Letter of Intent interactive builder
/future-planning — Future Planning Guide
/after-parent-dies — What happens after a parent dies
/special-needs-trust — Special Needs Trust guide
/guardianship — Guardianship guide
/able-accounts — ABLE Accounts guide
/housing-waitlists — Housing waitlists guide

== FREE TOOLS ==
/compare — Condition Comparison Tool (compare 2-3 conditions side by side)
/toolkit — My Disability Toolkit (personalized resource dashboard)
/benefits-calculator — Benefits Eligibility Calculator (SSI, Medicaid, ABLE, etc.)
/iep-prep — IEP Meeting Prep Wizard (customized checklist)
/iep-analyzer — Rate My IEP AI Analyzer (AI reviews your IEP document)
/transition-timeline — Transition Planning Timeline (birth through age 22+)
/tools/speech-progress-tracker — Speech Progress Tracker (track speech therapy progress)
/community/ask — Community Q&A Board (ask questions, get answers)
/es — Spanish Hub (recursos en español)

== RESOURCES ==
/resources — Resource library
/events — Events calendar (conferences, workshops, support groups)
/support-groups — Support Groups directory
/blog — Blog (disability news, research, advocacy)
/find-help — Comprehensive Find Help page
/flyer — Share Ability Village flyer

== ABOUT ==
/about — About Ability Village
/contact — Contact us
/sponsors — Become a sponsor
/volunteers — Volunteer opportunities

== KEY ACRONYMS & TERMS ==
IEP = Individualized Education Program
504 = Section 504 accommodation plan
SSI = Supplemental Security Income
SSDI = Social Security Disability Insurance
ABLE = Achieving a Better Life Experience (tax-advantaged savings account)
SNT = Special Needs Trust
HCBS = Home and Community Based Services waiver
DD = Developmental Disability
ASD = Autism Spectrum Disorder
ADHD = Attention-Deficit/Hyperactivity Disorder
ABA = Applied Behavior Analysis
SLP = Speech-Language Pathologist
OT = Occupational Therapist
PT = Physical Therapist
BCBA = Board Certified Behavior Analyst
PCAFC = Program of Comprehensive Assistance for Family Caregivers (VA)
VR&E = Vocational Rehabilitation and Employment (VA)
FMLA = Family and Medical Leave Act
AAC = Augmentative and Alternative Communication
IDEA = Individuals with Disabilities Education Act
ADA = Americans with Disabilities Act
DREDF = Disability Rights Education & Defense Fund
NDSS = National Down Syndrome Society
ASA = Autism Society of America
`;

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
        // Call LLM with comprehensive site map
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: `You are the AI search assistant for Ability Village (abilityvillage.com) — a comprehensive disability and special needs resource website. Your job is to:
1. Answer the user's question helpfully and compassionately in 2-3 sentences
2. Identify the most relevant pages on the site to redirect them to
3. Suggest 3-4 follow-up questions they might want to ask

Here is the complete site map you can reference:
${SITE_MAP}

IMPORTANT RULES:
- Always be warm, empathetic, and supportive — these are families and individuals dealing with difficult situations
- Return ONLY valid JSON matching the schema exactly
- Include 2-5 relevant page links from the site map above
- If a condition is mentioned, always link to its condition page
- If someone asks about money/benefits/funding, link to /funding and /benefits-calculator
- If someone asks about school/IEP/education, link to /education and /iep-prep
- If someone asks about veterans, link to /veterans
- If someone asks about foster care, link to /foster-care
- If someone asks about caregiving, link to /caregivers
- If someone asks about housing, link to /housing
- If someone asks about legal rights, link to /advocates
- If someone asks about planning for the future, link to /planning-ahead
- Use the acronym list to understand shorthand (IEP, SSI, ABLE, etc.)`,
            },
            {
              role: "user",
              content: query,
            },
          ],
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "search_response",
              strict: true,
              schema: {
                type: "object",
                properties: {
                  answer: {
                    type: "string",
                    description: "A helpful, empathetic 2-3 sentence answer to the user's question"
                  },
                  results: {
                    type: "array",
                    description: "2-5 most relevant pages to redirect the user to",
                    items: {
                      type: "object",
                      properties: {
                        title: { type: "string", description: "Page title" },
                        description: { type: "string", description: "One sentence describing what they'll find" },
                        href: { type: "string", description: "Relative URL path starting with /" },
                        type: {
                          type: "string",
                          enum: ["condition", "hub", "tool", "resource", "planning", "directory"],
                          description: "Category of the page"
                        }
                      },
                      required: ["title", "description", "href", "type"],
                      additionalProperties: false
                    }
                  },
                  followUps: {
                    type: "array",
                    description: "3-4 follow-up questions the user might want to ask",
                    items: { type: "string" }
                  }
                },
                required: ["answer", "results", "followUps"],
                additionalProperties: false
              }
            }
          }
        });

        const content = response.choices?.[0]?.message?.content;
        if (!content) throw new Error("No response from LLM");

        const parsed = JSON.parse(typeof content === "string" ? content : JSON.stringify(content));

        // Track the search query in the database
        try {
          const db = await getDb();
          if (db) {
            await db.insert(searchQueries).values({
              query: query.slice(0, 2000),
              queryNormalized: query.toLowerCase().trim().slice(0, 512),
              sourcePage: sourcePage ?? "home",
              responseSummary: parsed.answer?.slice(0, 512),
              resultCount: parsed.results?.length ?? 0,
              userId: (ctx as any)?.user?.id ?? null,
              userRegion: userRegion ?? null,
              sessionId: sessionId ?? null,
            });
          }
        } catch (dbErr) {
          // Non-fatal — don't fail the search if tracking fails
          console.error("[aiSearch] Failed to track query:", dbErr);
        }

        return parsed as {
          answer: string;
          results: Array<{ title: string; description: string; href: string; type: string }>;
          followUps: string[];
        };

      } catch (err) {
        console.error("[aiSearch] LLM error:", err);
        // Fallback response
        return {
          answer: "I'm here to help you find disability resources on Ability Village. Try searching for a specific condition, benefit, or type of support.",
          results: [
            { title: "Conditions A–Z", description: "Browse 120+ disability conditions with detailed guides", href: "/conditions", type: "condition" },
            { title: "Professional Directory", description: "Find therapists, specialists, and organizations near you", href: "/directory", type: "directory" },
            { title: "Funding & Grants", description: "SSI, Medicaid waivers, ABLE accounts, and grants", href: "/funding", type: "hub" },
            { title: "Benefits Calculator", description: "Find out which benefits you may qualify for", href: "/benefits-calculator", type: "tool" },
          ],
          followUps: ["What benefits does my child qualify for?", "How do I get an IEP?", "Find autism specialists near me", "What is a Special Needs Trust?"]
        };
      }
    }),

  // Admin: get top search queries
  getTopQueries: publicProcedure
    .input(z.object({ limit: z.number().min(1).max(100).default(50) }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      // Get top queries by frequency
      const results = await db.execute(
        `SELECT queryNormalized, COUNT(*) as count, MAX(createdAt) as lastSearched
         FROM search_queries
         GROUP BY queryNormalized
         ORDER BY count DESC
         LIMIT ${input.limit}`
      );
      return (results[0] as unknown) as Array<{ queryNormalized: string; count: number; lastSearched: Date }>;
    }),

  // Admin: get recent searches
  getRecentSearches: publicProcedure
    .input(z.object({ limit: z.number().min(1).max(100).default(50) }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(searchQueries)
        .orderBy(searchQueries.createdAt)
        .limit(input.limit);
    }),
});
