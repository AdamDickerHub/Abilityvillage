import { HeartHandshake, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export function PostpartumSupportCta({ audience = "families" }: { audience?: string }) {
  return (
    <section className="rounded-3xl border border-rose-200 bg-rose-50 p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex max-w-3xl gap-3">
          <HeartHandshake className="mt-0.5 h-6 w-6 shrink-0 text-rose-800" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-rose-800">Pregnancy and postpartum support</p>
            <h2 className="mt-1 text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>A calm starting point for postpartum support</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">For postpartum people, partners, and {audience}: find official support routes, crisis direction, and questions to bring to a care conversation. General information only; it does not diagnose or replace care.</p>
          </div>
        </div>
        <Link href="/womens-health/postpartum-support" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-rose-800 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-rose-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-800 focus-visible:ring-offset-2">
          Open the quick-start <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
