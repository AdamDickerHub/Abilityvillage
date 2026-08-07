/* Transition Planning Timeline
 * Interactive age-based timeline (Birth through 22+) showing key milestones,
 * therapies, benefits, school transitions, and planning steps for each life stage.
 * Condition-aware: select a condition to see condition-specific notes.
 */
import { useState, useMemo } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { conditions } from "@/data/conditions";
import {
  ChevronRight, Baby, BookOpen, GraduationCap, Briefcase,
  Home, Heart, DollarSign, Scale, CheckCircle, ArrowRight, Star
} from "lucide-react";

interface TimelineStage {
  id: string;
  ageRange: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  milestones: string[];
  therapies: string[];
  benefits: string[];
  schoolRights: string[];
  planningSteps: string[];
  resources: { name: string; url: string }[];
}

const STAGES: TimelineStage[] = [
  {
    id: "birth-3",
    ageRange: "Birth – 3",
    label: "Early Intervention",
    icon: <Baby className="h-5 w-5" />,
    color: "oklch(0.72 0.15 55)",
    milestones: [
      "Developmental screening at 9, 18, and 24–30 months",
      "Diagnosis or developmental delay identified",
      "Referral to Early Intervention (EI) program",
      "Individualized Family Service Plan (IFSP) created",
      "Begin therapy services (speech, OT, PT, developmental)",
    ],
    therapies: [
      "Speech-Language Therapy",
      "Occupational Therapy (OT)",
      "Physical Therapy (PT)",
      "Developmental Therapy",
      "ABA Therapy (for autism)",
      "Vision/Hearing Services",
    ],
    benefits: [
      "IDEA Part C — Free Early Intervention services",
      "Medicaid / CHIP for healthcare coverage",
      "SSI (if disability is severe and income qualifies)",
      "WIC nutrition program",
    ],
    schoolRights: [
      "IDEA Part C guarantees free EI services in natural environments",
      "IFSP must be reviewed every 6 months",
      "Transition planning to preschool must begin at age 2½",
      "Services provided in the home, daycare, or community settings",
    ],
    planningSteps: [
      "Request a developmental evaluation from your state's EI program",
      "Attend all IFSP meetings and bring a support person",
      "Document all evaluations, reports, and correspondence",
      "Start a disability binder to organize records",
      "Connect with parent support groups for your child's condition",
      "Begin researching preschool options for age 3",
    ],
    resources: [
      { name: "Find Your State's EI Program", url: "https://www.cdc.gov/ncbddd/actearly/parents/states.html" },
      { name: "IDEA Early Intervention Guide", url: "https://sites.ed.gov/idea/regs/c" },
      { name: "Zero to Three", url: "https://www.zerotothree.org" },
    ],
  },
  {
    id: "3-5",
    ageRange: "Ages 3–5",
    label: "Preschool",
    icon: <Star className="h-5 w-5" />,
    color: "oklch(0.60 0.15 30)",
    milestones: [
      "Transition from IDEA Part C (EI) to IDEA Part B (school-based)",
      "Eligibility evaluation for special education services",
      "IEP (Individualized Education Program) created",
      "Placement in least restrictive environment (LRE)",
      "Begin preschool with related services",
    ],
    therapies: [
      "School-based Speech Therapy",
      "School-based OT and PT",
      "ABA Therapy (in school or clinic)",
      "Social Skills Groups",
      "Feeding Therapy if needed",
    ],
    benefits: [
      "IDEA Part B — Free Appropriate Public Education (FAPE)",
      "Medicaid EPSDT (Early Periodic Screening)",
      "Medicaid HCBS Waiver (apply early — long waitlists)",
      "CHIP or Medicaid health coverage",
      "SSI if eligible",
    ],
    schoolRights: [
      "Free preschool for children with disabilities starting at age 3",
      "IEP must be in place before services begin",
      "Annual IEP review required",
      "Right to Extended School Year (ESY) if regression is a concern",
      "Parents are equal IEP team members",
    ],
    planningSteps: [
      "Request a full evaluation from the school district at age 2½",
      "Attend the transition IEP meeting before age 3",
      "Apply for Medicaid Waiver NOW — waitlists can be 5–10 years",
      "Explore private therapy options to supplement school services",
      "Research kindergarten options and inclusion programs",
      "Open an ABLE account for tax-free savings",
    ],
    resources: [
      { name: "IDEA Preschool Services", url: "https://sites.ed.gov/idea/regs/b" },
      { name: "Wrightslaw — IEP Guide", url: "https://www.wrightslaw.com/info/iep.index.htm" },
      { name: "ABLE Account Finder", url: "https://www.ablenrc.org" },
    ],
  },
  {
    id: "6-11",
    ageRange: "Ages 6–11",
    label: "Elementary School",
    icon: <BookOpen className="h-5 w-5" />,
    color: "oklch(0.55 0.15 140)",
    milestones: [
      "Annual IEP reviews and triennial re-evaluations",
      "Establish accommodations for standardized testing",
      "Social skills development and peer relationships",
      "Begin self-advocacy skills (age-appropriate)",
      "Explore extracurricular activities and adaptive sports",
    ],
    therapies: [
      "Continued school-based therapies",
      "Social Skills Training",
      "Behavioral Support (BIP if needed)",
      "Reading/Learning Disability interventions",
      "Counseling or mental health support",
    ],
    benefits: [
      "IDEA Part B — continued FAPE",
      "Section 504 Plan (if IEP not appropriate)",
      "Medicaid HCBS Waiver services",
      "SSI (review at age 7 and 12)",
      "State disability programs",
    ],
    schoolRights: [
      "Annual IEP meeting required",
      "Triennial re-evaluation every 3 years",
      "Right to request additional evaluations at any time",
      "Anti-bullying protections under federal law",
      "Accommodations on state standardized tests",
    ],
    planningSteps: [
      "Review IEP goals annually — ensure they are measurable and meaningful",
      "Request a Functional Behavioral Assessment (FBA) if behavior is a concern",
      "Begin teaching your child to speak up for their own needs",
      "Document all school communications in writing",
      "Explore adaptive sports, arts, and community programs",
      "Start researching middle school transition options",
    ],
    resources: [
      { name: "Parent Training & Information Centers", url: "https://www.parentcenterhub.org/find-your-center/" },
      { name: "Understood.org — Learning Differences", url: "https://www.understood.org" },
      { name: "Disability Rights Advocates", url: "https://www.dralegal.org" },
    ],
  },
  {
    id: "12-14",
    ageRange: "Ages 12–14",
    label: "Middle School",
    icon: <BookOpen className="h-5 w-5" />,
    color: "oklch(0.48 0.12 192)",
    milestones: [
      "Transition planning must begin by age 14–16 (varies by state)",
      "Student begins attending and participating in IEP meetings",
      "Explore interests, strengths, and career preferences",
      "Begin vocational assessments",
      "Discuss post-secondary goals (education, employment, living)",
    ],
    therapies: [
      "Continued school-based therapies",
      "Vocational/Pre-vocational Skills",
      "Independent Living Skills Training",
      "Mental Health Support (anxiety/depression common in adolescence)",
      "Social Skills for Adolescents",
    ],
    benefits: [
      "IDEA Part B — continued FAPE",
      "SSI — review at age 12 and 18",
      "Vocational Rehabilitation (VR) — can begin at 14 in some states",
      "Medicaid HCBS Waiver",
    ],
    schoolRights: [
      "Transition planning must be included in IEP by age 14–16",
      "Student must be invited to IEP meetings once transition planning begins",
      "Right to vocational assessment",
      "Right to community-based instruction",
      "Continued FAPE through age 21 if needed",
    ],
    planningSteps: [
      "Ensure transition goals are in the IEP by age 14",
      "Invite your child to their IEP meeting — their voice matters",
      "Contact Vocational Rehabilitation (VR) to begin services",
      "Research high school options: general ed, resource room, life skills",
      "Begin exploring supported employment and day programs",
      "Review guardianship vs. supported decision-making options",
    ],
    resources: [
      { name: "PACER Transition Resources", url: "https://www.pacer.org/transition/" },
      { name: "Vocational Rehabilitation State Offices", url: "https://rsa.ed.gov/about/states" },
      { name: "Think College — Post-Secondary Options", url: "https://thinkcollege.net" },
    ],
  },
  {
    id: "14-21",
    ageRange: "Ages 14–21",
    label: "High School & Transition",
    icon: <GraduationCap className="h-5 w-5" />,
    color: "oklch(0.55 0.15 260)",
    milestones: [
      "Formal transition IEP with post-secondary goals",
      "Work-based learning experiences and internships",
      "Explore college, vocational training, or supported employment",
      "Apply for adult disability services (DDD, DVR, etc.)",
      "Guardianship or supported decision-making decisions at 18",
      "SSI re-determination at age 18 (adult criteria applied)",
    ],
    therapies: [
      "Job Coaching and Supported Employment",
      "Independent Living Skills",
      "Driver's Education (adaptive if needed)",
      "Social/Emotional Learning",
      "Continued mental health support",
    ],
    benefits: [
      "SSI re-determination at 18 — apply immediately",
      "SSDI (Disabled Adult Child on parent's record)",
      "Medicaid — automatic if SSI approved",
      "Vocational Rehabilitation services",
      "ABLE Account — maximize contributions",
      "Special Needs Trust — establish before receiving inheritance",
    ],
    schoolRights: [
      "FAPE continues through age 21 (or graduation, whichever comes first)",
      "Diploma vs. Certificate of Completion — understand the difference",
      "Right to remain in school until age 21 if not yet diploma-ready",
      "504 Plan transitions to college (ADA applies, not IDEA)",
      "College disability services offices provide accommodations",
    ],
    planningSteps: [
      "Apply for SSI at age 18 — do not wait",
      "Apply for adult Medicaid Waiver services NOW",
      "Establish guardianship or supported decision-making by age 18",
      "Register with Vocational Rehabilitation",
      "Visit college disability services offices",
      "Create a Letter of Intent for future caregivers",
      "Establish a Special Needs Trust",
    ],
    resources: [
      { name: "SSI Application Guide", url: "https://www.ssa.gov/ssi/text-apply-ussi.htm" },
      { name: "Think College", url: "https://thinkcollege.net" },
      { name: "APSE — Supported Employment", url: "https://apse.org" },
    ],
  },
  {
    id: "22-plus",
    ageRange: "Age 22+",
    label: "Adult Life",
    icon: <Briefcase className="h-5 w-5" />,
    color: "oklch(0.55 0.12 310)",
    milestones: [
      "School services end — adult services begin",
      "Employment: supported, competitive, or sheltered",
      "Housing: family home, supported living, group home, independent",
      "Day programs, adult day habilitation, or community activities",
      "Healthcare transition from pediatric to adult providers",
    ],
    therapies: [
      "Supported Employment / Job Coaching",
      "Day Habilitation Programs",
      "Community Integration Services",
      "Mental Health / Behavioral Support",
      "Physical and Occupational Therapy (as needed)",
    ],
    benefits: [
      "SSI — up to $943/month (2024)",
      "SSDI — if work history qualifies",
      "Medicaid — full healthcare coverage",
      "Medicaid HCBS Waiver — home and community-based services",
      "Section 8 / HUD housing assistance",
      "ABLE Account — continued contributions",
      "Special Needs Trust — protect assets",
    ],
    schoolRights: [
      "IDEA no longer applies after age 21 or graduation",
      "ADA protects rights in employment and public accommodations",
      "Fair Housing Act protects housing rights",
      "Rehabilitation Act Section 504 protects in federally funded programs",
    ],
    planningSteps: [
      "Ensure all adult benefits are in place (SSI, Medicaid, Waiver)",
      "Establish a Special Needs Trust if not already done",
      "Create or update a Letter of Intent",
      "Identify a backup caregiver and emergency plan",
      "Connect with local disability organizations and day programs",
      "Review and update guardianship/decision-making arrangements annually",
      "Plan for future housing — start researching options now",
    ],
    resources: [
      { name: "AAIDD — Adult Disability Resources", url: "https://www.aaidd.org" },
      { name: "Special Needs Alliance", url: "https://www.specialneedsalliance.org" },
      { name: "APSE — Employment First", url: "https://apse.org" },
    ],
  },
];

export default function TransitionTimelinePage() {
  const [activeStage, setActiveStage] = useState("birth-3");
  const [conditionSearch, setConditionSearch] = useState("");
  const [selectedCondition, setSelectedCondition] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"milestones" | "therapies" | "benefits" | "rights" | "steps">("milestones");

  const filteredConditions = useMemo(() =>
    conditionSearch.length < 2 ? [] :
    conditions.filter(c => c.name.toLowerCase().includes(conditionSearch.toLowerCase())).slice(0, 6),
    [conditionSearch]
  );

  const stage = STAGES.find(s => s.id === activeStage)!;

  const TAB_LABELS = [
    { id: "milestones", label: "Key Milestones" },
    { id: "therapies", label: "Therapies" },
    { id: "benefits", label: "Benefits" },
    { id: "rights", label: "School Rights" },
    { id: "steps", label: "Action Steps" },
  ] as const;

  const tabContent: Record<string, string[]> = {
    milestones: stage.milestones,
    therapies: stage.therapies,
    benefits: stage.benefits,
    rights: stage.schoolRights,
    steps: stage.planningSteps,
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <SEO
        title="Disability Transition Planning Timeline — Birth to Adult Life | Ability Village"
        description="Interactive age-by-age timeline for disability transition planning: therapies, benefits, school rights, and action steps from birth through age 22+."
        url="https://abilityvillage.com/transition-timeline"
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero */}
        <section className="py-14" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <nav className="flex items-center gap-1.5 text-sm mb-5" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/planning-ahead" className="hover:text-white transition-colors">Planning Ahead</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white">Transition Timeline</span>
            </nav>
            <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-white mb-3" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>Free Tool</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Transition Planning Timeline</h1>
            <p className="text-gray-300 text-lg max-w-xl">Age-by-age guide to therapies, benefits, school rights, and planning steps — from birth through adult life.</p>

            {/* Condition selector */}
            <div className="mt-5 max-w-sm relative">
              <input type="text" placeholder="Filter by condition (optional)..." value={conditionSearch} onChange={e => { setConditionSearch(e.target.value); if (!e.target.value) setSelectedCondition(null); }}
                className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 backdrop-blur-sm" />
              {filteredConditions.length > 0 && (
                <div className="absolute top-full mt-1 left-0 right-0 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-10">
                  {filteredConditions.map(c => (
                    <button key={c.slug} onClick={() => { setSelectedCondition(c.slug); setConditionSearch(c.name); }}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 transition-colors">{c.name}</button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="container py-10">
          {/* Stage selector — horizontal scrollable timeline */}
          <div className="flex items-stretch gap-0 mb-8 overflow-x-auto pb-2">
            {STAGES.map((s, idx) => (
              <button key={s.id} onClick={() => setActiveStage(s.id)}
                className={`flex-shrink-0 flex flex-col items-center gap-2 px-4 py-3 border-b-2 transition-all duration-200 min-w-[100px] ${activeStage === s.id ? "border-current" : "border-transparent hover:border-gray-200"}`}
                style={{ color: activeStage === s.id ? s.color : "oklch(0.55 0.01 240)" }}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${activeStage === s.id ? "text-white shadow-lg" : "bg-gray-100 text-gray-400"}`}
                  style={activeStage === s.id ? { backgroundColor: s.color } : {}}>
                  {s.icon}
                </div>
                <div className="text-center">
                  <div className="text-xs font-bold leading-tight">{s.ageRange}</div>
                  <div className="text-[10px] leading-tight opacity-70">{s.label}</div>
                </div>
                {idx < STAGES.length - 1 && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-6 bg-gray-200 hidden lg:block" />
                )}
              </button>
            ))}
          </div>

          {/* Stage content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Stage header + tabs */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Stage header */}
                <div className="p-6 pb-4" style={{ backgroundColor: `${stage.color.replace(")", " / 0.06)")}` }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: stage.color }}>
                      {stage.icon}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{stage.label}</h2>
                      <p className="text-sm text-gray-500">{stage.ageRange}</p>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-100 overflow-x-auto">
                  {TAB_LABELS.map(t => (
                    <button key={t.id} onClick={() => setActiveTab(t.id)}
                      className={`flex-shrink-0 px-4 py-3 text-xs font-semibold border-b-2 transition-all ${activeTab === t.id ? "border-current" : "border-transparent text-gray-500 hover:text-gray-700"}`}
                      style={activeTab === t.id ? { color: stage.color, borderColor: stage.color } : {}}
                    >{t.label}</button>
                  ))}
                </div>

                {/* Tab content */}
                <ul className="divide-y divide-gray-50 p-2">
                  {tabContent[activeTab].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 px-3 py-3">
                      <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: stage.color }} />
                      <span className="text-sm text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Resources + next stage */}
            <div className="space-y-4">
              {/* Resources */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h3 className="font-bold text-gray-900 mb-3 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h3>
                <div className="space-y-2">
                  {stage.resources.map(r => (
                    <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-gray-50 transition-colors group">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${stage.color.replace(")", " / 0.1)")}` }}>
                        <ArrowRight className="h-3.5 w-3.5" style={{ color: stage.color }} />
                      </div>
                      <span className="text-xs font-medium text-gray-700 group-hover:text-teal-700 transition-colors">{r.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick links */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h3 className="font-bold text-gray-900 mb-3 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>Related Tools</h3>
                <div className="space-y-2">
                  {[
                    { label: "Benefits Calculator", href: "/benefits-calculator", icon: <DollarSign className="h-3.5 w-3.5" /> },
                    { label: "IEP Prep Wizard", href: "/iep-prep", icon: <GraduationCap className="h-3.5 w-3.5" /> },
                    { label: "Future Care Plan", href: "/planning-ahead", icon: <Home className="h-3.5 w-3.5" /> },
                    { label: "My Disability Toolkit", href: "/toolkit", icon: <Heart className="h-3.5 w-3.5" /> },
                  ].map(l => (
                    <Link key={l.href} href={l.href} className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-gray-50 transition-colors group">
                      <div className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0 text-gray-400 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
                        {l.icon}
                      </div>
                      <span className="text-xs font-medium text-gray-700 group-hover:text-teal-700 transition-colors">{l.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Print button */}
              <button onClick={() => window.print()} className="w-full py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors print:hidden">
                🖨️ Print this stage
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
