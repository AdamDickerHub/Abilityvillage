import { BookOpen, ExternalLink, HelpCircle, ShieldAlert } from "lucide-react";
import { Link } from "wouter";
import { HUB_FAQ_BY_PATH } from "@/data/hubFaqs";

export default function HubFaqSection({ path }: { path: string }) {
  const collection = HUB_FAQ_BY_PATH[path];
  if (!collection) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: collection.entries.map(entry => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };

  return (
    <section className="border-t border-slate-100 bg-slate-50 py-12" aria-labelledby={`hub-faq-${path.slice(1)}`}>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <div className="container max-w-5xl">
        <div className="mb-6 max-w-3xl">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
            <HelpCircle className="h-4 w-4" /> Source-reviewed questions
          </div>
          <h2 id={`hub-faq-${path.slice(1)}`} className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            Common questions for this hub
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            These answers are general information. Each response includes a starting source so you can confirm current rules, availability, and local requirements.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {collection.entries.map((entry, index) => (
            <details key={entry.id} open={index === 0} className="group border-b border-slate-100 last:border-b-0">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-left font-semibold text-slate-900 marker:content-none hover:bg-slate-50">
                <span>{entry.question}</span>
                <span aria-hidden className="mt-1 shrink-0 text-teal-700 transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="px-5 pb-5 text-sm leading-relaxed text-slate-700">
                <p>{entry.answer}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
                  <a href={entry.sourceHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-teal-700 underline-offset-2 hover:underline">
                    <BookOpen className="h-3.5 w-3.5" /> Source: {entry.sourceLabel} <ExternalLink className="h-3 w-3" />
                  </a>
                  {entry.highStakes && <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 font-medium text-amber-800"><ShieldAlert className="h-3 w-3" /> Confirm current details</span>}
                </div>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
          <Link href="/directory" className="font-semibold text-teal-700 hover:underline">Find support in the directory</Link>
          <span className="text-slate-300">•</span>
          <Link href="/tools/appointment-preparation" className="font-semibold text-teal-700 hover:underline">Prepare for an appointment</Link>
          <span className="text-slate-500">{collection.limitations}</span>
        </div>
      </div>
    </section>
  );
}
