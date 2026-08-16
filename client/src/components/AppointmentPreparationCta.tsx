import { CalendarCheck } from "lucide-react";
import { Link } from "wouter";

export function AppointmentPreparationCta({
  audience = "healthcare visit",
  accent = "teal",
}: {
  audience?: string;
  accent?: "teal" | "blue" | "purple";
}) {
  const tone = accent === "purple" ? "border-purple-200 bg-purple-50 text-purple-900" : accent === "blue" ? "border-sky-200 bg-sky-50 text-sky-950" : "border-teal-200 bg-teal-50 text-teal-950";
  const button = accent === "purple" ? "bg-purple-700 hover:bg-purple-800" : accent === "blue" ? "bg-sky-700 hover:bg-sky-800" : "bg-teal-700 hover:bg-teal-800";
  return <section className={`rounded-2xl border p-5 shadow-sm ${tone}`}>
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-3"><CalendarCheck className="mt-0.5 h-6 w-6 shrink-0" /><div><p className="text-xs font-bold uppercase tracking-[0.14em]">Private planning tool</p><h2 className="mt-1 text-xl font-bold">Prepare for your next {audience}</h2><p className="mt-1 max-w-2xl text-sm leading-relaxed opacity-85">Organize your goals, questions, access needs, medications, records, and follow-up plan before you go. Your entries stay in this browser.</p></div></div>
      <Link href="/tools/appointment-preparation" className={`inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl px-4 py-3 text-sm font-bold text-white transition-colors ${button}`}>Open worksheet</Link>
    </div>
  </section>;
}
