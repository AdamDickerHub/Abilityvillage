import { useMemo } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SelfAdvocacyWorksheet from "@/components/SelfAdvocacyWorksheet";
import {
  getSelfAdvocacyChapterCopy,
  SELF_ADVOCACY_COMMUNICATION_CARD_PROMPTS,
} from "@shared/selfAdvocacyHubCopy";
import {
  getSelfAdvocacyChapter,
  SELF_ADVOCACY_CHAPTERS,
  SELF_ADVOCACY_LEARNING_ROOT,
  selfAdvocacyChapterHref,
} from "@shared/selfAdvocacyLearning";
import {
  learningHub,
  learningLinkClass,
  LearningContentStatement,
  LearningPageMetadata,
  LearningRelatedLinks,
} from "./SelfAdvocacyLearning";

interface SelfAdvocacyLearningChapterProps {
  params: { chapter: string };
}

export default function SelfAdvocacyLearningChapter({
  params,
}: SelfAdvocacyLearningChapterProps) {
  // Exact IDs only: no fuzzy matching or guessed substitute topics.
  const chapter = getSelfAdvocacyChapter(params.chapter);
  const chapterCopy = chapter ? getSelfAdvocacyChapterCopy(chapter.id) : null;
  const communicationCard = useMemo(
    () =>
      chapter?.id === "finding-my-voice"
        ? {
            ...chapter,
            id: "communication-card",
            title: "Show people how you communicate",
            activityTitle: "Make a communication card",
            prompts: [...SELF_ADVOCACY_COMMUNICATION_CARD_PROMPTS],
          }
        : null,
    [chapter]
  );
  const pathname = selfAdvocacyChapterHref(params.chapter);
  const chapterIndex = chapter
    ? SELF_ADVOCACY_CHAPTERS.findIndex(item => item.id === chapter.id)
    : -1;
  const previous =
    chapterIndex > 0 ? SELF_ADVOCACY_CHAPTERS[chapterIndex - 1] : undefined;
  const next =
    chapterIndex >= 0 ? SELF_ADVOCACY_CHAPTERS[chapterIndex + 1] : undefined;

  return (
    <PageLayout
      key={params.chapter}
      title={
        chapterCopy?.label ?? chapter?.title ?? "Let's find a learning topic"
      }
      subtitle={
        chapter
          ? `Chapter ${chapter.number} of ${SELF_ADVOCACY_CHAPTERS.length} · ${chapter.title}`
          : "This topic is not available, but the learning path is here whenever you want to explore."
      }
      section="community"
      heroPresentation="subtle"
      heroImage={learningHub?.image}
      heroImageAlt={learningHub?.imageAlt}
      heroColor={learningHub?.accentColor ?? "#0F766E"}
      accentColor={learningHub?.accentColor ?? "#0F766E"}
      badge={
        chapter
          ? `Topic ${chapter.number} · Your pace · Your choice`
          : "Choose another topic"
      }
      hubSecondaryNavigation
      breadcrumb={[
        {
          label: "Neurodivergent Adults & Self-Advocacy",
          href: "/self-advocates",
        },
        { label: "Learning path", href: SELF_ADVOCACY_LEARNING_ROOT },
      ]}
    >
      <LearningPageMetadata pathname={pathname} />
      <div
        data-testid="learning-chapter"
        data-chapter-id={chapter?.id}
        className="min-w-0 bg-stone-50 text-slate-800 [overflow-wrap:anywhere]"
      >
        {!chapter ? (
          <div className="container max-w-4xl py-10 sm:py-14">
            <section
              aria-labelledby="missing-topic-heading"
              className="rounded-2xl border border-teal-200 bg-white p-5 sm:p-8"
            >
              <h2
                id="missing-topic-heading"
                className="text-2xl font-bold text-slate-950"
              >
                You can choose a different starting point
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                The link may be incomplete or the topic may not exist. You have
                not lost any progress: there is no required order or completion
                record.
              </p>
              <Link
                href={SELF_ADVOCACY_LEARNING_ROOT}
                className={`${learningLinkClass} mt-5`}
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0" />
                Return to all learning topics
              </Link>
            </section>
          </div>
        ) : (
          <article
            key={`chapter:${chapter.id}`}
            className="container max-w-4xl space-y-9 py-8 sm:py-12"
          >
            <Link
              href={SELF_ADVOCACY_LEARNING_ROOT}
              className={learningLinkClass}
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0" />
              Return to all learning topics
            </Link>

            <section
              aria-label="About this topic"
              className="rounded-2xl border border-teal-200 bg-white p-5 sm:p-7"
            >
              <p className="flex items-center gap-2 text-base font-semibold uppercase tracking-wide text-teal-800">
                <BookOpen aria-hidden="true" className="h-5 w-5 shrink-0" />
                Topic {chapter.number} · Choose what fits
              </p>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-slate-700">
                {communicationCard && (
                  <>
                    <p>
                      If someone asks you a question and expects you to answer
                      right away, you can ask for more time. You can also type,
                      write, sign, gesture, or use augmentative and alternative
                      communication (AAC).
                    </p>
                    <p>
                      You could say, type, or write “Please give me a moment to
                      think” or “Can I type my answer?”
                    </p>
                    <p>
                      If someone asks another person to answer for you, you
                      could type, write, or say “Please ask me directly. I’ll
                      tell you if I want help.”
                    </p>
                  </>
                )}
                {chapter.intro.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-5 border-t border-slate-200 pt-4 text-base leading-relaxed text-slate-700">
                You can skip, pause, or adapt any part. There is no quiz, score,
                or required outcome. Your choices remain yours, whether you
                explore alone or with someone you trust.
              </p>
              <div className="mt-4">
                <LearningContentStatement />
              </div>
            </section>

            {chapter.sections.map((section, index) => (
              <section
                key={section.title}
                aria-labelledby={`topic-section-${chapter.id}-${index}`}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
              >
                <h2
                  id={`topic-section-${chapter.id}-${index}`}
                  className="scroll-mt-36 text-2xl font-bold leading-snug text-slate-950"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {section.title}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-700">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <section
              aria-labelledby={`topic-activity-${chapter.id}`}
              className="space-y-6 rounded-2xl border border-teal-200 bg-white p-5 sm:p-7"
            >
              <div>
                <p className="mb-2 text-base font-semibold uppercase tracking-wide text-teal-800">
                  An optional activity
                </p>
                <h2
                  id={`topic-activity-${chapter.id}`}
                  className="scroll-mt-36 text-2xl font-bold leading-snug text-slate-950"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {chapter.activityTitle}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  Try one step, several, or none. You can think quietly, use
                  paper or a communication aid, or ask a trusted person to help
                  in the way you choose. There are no right answers.
                </p>
                <ol className="mt-5 list-decimal space-y-4 pl-6 text-base leading-relaxed text-slate-700">
                  {chapter.steps.map((step, index) => (
                    <li key={index} className="pl-1">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
              {chapter.prompts.length > 0 && (
                <SelfAdvocacyWorksheet item={chapter} />
              )}
            </section>

            {communicationCard && (
              <section
                data-testid="communication-card"
                aria-labelledby="communication-card-heading"
                className="space-y-6 rounded-2xl border border-teal-200 bg-white p-5 sm:p-7"
              >
                <div>
                  <p className="mb-2 text-base font-semibold uppercase tracking-wide text-teal-800">
                    Another optional activity
                  </p>
                  <h2
                    id="communication-card-heading"
                    className="scroll-mt-36 text-2xl font-bold leading-snug text-slate-950"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {communicationCard.activityTitle}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-700">
                    Finish any line you want to use. Keep your card private or
                    show someone the parts you want them to see. You can skip
                    this activity or use paper, drawing, or AAC instead.
                  </p>
                </div>
                <SelfAdvocacyWorksheet item={communicationCard} />
              </section>
            )}

            {chapter.tips.length > 0 && (
              <aside
                aria-labelledby={`topic-tips-${chapter.id}`}
                className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-7"
              >
                <h2
                  id={`topic-tips-${chapter.id}`}
                  className="scroll-mt-36 text-2xl font-bold leading-snug text-slate-950"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Ways to make this your own
                </h2>
                <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-relaxed text-slate-700">
                  {chapter.tips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </aside>
            )}

            {chapter.relatedLinks.length > 0 && (
              <section
                aria-labelledby={`topic-related-${chapter.id}`}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
              >
                <h2
                  id={`topic-related-${chapter.id}`}
                  className="scroll-mt-36 text-2xl font-bold leading-snug text-slate-950"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Related Ability Village resources
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  Explore another resource only if it supports what you want to
                  do next.
                </p>
                <LearningRelatedLinks item={chapter} />
              </section>
            )}

            <nav
              aria-label="More learning topics"
              className="space-y-5 border-t border-slate-200 pt-6"
            >
              <p className="text-base leading-relaxed text-slate-700">
                Want another topic? These links are suggestions, not a required
                sequence. Leaving this page clears its worksheet entries.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {previous && (
                  <Link
                    href={selfAdvocacyChapterHref(previous.id)}
                    className="min-h-11 min-w-0 rounded-xl border border-slate-200 bg-white p-4 text-slate-800 hover:border-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
                  >
                    <span className="flex items-center gap-2 text-base font-semibold text-teal-800">
                      <ArrowLeft
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      />
                      Previous topic · {previous.number}
                    </span>
                    <span className="mt-2 block text-lg font-bold leading-snug">
                      {getSelfAdvocacyChapterCopy(previous.id)?.label ??
                        previous.title}
                    </span>
                  </Link>
                )}
                {next && (
                  <Link
                    href={selfAdvocacyChapterHref(next.id)}
                    className="min-h-11 min-w-0 rounded-xl border border-slate-200 bg-white p-4 text-slate-800 hover:border-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
                  >
                    <span className="flex items-center gap-2 text-base font-semibold text-teal-800">
                      Next topic · {next.number}
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      />
                    </span>
                    <span className="mt-2 block text-lg font-bold leading-snug">
                      {getSelfAdvocacyChapterCopy(next.id)?.label ?? next.title}
                    </span>
                  </Link>
                )}
              </div>
              <div className="flex flex-col items-start gap-2">
                <Link
                  href={SELF_ADVOCACY_LEARNING_ROOT}
                  className={learningLinkClass}
                >
                  <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0" />
                  Return to all learning topics
                </Link>
                <Link
                  href={`${SELF_ADVOCACY_LEARNING_ROOT}#practical-tools`}
                  className={learningLinkClass}
                >
                  Explore the five practical tools
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </nav>
          </article>
        )}
      </div>
    </PageLayout>
  );
}
