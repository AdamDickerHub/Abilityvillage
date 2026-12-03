import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { FAITH_HUB, FAITH_VISIT_GUIDE } from "@shared/faithHub";
import { getHubBadge } from "@shared/hubBadges";

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#614127] focus-visible:ring-offset-4";

export default function FaithBeforeYouVisit() {
  const root = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(144);
  const [copyStatus, setCopyStatus] = useState("");
  const badge = getHubBadge("faith")!;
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
  const copyScript = async () => {
    try {
      await navigator.clipboard.writeText(FAITH_VISIT_GUIDE.script);
      setCopyStatus(
        "Script copied. You can edit it before sending; nothing was sent from this page."
      );
    } catch {
      setCopyStatus(
        "Copy is unavailable. Select and copy the script text below instead."
      );
    }
  };
  return (
    <div
      ref={root}
      data-testid="faith-before-you-visit"
      className="min-h-screen bg-[#faf8f2] text-[#172c47] [overflow-wrap:anywhere]"
      style={{ "--faith-header-height": `${headerHeight}px` } as CSSProperties}
    >
      <SEO
        title={FAITH_VISIT_GUIDE.seoTitle.replace(" | Ability Village", "")}
        description={FAITH_VISIT_GUIDE.description}
        url={FAITH_VISIT_GUIDE.path}
        image={FAITH_HUB.shareImage}
        imageAlt="Ability Village Before You Visit family guide"
        breadcrumbs={[
          { name: "Faith Hub", url: "/faith" },
          { name: "Before You Visit", url: FAITH_VISIT_GUIDE.path },
        ]}
      />
      <Header hubWebsiteKey="faith" />
      <main style={{ paddingTop: headerHeight }}>
        <section
          className="border-b border-[#e1d7c4] bg-[#f6f0e3]"
          aria-labelledby="visit-title"
        >
          <div className="container max-w-4xl py-10 sm:py-14">
            <Link
              href="/faith"
              className={`inline-flex min-h-11 items-center gap-2 text-base font-semibold text-[#614127] underline underline-offset-4 ${focus}`}
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Back to the Faith Hub
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <img
                src={badge.src}
                alt={badge.alt}
                width={640}
                height={640}
                className="h-24 w-24 shrink-0 object-contain"
              />
              <div>
                <p className="text-sm font-bold uppercase tracking-wide text-[#614127]">
                  Christian Division · Family guide
                </p>
                <h1
                  id="visit-title"
                  className="mt-2 font-serif text-4xl font-bold leading-tight sm:text-5xl"
                >
                  Before You Visit
                </h1>
              </div>
            </div>
            <p className="mt-5 text-xl leading-8 text-slate-700">
              An Ability Village Faith Hub guide for finding an accessible
              church.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-700">
              Choose the questions that matter to you or the person you’re
              supporting. If you can, ask the church for one contact who can
              answer questions before the visit. You do not have to share a
              diagnosis or personal history.
            </p>
            <a
              href={FAITH_VISIT_GUIDE.downloadUrl}
              download="Before_You_Visit_Family_Guide.docx"
              className={`mt-6 inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#614127] px-5 py-3 text-base font-bold text-white ${focus}`}
            >
              <Download aria-hidden="true" className="h-4 w-4 shrink-0" />
              Download the original family guide (Word)
            </a>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              No account needed · Complete guide available as accessible text
              below · Reviewed{" "}
              <time dateTime={FAITH_HUB.reviewedAt}>
                {FAITH_HUB.reviewLabel}
              </time>
            </p>
          </div>
        </section>
        <div className="container max-w-4xl space-y-12 py-12 sm:py-16">
          <section aria-labelledby="visit-questions">
            <h2 id="visit-questions" className="font-serif text-3xl font-bold">
              Questions to ask
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-700">
              You can ask by email, phone, or through a support person. There is
              no requirement to ask every question.
            </p>
            <ul className="mt-6 space-y-5">
              {FAITH_VISIT_GUIDE.questions.map((question, index) => (
                <li
                  key={question}
                  className="flex items-start gap-4 border-t border-[#d8cebc] pt-5"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ece3d3] text-sm font-bold text-[#614127]"
                  >
                    {index + 1}
                  </span>
                  <p className="text-lg leading-8 text-slate-700">{question}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base leading-7 text-slate-700">
              You can also ask about sudden sounds, flashing lights, incense or
              strong fragrances, and whether any sensory-friendly gathering has
              different arrangements. Confirm the supports at the specific
              service you plan to attend.
            </p>
          </section>
          <section
            aria-labelledby="visit-script"
            className="rounded-xl border border-[#d8cebc] bg-white p-5 sm:p-8"
          >
            <h2 id="visit-script" className="font-serif text-3xl font-bold">
              A phone or email script
            </h2>
            <blockquote className="mt-5 border-l-4 border-[#c9ab7a] pl-5 text-lg leading-8 text-slate-700">
              {FAITH_VISIT_GUIDE.script}
            </blockquote>
            <button
              type="button"
              onClick={copyScript}
              className={`mt-5 min-h-11 text-base font-bold text-[#614127] underline underline-offset-4 ${focus}`}
            >
              Copy the visit script
            </button>
            <p role="status" className="mt-2 text-sm leading-6 text-slate-700">
              {copyStatus}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              This is an optional example, not a request you must submit.
              Copying does not send an email or contact the church.
            </p>
          </section>
          <section aria-labelledby="visit-plan">
            <h2 id="visit-plan" className="font-serif text-3xl font-bold">
              Make a plan that works for you
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-700">
              Write down where you’ll enter, where you’d like to sit, and where
              you can go for a break. Bring the supports you already use. A
              short visit, a tour during a quieter time, or watching online
              first may be a good starting point.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-700">
              Afterward, ask everyone who attended what felt welcoming and what
              they’d want to change next time. You can choose not to return or
              to explore a different community.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-700">
              If you want someone to talk or pray with you, ask how support
              works, what stays private, and whether you can bring someone with
              you. You can choose what support you want and stop at any point.
            </p>
          </section>
          <aside className="border-t border-[#d8cebc] pt-6">
            <p className="text-sm leading-7 text-slate-600">
              Based on the supplied Ability Village Before You Visit guide and
              Faith first-visit draft. These are planning questions, not an
              access certification or a promise that any church offers the
              listed supports. No local congregation is endorsed or listed here.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <Link
                href="/faith#access-checklist"
                className={`inline-flex min-h-11 items-center gap-2 text-base font-bold text-[#614127] underline underline-offset-4 ${focus}`}
              >
                Return to the Faith access checklist
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>
              <Link
                href="/communication-accessibility"
                className={`inline-flex min-h-11 items-center text-base font-bold text-[#614127] underline underline-offset-4 ${focus}`}
              >
                Explore Communication & Accessibility
              </Link>
            </div>
          </aside>
        </div>
      </main>
      <Footer hubWebsiteKey="faith" />
    </div>
  );
}
