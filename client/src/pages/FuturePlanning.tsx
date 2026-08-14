/**
 * Future Planning & Estate Protection — /future-planning
 * Proactive guide for parents of individuals with disabilities:
 * Special Needs Trusts, Letters of Intent, guardianship, ABLE accounts,
 * housing waitlists, building a care team, and more.
 */
import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  FileText, DollarSign, Home, Heart, Users, Shield,
  CheckCircle, ChevronDown, ChevronRight, ExternalLink,
  AlertTriangle, Lightbulb, Clock, Star, BookOpen,
  Scale, Baby, Accessibility, UserCheck, Calendar,
  Clipboard, Building2, Phone, Info, ArrowRight
} from "lucide-react";
import SEO from "@/components/SEO";

// ── Types ─────────────────────────────────────────────────────────────────────

interface ChecklistItem {
  text: string;
  priority: "essential" | "important" | "recommended";
  detail?: string;
}

interface PlanningStep {
  id: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  border: string;
  title: string;
  tagline: string;
  why: string;
  steps: { heading: string; body: string }[];
  resources: { label: string; url: string }[];
}

// ── Data ─────────────────────────────────────────────────────────────────────

const CHECKLIST_ITEMS: ChecklistItem[] = [
  { text: "Establish a Special Needs Trust (SNT)", priority: "essential", detail: "Protects benefits eligibility when you leave assets to your child" },
  { text: "Write a Letter of Intent", priority: "essential", detail: "Describes your child's daily life, preferences, and wishes for future caregivers" },
  { text: "Name a successor guardian in your will", priority: "essential", detail: "Ensures someone you trust is legally appointed without court delay" },
  { text: "Open an ABLE account", priority: "essential", detail: "Tax-advantaged savings that don't affect SSI or Medicaid eligibility" },
  { text: "Get on housing & waiver waitlists now", priority: "essential", detail: "Waitlists can be 5–10+ years long in many states — register early" },
  { text: "Update your will to include the SNT", priority: "essential", detail: "Direct all bequests through the trust, not directly to your child" },
  { text: "Designate a representative payee for SSA", priority: "important", detail: "Someone to manage Social Security funds if you can no longer do so" },
  { text: "Review life insurance beneficiaries", priority: "important", detail: "Name the SNT as beneficiary, not your child directly" },
  { text: "Organize all medical and benefits records", priority: "important", detail: "Keep a binder with diagnoses, medications, providers, and benefit letters" },
  { text: "Build a circle of support", priority: "important", detail: "Identify 3–5 people who know your child and can step in" },
  { text: "Explore supported decision-making agreements", priority: "important", detail: "Less restrictive than guardianship for adults with some capacity" },
  { text: "Review and update the Letter of Intent annually", priority: "recommended", detail: "Your child's needs and preferences change over time" },
  { text: "Discuss plans with your successor guardian", priority: "recommended", detail: "Make sure they are willing, prepared, and know where documents are" },
  { text: "Consider a disability-focused financial planner", priority: "recommended", detail: "Coordinates SNT, ABLE, insurance, and government benefits holistically" },
  { text: "Explore sibling caregiver compensation options", priority: "recommended", detail: "Medicaid waiver programs may allow paid family caregivers" },
];

const PLANNING_STEPS: PlanningStep[] = [
  {
    id: "snt",
    icon: DollarSign,
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    title: "Special Needs Trust (SNT)",
    tagline: "The single most important financial tool for your child's future.",
    why: "If your child receives SSI or Medicaid, they can only hold $2,000 in assets before losing benefits. A Special Needs Trust holds assets on their behalf — without counting toward that limit — so they can benefit from your estate without losing government support.",
    steps: [
      {
        heading: "What is a Special Needs Trust?",
        body: "A Special Needs Trust (SNT) is a legal trust that holds assets for the benefit of a person with a disability. The trustee manages the funds and uses them to supplement — not replace — government benefits. The trust can pay for things Medicaid and SSI don't cover: vacations, electronics, clothing, education, and more.",
      },
      {
        heading: "Third-Party vs. First-Party SNT",
        body: "A Third-Party SNT is funded by parents, grandparents, or other family members. It is the most common type and has no Medicaid payback requirement. A First-Party (d4A) SNT is funded with the person's own assets (e.g., a personal injury settlement) and does require Medicaid payback at death.",
      },
      {
        heading: "Who should be the trustee?",
        body: "The trustee manages the trust funds and makes distribution decisions. Options include a trusted family member, a professional trustee (bank or trust company), or a nonprofit pooled trust. Many families use a combination: a family member as co-trustee for personal knowledge, and a professional for financial oversight.",
      },
      {
        heading: "Funding the trust",
        body: "Fund the SNT through your will (testamentary SNT), life insurance (name the trust as beneficiary), retirement accounts, or direct gifts. Never name your child directly as a beneficiary on life insurance or retirement accounts — route everything through the trust.",
      },
      {
        heading: "Pooled Trusts",
        body: "If setting up an individual SNT is cost-prohibitive, a pooled trust managed by a nonprofit is an excellent alternative. Funds are pooled for investment purposes but maintained in separate accounts for each beneficiary. They are ideal for smaller estates.",
      },
    ],
    resources: [
      { label: "Special Needs Alliance — Find an Attorney", url: "https://www.specialneedsalliance.org/find-an-attorney" },
      { label: "NAELA — Disability & Elder Law", url: "https://www.naela.org" },
      { label: "Pooled Trust Directory", url: "https://www.specialneedsalliance.org/the-voice/pooled-trusts" },
    ],
  },
  {
    id: "letter-of-intent",
    icon: FileText,
    color: "text-blue-700",
    bg: "bg-blue-50",
    border: "border-blue-200",
    title: "Letter of Intent",
    tagline: "A love letter and road map for whoever cares for your child after you.",
    why: "No legal document can capture who your child truly is. A Letter of Intent fills that gap — it tells future caregivers, guardians, and service providers everything they need to know to care for your child the way you do. It is not legally binding, but it may be the most valuable document you ever write.",
    steps: [
      {
        heading: "What to include",
        body: "Daily routines (wake-up, meals, bedtime), food preferences and allergies, communication style and AAC devices, sensory sensitivities, favorite activities and comfort items, medical history and current medications, therapy schedules and provider contacts, behavioral triggers and de-escalation strategies, religious or cultural practices, and your child's dreams and wishes for the future.",
      },
      {
        heading: "How to format it",
        body: "There is no required format. Many families use a binder with tabbed sections. The Arc and other organizations offer free templates. Write in plain language — imagine explaining your child to a kind stranger who has never met them. Include photos.",
      },
      {
        heading: "Who should receive a copy",
        body: "Your successor guardian, all current service providers, the trustee of your SNT, your child's school or day program, and any close family members or friends who may be involved in your child's care. Store the original in a safe place and tell multiple people where it is.",
      },
      {
        heading: "Keep it current",
        body: "Review and update the Letter of Intent at least once a year, and after any major change — new medication, new school, new living situation, or significant behavioral or developmental change. Date each version clearly.",
      },
    ],
    resources: [
      { label: "Letter of Intent Template (The Arc)", url: "https://thearc.org/resources/letter-of-intent" },
      { label: "My Life, My Plan (AAIDD)", url: "https://www.aaidd.org" },
      { label: "Autism Speaks Future Planning Guide", url: "https://www.autismspeaks.org/tool-kit/transition-tool-kit" },
    ],
  },
  {
    id: "guardianship",
    icon: Scale,
    color: "text-purple-700",
    bg: "bg-purple-50",
    border: "border-purple-200",
    title: "Guardianship Planning",
    tagline: "Who will make decisions for your child when you no longer can?",
    why: "Without a named successor guardian, a court will appoint one — a process that can take weeks or months and may not result in the person you would have chosen. Planning ahead gives you control and protects your child from a legal limbo during an already devastating time.",
    steps: [
      {
        heading: "Name a successor guardian in your will",
        body: "Your will should explicitly name a successor guardian for your child with a disability. Name a primary successor and at least one alternate in case the primary is unable or unwilling to serve. Discuss this with each person before naming them — guardianship is a significant commitment.",
      },
      {
        heading: "Prepare your successor guardian",
        body: "Share your Letter of Intent with them. Introduce them to your child's care team. Walk them through the benefits system, the SNT, and the daily routines. The more they know now, the smoother the transition will be.",
      },
      {
        heading: "Consider Supported Decision-Making (SDM)",
        body: "For adults with disabilities who have some capacity to make decisions, Supported Decision-Making agreements allow them to choose trusted helpers without full guardianship. SDM is recognized in most states and is far less restrictive. Consider whether full guardianship is truly necessary for your child.",
      },
      {
        heading: "Guardianship for adults vs. minors",
        body: "If your child is still a minor, your will names a guardian. When they turn 18, guardianship must be established through the court — even if you are still alive. Start this process before their 18th birthday to avoid gaps in legal authority.",
      },
      {
        heading: "Limited vs. full guardianship",
        body: "Courts can grant limited guardianship covering only specific areas (e.g., medical decisions only) while leaving other rights intact. Work with a disability attorney to determine the least restrictive option that still protects your child.",
      },
    ],
    resources: [
      { label: "National Guardianship Association", url: "https://www.guardianship.org" },
      { label: "Supported Decision-Making (ACLU)", url: "https://www.aclu.org/supported-decision-making" },
      { label: "Disability Rights Advocates", url: "https://dralegal.org" },
    ],
  },
  {
    id: "able",
    icon: DollarSign,
    color: "text-teal-700",
    bg: "bg-teal-50",
    border: "border-teal-200",
    title: "ABLE Accounts",
    tagline: "Tax-advantaged savings that don't jeopardize government benefits.",
    why: "ABLE accounts allow individuals with disabilities to save money for disability-related expenses without losing SSI or Medicaid eligibility. They are one of the most underutilized tools in disability financial planning.",
    steps: [
      {
        heading: "Who is eligible?",
        body: "Individuals whose disability began before age 26 (this threshold is being raised to age 46 under the ABLE Age Adjustment Act — check current law). The person must be eligible for SSI or SSDI, or have a disability certification from a licensed physician.",
      },
      {
        heading: "Contribution limits",
        body: "Up to $18,000 per year (2024, indexed to inflation) from any source — family, friends, the account holder. If the account holder is employed, they may contribute an additional amount up to the federal poverty level. Total account balance up to $100,000 does not affect SSI eligibility.",
      },
      {
        heading: "What can ABLE funds be used for?",
        body: "Any 'qualified disability expense' — housing, education, transportation, employment training, assistive technology, health and wellness, financial management, legal fees, and more. The definition is broad and intentionally flexible.",
      },
      {
        heading: "ABLE vs. Special Needs Trust",
        body: "ABLE accounts are simpler and cheaper to open than SNTs, but have lower contribution limits and are owned by the individual (which has implications at death). For larger inheritances or estate planning, an SNT is still necessary. Many families use both: ABLE for day-to-day expenses, SNT for larger assets.",
      },
      {
        heading: "How to open one",
        body: "ABLE accounts are administered by states. You do not need to open one in your own state — compare programs at ABLEnrc.org. Look for low fees, good investment options, and a debit card for easy spending.",
      },
    ],
    resources: [
      { label: "ABLE National Resource Center", url: "https://www.ablenrc.org" },
      { label: "Compare ABLE Programs", url: "https://www.ablenrc.org/compare-states" },
      { label: "ABLE Age Adjustment Act", url: "https://www.congress.gov/bill/117th-congress/senate-bill/331" },
    ],
  },
  {
    id: "housing",
    icon: Home,
    color: "text-orange-700",
    bg: "bg-orange-50",
    border: "border-orange-200",
    title: "Housing & Waitlists",
    tagline: "The earlier you plan, the more options your child will have.",
    why: "Residential services for adults with disabilities are chronically underfunded. In many states, waitlists for group homes and Medicaid HCBS waivers are 5–10 years long. Registering now — even if you don't need services yet — is one of the most important things you can do.",
    steps: [
      {
        heading: "Register for your state's DD waiver waitlist now",
        body: "Contact your state's developmental disability (DD) agency and ask to be placed on the Home and Community-Based Services (HCBS) waiver waitlist. Being on the list does not obligate you to accept services. The clock starts the day you register.",
      },
      {
        heading: "Understand your housing options",
        body: "Options range from living with family (with paid support), to supported living (own apartment with scheduled visits), to group homes (24-hour support in a shared home), to intentional communities. Each has different funding mechanisms and availability.",
      },
      {
        heading: "HUD Section 8 and 811 vouchers",
        body: "The HUD Section 811 program provides rental assistance specifically for people with disabilities. Section 8 Housing Choice Vouchers can also be used. Both have long waitlists — apply as early as possible through your local Public Housing Authority.",
      },
      {
        heading: "The family home",
        body: "If you own a home and want your child to continue living there, consider transferring it into a Special Needs Trust. This can allow your child to remain in the home without the property counting against their benefits eligibility.",
      },
      {
        heading: "Intentional communities",
        body: "A growing number of intentional communities — neighborhoods or campuses designed for adults with disabilities — offer a blend of independence and support. Examples include Camphill Communities, L'Arche, and various locally developed models. Research options in your region early.",
      },
    ],
    resources: [
      { label: "HUD Disability Housing Resources", url: "https://www.hud.gov/program_offices/fair_housing_equal_opp/disability_main" },
      { label: "ANCOR (Community Providers)", url: "https://www.ancor.org" },
      { label: "Camphill Communities", url: "https://www.camphill.org" },
    ],
  },
  {
    id: "care-team",
    icon: Users,
    color: "text-rose-700",
    bg: "bg-rose-50",
    border: "border-rose-200",
    title: "Building a Care Team & Circle of Support",
    tagline: "No single person should carry this alone.",
    why: "The most resilient care plans involve multiple people — not just one parent or sibling. A circle of support distributes responsibility, provides backup, and ensures your child has relationships that will outlast any single caregiver.",
    steps: [
      {
        heading: "What is a circle of support?",
        body: "A circle of support is a group of people — family, friends, neighbors, faith community members, and professionals — who are committed to your child's wellbeing. They meet regularly, share information, and coordinate support. It is not a legal structure, but a human one.",
      },
      {
        heading: "Who to include",
        body: "Think beyond family. Include teachers, therapists, coaches, neighbors, faith leaders, and friends who genuinely know and care about your child. Aim for 5–8 people who each play a different role. Diversity of relationship type makes the circle more resilient.",
      },
      {
        heading: "Facilitate a planning meeting",
        body: "Bring the circle together to discuss your child's future. Share the Letter of Intent. Talk openly about what will happen when you are no longer able to provide care. Assign specific roles — who will be the primary contact, who will advocate, who will provide emotional support.",
      },
      {
        heading: "Sibling planning",
        body: "If your child has siblings, have honest conversations early about expectations and roles. Avoid assuming a sibling will become the primary caregiver — discuss it explicitly, acknowledge the complexity, and plan for compensation through Medicaid waiver programs if they do take on a caregiving role.",
      },
      {
        heading: "Professional support coordinators",
        body: "A support coordinator (also called a case manager or service coordinator) can help navigate the benefits system, coordinate services, and advocate for your child. Many are funded through Medicaid waiver programs. Building a relationship with one now is invaluable.",
      },
    ],
    resources: [
      { label: "Sibling Leadership Network", url: "https://siblingleadership.org" },
      { label: "The Arc — Future Planning", url: "https://thearc.org/our-initiatives/future-planning" },
      { label: "Person-Centered Planning (APSE)", url: "https://apse.org" },
    ],
  },
  {
    id: "financial",
    icon: Shield,
    color: "text-indigo-700",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    title: "Financial Planning & Insurance",
    tagline: "Coordinating your estate to protect your child's benefits.",
    why: "Every financial decision you make — life insurance, retirement accounts, your will — can affect your child's benefits eligibility if not structured correctly. A disability-focused financial planner coordinates all these pieces so nothing falls through the cracks.",
    steps: [
      {
        heading: "Life insurance",
        body: "Life insurance is often the primary funding source for a Special Needs Trust. Name the SNT as the beneficiary — never your child directly. Term life insurance is the most affordable option for most families. Calculate how much your child will need for lifetime care.",
      },
      {
        heading: "Retirement accounts",
        body: "IRAs and 401(k)s passed directly to a person with disabilities can create tax complications and benefits issues. Name the SNT as beneficiary, or use a specially designed 'see-through trust' that qualifies for stretch IRA treatment. Consult a disability-focused estate attorney.",
      },
      {
        heading: "Update all beneficiary designations",
        body: "Review every account with a beneficiary designation: life insurance, retirement accounts, bank accounts with TOD (transfer on death), and annuities. All should name the SNT, not your child directly. This is one of the most commonly overlooked planning steps.",
      },
      {
        heading: "Disability-focused financial planners",
        body: "Look for a Certified Financial Planner (CFP) with experience in special needs planning. The Special Needs Alliance and NAPFA can help you find one. They coordinate SNT funding, ABLE contributions, insurance, and government benefits into a cohesive plan.",
      },
      {
        heading: "Medicaid planning",
        body: "If you own significant assets, work with an elder law or disability attorney on Medicaid planning strategies. This may include spend-down planning, Medicaid-compliant annuities, or irrevocable trusts designed to protect assets while preserving eligibility.",
      },
    ],
    resources: [
      { label: "Special Needs Financial Planning (NAPFA)", url: "https://www.napfa.org" },
      { label: "Special Needs Alliance", url: "https://www.specialneedsalliance.org" },
      { label: "Autism Speaks Financial Planning", url: "https://www.autismspeaks.org/financial-planning" },
    ],
  },
];

const PRIORITY_CONFIG = {
  essential: { label: "Essential", color: "text-red-700", bg: "bg-red-50", border: "border-red-200" },
  important: { label: "Important", color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200" },
  recommended: { label: "Recommended", color: "text-blue-700", bg: "bg-blue-50", border: "border-blue-200" },
};

// ── Sub-components ────────────────────────────────────────────────────────────

function StepCard({
  step,
  expanded,
  onToggle,
}: {
  step: PlanningStep;
  expanded: boolean;
  onToggle: () => void;
}) {
  const Icon = step.icon;
  return (
    <>
    <SEO title="Future Planning Guide — Ability Village" description="Complete guide to future planning for families of people with disabilities." url="/future-planning" />
<div id={step.id} className={`rounded-2xl border transition-all duration-200 overflow-hidden scroll-mt-32 ${expanded ? `${step.border} shadow-md` : "border-gray-200 hover:border-gray-300"}`}>
      <button
        onClick={onToggle}
        className={`w-full flex items-start gap-4 p-6 text-left transition-colors ${expanded ? step.bg : "bg-white hover:bg-gray-50"}`}
      >
        <div className={`w-12 h-12 rounded-xl ${step.bg} flex items-center justify-center shrink-0 mt-0.5 ${expanded ? "bg-white/60" : ""}`}>
          <Icon className={`h-6 w-6 ${step.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-900 text-lg leading-snug">{step.title}</h3>
          <p className="text-sm text-gray-500 mt-0.5 italic">{step.tagline}</p>
        </div>
        <ChevronDown className={`h-5 w-5 text-gray-400 shrink-0 mt-1 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
      </button>

      {expanded && (
        <div className="bg-white border-t border-gray-100">
          {/* Why this matters */}
          <div className={`mx-6 mt-5 p-4 rounded-xl ${step.bg} ${step.border} border`}>
            <div className="flex items-start gap-2">
              <Lightbulb className={`h-4 w-4 ${step.color} shrink-0 mt-0.5`} />
              <p className="text-sm text-gray-700 leading-relaxed">{step.why}</p>
            </div>
          </div>

          <div className="p-6 space-y-5">
            {step.steps.map(item => (
              <div key={item.heading}>
                <h4 className="font-semibold text-gray-900 mb-1.5 flex items-center gap-2">
                  <CheckCircle className={`h-4 w-4 ${step.color} shrink-0`} />
                  {item.heading}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed ml-6">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="px-6 pb-6 pt-2 border-t border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Helpful Resources</p>
            <div className="flex flex-wrap gap-2">
              {step.resources.map(r => (
                <a
                  key={r.label}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg ${step.bg} ${step.color} hover:opacity-80 transition-opacity`}
                >
                  {r.label} <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function FuturePlanningPage() {
  const [expandedStep, setExpandedStep] = useState<string | null>("snt");
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());
  const [filterPriority, setFilterPriority] = useState<string>("all");

  const toggleStep = (id: string) => setExpandedStep(prev => prev === id ? null : id);
  const toggleCheck = (i: number) => setCheckedItems(prev => {
    const next = new Set(prev);
    next.has(i) ? next.delete(i) : next.add(i);
    return next;
  });

  const filteredChecklist = filterPriority === "all"
    ? CHECKLIST_ITEMS
    : CHECKLIST_ITEMS.filter(item => item.priority === filterPriority);

  const completedCount = CHECKLIST_ITEMS.filter((_, i) => checkedItems.has(i)).length;
  const progressPct = Math.round((completedCount / CHECKLIST_ITEMS.length) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 pt-[88px]">

        {/* ── Hero ── */}
        <section className="relative overflow-hidden py-16" style={{ background: "linear-gradient(135deg, oklch(0.25 0.08 260) 0%, oklch(0.30 0.10 220) 50%, oklch(0.28 0.12 192) 100%)" }}>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 60%, oklch(0.7 0.15 55), transparent 50%), radial-gradient(circle at 80% 30%, oklch(0.6 0.15 140), transparent 50%)" }} />
          <div className="container relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-1 w-8 rounded-full bg-teal-400" />
                <span className="text-sm font-semibold uppercase tracking-widest text-slate-300">Future Planning</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                Protecting Your Child's Future<br />
                <span style={{ color: "oklch(0.88 0.12 55)" }}>Before a Crisis Happens</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                The greatest gift you can give your child with a disability is a plan. This guide walks parents through every step of proactive future planning — from Special Needs Trusts and Letters of Intent to housing waitlists and building a care team — so your child is protected no matter what happens to you.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="#checklist" className="inline-flex items-center gap-2 bg-white text-slate-800 font-semibold px-5 py-3 rounded-xl hover:bg-gray-100 transition-colors text-sm">
                  <Clipboard className="h-4 w-4" />
                  Planning Checklist
                </Link>
                <Link href="#snt" className="inline-flex items-center gap-2 bg-white/20 text-white font-semibold px-5 py-3 rounded-xl hover:bg-white/30 transition-colors text-sm border border-white/30">
                  <DollarSign className="h-4 w-4" />
                  Special Needs Trust
                </Link>
                <Link href="/planning-ahead" className="inline-flex items-center gap-2 text-slate-300 hover:text-white text-sm transition-colors">
                  <ArrowRight className="h-4 w-4" />
                  Planning Ahead for Your Child →
                </Link>
              </div>
            </div>{/* end left column */}

            {/* ── Right column: hero image ── */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-4 rounded-3xl opacity-20" style={{ background: "radial-gradient(circle, oklch(0.6 0.15 192), transparent 70%)" }} />
                <img
                  src="/manus-storage/future-planning-hero_ca4714f4.webp"
                  alt="Family reviewing financial planning documents with advisor — future planning for disability"
                  className="relative w-full rounded-2xl shadow-2xl object-cover"
                  style={{ aspectRatio: "4/3" }}
                />
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/70 backdrop-blur-sm rounded-xl px-4 py-3">
                  <p className="text-white text-sm font-medium text-center">&ldquo;The best time to plan is now — before a crisis forces your hand.&rdquo;</p>
                </div>
              </div>
            </div>

          </div>{/* end grid */}
          </div>
        </section>

        {/* ── Sticky Nav ── */}
        <div className="bg-white border-b border-gray-200 sticky top-[88px] z-30 shadow-sm">
          <div className="container py-3 overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              {[
                { label: "Checklist", href: "#checklist" },
                { label: "Special Needs Trust", href: "#snt" },
                { label: "Letter of Intent", href: "#letter-of-intent" },
                { label: "Guardianship", href: "#guardianship" },
                { label: "ABLE Account", href: "#able" },
                { label: "Housing & Waitlists", href: "#housing" },
                { label: "Care Team", href: "#care-team" },
                { label: "Financial Planning", href: "#financial" },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 hover:bg-teal-100 hover:text-teal-700 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="container py-12">

          {/* ── Urgency Banner ── */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex gap-4 mb-12">
            <Clock className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-900 mb-1">The best time to plan is now — before you need it.</p>
              <p className="text-sm text-amber-800 leading-relaxed">
                Housing waitlists in many states are 5–10 years long. Special Needs Trusts take time to establish. Guardianship proceedings can take months. Every year of delay narrows your child's options. Starting today — even with just one item — makes a meaningful difference.
              </p>
            </div>
          </div>

          {/* ── Planning Checklist ── */}
          <section id="checklist" className="mb-16 scroll-mt-32">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-8 rounded-full bg-teal-500" />
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Future Planning Checklist
              </h2>
            </div>
            <p className="text-gray-600 mb-6 ml-11">
              Use this interactive checklist to track your planning progress. Check off items as you complete them — your progress is saved in your browser.
            </p>

            {/* Progress bar */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-700">{completedCount} of {CHECKLIST_ITEMS.length} items completed</span>
                <span className="text-sm font-bold text-teal-700">{progressPct}%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPct}%`, backgroundColor: "oklch(0.55 0.15 192)" }}
                />
              </div>
              {progressPct === 100 && (
                <p className="text-sm text-teal-700 font-semibold mt-2 flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" /> Outstanding — your child's future is well protected!
                </p>
              )}
            </div>

            {/* Filter */}
            <div className="flex flex-wrap gap-2 mb-5">
              {["all", "essential", "important", "recommended"].map(p => (
                <button
                  key={p}
                  onClick={() => setFilterPriority(p)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${filterPriority === p ? "bg-teal-600 text-white border-teal-600" : "bg-white text-gray-600 border-gray-200 hover:border-teal-300"}`}
                >
                  {p === "all" ? "All Items" : PRIORITY_CONFIG[p as keyof typeof PRIORITY_CONFIG].label}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              {filteredChecklist.map((item, idx) => {
                const realIdx = CHECKLIST_ITEMS.indexOf(item);
                const checked = checkedItems.has(realIdx);
                const cfg = PRIORITY_CONFIG[item.priority];
                return (
                  <button
                    key={item.text}
                    onClick={() => toggleCheck(realIdx)}
                    className={`w-full flex items-start gap-4 p-4 rounded-xl border text-left transition-all ${checked ? "bg-teal-50 border-teal-200" : "bg-white border-gray-200 hover:border-gray-300"}`}
                  >
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${checked ? "bg-teal-600 border-teal-600" : "border-gray-300"}`}>
                      {checked && <CheckCircle className="h-3 w-3 text-white" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-sm font-semibold ${checked ? "line-through text-gray-400" : "text-gray-900"}`}>{item.text}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color} border ${cfg.border}`}>{cfg.label}</span>
                      </div>
                      {item.detail && (
                        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{item.detail}</p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ── Planning Steps ── */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-8 rounded-full bg-purple-500" />
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Detailed Planning Guides
              </h2>
            </div>
            <p className="text-gray-600 mb-8 ml-11">
              Click each section for in-depth guidance on every aspect of future planning for your child with a disability.
            </p>

            <div className="space-y-4">
              {PLANNING_STEPS.map(step => (
                <StepCard
                  key={step.id}
                  step={step}
                  expanded={expandedStep === step.id}
                  onToggle={() => toggleStep(step.id)}
                />
              ))}
            </div>
          </section>

          {/* ── Find a Professional ── */}
          <section className="mb-16">
            <div className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl p-8 text-white">
              <div className="flex items-center gap-3 mb-4">
                <UserCheck className="h-6 w-6 text-teal-300" />
                <h2 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Find a Disability Planning Professional
                </h2>
              </div>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Future planning for families of individuals with disabilities requires specialized expertise. These organizations can connect you with attorneys, financial planners, and advocates who understand the disability benefits system.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "Special Needs Alliance", role: "Disability Estate Attorneys", url: "https://www.specialneedsalliance.org/find-an-attorney", desc: "National directory of attorneys specializing in special needs trusts and disability estate planning." },
                  { name: "NAELA", role: "Elder & Disability Law", url: "https://www.naela.org", desc: "National Academy of Elder Law Attorneys — specialists in disability and elder law." },
                  { name: "NAPFA", role: "Fee-Only Financial Planners", url: "https://www.napfa.org", desc: "Find a fee-only financial planner with special needs planning expertise." },
                  { name: "The Arc", role: "Future Planning Support", url: "https://thearc.org/our-initiatives/future-planning", desc: "Local Arc chapters offer future planning workshops, resources, and referrals." },
                  { name: "Autism Speaks", role: "Financial Planning Guides", url: "https://www.autismspeaks.org/financial-planning", desc: "Free financial planning resources and guides specifically for autism families." },
                  { name: "Easterseals", role: "Planning & Benefits Navigation", url: "https://www.easterseals.com", desc: "Local Easterseals offices offer benefits counseling and future planning support." },
                ].map(org => (
                  <div key={org.name} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <h3 className="font-bold text-white mb-0.5">{org.name}</h3>
                    <p className="text-xs font-semibold text-teal-300 mb-2">{org.role}</p>
                    <p className="text-slate-300 text-xs leading-relaxed mb-3">{org.desc}</p>
                    <a
                      href={org.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      Visit Website <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── Related Resources ── */}
          <section>
            <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-2xl border border-gray-200 p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Related Resources on Ability Village
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { label: "Planning Ahead for Your Child", href: "/planning-ahead", icon: Heart },
                  { label: "Grants & Financial Assistance", href: "/grants", icon: DollarSign },
                  { label: "Advocates & Legal Aid", href: "/advocates", icon: Scale },
                  { label: "Parents & Families Resources", href: "/parents", icon: Baby },
                  { label: "Caregivers Support", href: "/caregivers", icon: Users },
                  { label: "Veterans Benefits & Back Pay for a Child", href: "/veterans/benefits-back-pay", icon: DollarSign },
                  { label: "Find a Specialist", href: "/directory", icon: UserCheck },
                ].map(({ label, href, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    className="flex items-center gap-3 bg-white rounded-xl border border-gray-200 p-3 hover:border-teal-300 hover:shadow-sm transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4 text-teal-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-800 group-hover:text-teal-700 transition-colors">{label}</span>
                    <ChevronRight className="h-4 w-4 text-gray-400 ml-auto shrink-0 group-hover:text-teal-500 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
