import { Link } from "wouter";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, LifeBuoy, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import VeteransAcademyProgress from "@/components/VeteransAcademyProgress";
import { useVeteransAcademyProgress } from "@/hooks/useVeteransAcademyProgress";
import {
  academyModuleHref,
  VETERANS_ACADEMY_MODULES,
  VETERANS_ACADEMY_PATH,
} from "@shared/veteransAcademy";
import { getVeteransAcademyMetadata } from "@shared/veteransAcademyMetadata";
import { hubWebsiteContent } from "@shared/hubWebsiteContent";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-4";
const textLink = `inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm py-2 font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 ${focusRing}`;
const primaryButton = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal-800 px-6 py-3 text-base font-bold text-white hover:bg-teal-950 ${focusRing}`;
const secondaryButton = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-bold text-slate-800 hover:bg-slate-50 ${focusRing}`;

export default function VeteransAcademyOverview() {
  const progress = useVeteransAcademyProgress();
  const metadata = getVeteransAcademyMetadata(VETERANS_ACADEMY_PATH)!;
  const veterans = hubWebsiteContent.veterans;
  const modules = [...VETERANS_ACADEMY_MODULES].sort((a, b) => a.id - b.id);

  return (
    <div data-testid="academy-overview" className="min-h-screen min-w-0 bg-white text-base leading-7 text-slate-800 [overflow-wrap:anywhere]">
      <SEO
        title={metadata.title}
        description={metadata.description}
        noindex={metadata.noindex}
        url={VETERANS_ACADEMY_PATH}
        image={veterans.image}
        imageAlt={veterans.imageAlt}
        imageWidth={1440}
        imageHeight={960}
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "/veterans" },
          { name: "AI & Next Chapter", url: "/veterans/ai-transition" },
          { name: "VET-AI Academy", url: VETERANS_ACADEMY_PATH },
        ]}
      />
      <Header />
      <a href="#academy-main" className={`sr-only fixed left-4 top-4 z-[250] rounded-xl bg-white px-5 py-3 font-bold text-teal-900 focus:not-sr-only ${focusRing}`}>
        Skip to Academy content
      </a>
      <main id="academy-main" className="min-w-0 pt-[104px]">
        <section aria-labelledby="academy-heading" className="border-b border-stone-200 bg-cream py-8 sm:py-12 lg:py-16">
          <div className="container max-w-7xl">
            <nav aria-label="Breadcrumb" className="mb-7">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-slate-600">
                <li><Link href="/veterans" className={textLink}>Veterans Hub</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li>
                <li><Link href="/veterans/ai-transition" className={textLink}>AI &amp; Next Chapter</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li>
                <li aria-current="page">VET-AI Academy</li>
              </ol>
            </nav>
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] lg:gap-14">
              <div className="min-w-0">
                <p className="font-bold uppercase tracking-[0.12em] text-teal-800">Learn. Try. Verify. Choose your next step.</p>
                <h1 id="academy-heading" className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-navy sm:text-5xl lg:text-6xl">VET-AI Academy</h1>
                <p className="mt-5 max-w-2xl text-xl leading-8 text-slate-700">
                  Eight introductory modules for your next chapter. Build confidence with AI,
                  explore civilian careers and business ideas, and find a manageable way forward.
                </p>
                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
                  Start at the beginning or choose the topic that matters today. Every lesson is
                  available at your own pace, with plain-language concepts, fictional practice,
                  knowledge checks, and original-source references. Take breaks and revisit any module.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link href={academyModuleHref(1)} className={primaryButton}>
                    Start with module 1 <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </Link>
                  <a href="#academy-modules" className={secondaryButton}><BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" /> Browse all eight modules</a>
                </div>
                <p className="mt-4 text-base text-slate-600">No account, enrollment, deadline, quiz grade, or accredited certificate.</p>
              </div>
              <aside aria-label="Learning that stays in your hands" className="min-w-0 overflow-hidden rounded-3xl bg-navy text-white">
                <img src={veterans.image} alt={veterans.imageAlt} width={1440} height={960} className="aspect-[3/2] w-full object-cover" />
                <div className="p-6 sm:p-8">
                  <p className="font-bold text-orange-light">A little practice. No pressure.</p>
                  <p className="mt-3 text-2xl font-bold leading-snug" style={{ fontFamily: "'Playfair Display', serif" }}>Your experience matters. Your judgment stays in charge.</p>
                  <p className="mt-4 text-base leading-7 text-slate-200">These lessons offer a place to learn—not a decision about your future. Try one idea, check it with a real source, and decide what is useful for you.</p>
                </div>
              </aside>
            </div>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-orange-light bg-white p-5 sm:p-6">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-teal-800" aria-hidden="true" />
              <p className="max-w-4xl text-base leading-7">
                <strong>Educational practice only: no live AI, no submissions, and no official course completion.</strong>{" "}
                Knowledge-check answers and practice tools stay in temporary page memory and clear when you leave their lesson or reload.
                Progress is <strong>off by default</strong>. Only an explicit opt-in enables an explored-module list.
                The Academy does not build a complete résumé, translate a MOS into a guaranteed job match, or create a full business application.
              </p>
            </div>
          </div>
        </section>

        <aside aria-label="Urgent veteran support" className="border-b border-red-200 bg-red-50 py-4">
          <div className="container max-w-7xl flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-3 text-base leading-7 text-red-950"><LifeBuoy className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /><span>Need urgent support? These lessons and tools are not monitored and cannot provide crisis care.</span></p>
            <Link href="/veterans/everyday-support/need-help-now" className={`inline-flex min-h-11 shrink-0 items-center rounded-sm py-2 font-bold text-red-900 underline underline-offset-4 ${focusRing}`}>Get help now</Link>
          </div>
        </aside>

        <div className="container max-w-7xl py-10 sm:py-12">
          <VeteransAcademyProgress />
        </div>

        <section id="academy-modules" aria-labelledby="modules-heading" className="scroll-mt-40 pb-12 sm:pb-16">
          <div className="container max-w-7xl">
            <div className="max-w-3xl">
              <p className="font-bold uppercase tracking-[0.12em] text-teal-800">Your learning path</p>
              <h2 id="modules-heading" className="mt-3 text-3xl font-bold leading-tight text-navy sm:text-4xl">Eight modules. Any starting point.</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">Each card explains what you will explore. Open any lesson; nothing is marked explored automatically.</p>
            </div>
            <ol className="mt-8 grid items-stretch gap-6 md:grid-cols-2">
              {modules.map(module => {
                const explored = progress.enabled && progress.explored.includes(module.id);
                return (
                  <li key={module.id} className="min-w-0">
                    <article aria-labelledby={`module-${module.id}-title`} className="flex h-full min-w-0 flex-col rounded-2xl border border-stone-200 bg-cream p-5 shadow-sm sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="inline-flex items-center gap-3 font-bold text-teal-900"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-800 text-white">{String(module.id).padStart(2, "0")}</span> Module {module.id}</p>
                        {explored && <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1 text-base font-bold text-teal-950"><Check className="h-4 w-4" aria-hidden="true" /> Explored by you</span>}
                      </div>
                      <h3 id={`module-${module.id}-title`} className="mt-5 text-2xl font-bold leading-snug text-navy">{module.title}</h3>
                      <p className="mt-3 text-base leading-7 text-slate-700">{module.summary}</p>
                      <p className="mt-5 font-bold text-slate-900">What you will explore</p>
                      <ul className="mt-2 list-disc space-y-2 pl-5 text-base leading-7 text-slate-700">
                        {module.outcomes.map((outcome, index) => <li key={index}>{outcome}</li>)}
                      </ul>
                      <div className="mt-auto pt-6">
                        <Link href={academyModuleHref(module.id)} className={`${secondaryButton} w-full justify-between text-left`}>
                          <span>{explored ? "Revisit" : "Explore"} module {module.id}<span className="sr-only">: {module.title}</span></span>
                          <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section aria-labelledby="academy-scope-heading" className="border-t border-stone-200 bg-cream py-10">
          <div className="container max-w-7xl grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.8fr)]">
            <div className="max-w-3xl">
              <h2 id="academy-scope-heading" className="text-2xl font-bold text-navy">Keep learning connected to real support</h2>
              <p className="mt-3 text-base leading-7 text-slate-700">Each lesson includes source dates, scope, and links to existing guides. Many veteran programs are U.S.-specific; confirm jurisdiction, eligibility, costs, and current availability with the original provider. Source review is not an endorsement or a guarantee of a job, funding, benefits, or mentorship.</p>
              <Link href="/resource-standards" className={`mt-3 ${textLink}`}>How we review resources <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link>
            </div>
            <nav aria-label="Continue in the Veterans program" className="flex flex-col items-start gap-3">
              <Link href="/veterans/ai-transition" className={secondaryButton}><ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" /> Back to AI &amp; Next Chapter</Link>
              <Link href="/veterans" className={textLink}>Veterans Resource Hub <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link>
            </nav>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
