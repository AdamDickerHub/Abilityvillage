import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Compass, RefreshCw, ShieldCheck } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";

type Region = "us" | "canada" | "uk-europe" | "international" | null;
type Goal = "benefits" | "home-support" | "grants" | "planning" | null;
type Audience = "child-family" | "adult-self" | "caregiver" | null;

const regions: { id: Exclude<Region, null>; label: string; detail: string }[] = [
  { id: "us", label: "United States", detail: "Federal programs, state programs, and HCBS waiver pathways." },
  { id: "canada", label: "Canada", detail: "Federal and province or territory funding pathways." },
  { id: "uk-europe", label: "United Kingdom or Europe", detail: "Country and local-authority funding information." },
  { id: "international", label: "Another country", detail: "International resource pathways and local discovery." },
];

const goals: { id: Exclude<Goal, null>; label: string; detail: string }[] = [
  { id: "benefits", label: "Benefits or coverage", detail: "I want to understand established public-benefit routes." },
  { id: "home-support", label: "Support at home or in the community", detail: "I am exploring service, care, or waiver pathways." },
  { id: "grants", label: "Grants or short-term support", detail: "I need current grant and local-support starting points." },
  { id: "planning", label: "Savings, records, or future planning", detail: "I want planning and document-preparation resources." },
];

const audiences: { id: Exclude<Audience, null>; label: string }[] = [
  { id: "child-family", label: "A child or family" },
  { id: "adult-self", label: "An adult or self-advocate" },
  { id: "caregiver", label: "A caregiver or supporter" },
];

function getRecommendations(region: Exclude<Region, null>, goal: Exclude<Goal, null>, audience: Exclude<Audience, null>) {
  const shared = [
    { href: "/tools/funding-meeting-checklist", title: "Prepare for a funding meeting", detail: "Print the funding-meeting checklist to organize questions, records, and follow-up without saving personal information." },
    { href: "/funding", title: "Browse the full Funding & Grants Hub", detail: "Compare existing category guides and official-resource pathways." },
  ];
  const appealFollowUp = goal === "benefits" || goal === "home-support"
    ? [{ href: "/benefits-appeal-readiness", title: "If you receive a denial or adverse notice", detail: "Use the existing private toolkit to organize the notice, deadline, records, questions, and next actions before requesting review." }]
    : [];

  const audienceNote = audience === "child-family"
    ? "For a child or family, bring current evaluations, school or care records, and questions to the official program or qualified professional."
    : audience === "caregiver"
      ? "For a caregiver, begin with the person’s goals, consent and access needs, and current program notices."
      : "For an adult or self-advocate, begin with current goals, work history where relevant, and any official notices already received.";

  if (region === "canada") {
    return {
      note: `${audienceNote} Program availability and rules vary by province or territory.`,
      items: [
        { href: "/funding/canada", title: "Canada funding pathways", detail: "Explore existing RDSP, disability tax credit, provincial, and territory resource guidance." },
        ...appealFollowUp, ...shared,
      ],
    };
  }
  if (region === "uk-europe") {
    return {
      note: `${audienceNote} Eligibility and support vary by country and local authority.`,
      items: [
        { href: "/funding/uk-europe", title: "UK & Europe funding pathways", detail: "Start with the existing country and local-authority guide collection." },
        ...appealFollowUp, ...shared,
      ],
    };
  }
  if (region === "international") {
    return {
      note: `${audienceNote} Use the country-specific guide as a starting point and confirm details with an official local source.`,
      items: [
        { href: "/funding/international", title: "International funding pathways", detail: "Browse existing country and regional funding-resource starting points." },
        ...appealFollowUp, ...shared,
      ],
    };
  }

  const US_ITEMS: Record<Exclude<Goal, null>, { href: string; title: string; detail: string }[]> = {
    benefits: [
      { href: "/funding/federal", title: "Federal benefits (USA)", detail: "Review SSI, SSDI, Medicaid, Medicare, and CHIP information in the existing guide." },
      { href: "/funding/states", title: "State-by-state funding", detail: "Find the existing state program and agency pathways." },
    ],
    "home-support": [
      { href: "/funding/waivers", title: "Medicaid waiver pathways", detail: "Explore existing HCBS information, application preparation, and state links." },
      { href: "/funding/states", title: "State and local programs", detail: "Use the state guide to find current location-specific next steps." },
    ],
    grants: [
      { href: "/funding/grants", title: "Grants and short-term support", detail: "Browse existing grant, scholarship, and emergency-support resources." },
      { href: "/crisis-support", title: "Urgent support guidance", detail: "If basic needs are urgent, use the existing crisis and local-resource pathway." },
    ],
    planning: [
      { href: "/funding/able-trusts", title: "ABLE accounts and trusts", detail: "Review existing savings and planning guide material before consulting a qualified advisor." },
      { href: "/future-care-plan", title: "Future care planning", detail: "Use the existing planning resources to organize long-term questions and records." },
    ],
  };

  return { note: `${audienceNote} This guide offers starting paths, not an eligibility decision or financial, legal, or tax advice.`, items: [...US_ITEMS[goal], ...appealFollowUp, ...shared] };
}

function ChoiceGrid<T extends string>({ label, choices, value, onChange }: { label: string; choices: { id: T; label: string; detail?: string }[]; value: T | null; onChange: (value: T) => void }) {
  return <section>
    <h2 className="text-lg font-bold text-gray-900">{label}</h2>
    <div className="mt-3 grid gap-3 sm:grid-cols-2">
      {choices.map((choice) => {
        const selected = value === choice.id;
        return <button key={choice.id} type="button" onClick={() => onChange(choice.id)} aria-pressed={selected} className={`rounded-2xl border p-4 text-left transition ${selected ? "border-emerald-600 bg-emerald-50 shadow-sm" : "border-gray-200 bg-white hover:border-emerald-300 hover:shadow-sm"}`}>
          <span className="flex items-start gap-3"><span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${selected ? "border-emerald-600 bg-emerald-600 text-white" : "border-gray-300"}`}>{selected && <CheckCircle2 className="h-3.5 w-3.5" />}</span><span><strong className="block text-sm text-gray-900">{choice.label}</strong>{choice.detail && <span className="mt-1 block text-xs leading-relaxed text-gray-600">{choice.detail}</span>}</span></span>
        </button>;
      })}
    </div>
  </section>;
}

export default function FundingPathwayFinder() {
  const [region, setRegion] = useState<Region>(null);
  const [goal, setGoal] = useState<Goal>(null);
  const [audience, setAudience] = useState<Audience>(null);
  const result = useMemo(() => region && goal && audience ? getRecommendations(region, goal, audience) : null, [region, goal, audience]);
  const reset = () => { setRegion(null); setGoal(null); setAudience(null); };

  return <PageLayout title="Funding Pathway Finder" subtitle="Choose a broad starting point, then open the existing Ability Village guides and official-resource pathways that match your question." section="resources" breadcrumb={[{ label: "Funding & Grants", href: "/funding" }]} badge="Informational planning tool" heroColor="oklch(0.32 0.12 145)">
    <SEO title="Funding Pathway Finder" description="An informational guide to existing Ability Village funding and benefits resources." url="/tools/funding-pathway-finder" />
    <section className="container py-10 md:py-14">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5 text-sm text-emerald-950"><div className="flex gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" /><p><strong>This finder does not determine eligibility, availability, or funding outcomes.</strong> It does not ask for names, income, diagnoses, or account details. Your selections stay on this page and are not saved.</p></div></div>
        <div className="mt-8 space-y-8">
          <ChoiceGrid label="1. Where are you looking for support?" choices={regions} value={region} onChange={setRegion} />
          <ChoiceGrid label="2. What kind of funding question do you have?" choices={goals} value={goal} onChange={setGoal} />
          <ChoiceGrid label="3. Who is this planning for?" choices={audiences} value={audience} onChange={setAudience} />
        </div>
        {result && <section aria-live="polite" className="mt-10 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Suggested starting paths</p><h2 className="mt-2 text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Open the guides that fit your current question</h2></div><button type="button" onClick={reset} className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"><RefreshCw className="h-4 w-4" /> Start over</button></div>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">{result.note}</p>
          <div className="mt-6 grid gap-3 md:grid-cols-2">{result.items.map((item) => <Link key={item.href} href={item.href} className="group rounded-2xl border border-gray-100 p-5 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"><Compass className="h-5 w-5 text-emerald-700" /><h3 className="mt-3 font-bold text-gray-900 group-hover:text-emerald-800">{item.title}</h3><p className="mt-1 text-sm leading-relaxed text-gray-600">{item.detail}</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700">Open resource <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></Link>)}</div>
        </section>}
      </div>
    </section>
  </PageLayout>;
}
