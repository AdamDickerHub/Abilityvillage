import { Link } from "wouter";
import {
  AlertTriangle,
  ArrowRight,
  Baby,
  CheckCircle2,
  HeartHandshake,
  HeartPulse,
  Phone,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";

const ACCENT = "oklch(0.58 0.15 345)";

const warningSigns = [
  "Heavy bleeding, passing large clots, or discharge with a bad smell after birth.",
  "Trouble breathing, chest pain, a fast or pounding heart, or fainting.",
  "A severe headache that will not go away, vision changes, or sudden severe swelling of the hands or face.",
  "A fever of 100.4°F (38°C) or higher, severe belly pain, or severe swelling, redness, or pain in an arm or leg.",
  "Thoughts of harming yourself or your baby, or feeling disconnected from reality, confused, extremely energized, or frightened by things others do not see or hear.",
];

const firstWeekSteps = [
  ["Save three support contacts", "Add your maternity-care contact or after-hours line, your baby’s clinician, and one person who can help with a practical task."],
  ["Make the next call smaller", "Write down one change, one question, and the best way to contact your care team. Ask for an interpreter, communication accommodation, extra time, or a support person if that would help."],
  ["Share the warning-sign plan", "Tell a trusted person which changes mean call the clinician, seek urgent care, or call 911. You do not have to decide alone whether something is serious."],
];

const supportCards = [
  {
    id: "recovery",
    title: "Body recovery and follow-up",
    eyebrow: "Recovery is not one-size-fits-all",
    text: "Pain, bleeding, incision questions, pelvic-floor concerns, sleep loss, chronic conditions, disability access, and medication questions deserve a clear response from your care team. This guide cannot tell you what is normal for your body—contact a clinician when something concerns you.",
    points: [
      "Before discharge or at follow-up, ask who to call after hours and which symptoms should mean same-day care, urgent care, or emergency care.",
      "Ask for accessible equipment, transfer support, communication access, written instructions, sensory adjustments, or an extra appointment if those supports make care safer.",
      "If birth, NICU care, disability barriers, or a previous medical experience felt traumatic, say so. You can ask for a slower explanation, choices in how information is shared, and mental-health support.",
    ],
  },
  {
    id: "feeding",
    title: "Feeding support without pressure",
    eyebrow: "Breastfeeding, pumping, bottle feeding, or a combination",
    text: "There is no single right feeding path. If feeding hurts, a baby may not be feeding well, or the plan is not sustainable for your body or family, ask a pediatrician, lactation professional, or other qualified clinician for individualized help.",
    points: [
      "A comfortable latch should not pinch or cause ongoing pain; try a different position or ask a qualified lactation professional for support.",
      "Prepare a feeding setup that reduces strain: bring water, a phone, and needed supplies within reach, and ask for positioning adaptations if pain, fatigue, limited reach, or disability affects feeding.",
      "Talk with a clinician or pharmacist before starting, stopping, or changing medication while breastfeeding or pumping.",
    ],
  },
  {
    id: "newborn-safety",
    title: "Newborn safety and sleep",
    eyebrow: "Keep the basics clear when you are exhausted",
    text: "For every nap and every night, place an infant on their back on a firm, flat, safety-approved sleep surface with a fitted sheet. Keep the baby’s sleep area in the room where you sleep, but keep soft bedding, pillows, bumpers, and toys out of that sleep space.",
    points: [
      "A crib, bassinet, or portable play yard with a firm, flat surface is safer than an inclined surface, couch, adult bed, swing, or car seat for routine sleep.",
      "If a baby’s crying feels overwhelming, place the baby safely in the crib or bassinet and take a brief reset. Call a trusted person, the baby’s clinician, or a support line before you feel out of control.",
      "Use the baby’s clinician for individual questions about fever, feeding, jaundice, weight gain, breathing, sleep, and development rather than relying on generalized timelines online.",
    ],
  },
];

const officialSources = [
  { label: "CDC: Urgent Maternal Warning Signs", href: "https://www.cdc.gov/hearher/maternal-warning-signs/index.html" },
  { label: "HRSA: National Maternal Mental Health Hotline", href: "https://mchb.hrsa.gov/programs-impact/national-maternal-mental-health-hotline" },
  { label: "Postpartum Support International: PSI HelpLine", href: "https://postpartum.net/get-help/psi-helpline/" },
  { label: "NIMH: Perinatal Depression", href: "https://www.nimh.nih.gov/health/publications/perinatal-depression" },
  { label: "CDC: Sleep Safely", href: "https://www.cdc.gov/sudden-infant-death/sleep-safely/index.html" },
  { label: "Office on Women’s Health: Getting a Good Latch", href: "https://womenshealth.gov/breastfeeding/learning-breastfeed/getting-good-latch" },
];

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="max-w-3xl"><p className="text-xs font-extrabold uppercase tracking-[0.16em]" style={{ color: ACCENT }}>{eyebrow}</p><h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2>{description && <p className="mt-3 text-base leading-relaxed text-slate-700">{description}</p>}</div>;
}

export default function PostpartumSupport() {
  return <>
    <SEO
      title="Postpartum & New Family Support Guide"
      description="A practical, source-linked postpartum support guide covering urgent maternal warning signs, maternal mental health, recovery, feeding, newborn sleep safety, and family support."
      url="/womens-health/postpartum"
      keywords="postpartum support, maternal warning signs, postpartum mental health, Postpartum Support International, PSI HelpLine, newborn safe sleep, breastfeeding support, postpartum disability access"
      breadcrumbs={[{ name: "Women’s Health Resource Hub", url: "https://abilityvillage.com/womens-health" }, { name: "Postpartum & New Family Support", url: "https://abilityvillage.com/womens-health/postpartum" }]}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Postpartum & New Family Support Guide",
        description: "A source-linked Ability Village guide for postpartum recovery, mental health, newborn safety, and family support.",
        url: "https://abilityvillage.com/womens-health/postpartum",
        dateModified: "2026-10-07",
        author: { "@type": "Organization", name: "Ability Village", url: "https://abilityvillage.com" },
        publisher: { "@type": "Organization", name: "Ability Village", url: "https://abilityvillage.com" },
      }}
    />
    <PageLayout
      title="Postpartum & New Family Support"
      subtitle="A practical starting point for the days and months after birth: urgent care, mental-health support, recovery questions, feeding, newborn safety, and the help a family needs next."
      badge="Women’s Health support guide"
      section="community"
      heroColor={ACCENT}
      accentColor={ACCENT}
      hubTableOfContents={[]}
      breadcrumb={[{ label: "Women’s Health Resource Hub", href: "/womens-health" }]}
    >
      <article className="container max-w-6xl py-10 md:py-14">
        <section className="rounded-3xl border border-rose-200 bg-rose-50 p-6 md:p-8" aria-labelledby="postpartum-urgent-heading">
          <div className="flex gap-4"><ShieldAlert className="mt-1 h-7 w-7 shrink-0 text-rose-700" aria-hidden="true" /><div><p className="text-xs font-extrabold uppercase tracking-[0.15em] text-rose-800">Start with safety</p><h2 id="postpartum-urgent-heading" className="mt-2 text-3xl font-bold text-rose-950" style={{ fontFamily: "'Playfair Display', serif" }}>For immediate danger or a medical emergency, call 911 or go to the nearest emergency department.</h2><p className="mt-3 max-w-4xl text-sm leading-relaxed text-rose-950/90">Urgent maternal warning signs can happen during pregnancy and in the year after delivery. If something feels seriously wrong, seek care now and say that you are pregnant or gave birth within the last year.</p><div className="mt-5 flex flex-wrap gap-3"><a href="tel:911" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-rose-700 px-4 py-3 text-sm font-extrabold text-white hover:bg-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-800 focus:ring-offset-2"><Phone className="h-4 w-4" />Call 911</a><a href="tel:988" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-rose-300 bg-white px-4 py-3 text-sm font-extrabold text-rose-900 hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-800 focus:ring-offset-2"><HeartPulse className="h-4 w-4" />Call or text 988</a><a href="tel:18338526262" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-rose-300 bg-white px-4 py-3 text-sm font-extrabold text-rose-900 hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-800 focus:ring-offset-2"><HeartHandshake className="h-4 w-4" />1-833-TLC-MAMA</a></div></div></div>
        </section>

        <aside className="print:hidden mt-5 flex flex-col gap-4 rounded-2xl border border-violet-100 bg-violet-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="text-sm font-bold text-violet-950">Keep urgent options and care-team contacts close.</p><p className="mt-1 text-sm leading-relaxed text-violet-900">Use the one-page printable checklist to note support contacts, practical next steps, and a question for your care team.</p></div>
          <Link href="/womens-health/postpartum-checklist" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-800 px-4 py-3 text-sm font-bold text-white hover:bg-violet-900 focus:outline-none focus:ring-2 focus:ring-violet-800 focus:ring-offset-2">Open printable checklist <ArrowRight className="h-4 w-4" /></Link>
        </aside>

        <section id="warning-signs" className="scroll-mt-28 py-12">
          <SectionHeading eyebrow="Know the signs" title="Do not wait on urgent maternal warning signs" description="This is not a complete symptom list. If a change feels severe, sudden, or unlike your usual recovery, contact urgent care, emergency services, or your maternity-care team. The CDC’s complete list is linked below." />
          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{warningSigns.map((item) => <article key={item} className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm"><AlertTriangle className="h-5 w-5 text-rose-700" aria-hidden="true" /><p className="mt-3 text-sm leading-relaxed text-slate-800">{item}</p></article>)}</div>
          <a href="https://www.cdc.gov/hearher/maternal-warning-signs/index.html" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-rose-800 underline decoration-rose-300 underline-offset-4 hover:text-rose-950">Read CDC’s complete urgent maternal warning-sign guide <ArrowRight className="h-4 w-4" /></a>
        </section>

        <section id="mental-health" className="scroll-mt-28 border-y border-violet-100 bg-violet-50 py-12">
          <div className="container max-w-6xl px-0"><div className="grid gap-6 lg:grid-cols-[1.15fr_.85fr]"><div><SectionHeading eyebrow="Mental health is health" title="Support can start with one conversation" description="The “baby blues” are short-lived mood changes in the first two weeks after birth. Persistent or worsening sadness, anxiety, panic, hopelessness, guilt, exhaustion, difficulty functioning, trouble bonding, or thoughts of harm deserve clinical support. Postpartum psychosis is an emergency: call 911 or go to the nearest emergency department." /><div className="mt-7 grid gap-4 sm:grid-cols-3">{firstWeekSteps.map(([title, text], index) => <article key={title} className="rounded-2xl border border-violet-100 bg-white p-5"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-800 text-sm font-extrabold text-white">{index + 1}</span><h3 className="mt-4 font-bold text-slate-950">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">{text}</p></article>)}</div></div><aside className="rounded-3xl bg-slate-950 p-6 text-white"><Users className="h-7 w-7 text-violet-200" aria-hidden="true" /><h3 className="mt-4 text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>The Maternal Mental Health Hotline is for families, too</h3><p className="mt-3 text-sm leading-relaxed text-slate-200">Call, text, or chat with a trained counselor at <strong>1-833-TLC-MAMA</strong> (1-833-852-6262). It is free, confidential, and available 24/7 in English and Spanish; relay and interpreter services are available. Partners and family members are welcome to reach out.</p><a href="https://mchb.hrsa.gov/programs-impact/national-maternal-mental-health-hotline" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-violet-200 underline underline-offset-4 hover:text-white">About the hotline <ArrowRight className="h-4 w-4" /></a></aside></div></div>
        </section>

        <section id="psi-support" className="scroll-mt-28 border-y border-teal-100 bg-teal-50 py-12">
          <div className="container max-w-6xl px-0"><div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]"><div><SectionHeading eyebrow="Postpartum Support International" title="A non-emergency route to postpartum information, support, and local referrals" description="PSI’s HelpLine connects people with information, encouragement, and resources near them. It is helpful when you want support navigating postpartum mental-health concerns, but it does not handle emergencies." /><p className="mt-5 max-w-3xl text-sm leading-relaxed text-teal-950">For immediate danger, a medical emergency, thoughts of harm, or loss of touch with reality, call 911 or go to the nearest emergency department. For emotional crisis support in the U.S., call or text 988. For free, confidential maternal mental-health support in the U.S., call or text 1-833-TLC-MAMA.</p></div><aside className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-teal-100"><HeartHandshake className="h-7 w-7 text-teal-800" aria-hidden="true" /><h3 className="mt-4 text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Contact the PSI HelpLine</h3><ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700"><li><strong>Call:</strong> 1-800-944-4773 (4PPD) — press <strong>1</strong> En Español or <strong>2</strong> English.</li><li><strong>Text in English:</strong> “Help” to 800-944-4773.</li><li><strong>Texto en Español:</strong> 971-203-7773.</li><li>PSI returns calls and texts every day within business hours, 8 a.m.–11 p.m. ET.</li></ul><div className="mt-5 flex flex-wrap gap-3"><a href="tel:18009444773" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal-800 px-4 py-3 text-sm font-bold text-white hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-800 focus:ring-offset-2"><Phone className="h-4 w-4" />Call PSI</a><a href="sms:8009444773?body=Help" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-teal-300 bg-white px-4 py-3 text-sm font-bold text-teal-900 hover:bg-teal-100 focus:outline-none focus:ring-2 focus:ring-teal-800 focus:ring-offset-2">Text Help in English</a><a href="https://postpartum.net/get-help/psi-helpline/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-teal-900 underline underline-offset-4 hover:text-teal-950">PSI HelpLine details <ArrowRight className="h-4 w-4" /></a></div></aside></div></div>
        </section>

        <section id="care-after-birth" className="scroll-mt-28 py-12">
          <SectionHeading eyebrow="A family-centered pathway" title="Care after birth: recovery, feeding, and newborn safety" description="Choose the section that matches today’s question. General guidance cannot replace care from the clinician who knows you or your baby." />
          <div className="mt-7 grid gap-5 lg:grid-cols-3">{supportCards.map((card) => <article id={card.id} key={card.id} className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"><Baby className="h-6 w-6" style={{ color: ACCENT }} aria-hidden="true" /><p className="mt-4 text-xs font-extrabold uppercase tracking-[0.15em]" style={{ color: ACCENT }}>{card.eyebrow}</p><h3 className="mt-2 text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{card.title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-700">{card.text}</p><ul className="mt-5 space-y-3">{card.points.map((point) => <li key={point} className="flex gap-2 text-sm leading-relaxed text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />{point}</li>)}</ul></article>)}</div>
        </section>

        <section id="family-support" className="scroll-mt-28 rounded-3xl border border-indigo-100 bg-indigo-50 p-6 md:p-8">
          <div className="grid gap-7 lg:grid-cols-[1.1fr_.9fr]"><div><SectionHeading eyebrow="No one has to carry this alone" title="Bring partners, family, disability supports, and practical needs into the plan" description="Postpartum support may include rest, food, appointments, infant care, transportation, communication access, adaptive equipment, peer connection, grief support, NICU support, or help returning to work. Name the help you need rather than expecting others to guess." /><div className="mt-6 rounded-2xl border border-indigo-100 bg-white p-5"><Sparkles className="h-5 w-5 text-indigo-800" aria-hidden="true" /><h3 className="mt-3 text-lg font-bold text-indigo-950">A simple way to ask</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">“I am recovering and need help with ____. Could you take ____, bring ____, sit with me while I call ____, or help me get to ____?”</p></div></div><div className="rounded-2xl bg-white p-6 shadow-sm"><h3 className="text-xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Keep these questions visible</h3><ul className="mt-4 space-y-3">{["Who can help tonight if I need rest, food, transport, or a calm second person?", "What access support would make my appointment, feeding setup, or recovery safer?", "What should my partner or family watch for, and when should they call for help?", "Which work, leave, benefits, child-care, NICU, or grief-support question needs a qualified local answer next?"].map((question) => <li key={question} className="flex gap-2 text-sm leading-relaxed text-slate-700"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-700" />{question}</li>)}</ul><Link href="/caregivers" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-indigo-800 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-950">Explore caregiver support <ArrowRight className="h-4 w-4" /></Link></div></div>
        </section>

        <section id="sources" className="scroll-mt-28 py-12">
          <SectionHeading eyebrow="Check current primary guidance" title="Official starting points" description="Medical, infant-care, benefits, and local service guidance can change. Use these primary sources and your own care team for the current information that applies to your family." />
          <div className="mt-7 grid gap-3 md:grid-cols-2">{officialSources.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 text-sm font-bold text-slate-900 shadow-sm transition hover:border-violet-300 hover:bg-violet-50"><span>{source.label}</span><ArrowRight className="h-4 w-4 shrink-0 text-violet-800 transition-transform group-hover:translate-x-0.5" /></a>)}</div>
          <p className="mt-8 text-xs leading-relaxed text-slate-500">This guide is for general education and support navigation. It does not replace medical advice, mental-health care, emergency direction, or the individualized care of a qualified professional.</p>
        </section>
      </article>
    </PageLayout>
  </>;
}
