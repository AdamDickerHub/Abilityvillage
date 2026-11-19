import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function SelfAdvocacyContributorVoices() {
  return (
    <div className="grid gap-6 text-base md:grid-cols-2">
      <section
        aria-labelledby="meet-sue-bayley-heading"
        className="rounded-2xl border border-orange-200 bg-orange-50 p-6"
      >
        <h2
          id="meet-sue-bayley-heading"
          className="text-2xl font-bold text-slate-950"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Meet Sue Bayley
        </h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          We plan to feature Sue Bayley’s contributor story and the{" "}
          <cite>Misunderstood No More</cite> workbook here. This material is
          awaiting Sue’s approval: her biography, excerpt, adaptations, and any
          artwork must be approved before publication. Downloads will be added
          only when approved files are available.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          The current learning pages are original Ability Village guidance, not
          Sue’s approved book.
        </p>
      </section>
      <section
        aria-labelledby="in-our-own-words-heading"
        className="rounded-2xl border border-teal-200 bg-teal-50 p-6"
      >
        <h2
          id="in-our-own-words-heading"
          className="text-2xl font-bold text-slate-950"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          In Our Own Words
        </h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Autistic adults: tell us what sounds familiar, what feels off, and
          whether each label gets you to the right guide. What do you wish
          people understood about how you communicate, ask for help, or make
          choices?
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          You can contact us to discuss your wording, preferred format, and how
          you would like to be credited. You choose what you want to share;
          there is no need to describe private experiences.
        </p>
        <Link
          href="/contact"
          className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-md py-2 font-semibold text-teal-900 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2"
        >
          Discuss wording, format, and credit{" "}
          <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
        </Link>
      </section>
    </div>
  );
}
