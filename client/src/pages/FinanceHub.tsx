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
  BookOpen,
  Copy,
  Download,
  ExternalLink,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import {
  FINANCE_HUB,
  FINANCE_STARTING_POINTS,
  FINANCE_TOPICS,
  FINANCE_PROVIDERS,
  FINANCE_IN_PERSON_EMAIL,
  FINANCE_RESOURCES,
  FINANCE_CURRENCIES,
  FINANCE_PLANNER_FIELDS,
  createFinancePlanner,
  calculateFinancePlan,
  formatFinanceAmount,
  financePlannerText,
  type FinanceCurrency,
  type FinancePlanner,
} from "@shared/financeHub";

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#614127] focus-visible:ring-offset-4";
const heading =
  "font-serif text-3xl font-bold leading-tight text-[#172c47] sm:text-4xl";
const sectionHeading = `${heading} scroll-mt-[calc(var(--finance-header-height)+24px)] ${focus}`;
const textLink = `inline-flex min-h-11 items-center gap-2 font-semibold text-[#614127] underline underline-offset-4 ${focus}`;
const inputClass = `block w-full min-w-0 rounded-lg border border-[#a69b8a] bg-white px-3 py-3 text-base text-[#172c47] ${focus}`;

function MonthlyPlanner() {
  const [plan, setPlan] = useState<FinancePlanner>(createFinancePlanner);
  const [feedback, setFeedback] = useState("");
  const monthInput = useRef<HTMLInputElement>(null);
  const totals = calculateFinancePlan(plan.amounts);
  const hasErrors = Object.keys(totals.errors).length > 0;
  const updatePlan = (update: Partial<FinancePlanner>) => {
    setPlan(previous => ({ ...previous, ...update }));
    setFeedback("");
  };
  const copyPlan = async () => {
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(financePlannerText(plan));
      setFeedback(
        "Planner copied. Keep your clipboard and any pasted copy private."
      );
    } catch {
      setFeedback(
        "Copy is unavailable in this browser. Use Download text instead."
      );
    }
  };
  const downloadPlan = () => {
    const blob = new Blob([financePlannerText(plan)], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "ability-village-monthly-plan.txt";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setFeedback("Text download started. Keep the downloaded file private.");
  };

  return (
    <section
      aria-labelledby="monthly-planner"
      className="manus-no-record border-y border-[#e1d7c4] bg-white"
    >
      <div className="container max-w-7xl py-12 sm:py-16">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-12">
          <div>
            <ShieldCheck
              aria-hidden="true"
              className="mb-4 h-9 w-9 text-[#614127]"
            />
            <h2 id="monthly-planner" tabIndex={-1} className={sectionHeading}>
              Your monthly expense planner
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-700">
              Start with one month. All fields are optional. Use approximate
              amounts if that helps, and include costs that are easy to
              miss—transport, accessibility needs and caregiving.
            </p>
            <p
              id="finance-planner-privacy"
              className="mt-4 rounded-xl border border-[#d8e2dd] bg-[#eef4f0] p-4 text-sm leading-6 text-slate-700"
            >
              Entries stay only in this open page’s memory and clear when you
              refresh or leave. Nothing you enter in this planner is submitted
              to Ability Village, an account or an education provider. No bank
              connection is needed. Do not enter account numbers, bank details,
              Social Security numbers, passwords or other sensitive information.
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Copying or downloading creates a copy outside this page. Protect
              your clipboard and files, especially on a shared device. Clearing
              the planner does not delete those copies.
            </p>
          </div>
          <div aria-describedby="finance-planner-privacy finance-amount-help">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="finance-month"
                  className="mb-2 block font-semibold"
                >
                  Month
                </label>
                <input
                  ref={monthInput}
                  id="finance-month"
                  type="month"
                  value={plan.month}
                  onChange={event => updatePlan({ month: event.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="finance-currency"
                  className="mb-2 block font-semibold"
                >
                  Currency for every amount
                </label>
                <select
                  id="finance-currency"
                  value={plan.currency}
                  onChange={event =>
                    updatePlan({
                      currency: event.target.value as FinanceCurrency,
                    })
                  }
                  className={inputClass}
                  aria-describedby="finance-currency-help"
                >
                  {FINANCE_CURRENCIES.map(currency => (
                    <option key={currency} value={currency}>
                      {currency}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <p
              id="finance-currency-help"
              className="mt-3 text-sm leading-6 text-slate-600"
            >
              Use one currency throughout. Selecting USD, CAD or another
              currency labels your amounts only; it does not convert money or
              apply country-specific rules.
            </p>
            <p
              id="finance-amount-help"
              className="mt-4 text-sm leading-6 text-slate-600"
            >
              Enter a category total such as 1250.00, without commas or currency
              symbols, up to 2 decimal places. Blank amounts count as 0. Notes
              and due dates do not change the totals. Count each cost in only
              one category.
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {FINANCE_PLANNER_FIELDS.map(field => (
            <fieldset
              key={field.id}
              className="min-w-0 border-t border-[#e1d7c4] pt-6"
            >
              <legend className="sr-only">{field.label}</legend>
              <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-12">
                <div>
                  <label
                    htmlFor={`finance-amount-${field.id}`}
                    className="block text-lg font-bold"
                  >
                    {field.label} · total ({plan.currency})
                  </label>
                  <p
                    id={`finance-hint-${field.id}`}
                    className="mt-2 text-sm leading-6 text-slate-600"
                  >
                    {field.hint}
                  </p>
                  <input
                    id={`finance-amount-${field.id}`}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    maxLength={30}
                    value={plan.amounts[field.id]}
                    onChange={event =>
                      updatePlan({
                        amounts: {
                          ...plan.amounts,
                          [field.id]: event.target.value,
                        },
                      })
                    }
                    aria-invalid={totals.errors[field.id] ? true : undefined}
                    aria-describedby={`finance-hint-${field.id} finance-amount-help${totals.errors[field.id] ? ` finance-error-${field.id}` : ""}`}
                    className={`mt-3 max-w-sm ${inputClass}`}
                  />
                  {totals.errors[field.id] && (
                    <p
                      id={`finance-error-${field.id}`}
                      className="mt-2 text-sm font-semibold leading-6 text-red-800"
                    >
                      {totals.errors[field.id]}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor={`finance-notes-${field.id}`}
                    className="mb-2 block font-semibold"
                  >
                    {field.detailLabel} (optional)
                  </label>
                  <textarea
                    id={`finance-notes-${field.id}`}
                    rows={3}
                    maxLength={1000}
                    autoComplete="off"
                    value={plan.notes[field.id]}
                    onChange={event =>
                      updatePlan({
                        notes: {
                          ...plan.notes,
                          [field.id]: event.target.value,
                        },
                      })
                    }
                    className={`${inputClass} resize-y`}
                  />
                </div>
              </div>
            </fieldset>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-[#d4c3a6] bg-[#faf6ed] p-5 sm:p-6">
          <h3 id="finance-totals-heading" className="text-xl font-bold">
            Estimated monthly totals
          </h3>
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="mt-4"
          >
            {hasErrors ? (
              <p className="font-semibold text-red-800">
                Totals are not calculated. Correct the highlighted amount fields
                first.
              </p>
            ) : (
              <dl className="grid gap-5 sm:grid-cols-3">
                {[
                  ["Estimated money in", totals.inflowCents],
                  ["Estimated money out", totals.outflowCents],
                  ["Difference (in minus out)", totals.differenceCents],
                ].map(([label, cents]) => (
                  <div key={label as string}>
                    <dt className="text-sm font-semibold text-[#614127]">
                      {label}
                    </dt>
                    <dd className="mt-1 text-2xl font-bold tabular-nums">
                      {formatFinanceAmount(
                        cents as number | null,
                        plan.currency
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-700">
            {totals.blankCount} of 5 optional amount fields are blank and
            counted as 0. A negative difference means estimated costs exceed
            expected money in—not a judgment about your choices. These totals do
            not show payment timing, all future costs or benefits eligibility.
          </p>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="finance-next-step"
              className="mb-2 block font-semibold"
            >
              One thing to check this week (optional)
            </label>
            <textarea
              id="finance-next-step"
              rows={2}
              maxLength={1000}
              autoComplete="off"
              value={plan.nextStep}
              onChange={event => updatePlan({ nextStep: event.target.value })}
              className={`${inputClass} resize-y`}
            />
          </div>
          <div>
            <label
              htmlFor="finance-contact"
              className="mb-2 block font-semibold"
            >
              Person or organization to contact (optional)
            </label>
            <textarea
              id="finance-contact"
              rows={2}
              maxLength={1000}
              autoComplete="off"
              value={plan.contact}
              onChange={event => updatePlan({ contact: event.target.value })}
              className={`${inputClass} resize-y`}
            />
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={copyPlan}
            disabled={hasErrors}
            className={`inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#614127] px-5 py-3 font-bold text-white hover:bg-[#49301b] disabled:cursor-not-allowed disabled:opacity-60 ${focus}`}
          >
            <Copy aria-hidden="true" className="h-4 w-4 shrink-0" /> Copy
            planner text
          </button>
          <button
            type="button"
            onClick={downloadPlan}
            disabled={hasErrors}
            className={`inline-flex min-h-12 items-center gap-2 rounded-lg border border-[#a78b64] bg-white px-5 py-3 font-bold text-[#614127] hover:bg-[#fffaf1] disabled:cursor-not-allowed disabled:opacity-60 ${focus}`}
          >
            <Download aria-hidden="true" className="h-4 w-4 shrink-0" />{" "}
            Download text
          </button>
          <button
            type="button"
            onClick={() => {
              setPlan(createFinancePlanner());
              setFeedback(
                "Planner cleared. Downloaded files and clipboard copies are not deleted."
              );
              requestAnimationFrame(() =>
                monthInput.current?.focus({ preventScroll: true })
              );
            }}
            className={`min-h-12 px-3 font-semibold text-[#614127] underline underline-offset-4 ${focus}`}
          >
            Clear / reset planner
          </button>
        </div>
        <p
          role="status"
          className="mt-3 min-h-6 text-sm font-semibold leading-6 text-[#614127]"
        >
          {feedback}
        </p>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          This is a general educational planning aid, not financial, tax, legal
          or benefits advice. Speak with a qualified professional for decisions
          about your circumstances.
        </p>
      </div>
    </section>
  );
}

export default function FinanceHub() {
  const root = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(144);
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
      data-testid="finance-hub"
      className="min-h-screen bg-[#faf8f2] text-[#172c47] [overflow-wrap:anywhere]"
      style={
        { "--finance-header-height": `${headerHeight}px` } as CSSProperties
      }
    >
      <SEO
        title={FINANCE_HUB.seoTitle.replace(" | Ability Village", "")}
        description={FINANCE_HUB.description}
        url={FINANCE_HUB.rootPath}
        image={FINANCE_HUB.shareImage}
        breadcrumbs={[
          { name: "Support Hubs", url: "/hubs" },
          { name: "Finance Hub", url: "/finance" },
        ]}
      />
      <Header hubWebsiteKey="finance" />
      <main style={{ paddingTop: headerHeight }}>
        <section
          aria-labelledby="finance-title"
          className="border-b border-[#e1d7c4] bg-[#f6f0e3]"
        >
          <div className="container grid max-w-7xl gap-9 py-10 sm:py-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-14">
            <div>
              <Link href="/hubs" className={textLink}>
                All Ability Village hubs
              </Link>
              <p className="mt-5 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-[#614127]">
                <HeartHandshake
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                />{" "}
                Families, care & everyday money
              </p>
              <h1
                id="finance-title"
                className="mt-4 font-serif text-5xl font-bold leading-tight sm:text-6xl"
              >
                Finance Hub
              </h1>
              <p className="mt-4 max-w-xl font-serif text-2xl font-semibold leading-snug text-[#614127] sm:text-3xl">
                {FINANCE_HUB.tagline}
              </p>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700">
                If you’re managing your own money, helping a family member or
                juggling disability and caregiving costs, you’re welcome here.
                Start with a practical monthly plan and a question you want to
                understand.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Led by <strong>{FINANCE_HUB.lead}</strong> · Financial education
                for families and caregivers.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="/finance#monthly-planner"
                  className={`inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#614127] px-5 py-3 font-bold text-white hover:bg-[#49301b] ${focus}`}
                >
                  Build your monthly plan{" "}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </a>
                <a
                  href="/finance#education-sessions"
                  className={`inline-flex min-h-12 items-center rounded-lg border border-[#a78b64] bg-white px-5 py-3 font-bold text-[#614127] hover:bg-[#fffaf1] ${focus}`}
                >
                  Explore learning sessions
                </a>
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-600">
                No account needed · General education, not personalized advice
                <br />
                Resources and links reviewed:{" "}
                <time dateTime={FINANCE_HUB.reviewedAt}>
                  {FINANCE_HUB.reviewLabel}
                </time>
              </p>
            </div>
            <aside
              className="rounded-2xl border border-[#d9cebc] bg-[#fffcf5] p-6 sm:p-8"
              aria-label="A starting point for your family"
            >
              {FINANCE_HUB.badge && (
                <img
                  src={FINANCE_HUB.badge}
                  alt={FINANCE_HUB.badgeAlt}
                  width={640}
                  height={640}
                  className="mx-auto h-auto w-full max-w-[280px]"
                />
              )}
              <h2 className="mt-5 font-serif text-2xl font-bold">
                Start where you are.
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-700">
                You do not need a perfect budget to begin. Notice what is coming
                in, what is due and what you want to ask next. You can use this
                page on your own or alongside someone you trust.
              </p>
            </aside>
          </div>
        </section>
        <nav
          aria-label="On this page"
          className="border-b border-[#e1d7c4] bg-white"
        >
          <div className="container flex max-w-7xl flex-wrap gap-x-6 gap-y-1 py-3">
            {[
              ["Start here", "start-here"],
              ["Monthly planner", "monthly-planner"],
              ["Education sessions", "education-sessions"],
              ["Reviewed resources", "resources"],
            ].map(([label, id]) => (
              <a key={id} href={`/finance#${id}`} className={textLink}>
                {label}
              </a>
            ))}
          </div>
        </nav>
        <section
          aria-labelledby="start-here"
          className="container max-w-7xl py-12 sm:py-16"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-[#614127]">
            A small, useful first step
          </p>
          <h2
            id="start-here"
            tabIndex={-1}
            className={`mt-3 ${sectionHeading}`}
          >
            What would help today?
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {FINANCE_STARTING_POINTS.map((item, index) => (
              <article
                key={item.href}
                className="border-t-2 border-[#c9ab7a] pt-5"
              >
                <p className="text-sm font-bold text-[#614127]">0{index + 1}</p>
                <h3 className="mt-3 font-serif text-2xl font-bold leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-700">
                  {item.description}
                </p>
                <a href={item.href} className={`mt-3 ${textLink}`}>
                  {item.action}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <MonthlyPlanner />

        <section
          aria-labelledby="education-sessions"
          className="container max-w-7xl py-12 sm:py-16"
        >
          <BookOpen
            aria-hidden="true"
            className="mb-4 h-9 w-9 text-[#614127]"
          />
          <h2 id="education-sessions" tabIndex={-1} className={sectionHeading}>
            Make room for a money conversation
          </h2>
          <div className="mt-5 grid gap-6 lg:grid-cols-2 lg:gap-12">
            <p className="text-base leading-8 text-slate-700">
              The supplied education materials welcome individual, family and
              group learning—including children and caregiving responsibilities
              during online meetings. You can ask about a general introduction,
              a topic-focused conversation or a group class. Confirm duration,
              accessibility, family arrangements and availability directly with
              the provider.
            </p>
            <div
              id="finance-provider-disclosure"
              className="rounded-xl border border-[#d4c3a6] bg-[#f6f0e3] p-5 text-sm leading-7 text-slate-700"
            >
              <p>
                <strong>Complimentary education is provider-advertised.</strong>{" "}
                It is not a verified promise that all services or products are
                free. Ability Village has not independently verified these
                providers’ active licenses, state authorizations, product fees
                or commissions.
              </p>
              <p className="mt-3">
                Their cards use the title “Licensed Financial Professional”;
                that is a provider description, not an independently verified
                credential. Ask what role they are acting in, which state and
                product license applies, how they are paid and whether any
                product or sales discussion is involved. Check the relevant
                regulator before acting.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {FINANCE_PROVIDERS.map(provider => (
              <article
                key={provider.id}
                className="rounded-2xl border border-[#d9cebc] bg-white p-5 sm:p-7"
              >
                <p className="text-sm font-bold text-[#614127]">
                  {provider.role}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-bold">
                  {provider.name}
                </h3>
                <p className="mt-3 text-base font-semibold">
                  {provider.sessionTitle} · {provider.duration}
                </p>
                <p className="mt-3 text-base leading-7 text-slate-700">
                  {provider.description}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {provider.note}
                </p>
                <div className="mt-5 flex flex-col items-start gap-2">
                  <a
                    href={provider.calendar}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-describedby="finance-provider-disclosure finance-external-privacy"
                    className={textLink}
                  >
                    Open {provider.name.split(" ")[0]}’s education calendar
                    <ExternalLink
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                    />
                  </a>
                  <a
                    href={provider.businessCard}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-describedby="finance-external-privacy"
                    className={textLink}
                  >
                    View {provider.name.split(" ")[0]}’s business card
                    <ExternalLink
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p
            id="finance-external-privacy"
            className="mt-5 text-sm leading-7 text-slate-600"
          >
            These external links open in a new tab. Calendly and business-card
            sites have their own privacy terms and may request contact details.
            Nothing is booked or sent from this page; review the provider’s
            terms before sharing information.
          </p>
          <a href={FINANCE_IN_PERSON_EMAIL} className={`mt-3 ${textLink}`}>
            Request in-person education by email
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </a>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Email gabeself.moneyministry@gmail.com with the subject “In person
            financial education request.” Your email app opens only if you
            choose the link. Availability and location need confirmation; no
            sensitive financial details are needed for an initial request.
          </p>
          <h3 className="mt-9 font-serif text-2xl font-bold">
            Topics you can ask to learn about
          </h3>
          <div className="mt-5 grid gap-x-9 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {FINANCE_TOPICS.map(topic => (
              <article
                key={topic.title}
                className="border-t border-[#d8cebc] pt-4"
              >
                <h4 className="text-lg font-bold">{topic.title}</h4>
                <p className="mt-2 text-base leading-7 text-slate-700">
                  {topic.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="prepare-a-conversation"
          className="border-y border-[#d8e2dd] bg-[#eef4f0]"
        >
          <div className="container grid max-w-7xl gap-8 py-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
            <div>
              <h2
                id="prepare-a-conversation"
                tabIndex={-1}
                className={sectionHeading}
              >
                Bring questions, not pressure
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Pick one bill, goal or change you want to understand. Ask for
                plain-language explanations and written information. You choose
                what to share and whether to take any next step.
              </p>
            </div>
            <ul className="list-disc space-y-3 pl-5 text-base leading-7 text-slate-700">
              <li>
                What is due, and when? Are there options or costs I have not
                considered?
              </li>
              <li>
                Is this education, advice, an insurance discussion or an
                investment recommendation?
              </li>
              <li>
                What fees, commissions, risks or restrictions apply? Can I have
                the details in writing?
              </li>
              <li>
                Could a change affect my benefits? Who can verify the current
                rules for my program and location?
              </li>
              <li>
                Can I bring a trusted supporter, take a break or have more time
                to decide?
              </li>
            </ul>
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
            These public resources are U.S.-focused. If you live elsewhere, use
            your local financial regulator and program agency. The planner’s
            currency selection does not make these resources applicable to
            another country. A resource link is not an endorsement of a provider
            or product.
          </p>
          <div className="mt-8 space-y-7">
            {FINANCE_RESOURCES.map(resource => (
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
                      className={textLink}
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
                    Reviewed {FINANCE_HUB.reviewLabel} · External link, opens in
                    a new tab.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section
          aria-labelledby="finance-related-hubs"
          className="bg-[#f1eadc]"
        >
          <div className="container max-w-7xl py-12">
            <h2
              id="finance-related-hubs"
              tabIndex={-1}
              className={sectionHeading}
            >
              Support beyond the budget
            </h2>
            <div className="mt-6 grid gap-7 sm:grid-cols-2">
              <div>
                <Link href="/funding" className={textLink}>
                  Funding & Benefits Hub
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </Link>
                <p className="mt-2 text-base leading-7 text-slate-700">
                  A separate place for disability benefits, funding programs,
                  grants and savings pathways. This Finance Hub does not
                  determine eligibility or replace program guidance.
                </p>
              </div>
              <div>
                <Link href="/faith" className={textLink}>
                  Faith Hub
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </Link>
                <p className="mt-2 text-base leading-7 text-slate-700">
                  Practical ways to plan for access, welcome families and build
                  belonging in faith and community life. Financial education
                  here does not require a faith affiliation.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer hubWebsiteKey="finance" />
    </div>
  );
}
