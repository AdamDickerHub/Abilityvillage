import { Link } from "wouter";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  SlidersHorizontal,
} from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";
import SelfAdvocacyWorksheet from "@/components/SelfAdvocacyWorksheet";
import { getHubWebsiteContentForRoot } from "@shared/hubWebsiteContent";
import {
  getSelfAdvocacyLearningMetadata,
  SELF_ADVOCACY_CHAPTERS,
  SELF_ADVOCACY_LEARNING_ROOT,
  SELF_ADVOCACY_PRACTICAL_TOOLS,
  SELF_ADVOCACY_TOPIC_GROUPS,
  selfAdvocacyChapterHref,
  type SelfAdvocacyLearningItem,
} from "@shared/selfAdvocacyLearning";

export const learningHub = getHubWebsiteContentForRoot("/self-advocates");
export const learningLinkClass =
  "inline-flex min-h-11 items-center gap-2 rounded-lg px-2 py-2 text-base font-semibold leading-relaxed text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2";

/** Shared SEO appends a brand suffix; learning metadata already contains it. */
export function LearningPageMetadata({ pathname }: { pathname: string }) {
  const metadata = getSelfAdvocacyLearningMetadata(pathname);
  return metadata ? (
    <SEO
      title={metadata.title.replace(/\s*\|\s*Ability Village$/, "")}
      description={metadata.description}
      url={metadata.canonicalPath}
      noindex={metadata.noindex}
      image={learningHub?.image}
      imageAlt={learningHub?.imageAlt}
      imageWidth={1440}
      imageHeight={960}
    />
  ) : null;
}

export function LearningContentStatement() {
  return (
    <p className="text-base leading-relaxed text-slate-600">
      Original Ability Village practical education for adults. This is general
      information, not a diagnosis, clinical assessment, treatment, or legal
      advice. You decide what fits your life and what to share.
    </p>
  );
}

export function LearningRelatedLinks({
  item,
}: {
  item: SelfAdvocacyLearningItem;
}) {
  if (!item.relatedLinks.length) return null;
  return (
    <ul className="mt-3 space-y-2">
      {item.relatedLinks.map(link => (
        <li key={link.href}>
          <Link href={link.href} className={learningLinkClass}>
            {link.label}
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function PracticalTool({ item }: { item: SelfAdvocacyLearningItem }) {
  return (
    <details
      id={`tool-${item.id}`}
      data-testid="practical-tool"
      data-tool-id={item.id}
      className="group min-w-0 scroll-mt-36 rounded-2xl border border-slate-200 bg-white open:border-teal-300"
    >
      <summary className="min-h-11 cursor-pointer rounded-2xl p-4 text-slate-900 marker:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 sm:p-6">
        <span className="ml-1 inline align-middle">
          <span className="text-sm font-semibold uppercase tracking-wide text-teal-800">
            Practical tool
          </span>
          <span className="mt-2 flex items-start justify-between gap-3">
            <span className="min-w-0 text-xl font-bold leading-snug">
              {item.title}
            </span>
            <ChevronDown
              aria-hidden="true"
              className="mt-1 h-5 w-5 shrink-0 text-teal-700 group-open:rotate-180"
            />
          </span>
          <span className="mt-3 block text-base leading-relaxed text-slate-700">
            {item.summary}
          </span>
          <span className="mt-3 block text-base font-semibold text-teal-800 group-open:hidden">
            Open guidance and optional worksheet
          </span>
          <span className="mt-3 hidden text-base font-semibold text-teal-800 group-open:block">
            Close this tool
          </span>
        </span>
      </summary>
      <div className="min-w-0 space-y-6 border-t border-slate-200 p-4 sm:p-6">
        <div className="space-y-3 text-base leading-relaxed text-slate-700">
          {item.intro.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        {item.sections.map(section => (
          <section key={section.title}>
            <h4 className="text-lg font-bold leading-snug text-slate-900">
              {section.title}
            </h4>
            <div className="mt-3 space-y-3 text-base leading-relaxed text-slate-700">
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
        <section>
          <h4 className="text-lg font-bold leading-snug text-slate-900">
            {item.activityTitle}
          </h4>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            Try this only if it is useful. You can think, write on paper, use a
            communication aid, or skip it.
          </p>
          <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-relaxed text-slate-700">
            {item.steps.map((step, index) => (
              <li key={index} className="pl-1">
                {step}
              </li>
            ))}
          </ol>
        </section>
        {item.tips.length > 0 && (
          <aside className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <h4 className="text-lg font-bold text-slate-900">
              Ways to adapt this tool
            </h4>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700">
              {item.tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </aside>
        )}
        {item.prompts.length > 0 && <SelfAdvocacyWorksheet item={item} />}
        {item.relatedLinks.length > 0 && (
          <section>
            <h4 className="text-lg font-bold text-slate-900">
              Related Ability Village resources
            </h4>
            <LearningRelatedLinks item={item} />
          </section>
        )}
      </div>
    </details>
  );
}

export default function SelfAdvocacyLearning() {
  return (
    <PageLayout
      title="Understanding Yourself & Self-Advocacy Learning Path"
      subtitle="Your voice, your choices, your pace. Explore everyday ways to understand yourself and ask for the support you want."
      section="community"
      heroPresentation="subtle"
      heroImage={learningHub?.image}
      heroImageAlt={learningHub?.imageAlt}
      heroColor={learningHub?.accentColor ?? "#0F766E"}
      accentColor={learningHub?.accentColor ?? "#0F766E"}
      badge="Rights · Workplace · Community · Leadership"
      hubSecondaryNavigation
      breadcrumb={[
        {
          label: "Neurodivergent Adults & Self-Advocacy",
          href: "/self-advocates",
        },
        { label: "Learning path", href: SELF_ADVOCACY_LEARNING_ROOT },
      ]}
    >
      <LearningPageMetadata pathname={SELF_ADVOCACY_LEARNING_ROOT} />
      <div
        data-testid="learning-overview"
        className="min-w-0 bg-stone-50 text-slate-800 [overflow-wrap:anywhere]"
      >
        <div className="container max-w-6xl space-y-12 py-8 sm:py-12">
          <section
            aria-label="Choose how you use this learning path"
            className="grid gap-6 rounded-2xl border border-teal-200 bg-white p-5 sm:p-7 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
          >
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-teal-800">
                <BookOpen aria-hidden="true" className="h-5 w-5 shrink-0" />
                Start where you are
              </p>
              <p className="mt-3 text-lg leading-relaxed text-slate-800">
                Choose any topic, in any order. Skip or adapt anything that does
                not fit. You do not need an account, and you do not have to
                complete anything.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                These twelve topics are invitations, not tests. There are no
                quizzes, scores, or certificates. You are in charge of your pace
                and decisions, including whether to involve a trusted person.
              </p>
              <div className="mt-4">
                <LearningContentStatement />
              </div>
            </div>
            <aside className="min-w-0 rounded-xl bg-teal-50 p-5">
              <p className="text-lg font-bold text-slate-900">
                One small step is enough
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                Read a topic, try an optional activity, or open a practical
                tool. You can also use paper or simply reflect without typing.
              </p>
              <a
                href="#practical-tools"
                className={`${learningLinkClass} mt-3`}
              >
                Go to the five practical tools
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </a>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                Worksheet entries are not submitted or saved. They disappear
                when you reload or leave this page.
              </p>
            </aside>
          </section>

          <div className="space-y-10" aria-label="Twelve learning topics">
            {SELF_ADVOCACY_TOPIC_GROUPS.map(group => {
              const chapters = group.chapters.flatMap(number =>
                SELF_ADVOCACY_CHAPTERS.filter(
                  chapter => chapter.number === number
                )
              );
              return (
                <section key={group.id} aria-labelledby={group.id}>
                  <h2
                    id={group.id}
                    className="scroll-mt-36 border-l-4 border-teal-700 pl-4 text-2xl font-bold leading-snug text-slate-950 sm:text-3xl"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {group.title}
                  </h2>
                  <div className="mt-5 grid min-w-0 gap-4 md:grid-cols-2">
                    {chapters.map(chapter => (
                      <Link
                        key={chapter.id}
                        href={selfAdvocacyChapterHref(chapter.id)}
                        data-testid="chapter-card"
                        data-chapter-id={chapter.id}
                        className="flex min-h-11 min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 text-slate-800 shadow-sm hover:border-teal-600 hover:bg-teal-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 sm:p-6"
                      >
                        <span className="text-sm font-semibold uppercase tracking-wide text-teal-800">
                          Topic {chapter.number}
                        </span>
                        <h3 className="mt-2 text-xl font-bold leading-snug text-slate-950">
                          {chapter.title}
                        </h3>
                        <p className="mt-3 flex-1 text-base leading-relaxed text-slate-700">
                          {chapter.summary}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-teal-800">
                          Explore this topic
                          <ArrowRight
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0"
                          />
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          <section aria-labelledby="practical-tools" className="space-y-5">
            <div>
              <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-teal-800">
                <SlidersHorizontal
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0"
                />
                Make it useful for you
              </p>
              <h2
                id="practical-tools"
                className="scroll-mt-36 text-2xl font-bold leading-snug text-slate-950 sm:text-3xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Five practical tools
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700">
                Open only the tool you want. Each includes original guidance and
                an optional worksheet. Nothing is sent to Ability Village, and
                you choose whether to keep a copy.
              </p>
            </div>
            <div className="space-y-4">
              {SELF_ADVOCACY_PRACTICAL_TOOLS.map(item => (
                <PracticalTool key={`practical:${item.id}`} item={item} />
              ))}
            </div>
          </section>

          <div className="border-t border-slate-200 pt-5">
            <Link href="/self-advocates" className={learningLinkClass}>
              Return to Neurodivergent Adults & Self-Advocacy
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
