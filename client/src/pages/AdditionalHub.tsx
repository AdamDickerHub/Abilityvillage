import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, BookOpen, LifeBuoy } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import HubBadge from "@/components/HubBadge";
import AdditionalHubChecklist from "@/components/AdditionalHubChecklist";
import CommunicationInterviewLibrary from "@/components/CommunicationInterviewLibrary";
import { ADDITIONAL_HUB_BY_ID } from "@shared/additionalHubContent";
import { HUB_ARCHITECTURE_BY_ID, getHubGroup } from "@shared/hubArchitecture";
import { getHubBadge } from "@shared/hubBadges";
import { getHubPageTitles } from "@shared/hubTitles";
import { type HubWebsiteContentKey } from "@shared/hubWebsiteContent";
import { getHubOllie } from "@shared/hubOllies";
import HubOllieImage from "@/components/HubOllieImage";

const focusClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#203a5a] focus-visible:ring-offset-4";
const headingClass = `font-serif text-3xl font-bold leading-tight text-[#172c47] sm:text-4xl ${focusClass}`;
const headingStyle: CSSProperties = {
  scrollMarginTop: "calc(var(--additional-header-height, 88px) + 24px)",
};
const sectionLinks = [
  { id: "start-here", label: "Start here" },
  { id: "resources", label: "Reviewed resources" },
  { id: "checklist", label: "Your checklist" },
  { id: "why-this-hub", label: "Why this hub" },
] as const;

function reviewDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T12:00:00Z`));
}

function focusFragment(
  root: HTMLDivElement | null,
  hash: string,
  preserveInteractiveFocus = false
) {
  if (!root || !hash) return;
  let id: string;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return;
  }
  const target = document.getElementById(id);
  if (!target || !root.contains(target) || !target.hasAttribute("tabindex"))
    return;
  const active = document.activeElement;
  if (
    preserveInteractiveFocus &&
    active !== target &&
    active instanceof Element &&
    active.closest("a,button,input,select,textarea")
  )
    return;
  // The CSS margin uses the measured masthead height, not a guessed desktop offset.
  target.scrollIntoView({ block: "start", behavior: "instant" });
  target.focus({ preventScroll: true });
}

export default function AdditionalHub({ hubId }: { hubId: string }) {
  const data = ADDITIONAL_HUB_BY_ID.get(hubId);
  const root = useRef<HTMLDivElement>(null);
  const [location] = useLocation();
  const [headerHeight, setHeaderHeight] = useState(88);
  const badge = getHubBadge(hubId);

  useEffect(() => {
    const header =
      root.current?.querySelector('[data-testid="hub-website-header"]') ??
      root.current?.querySelector("header");
    if (!header) return;
    const measure = () => {
      const bounds = header.getBoundingClientRect();
      setHeaderHeight(Math.ceil(Math.max(bounds.height, bounds.bottom, 0)));
    };
    measure();
    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(measure);
    observer?.observe(header);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [hubId]);

  useEffect(() => {
    let firstFrame = 0;
    let secondFrame = 0;
    const scheduleFocus = () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
      // Run after the shared route scroll-to-top and masthead/menu layout settle.
      firstFrame = window.requestAnimationFrame(() => {
        secondFrame = window.requestAnimationFrame(() =>
          focusFragment(root.current, window.location.hash, true)
        );
      });
    };
    scheduleFocus();
    window.addEventListener("hashchange", scheduleFocus);
    window.addEventListener("popstate", scheduleFocus);
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
      window.removeEventListener("hashchange", scheduleFocus);
      window.removeEventListener("popstate", scheduleFocus);
    };
  }, [hubId, location, headerHeight]);

  const navigateSection = (event: MouseEvent<HTMLDivElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    )
      return;
    if (!(event.target instanceof Element)) return;
    const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
    if (
      !anchor ||
      anchor.target === "_blank" ||
      anchor.hasAttribute("download")
    )
      return;
    const destination = new URL(anchor.href, window.location.href);
    if (
      destination.origin !== window.location.origin ||
      destination.pathname !== window.location.pathname ||
      !destination.hash
    )
      return;
    let target: HTMLElement | null;
    try {
      target = document.getElementById(
        decodeURIComponent(destination.hash.slice(1))
      );
    } catch {
      return;
    }
    if (
      !target ||
      !root.current?.contains(target) ||
      !target.hasAttribute("tabindex")
    )
      return;
    event.preventDefault();
    if (window.location.hash !== destination.hash)
      window.location.hash = destination.hash;
    focusFragment(root.current, destination.hash);
    // Let the header link's own handler close its mobile menu, then restore focus.
    window.requestAnimationFrame(() => {
      if (window.location.hash === destination.hash)
        focusFragment(root.current, destination.hash, true);
    });
  };

  if (!data) {
    return (
      <div className="min-h-screen bg-[#faf8f2] text-[#172c47]">
        <SEO title="Hub not found" noindex preserveExistingJsonLd />
        <Header />
        <main className="container min-h-[60vh] pb-16 pt-36">
          <h1 className="font-serif text-4xl font-bold">
            This hub was not found
          </h1>
          <p className="mt-5 text-base leading-7">
            Choose an available support hub to continue.
          </p>
          <Link
            href="/hubs"
            className={`mt-5 inline-flex min-h-11 items-center gap-2 text-base font-bold underline underline-offset-4 ${focusClass}`}
          >
            Explore all hubs{" "}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const group = getHubGroup(data.groupId);
  const architecture = HUB_ARCHITECTURE_BY_ID.get(data.id);
  const relatedHubs =
    architecture?.relatedHubIds
      .map(id => HUB_ARCHITECTURE_BY_ID.get(id))
      .filter(
        (hub): hub is NonNullable<typeof hub> =>
          hub !== undefined &&
          hub.id !== data.id &&
          hub.rootPath.startsWith("/")
      ) ?? [];
  const websiteKey = data.id as HubWebsiteContentKey;
  const ollie = getHubOllie(websiteKey);
  const highUrgency =
    data.id === "wandering-safety" ||
    data.id === "brain-health" ||
    data.id === "mental-health-trauma";
  const seoTitle = getHubPageTitles(data.rootPath)?.seoTitle ?? data.seoTitle;
  const pageSectionLinks =
    data.id === "communication-accessibility"
      ? [
          ...sectionLinks,
          { id: "interview-library", label: "Interviews & practical guides" },
        ]
      : sectionLinks;

  return (
    <div
      ref={root}
      data-testid={`additional-hub-${data.id}`}
      onClickCapture={navigateSection}
      className="min-h-screen bg-[#faf8f2] text-base text-[#172c47] [overflow-wrap:anywhere]"
      style={
        { "--additional-header-height": `${headerHeight}px` } as CSSProperties
      }
    >
      <SEO
        title={seoTitle}
        description={data.description}
        url={data.rootPath}
        image={badge?.src}
        imageAlt={badge?.alt}
        imageWidth={badge?.width}
        imageHeight={badge?.height}
        preserveExistingJsonLd
      />
      <Header hubWebsiteKey={websiteKey} />
      <main style={{ paddingTop: headerHeight }}>
        <aside
          aria-label="Urgent support and the limits of this hub"
          data-testid="additional-hub-urgent-support"
          className={
            highUrgency
              ? "border-b border-[#9b3939] bg-[#fff1ed]"
              : "border-b border-[#d8ccaf] bg-[#f4ecd8]"
          }
        >
          <div className="container max-w-6xl py-5 sm:py-6">
            <Link
              href="/crisis-support"
              className={`inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-base font-bold text-[#852c2c] underline underline-offset-4 hover:text-[#5c1717] ${focusClass}`}
            >
              <LifeBuoy className="h-5 w-5 shrink-0" aria-hidden="true" />
              Urgent help: open Crisis Support
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <p className="mt-2 max-w-5xl text-base leading-7 text-[#3c3540]">
              {data.urgentNote}
            </p>
            <p className="mt-2 text-base font-semibold leading-7 text-[#3c3540]">
              General information, not individual advice. This website does not
              monitor safety or provide emergency response.
            </p>
          </div>
        </aside>

        <section
          data-testid="hub-image-header"
          aria-labelledby="additional-hub-title"
          className="border-b border-[#dcd5c8] bg-[#faf8f2]"
        >
          <div
            className={`container grid max-w-6xl gap-8 py-10 sm:py-14 md:items-center md:gap-12 ${ollie ? "md:grid-cols-[minmax(0,1fr)_380px]" : "md:grid-cols-[minmax(0,1fr)_208px]"}`}
          >
            <div className="min-w-0">
              <Link
                href="/hubs"
                className={`inline-flex min-h-11 items-center text-base font-semibold text-[#5d471f] underline underline-offset-4 hover:text-[#172c47] ${focusClass}`}
              >
                All Ability Village hubs
              </Link>
              <p className="mt-4 text-base font-semibold text-[#6b4d1c]">
                {group?.title ?? "Ability Village support hub"}
              </p>
              <h1
                id="additional-hub-title"
                className="mt-3 max-w-4xl font-serif text-4xl font-bold leading-[1.15] text-[#172c47] sm:text-5xl"
              >
                {data.name}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-[#35465a] sm:text-lg">
                {data.intro}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`${data.rootPath}#start-here`}
                  className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#203a5a] px-5 py-3 text-base font-bold text-white hover:bg-[#142841] ${focusClass}`}
                >
                  Find your starting point{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`${data.rootPath}#checklist`}
                  className={`inline-flex min-h-12 items-center justify-center rounded-md border border-[#9b845a] bg-[#f4ecd8] px-5 py-3 text-base font-bold text-[#172c47] hover:bg-[#e9dec5] ${focusClass}`}
                >
                  Make a small plan
                </a>
              </div>
              <p className="mt-5 text-base leading-7 text-[#35465a]">
                No account needed. Read at your own pace; all planning tasks are
                optional.
              </p>
            </div>
            <figure className="min-w-0 w-full justify-self-start md:justify-self-center">
              {ollie ? (
                <>
                  <div className="flex justify-center rounded-3xl bg-teal-50/50 p-4">
                    <HubOllieImage asset={ollie} />
                  </div>
                  <figcaption className="mt-3 flex items-center gap-4 text-base leading-7 text-[#35465a]">
                    <HubBadge
                      hubId={data.id}
                      loading="eager"
                      className="w-24 shrink-0"
                    />
                    <span>
                      Ollie the Otter · Ability Village’s mascot in {data.name}.
                      {ollie.artworkNote && (
                        <span
                          data-testid="hub-ollie-artwork-note"
                          className="mt-2 block text-sm leading-6"
                        >
                          {ollie.artworkNote}
                        </span>
                      )}
                    </span>
                  </figcaption>
                </>
              ) : (
                <HubBadge
                  hubId={data.id}
                  loading="eager"
                  className="w-44 max-w-[208px] sm:w-52"
                />
              )}
            </figure>
          </div>
        </section>

        <nav
          aria-label={`${data.name} page sections`}
          className="border-b border-[#dcd5c8] bg-white"
        >
          <div className="container max-w-6xl py-5">
            <p className="text-base font-bold text-[#172c47]">On this page</p>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
              {pageSectionLinks.map(item => (
                <li key={item.id}>
                  <a
                    href={`${data.rootPath}#${item.id}`}
                    className={`inline-flex min-h-11 items-center rounded-sm py-2 text-base font-semibold text-[#203a5a] underline decoration-[#b99a5b] underline-offset-4 hover:text-[#6b4d1c] ${focusClass}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {data.id === "communication-accessibility" && (
          <CommunicationInterviewLibrary />
        )}

        <section aria-labelledby="start-here" className="py-12 sm:py-16">
          <div className="container max-w-6xl">
            <h2
              id="start-here"
              tabIndex={-1}
              style={headingStyle}
              className={headingClass}
            >
              Start here: choose what matters today
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-[#35465a]">
              Use the three topic guides below to find practical questions and
              actions. Start with one that fits your situation, involve the
              person being supported, and adapt or skip anything that is not
              useful.
            </p>
            <ol className="mt-6 divide-y divide-[#dcd5c8] border-y border-[#dcd5c8]">
              {data.sections.map((section, index) => (
                <li key={section.title}>
                  <a
                    href={`${data.rootPath}#topic-${index + 1}`}
                    className={`flex min-h-14 items-center justify-between gap-4 rounded-sm py-4 text-base font-bold text-[#203a5a] underline decoration-[#b99a5b] underline-offset-4 hover:text-[#6b4d1c] ${focusClass}`}
                  >
                    <span className="min-w-0">
                      <span className="mr-3 text-[#6b4d1c]">{index + 1}.</span>
                      {section.title}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0"
                    />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="why-this-hub"
          className="border-y border-[#dcd5c8] bg-[#eee8da] py-12 sm:py-16"
        >
          <div className="container grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="min-w-0">
              <p className="text-base font-semibold text-[#6b4d1c]">
                The purpose behind this hub
              </p>
              <h2
                id="why-this-hub"
                tabIndex={-1}
                style={headingStyle}
                className={`mt-2 ${headingClass}`}
              >
                Why this hub
              </h2>
              <p className="mt-5 text-base leading-8 text-[#35465a]">
                {data.why}
              </p>
            </div>
            <div className="min-w-0">
              <h3 className="font-serif text-2xl font-bold leading-tight text-[#172c47]">
                Scope, jurisdiction, and limits
              </h3>
              <p className="mt-5 text-base leading-8 text-[#35465a]">
                {data.scopeNote}
              </p>
              <p className="mt-4 text-base leading-7 text-[#35465a]">
                <strong>Content reviewed:</strong>{" "}
                <time dateTime={data.reviewedAt}>
                  {reviewDate(data.reviewedAt)}
                </time>
                . Resources are information, not endorsements, accreditation, or
                guarantees of access, eligibility, availability, or outcomes.
              </p>
            </div>
          </div>
        </section>

        {data.sections.map((section, index) => (
          <section
            key={`${data.id}-${index}`}
            aria-labelledby={`topic-${index + 1}`}
            className={`border-b border-[#dcd5c8] py-12 sm:py-16 ${index % 2 === 1 ? "bg-white" : "bg-[#faf8f2]"}`}
          >
            <div className="container max-w-6xl">
              <p className="text-base font-semibold text-[#6b4d1c]">
                Topic {index + 1} of {data.sections.length}
              </p>
              <h2
                id={`topic-${index + 1}`}
                tabIndex={-1}
                style={headingStyle}
                className={`mt-2 max-w-4xl ${headingClass}`}
              >
                {section.title}
              </h2>
              <div className="mt-7 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
                <div className="min-w-0 space-y-5">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="text-base leading-8 text-[#35465a]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="min-w-0 border-l-2 border-[#b99a5b] pl-5 sm:pl-7">
                  <h3 className="text-xl font-bold leading-7 text-[#172c47]">
                    Practical steps and questions
                  </h3>
                  <ol className="mt-4 list-decimal space-y-4 pl-5 text-base leading-7 text-[#35465a] marker:font-bold marker:text-[#6b4d1c]">
                    {section.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="pl-1">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </section>
        ))}

        <section
          aria-labelledby="resources"
          data-testid="additional-hub-resources"
          className="bg-white py-12 sm:py-16"
        >
          <div className="container max-w-6xl">
            <p className="inline-flex items-center gap-2 text-base font-semibold text-[#6b4d1c]">
              <BookOpen aria-hidden="true" className="h-5 w-5" /> Read the
              original sources
            </p>
            <h2
              id="resources"
              tabIndex={-1}
              style={headingStyle}
              className={`mt-2 ${headingClass}`}
            >
              Reviewed resources
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-[#35465a]">
              These {data.resources.length} resources informed this hub. Each
              listing shows who published it, where it applies, what costs are
              known or unknown, and the publisher’s organizational or commercial
              connection. Check the source and provider directly for current
              local details.
            </p>
            <p className="mt-3 max-w-3xl text-base leading-7 text-[#35465a]">
              Links take you to external publishers; their privacy, access, and
              service terms apply. No-charge information does not mean any
              linked care, equipment, program, or service is free.
            </p>
            <div className="mt-8 divide-y divide-[#dcd5c8] border-y border-[#dcd5c8]">
              {data.resources.map(resource => (
                <article
                  key={resource.url}
                  className="grid gap-5 py-8 lg:grid-cols-[1fr_1fr] lg:gap-12"
                >
                  <div className="min-w-0">
                    <h3 className="font-serif text-2xl font-bold leading-snug text-[#172c47]">
                      <a
                        href={resource.url}
                        className={`rounded-sm text-[#203a5a] underline decoration-[#b99a5b] underline-offset-4 hover:text-[#6b4d1c] ${focusClass}`}
                      >
                        {resource.title}
                      </a>
                    </h3>
                    <p className="mt-4 text-base leading-7 text-[#35465a]">
                      {resource.description}
                    </p>
                    <a
                      href={resource.url}
                      className={`mt-4 block w-fit max-w-full rounded-sm break-words text-base leading-7 text-[#203a5a] underline underline-offset-4 hover:text-[#6b4d1c] ${focusClass}`}
                    >
                      {resource.url}
                    </a>
                  </div>
                  <dl className="min-w-0 space-y-3 text-base leading-7 text-[#35465a]">
                    <div>
                      <dt className="font-bold text-[#172c47]">Publisher</dt>
                      <dd>{resource.publisher}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#172c47]">
                        Scope and jurisdiction
                      </dt>
                      <dd>{resource.scope}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#172c47]">
                        Cost and service costs
                      </dt>
                      <dd>{resource.costNote}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#172c47]">
                        Organization / commercial connection
                      </dt>
                      <dd>{resource.connection}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#172c47]">
                        Source reviewed
                      </dt>
                      <dd>{reviewDate(resource.reviewedAt)}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        <AdditionalHubChecklist
          key={data.id}
          hubId={data.id}
          tasks={data.planningSteps}
        />

        {relatedHubs.length > 0 && (
          <section
            aria-labelledby="additional-related-hubs"
            className="py-12 sm:py-16"
          >
            <div className="container max-w-6xl">
              <h2
                id="additional-related-hubs"
                className="font-serif text-3xl font-bold leading-tight text-[#172c47]"
              >
                Explore connected support
              </h2>
              <p className="mt-4 text-base leading-7 text-[#35465a]">
                These related hubs cover different needs. Choose the next topic
                that fits, without having to create an account.
              </p>
              <nav
                aria-label={`Related hubs for ${data.name}`}
                className="mt-5"
              >
                <ul className="flex flex-wrap gap-x-7 gap-y-2">
                  {relatedHubs.map(hub => (
                    <li key={hub.id}>
                      <Link
                        href={hub.rootPath}
                        className={`inline-flex min-h-12 items-center gap-2 rounded-sm py-2 text-base font-bold text-[#203a5a] underline decoration-[#b99a5b] underline-offset-4 hover:text-[#6b4d1c] ${focusClass}`}
                      >
                        {hub.title}
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </section>
        )}
      </main>
      <Footer hubWebsiteKey={websiteKey} />
    </div>
  );
}
