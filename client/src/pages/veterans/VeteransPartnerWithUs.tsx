import { Link } from "wouter";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Handshake,
  HeartHandshake,
  Home,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import HubLayout, { type HubNavItem } from "@/components/HubLayout";
import SEO from "@/components/SEO";
import { VETERANS_BADGE_IMAGE } from "@shared/veteransDirectory";

const HUB_COLOR = "oklch(0.45 0.12 260)";
const HUB_BG = "oklch(0.97 0.02 260)";
const SUBMISSION_PATH = "/veterans/directory/submit";

const VETERANS_NAV: HubNavItem[] = [
  { label: "Veterans Resource Hub", href: "/veterans", icon: Home },
  { label: "Partner with us", href: "/veterans/partner-with-us", icon: Handshake },
  { label: "Submit a resource", href: SUBMISSION_PATH, icon: FileText },
  { label: "Explore the directory", href: "/directory?type=Organization", icon: Building2 },
  { label: "Urgent support", href: "/veterans/crisis-situations", icon: AlertTriangle },
];

const partnershipSteps = [
  {
    icon: FileText,
    title: "Share clear program details",
    text: "Tell us who you serve, what is available, how Veterans access it, what it costs, and which details can be shared publicly.",
  },
  {
    icon: ShieldCheck,
    title: "Help us understand safety and fit",
    text: "We may ask tailored questions about credentials, referral pathways, risk screening, consent, accessibility, and when a resource is or is not appropriate.",
  },
  {
    icon: UsersRound,
    title: "Keep information current",
    text: "Organizations agree to tell us about material changes to access, cost, eligibility, contact information, or services so Veterans can make informed next calls.",
  },
] as const;

const reviewAreas = [
  {
    title: "Veteran access, free services, and referral fit",
    description: "Clear access information helps a Veteran or family decide whether to reach out before investing time, travel, or money.",
    questions: [
      "Which services can a Veteran receive at no cost, and which services involve a fee, scholarship, insurance, or another funding source?",
      "Is support self-guided, group-based, one-to-one, clinical, peer-led, coaching, or another format?",
      "Who is most likely to benefit, what eligibility rules apply, and what is the best way to begin?",
    ],
  },
  {
    title: "High-need access and practical barriers",
    description: "A resource may be valuable yet still be difficult to use during housing instability, crisis, disability, or limited connectivity.",
    questions: [
      "How can a Veteran participate if they have limited housing stability, transportation, privacy, internet access, or a reliable phone?",
      "What navigation, follow-up, referral coordination, accessibility, or practical support is available when a person needs more than a link?",
      "What happens when a person needs a service outside your scope or a faster level of support?",
    ],
  },
  {
    title: "Retreats, travel, and what “free” means",
    description: "For programs involving travel, events, or retreats, Veterans deserve a plain-language picture of their potential out-of-pocket costs.",
    questions: [
      "What is covered: program tuition, lodging, meals, transportation, airfare, local travel, baggage, parking, accessibility needs, or other costs?",
      "Is a participant fully funded, partially funded, discounted, or expected to self-pay for any part of the experience?",
      "How are scholarships or travel support allocated, and what should a Veteran plan for before accepting a place?",
    ],
  },
  {
    title: "Organizational transparency and conflicts of interest",
    description: "We ask enough to describe a resource accurately—not to make assumptions about an organization or its people.",
    questions: [
      "What legal entity provides the service, and are nonprofit, commercial, or affiliated entities involved in delivery or payment?",
      "Are there material related-party transactions, referral incentives, paid upgrades, or other relationships Veterans should understand?",
      "Can you share current public accountability materials such as a Form 990, annual report, reviewed financial statements, or governance information when applicable?",
    ],
  },
  {
    title: "Methods, evidence, and professional scope",
    description: "We distinguish established clinical care, peer support, coaching, complementary approaches, and wellness services so people can choose with clear expectations.",
    questions: [
      "What methods are used, which are proprietary, and which are based on established evidence-informed approaches?",
      "What independent research, evaluation, or outcome information is available for the program or service?",
      "What licenses, credentials, supervision, and scope-of-practice boundaries apply to the people providing support?",
    ],
  },
  {
    title: "Safety, informed consent, and crisis planning",
    description: "Programs that discuss trauma, PTSD, suicide prevention, or other serious concerns may receive more detailed questions about safety planning.",
    questions: [
      "How do you identify when someone needs licensed clinical care, emergency support, or a different level of service?",
      "What screening, escalation, on-call, emergency, and follow-up procedures are in place for serious distress or destabilization?",
      "How are service type, credentials, risks, limitations, alternatives, privacy, and emergency-care recommendations explained before participation?",
    ],
  },
  {
    title: "Outcomes and accountability",
    description: "Testimonials can be meaningful, but they do not replace transparent information about participation, outcomes, limitations, and follow-up.",
    questions: [
      "How many Veterans are served, in what formats, and with what level of cost coverage?",
      "What outcomes or quality measures are tracked, how long are participants followed, and how are limitations or negative outcomes considered?",
      "Has any program evaluation been conducted independently, and can you share the most relevant results or materials?",
    ],
  },
] as const;

export default function VeteransPartnerWithUs() {
  return (
    <>
      <SEO
        title="Partner with the Veterans Resource Hub | Ability Village"
        description="Learn how Veterans-serving organizations can partner with Ability Village through clear, review-first resource information that supports safer referrals and informed choices."
        url="/veterans/partner-with-us"
        keywords="Veterans resource partnership, Veterans organization review, Veteran services directory, nonprofit transparency, Veterans referrals"
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" },
          { name: "Partner with Us", url: "https://abilityvillage.com/veterans/partner-with-us" },
        ]}
      />
      <HubLayout
        hubTitle="Partner with the Veterans Resource Hub"
        hubTagline="Clear information, thoughtful review, and practical referral pathways for Veterans and families"
        hubColor={HUB_COLOR}
        hubBg={HUB_BG}
        hubIcon={Handshake}
        navItems={VETERANS_NAV}
        rootLabel="Veterans Resource Hub"
        rootHref="/veterans"
      >
        <section data-testid="veterans-partner-intro" className="rounded-3xl bg-slate-950 p-6 text-white shadow-sm md:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-200">Veterans Resource Network</p>
          <div className="mt-3 grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-end">
            <div>
              <h1 className="font-serif text-4xl font-bold leading-tight md:text-5xl">Build a clearer path to support.</h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 md:text-lg">Ability Village welcomes Veterans-serving organizations, community partners, service providers, and nonprofits that want to help Veterans and families find practical next steps. Partnership begins with clear, accurate information—not a promise of placement or endorsement.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={SUBMISSION_PATH} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-extrabold text-slate-950 transition-colors hover:bg-teal-200"><FileText className="h-4 w-4" />Submit a Veterans resource</Link>
                <a href="#review-standards" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/35 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10">Review our standards <ArrowRight className="h-4 w-4" /></a>
              </div>
            </div>
            <aside className="rounded-2xl border border-white/15 bg-white/5 p-5">
              <p className="text-sm font-bold text-white">What partnership means here</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-200">
                {["Private review before public listing", "Accurate access, cost, and fit information", "No automatic endorsement, certification, or badge"].map(item => <li key={item} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-200" />{item}</li>)}
              </ul>
            </aside>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="partnership-path-heading">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em]" style={{ color: HUB_COLOR }}>A fair, review-first approach</p>
            <h2 id="partnership-path-heading" className="mt-2 font-serif text-3xl font-bold text-slate-950">The goal is accurate understanding—not an adversarial review.</h2>
            <p className="mt-3 text-base leading-7 text-slate-700">Veterans and their families may rely on Ability Village while deciding which resources to contact. We apply consistent questions so we can understand what is offered, how people access it, what it costs, where the limits are, and when another kind of help may be a better fit.</p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {partnershipSteps.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><Icon className="h-6 w-6" style={{ color: HUB_COLOR }} /><h3 className="mt-4 text-lg font-bold text-slate-950">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}
          </div>
        </section>

        <section id="review-standards" data-testid="veterans-partner-review-standards" className="mt-12 scroll-mt-28 rounded-3xl border border-slate-200 bg-slate-50 p-5 md:p-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em]" style={{ color: HUB_COLOR }}>What we may ask</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-slate-950">Partnership review questions adapt to the service.</h2>
            <p className="mt-3 text-base leading-7 text-slate-700">Not every organization will receive every question. We tailor follow-up to the services, audience, public claims, and level of risk involved. Sharing information does not create a public listing; it helps us assess whether and how a resource may be described accurately.</p>
          </div>
          <div className="mt-7 grid gap-4 lg:grid-cols-2">
            {reviewAreas.map((area, index) => <article key={area.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-start gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white" style={{ backgroundColor: HUB_COLOR }}>{String(index + 1).padStart(2, "0")}</span><div><h3 className="text-lg font-bold text-slate-950">{area.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{area.description}</p></div></div><ul className="mt-4 space-y-3 border-t border-slate-100 pt-4">{area.questions.map(question => <li key={question} className="flex gap-2 text-sm leading-6 text-slate-700"><ChevronRight className="mt-1 h-4 w-4 shrink-0" style={{ color: HUB_COLOR }} />{question}</li>)}</ul></article>)}
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.16em]" style={{ color: HUB_COLOR }}>After you submit</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-slate-950">What happens next</h2>
            <ol className="mt-6 space-y-5">
              {[
                ["Submit details privately", "Use the Veterans Resource Directory form to share the information Veterans and families need to make a first contact."],
                ["An administrator reviews the record", "Review considers clarity, public information, referral fit, access, safety, and whether follow-up questions are needed."],
                ["We may request clarification", "Organizations may be asked to clarify claims, costs, eligibility, credentials, relationships, outcomes, or safety procedures."],
                ["Any public listing is a separate decision", "Only approved submissions may be considered for a live directory listing. Inclusion does not certify, endorse, or guarantee a service."],
              ].map(([title, text], index) => <li key={title} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white" style={{ backgroundColor: HUB_COLOR }}>{index + 1}</span><div><h3 className="font-bold text-slate-950">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{text}</p></div></li>)}
            </ol>
          </div>
          <aside className="rounded-3xl border border-teal-200 bg-teal-50 p-6 md:p-8">
            <BadgeCheck className="h-8 w-8 text-teal-800" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-slate-950">About the Veterans Hub supporter badge</h2>
            <p className="mt-3 text-sm leading-6 text-slate-700">A supporter badge may be available after an administrator approves a Veterans directory-network submission. It identifies an approved participant; it does not state that Ability Village endorses, certifies, or guarantees an organization, program, or result.</p>
            <figure data-testid="veterans-partner-badge" className="mt-5 rounded-2xl border border-teal-200 bg-white p-4 text-center shadow-sm">
              <img src={VETERANS_BADGE_IMAGE} alt="Proud Supporter of the Ability Village Veterans Hub" className="mx-auto h-auto w-48 max-w-full object-contain" />
              <figcaption className="mt-3 text-xs leading-5 text-slate-600">Approved organizations may use this badge only as a Veterans directory-network participation indicator.</figcaption>
            </figure>
            <div className="mt-6 border-t border-teal-200 pt-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-900">Ready to begin?</p>
              <Link href={SUBMISSION_PATH} className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-teal-800 px-4 py-3 text-sm font-extrabold text-white transition-colors hover:bg-teal-900"><ClipboardCheck className="h-4 w-4" />Open private submission form</Link>
            </div>
          </aside>
        </section>

        <section data-testid="veterans-partner-safety-note" className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-start gap-3"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" /><div><h2 className="font-bold text-amber-950">For partnerships and resource information—not urgent support</h2><p className="mt-1 text-sm leading-6 text-amber-900">This partnership path is not monitored for emergencies or urgent Veteran needs. For immediate danger, call 911. In the United States, Veterans, service members, and families can call or text 988 and press 1 for the Veterans Crisis Line.</p><Link href="/veterans/crisis-situations" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-amber-950 underline underline-offset-4">Open Veterans urgent-support guidance <ArrowRight className="h-4 w-4" /></Link></div></div>
        </section>

        <section className="mt-10 flex flex-col gap-4 rounded-3xl bg-slate-950 p-6 text-white md:flex-row md:items-center md:justify-between md:p-8">
          <div><div className="flex items-center gap-2 text-teal-200"><HeartHandshake className="h-5 w-5" /><span className="text-sm font-bold uppercase tracking-[0.14em]">Build with care</span></div><h2 className="mt-2 font-serif text-2xl font-bold">Help Veterans make a better-informed next call.</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-200">Share clear program information for private review, or contact Ability Village with a general partnership question.</p></div>
          <div className="flex flex-wrap gap-3"><Link href={SUBMISSION_PATH} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-extrabold text-slate-950 hover:bg-teal-200"><FileText className="h-4 w-4" />Submit a resource</Link><Link href="/contact" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">Contact Ability Village <ArrowRight className="h-4 w-4" /></Link></div>
        </section>
      </HubLayout>
    </>
  );
}
