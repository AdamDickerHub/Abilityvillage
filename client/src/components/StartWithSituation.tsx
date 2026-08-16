import { Link } from "wouter";
import type { LucideIcon } from "lucide-react";
import { AlertTriangle, ArrowRight, Baby, BriefcaseBusiness, CircleDollarSign, GraduationCap, HeartHandshake, MapPin, Scale, Sparkles, UsersRound } from "lucide-react";
import { useAnalytics } from "@/hooks/useAnalytics";

type SituationPath = {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  tone: string;
  urgent?: boolean;
};

export const SITUATION_PATHS: SituationPath[] = [
  { id: "new_diagnosis", title: "A new diagnosis or changing needs", description: "Take calm first steps and find the right next guide.", href: "/guides/getting-started", icon: HeartHandshake, tone: "oklch(0.48 0.12 192)" },
  { id: "school_iep", title: "School, IEP, or evaluations", description: "Prepare for school supports, meetings, and assessment questions.", href: "/education/evaluations-assessments", icon: GraduationCap, tone: "oklch(0.55 0.16 260)" },
  { id: "benefits", title: "Benefits or financial support", description: "Explore SSI, Medicaid, ABLE, tax, and planning resources.", href: "/benefits-guide", icon: CircleDollarSign, tone: "oklch(0.55 0.15 140)" },
  { id: "find_support", title: "Find support near me", description: "Search professionals and organizations by need and location.", href: "/directory?type=Professional", icon: MapPin, tone: "oklch(0.48 0.12 192)" },
  { id: "caregiving", title: "Caregiving or respite", description: "Find practical support, respite options, and caregiver resources.", href: "/caregivers", icon: UsersRound, tone: "oklch(0.58 0.15 345)" },
  { id: "adult_life", title: "Adult life, work, or housing", description: "Plan for employment, independence, and the next life stage.", href: "/employment", icon: BriefcaseBusiness, tone: "oklch(0.60 0.15 30)" },
  { id: "advocacy", title: "Rights, advocacy, or representation", description: "Understand options and find nonpartisan official contacts.", href: "/advocates/find-representatives", icon: Scale, tone: "oklch(0.48 0.18 260)" },
  { id: "future", title: "Plan ahead for the future", description: "Build a practical plan for changing support and life needs.", href: "/future-care-plan", icon: Sparkles, tone: "oklch(0.55 0.16 80)" },
  { id: "crisis", title: "A crisis or immediate safety concern", description: "Find urgent support and clear next steps now.", href: "/crisis", icon: AlertTriangle, tone: "oklch(0.58 0.20 25)", urgent: true },
];

export function GuidedStartCta({ audience, message, href = "/start-with-your-situation", actionLabel = "Start with your situation" }: { audience: string; message: string; href?: string; actionLabel?: string }) {
  const { trackEvent } = useAnalytics();
  return (
    <section aria-label={`Guided support for ${audience}`} className="rounded-3xl border border-teal-100 bg-[oklch(0.98_0.02_80)] p-5 shadow-sm md:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">Not sure where to begin?</p>
          <h2 className="mt-1 text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Choose your next practical step.</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{message}</p>
        </div>
        <Link href={href} onClick={() => trackEvent("guided_start_opened", { origin: audience })} className="mr-16 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 sm:mr-0">{actionLabel} <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}

export default function StartWithSituation({ compact = false }: { compact?: boolean }) {
  const { trackEvent } = useAnalytics();
  const paths = compact ? SITUATION_PATHS.slice(0, 6) : SITUATION_PATHS;

  const trackPath = (path: SituationPath) => {
    // Deliberately records only a broad category ID and the page origin—never typed questions, health details, or location.
    trackEvent("guided_path_selected", { path_id: path.id, origin: compact ? "homepage" : "start_with_your_situation" });
  };

  return (
    <section aria-labelledby="start-with-situation-title" className={compact ? "rounded-3xl border border-teal-100 bg-white p-6 shadow-sm md:p-8" : "rounded-3xl border border-teal-100 bg-white p-6 shadow-sm md:p-8"}>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">A clearer place to begin</p>
          <h2 id="start-with-situation-title" className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>Start with your situation</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">Choose the closest starting point. You do not need to know every program or term before you begin.</p>
        </div>
        {compact && <Link href="/start-with-your-situation" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-teal-800 hover:underline">See all support paths <ArrowRight className="h-4 w-4" /></Link>}
      </div>

      <div className={`mt-6 grid gap-3 ${compact ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {paths.map((path) => {
          const Icon = path.icon;
          return (
            <Link
              key={path.id}
              href={path.href}
              onClick={() => trackPath(path)}
              className={`group rounded-2xl border p-4 transition duration-150 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 ${path.urgent ? "border-rose-200 bg-rose-50 hover:border-rose-300" : "border-slate-200 bg-white hover:border-teal-300"}`}
            >
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: `${path.tone}18`, color: path.tone }}><Icon className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 group-hover:text-teal-800">{path.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{path.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold" style={{ color: path.tone }}>Start here <ArrowRight className="h-3.5 w-3.5" /></span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {!compact && <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-600"><strong className="text-slate-900">Your privacy:</strong> Choosing a path does not create an account or save your situation on Ability Village. When analytics are enabled, the site records only the broad option selected to improve navigation—not your question, health details, or location. For immediate danger, call local emergency services; in the U.S., call or text 988 for crisis support.</div>}
    </section>
  );
}
