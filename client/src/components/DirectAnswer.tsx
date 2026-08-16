import { ArrowUpRight, MessageCircleQuestion } from "lucide-react";

type DirectAnswerProps = {
  question: string;
  answer: string;
  sourceLabel: string;
  sourceHref: string;
  accentColor?: string;
};

/** A short, visible answer for a common task question. Source links make the
 * starting point reviewable rather than presenting a general summary as advice. */
export function DirectAnswer({ question, answer, sourceLabel, sourceHref, accentColor = "oklch(0.48 0.12 192)" }: DirectAnswerProps) {
  const headingId = `direct-answer-${question.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" aria-labelledby={headingId}>
      <div className="flex gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: `${accentColor}18` }}>
          <MessageCircleQuestion className="h-5 w-5" style={{ color: accentColor }} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: accentColor }}>Quick answer</p>
          <h2 id={headingId} className="mt-1 text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{question}</h2>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-700">{answer}</p>
          <a href={sourceHref} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold underline decoration-2 underline-offset-4" style={{ color: accentColor }}>
            {sourceLabel}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
