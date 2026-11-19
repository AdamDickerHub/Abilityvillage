import { Link } from "wouter";
import { ArrowRight, BookOpen } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";
import SelfAdvocacyPracticalTools from "@/components/SelfAdvocacyPracticalTools";
import { getHubWebsiteContentForRoot } from "@shared/hubWebsiteContent";
import { getSelfAdvocacyChapterCopy } from "@shared/selfAdvocacyHubCopy";
import {
  getSelfAdvocacyLearningMetadata,
  SELF_ADVOCACY_CHAPTERS,
  SELF_ADVOCACY_LEARNING_ROOT,
  SELF_ADVOCACY_TOPIC_GROUPS,
  selfAdvocacyChapterHref,
} from "@shared/selfAdvocacyLearning";

export { LearningRelatedLinks } from "@/components/SelfAdvocacyPracticalTools";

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
      These web pages remain original Ability Village practical guidance for
      adults. Contributor workbook content will be reviewed separately before
      publication. This is general information, not a diagnosis, clinical
      assessment, treatment, or legal advice. You decide what fits your life and
      what to share.
    </p>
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
              <p className="flex items-center gap-2 text-base font-semibold uppercase tracking-wide text-teal-800">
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
                    {chapters.map(chapter => {
                      const copy = getSelfAdvocacyChapterCopy(chapter.id);
                      return (
                        <Link
                          key={chapter.id}
                          href={selfAdvocacyChapterHref(chapter.id)}
                          data-testid="chapter-card"
                          data-chapter-id={chapter.id}
                          className="flex min-h-11 min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 text-slate-800 shadow-sm hover:border-teal-600 hover:bg-teal-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 sm:p-6"
                        >
                          <span className="text-base font-semibold uppercase tracking-wide text-teal-800">
                            Chapter {chapter.number}
                          </span>
                          <h3 className="mt-2 text-xl font-bold leading-snug text-slate-950">
                            {copy?.label ?? chapter.title}
                          </h3>
                          <p className="mt-2 text-base font-semibold leading-relaxed text-slate-600">
                            {chapter.title}
                          </p>
                          <p className="mt-3 flex-1 text-base leading-relaxed text-slate-700">
                            {copy?.summary ?? chapter.summary}
                          </p>
                          <span className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-teal-800">
                            Explore this topic
                            <ArrowRight
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0"
                            />
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          <SelfAdvocacyPracticalTools variant="worksheets" />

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
