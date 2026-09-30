import { useState } from "react";
import { Link } from "wouter";
import {
  AlertTriangle,
  ArrowLeft,
  Baby,
  ClipboardCheck,
  HeartHandshake,
  HeartPulse,
  Phone,
  Printer,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

type ContactKey = "maternityCare" | "babyCare" | "supportPerson" | "pharmacy";

const contactFields: Array<{ key: ContactKey; label: string; hint: string }> = [
  { key: "maternityCare", label: "Maternity-care team / after-hours line", hint: "Name and number" },
  { key: "babyCare", label: "Baby’s clinician", hint: "Name and number" },
  { key: "supportPerson", label: "Trusted support person", hint: "Name and number" },
  { key: "pharmacy", label: "Pharmacy or local care contact", hint: "Name and number" },
];

const checklistItems = [
  "Save 911, 988, and 1-833-TLC-MAMA in my phone.",
  "Write down who to call for me after hours and who to call for my baby.",
  "Tell one trusted person which warning signs mean I need help right away.",
  "Ask for written instructions, an interpreter, access support, extra time, or a support person if that would make care safer.",
  "Keep transport, medication, feeding, and essential supplies within reach if possible.",
  "Choose one practical task someone can help with today: food, rest, laundry, a call, transport, or baby care.",
  "Write one change or question to share with a clinician at the next contact.",
  "Make a plan for a short reset if feeding, crying, pain, or exhaustion feels overwhelming.",
] as const;

export default function PostpartumSupportChecklist() {
  const [contacts, setContacts] = useState<Record<ContactKey, string>>({ maternityCare: "", babyCare: "", supportPerson: "", pharmacy: "" });
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState("");

  const updateContact = (key: ContactKey, value: string) => setContacts((current) => ({ ...current, [key]: value }));
  const reset = () => {
    setContacts({ maternityCare: "", babyCare: "", supportPerson: "", pharmacy: "" });
    setChecked({});
    setNotes("");
  };

  return <div className="min-h-screen bg-slate-50 print:bg-white">
    <SEO
      title="Postpartum Support & Emergency Contacts Checklist"
      description="A private, print-ready one-page postpartum support and emergency-contact checklist for urgent options, care-team contacts, and practical help after birth."
      url="/womens-health/postpartum-checklist"
      keywords="postpartum emergency contacts checklist, postpartum support plan, maternal warning signs, maternal mental health hotline, postpartum printable"
      breadcrumbs={[{ name: "Women’s Health Resource Hub", url: "https://abilityvillage.com/womens-health" }, { name: "Postpartum & New Family Support", url: "https://abilityvillage.com/womens-health/postpartum" }, { name: "Postpartum Checklist", url: "https://abilityvillage.com/womens-health/postpartum-checklist" }]}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: "Postpartum Support & Emergency Contacts Checklist",
        description: "A private, one-page printable checklist for urgent postpartum options, care-team contacts, and practical support.",
        url: "https://abilityvillage.com/womens-health/postpartum-checklist",
        publisher: { "@type": "Organization", name: "Ability Village", url: "https://abilityvillage.com" },
      }}
    />
    <Header />
    <main className="bg-slate-50 pb-12 pt-[104px] print:bg-white print:pb-0 print:pt-0">
      <div className="container max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link href="/womens-health/postpartum" className="inline-flex items-center gap-2 text-sm font-bold text-violet-800 underline decoration-violet-300 underline-offset-4 hover:text-violet-950 focus:outline-none focus:ring-2 focus:ring-violet-800"><ArrowLeft className="h-4 w-4" /> Back to postpartum support</Link>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-violet-800"><RotateCcw className="h-4 w-4" /> Clear this page</button>
            <button type="button" onClick={() => window.print()} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-violet-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-violet-900 focus:outline-none focus:ring-2 focus:ring-violet-800 focus:ring-offset-2"><Printer className="h-4 w-4" /> Print checklist</button>
          </div>
        </div>

        <section className="postpartum-checklist-sheet overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-sm print:max-w-none print:rounded-none print:border-0 print:shadow-none">
          <div className="checklist-sheet-heading border-b border-violet-100 bg-violet-50 px-6 py-6 md:px-8 print:bg-white print:px-0 print:py-3">
            <div className="flex items-start gap-4"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-800 text-white print:hidden"><ClipboardCheck className="h-6 w-6" /></div><div><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet-800">Ability Village · Women’s Health</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>Postpartum Support &amp; Emergency Contacts Checklist</h1><p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">A one-page place to keep urgent options, care-team contacts, and one practical next step visible. It is for planning and support navigation—not medical advice or a substitute for emergency care.</p></div></div>
          </div>

          <div className="grid gap-5 p-6 md:grid-cols-[1.1fr_.9fr] md:p-8 print:grid-cols-[1.1fr_.9fr] print:gap-4 print:p-0">
            <section className="checklist-print-card rounded-2xl border border-rose-200 bg-rose-50 p-5 print:rounded-lg print:bg-white print:p-3" aria-labelledby="urgent-options-heading">
              <div className="flex gap-3"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" aria-hidden="true" /><div><p className="text-xs font-extrabold uppercase tracking-[0.14em] text-rose-800">Keep urgent options visible</p><h2 id="urgent-options-heading" className="mt-1 text-xl font-bold text-rose-950">If something feels seriously wrong, act now.</h2></div></div>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-rose-950"><p><strong>Immediate danger, a medical emergency, or thoughts of harm:</strong> call <strong>911</strong> or go to the nearest emergency department.</p><p><strong>Emotional crisis support (U.S.):</strong> call or text <strong>988</strong>.</p><p><strong>Pregnancy or postpartum mental-health support:</strong> call or text <strong>1-833-TLC-MAMA (1-833-852-6262)</strong>, free and confidential 24/7.</p></div>
            </section>

            <section className="checklist-print-card rounded-2xl border border-indigo-100 bg-indigo-50 p-5 print:rounded-lg print:bg-white print:p-3" aria-labelledby="contact-list-heading">
              <div className="flex items-center gap-2"><Phone className="h-5 w-5 text-indigo-800" aria-hidden="true" /><h2 id="contact-list-heading" className="text-xl font-bold text-indigo-950">My key contacts</h2></div>
              <div className="mt-3 space-y-3">{contactFields.map((field) => <label key={field.key} className="block"><span className="block text-xs font-bold text-slate-800">{field.label}</span><input value={contacts[field.key]} onChange={(event) => updateContact(field.key, event.target.value)} placeholder={field.hint} className="mt-1 min-h-8 w-full border-b border-indigo-200 bg-transparent px-1 py-1 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-700 focus:outline-none print:placeholder:text-slate-300" /></label>)}</div>
            </section>

            <section className="checklist-print-card md:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 print:rounded-lg print:p-3" aria-labelledby="small-steps-heading">
              <div className="flex items-start gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-violet-800" aria-hidden="true" /><div><p className="text-xs font-extrabold uppercase tracking-[0.14em] text-violet-800">Small steps are still support</p><h2 id="small-steps-heading" className="mt-1 text-xl font-bold text-slate-950">Check what is ready today</h2></div></div>
              <div className="mt-4 grid gap-x-6 gap-y-3 md:grid-cols-2 print:grid-cols-2">{checklistItems.map((item, index) => <label key={item} className="flex cursor-pointer items-start gap-2 text-sm leading-snug text-slate-800"><input type="checkbox" checked={Boolean(checked[item])} onChange={() => setChecked((current) => ({ ...current, [item]: !current[item] }))} className="mt-0.5 h-4 w-4 shrink-0 accent-violet-800" /><span><span className="mr-1 font-bold text-violet-800">{index + 1}.</span>{item}</span></label>)}</div>
            </section>

            <section className="checklist-print-card md:col-span-2 rounded-2xl border border-amber-100 bg-amber-50 p-5 print:rounded-lg print:bg-white print:p-3" aria-labelledby="notes-heading">
              <div className="flex items-center gap-2"><Baby className="h-5 w-5 text-amber-800" aria-hidden="true" /><h2 id="notes-heading" className="text-xl font-bold text-amber-950">One change or question to share</h2></div>
              <textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="For example: A new symptom, a feeding question, an access need, or the help I need today." rows={3} className="mt-3 min-h-20 w-full resize-none rounded-xl border border-amber-200 bg-white p-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 print:min-h-16 print:border-slate-300 print:p-2" />
            </section>
          </div>

          <footer className="border-t border-slate-100 px-6 py-4 text-xs leading-relaxed text-slate-600 md:px-8 print:px-0 print:py-2"><HeartPulse className="mr-1 inline h-3.5 w-3.5 text-violet-800" aria-hidden="true" />Keep this with your care instructions. If a change feels severe, sudden, or unlike your usual recovery, contact emergency services, urgent care, or your maternity-care team. This checklist does not replace guidance from a qualified clinician.</footer>
        </section>

        <aside className="mt-6 flex items-start gap-3 rounded-2xl border border-teal-100 bg-teal-50 p-4 text-sm leading-relaxed text-teal-950 print:hidden"><HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" /><p><strong>Private by design:</strong> What you type stays only on this page until you close or reload it. It is not uploaded, saved to an account, or sent to Ability Village. Print only when you are ready, and store a printed copy securely.</p></aside>
      </div>
    </main>
    <Footer />
    <style>{`@page { size: letter; margin: 0.38in; } @media print { header, footer, .print\\:hidden, .fixed { display: none !important; } main { padding-top: 0 !important; } .postpartum-checklist-sheet { max-width: none !important; font-size: 10px; } .checklist-sheet-heading { padding: 0 0 5px !important; } .checklist-sheet-heading h1 { font-size: 21px !important; line-height: 1.05 !important; } .checklist-sheet-heading p { margin-top: 3px !important; font-size: 10px !important; line-height: 1.25 !important; } .checklist-print-card { break-inside: avoid; padding: 10px !important; } .checklist-print-card h2 { font-size: 15px !important; line-height: 1.1 !important; } .checklist-print-card p, .checklist-print-card label, .checklist-print-card span { font-size: 10px !important; line-height: 1.22 !important; } .checklist-print-card textarea { min-height: 54px !important; } input, textarea { color: #0f172a !important; } }`}</style>
  </div>;
}
