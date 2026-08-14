import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, CheckCircle2, FileSignature, Printer, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

export default function SpeechTrackerConsentAcknowledgment() {
  const [personName, setPersonName] = useState("");
  const [caregiverName, setCaregiverName] = useState("");
  const [relationship, setRelationship] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [participation, setParticipation] = useState<"yes" | "not-now" | "not-applicable">("yes");
  const [acknowledged, setAcknowledged] = useState(false);

  return (
    <>
      <SEO title="Printable Recording Consent Acknowledgment" description="Optional printable acknowledgment for Speech Progress Tracker audio recordings." url="/tools/speech-progress-tracker/consent-acknowledgment" noindex />
      <div className="min-h-screen bg-stone-50">
        <Header />
        <main className="pt-[88px] pb-12 print:pt-0 print:pb-0">
          <div className="mx-auto max-w-3xl px-4 print:max-w-none print:px-0">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
              <Link href="/tools/speech-progress-tracker/audio-privacy" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:underline"><ArrowLeft className="h-4 w-4" /> Back to audio privacy guide</Link>
              <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"><Printer className="h-4 w-4" /> Print acknowledgment</button>
            </div>

            <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm print:rounded-none print:border-0 print:p-0 print:shadow-none">
              <header className="border-b border-stone-200 pb-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">Ability Village · Speech Progress Tracker</p>
                <div className="mt-2 flex items-start gap-3"><div className="rounded-xl bg-teal-50 p-2 text-teal-800"><FileSignature className="h-6 w-6" /></div><div><h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Optional recording consent acknowledgment</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">Use this printable page only if it is helpful for your family, care team, or personal records. It is not a requirement to use the Speech Progress Tracker, and it is not saved to Ability Village.</p></div></div>
              </header>

              <section className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950"><strong>This is not legal advice or a substitute for your local consent requirements.</strong> Follow any rules that apply to your family, school, clinic, or service. Do not record if the person is uncomfortable, says no, or needs a pause. Speech, AAC, signs, gestures, pictures, and caregiver observations can be tracked without audio.</section>

              <section className="mt-8" aria-labelledby="acknowledgment-details"><h2 id="acknowledgment-details" className="text-xl font-bold text-slate-900">Acknowledgment details</h2><div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="block text-sm font-semibold text-slate-800">Person being supported<input value={personName} onChange={event => setPersonName(event.target.value)} className="mt-1.5 w-full rounded-lg border border-stone-300 px-3 py-2 font-normal text-slate-900" placeholder="Optional name" /></label><label className="block text-sm font-semibold text-slate-800">Caregiver / authorized adult<input value={caregiverName} onChange={event => setCaregiverName(event.target.value)} className="mt-1.5 w-full rounded-lg border border-stone-300 px-3 py-2 font-normal text-slate-900" placeholder="Optional name" /></label><label className="block text-sm font-semibold text-slate-800">Relationship or role<input value={relationship} onChange={event => setRelationship(event.target.value)} className="mt-1.5 w-full rounded-lg border border-stone-300 px-3 py-2 font-normal text-slate-900" placeholder="For example: parent or legal guardian" /></label><label className="block text-sm font-semibold text-slate-800">Date<input type="date" value={date} onChange={event => setDate(event.target.value)} className="mt-1.5 w-full rounded-lg border border-stone-300 px-3 py-2 font-normal text-slate-900" /></label></div></section>

              <fieldset className="mt-8"><legend className="text-xl font-bold text-slate-900">Participation and permission</legend><p className="mt-1 text-sm leading-relaxed text-slate-600">Choose the statement that best reflects this recording decision today.</p><div className="mt-4 space-y-3">{[
                ["yes", "The person participated in the decision or gave permission in their own communication method."],
                ["not-now", "The person did not want to participate right now. I will not record until it is appropriate and permission is clear."],
                ["not-applicable", "The person could not provide permission, and I have the appropriate authority to make this decision in their best interest."],
              ].map(([value, label]) => <label key={value} className="flex cursor-pointer items-start gap-3 rounded-xl border border-stone-200 p-4"><input type="radio" name="participation" value={value} checked={participation === value} onChange={() => setParticipation(value as typeof participation)} className="mt-1 h-4 w-4 accent-teal-700" /><span className="text-sm leading-relaxed text-slate-700">{label}</span></label>)}</div></fieldset>

              <label className="mt-8 flex cursor-pointer items-start gap-3 rounded-xl border border-teal-200 bg-teal-50 p-4 print:border-slate-300 print:bg-white"><input type="checkbox" checked={acknowledged} onChange={event => setAcknowledged(event.target.checked)} className="mt-1 h-4 w-4 accent-teal-700" /><span className="text-sm leading-relaxed text-teal-950"><strong>I acknowledge that audio is optional.</strong> If I choose to record, I will use only the necessary clip, respect a request to pause or stop, review sharing carefully, and remove a recording from Recordings History when it is no longer needed.</span></label>

              <section className="mt-8 grid gap-4 border-t border-stone-200 pt-6 sm:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Caregiver signature</p><div className="mt-8 border-b border-slate-500" /><p className="mt-1 text-xs text-slate-500">{caregiverName || "Print name and signature"}</p></div><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Date signed</p><div className="mt-8 border-b border-slate-500" /><p className="mt-1 text-xs text-slate-500">{date ? new Date(`${date}T12:00:00`).toLocaleDateString() : ""}</p></div></section>

              <footer className="mt-8 border-t border-stone-200 pt-4 text-xs leading-relaxed text-slate-500"><div className="flex items-start gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />This optional form is prepared in your browser and is not stored or transmitted by Ability Village. Keep a printed copy only where you can protect the person’s privacy.</div></footer>
            </article>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
