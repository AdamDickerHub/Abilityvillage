import { BookOpenCheck, ShieldCheck } from "lucide-react";

const HIGH_STAKES_PREFIXES = [
  "/benefits", "/funding", "/advocates", "/education", "/housing", "/dentistry", "/veterans", "/crisis", "/medical-tourism", "/womens-health/postpartum-support",
];

export function isHighStakesGuidePath(path: string) {
  return HIGH_STAKES_PREFIXES.some(prefix => path === prefix || path.startsWith(`${prefix}/`));
}

export default function AuthorReviewerCards({ path }: { path: string }) {
  if (!isHighStakesGuidePath(path)) return null;

  return (
    <section className="border-t border-slate-100 bg-white py-9" aria-labelledby="guide-review-heading">
      <div className="container max-w-5xl">
        <div className="mb-4">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">Content accountability</p>
          <h2 id="guide-review-heading" className="mt-1 text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>How this guide is prepared</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800"><BookOpenCheck className="h-5 w-5" /></span>
              <div>
                <h3 className="font-bold text-slate-900">Ability Village Editorial Team</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">Writes practical, plain-language resource guidance and labels information that needs a local or professional decision.</p>
              </div>
            </div>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-800"><ShieldCheck className="h-5 w-5" /></span>
              <div>
                <h3 className="font-bold text-slate-900">Official-source & scope review</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">Checks cited public resources, high-stakes wording, and update needs. This is not a claim of individual medical, legal, financial, or clinical review.</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
