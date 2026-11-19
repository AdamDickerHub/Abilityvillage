import { useRef, useState, type MouseEvent } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  BriefcaseBusiness,
  Building2,
  Car,
  ChevronDown,
  DollarSign,
  Download,
  ExternalLink,
  Globe,
  Heart,
  Home,
  LifeBuoy,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import HubLayout, { type HubNavItem } from "@/components/HubLayout";
import SEO from "@/components/SEO";
import VeteranBusinessWorksheet from "@/components/VeteranBusinessWorksheet";
import HubBadge from "@/components/HubBadge";
import { hubWebsiteContent } from "@shared/hubWebsiteContent";
import HubOllieImage from "@/components/HubOllieImage";
import { PROGRAM_OLLIES } from "@shared/hubOllies";
import {
  VETERAN_BUSINESS_ROOT,
  VETERAN_BUSINESS_TITLE,
  VETERAN_BUSINESS_TAGLINE,
  VETERAN_BUSINESS_STAGES,
  VETERAN_BUSINESS_RESOURCES,
  VETERAN_BUSINESS_DOWNLOADS,
  getVeteranBusinessMetadata,
  type VeteranBusinessStage,
} from "@shared/veteranEntrepreneurship";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-4";
const textLink = `inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm py-2 text-base font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 ${focusRing}`;
const primaryAction = `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-base font-bold leading-snug text-white hover:bg-teal-950 ${focusRing}`;
const secondaryAction = `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-bold leading-snug text-slate-800 hover:bg-slate-50 ${focusRing}`;
const headingClass = "text-3xl font-bold leading-tight text-navy sm:text-4xl";

const VETERANS_NAV: HubNavItem[] = [
  { label: "Veterans Resource Hub", href: "/veterans", icon: Home },
  {
    label: "Entrepreneurship & Business",
    href: VETERAN_BUSINESS_ROOT,
    icon: BriefcaseBusiness,
  },
  {
    label: "AI & Next Chapter",
    href: "/veterans/ai-transition",
    icon: BriefcaseBusiness,
  },
  { label: "Mental Health", href: "/veterans/mental-health", icon: Brain },
  {
    label: "Benefits & Compensation",
    href: "/veterans/benefits",
    icon: DollarSign,
  },
  {
    label: "Housing & Homelessness",
    href: "/veterans/housing",
    icon: Building2,
  },
  { label: "Transportation", href: "/veterans/transportation", icon: Car },
  {
    label: "Employment",
    href: "/veterans/employment",
    icon: BriefcaseBusiness,
  },
  { label: "Legal Rights", href: "/veterans/legal", icon: Scale },
  { label: "Women Veterans", href: "/veterans/women", icon: Heart },
  { label: "Caregiver Support", href: "/veterans/caregivers", icon: Users },
  {
    label: "International Resources",
    href: "/veterans/international",
    icon: Globe,
  },
  {
    label: "Urgent support",
    href: "/veterans/everyday-support/need-help-now",
    icon: LifeBuoy,
  },
];

/** Native navigation first; move focus only after a visitor activates a local link. */
function focusNativeAnchor(
  event: MouseEvent<HTMLDivElement>,
  page: HTMLDivElement | null
) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return;
  if (!(event.target instanceof Element)) return;
  const anchor = event.target.closest<HTMLAnchorElement>("a[href^='#']");
  const hash = anchor?.getAttribute("href");
  if (!anchor || !hash || hash === "#" || anchor.hasAttribute("download"))
    return;
  let id: string;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return;
  }
  requestAnimationFrame(() => {
    const destination = document.getElementById(id);
    if (!destination || !page?.contains(destination)) return;
    const focused = document.activeElement;
    // Never pull focus away from a textarea, control, or link activated next.
    if (
      focused !== anchor &&
      focused !== document.body &&
      focused !== destination
    )
      return;
    destination.focus({ preventScroll: true });
  });
}

function BusinessStage({
  stage,
  index,
}: {
  stage: VeteranBusinessStage;
  index: number;
}) {
  const [worksheetOpen, setWorksheetOpen] = useState(false);
  const resources = VETERAN_BUSINESS_RESOURCES.filter(resource =>
    stage.resourceIds.includes(resource.id)
  );

  return (
    <article
      id={`business-stage-${stage.id}`}
      data-testid={`business-stage-${stage.id}`}
      aria-labelledby={`business-stage-heading-${stage.id}`}
      tabIndex={-1}
      className={`scroll-mt-40 min-w-0 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7 ${focusRing}`}
    >
      <div className="flex items-start gap-4">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-800 text-lg font-bold text-white"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0">
          <p className="text-base font-bold text-teal-800">Stage {index + 1}</p>
          <h3
            id={`business-stage-heading-${stage.id}`}
            className="mt-1 text-2xl font-bold leading-snug text-navy sm:text-3xl"
          >
            {stage.title}
          </h3>
        </div>
      </div>
      <p className="mt-5 text-base leading-7 text-slate-700">{stage.summary}</p>
      <h4 className="mt-6 text-lg font-bold text-slate-900">
        Take one practical step
      </h4>
      <ol className="mt-3 list-decimal space-y-3 pl-6 text-base leading-7 text-slate-700">
        {stage.steps.map((step, stepIndex) => (
          <li key={`${stage.id}-step-${stepIndex}`} className="pl-1">
            {step}
          </li>
        ))}
      </ol>
      {resources.length > 0 && (
        <div className="mt-6 border-t border-stone-200 pt-5">
          <p className="text-base font-bold text-slate-900">
            Check the original guidance
          </p>
          <ul className="mt-2 space-y-1">
            {resources.map(resource => (
              <li key={resource.id}>
                <a
                  href={`#business-resource-${resource.id}`}
                  className={textLink}
                >
                  <span className="min-w-0">{resource.title}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-base leading-7 text-slate-600">
            These links move to the source, cost, scope, and review date on this
            page.
          </p>
        </div>
      )}
      {stage.questions.length > 0 && (
        <details
          className="group mt-6 min-w-0 border-t border-teal-200 pt-4"
          onToggle={event => setWorksheetOpen(event.currentTarget.open)}
        >
          <summary
            className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl border border-teal-300 bg-teal-50 px-4 py-3 text-base font-bold leading-7 text-teal-950 [&::-webkit-details-marker]:hidden ${focusRing}`}
          >
            <span>Open optional stage {index + 1} worksheet</span>
            <ChevronDown
              aria-hidden="true"
              className="h-5 w-5 shrink-0 group-open:rotate-180"
            />
          </summary>
          <div className="mt-4 min-w-0">
            <VeteranBusinessWorksheet stage={stage} active={worksheetOpen} />
          </div>
        </details>
      )}
    </article>
  );
}

export default function VeteransEntrepreneurship() {
  const pageRef = useRef<HTMLDivElement>(null);
  const veterans = hubWebsiteContent.veterans;
  const metadata = getVeteranBusinessMetadata(VETERAN_BUSINESS_ROOT)!;

  return (
    <div
      ref={pageRef}
      data-testid="veteran-business-page"
      data-hub-id="veterans"
      onClick={event => focusNativeAnchor(event, pageRef.current)}
      className="veteran-business-shell min-w-0 text-base leading-7 text-slate-800 [overflow-wrap:anywhere]"
    >
      <SEO
        title={metadata.title.replace(/ \| Ability Village$/, "")}
        description={metadata.description}
        url={metadata.canonicalPath}
        image={metadata.image || veterans.image}
        imageAlt={veterans.imageAlt}
        imageWidth={1440}
        imageHeight={960}
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "/veterans" },
          { name: VETERAN_BUSINESS_TITLE, url: VETERAN_BUSINESS_ROOT },
        ]}
      />
      <style>{`
        /* Keep the existing shell/menu while meeting this sub-village's access sizes. */
        .veteran-business-shell main > section nav { font-size: 1rem; line-height: 1.75; }
        .veteran-business-shell main > section nav a { min-height: 44px; min-width: 44px; max-width: none; white-space: normal; overflow: visible; display: inline-flex; align-items: center; }
        .veteran-business-shell main > section nav [aria-current="page"] { max-width: none; white-space: normal; overflow: visible; }
        .veteran-business-shell main > .lg\\:hidden button,
        .veteran-business-shell main > .lg\\:hidden nav a,
        .veteran-business-shell main > div > div > aside nav a,
        .veteran-business-shell main > div > div > div > .print\\:hidden button {
          min-height: 44px; font-size: 1rem; line-height: 1.5;
        }
        .veteran-business-shell main > .lg\\:hidden nav { grid-template-columns: minmax(0, 1fr); }
        .veteran-business-shell main > .lg\\:hidden nav a { overflow-wrap: anywhere; }
        .veteran-business-shell a:focus-visible,
        .veteran-business-shell button:focus-visible,
        .veteran-business-shell summary:focus-visible { outline: 2px solid #0f766e; outline-offset: 3px; }
        @media print {
          .veteran-business-shell [data-testid="business-worksheet"] { display: none !important; }
        }
      `}</style>
      <a
        href="#business-roadmap"
        className={`sr-only fixed left-4 top-4 z-[250] rounded-xl bg-white px-5 py-3 font-bold text-teal-950 focus:not-sr-only ${focusRing}`}
      >
        Skip to business roadmap
      </a>
      <HubLayout
        hubTitle={VETERAN_BUSINESS_TITLE}
        hubTagline={VETERAN_BUSINESS_TAGLINE}
        hubColor="oklch(0.45 0.12 260)"
        hubBg="oklch(0.97 0.02 260)"
        hubIcon={BriefcaseBusiness}
        navItems={VETERANS_NAV}
        rootLabel="Veterans Resource Hub"
        rootHref="/veterans"
        heroContent={
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-cream text-slate-800">
            <div className="grid items-stretch lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)]">
              <div className="min-w-0 p-5 sm:p-8 lg:p-10">
                <p className="text-base font-bold text-teal-800">
                  Ability Village · A sub-village within the Veterans Hub
                </p>
                <h1 className="mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl">
                  {VETERAN_BUSINESS_TITLE}
                </h1>
                <p className="mt-5 text-xl font-bold leading-8 text-teal-900">
                  {VETERAN_BUSINESS_TAGLINE}
                </p>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
                  Start, rebuild, or grow a business at your own pace. Turn your
                  experience into an idea, make a practical plan, and choose
                  your next manageable step.
                </p>
                <div className="mt-7 flex flex-col flex-wrap gap-3 sm:flex-row">
                  <a href="#business-roadmap" className={primaryAction}>
                    Explore the roadmap
                    <ArrowRight
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0"
                    />
                  </a>
                  <a href="#business-downloads" className={secondaryAction}>
                    Download the toolkit
                    <Download aria-hidden="true" className="h-5 w-5 shrink-0" />
                  </a>
                  <a href="#business-resources" className={secondaryAction}>
                    Find trusted resources
                    <ShieldCheck
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0"
                    />
                  </a>
                </div>
                <p className="mt-5 text-base leading-7 text-slate-600">
                  Free educational tools. No account, enrollment, applications,
                  or sales funnel.
                </p>
              </div>
              <figure className="m-0 flex min-w-0 flex-col bg-white">
                <div className="flex flex-1 items-center justify-center bg-teal-50/50 p-5 sm:p-8">
                  <HubOllieImage
                    asset={PROGRAM_OLLIES.entrepreneurship}
                    testId="veteran-business-ollie"
                  />
                </div>
                <figcaption className="border-t border-stone-200 px-5 py-4 text-base leading-7 text-slate-600">
                  Ollie the Otter · Ability Village’s mascot in Veteran
                  Entrepreneurship &amp; Business Development.
                </figcaption>
              </figure>
            </div>
          </div>
        }
      >
        <div className="space-y-10 sm:space-y-14">
          <aside
            aria-labelledby="business-urgent-heading"
            className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-950"
          >
            <LifeBuoy aria-hidden="true" className="mt-1 h-6 w-6 shrink-0" />
            <div className="min-w-0">
              <h2 id="business-urgent-heading" className="text-lg font-bold">
                Need urgent support first?
              </h2>
              <p className="mt-2 text-base leading-7">
                These tools are not monitored and cannot provide crisis care.
                Use the existing Veteran urgent-support guide for real-time
                help.
              </p>
              <Link
                href="/veterans/everyday-support/need-help-now"
                className={`mt-2 inline-flex min-h-11 items-center rounded-sm py-2 text-base font-bold text-red-900 underline underline-offset-4 ${focusRing}`}
              >
                Get help now
                <ArrowRight
                  aria-hidden="true"
                  className="ml-2 h-4 w-4 shrink-0"
                />
              </Link>
            </div>
          </aside>

          <section
            aria-labelledby="business-start-heading"
            className="min-w-0 border-l-4 border-teal-700 pl-5 sm:pl-7"
          >
            <h2
              id="business-start-heading"
              className="text-2xl font-bold leading-snug text-navy"
            >
              A practical workspace, not a test
            </h2>
            <p className="mt-4 text-base leading-7">
              Your leadership, planning, technical, and problem-solving
              experience can be a starting point—not a requirement to have
              everything figured out. Choose a stage, read the short steps, and
              use its optional worksheet if that helps. Return to any stage in
              any order.
            </p>
            <p className="mt-4 text-base leading-7 text-slate-600">
              This initial release offers a roadmap, working notes, downloadable
              tools, and source-reviewed resources. Notes and progress are not
              saved, sent, scored, or tied to an account. Copy or download only
              what you choose before leaving.
            </p>
            <p className="mt-4 text-base leading-7 text-slate-600">
              <strong className="text-slate-900">U.S. guidance:</strong>{" "}
              Registration, permits, taxes, insurance, and licensing vary by
              state, locality, and business activity. This is educational
              information, not financial, legal, or medical advice. No loan,
              grant, certification, contract, income, or business outcome is
              guaranteed.
            </p>
          </section>

          <section
            id="business-roadmap"
            data-testid="business-roadmap"
            tabIndex={-1}
            aria-labelledby="business-roadmap-heading"
            className={`scroll-mt-40 min-w-0 rounded-sm ${focusRing}`}
          >
            <p className="text-base font-bold text-teal-800">
              Your business development roadmap
            </p>
            <h2
              id="business-roadmap-heading"
              className={`mt-3 ${headingClass}`}
            >
              Four stages. Your own starting point.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              From an idea to a plan, a clear identity, customer relationships,
              and a sustainable next step. There are no deadlines or completion
              requirements.
            </p>
            <nav
              aria-label="Choose a business development stage"
              className="mt-6"
            >
              <ol className="grid min-w-0 gap-3 sm:grid-cols-2">
                {VETERAN_BUSINESS_STAGES.map((stage, index) => (
                  <li key={stage.id} className="min-w-0">
                    <a
                      href={`#business-stage-${stage.id}`}
                      className={`flex min-h-16 h-full items-start gap-3 rounded-xl border border-teal-200 bg-teal-50 p-4 text-base font-bold leading-7 text-teal-950 hover:border-teal-700 ${focusRing}`}
                    >
                      <span className="shrink-0" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">{stage.title}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="ml-auto mt-1 h-4 w-4 shrink-0"
                      />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="mt-7 space-y-7">
              {VETERAN_BUSINESS_STAGES.map((stage, index) => (
                <BusinessStage key={stage.id} stage={stage} index={index} />
              ))}
            </div>
          </section>

          <section
            id="business-downloads"
            data-testid="business-downloads"
            tabIndex={-1}
            aria-labelledby="business-downloads-heading"
            className={`scroll-mt-40 min-w-0 rounded-2xl border border-stone-200 bg-cream p-5 sm:p-7 ${focusRing}`}
          >
            <p className="text-base font-bold text-teal-800">
              Take your work with you
            </p>
            <h2
              id="business-downloads-heading"
              className={`mt-3 ${headingClass}`}
            >
              Your free business toolkit
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-700">
              Use these blank planning templates on your own device or print
              them. They are starting points—not official registrations,
              applications, or finished business plans. Your answers are never
              added automatically.
            </p>
            <div className="mt-6 grid min-w-0 gap-4 sm:grid-cols-2">
              {VETERAN_BUSINESS_DOWNLOADS.map(download => (
                <article
                  key={download.id}
                  className="flex min-w-0 flex-col rounded-xl border border-stone-200 bg-white p-5"
                >
                  <p className="text-base font-bold text-teal-800">
                    {download.format} · Free download
                  </p>
                  <h3 className="mt-2 text-xl font-bold leading-snug text-navy">
                    {download.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-slate-700">
                    {download.description}
                  </p>
                  <div className="mt-auto pt-5">
                    <a
                      href={download.href}
                      download={download.filename}
                      className={`${secondaryAction} w-full text-left`}
                    >
                      <Download
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0"
                      />
                      <span className="min-w-0">
                        Download {download.title}
                        <span className="sr-only"> ({download.format})</span>
                      </span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-5 text-base leading-7 text-slate-600">
              Downloaded files stay wherever you save them. The optional
              worksheets above also offer plain-text copy, .txt download, and
              printing of one active worksheet only.
            </p>
          </section>

          <section
            id="business-access"
            tabIndex={-1}
            aria-labelledby="business-access-heading"
            className={`scroll-mt-40 min-w-0 rounded-2xl border border-teal-200 bg-white p-5 sm:p-7 ${focusRing}`}
          >
            <p className="text-base font-bold text-teal-800">
              Disability & access supports
            </p>
            <h2 id="business-access-heading" className={`mt-3 ${headingClass}`}>
              Build around how you work best
            </h2>
            <p className="mt-4 text-base leading-7">
              Disability, PTSD, neurodivergence, chronic pain, fatigue, or
              caregiving can change the pace and format you need. You do not
              need to disclose a diagnosis here or work through every task in
              one sitting.
            </p>
            <ul className="mt-5 list-disc space-y-3 pl-6 text-base leading-7 text-slate-700">
              <li>
                Choose one small task, leave questions blank, and take breaks.
                There is no timer, grade, or saved progress.
              </li>
              <li>
                Use written notes, your device's zoom or read-aloud tools, or a
                trusted support person if useful. This page does not include a
                built-in audio course.
              </li>
              <li>
                Ask a business adviser about accessible meetings, captions,
                written follow-ups, a quieter setting, flexible appointments, or
                virtual options. Confirm what the provider can offer before
                attending.
              </li>
              <li>
                Consider your workload, energy, transport, and access needs when
                planning hours, delivery, equipment, and business costs. You can
                explore an idea without committing to launch.
              </li>
              <li>
                If benefits, self-employment income, or disability-related
                support may interact, confirm your individual situation with the
                relevant program and a qualified adviser before making financial
                commitments.
              </li>
            </ul>
            <nav
              aria-label="Related Veteran access and wellbeing guides"
              className="mt-5 flex flex-col items-start gap-1"
            >
              <Link href="/veterans/employment" className={textLink}>
                Employment & vocational rehabilitation guidance
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>
              <Link href="/veterans/benefits" className={textLink}>
                Veteran benefits guidance
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>
              <Link href="/veterans/mental-health" className={textLink}>
                Mental health & wellbeing support
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>
            </nav>
          </section>

          <section
            id="business-resources"
            tabIndex={-1}
            aria-labelledby="business-resources-heading"
            className={`scroll-mt-40 min-w-0 rounded-sm ${focusRing}`}
          >
            <p className="text-base font-bold text-teal-800">
              Verify before you commit
            </p>
            <h2
              id="business-resources-heading"
              className={`mt-3 ${headingClass}`}
            >
              Official & free educational resources
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-700">
              Start with the original organization. Each resource explains its
              scope, cost, and review date so you can check whether it fits your
              business and circumstances.
            </p>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Free information does not mean every related service, filing,
              course, loan, or business expense is free. Eligibility and
              availability vary. A source review is not an endorsement,
              partnership, or promise of funding, mentor placement,
              certification, or contracting success. External sites have their
              own privacy and accessibility practices.
            </p>
            <div className="mt-6 space-y-4">
              {VETERAN_BUSINESS_RESOURCES.map(resource => (
                <article
                  id={`business-resource-${resource.id}`}
                  data-testid="business-resource"
                  key={resource.id}
                  tabIndex={-1}
                  aria-labelledby={`business-resource-title-${resource.id}`}
                  className={`scroll-mt-40 min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 ${focusRing}`}
                >
                  <p className="text-base font-bold text-teal-800">
                    {resource.organization}
                  </p>
                  <h3
                    id={`business-resource-title-${resource.id}`}
                    className="mt-2 text-xl font-bold leading-snug text-navy"
                  >
                    {resource.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-slate-700">
                    {resource.description}
                  </p>
                  <dl className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-base leading-7">
                    <div>
                      <dt className="inline font-bold text-slate-900">
                        Scope:{" "}
                      </dt>
                      <dd className="inline text-slate-700">
                        {resource.jurisdiction}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline font-bold text-slate-900">
                        Cost:{" "}
                      </dt>
                      <dd className="inline text-slate-700">{resource.cost}</dd>
                    </div>
                    <div>
                      <dt className="inline font-bold text-slate-900">
                        Last source check:{" "}
                      </dt>
                      <dd className="inline text-slate-700">
                        <time dateTime={resource.checkedAt}>
                          {resource.checkedAt}
                        </time>
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="font-bold text-slate-900">Source URL</dt>
                      <dd className="break-all text-slate-600">
                        {resource.url}
                      </dd>
                    </div>
                  </dl>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-3 ${textLink}`}
                  >
                    <span className="min-w-0">
                      Visit {resource.organization}
                    </span>
                    <ExternalLink
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                    />
                    <span className="sr-only">
                      {" "}
                      (external site, opens in a new tab)
                    </span>
                  </a>
                </article>
              ))}
            </div>
            <Link href="/resource-standards" className={`mt-4 ${textLink}`}>
              How Ability Village reviews resources
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
          </section>

          <section
            aria-labelledby="business-future-heading"
            className="min-w-0 rounded-2xl border border-stone-200 bg-cream p-5 sm:p-7"
          >
            <p className="text-base font-bold text-slate-600">
              Future development · Not activated
            </p>
            <h2
              id="business-future-heading"
              className="mt-3 text-2xl font-bold leading-snug text-navy"
            >
              A foundation we can build on
            </h2>
            <p className="mt-4 text-base leading-7">
              These are future ideas, not services available in this initial
              release. No enrollment, matching request, or listing submission is
              open here.
            </p>
            <dl className="mt-5 space-y-5 text-base leading-7">
              <div>
                <dt className="font-bold text-navy">
                  Veteran Business Builder Academy
                </dt>
                <dd className="mt-1 text-slate-700">
                  A proposed self-paced entrepreneurship learning path. This
                  business Academy is not live; the roadmap and worksheets are
                  available now.
                </dd>
              </div>
              <div>
                <dt className="font-bold text-navy">
                  Mentorship opportunities
                </dt>
                <dd className="mt-1 text-slate-700">
                  Ability Village business mentor matching is not active. Any
                  mentoring resource above is an external provider with its own
                  process and availability.
                </dd>
              </div>
              <div>
                <dt className="font-bold text-navy">
                  Veteran-owned business directory
                </dt>
                <dd className="mt-1 text-slate-700">
                  A proposed business directory, not an active listing service
                  or procurement marketplace.
                </dd>
              </div>
            </dl>
          </section>

          <section
            aria-labelledby="business-collaboration-heading"
            className="grid min-w-0 items-start gap-6 border-t border-stone-300 pt-7 sm:grid-cols-[minmax(0,1fr)_10rem]"
          >
            <div className="min-w-0">
              <h2
                id="business-collaboration-heading"
                className="text-2xl font-bold text-navy"
              >
                Program collaboration
              </h2>
              <p className="mt-4 text-base font-bold text-slate-900">
                Lisa Benson — Co-Lead
              </p>
              <p className="mt-2 text-base leading-7 text-slate-700">
                Organizers identify Lisa Benson as Founder &amp; CEO of DeBella
                DeBall Designs and Co-Lead of this sub-village. This role and
                affiliation information was provided by the organizers.
              </p>
              <p className="mt-3 text-base leading-7 text-slate-600">
                <strong className="text-slate-900">
                  Commercial affiliation disclosure:
                </strong>{" "}
                DeBella DeBall Designs is a commercial business affiliation. Its
                mention is for transparency, not a paid-service recommendation,
                referral, or recruitment offer. Ability Village's educational
                tools remain free and do not require purchasing services.
              </p>
            </div>
            <figure className="m-0 min-w-0 rounded-xl border border-stone-200 bg-white p-3 text-center">
              <HubBadge hubId="veterans" className="mx-auto w-32 max-w-full" />
              <figcaption className="mt-2 text-base leading-6 text-slate-600">
                Existing Veterans Hub supporter badge
              </figcaption>
            </figure>
          </section>

          <nav
            aria-label="Continue in the Veterans Hub"
            className="flex flex-col items-start gap-3 border-t border-stone-200 pt-6 sm:flex-row sm:flex-wrap"
          >
            <Link href="/veterans" className={secondaryAction}>
              <ArrowLeft aria-hidden="true" className="h-5 w-5 shrink-0" />
              Back to the Veterans Hub
            </Link>
            <Link href="/veterans/ai-transition" className={textLink}>
              Explore AI &amp; Next Chapter
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
          </nav>
        </div>
      </HubLayout>
    </div>
  );
}
