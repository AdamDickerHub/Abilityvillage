import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, Copy, ExternalLink, LifeBuoy, RotateCcw, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import VeteransAcademyProgress from "@/components/VeteransAcademyProgress";
import { AcademyScenarioPractice, AcademyNextStepsPlan } from "@/components/VeteransAcademyTools";
import {
  academyModuleHref,
  getAcademyModule,
  VETERANS_ACADEMY_MODULES,
  VETERANS_ACADEMY_MODULE_COUNT,
  VETERANS_ACADEMY_PATH,
} from "@shared/veteransAcademy";
import { getVeteransAcademyMetadata } from "@shared/veteransAcademyMetadata";
import { hubWebsiteContent } from "@shared/hubWebsiteContent";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-4";
const textLink = `inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm py-2 font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 ${focusRing}`;
const primaryButton = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-base font-bold text-white hover:bg-teal-950 ${focusRing}`;
const secondaryButton = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-bold text-slate-800 hover:bg-slate-50 ${focusRing}`;
const sectionClass = "scroll-mt-40 min-w-0 rounded-2xl border border-stone-200 bg-white p-5 sm:p-8";

export default function VeteransAcademyLesson({ moduleId }: { moduleId: string }) {
  const module = getAcademyModule(moduleId);
  const path = module ? academyModuleHref(module.id) : `${VETERANS_ACADEMY_PATH}/${encodeURIComponent(moduleId)}`;
  const metadata = getVeteransAcademyMetadata(path)!;
  const veterans = hubWebsiteContent.veterans;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const promptRef = useRef<HTMLTextAreaElement>(null);
  const firstRadioRef = useRef<HTMLInputElement>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [feedback, setFeedback] = useState<Record<number, number | null>>({});
  const [checkNotice, setCheckNotice] = useState("");
  const [copyNotice, setCopyNotice] = useState("");
  const [manualCopy, setManualCopy] = useState(false);
  const copyOperation = useRef(0);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      copyOperation.current += 1;
    };
  }, []);

  // The parent keys this component by moduleId, clearing all lesson/tool state.
  // One direct heading focus and scroll per route change, below the fixed header.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [moduleId]);

  function reviewChecks(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!module) return;
    const next: Record<number, number | null> = {};
    module.checks.forEach((_, index) => { next[index] = answers[index] ?? null; });
    setFeedback(next);
    setCheckNotice("Learning feedback shown below for each question. There is no score, pass threshold, or completion decision.");
  }

  function clearChecks() {
    setAnswers({});
    setFeedback({});
    setCheckNotice("Your selected answers and learning feedback have been cleared. Nothing was saved or sent.");
    firstRadioRef.current?.focus({ preventScroll: true });
  }

  function selectPrompt() {
    promptRef.current?.focus({ preventScroll: true });
    promptRef.current?.select();
  }

  async function copyPrompt() {
    if (!module) return;
    const operation = ++copyOperation.current;
    setCopyNotice("");
    setManualCopy(false);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(module.practice.examplePrompt);
      if (mounted.current && operation === copyOperation.current) {
        setCopyNotice("Sample practice prompt copied. Copying does not run AI or send a submission. The copy may remain on your device's clipboard, including on a shared device.");
      }
    } catch {
      if (mounted.current && operation === copyOperation.current) {
        setManualCopy(true);
        setCopyNotice("Automatic copying is unavailable. The sample text is selected below; use Ctrl+C or Command+C, or touch and hold the text to select and copy it. You can also use Select sample prompt for manual copy.");
        selectPrompt();
      }
    }
  }

  const modules = [...VETERANS_ACADEMY_MODULES].sort((a, b) => a.id - b.id);
  const previous = module ? getAcademyModule(module.id - 1) : undefined;
  const next = module ? getAcademyModule(module.id + 1) : undefined;

  return (
    <div data-testid="academy-lesson" className="min-h-screen min-w-0 bg-cream text-base leading-7 text-slate-800 [overflow-wrap:anywhere]">
      <SEO
        title={metadata.title}
        description={metadata.description}
        noindex={!module || metadata.noindex}
        url={path}
        image={veterans.image}
        imageAlt={veterans.imageAlt}
        imageWidth={1440}
        imageHeight={960}
        type={module ? "article" : "website"}
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "/veterans" },
          { name: "AI & Next Chapter", url: "/veterans/ai-transition" },
          { name: "VET-AI Academy", url: VETERANS_ACADEMY_PATH },
          ...(module ? [{ name: `Module ${module.id}: ${module.title}`, url: path }] : []),
        ]}
      />
      <Header />
      <a href="#lesson-heading" className={`sr-only fixed left-4 top-4 z-[250] rounded-xl bg-white px-5 py-3 font-bold text-teal-900 focus:not-sr-only ${focusRing}`}>
        Skip to lesson content
      </a>
      <main id="academy-lesson-main" className="min-w-0 pt-[104px]">
        <section aria-labelledby="lesson-heading" className="border-b border-stone-200 bg-cream py-7 sm:py-10">
          <div className="container max-w-7xl">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-slate-600">
                <li><Link href="/veterans" className={textLink}>Veterans Hub</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li>
                <li><Link href="/veterans/ai-transition" className={textLink}>AI &amp; Next Chapter</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li>
                <li><Link href={VETERANS_ACADEMY_PATH} className={textLink}>VET-AI Academy</Link></li>
                <li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li>
                <li aria-current="page">{module ? `Module ${module.id}` : "Lesson not found"}</li>
              </ol>
            </nav>
            <div className="max-w-4xl">
              <p className="font-bold uppercase tracking-[0.12em] text-teal-800">{module ? `Module ${module.id} of ${VETERANS_ACADEMY_MODULE_COUNT} · Self-paced learning` : "Choose your learning path"}</p>
              <h1
                id="lesson-heading"
                ref={headingRef}
                tabIndex={-1}
                className={`mt-4 scroll-mt-40 rounded-sm text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl ${focusRing}`}
              >
                {module ? module.title : "This Academy lesson could not be found"}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
                {module ? module.summary : "That lesson link is not available. Return to the Academy overview to choose one of the eight introductory modules. No account or enrollment is needed."}
              </p>
              {module ? (
                <p className="mt-5 max-w-3xl rounded-xl border border-orange-light bg-white p-4 text-base leading-7">
                  <strong>No live AI, no submissions, and no official course completion.</strong>{" "}
                  Read, practice with invented details, and check your understanding—without a quiz grade, pass threshold, or accredited certificate.
                </p>
              ) : (
                <Link href={VETERANS_ACADEMY_PATH} className={`mt-6 ${primaryButton}`}><ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" /> Back to Academy overview</Link>
              )}
            </div>
          </div>
        </section>

        <aside aria-label="Urgent veteran support" className="border-b border-red-200 bg-red-50 py-4">
          <div className="container max-w-7xl flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-3 text-base leading-7 text-red-950"><LifeBuoy className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /><span>These lessons and tools are not monitored and cannot provide crisis care. For urgent support, reach a real person.</span></p>
            <Link href="/veterans/everyday-support/need-help-now" className={`inline-flex min-h-11 shrink-0 items-center rounded-sm py-2 font-bold text-red-900 underline underline-offset-4 ${focusRing}`}>Get help now</Link>
          </div>
        </aside>

        {module && (
          <div className="container max-w-7xl grid items-start gap-8 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] lg:gap-10">
            <article aria-label={`Module ${module.id} learning content`} className="min-w-0 space-y-7">
              <section id="lesson-outcomes" aria-labelledby="outcomes-heading" className={sectionClass}>
                <p className="font-bold uppercase tracking-[0.1em] text-teal-800">01 · Find your focus</p>
                <h2 id="outcomes-heading" className="mt-3 text-2xl font-bold leading-snug text-navy sm:text-3xl">What you will explore</h2>
                <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-7">
                  {module.outcomes.map((outcome, index) => <li key={index}>{outcome}</li>)}
                </ul>
              </section>

              <section id="lesson-concepts" aria-labelledby="concepts-heading" className={sectionClass}>
                <p className="font-bold uppercase tracking-[0.1em] text-teal-800">02 · Understand the ideas</p>
                <h2 id="concepts-heading" className="mt-3 text-2xl font-bold leading-snug text-navy sm:text-3xl">Key concepts</h2>
                <div className="mt-6 space-y-6">
                  {module.concepts.map((concept, index) => (
                    <section key={index} aria-labelledby={`concept-${index}-heading`} className="border-t border-stone-200 pt-5 first:border-t-0 first:pt-0">
                      <h3 id={`concept-${index}-heading`} className="text-xl font-bold leading-snug text-navy">{concept.heading}</h3>
                      <p className="mt-3 max-w-prose whitespace-pre-line text-base leading-8 text-slate-700">{concept.text}</p>
                    </section>
                  ))}
                </div>
              </section>

              <section id="lesson-practice" aria-labelledby="practice-heading" className={sectionClass}>
                <p className="font-bold uppercase tracking-[0.1em] text-teal-800">03 · Try a safe example</p>
                <h2 id="practice-heading" className="mt-3 text-2xl font-bold leading-snug text-navy sm:text-3xl">{module.practice.title}</h2>
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-teal-200 bg-teal-50 p-4">
                  <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-teal-800" aria-hidden="true" />
                  <p id="practice-privacy" className="text-base leading-7">Use invented details only—not real names, identifying information, service records, medical details, financial records, or confidential workplace information. This Academy does not run an AI model or send any practice submission. If you choose an external tool, check its privacy practices yourself.</p>
                </div>
                <ol className="mt-5 list-decimal space-y-3 pl-6 text-base leading-8">
                  {module.practice.instructions.map((instruction, index) => <li key={index}>{instruction}</li>)}
                </ol>
                <div className="mt-6 min-w-0 rounded-xl border border-orange-light bg-cream p-4 sm:p-5">
                  <label htmlFor="sample-practice-prompt" className="block text-lg font-bold text-navy">Sample practice prompt</label>
                  <p id="sample-prompt-help" className="mt-2 text-base leading-7 text-slate-700">Read or copy this fictional example. Copying does not generate an AI answer. You can select the text manually at any time.</p>
                  <textarea
                    id="sample-practice-prompt"
                    ref={promptRef}
                    readOnly
                    value={module.practice.examplePrompt}
                    rows={6}
                    spellCheck={false}
                    aria-describedby="practice-privacy sample-prompt-help"
                    className={`mt-4 block min-h-36 w-full min-w-0 resize-y rounded-xl border border-slate-400 bg-white p-4 text-base leading-7 text-slate-900 ${focusRing}`}
                  />
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <button type="button" onClick={() => void copyPrompt()} className={secondaryButton}><Copy className="h-5 w-5 shrink-0" aria-hidden="true" /> Copy sample practice prompt</button>
                    {manualCopy && <button type="button" onClick={selectPrompt} className={secondaryButton}>Select sample prompt for manual copy</button>}
                  </div>
                  <p role="status" aria-live="polite" aria-atomic="true" className="mt-3 text-base leading-7 text-slate-700">{copyNotice}</p>
                </div>
                <h3 className="mt-6 text-xl font-bold text-navy">Pause and verify</h3>
                <ul className="mt-3 list-disc space-y-3 pl-5 text-base leading-7">
                  {module.practice.verification.map((question, index) => <li key={index}>{question}</li>)}
                </ul>
                {module.id === 7 && <div className="mt-7"><AcademyScenarioPractice /></div>}
                {module.id === 8 && <div className="mt-7"><AcademyNextStepsPlan /></div>}
              </section>

              <section id="lesson-checks" aria-labelledby="checks-heading" className={sectionClass}>
                <p className="font-bold uppercase tracking-[0.1em] text-teal-800">04 · Reflect on the lesson</p>
                <h2 id="checks-heading" className="mt-3 text-2xl font-bold leading-snug text-navy sm:text-3xl">Knowledge checks, not a test</h2>
                <p id="checks-help" className="mt-4 text-base leading-7 text-slate-700">Choose an option for each question, then show the learning feedback. These are optional practice questions, not a score or pass/fail assessment. Your choices and feedback are temporary, not saved, sent, or linked to explored marks. They clear when you leave this lesson or reload. Use Tab to reach a question and arrow keys to change its radio selection.</p>
                <form onSubmit={reviewChecks} autoComplete="off" aria-describedby="checks-help" className="mt-6 space-y-6">
                  {module.checks.map((check, index) => (
                    <fieldset key={index} className="min-w-0 rounded-xl border border-slate-200 p-4 sm:p-5">
                      <legend className="max-w-full px-1 text-lg font-bold leading-7 text-navy">{index + 1}. {check.question}</legend>
                      <div className="mt-3 space-y-3">
                        {check.options.map((option, optionIndex) => (
                          <label key={optionIndex} htmlFor={`academy-question-${module.id}-${index}-${optionIndex}`} className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border p-3 text-base leading-7 ${answers[index] === optionIndex ? "border-teal-700 bg-teal-50" : "border-slate-200 bg-white hover:bg-slate-50"}`}>
                            <input
                              id={`academy-question-${module.id}-${index}-${optionIndex}`}
                              ref={index === 0 && optionIndex === 0 ? firstRadioRef : undefined}
                              type="radio"
                              name={`academy-question-${module.id}-${index}`}
                              value={optionIndex}
                              checked={answers[index] === optionIndex}
                              aria-describedby="checks-help"
                              onChange={() => {
                                setAnswers(current => ({ ...current, [index]: optionIndex }));
                                setFeedback(current => { const nextFeedback = { ...current }; delete nextFeedback[index]; return nextFeedback; });
                                setCheckNotice("Selection changed. Show learning feedback again to review this choice.");
                              }}
                              className={`mt-1 h-5 w-5 shrink-0 accent-teal-800 ${focusRing}`}
                            />
                            <span className="min-w-0">{option}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  ))}
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <button type="submit" className={primaryButton}>Show learning feedback <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" /></button>
                    <button type="button" onClick={clearChecks} className={secondaryButton}><RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" /> Clear / reset questions</button>
                  </div>
                </form>
                <div data-testid="academy-check-feedback" role="status" aria-live="polite" aria-atomic="true" className="mt-5 min-w-0 space-y-4">
                  {checkNotice && <p className="text-base leading-7 text-slate-700">{checkNotice}</p>}
                  {module.checks.map((check, index) => {
                    if (!Object.prototype.hasOwnProperty.call(feedback, index)) return null;
                    const chosen = feedback[index];
                    return (
                      <section key={index} aria-labelledby={`feedback-${index}-heading`} className="rounded-xl border border-teal-200 bg-teal-50 p-4 sm:p-5">
                        <h3 id={`feedback-${index}-heading`} className="text-xl font-bold text-teal-950">Question {index + 1}: {chosen === null ? "Choose an option when you are ready" : chosen === check.correctIndex ? "That matches the key idea" : "Consider a safer approach"}</h3>
                        {chosen !== null && <p className="mt-3 text-base leading-7"><strong>Your selected option:</strong> {check.options[chosen]}</p>}
                        <p className="mt-3 text-base leading-7"><strong>Key idea:</strong> {check.options[check.correctIndex]}</p>
                        <p className="mt-2 text-base leading-7"><strong>Why:</strong> {check.explanation}</p>
                      </section>
                    );
                  })}
                </div>
              </section>

              <section id="lesson-sources" aria-labelledby="sources-heading" className={sectionClass}>
                <p className="font-bold uppercase tracking-[0.1em] text-teal-800">05 · Check original sources</p>
                <h2 id="sources-heading" className="mt-3 text-2xl font-bold leading-snug text-navy sm:text-3xl">Source references and scope</h2>
                <p className="mt-4 text-base leading-7 text-slate-700">Review dates describe this lesson's source review, not a promise that every provider detail is current. Check jurisdiction, eligibility, costs, and availability at the original source. Source review is not accreditation, endorsement, partnership, or a guarantee. External sites have their own privacy and accessibility practices.</p>
                <ul className="mt-6 space-y-5">
                  {module.sources.map((source, index) => (
                    <li key={`${source.url}-${index}`} className="min-w-0 border-t border-stone-200 pt-4">
                      <a href={source.url} target="_blank" rel="noopener noreferrer" className={`${textLink} items-start`}>
                        <span className="min-w-0">{source.title}</span>
                        <ExternalLink className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                        <span className="sr-only"> (external site, opens in a new tab)</span>
                      </a>
                      <dl className="mt-2 space-y-2 text-base leading-7">
                        <div><dt className="inline font-bold text-slate-900">Scope: </dt><dd className="inline text-slate-700">{source.scope}</dd></div>
                        <div><dt className="inline font-bold text-slate-900">Last reviewed: </dt><dd className="inline text-slate-700"><time dateTime={source.reviewed}>{source.reviewed}</time></dd></div>
                        <div><dt className="inline font-bold text-slate-900">Source note: </dt><dd className="inline text-slate-700">{source.note}</dd></div>
                      </dl>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="lesson-onward" aria-labelledby="onward-heading" className={sectionClass}>
                <h2 id="onward-heading" className="text-2xl font-bold leading-snug text-navy">Continue with existing guides</h2>
                <p className="mt-3 text-base leading-7 text-slate-700">These links lead to existing resources—not an automated résumé, MOS-to-career matcher, or complete business app. Verify important decisions with the original provider or a qualified person.</p>
                <nav aria-label="Related guides for this module">
                  <ul className="mt-4 space-y-2">
                    {module.onward.map((link, index) => (
                      <li key={`${link.href}-${index}`}>
                        <Link href={link.href} className={textLink}><span className="min-w-0">{link.label}</span><ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" /></Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </section>

              <VeteransAcademyProgress moduleId={module.id} showContinue={false} />

              <nav aria-label="Lesson navigation" className="grid min-w-0 gap-3 sm:grid-cols-2">
                {previous ? (
                  <Link href={academyModuleHref(previous.id)} rel="prev" className={`${secondaryButton} justify-start text-left`}><ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" /><span>Previous · Module {previous.id}<span className="mt-1 block font-normal">{previous.title}</span></span></Link>
                ) : (
                  <Link href={VETERANS_ACADEMY_PATH} className={`${secondaryButton} justify-start text-left`}><BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" /> Academy overview</Link>
                )}
                {next ? (
                  <Link href={academyModuleHref(next.id)} rel="next" className={`${primaryButton} justify-between text-left`}><span>Next · Module {next.id}<span className="mt-1 block font-normal">{next.title}</span></span><ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" /></Link>
                ) : (
                  <Link href={VETERANS_ACADEMY_PATH} className={primaryButton}>Return to Academy overview <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" /></Link>
                )}
                {previous && next && <Link href={VETERANS_ACADEMY_PATH} className={`${textLink} sm:col-span-2`}><BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" /> All eight modules · Academy overview</Link>}
              </nav>
            </article>

            <aside aria-label="Academy navigation" className="min-w-0 space-y-6">
              <nav aria-labelledby="lesson-sections-heading" className="rounded-2xl border border-teal-200 bg-white p-5">
                <h2 id="lesson-sections-heading" className="text-xl font-bold text-navy">In this lesson</h2>
                <ol className="mt-3 space-y-1">
                  {[
                    ["lesson-outcomes", "What you will explore"],
                    ["lesson-concepts", "Key concepts"],
                    ["lesson-practice", "Safe practice"],
                    ["lesson-checks", "Knowledge checks"],
                    ["lesson-sources", "Sources and scope"],
                    ["lesson-onward", "Related guides"],
                  ].map(([id, label]) => <li key={id}><a href={`#${id}`} className={textLink}>{label}</a></li>)}
                </ol>
              </nav>
              <nav aria-labelledby="academy-lessons-heading" className="rounded-2xl bg-navy p-5 text-white">
                <h2 id="academy-lessons-heading" className="text-xl font-bold text-white">The eight modules</h2>
                <ol className="mt-4 space-y-2">
                  {modules.map(item => (
                    <li key={item.id}>
                      <Link
                        href={academyModuleHref(item.id)}
                        aria-current={item.id === module.id ? "page" : undefined}
                        className={`flex min-h-12 items-start gap-3 rounded-xl border p-3 text-base leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-light focus-visible:ring-offset-2 focus-visible:ring-offset-navy ${item.id === module.id ? "border-orange-light bg-white text-navy" : "border-white/25 text-white hover:bg-white/10"}`}
                      >
                        <span className={`font-bold ${item.id === module.id ? "text-teal-800" : "text-orange-light"}`}>{item.id}.</span>
                        <span className="min-w-0">{item.title}</span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </nav>
              <section aria-labelledby="lesson-boundaries-heading" className="rounded-2xl border border-orange-light bg-white p-5">
                <h2 id="lesson-boundaries-heading" className="text-xl font-bold text-navy">Your learning, your pace</h2>
                <p className="mt-3 text-base leading-7 text-slate-700">Pause, repeat a question, or explore another module whenever you need. No live AI, no submissions, no official course completion. Optional explored marks describe your own choice, not verified skills or an accredited certificate.</p>
              </section>
            </aside>
          </div>
        )}

        <nav aria-label="Veterans program and Hub" className="border-t border-stone-200 bg-white py-7">
          <div className="container max-w-7xl flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <Link href="/veterans/ai-transition" className={secondaryButton}><ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" /> Back to AI &amp; Next Chapter</Link>
            <Link href="/veterans" className={textLink}>Veterans Resource Hub <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" /></Link>
          </div>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
