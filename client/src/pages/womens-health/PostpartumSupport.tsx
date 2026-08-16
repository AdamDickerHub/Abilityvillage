import { AlertTriangle, ArrowRight, CheckCircle2, HeartHandshake, MessageCircleHeart, Phone, Printer, ShieldCheck, Users } from "lucide-react";
import { Link } from "wouter";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";

const sourceChecked = "August 16, 2026";

const careConversationQuestions = [
  "What changes have I noticed in my mood, sleep, energy, concentration, or daily routines?",
  "What support would make today safer or more manageable for me and my family?",
  "Who should I contact if my concerns become more urgent, and what should I do after hours?",
  "Can I receive the plan and follow-up instructions in a format I can use?",
];

const supportSteps = [
  "Tell a trusted person how you are doing, if it feels safe to do so.",
  "Write down your main concern and one question you want answered today.",
  "Contact a health professional, clinic, or an official support line for next-step guidance.",
  "Ask for a clear follow-up plan, including who to contact if things change.",
];

export default function PostpartumSupport() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Postpartum Support Quick-Start",
      description: "A printable general-information quick-start with official U.S. postpartum support routes, crisis direction, and care-conversation prompts.",
      mainEntityOfPage: "https://abilityvillage.com/womens-health/postpartum-support",
      dateModified: "2026-08-16",
      isAccessibleForFree: true,
      about: ["Postpartum support", "Maternal mental health", "Family support"],
      publisher: { "@type": "Organization", name: "Ability Village", url: "https://abilityvillage.com" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        { "@type": "Question", name: "What should I do if I need immediate help?", acceptedAnswer: { "@type": "Answer", text: "If there is immediate danger, call 911 or local emergency services. In the United States, call or text 988 for suicide and crisis support." } },
        { "@type": "Question", name: "What is the National Maternal Mental Health Hotline?", acceptedAnswer: { "@type": "Answer", text: "The U.S. National Maternal Mental Health Hotline can be reached by call or text at 1-833-TLC-MAMA (1-833-852-6262). HRSA states that it is free, confidential, available 24/7, and available in English and Spanish." } },
        { "@type": "Question", name: "Can partners and family members seek postpartum support information?", acceptedAnswer: { "@type": "Answer", text: "Yes. HRSA states that partners and family members of pregnant and postpartum people are encouraged to contact the National Maternal Mental Health Hotline." } },
      ],
    },
  ];

  return (
    <>
      <SEO
        title="Postpartum Support Quick-Start"
        description="Printable general-information guide to official U.S. postpartum support, crisis routes, and questions for a care conversation."
        url="/womens-health/postpartum-support"
        type="article"
        keywords="postpartum support, maternal mental health hotline, postpartum resources, family support, pregnancy support"
        breadcrumbs={[{ name: "Community", url: "/community" }, { name: "Women’s Health", url: "/womens-health" }, { name: "Postpartum Support", url: "/womens-health/postpartum-support" }]}
        jsonLd={jsonLd}
      />
      <style>{`@media print { header, footer, main > section:first-child, .postpartum-actions, .fixed { display: none !important; } main { padding-top: 0 !important; } .postpartum-card { break-inside: avoid; } }`}</style>
      <PageLayout
        section="community"
        title="Postpartum Support Quick-Start"
        subtitle="A printable starting point for postpartum people, partners, and families looking for official support routes and a focused care conversation."
        badge="General information · Printable"
        heroColor="oklch(0.58 0.15 345)"
        accentColor="oklch(0.58 0.15 345)"
        breadcrumb={[{ label: "Women’s Health", href: "/womens-health" }, { label: "Postpartum Support", href: "/womens-health/postpartum-support" }]}
      >
        <main className="container max-w-5xl space-y-6 py-10 md:py-14">
          <section className="postpartum-card rounded-3xl border border-rose-200 bg-rose-50 p-6 shadow-sm">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex max-w-3xl gap-3">
                <HeartHandshake className="mt-0.5 h-7 w-7 shrink-0 text-rose-800" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-rose-800">Start with support, not a diagnosis</p>
                  <h2 className="mt-1 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>You deserve support and a clear next step.</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">This resource offers general information and official U.S. support routes. It cannot tell you what you are experiencing, diagnose a condition, or replace care from a qualified professional.</p>
                </div>
              </div>
              <button type="button" onClick={() => window.print()} className="postpartum-actions inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-rose-800 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-rose-900"><Printer className="h-4 w-4" /> Print this guide</button>
            </div>
          </section>

          <section className="postpartum-card rounded-3xl border border-red-200 bg-red-50 p-6" aria-labelledby="urgent-help-title">
            <div className="flex gap-3">
              <AlertTriangle className="mt-0.5 h-7 w-7 shrink-0 text-red-800" aria-hidden="true" />
              <div>
                <h2 id="urgent-help-title" className="text-2xl font-bold text-red-950" style={{ fontFamily: "'Playfair Display', serif" }}>If safety cannot wait</h2>
                <p className="mt-2 text-sm leading-relaxed text-red-950">For immediate danger or a medical emergency, call 911 or local emergency services. In the United States, call or text <a className="font-bold underline" href="https://988lifeline.org/" target="_blank" rel="noreferrer">988</a> for suicide and crisis support. If you are outside the United States, use your local emergency or crisis service.</p>
              </div>
            </div>
          </section>

          <section className="postpartum-card rounded-3xl border border-teal-200 bg-teal-50 p-6" aria-labelledby="maternal-hotline-title">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex max-w-3xl gap-3">
                <Phone className="mt-0.5 h-7 w-7 shrink-0 text-teal-800" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Official U.S. support</p>
                  <h2 id="maternal-hotline-title" className="mt-1 text-2xl font-bold text-teal-950" style={{ fontFamily: "'Playfair Display', serif" }}>National Maternal Mental Health Hotline</h2>
                  <p className="mt-2 text-sm leading-relaxed text-teal-950">Call or text <strong>1-833-TLC-MAMA (1-833-852-6262)</strong>. HRSA states this line is free, confidential, available 24/7, and available in English and Spanish. Partners and family members may also contact it for support information.</p>
                </div>
              </div>
              <a href="https://mchb.hrsa.gov/programs-impact/national-maternal-mental-health-hotline" target="_blank" rel="noreferrer" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-teal-900">Visit the official hotline <ArrowRight className="h-4 w-4" /></a>
            </div>
          </section>

          <section className="postpartum-card grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2"><MessageCircleHeart className="h-5 w-5 text-rose-800" aria-hidden="true" /><h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Questions for a care conversation</h2></div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Bring only what feels useful. You do not need to explain everything perfectly to ask for help.</p>
              <ul className="mt-4 space-y-3">{careConversationQuestions.map(question => <li key={question} className="flex gap-2 text-sm leading-relaxed text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-800" aria-hidden="true" />{question}</li>)}</ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2"><Users className="h-5 w-5 text-teal-800" aria-hidden="true" /><h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>A small support plan</h2></div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Choose the next step that feels most manageable. Support can include health professionals, trusted people, and peer resources.</p>
              <ul className="mt-4 space-y-3">{supportSteps.map(step => <li key={step} className="flex gap-2 text-sm leading-relaxed text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-800" aria-hidden="true" />{step}</li>)}</ul>
            </div>
          </section>

          <section className="postpartum-card rounded-3xl border border-indigo-200 bg-indigo-50 p-6" aria-labelledby="more-support-title">
            <div className="flex gap-3"><ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-indigo-800" aria-hidden="true" /><div><h2 id="more-support-title" className="text-2xl font-bold text-indigo-950" style={{ fontFamily: "'Playfair Display', serif" }}>More official support routes</h2><p className="mt-2 text-sm leading-relaxed text-indigo-950">Postpartum Support International offers a HelpLine, peer support, support navigators, and a provider directory. It is an additional option for finding support; use emergency services or 988 if safety is at risk.</p><div className="mt-4 flex flex-wrap gap-3"><a href="https://postpartum.net/get-help/" target="_blank" rel="noreferrer" className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-indigo-800 shadow-sm ring-1 ring-indigo-200 hover:bg-indigo-100">Postpartum Support International</a><Link href="/tools/appointment-preparation" className="rounded-xl bg-indigo-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-900">Prepare for an appointment</Link></div></div></div>
          </section>

          <section className="postpartum-card rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-600">
            <p><strong className="text-slate-900">Official sources checked {sourceChecked}:</strong> U.S. Health Resources and Services Administration, U.S. Office on Women’s Health, Centers for Disease Control and Prevention, and Postpartum Support International. Check official sources directly before relying on a phone number, availability, or local service.</p>
          </section>
        </main>
      </PageLayout>
    </>
  );
}
