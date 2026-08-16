import { ArrowRight, ClipboardCheck } from "lucide-react";
import { Link } from "wouter";

export function AppealReadinessCta({ audience = "families" }: { audience?: string }) {
  return <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-sm" aria-label="Benefits appeal planning tool">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex gap-3">
        <ClipboardCheck className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-800">Received a benefit or coverage decision?</p>
          <h2 className="mt-1 text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Prepare before you ask for review.</h2>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-700">Use a private, printable checklist to organize the notice, deadline, records, questions, and next steps. It saves only on this device and does not file anything for you.</p>
        </div>
      </div>
      <Link href="/benefits/appeal-readiness" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-700 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-amber-800">Open appeal toolkit <ArrowRight className="h-4 w-4" /></Link>
    </div>
  </section>;
}
