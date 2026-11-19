import { Link } from "wouter";
import { ArrowRight, BookOpen } from "lucide-react";
import SelfAdvocacyPracticalTools from "@/components/SelfAdvocacyPracticalTools";
import {
  SELF_ADVOCACY_CHAPTERS,
  SELF_ADVOCACY_LEARNING_ROOT,
  SELF_ADVOCACY_PRACTICAL_TOOLS,
  SELF_ADVOCACY_TOPIC_GROUPS,
  selfAdvocacyChapterHref,
} from "@shared/selfAdvocacyLearning";

const topicDescriptions: Record<
  (typeof SELF_ADVOCACY_TOPIC_GROUPS)[number]["id"],
  string
> = {
  "understanding-myself":
    "Choose your own descriptions. Notice strengths, preferences, support needs, and what you want to keep private.",
  "finding-my-voice":
    "Find ways to communicate that work for you, including writing, AAC, signing, gesture, or speech.",
  "trust-and-boundaries":
    "Take time to build trust, ask questions, and decide what is a yes, maybe, or no for you.",
  "listening-to-my-needs":
    "Notice energy and sensory demands, make room for hard days, and consider a workable adjustment.",
  "creative-expression":
    "Explore ideas in your own way. Creative work can be private, unfinished, adapted, or skipped.",
  "belonging-and-next-steps":
    "Look for connection that respects your needs and choose a small next step on your own terms.",
};

export default function SelfAdvocacyLearningEntry() {
  return (
    <section
      id="self-advocacy-learning"
      data-testid="self-advocacy-learning-entry"
      aria-labelledby="self-advocacy-learning-heading"
      className="rounded-2xl border border-orange-200 bg-orange-50/70 p-6 text-base text-slate-800 md:p-9"
    >
      <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div>
          <p className="font-semibold text-orange-900">
            Free, optional practical education
          </p>
          <h2
            id="self-advocacy-learning-heading"
            className="mt-3 text-3xl font-bold leading-tight text-slate-950 md:text-4xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Understanding yourself. Finding your voice.
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed">
            Start with what matters to you today: a need, a boundary, a way to
            communicate, or a next step. Speaking, writing, AAC (augmentative
            and alternative communication), signing, and gesture are all valid.
            Finding your voice does not mean you have to speak aloud.
          </p>
          <p className="mt-3 max-w-3xl leading-relaxed">
            You choose your identity language, whether you identify as
            neurodivergent or are exploring your experiences. Self-exploration
            is not a diagnosis. You do not have to mask, make eye contact, or
            disclose personal history to use these pages.
          </p>
        </div>
        <div className="border-l-2 border-orange-200 pl-5 lg:self-start">
          <BookOpen aria-hidden="true" className="h-6 w-6 text-orange-900" />
          <p className="mt-3 font-semibold text-slate-950">
            {SELF_ADVOCACY_CHAPTERS.length} chapters ·{" "}
            {SELF_ADVOCACY_PRACTICAL_TOOLS.length} practical tools
          </p>
          <p className="mt-2 leading-relaxed">
            No account, required order, completion target, or personal
            disclosure. Read one page, reflect privately, adapt an activity, or
            stop whenever you want.
          </p>
          <Link
            href={SELF_ADVOCACY_LEARNING_ROOT}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2"
          >
            Explore all learning topics{" "}
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>

      <SelfAdvocacyPracticalTools variant="links" />

      <h3 className="mt-8 text-xl font-bold text-slate-950">
        Choose a starting theme
      </h3>
      <div className="mt-3 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {SELF_ADVOCACY_TOPIC_GROUPS.map(topic => {
          const firstChapter = SELF_ADVOCACY_CHAPTERS.find(
            chapter => chapter.number === topic.chapters[0]
          );
          return (
            <Link
              key={topic.id}
              data-topic-id={topic.id}
              href={
                firstChapter
                  ? selfAdvocacyChapterHref(firstChapter.id)
                  : SELF_ADVOCACY_LEARNING_ROOT
              }
              className="group min-h-11 rounded-md border-t border-orange-200 py-5 hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2"
            >
              <h4 className="flex items-center gap-2 text-lg font-bold text-teal-900 group-hover:underline">
                {topic.title}{" "}
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </h4>
              <p className="mt-2 leading-relaxed text-slate-700">
                {topicDescriptions[topic.id]}
              </p>
            </Link>
          );
        })}
      </div>
      <p className="mt-4 border-t border-orange-200 pt-4 leading-relaxed text-slate-700">
        These learning pages are original Ability Village writing, not personal
        testimony, clinical guidance, or legal advice. They offer preparation
        ideas, not a promise of an accommodation or outcome.
      </p>
    </section>
  );
}
