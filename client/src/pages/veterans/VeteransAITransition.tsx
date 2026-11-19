import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Compass,
  ExternalLink,
  HeartHandshake,
  LifeBuoy,
  Lightbulb,
  Printer,
  RotateCcw,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import HubOllieImage from "@/components/HubOllieImage";
import { PROGRAM_OLLIES } from "@shared/hubOllies";
import {
  VETERAN_AI_PROGRAM_PATH,
  VETERAN_AI_AREAS,
  getStartingPlan,
  navigateDemo,
  type ProgramAreaId,
} from "@shared/veteransAIProgram";
import { VETERANS_ACADEMY_PATH } from "@shared/veteransAcademy";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-4";
const textLink = `rounded-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 ${focusRing}`;
const primaryButton = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal-800 px-6 py-3 text-base font-bold text-white hover:bg-teal-950 ${focusRing}`;
const secondaryButton = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-bold text-slate-800 hover:bg-slate-50 ${focusRing}`;
const fieldClass = `mt-2 block min-h-12 w-full min-w-0 rounded-xl border border-slate-400 bg-white px-3 py-3 text-base text-slate-900 ${focusRing}`;

const preferencesList = [
  "Short written steps",
  "Visual examples",
  "Read-aloud support",
  "Extra time and breaks",
] as const;

const areaIcons = {
  "learn-ai": BookOpen,
  career: BriefcaseBusiness,
  business: Lightbulb,
  resources: Compass,
  tools: Wrench,
  mentorship: HeartHandshake,
} satisfies Record<ProgramAreaId, typeof BookOpen>;

const demoExamples = [
  { label: "New to AI", question: "I am new to AI. Where should I start?" },
  {
    label: "Career + business",
    question:
      "How can I work on a civilian resume and explore a business idea?",
  },
  { label: "Find a mentor", question: "Where can I find a veteran mentor?" },
];

const demoHeadings = {
  matched: "Sample starting points",
  unmatched: "Try a program topic",
  sensitive: "A safer next step",
  urgent: "Please use real-time support",
} as const;

type Experience = "new" | "tried" | "comfortable";
type StartingPlan = ReturnType<typeof getStartingPlan>;
type DemoReply = ReturnType<typeof navigateDemo>;

export default function VeteransAITransition() {
  const [selectedAreaId, setSelectedAreaId] =
    useState<ProgramAreaId>("learn-ai");
  const [goal, setGoal] = useState<ProgramAreaId | "">("");
  const [experience, setExperience] = useState<Experience | "">("");
  const [preferences, setPreferences] = useState<string[]>([]);
  const [plan, setPlan] = useState<StartingPlan | null>(null);
  const [planNotice, setPlanNotice] = useState("");
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState<DemoReply | null>(null);
  const [demoNotice, setDemoNotice] = useState("");
  const goalRef = useRef<HTMLSelectElement>(null);
  const planHeadingRef = useRef<HTMLHeadingElement>(null);
  const questionRef = useRef<HTMLTextAreaElement>(null);
  const replyHeadingRef = useRef<HTMLHeadingElement>(null);

  const selectedArea =
    VETERAN_AI_AREAS.find(area => area.id === selectedAreaId) ??
    VETERAN_AI_AREAS[0];
  const planAreas = (plan?.areaIds ?? []).map(
    id => VETERAN_AI_AREAS.find(area => area.id === id)!
  );
  const replyAreas = VETERAN_AI_AREAS.filter(area =>
    reply?.areaIds.includes(area.id)
  );

  useEffect(() => {
    if (plan) planHeadingRef.current?.focus();
  }, [plan]);

  useEffect(() => {
    if (reply) replyHeadingRef.current?.focus();
  }, [reply]);

  function revealArea(id: ProgramAreaId) {
    setSelectedAreaId(id);
    requestAnimationFrame(() => {
      document
        .getElementById("selected-area-heading")
        ?.focus({ preventScroll: true });
    });
  }

  function invalidatePlan() {
    setPlan(null);
    setPlanNotice("");
  }

  function togglePreference(preference: string) {
    invalidatePlan();
    setPreferences(current =>
      current.includes(preference)
        ? current.filter(item => item !== preference)
        : [...current, preference]
    );
  }

  function showPlan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!goal || !experience) return;
    setPlanNotice("");
    setPlan(getStartingPlan(goal, experience, preferences));
  }

  function clearPlan() {
    setGoal("");
    setExperience("");
    setPreferences([]);
    setPlan(null);
    setPlanNotice("Your answers and starting plan have been cleared.");
    goalRef.current?.focus();
  }

  // AIChatBox was evaluated. Its conversation/streaming UI would imply a live
  // service here; this intentionally uses one local, deterministic sample panel.
  function showDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!question.trim()) return;
    setDemoNotice("");
    setReply(navigateDemo(question.trim()));
  }

  function useExample(sample: string) {
    setQuestion(sample);
    setDemoNotice("");
    setReply(navigateDemo(sample));
  }

  function clearDemo() {
    setQuestion("");
    setReply(null);
    setDemoNotice(
      "Your demonstration question and sample guidance have been cleared."
    );
    questionRef.current?.focus();
  }

  return (
    <div className="min-h-screen bg-white text-base text-slate-800">
      <SEO
        title="Veterans AI & Next Chapter"
        description="Explore AI learning, civilian careers, business ideas, practical tools, and external mentorship resources within the Ability Village Veterans Hub. Try a local starting-point planner and a clearly labeled Navigator demonstration."
        url={VETERAN_AI_PROGRAM_PATH}
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "/veterans" },
          { name: "Veterans AI & Next Chapter", url: VETERAN_AI_PROGRAM_PATH },
        ]}
      />
      <Header />
      <a
        href="#ai-transition-main"
        className={`sr-only fixed left-4 top-4 z-[250] rounded-xl bg-white px-5 py-3 font-bold text-teal-900 focus:not-sr-only ${focusRing}`}
      >
        Skip to program content
      </a>
      <main id="ai-transition-main" className="min-w-0 pt-[104px]">
        <section
          className="border-b border-stone-200 bg-cream py-8 sm:py-12 lg:py-16"
          aria-labelledby="program-heading"
        >
          <div className="container max-w-7xl">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-base text-slate-600">
                <li>
                  <Link href="/" className={textLink}>
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4" />
                </li>
                <li>
                  <Link href="/veterans" className={textLink}>
                    Veterans Hub
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4" />
                </li>
                <li aria-current="page">AI &amp; Next Chapter</li>
              </ol>
            </nav>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.8fr)] lg:items-center lg:gap-16">
              <div className="min-w-0">
                <p className="font-bold uppercase tracking-[0.12em] text-teal-800">
                  A program within the Veterans Hub
                </p>
                <h1
                  id="program-heading"
                  className="mt-4 max-w-3xl text-4xl font-bold leading-[1.12] text-navy sm:text-5xl lg:text-6xl"
                >
                  Veterans AI &amp; Next Chapter
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
                  Your experience still matters. Explore what AI can help you
                  do, translate your strengths into civilian life, and choose
                  one manageable next step—at your own pace.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link href={VETERANS_ACADEMY_PATH} className={primaryButton}>
                    Explore all 8 Academy modules{" "}
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </Link>
                  <a href="#starting-point" className={primaryButton}>
                    Find my starting point{" "}
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </a>
                  <a href="#navigator" className={secondaryButton}>
                    Try the Navigator demo{" "}
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-4 text-base text-slate-600">
                  No account needed. Explore without applying or signing up.
                </p>
              </div>
              <div className="min-w-0 space-y-6">
                <figure className="rounded-3xl bg-teal-50/50 p-5 text-slate-700">
                  <div className="flex justify-center">
                    <HubOllieImage
                      asset={PROGRAM_OLLIES.aiNextChapter}
                      testId="veteran-ai-ollie"
                    />
                  </div>
                  <figcaption className="mt-3 text-base leading-7">
                    Ollie the Otter · Ability Village’s mascot in Veterans AI
                    &amp; Next Chapter.
                  </figcaption>
                </figure>
                <aside
                  className="min-w-0 rounded-3xl bg-navy p-6 text-white sm:p-8"
                  aria-label="How to use this program"
                >
                  <div className="flex items-center gap-3 text-teal-200">
                    <Compass className="h-7 w-7" aria-hidden="true" />
                    <p className="font-bold">
                      A little direction. No pressure.
                    </p>
                  </div>
                  <p
                    className="mt-5 text-2xl font-bold leading-snug"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    You do not have to figure out the whole next chapter today.
                  </p>
                  <ol className="mt-6 space-y-4">
                    {[
                      ["Learn", "Understand one idea in plain language."],
                      [
                        "Try",
                        "Practice with a general, non-sensitive example.",
                      ],
                      ["Verify", "Check details with a real source or person."],
                    ].map(([title, description], index) => (
                      <li
                        key={title}
                        className="flex items-start gap-3 border-t border-white/15 pt-4"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 font-bold text-teal-200">
                          {index + 1}
                        </span>
                        <div>
                          <p className="font-bold">{title}</p>
                          <p className="mt-1 text-base leading-6 text-slate-200">
                            {description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </aside>
              </div>
            </div>
            <p className="mt-8 border-t border-stone-300 pt-5 text-base leading-7 text-slate-600">
              <strong className="text-slate-800">
                Informational first phase.
              </strong>{" "}
              This program brings together editorial guidance and
              source-reviewed resources. The planner and Navigator are local
              demonstrations, not live AI, professional advice, or a service
              application.
            </p>
          </div>
        </section>

        <aside
          className="border-b border-red-200 bg-red-50 py-5"
          aria-labelledby="urgent-support-heading"
        >
          <div className="container max-w-7xl flex items-start gap-3">
            <LifeBuoy
              className="mt-1 h-6 w-6 shrink-0 text-red-800"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h2
                id="urgent-support-heading"
                className="text-lg font-bold text-red-950"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Need urgent support? Please reach a real person.
              </h2>
              <p className="mt-1 text-base leading-7 text-red-950">
                In the U.S., call{" "}
                <a
                  href="tel:988"
                  className={`rounded-sm font-bold underline underline-offset-4 ${focusRing}`}
                >
                  988
                </a>{" "}
                and press <strong>1</strong> for the Veterans Crisis Line, or
                text{" "}
                <a
                  href="sms:838255"
                  className={`rounded-sm font-bold underline underline-offset-4 ${focusRing}`}
                >
                  838255
                </a>
                . In immediate danger, call your local emergency number (911 in
                the U.S.). These tools are not monitored and cannot provide
                crisis care.
              </p>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                <Link
                  href="/veterans/everyday-support/need-help-now"
                  className={`rounded-sm font-bold text-red-900 underline underline-offset-4 ${focusRing}`}
                >
                  Get help now
                </Link>
                <Link
                  href="/veterans/international"
                  className={`rounded-sm font-bold text-red-900 underline underline-offset-4 ${focusRing}`}
                >
                  Outside the U.S.? Country-specific support
                </Link>
              </div>
            </div>
          </div>
        </aside>

        <section
          id="program-areas"
          className="scroll-mt-32 py-12 sm:py-16"
          aria-labelledby="areas-heading"
        >
          <div className="container max-w-7xl">
            <div className="max-w-3xl">
              <p className="font-bold uppercase tracking-[0.12em] text-teal-800">
                Explore the program
              </p>
              <h2
                id="areas-heading"
                className="mt-3 text-3xl font-bold text-navy sm:text-4xl"
              >
                Six ways forward. Start with one.
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                Choose an area to see its practical steps and source references.
                You can switch areas whenever your priorities change.
              </p>
            </div>
            <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.5fr)] lg:gap-10">
              <div
                role="group"
                aria-label="Choose a program area"
                className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"
              >
                {VETERAN_AI_AREAS.map(area => {
                  const Icon = areaIcons[area.id];
                  const isSelected = area.id === selectedArea.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      aria-pressed={isSelected}
                      aria-controls="selected-program-area"
                      onClick={() => setSelectedAreaId(area.id)}
                      className={`flex min-h-16 w-full items-center gap-3 rounded-xl border px-4 py-4 text-left text-base font-bold ${focusRing} ${isSelected ? "border-teal-800 bg-teal-800 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-teal-500 hover:bg-teal-50"}`}
                    >
                      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span className="min-w-0 flex-1 break-words">
                        {area.title}
                      </span>
                      {isSelected && (
                        <>
                          <Check
                            className="h-5 w-5 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="sr-only">Selected</span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
              <article
                id="selected-program-area"
                aria-labelledby="selected-area-heading"
                className="scroll-mt-32 min-w-0 rounded-2xl border border-slate-200 bg-slate-50/60 p-5 sm:p-8"
              >
                <p className="font-bold text-teal-800">{selectedArea.kicker}</p>
                <h3
                  id="selected-area-heading"
                  tabIndex={-1}
                  className={`mt-2 rounded-sm text-3xl font-bold text-navy ${focusRing}`}
                >
                  {selectedArea.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-700">
                  {selectedArea.summary}
                </p>
                {selectedArea.id === "mentorship" && (
                  <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-base leading-7 text-slate-800">
                    <strong>
                      Ability Village mentor matching is not live.
                    </strong>{" "}
                    The mentorship source references below are external
                    programs. Check each provider’s process, eligibility, and
                    current availability directly.
                  </p>
                )}
                <ol className="mt-6 space-y-4">
                  {selectedArea.steps.map((step, index) => (
                    <li
                      key={`${selectedArea.id}-${index}`}
                      className="flex items-start gap-3"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-900">
                        {index + 1}
                      </span>
                      <p className="pt-0.5 text-base leading-7">{step}</p>
                    </li>
                  ))}
                </ol>
                {selectedArea.samplePrompt && (
                  <div className="mt-6 border-l-4 border-teal-600 bg-white p-4 sm:p-5">
                    <p className="font-bold text-teal-900">
                      A general practice prompt
                    </p>
                    <blockquote className="mt-2 text-base leading-7 text-slate-800">
                      “{selectedArea.samplePrompt.prompt}”
                    </blockquote>
                    <p className="mt-3 text-base leading-7 text-slate-600">
                      {selectedArea.samplePrompt.why}
                    </p>
                    <p className="mt-3 text-base leading-7 text-slate-600">
                      If you choose to try this in an external AI tool, use
                      invented details. Do not include service records, health
                      information, account numbers, or identifying information.
                    </p>
                  </div>
                )}
                <Link
                  href={selectedArea.internalHref}
                  className={`mt-6 inline-flex items-center gap-2 ${textLink}`}
                >
                  {selectedArea.internalLabel}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <details
                  key={selectedArea.id}
                  className="mt-7 border-t border-slate-200 pt-5"
                >
                  <summary
                    className={`cursor-pointer rounded-sm text-base font-bold text-teal-900 ${focusRing}`}
                  >
                    Source references and scope ({selectedArea.sources.length})
                  </summary>
                  <p className="mt-4 text-base leading-7 text-slate-600">
                    Source review is not an endorsement, partnership,
                    certification, or guarantee. External sites have their own
                    privacy and accessibility practices. Confirm current
                    requirements, costs, and availability with the provider.
                  </p>
                  <ul className="mt-4 space-y-4">
                    {selectedArea.sources.map(source => (
                      <li
                        key={source.url}
                        className="min-w-0 border-t border-slate-200 pt-4"
                      >
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex max-w-full items-start gap-2 break-words ${textLink}`}
                        >
                          <span className="min-w-0">{source.title}</span>
                          <ExternalLink
                            className="mt-1 h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="sr-only">
                            {" "}
                            (external site, opens in a new tab)
                          </span>
                        </a>
                        <p className="mt-2 text-base leading-7 text-slate-600">
                          <strong>Scope:</strong> {source.scope} ·{" "}
                          <strong>Last reviewed:</strong>{" "}
                          <time dateTime={source.checkedAt}>
                            {source.checkedAt}
                          </time>
                        </p>
                        <p className="mt-1 text-base leading-7 text-slate-700">
                          {source.note}
                        </p>
                      </li>
                    ))}
                  </ul>
                </details>
              </article>
            </div>
          </div>
        </section>

        <section
          id="starting-point"
          className="scroll-mt-32 border-y border-stone-200 bg-cream py-12 sm:py-16"
          aria-labelledby="starting-point-heading"
        >
          <div className="container max-w-7xl grid items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
            <div className="min-w-0">
              <p className="font-bold uppercase tracking-[0.12em] text-teal-800">
                A small plan, chosen by you
              </p>
              <h2
                id="starting-point-heading"
                className="mt-3 text-3xl font-bold text-navy sm:text-4xl"
              >
                Find your starting point
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-700">
                Choose a goal and your comfort with AI. This local planner
                suggests three steps and existing Hub resources—not a score,
                assessment, or eligibility decision.
              </p>
              <div
                id="planner-privacy"
                className="mt-6 flex items-start gap-3 rounded-xl border border-teal-200 bg-white/70 p-5"
              >
                <ShieldCheck
                  className="mt-1 h-5 w-5 shrink-0 text-teal-800"
                  aria-hidden="true"
                />
                <p className="text-base leading-7">
                  <strong>No account needed.</strong> Your answers are not sent
                  or saved by this tool. They stay in this page’s temporary
                  state and clear when you leave or reload.
                </p>
              </div>
              <p
                id="preferences-help"
                className="mt-5 text-base leading-7 text-slate-600"
              >
                Access preferences guide the suggestions. They do not guarantee
                that visual examples, audio, or other media are provided here or
                by linked sites. You can take a break and return to the form
                while this page stays open.
              </p>
            </div>
            <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-5 sm:p-8">
              <form
                onSubmit={showPlan}
                autoComplete="off"
                aria-describedby="planner-privacy preferences-help"
                className="space-y-6"
              >
                <div>
                  <label
                    htmlFor="transition-goal"
                    className="block text-base font-bold text-slate-900"
                  >
                    Your main goal
                  </label>
                  <select
                    id="transition-goal"
                    ref={goalRef}
                    required
                    value={goal}
                    onChange={event => {
                      setGoal(event.target.value as ProgramAreaId | "");
                      invalidatePlan();
                    }}
                    className={fieldClass}
                  >
                    <option value="" disabled>
                      Choose your main goal
                    </option>
                    {VETERAN_AI_AREAS.map(area => (
                      <option key={area.id} value={area.id}>
                        {area.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="transition-experience"
                    className="block text-base font-bold text-slate-900"
                  >
                    Your experience with AI
                  </label>
                  <select
                    id="transition-experience"
                    required
                    value={experience}
                    onChange={event => {
                      setExperience(event.target.value as Experience | "");
                      invalidatePlan();
                    }}
                    className={fieldClass}
                  >
                    <option value="" disabled>
                      Choose your experience
                    </option>
                    <option value="new">I’m new to AI</option>
                    <option value="tried">I’ve tried it a little</option>
                    <option value="comfortable">
                      I’m comfortable using it
                    </option>
                  </select>
                </div>
                <fieldset aria-describedby="preferences-help">
                  <legend className="text-base font-bold text-slate-900">
                    What would make it easier?{" "}
                    <span className="font-normal text-slate-600">
                      (optional)
                    </span>
                  </legend>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {preferencesList.map((preference, index) => (
                      <label
                        key={preference}
                        htmlFor={`transition-preference-${index}`}
                        className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 px-3 py-3 text-base leading-6"
                      >
                        <input
                          id={`transition-preference-${index}`}
                          type="checkbox"
                          checked={preferences.includes(preference)}
                          onChange={() => togglePreference(preference)}
                          className={`mt-1 h-5 w-5 shrink-0 accent-teal-800 ${focusRing}`}
                        />
                        <span>{preference}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <button type="submit" className={primaryButton}>
                    Show my next steps{" "}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={clearPlan}
                    className={secondaryButton}
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Clear / reset
                  </button>
                </div>
              </form>
              <div aria-live="polite" aria-atomic="true" className="min-w-0">
                {planNotice && (
                  <p className="mt-5 text-base text-slate-600">{planNotice}</p>
                )}
                {plan && (
                  <section
                    className="mt-8 min-w-0 border-t border-teal-200 pt-7"
                    aria-labelledby="starting-plan-heading"
                  >
                    <p className="font-bold text-teal-800">
                      Your local starting plan
                    </p>
                    <h3
                      id="starting-plan-heading"
                      ref={planHeadingRef}
                      tabIndex={-1}
                      className={`mt-2 rounded-sm text-2xl font-bold text-navy ${focusRing}`}
                    >
                      Your next three steps
                    </h3>
                    <p className="mt-4 text-base leading-7 text-slate-700">
                      {plan.intro}
                    </p>
                    <ol className="mt-5 space-y-4">
                      {plan.steps.slice(0, 3).map((step, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-900">
                            {index + 1}
                          </span>
                          <p className="pt-0.5 text-base leading-7">{step}</p>
                        </li>
                      ))}
                    </ol>
                    {plan.preferences.length > 0 && (
                      <p className="mt-5 text-base leading-7 text-slate-600">
                        <strong>Preferences considered:</strong>{" "}
                        {plan.preferences.join("; ")}. These guide your
                        approach; they do not promise a particular format or
                        service.
                      </p>
                    )}
                    <div className="mt-6 rounded-xl bg-slate-50 p-4">
                      <p className="font-bold text-slate-900">
                        Continue in the Veterans Hub
                      </p>
                      <ul className="mt-3 space-y-3">
                        {planAreas.map(area => (
                          <li key={area.id}>
                            <a
                              href="#selected-program-area"
                              onClick={() => revealArea(area.id)}
                              className={`mb-2 inline-flex items-center gap-2 ${textLink}`}
                            >
                              Explore {area.title}
                              <ArrowRight
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            </a>
                            <br />
                            <Link
                              href={area.internalHref}
                              className={`inline-flex items-start gap-2 ${textLink}`}
                            >
                              <span>{area.internalLabel}</span>
                              <ArrowRight
                                className="mt-1 h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {plan.areaIds.includes("mentorship") && (
                      <p className="mt-4 text-base leading-7 text-slate-600">
                        Ability Village mentor matching is not live. Explore
                        external mentorship source references in the program
                        areas above.
                      </p>
                    )}
                    <p className="mt-5 text-base leading-7 text-slate-600">
                      This is a starting point for learning and planning, not
                      clinical care or a promise of eligibility, employment, or
                      funding. Verify important information with a qualified
                      person or program administrator.
                    </p>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className={`mt-5 print:hidden ${secondaryButton}`}
                    >
                      <Printer className="h-4 w-4" aria-hidden="true" />
                      Print current plan
                    </button>
                    <p className="mt-2 text-base text-slate-600 print:hidden">
                      Uses your browser’s print dialog for this page, including
                      the current plan.
                    </p>
                  </section>
                )}
              </div>
            </div>
          </div>
        </section>

        <section
          id="navigator"
          className="scroll-mt-32 py-12 sm:py-16"
          aria-labelledby="navigator-heading"
        >
          <div className="container max-w-7xl">
            <div className="max-w-3xl">
              <p className="font-bold uppercase tracking-[0.12em] text-teal-800">
                Try a general question
              </p>
              <h2
                id="navigator-heading"
                className="mt-3 text-3xl font-bold text-navy sm:text-4xl"
              >
                AI Navigator — demonstration
              </h2>
              <p
                id="navigator-description"
                className="mt-5 text-lg leading-8 text-slate-700"
              >
                <strong>Not live AI.</strong> This local demonstration uses
                preset rules to point toward program topics. It does not search,
                generate an AI answer, connect you to a person, or monitor your
                wellbeing.
              </p>
            </div>
            <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-10">
              <div className="min-w-0 rounded-2xl border border-slate-200 p-5 sm:p-8">
                <p
                  id="navigator-privacy"
                  className="text-base leading-7 text-slate-600"
                >
                  No account needed. Your question is not sent or saved by this
                  tool. Use a general example—not names, medical details,
                  service records, financial details, or other sensitive
                  information.
                </p>
                <div
                  role="group"
                  aria-label="Try an example question"
                  className="mt-5"
                >
                  <p className="font-bold text-slate-800">
                    Choose an example, or write your own
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {demoExamples.map(sample => (
                      <button
                        key={sample.label}
                        type="button"
                        onClick={() => useExample(sample.question)}
                        className={`min-h-11 rounded-full border border-teal-300 bg-teal-50 px-4 py-2 text-base font-bold text-teal-900 hover:bg-teal-100 ${focusRing}`}
                      >
                        {sample.label}
                      </button>
                    ))}
                  </div>
                </div>
                <form
                  onSubmit={showDemo}
                  autoComplete="off"
                  aria-describedby="navigator-description navigator-privacy"
                  className="mt-6"
                >
                  <label
                    htmlFor="navigator-question"
                    className="block text-base font-bold text-slate-900"
                  >
                    Try a general question
                  </label>
                  <textarea
                    id="navigator-question"
                    ref={questionRef}
                    value={question}
                    onChange={event => {
                      setQuestion(event.target.value);
                      setReply(null);
                      setDemoNotice("");
                    }}
                    required
                    maxLength={500}
                    rows={4}
                    aria-describedby="navigator-privacy navigator-limit"
                    className={`${fieldClass} resize-y`}
                    placeholder="For example: How can I explore AI and prepare for civilian work?"
                  />
                  <p
                    id="navigator-limit"
                    className="mt-2 text-base text-slate-600"
                  >
                    Maximum 500 characters. {question.length}/500
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <button type="submit" className={primaryButton}>
                      Show sample guidance{" "}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={clearDemo}
                      className={secondaryButton}
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Clear question
                    </button>
                  </div>
                </form>
                <div aria-live="polite" aria-atomic="true" className="min-w-0">
                  {demoNotice && (
                    <p className="mt-5 text-base text-slate-600">
                      {demoNotice}
                    </p>
                  )}
                  {reply && (
                    <section
                      aria-labelledby="navigator-reply-heading"
                      className={`mt-7 min-w-0 rounded-xl border p-5 ${reply.kind === "urgent" ? "border-red-300 bg-red-50" : "border-teal-200 bg-teal-50/70"}`}
                    >
                      <p
                        className={`font-bold ${reply.kind === "urgent" ? "text-red-900" : "text-teal-900"}`}
                      >
                        Local demonstration · Not an AI response
                      </p>
                      <h3
                        id="navigator-reply-heading"
                        ref={replyHeadingRef}
                        tabIndex={-1}
                        className={`mt-2 rounded-sm text-2xl font-bold text-navy ${focusRing}`}
                      >
                        {demoHeadings[reply.kind]}
                      </h3>
                      <p className="mt-4 whitespace-pre-line text-base leading-7 text-slate-800">
                        {reply.message}
                      </p>
                      {reply.kind === "urgent" && (
                        <Link
                          href="/veterans/everyday-support/need-help-now"
                          className={`mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-red-800 px-5 py-3 text-base font-bold text-white hover:bg-red-950 ${focusRing}`}
                        >
                          Open urgent support{" "}
                          <LifeBuoy className="h-5 w-5" aria-hidden="true" />
                        </Link>
                      )}
                      {replyAreas.length > 0 && (
                        <ul className="mt-5 space-y-3">
                          {replyAreas.map(area => (
                            <li key={area.id}>
                              <a
                                href="#selected-program-area"
                                onClick={() => revealArea(area.id)}
                                className={`inline-flex items-start gap-2 ${textLink}`}
                              >
                                <span>Explore {area.title}</span>
                                <ArrowRight
                                  className="mt-1 h-4 w-4 shrink-0"
                                  aria-hidden="true"
                                />
                              </a>
                              <p className="mt-2 text-base leading-7 text-slate-700">
                                <strong>First step:</strong> {area.steps[0]}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                      {reply.kind === "unmatched" && (
                        <a
                          href="#program-areas"
                          className={`mt-5 inline-flex items-center gap-2 ${textLink}`}
                        >
                          Browse all six program areas{" "}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                      {reply.kind === "sensitive" && (
                        <p className="mt-4 text-base leading-7 text-slate-700">
                          For health, benefits, legal, or financial decisions,
                          use a qualified professional or the organization
                          responsible for the program. This demonstration cannot
                          assess your situation.
                        </p>
                      )}
                    </section>
                  )}
                </div>
              </div>
              <aside
                className="min-w-0 rounded-2xl bg-slate-50 p-6 sm:p-8"
                aria-labelledby="demo-boundaries-heading"
              >
                <h3
                  id="demo-boundaries-heading"
                  className="text-2xl font-bold text-navy"
                >
                  A guide to the guide
                </h3>
                <ul className="mt-5 space-y-4 text-base leading-7">
                  <li>
                    <strong>Ask about more than one goal.</strong> A career and
                    business question can point to multiple areas.
                  </li>
                  <li>
                    <strong>Outside these topics?</strong> The demonstration
                    will say so instead of inventing an answer.
                  </li>
                  <li>
                    <strong>Keep it general.</strong> Sensitive questions are
                    directed away from the demo; urgent questions point to
                    real-time support.
                  </li>
                </ul>
                <div className="mt-6 border-t border-slate-200 pt-5">
                  <p className="font-bold text-teal-900">You stay in control</p>
                  <p className="mt-2 text-base leading-7 text-slate-600">
                    There is no chat history, live mentor matching, document
                    upload, or application here. These local tools do not send
                    or save your answers. Other site features and external
                    services have their own practices.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section
          className="border-t border-stone-200 bg-cream py-8 sm:py-10"
          aria-labelledby="program-scope-heading"
        >
          <div className="container max-w-7xl grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.75fr)] lg:items-center">
            <div>
              <h2
                id="program-scope-heading"
                className="text-2xl font-bold text-navy"
              >
                Useful information. Clear limits.
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-700">
                Program source review:{" "}
                <time dateTime="2026-11-04">November 4, 2026</time>. Many linked
                programs are U.S.-specific; each source reference states its own
                scope. Ability Village does not provide clinical care, determine
                benefits eligibility, certify AI skills, or guarantee jobs,
                funding, or mentorship. Check current details at the original
                source.
              </p>
              <Link
                href="/resource-standards"
                className={`mt-4 inline-flex items-center gap-2 ${textLink}`}
              >
                How we review resources{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <Link
              href="/veterans"
              className={`justify-self-start lg:justify-self-end ${secondaryButton}`}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Veterans Hub
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
