import { Link } from "wouter";
import SEO from "@/components/SEO";
import PageLayout from "@/components/PageLayout";
import PrintShareBar from "@/components/PrintShareBar";
import HubProductCollection from "@/components/HubProductCollection";
import { AppointmentPreparationCta } from "@/components/AppointmentPreparationCta";
import { AlertTriangle, ArrowRight, Baby, CheckCircle2, HeartPulse, MapPin, Phone, ShieldCheck, Stethoscope, Users } from "lucide-react";

type HealthHubKey = "mens-health" | "womens-health";

type HealthHubContent = {
  title: string;
  eyebrow: string;
  description: string;
  accent: string;
  scope: string;
  focus: { title: string; text: string; points: string[] }[];
  visitQuestions: string[];
  conditions: { label: string; href: string; note: string }[];
  products: { label: string; query: string; note: string }[];
  official: { label: string; href: string }[];
  related: { label: string; href: string }[];
};

const HUBS: Record<HealthHubKey, HealthHubContent> = {
  "mens-health": {
    title: "Men’s Health Resource Hub",
    eyebrow: "Accessible, person-centered health navigation",
    description: "A practical hub for men and people who use men’s health services to prepare for accessible care, support mental wellbeing, understand life-stage questions, and find the next right resource.",
    accent: "oklch(0.46 0.13 235)",
    scope: "This hub offers health-navigation education, not diagnosis or treatment. Anyone may use the topics that fit their body, identity, goals, or care needs. For immediate danger or a medical emergency, call 911 or local emergency services.",
    focus: [
      { title: "Accessible preventive care", text: "A good health visit is accessible before, during, and after the appointment.", points: ["Ask about accessible entrances, transfer space, adjustable equipment, sensory needs, interpreter or communication access, and support-person policies before scheduling.", "Bring medications, equipment needs, health changes, and a short list of priorities in the format that works for you.", "Ask the clinician which age-, history-, and risk-based preventive screenings apply to you; do not rely on a hub page for an individual screening recommendation."] },
      { title: "Mental wellbeing, connection, and substance-use support", text: "Stress, isolation, caregiving pressure, pain, discrimination, and major life changes can affect emotional health.", points: ["Name the support you want: peer connection, therapy, medication questions, recovery support, a trusted friend, or a crisis plan.", "Use the directory to look for mental-health professionals, primary care, peer support, and accessible services near you.", "If emotional safety is at risk in the U.S., call or text 988; use local emergency services for immediate danger."] },
      { title: "Work, relationships, and life transitions", text: "Health is connected to housing, employment, family roles, intimacy, transportation, benefits, and support arrangements.", points: ["Bring access and work-accommodation questions to the employment and advocacy guides rather than trying to solve them alone at a medical visit.", "Discuss relationships, sexual health, fertility, caregiving, pain, and mental wellbeing directly with a qualified clinician when relevant to you.", "Use planning resources to prepare for changes in work, military or Veteran life, caregiving, or independent living."] },
    ],
    visitQuestions: ["What accommodations, communication supports, and extra time can this practice provide?", "What symptoms or changes should mean I contact the office, seek urgent care, or call emergency services?", "Which specialists, tests, or community supports are appropriate for my goals and history?", "How will follow-up instructions be available in an accessible format?"],
    conditions: [
      { label: "Chronic Pain", href: "/conditions/chronic-pain", note: "Prepare for pain, access, and follow-up conversations." },
      { label: "Diabetes", href: "/conditions/diabetes", note: "Explore condition guidance and practical support options." },
      { label: "Anxiety Disorders", href: "/conditions/anxiety-disorders", note: "Find supportive next steps and professional discovery." },
    ],
    products: [{ label: "Accessible wellness guides", query: "accessible wellness disability health books", note: "Books and planners for health and wellbeing conversations." }, { label: "Daily living aids", query: "adaptive daily living aids disability", note: "Practical tools to explore for access needs." }, { label: "Comfort and mobility items", query: "ergonomic mobility comfort accessories", note: "General comfort and organization items." }],
    official: [
      { label: "CDC: Disability and Health Care Access", href: "https://www.cdc.gov/disability-and-health/articles-documents/disabilities-health-care-access.html" },
      { label: "988 Suicide & Crisis Lifeline", href: "https://988lifeline.org/" },
      { label: "Job Accommodation Network", href: "https://askjan.org/" },
    ],
    related: [
      { label: "Search Accessible Professionals", href: "/directory?type=Professional" }, { label: "Community Health Centers", href: "/guides/community-health-centers" }, { label: "Benefits & Appeal Planning", href: "/benefits/appeal-readiness" }, { label: "Caregivers Resource Hub", href: "/caregivers" },
    ],
  },
  "womens-health": {
    title: "Women’s Health Resource Hub",
    eyebrow: "Accessible, person-centered health navigation",
    description: "A practical hub for women and people who use women’s health services to prepare for accessible care, preventive health conversations, life-stage changes, safety planning, and support.",
    accent: "oklch(0.58 0.15 345)",
    scope: "This hub is educational and not a diagnosis or treatment plan. Anyone may use the topics that fit their body, identity, goals, or care needs. For immediate danger or a medical emergency, call 911 or local emergency services.",
    focus: [
      { title: "Accessible preventive and reproductive health care", text: "Everyone deserves direct communication, accessible equipment, and time to make informed decisions.", points: ["Ask about accessible exam space, transfer supports, communication access, sensory needs, and whether a support person can attend before scheduling.", "Tell the clinician what matters to you, including pain, menstrual or reproductive questions, contraception, pregnancy intentions, menopause, medication, trauma history, and preventive-care priorities when relevant.", "Ask which age-, history-, and risk-based preventive screenings apply to you; a clinician should tailor recommendations to your individual health history."] },
      { title: "Safety, relationships, and autonomy", text: "Health care should protect consent, privacy, communication access, and your ability to make choices.", points: ["Ask to speak privately with a clinician if someone controls your money, medication, communication, transportation, or care decisions.", "A trusted person can support an appointment, but your preferences and consent remain central.", "If you are in danger, call 911; in the U.S., the National Domestic Violence Hotline and RAINN can help with confidential safety-planning options."] },
      { title: "Mental wellbeing and support across life stages", text: "Life changes, disability access barriers, caregiving, pregnancy, postpartum experiences, menopause, pain, grief, and discrimination can all affect wellbeing.", points: ["Use the directory to find accessible primary care, mental-health professionals, peer support, and specialists in your area.", "Ask for written, plain-language, or accessible follow-up instructions and a clear plan for when to call the office or seek urgent help.", "If emotional safety is at risk in the U.S., call or text 988; use local emergency services for immediate danger."] },
    ],
    visitQuestions: ["Can this practice provide accessible equipment, communication support, extra time, and a sensory-aware appointment?", "How can I raise reproductive, pain, mental-health, or safety concerns confidentially?", "Which preventive, specialist, or community resources are relevant to my health history and goals?", "How will I receive accessible after-visit instructions and follow-up support?"],
    conditions: [
      { label: "Chronic Pain", href: "/conditions/chronic-pain", note: "Prepare for pain, access, and follow-up conversations." },
      { label: "Postpartum Depression", href: "/conditions/postpartum-depression", note: "Explore condition guidance and crisis support when needed." },
      { label: "Lupus", href: "/conditions/lupus", note: "Find condition resources and specialist discovery routes." },
    ],
    products: [{ label: "Health and access guides", query: "women disability health access books", note: "Books and resources for accessible health planning." }, { label: "Ergonomic daily living aids", query: "ergonomic adaptive daily living aids", note: "General-purpose tools for daily routines." }, { label: "Mobility and comfort items", query: "adaptive mobility comfort accessories", note: "Practical items to review with a professional when appropriate." }],
    official: [
      { label: "CDC: Women with Disabilities", href: "https://www.cdc.gov/womens-health/features/women-disabilities.html" },
      { label: "U.S. Office on Women’s Health", href: "https://womenshealth.gov/" },
      { label: "Postpartum Support International (PSI) HelpLine", href: "https://postpartum.net/get-help/psi-helpline/" },
      { label: "988 Suicide & Crisis Lifeline", href: "https://988lifeline.org/" },
      { label: "RAINN National Sexual Assault Hotline", href: "https://rainn.org/help-and-healing/hotline/" },
    ],
    related: [
      { label: "Search Accessible Professionals", href: "/directory?type=Professional" }, { label: "Community Health Centers", href: "/guides/community-health-centers" }, { label: "Benefits & Appeal Planning", href: "/benefits/appeal-readiness" }, { label: "Caregivers Resource Hub", href: "/caregivers" },
    ],
  },
};

function PostpartumHubCallout() {
  const nextSteps = [
    "Call 911 or seek emergency care for immediate danger, a medical emergency, or thoughts of harm.",
    "Call or text 988 for emotional crisis support in the U.S.",
    "Call or text the Maternal Mental Health Hotline at 1-833-TLC-MAMA for free, confidential 24/7 support.",
    "For non-emergency postpartum information, support, and local referrals, call PSI at 1-800-944-4773 (#1 En Español, #2 English). Text “Help” to 800-944-4773 in English or 971-203-7773 en Español; PSI is not a crisis line.",
    "Ask your maternity-care team or baby’s clinician for individualized guidance when something feels wrong.",
  ];

  return <section id="postpartum-support" className="mb-10 scroll-mt-28 rounded-3xl border border-violet-200 bg-violet-50 p-6 shadow-sm md:p-8">
    <div className="grid gap-6 lg:grid-cols-[1.25fr_.75fr] lg:items-center">
      <div><div className="flex items-center gap-2 text-violet-950"><Baby className="h-6 w-6 text-violet-800" /><p className="text-xs font-extrabold uppercase tracking-[0.15em] text-violet-800">New: postpartum pathway</p></div><h2 className="mt-3 text-3xl font-bold text-violet-950" style={{ fontFamily: "'Playfair Display', serif" }}>Postpartum &amp; new family support</h2><p className="mt-3 max-w-3xl text-sm leading-relaxed text-violet-950/85">Start with urgent maternal warning signs, then move through mental-health support, recovery questions, feeding, newborn sleep safety, disability access, and practical family support. The guide keeps emergency options visible and links to current primary sources.</p><div className="mt-5 flex flex-wrap gap-3"><Link href="/womens-health/postpartum" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-violet-800 px-4 py-3 text-sm font-bold text-white hover:bg-violet-900 focus:outline-none focus:ring-2 focus:ring-violet-800 focus:ring-offset-2">Open the postpartum guide <ArrowRight className="h-4 w-4" /></Link><Link href="/womens-health/postpartum-checklist" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-violet-300 bg-white px-4 py-3 text-sm font-bold text-violet-900 hover:bg-violet-100 focus:outline-none focus:ring-2 focus:ring-violet-800 focus:ring-offset-2">Printable support checklist <ArrowRight className="h-4 w-4" /></Link><a href="tel:18338526262" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-violet-300 bg-white px-4 py-3 text-sm font-bold text-violet-900 hover:bg-violet-100 focus:outline-none focus:ring-2 focus:ring-violet-800 focus:ring-offset-2"><Phone className="h-4 w-4" />1-833-TLC-MAMA</a><a href="tel:18009444773" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-violet-300 bg-white px-4 py-3 text-sm font-bold text-violet-900 hover:bg-violet-100 focus:outline-none focus:ring-2 focus:ring-violet-800 focus:ring-offset-2"><Phone className="h-4 w-4" />Call PSI HelpLine</a></div></div>
      <aside className="rounded-2xl border border-violet-100 bg-white p-5"><p className="text-xs font-bold uppercase tracking-[0.14em] text-violet-800">Start here</p><ul className="mt-3 space-y-3">{nextSteps.map((item) => <li key={item} className="flex gap-2 text-sm leading-relaxed text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />{item}</li>)}</ul></aside>
    </div>
  </section>;
}

function HealthHub({ hubKey }: { hubKey: HealthHubKey }) {
  const hub = HUBS[hubKey];
  const href = `/${hubKey}`;

  return (
    <>
      <SEO title={`${hub.title} — Ability Village`} description={hub.description} url={`https://abilityvillage.com${href}`} breadcrumbs={[{ name: "Community", url: "/community" }, { name: hub.title, url: href }]} />
      <PageLayout title={hub.title} subtitle={hub.description} badge={hub.eyebrow} section="community" heroColor={hub.accent} accentColor={hub.accent} hubTableOfContents="auto" breadcrumb={[{ label: hub.title, href }]}> 
        <article className="container max-w-6xl py-10 md:py-14">
          <div className="mb-8 flex flex-col justify-between gap-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:flex-row md:items-center">
            <div className="flex max-w-3xl gap-3 text-sm leading-relaxed text-slate-700"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" style={{ color: hub.accent }} /><p>{hub.scope}</p></div>
            <div className="print:hidden"><PrintShareBar title={hub.title} pageName="Community Health" shareUrl={`https://abilityvillage.com${href}`} accentColor={hub.accent} /></div>
          </div>

          {hubKey === "womens-health" && <PostpartumHubCallout />}

          <section className="mb-10 grid gap-5 md:grid-cols-3">
            {hub.focus.map((area, index) => (
              <div key={area.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: hub.accent }}>{index + 1}</span><h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{area.title}</h2></div>
                <p className="mb-4 text-sm leading-relaxed text-slate-600">{area.text}</p>
                <ul className="space-y-3">{area.points.map(point => <li key={point} className="flex gap-2 text-sm leading-relaxed text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: hub.accent }} />{point}</li>)}</ul>
              </div>
            ))}
          </section>

          <section className="mb-10 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
            <div className="rounded-2xl bg-slate-950 p-7 text-white"><div className="mb-3 flex items-center gap-2 text-white/80"><Stethoscope className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-wide">Prepare for a health visit</span></div><h2 className="mb-4 text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Bring questions that protect access and choice</h2><ul className="space-y-3">{hub.visitQuestions.map(question => <li key={question} className="flex gap-3 text-sm leading-relaxed text-white/85"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "oklch(0.82 0.14 85)" }} />{question}</li>)}</ul></div>
            <div className="rounded-2xl border border-rose-100 bg-rose-50 p-7"><div className="mb-3 flex items-center gap-2 text-rose-950"><AlertTriangle className="h-5 w-5" /><span className="text-sm font-bold">Crisis and safety support</span></div><p className="mb-5 text-sm leading-relaxed text-rose-900">For immediate danger or a medical emergency, call 911. For emotional crisis support in the U.S., call or text 988. This hub also has a detailed, printable safety guide for non-emergency planning and urgent support decisions.</p><Link href={`${href}/crisis-support#crisis-guide`} className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-white" style={{ backgroundColor: hub.accent }}>Open the health crisis guide <ArrowRight className="h-4 w-4" /></Link></div>
          </section>

          <section className="mb-10 rounded-2xl border border-teal-100 bg-teal-50 p-7"><div className="mb-3 flex items-center gap-2 text-teal-950"><HeartPulse className="h-5 w-5" /><h2 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Related condition guides</h2></div><p className="mb-5 text-sm leading-relaxed text-teal-900">These guides can help you organize questions and find support. They do not replace personal medical advice or determine what applies to you.</p><div className="grid gap-3 sm:grid-cols-3">{hub.conditions.map(condition => <Link key={condition.href} href={condition.href} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-teal-100 hover:bg-teal-100"><div className="mb-1 text-sm font-bold text-teal-950">{condition.label}</div><p className="text-xs leading-relaxed text-teal-800">{condition.note}</p></Link>)}</div></section>

          <HubProductCollection title="Books and practical resources" description="Explore general books and practical items related to accessible health planning and daily routines." queries={hub.products} />
          <AppointmentPreparationCta audience="healthcare visit" accent={hubKey === "womens-health" ? "purple" : "blue"} />

          <section className="mb-10 rounded-2xl border border-indigo-100 bg-indigo-50 p-7"><div className="mb-4 flex items-center gap-2 text-indigo-950"><HeartPulse className="h-5 w-5" /><h2 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Official starting points</h2></div><p className="mb-5 text-sm leading-relaxed text-indigo-900">These sources provide current information. Check them directly before acting on a personal health, benefits, or safety decision.</p><div className="flex flex-wrap gap-3">{hub.official.map(source => <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-indigo-800 shadow-sm ring-1 ring-indigo-100 hover:bg-indigo-100">{source.label}</a>)}</div></section>

          <section className="rounded-2xl p-7" style={{ background: `linear-gradient(135deg, ${hub.accent}, oklch(0.27 0.08 240))` }}><div className="mb-4 flex items-center gap-2 text-white"><Users className="h-5 w-5" /><h2 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Continue with Ability Village</h2></div><p className="mb-5 max-w-2xl text-sm leading-relaxed text-white/85">Use the directory, community hubs, benefits guides, and advocacy resources to plan the next practical step.</p><div className="grid gap-3 sm:grid-cols-2">{hub.related.map(item => <Link key={item.href} href={item.href} className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/25 hover:bg-white/20">{item.label}<ArrowRight className="h-4 w-4" /></Link>)}</div></section>
        </article>
      </PageLayout>
    </>
  );
}

export function MensHealthHub() { return <HealthHub hubKey="mens-health" />; }
export function WomensHealthHub() { return <HealthHub hubKey="womens-health" />; }
