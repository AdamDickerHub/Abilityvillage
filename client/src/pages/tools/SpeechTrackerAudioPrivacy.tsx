import { Link } from "wouter";
import { CheckCircle2, ChevronRight, Clock3, FileAudio, LockKeyhole, ShieldCheck, Trash2, UsersRound } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const quickFacts = [
  { icon: UsersRound, title: "Consent comes first", text: "Record only with the person’s permission when they can give it, or when you have the authority to consent for them." },
  { icon: FileAudio, title: "Audio is optional", text: "Speech, AAC, signs, pictures, gestures, and caregiver observations can all be tracked without an audio recording." },
  { icon: Trash2, title: "You can remove records", text: "A primary or editing caregiver can remove a recording and its in-tool analysis from Recordings History." },
  { icon: Clock3, title: "No hidden auto-expiry", text: "Recordings remain available in the tracker until an eligible caregiver removes them; there is not a fixed automatic deletion timer today." },
];

const faq = [
  {
    question: "What information is kept when I upload audio?",
    answer: "The tracker keeps the audio-recording reference, the exact transcription, and the in-tool analysis connected to the supported person and session. The analysis is designed to work with the spoken attempt; it is not a diagnosis and does not replace an SLP’s evaluation.",
  },
  {
    question: "Where are recordings stored?",
    answer: "Audio is stored through the tracker’s secure file-storage service after consent. The tracker stores the related record and analysis so eligible caregivers can review the result in Recordings History. Do not upload audio you are not allowed to record or share.",
  },
  {
    question: "How long are audio records retained?",
    answer: "There is currently no automatic fixed retention window. A recording stays available in the Speech Progress Tracker until a primary or editing caregiver removes it. This gives families control over when a record remains useful for appointments or ongoing observation.",
  },
  {
    question: "What happens when I remove a recording?",
    answer: "Removing a recording deletes its tracker record and in-tool analysis, so the audio and analysis are no longer available through the Speech Progress Tracker. Remove a record when it is no longer needed or if permission changes. If you need help with a privacy request, contact info@abilityvillage.com.",
  },
  {
    question: "Who can remove an audio record?",
    answer: "The primary caregiver who owns the profile and an editing caregiver can remove a recording. Read-only and professional collaborators do not have the same removal control. Review caregiver access regularly and revoke access that is no longer appropriate.",
  },
  {
    question: "What does sharing with an SLP or support team do?",
    answer: "Shared tracker views are read-only, time-limited, and can be revoked by the caregiver. Before sharing, review the profile and progress information that will be visible, use the shortest practical sharing period, and revoke a link when the collaboration ends.",
  },
  {
    question: "Can AAC and other communication be tracked without audio?",
    answer: "Yes. This tool is not only for spoken words. AAC selections, signs, picture messages, gestures, and meaningful communication attempts can be documented without uploading any audio. Choose the method that respects the person’s preferences and communication style.",
  },
];

export default function SpeechTrackerAudioPrivacy() {
  return (
    <>
      <SEO title="Audio Records & Privacy — Speech Progress Tracker" description="Understand consent, storage, removal, retention, and sharing choices for Speech Progress Tracker audio records." url="/tools/speech-progress-tracker/audio-privacy" />
      <div className="min-h-screen bg-stone-50">
        <Header />
        <main className="pt-[88px]">
          <section className="border-b border-teal-950/15 bg-gradient-to-br from-teal-950 via-teal-800 to-teal-700 py-16 text-white">
            <div className="container max-w-4xl">
              <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-teal-100"><Link href="/tools/speech-progress-tracker" className="hover:text-white">Speech Progress Tracker</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><span>Audio Records & Privacy</span></nav>
              <div className="flex max-w-3xl items-start gap-5"><div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15"><LockKeyhole className="h-7 w-7" aria-hidden="true" /></div><div><p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-100">Caregiver guide</p><h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>Audio records & privacy choices</h1><p className="mt-4 text-lg leading-relaxed text-teal-50">Plain-language information about consent, optional audio, access, removal, retention, and sharing in the Speech Progress Tracker.</p></div></div>
            </div>
          </section>

          <section className="py-12">
            <div className="container max-w-4xl">
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-950"><h2 className="font-bold">The most important choice is the person’s dignity.</h2><p className="mt-1 text-sm leading-relaxed">Pause or do not record if the person is uncomfortable, declines, or cannot meaningfully participate in that moment. You can still document observations without audio. This tool supports caregiver notes; it does not replace clinical judgment or informed consent requirements.</p></div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">{quickFacts.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"><Icon className="h-6 w-6 text-teal-700" aria-hidden="true" /><h2 className="mt-3 font-bold text-slate-900">{title}</h2><p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p></article>)}</div>
            </div>
          </section>

          <section className="bg-white py-14">
            <div className="container max-w-4xl">
              <div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-800">Before you record</p><h2 className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>A simple, consent-first checklist</h2></div>
              <ol className="mt-8 grid gap-4 md:grid-cols-2">{[
                "Ask whether recording feels okay. Use the person’s communication method and give them space to say no, pause, or change their mind.",
                "Confirm that the moment is useful. Do not record simply to create data; a short caregiver observation may be enough.",
                "Upload only the necessary clip. Avoid unrelated conversation, other people’s private information, and background audio whenever possible.",
                "Review access and sharing. Decide who needs a read-only summary, how long they need it, and when you will revoke it.",
              ].map((step, index) => <li key={step} className="flex gap-4 rounded-xl border border-stone-200 p-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-700 text-sm font-bold text-white">{index + 1}</span><p className="pt-1 text-sm leading-relaxed text-slate-700">{step}</p></li>)}</ol>
            </div>
          </section>

          <section className="py-14">
            <div className="container max-w-4xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-800">Questions families ask</p><h2 className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Audio-record privacy FAQ</h2>
              <div className="mt-7 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">{faq.map(({ question, answer }) => <details key={question} className="group p-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900"><span>{question}</span><ChevronRight className="h-5 w-5 shrink-0 text-teal-700 transition-transform group-open:rotate-90" aria-hidden="true" /></summary><p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">{answer}</p></details>)}</div>
              <div className="mt-8 flex flex-wrap gap-3 print:hidden"><Link href="/tools/speech-progress-tracker" className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white"><FileAudio className="h-4 w-4" /> Return to Speech Progress Tracker</Link><Link href="/tools/speech-progress-tracker/consent-acknowledgment" className="inline-flex items-center gap-2 rounded-xl border border-teal-700 px-4 py-2.5 text-sm font-semibold text-teal-800"><CheckCircle2 className="h-4 w-4" /> Print optional consent acknowledgment</Link><button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl border border-teal-700 px-4 py-2.5 text-sm font-semibold text-teal-800"><ShieldCheck className="h-4 w-4" /> Print this guide</button></div>
            </div>
          </section>

          <section className="border-t border-stone-200 bg-stone-100 py-10"><div className="container max-w-4xl"><p className="text-sm leading-relaxed text-slate-600"><strong className="text-slate-900">Need help with a privacy question?</strong> Contact <a className="font-semibold text-teal-800 underline underline-offset-2" href="mailto:info@abilityvillage.com">info@abilityvillage.com</a>. Do not include a recording or personally sensitive details in a general support email.</p></div></section>
        </main>
        <Footer />
      </div>
    </>
  );
}
