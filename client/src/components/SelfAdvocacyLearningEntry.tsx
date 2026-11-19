import { Link } from "wouter";
import { ArrowRight, BookOpen } from "lucide-react";
import SelfAdvocacyPracticalTools from "@/components/SelfAdvocacyPracticalTools";
import {
  SELF_ADVOCACY_CHAPTERS,
  SELF_ADVOCACY_LEARNING_ROOT,
  SELF_ADVOCACY_PRACTICAL_TOOLS,
  selfAdvocacyChapterHref,
} from "@shared/selfAdvocacyLearning";
import { getSelfAdvocacyChapterCopy } from "@shared/selfAdvocacyHubCopy";

export default function SelfAdvocacyLearningEntry() {
  return (
    <section
      id="self-advocacy-learning"
      data-testid="self-advocacy-learning-entry"
      aria-labelledby="self-advocacy-learning-heading"
      className="rounded-2xl border border-orange-200 bg-orange-50 p-6 text-base text-slate-800 md:p-9"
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
            Use the self-advocacy learning pages
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed">
            Pick the chapter that fits what you want help with today. Read it
            online and try one activity. You can write, type, draw, use AAC
            (augmentative and alternative communication), or think it through
            privately. Skip anything you don’t want to do. The guides are free
            to read without an account.
          </p>
          <p className="mt-3 max-w-3xl leading-relaxed">
            You choose your identity language. Self-exploration is not a
            diagnosis. You do not have to mask, make eye contact, or disclose
            personal history to use these pages.
          </p>
        </div>
        <div className="border-l-2 border-orange-200 pl-5 lg:self-start">
          <BookOpen aria-hidden="true" className="h-6 w-6 text-orange-900" />
          <p className="mt-3 font-semibold text-slate-950">
            {SELF_ADVOCACY_CHAPTERS.length} chapters ·{" "}
            {SELF_ADVOCACY_PRACTICAL_TOOLS.length} practical tools
          </p>
          <p className="mt-2 leading-relaxed">
            No required order or completion target. Read one page, adapt an
            activity, or stop whenever you want.
          </p>
          <Link
            href={SELF_ADVOCACY_LEARNING_ROOT}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2"
          >
            Browse all learning chapters{" "}
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>

      <SelfAdvocacyPracticalTools variant="links" />

      <h3 className="mt-8 text-xl font-bold text-slate-950">
        Choose a chapter
      </h3>
      <nav
        aria-label="Self-advocacy learning chapters"
        className="mt-3 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {SELF_ADVOCACY_CHAPTERS.map(chapter => {
          const copy = getSelfAdvocacyChapterCopy(chapter.id);
          return (
            <Link
              key={chapter.id}
              data-chapter-id={chapter.id}
              href={selfAdvocacyChapterHref(chapter.id)}
              className="group min-h-11 rounded-md border-t border-orange-200 py-4 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2"
            >
              <h4 className="flex items-start gap-2 text-lg font-bold text-teal-900 group-hover:underline">
                <span>
                  {String(chapter.number).padStart(2, "0")}{" "}
                  {copy?.label ?? chapter.title}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0"
                />
              </h4>
              <p className="mt-1 font-medium text-slate-800">{chapter.title}</p>
              <p className="mt-2 leading-relaxed text-slate-700">
                {copy?.summary ?? chapter.summary}
              </p>
            </Link>
          );
        })}
      </nav>
      <p className="mt-4 border-t border-orange-200 pt-4 leading-relaxed text-slate-700">
        These learning pages are original Ability Village guidance, not Sue
        Bayley’s approved workbook, personal testimony, clinical guidance, or
        legal advice. They offer preparation ideas, not a promise of an
        accommodation or outcome.
      </p>
    </section>
  );
}
