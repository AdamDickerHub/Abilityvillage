import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  ExternalLink,
  HeartHandshake,
  Play,
  ShieldCheck,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { getHubBadge } from "@shared/hubBadges";
import {
  FAITH_HUB,
  FAITH_VIDEO,
  FAITH_STARTING_POINTS,
  FAITH_CHECKLIST,
  FAITH_RESOURCES,
  FAITH_RELATED_HUBS,
  FAITH_DIVISION,
  FAITH_VISIT_GUIDE,
} from "@shared/faithHub";

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#614127] focus-visible:ring-offset-4";
const heading =
  "font-serif text-3xl font-bold leading-tight text-[#172c47] sm:text-4xl";
const sectionHeading = `${heading} scroll-mt-[calc(var(--faith-header-height)+24px)] ${focus}`;

function FaithVideo() {
  const [loaded, setLoaded] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);
  const loadButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (loaded) player.current?.focus({ preventScroll: true });
  }, [loaded]);
  return (
    <div
      data-testid="faith-featured-video"
      id="featured-video"
      tabIndex={-1}
      className={`min-w-0 overflow-hidden rounded-2xl border border-[#d9cebc] bg-white shadow-sm scroll-mt-[calc(var(--faith-header-height)+24px)] ${focus}`}
    >
      <div className="relative aspect-video w-full bg-[#14263d]">
        {loaded ? (
          <iframe
            ref={player}
            tabIndex={0}
            data-testid="faith-youtube-player"
            src={FAITH_VIDEO.embedUrl}
            title={`${FAITH_VIDEO.title} — ${FAITH_VIDEO.speaker}`}
            className="absolute inset-0 h-full w-full border-0"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            ref={loadButton}
            type="button"
            onClick={() => setLoaded(true)}
            aria-describedby="faith-video-privacy"
            className={`group absolute inset-0 flex h-full w-full items-center justify-center bg-[#14263d] text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#e5bd75]`}
          >
            <img
              src={FAITH_VIDEO.poster}
              alt={FAITH_VIDEO.posterAlt}
              width={480}
              height={360}
              className="absolute inset-0 h-full w-full object-contain opacity-75 transition-opacity duration-150 group-hover:opacity-100"
            />
            <span className="relative flex flex-col items-center gap-3">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white bg-[#14263d]/95">
                <Play aria-hidden="true" className="ml-1 h-8 w-8" />
              </span>
              <span className="rounded-md bg-[#14263d] px-4 py-2 text-base font-bold">
                Load Gabe Self’s video
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-sm font-bold uppercase tracking-wide text-[#614127]">
          Featured conversation · church context
        </p>
        <h2 className="mt-2 font-serif text-2xl font-bold leading-snug text-[#172c47]">
          {FAITH_VIDEO.title}
        </h2>
        <p className="mt-3 text-base leading-7 text-slate-700">
          Featuring <strong>{FAITH_VIDEO.speaker}</strong> · Published on
          YouTube by{" "}
          <a
            href={FAITH_VIDEO.publisherUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`font-semibold underline underline-offset-4 ${focus}`}
          >
            {FAITH_VIDEO.publisher}
          </a>
          .
        </p>
        <p
          id="faith-video-privacy"
          className="mt-3 text-sm leading-6 text-slate-700"
        >
          YouTube does not load here until you choose to load the video. Loading
          it connects to YouTube’s privacy-enhanced player; YouTube’s privacy
          terms then apply. No autoplay.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={FAITH_VIDEO.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center gap-2 text-base font-bold text-[#614127] underline underline-offset-4 ${focus}`}
          >
            Watch on YouTube{" "}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          {loaded && (
            <button
              type="button"
              onClick={() => {
                setLoaded(false);
                requestAnimationFrame(() =>
                  loadButton.current?.focus({ preventScroll: true })
                );
              }}
              className={`min-h-11 text-sm font-semibold text-slate-700 underline underline-offset-4 ${focus}`}
            >
              Unload YouTube player
            </button>
          )}
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          If playback is unavailable, use the YouTube link. Caption availability
          has not been verified; check the player’s CC options. A written topic
          summary is available below, not a verbatim transcript.
        </p>
      </div>
    </div>
  );
}

export default function FaithHub() {
  const root = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(144);
  const [checked, setChecked] = useState<string[]>([]);
  useEffect(() => {
    const header = root.current?.querySelector(
      '[data-testid="hub-website-header"]'
    );
    if (!header) return;
    const measure = () =>
      setHeaderHeight(
        Math.ceil(Math.max(header.getBoundingClientRect().bottom, 144))
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const focusHash = () => {
    let id: string;
    try {
      id = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return;
    }
    if (!id) return;
    const target = document.getElementById(id);
    if (
      !target ||
      !root.current?.contains(target) ||
      !target.hasAttribute("tabindex")
    )
      return;
    target.scrollIntoView({ block: "start", behavior: "instant" });
    target.focus({ preventScroll: true });
  };
  useEffect(() => {
    const timer = window.setTimeout(focusHash, 80);
    window.addEventListener("hashchange", focusHash);
    window.addEventListener("popstate", focusHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", focusHash);
      window.removeEventListener("popstate", focusHash);
    };
  }, [headerHeight]);
  const navigateSection = (event: MouseEvent<HTMLDivElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey ||
      !(event.target instanceof Element)
    )
      return;
    const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
    if (!anchor || anchor.target === "_blank") return;
    const url = new URL(anchor.href, window.location.href);
    if (
      url.origin !== window.location.origin ||
      url.pathname !== window.location.pathname ||
      !url.hash
    )
      return;
    event.preventDefault();
    if (window.location.hash !== url.hash) window.location.hash = url.hash;
    requestAnimationFrame(focusHash);
  };
  return (
    <div
      ref={root}
      onClickCapture={navigateSection}
      data-testid="faith-hub"
      className="min-h-screen bg-[#faf8f2] text-[#172c47] [overflow-wrap:anywhere]"
      style={{ "--faith-header-height": `${headerHeight}px` } as CSSProperties}
    >
      <SEO
        title={FAITH_HUB.seoTitle}
        description={FAITH_HUB.description}
        url={FAITH_HUB.rootPath}
        image={FAITH_HUB.shareImage}
        breadcrumbs={[
          { name: "Support Hubs", url: "/hubs" },
          { name: "Faith Hub", url: "/faith" },
        ]}
      />
      <Header hubWebsiteKey="faith" />
      <main style={{ paddingTop: headerHeight }}>
        <section
          aria-labelledby="faith-title"
          className="border-b border-[#e1d7c4] bg-[#f6f0e3]"
        >
          <div className="container grid max-w-7xl gap-9 py-10 sm:py-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-12">
            <div>
              <Link
                href="/hubs"
                className={`inline-flex min-h-11 items-center text-base font-semibold text-[#614127] underline underline-offset-4 ${focus}`}
              >
                All Ability Village hubs
              </Link>
              <p className="mt-5 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-[#614127]">
                <HeartHandshake
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                />{" "}
                Faith, access & belonging
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-5">
                <img
                  src={getHubBadge("faith")!.src}
                  alt={getHubBadge("faith")!.alt}
                  width={640}
                  height={640}
                  className="h-28 w-28 shrink-0 object-contain sm:h-36 sm:w-36"
                />
                <h1
                  id="faith-title"
                  className="font-serif text-5xl font-bold leading-tight text-[#172c47] sm:text-6xl"
                >
                  Faith Hub
                </h1>
              </div>
              <p className="mt-4 font-serif text-2xl font-semibold leading-snug text-[#614127] sm:text-3xl">
                {FAITH_HUB.tagline}
              </p>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700">
                Faith and community life should make room for disabled people
                and the people who support them. Find practical ways to plan a
                visit, welcome families, and turn an invitation into meaningful
                participation.
              </p>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-700">
                We’re opening with the{" "}
                <strong>Christian Division, led by Gabe Self</strong>. As
                leaders from other faith traditions step forward, we’ll add
                divisions they can lead and shape.
              </p>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-700">
                All faith traditions—and people exploring whether a faith
                community is right for them—are welcome. Your beliefs,
                boundaries, and choice to participate are yours.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="/faith#start-here"
                  className={`inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#614127] px-5 py-3 text-base font-bold text-white hover:bg-[#49301b] ${focus}`}
                >
                  Find your starting point{" "}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <a
                  href="/faith#access-checklist"
                  className={`inline-flex min-h-12 items-center rounded-lg border border-[#a78b64] bg-white px-5 py-3 text-base font-bold text-[#614127] hover:bg-[#fffaf1] ${focus}`}
                >
                  Open the access checklist
                </a>
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-600">
                No account needed · General information, not a faith-community
                endorsement
                <br />
                Last reviewed:{" "}
                <time dateTime={FAITH_HUB.reviewedAt}>
                  {FAITH_HUB.reviewLabel}
                </time>
              </p>
            </div>
            <FaithVideo />
          </div>
        </section>

        <nav
          aria-label="On this page"
          className="border-b border-[#e1d7c4] bg-white"
        >
          <div className="container flex max-w-7xl flex-wrap gap-x-6 gap-y-1 py-3">
            {[
              ["Start here", "start-here"],
              ["Christian Division", "christian-division"],
              ["Video summary", "video-summary"],
              ["Plan a visit", "plan-a-visit"],
              ["Welcome everyone", "welcome-everyone"],
              ["Access checklist", "access-checklist"],
              ["Reviewed resources", "resources"],
            ].map(([label, id]) => (
              <a
                key={id}
                href={`/faith#${id}`}
                className={`inline-flex min-h-11 items-center text-base font-semibold text-[#614127] underline underline-offset-4 ${focus}`}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>

        <section
          className="container max-w-7xl py-12 sm:py-16"
          aria-labelledby="start-here"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-[#614127]">
            Start with what matters today
          </p>
          <h2
            id="start-here"
            tabIndex={-1}
            className={`mt-3 ${sectionHeading}`}
          >
            Where would you like to begin?
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {FAITH_STARTING_POINTS.map((item, index) => (
              <article
                key={item.id}
                className="border-t-2 border-[#c9ab7a] pt-5"
              >
                <p className="text-sm font-bold text-[#614127]">0{index + 1}</p>
                <h3 className="mt-3 font-serif text-2xl font-bold leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-700">
                  {item.description}
                </p>
                <a
                  href={item.href}
                  className={`mt-3 inline-flex min-h-11 items-center gap-2 text-base font-bold text-[#614127] underline underline-offset-4 ${focus}`}
                >
                  {item.action}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </a>
              </article>
            ))}
          </div>
          <div className="mt-7 border-t border-[#d8cebc] pt-5">
            <Link
              href={FAITH_VISIT_GUIDE.path}
              className={`inline-flex min-h-11 items-center gap-2 text-base font-bold text-[#614127] underline underline-offset-4 ${focus}`}
            >
              Planning a visit? Read Before You Visit{" "}
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
            <p className="mt-2 text-base leading-7 text-slate-700">
              The companion family guide has six questions to choose from, a
              phone or email script, and a simple first-visit plan.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="christian-division"
          className="border-y border-[#e1d7c4] bg-[#f1eadc]"
        >
          <div className="container max-w-7xl py-12 sm:py-16">
            <p className="text-sm font-bold uppercase tracking-wide text-[#614127]">
              Our first faith division
            </p>
            <h2
              id="christian-division"
              tabIndex={-1}
              className={`mt-3 ${sectionHeading}`}
            >
              {FAITH_DIVISION.name}
            </h2>
            <p className="mt-4 text-lg font-bold text-[#614127]">
              Led by {FAITH_DIVISION.leader}
            </p>
            <blockquote className="mt-6 border-l-4 border-[#a78b64] pl-5 font-serif text-3xl font-semibold leading-snug text-[#172c47]">
              “{FAITH_DIVISION.verse}”
              <cite className="mt-2 block font-sans text-base font-semibold not-italic">
                — {FAITH_DIVISION.verseReference}
              </cite>
            </blockquote>
            <div className="mt-7 grid gap-7 text-base leading-8 text-slate-700 lg:grid-cols-2 lg:gap-12">
              <div>
                <p>
                  Faith can be a source of comfort, connection, and purpose. It
                  can also bring up hard questions when you’re caregiving,
                  grieving, living with a disability, or looking for a church
                  where you can participate in ways that work for you.
                </p>
                <p className="mt-4">
                  In the Christian Division, Isaiah 6:8 invites us to show up
                  for each other. That can mean bringing a meal, making room for
                  someone’s communication device, or listening when someone has
                  had a hard week.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#172c47]">
                  Looking for ways to serve?
                </h3>
                <p className="mt-3">
                  Ask what would help and offer something specific: a meal, a
                  ride, or a check-in at a time the person chooses. Respect a
                  person’s choice to accept, decline, or ask for a different
                  kind of support.
                </p>
                <p className="mt-4 text-sm leading-6">
                  Gabe’s welcome recording is planned. The welcome script in the
                  supplied draft is for Gabe to review; it is not a recorded
                  video or transcript.
                </p>
              </div>
            </div>
            <div className="mt-8 border-t border-[#c9b99f] pt-6">
              <h3
                id="lead-a-division"
                tabIndex={-1}
                className={`font-serif text-2xl font-bold ${sectionHeading}`}
              >
                Lead a faith division
              </h3>
              <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
                If you’d like to lead a division for your faith tradition, tell
                Ability Village about your community, the resources you’d like
                to share, and how you’d help make them accessible. Additional
                divisions will be added as leaders step forward; they are not
                active programs yet.
              </p>
              <Link
                href={FAITH_DIVISION.invitationHref}
                className={`mt-3 inline-flex min-h-11 items-center gap-2 text-base font-bold text-[#614127] underline underline-offset-4 ${focus}`}
              >
                Contact Ability Village about leading a division{" "}
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="video-summary"
          className="border-y border-[#d8e2dd] bg-[#eef4f0]"
        >
          <div className="container grid max-w-7xl gap-8 py-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div>
              <h2 id="video-summary" tabIndex={-1} className={sectionHeading}>
                In Gabe’s conversation
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-700">
                A written topic summary of the featured church-focused video—not
                a transcript or a checklist of certified standards.
              </p>
              <a
                href="/faith#featured-video"
                className={`mt-3 inline-flex min-h-11 items-center text-base font-bold text-[#614127] underline underline-offset-4 ${focus}`}
              >
                Return to the video
              </a>
            </div>
            <div className="text-base leading-8 text-slate-700">
              <p>
                Gabe Self discusses arrival and drop-off, accessible toilets and
                adult changing facilities, wheelchair seating alongside family,
                noise-reduction headphones, quiet or sensory spaces, and staff
                who understand access needs.
              </p>
              <p className="mt-4">
                These are the speaker’s observations and suggestions. Ability
                Village’s practical guidance below is separate. The video is not
                an access audit, legal standard, medical recommendation, or
                endorsement of every suggestion. Confirm arrangements with the
                venue and respect each person’s privacy and consent.
              </p>
            </div>
          </div>
        </section>

        <div className="container grid max-w-7xl gap-12 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16">
          <section aria-labelledby="plan-a-visit">
            <h2 id="plan-a-visit" tabIndex={-1} className={sectionHeading}>
              Plan a visit on your terms
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-700">
              You can ask practical access questions without sharing your
              diagnosis or personal history. Choose whether to visit, bring a
              supporter, observe first, join remotely, or try a different
              community.
            </p>
            <ol className="mt-5 list-decimal space-y-4 pl-6 text-base leading-7 text-slate-700">
              <li>
                Ask a named contact about entrances, toilets, seating, sound,
                lighting, communication support and the likely order of the
                gathering.
              </li>
              <li>
                Share the accommodations you want, only with the people you
                choose. Confirm what is actually available rather than relying
                on an “accessible” label.
              </li>
              <li>
                Agree on a quieter break space and a way to leave or rejoin
                without pressure. Let the community know what worked if you want
                to.
              </li>
            </ol>
            <blockquote className="mt-6 border-l-4 border-[#c9ab7a] pl-5 text-base leading-7 text-[#172c47]">
              “I’d like to attend. Could you tell me about step-free access,
              seating with my family, and a quieter space? Please let me know
              who I can speak with about support.”
              <footer className="mt-2 text-sm text-slate-600">
                An optional example request—not something you must disclose or
                submit here.
              </footer>
            </blockquote>
            <Link
              href={FAITH_VISIT_GUIDE.path}
              className={`mt-5 inline-flex min-h-11 items-center gap-2 text-base font-bold text-[#614127] underline underline-offset-4 ${focus}`}
            >
              Open the Before You Visit family guide{" "}
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
          </section>
          <section aria-labelledby="welcome-everyone">
            <h2 id="welcome-everyone" tabIndex={-1} className={sectionHeading}>
              Build belonging, not just entry
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-700">
              Invite disabled people to shape the gathering and take part in
              leadership, learning, volunteering and social life—not only
              receive help. Ask what participation means to each person,
              including those who communicate without speech.
            </p>
            <ul className="mt-5 list-disc space-y-4 pl-6 text-base leading-7 text-slate-700">
              <li>
                Publish specific access information and a clear contact route
                before events. Acknowledge limitations and follow up on
                requests.
              </li>
              <li>
                Offer flexible participation without assuming a separate service
                or program is the person’s preference.
              </li>
              <li>
                Ask permission before touch, prayer directed at someone,
                photography or sharing personal stories. Do not promise healing
                or make participation conditional on accepting help.
              </li>
              <li>
                Follow your organization’s safeguarding procedures. Faith and
                community support do not replace professional health care or
                urgent help.
              </li>
            </ul>
          </section>
        </div>

        <section
          aria-labelledby="access-checklist"
          className="border-y border-[#e1d7c4] bg-white"
        >
          <div className="container grid max-w-7xl gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
            <div>
              <ShieldCheck
                aria-hidden="true"
                className="mb-4 h-9 w-9 text-[#614127]"
              />
              <h2
                id="access-checklist"
                tabIndex={-1}
                className={sectionHeading}
              >
                A practical access checklist
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Use these prompts together with the people attending. This is a
                planning aid, not a legal compliance check or proof that a venue
                is fully accessible.
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Checks stay only in this open page and clear when you refresh or
                leave. No answers are submitted or saved to your account.
              </p>
              <p
                role="status"
                className="mt-5 text-base font-bold text-[#614127]"
              >
                {checked.length} of {FAITH_CHECKLIST.length} topics reviewed
              </p>
              <button
                type="button"
                onClick={() => setChecked([])}
                disabled={!checked.length}
                className={`mt-2 min-h-11 text-base font-semibold text-[#614127] underline underline-offset-4 disabled:cursor-not-allowed disabled:text-slate-500 ${focus}`}
              >
                Clear checklist
              </button>
            </div>
            <fieldset>
              <legend className="sr-only">Access topics reviewed</legend>
              <div className="divide-y divide-stone-200">
                {FAITH_CHECKLIST.map(item => (
                  <label
                    key={item.id}
                    className="flex cursor-pointer items-start gap-4 py-5 first:pt-0"
                  >
                    <input
                      type="checkbox"
                      checked={checked.includes(item.id)}
                      onChange={event =>
                        setChecked(previous =>
                          event.target.checked
                            ? [...previous, item.id]
                            : previous.filter(id => id !== item.id)
                        )
                      }
                      className="mt-1 h-5 w-5 shrink-0 accent-[#614127] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#614127]"
                    />
                    <span>
                      <span className="block text-lg font-bold text-[#172c47]">
                        {item.title}
                      </span>
                      <span className="mt-2 block text-base leading-7 text-slate-700">
                        {item.description}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </section>

        <section
          aria-labelledby="resources"
          className="container max-w-7xl py-12 sm:py-16"
        >
          <h2 id="resources" tabIndex={-1} className={sectionHeading}>
            Reviewed resources, with their context
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-700">
            Start with practical guidance and confirm what applies locally.
            Christian sources are labeled; they are not presented as guidance
            from every faith tradition. Laws, building requirements and support
            availability vary by location.
          </p>
          <div className="mt-8 space-y-7">
            {FAITH_RESOURCES.map(resource => (
              <article
                key={resource.id}
                className="grid gap-3 border-t border-[#d8cebc] pt-6 md:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] md:gap-10"
              >
                <div>
                  <p className="text-sm font-bold text-[#614127]">
                    {resource.publisher}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold">
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-11 items-center gap-2 underline underline-offset-4 ${focus}`}
                    >
                      {resource.title}
                      <ExternalLink
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      />
                    </a>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {resource.scope}
                  </p>
                </div>
                <div>
                  <p className="text-base leading-7 text-slate-700">
                    {resource.description}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {resource.note}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Reviewed {FAITH_HUB.reviewLabel} · External information; not
                    a provider endorsement or sponsorship.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="why-this-hub" className="bg-[#f1eadc]">
          <div className="container max-w-7xl py-12">
            <h2 id="why-this-hub" tabIndex={-1} className={sectionHeading}>
              Why use this hub?
            </h2>
            <p className="mt-5 max-w-4xl text-base leading-8 text-slate-700">
              Access to faith and community life can involve physical spaces,
              communication, sensory needs, personal care, and a genuine say in
              how to participate. This hub brings those conversations together
              without judging anyone’s beliefs or recommending a particular
              congregation. There are no verified local faith-community listings
              here yet; contact a community directly to confirm its current
              arrangements.
            </p>
            <Link
              href="/crisis-support"
              className={`mt-4 inline-flex min-h-11 items-center gap-2 text-base font-bold text-[#852c2c] underline underline-offset-4 ${focus}`}
            >
              Need urgent help? Go straight to Crisis Support{" "}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section
          aria-labelledby="related-hubs"
          className="container max-w-7xl py-12 sm:py-16"
        >
          <h2 id="related-hubs" tabIndex={-1} className={sectionHeading}>
            Support for the rest of your day
          </h2>
          <div className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {FAITH_RELATED_HUBS.map(hub => (
              <div key={hub.href} className="border-t border-[#d8cebc] pt-4">
                <Link
                  href={hub.href}
                  className={`inline-flex min-h-11 items-center gap-2 text-lg font-bold text-[#614127] underline underline-offset-4 ${focus}`}
                >
                  {hub.title}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <p className="mt-2 text-base leading-7 text-slate-700">
                  {hub.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
