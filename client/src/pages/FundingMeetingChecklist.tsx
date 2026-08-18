import { useMemo, useState } from "react";
import { CheckCircle2, Circle, Printer, RotateCcw, ShieldCheck } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";

const checklist = [
  { id: "question", label: "Write the specific funding, benefit, service, grant, or planning question you want answered." },
  { id: "program", label: "Bring the program name, website, or written notice you are discussing. Leave account and case numbers off this worksheet." },
  { id: "records", label: "Gather only the records the agency, plan, school, or qualified professional says are relevant, such as a notice, evaluation, estimate, or prior correspondence." },
  { id: "goals", label: "List the support, equipment, service, or planning goal you are trying to fund." },
  { id: "questions", label: "Ask about the current application steps, required documentation, deadlines, waitlists, and how to receive a written decision or next-step instructions." },
  { id: "followup", label: "Record the name or role of the person you spoke with, a safe contact method, and the next follow-up date." },
  { id: "copies", label: "Keep a copy of everything you submit and a record of when and how it was delivered." },
];

export default function FundingMeetingChecklist() {
  const [completed, setCompleted] = useState<string[]>([]);
  const progress = useMemo(() => Math.round((completed.length / checklist.length) * 100), [completed.length]);
  const toggle = (id: string) => setCompleted((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return <PageLayout title="Funding Meeting Preparation Checklist" subtitle="A print-friendly way to organize questions, records, and follow-up before you speak with a program, plan, agency, school, or qualified adviser." section="resources" badge="Free printable planning tool" heroColor="oklch(0.32 0.12 145)" breadcrumb={[{ label: "Funding & Grants", href: "/funding" }, { label: "Funding Pathway Finder", href: "/tools/funding-pathway-finder" }]}>
    <SEO title="Funding Meeting Preparation Checklist" description="Print-friendly funding meeting preparation checklist for questions, records, deadlines, and follow-up. Informational only; it does not determine eligibility." url="/tools/funding-meeting-checklist" />
    <style>{`@media print { header, footer, .no-print, main > section:first-child, .fixed { display: none !important; } main { padding-top: 0 !important; } .print-card { break-inside: avoid; } }`}</style>
    <main className="container py-10 md:py-14">
      <section className="mx-auto max-w-4xl space-y-6">
        <div className="print-card rounded-3xl border border-emerald-200 bg-emerald-50 p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">Keep the conversation practical</p><h2 className="mt-1 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Prepare questions. Confirm next steps. Keep your own record.</h2><p className="mt-2 text-sm leading-relaxed text-slate-700">This worksheet does not submit an application, determine eligibility, guarantee funding, replace legal, financial, or tax advice, or preserve a deadline. Avoid Social Security numbers, account numbers, medical record numbers, income details, and other highly sensitive information.</p></div>
            <div className="no-print flex flex-wrap gap-2"><button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800"><Printer className="h-4 w-4" /> Print checklist</button><button type="button" onClick={() => setCompleted([])} className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-emerald-50"><RotateCcw className="h-4 w-4" /> Clear checks</button></div>
          </div>
        </div>
        <section className="print-card rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Before the meeting</h2><p className="mt-1 text-sm text-slate-600">{completed.length} of {checklist.length} steps marked complete</p></div><span className="no-print rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-800">{progress}% prepared</span></div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">{checklist.map((item) => { const done = completed.includes(item.id); return <button type="button" key={item.id} onClick={() => toggle(item.id)} className={`flex items-start gap-3 rounded-xl border p-4 text-left ${done ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-white"}`}><span className="mt-0.5 text-emerald-700">{done ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}</span><span className="text-sm leading-relaxed text-slate-700">{item.label}</span></button>; })}</div>
        </section>
        <section className="print-card grid gap-5 lg:grid-cols-2"><div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Questions to take with you</h2><div className="mt-4 space-y-3 text-sm text-slate-700"><p>• What is the current application, request, or review process?</p><p>• Which documents are required, and what is the deadline?</p><p>• Is there a waitlist, update requirement, or different review level?</p><p>• Who can confirm the next step in writing?</p></div></div><div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6"><div className="flex gap-3"><ShieldCheck className="h-6 w-6 shrink-0 text-emerald-700" /><div><h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>If you receive a denial or adverse notice</h2><p className="mt-2 text-sm leading-relaxed text-slate-700">Read the notice and its deadline first. The Benefits Appeal-Readiness Toolkit can help organize records, questions, and next actions; it does not file an appeal for you.</p></div></div></div></section>
        <section className="print-card rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>My meeting notes</h2><div className="mt-4 grid gap-4 text-sm text-slate-700"><p><strong className="text-slate-900">Meeting date and contact:</strong> ________________________________________________</p><p><strong className="text-slate-900">My funding question:</strong> __________________________________________________</p><p><strong className="text-slate-900">Documents or next steps:</strong> ______________________________________________</p><p><strong className="text-slate-900">Follow-up date:</strong> _______________________________________________________</p></div></section>
      </section>
    </main>
  </PageLayout>;
}
