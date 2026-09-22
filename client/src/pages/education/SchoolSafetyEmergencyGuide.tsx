import { Link } from "wouter";
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ClipboardList, Download, ExternalLink, HeartHandshake, Home, Info, Megaphone, Phone, Printer, ShieldCheck, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const HUB_COLOR = "oklch(0.48 0.18 260)";
const FAMILY_PDF = "/manus-storage/Ability_Village_School_Threats_and_Emergency_Safety_Guide_Families_Students_ab7287fb.pdf";
const SUPPORT_PDF = "/manus-storage/Ability_Village_School_Threats_and_Emergency_Safety_Guide_Disabilities_Special_Needs_8f18fe73.pdf";

const safetyWords = [
  ["Hold", "Stay in the room or area while hallways remain clear."],
  ["Secure", "Go inside and lock exterior doors because a concern is outside."],
  ["Lockdown", "Secure the room, turn off lights, stay out of sight, and follow staff directions."],
  ["Evacuate", "Move to the announced location by the safest available route."],
  ["Shelter", "Use the announced strategy for the specific hazard."],
  ["Reunification", "Students are released to authorized adults through a controlled process."],
];

const familySteps = [
  ["Learn the local plan", "Ask which safety words your school actually uses, how official alerts arrive, and where the school will announce a reunification site."],
  ["Keep contacts current", "Confirm authorized pickup adults and identification expectations. Agree that no one goes to campus unless officials direct them there."],
  ["Report, do not amplify", "Tell a trusted adult, the school, or emergency services as appropriate. Preserve the original information if safe; do not repost, livestream, confront, or speculate."],
  ["Practice without fear", "Ask how drills are explained ahead of time, adapted to age and support needs, and debriefed afterward. Practice should teach a few clear steps—not simulate terror."],
];

const supportAreas = [
  ["Receive information", "What visual, written, spoken, translated, amplified, or AAC-supported directions will work?"],
  ["Communicate", "How will the student report danger, ask for help, communicate pain, and have enough processing time?"],
  ["Move safely", "What accessible routes, equipment, transfer support, pacing, and alternate routes are needed?"],
  ["Maintain health", "Which medication, feeding, breathing, seizure, diabetic, allergy, or other supports must continue?"],
  ["Regulate", "Which exact words, sensory tools, familiar people, distance, or co-regulation supports help the student take one next step?"],
  ["Remain accounted for", "Who is the primary and backup adult across class, lunch, transportation, activities, and reunification?"],
];

const studentSafetyActions = [
  "Follow the nearest trained adult or first responder. A general guide cannot know the safest route in a specific building or incident.",
  "If you are told to move, leave belongings unless staff say otherwise; keep hands empty and visible when approaching police.",
  "If you are told to stay, move out of sight, quiet devices, and do not open a door unless directed by authorized responders.",
  "Do not film, livestream, post locations, investigate, or travel through open hallways to find friends or classmates.",
  "If separated from your class, use the closest safer option and follow the nearest trained adult rather than trying to find your original group.",
];

const recoverySteps = [
  "Read official messages and go only to the announced reunification location.",
  "Bring identification and any essential backup support supplies requested by the school.",
  "At pickup, use calm familiar language. A student may need fewer questions, quiet, food, hydration, AAC, mobility equipment, medication, or time to reconnect.",
  "Afterward, watch for changes in sleep, communication, appetite, pain behavior, regulation, school refusal, or sensory needs. These changes are information—not misbehavior.",
  "Request a school-team meeting if support, attendance, transportation, or a return-to-learning plan needs revision.",
];

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="max-w-3xl"><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-indigo-800">{eyebrow}</p><h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-950">{title}</h2>{description && <p className="mt-3 text-base leading-relaxed text-slate-700">{description}</p>}</div>;
}

export default function SchoolSafetyEmergencyGuide() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SEO
        title="School Safety & Emergency Planning Guide | Ability Village"
        description="Trauma-informed school safety and emergency planning for families, students, and disabled or neurodivergent learners with individual support needs."
        url="/education/school-safety-emergency-guide"
        keywords="school emergency planning, disability school safety plan, accessible reunification, school safety guide, trauma-informed drills, IEP emergency support"
        breadcrumbs={[{ name: "Education Resource Hub", url: "https://abilityvillage.com/education" }, { name: "School Safety & Emergency Planning", url: "https://abilityvillage.com/education/school-safety-emergency-guide" }]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "School Safety & Emergency Planning Guide",
          description: "A trauma-informed planning guide for families, students, schools, and support teams.",
          url: "https://abilityvillage.com/education/school-safety-emergency-guide",
          dateModified: "2026-09-22",
          author: { "@type": "Organization", name: "Ability Village", url: "https://abilityvillage.com" },
          publisher: { "@type": "Organization", name: "Ability Village", url: "https://abilityvillage.com" },
        }}
      />
      <Header />
      <main className="pt-[88px]">
        <section className="border-b border-slate-800 bg-slate-950 py-10 text-white print:bg-white print:text-slate-950">
          <div className="container max-w-5xl">
            <Link href="/education" className="inline-flex items-center gap-2 text-sm font-bold text-indigo-100 underline underline-offset-4 hover:text-white print:hidden"><ArrowLeft className="h-4 w-4" />Education Resource Hub</Link>
            <div className="mt-6 grid gap-7 lg:grid-cols-[1fr_270px] lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/30 bg-indigo-200/10 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.13em] text-indigo-100 print:border-indigo-200 print:bg-indigo-50 print:text-indigo-900"><ShieldCheck className="h-3.5 w-3.5" />Education Resource Hub guide</div>
                <h1 className="mt-4 max-w-4xl font-serif text-4xl font-bold tracking-tight md:text-5xl">School Safety & Emergency Planning</h1>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-200 print:text-slate-700">A calm, trauma-informed planning guide for families, students, educators, and support teams. It includes a family pathway and an individualized-access pathway for disabled, neurodivergent, medically complex, and trauma-affected students.</p>
              </div>
              <div className="grid gap-2 print:hidden">
                <button type="button" onClick={() => window.print()} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-extrabold text-slate-950 hover:bg-slate-100"><Printer className="h-4 w-4" />Print this web guide</button>
                <a href={FAMILY_PDF} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-bold text-white hover:bg-white/15"><Download className="h-4 w-4" />Family & student PDF</a>
                <a href={SUPPORT_PDF} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-bold text-white hover:bg-white/15"><Download className="h-4 w-4" />Individual-support PDF</a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-red-200 bg-red-50 py-5 print:border-y">
          <div className="container max-w-5xl"><div className="flex flex-col gap-4 sm:flex-row sm:items-start"><AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-red-700" aria-hidden="true" /><div><h2 className="font-serif text-xl font-bold text-red-950">In immediate danger, call 911 and follow school or first-responder instructions.</h2><p className="mt-1 text-sm leading-relaxed text-red-900">Do not go to the school unless officials direct you to a reunification location. For an emotional or suicidal crisis, call or text <a href="https://988lifeline.org/" target="_blank" rel="noreferrer" className="font-bold underline underline-offset-2">988</a>; use 911 for immediate physical danger or medical emergency.</p></div></div></div>
        </section>

        <section className="container max-w-5xl py-9 print:py-6">
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6 md:p-7"><div className="flex gap-4"><Info className="h-6 w-6 shrink-0 text-indigo-800" aria-hidden="true" /><div><h2 className="font-serif text-2xl font-bold text-indigo-950">Use this guide before an emergency</h2><p className="mt-2 max-w-3xl text-sm leading-relaxed text-indigo-950/85">This resource supports preparation and conversation. It does not replace a school emergency operations plan, local law, or directions from emergency personnel. Schools use different safety words and may give different instructions in the moment—learn the exact terms and procedures used by your child’s school.</p></div></div></div>
        </section>

        <section id="safety-words" className="container max-w-5xl py-10 scroll-mt-28">
          <SectionHeading eyebrow="Start with shared language" title="Know the safety words your school uses" description="Ask the school what each term means locally and support understanding with plain language, visuals, objects, gestures, interpretation, or AAC when useful." />
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><table className="w-full text-left text-sm"><thead className="bg-slate-100 text-slate-800"><tr><th className="w-40 px-5 py-3 font-extrabold">Term</th><th className="px-5 py-3 font-extrabold">Basic meaning</th></tr></thead><tbody className="divide-y divide-slate-100">{safetyWords.map(([term, meaning]) => <tr key={term}><th scope="row" className="px-5 py-4 font-bold text-slate-950">{term}</th><td className="px-5 py-4 leading-relaxed text-slate-700">{meaning}</td></tr>)}</tbody></table></div>
        </section>

        <section id="family-path" className="border-y border-slate-200 bg-white py-12 scroll-mt-28">
          <div className="container max-w-5xl"><SectionHeading eyebrow="Family and student pathway" title="Prepare together without creating fear" description="The goal is not to make a child feel afraid. It is to build a small number of predictable actions, a reliable reporting path, and a clear reunification plan." />
            <div className="mt-7 grid gap-4 md:grid-cols-2">{familySteps.map(([title, detail], index) => <article key={title} className="border border-slate-200 bg-slate-50 p-5"><div className="flex items-start gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-800 text-sm font-extrabold text-white">{index + 1}</span><div><h3 className="font-bold text-slate-950">{title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-700">{detail}</p></div></div></article>)}</div>
            <div className="mt-7 grid gap-5 lg:grid-cols-2"><div className="border-l-4 border-indigo-700 bg-indigo-50 p-5"><Megaphone className="h-5 w-5 text-indigo-800" /><h3 className="mt-3 font-serif text-xl font-bold text-indigo-950">Report a safety concern without stigma</h3><p className="mt-2 text-sm leading-relaxed text-indigo-950/85">Students are not responsible for deciding whether a concern is real; they are responsible for telling a trusted adult. Assess behavior and context—not disability, diagnosis, communication style, race, religion, interests, or social difference. Never treat disability-related behavior as a profile for violence.</p><blockquote className="mt-4 border-l-2 border-indigo-300 pl-3 text-sm italic leading-relaxed text-indigo-950">“I need to report something that could affect safety. I saw or heard _____. It happened at _____. Please help.”</blockquote></div><div className="border-l-4 border-emerald-700 bg-emerald-50 p-5"><Users className="h-5 w-5 text-emerald-800" /><h3 className="mt-3 font-serif text-xl font-bold text-emerald-950">During an emergency</h3><ul className="mt-3 space-y-2">{studentSafetyActions.map(item => <li key={item} className="flex gap-2 text-sm leading-relaxed text-emerald-950/90"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />{item}</li>)}</ul></div></div>
          </div>
        </section>

        <section id="individual-support" className="container max-w-5xl py-12 scroll-mt-28">
          <SectionHeading eyebrow="Disabled, neurodivergent, and individual-support pathway" title="Plan by function—not by diagnosis" description="A student may understand danger but respond differently under stress. Freezing, fleeing, silence, repeating words, covering ears, dropping, crying, or seeking pressure can be nervous-system responses. The plan should reduce risk and preserve dignity, not require perfect regulation." />
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{supportAreas.map(([title, question]) => <article key={title} className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm"><h3 className="font-serif text-xl font-bold text-indigo-950">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">{question}</p></article>)}</div>
          <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]"><article className="rounded-2xl border border-amber-200 bg-amber-50 p-6"><h3 className="flex items-center gap-2 font-serif text-2xl font-bold text-amber-950"><ClipboardList className="h-5 w-5" />What the plan should make specific</h3><ul className="mt-4 grid gap-3 text-sm leading-relaxed text-amber-950/90"><li><strong>Communication:</strong> receptive language, expressive method, AAC access, processing time, and pain communication.</li><li><strong>Regulation:</strong> early stress signs, exact words and actions that help, and triggers or approaches to avoid.</li><li><strong>Movement and health:</strong> accessible routes, transfer support, mobility equipment, medical go-kit, medication, and trained backup staff.</li><li><strong>Every setting:</strong> class, specials, cafeteria, restroom, hallway, recess, bus, and after-school activities.</li><li><strong>Reunification:</strong> accessible transportation, quiet waiting space, authorized adults, and handoff of medication, devices, and equipment.</li></ul></article><aside className="rounded-2xl bg-indigo-900 p-6 text-white"><HeartHandshake className="h-7 w-7 text-indigo-200" /><h3 className="mt-3 font-serif text-2xl font-bold">Request a planning meeting</h3><p className="mt-3 text-sm leading-relaxed text-indigo-100">Ask the team to identify primary and backup staff, supports in every setting, drill accommodations, accessible routes, and how the plan will reach substitutes and transportation staff.</p><p className="mt-4 border-l-2 border-indigo-300 pl-3 text-sm italic leading-relaxed text-white">“I am requesting a team meeting to review how my child will safely receive instructions, communicate, regulate, move, maintain medical support, and reunify during school emergencies.”</p><div className="mt-5 flex flex-wrap gap-3"><Link href="/education/iep" className="text-sm font-bold text-white underline underline-offset-4">IEP guide</Link><Link href="/education/504" className="text-sm font-bold text-white underline underline-offset-4">504 plan guide</Link><Link href="/iep-prep" className="text-sm font-bold text-white underline underline-offset-4">Meeting prep</Link></div></aside></div>
        </section>

        <section id="drills-reunification" className="border-y border-slate-200 bg-white py-12 scroll-mt-28">
          <div className="container max-w-5xl"><SectionHeading eyebrow="Practice, reunification, and recovery" title="Prepare with dignity, then make room to recover" description="A drill is successful when it teaches clear actions and shows adults what needs to change. It should never measure whether a student can tolerate fear, sensory pain, surprise, or forced exposure." />
            <div className="mt-7 grid gap-6 lg:grid-cols-2"><article className="border border-slate-200 p-6"><h3 className="font-serif text-2xl font-bold text-slate-950">Trauma-informed drill supports</h3><ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700"><li>Explain the purpose and steps before the drill whenever possible.</li><li>Use calm, developmentally appropriate teaching; avoid graphic details or surprise simulations.</li><li>Preview alarms, routes, sensory changes, and the adult who will support the student.</li><li>Keep AAC, hearing devices, glasses, mobility equipment, medication, and regulation tools with the student whenever safely possible.</li><li>Debrief in the student’s communication method and change the plan after barriers appear.</li></ul></article><article className="border border-slate-200 p-6"><h3 className="font-serif text-2xl font-bold text-slate-950">Reunification and recovery</h3><ol className="mt-4 space-y-3">{recoverySteps.map((item, index) => <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-700"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-extrabold text-white">{index + 1}</span>{item}</li>)}</ol></article></div>
          </div>
        </section>

        <section className="container max-w-5xl py-12 print:hidden"><div className="grid gap-4 md:grid-cols-3"><a href={FAMILY_PDF} target="_blank" rel="noreferrer" className="group border border-slate-300 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"><Download className="h-5 w-5 text-indigo-800" /><h2 className="mt-3 font-bold text-slate-950 group-hover:text-indigo-800">Family & student printable guide</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Full guide for family planning, student reporting, drills, and reunification.</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-indigo-800 underline underline-offset-4">Open PDF <ArrowRight className="h-4 w-4" /></span></a><a href={SUPPORT_PDF} target="_blank" rel="noreferrer" className="group border border-slate-300 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"><Download className="h-5 w-5 text-indigo-800" /><h2 className="mt-3 font-bold text-slate-950 group-hover:text-indigo-800">Individual-support printable guide</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Full guide, emergency support profile, planning tables, drill review, and staff quick guide.</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-indigo-800 underline underline-offset-4">Open PDF <ArrowRight className="h-4 w-4" /></span></a><Link href="/education" className="group border border-indigo-200 bg-indigo-50 p-5 transition hover:-translate-y-0.5 hover:shadow-md"><BookOpen className="h-5 w-5 text-indigo-800" /><h2 className="mt-3 font-bold text-indigo-950">Continue in Education</h2><p className="mt-2 text-sm leading-relaxed text-indigo-950/80">Find IEP, 504, school-meeting, evaluation, and school-choice support.</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-indigo-800 underline underline-offset-4">Education Resource Hub <ArrowRight className="h-4 w-4" /></span></Link></div>
          <p className="mt-8 text-xs leading-relaxed text-slate-500">This guide provides general educational information. It does not replace a school emergency operations plan, local law, emergency personnel directions, individualized legal advice, medical advice, or mental-health care. Review plans with the student, family, school team, and qualified local professionals as appropriate.</p></section>
      </main>
      <Footer />
    </div>
  );
}
