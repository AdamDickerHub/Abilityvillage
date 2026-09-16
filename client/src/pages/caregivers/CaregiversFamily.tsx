import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, Briefcase, Brain, Scale, DollarSign, BookOpen, Globe, Coffee, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, Phone, Users } from "lucide-react";
import SEO from "@/components/SEO";
import { Link } from "wouter";

const CAREGIVERS_NAV: HubNavItem[] = [
  { label: "Caregivers Resource Hub", href: "/caregivers", icon: Home },
  { label: "Family Caregiver Guide", href: "/caregivers/family", icon: Heart },
  { label: "Professional Caregivers", href: "/caregivers/professional", icon: Briefcase },
  { label: "Burnout & Self-Care", href: "/caregivers/burnout", icon: Brain },
  { label: "Respite Care", href: "/caregivers/respite", icon: Coffee },
  { label: "Legal & Financial", href: "/caregivers/legal-financial", icon: Scale },
  { label: "Paid Caregiver Programs", href: "/caregivers/paid-programs", icon: DollarSign },
  { label: "End of Life Planning", href: "/caregivers/end-of-life", icon: BookOpen },
  { label: "International Resources", href: "/caregivers/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.12 192)";
const HUB_BG = "oklch(0.97 0.02 192)";

const ACTION_STEPS = [
  { when: "Today", title: "Make a one-page care snapshot", action: "Open a note, binder, or shared folder. Write the person’s diagnoses, communication needs, medications, allergies, daily supports, insurance details, and two emergency contacts.", bring: "Take it to every appointment and update it after medication or care changes.", ask: "“Could you confirm the most important information our family should carry in an emergency?”", href: "/caregivers", link: "Open the Caregivers Resource Hub" },
  { when: "Within 48 hours", title: "Name the care team and one point person", action: "List each clinician, therapist, school or program contact, and family helper. Add a phone number, the reason they are involved, and the next appointment or deadline. Ask one person to coordinate updates.", bring: "Your care snapshot, calendar, and permission forms already on file.", ask: "“Who is the best person to call first when we need help coordinating care?”", href: "/directory?type=Professional", link: "Find a professional" },
  { when: "This week", title: "Prepare for the next appointment", action: "Write the three questions that matter most before you go. Bring medication bottles or an updated list, any behavior or symptom notes, and a notebook. Ask for written instructions before leaving.", bring: "A short timeline of changes, questions, and relevant records.", ask: "“What should we do first, who is responsible, and when should we call back?”", href: "/directory?type=Organization", link: "Find local organizations" },
  { when: "This week", title: "Start the benefits and services checklist", action: "Use one notebook page for every application. Record the program, website or phone number, documents requested, person you spoke with, confirmation number, and next follow-up date. Apply early when programs have waitlists.", bring: "Identification, insurance, income records if requested, diagnoses or assessment records, and contact details for providers.", ask: "“Which program should we apply for first, and what document would delay this application?”", href: "/caregivers/benefits-guide", link: "Open caregiver benefits guidance" },
  { when: "Before you are exhausted", title: "Create a respite back-up plan", action: "Choose two people or services who could help for a short planned break and one contact for an urgent situation. Share the care snapshot, a routine, medication instructions, and safe ways to communicate with the person receiving care.", bring: "A one-page routine, supervision needs, emergency contacts, and preferred calming supports.", ask: "“What would you need from us to safely provide a short break in care?”", href: "/caregivers/respite", link: "Plan respite care" },
  { when: "Within two weeks", title: "Ask for legal and financial guidance", action: "Make a list of decisions you already make, documents you have, and questions about benefits, consent, planning, or future support. Speak with a qualified legal professional or local legal-aid service before signing or changing documents.", bring: "Your question list and existing documents only; do not share more personal information than is needed for an initial consultation.", ask: "“What authority or document is appropriate for this situation, and what are the alternatives?”", href: "/caregivers/legal-financial", link: "Explore legal and financial planning" },
];

export default function CaregiversFamily() {
  return (
    <>
    <SEO title="Family Caregiver Guide — Caregivers Resource Hub" description="Complete guide for family caregivers of people with disabilities — getting started, legal rights, and financial support." url="/caregivers/family" 
        breadcrumbs={[
          { name: "Caregivers Resource Hub", url: "https://abilityvillage.com/caregivers" },
          { name: "Family Caregiver Guide", url: "https://abilityvillage.com/caregivers/family" },
        ]}
      />
<HubLayout hubTitle="Family Caregiver Guide" hubTagline="Everything you need to know as a family member caring for someone with a disability" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Resource Hub" rootHref="/caregivers">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Understanding Your Role</h2>
        <p className="text-gray-600 mb-5">Family caregivers provide an estimated $470 billion in unpaid care annually in the US alone.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Who is a Family Caregiver?" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Who is a Family Caregiver?</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A family caregiver is anyone who provides unpaid care to a family member or friend with a disability, chronic illness, or age-related condition. You may be a parent, spouse, adult child, sibling, or friend.</p>
            </div>
            <div key="What Family Caregivers Do" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What Family Caregivers Do</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Family caregivers provide personal care (bathing, dressing, feeding), medical care (medications, wound care, medical equipment), emotional support, transportation, advocacy, household management, and financial management.</p>
            </div>
            <div key="The Physical and Emotional Toll" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">The Physical and Emotional Toll</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Caregiving is one of the most demanding roles a person can take on. Without adequate support, caregivers are at high risk for burnout, depression, anxiety, and physical health problems.</p>
            </div>
            <div key="You Are Not Alone" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">You Are Not Alone</h4>
              <p className="text-xs text-gray-500 leading-relaxed">More than 53 million Americans provide unpaid care to an adult or child with a disability. There is a large community of caregivers who understand your experience.</p>
            </div>
        </div>
      </section>

      <section id="action-plan" className="mb-10 scroll-mt-28" aria-labelledby="family-caregiver-action-plan">
        <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Start here</p><h2 id="family-caregiver-action-plan" className="mt-1 text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>A practical plan for your first two weeks</h2><p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">You do not need to solve everything at once. Start with the first two steps today, then use one card at a time. Each includes a plain-language action, what to prepare, and words you can use when you call.</p></div><a href="#print" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white hover:bg-teal-800"><CheckCircle className="h-4 w-4" />Use as a checklist</a></div>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACTION_STEPS.map((step, index) => <article key={step.title} className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"><div className="flex items-center justify-between gap-3"><span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-800">Step {index + 1} · {step.when}</span><CheckCircle className="h-4 w-4 text-teal-700" /></div><h3 className="mt-3 text-base font-bold text-gray-900">{step.title}</h3><div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-600"><p><strong className="text-gray-800">Do this:</strong> {step.action}</p><p><strong className="text-gray-800">Prepare:</strong> {step.bring}</p><p className="rounded-lg bg-slate-50 p-3 text-slate-700"><strong>Try saying:</strong> {step.ask}</p></div><Link href={step.href} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-teal-700 hover:text-teal-900">{step.link}<ChevronRight className="h-4 w-4" /></Link></article>)}
        </div>
        <div id="print" className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5"><div className="flex gap-3"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" /><div><h3 className="font-bold text-amber-950">When you need help sooner</h3><p className="mt-1 text-sm leading-relaxed text-amber-900">If you are overwhelmed, the care situation is becoming unsafe, or you need an urgent back-up, call a trusted provider, local crisis or emergency service, or 211 where available. For immediate danger, call your local emergency number. This page is a planning guide, not medical, legal, or eligibility advice.</p></div></div></div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <p className="text-gray-600 mb-5">Essential resources for family caregivers.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <a key="ARCH National Respite Network" href="https://archrespite.org/caregiver-resources/planning-for-respite/" target="_blank" rel="noreferrer" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:border-teal-300">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ARCH National Respite Network</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Plan a break before exhaustion; explore respite-planning resources and local options. <span className="font-semibold text-teal-700">Open resource <ExternalLink className="inline h-3 w-3" /></span></p>
            </a>
            <a key="Caregiver Action Network" href="https://www.caregiveraction.org/financial-and-legal-tools/" target="_blank" rel="noreferrer" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:border-teal-300">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Caregiver Action Network</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Use financial and legal tool guidance to prepare questions before a qualified consultation. <span className="font-semibold text-teal-700">Open resource <ExternalLink className="inline h-3 w-3" /></span></p>
            </a>
            <a key="Family Caregiver Alliance" href="https://www.caregiver.org/" target="_blank" rel="noreferrer" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:border-teal-300">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Family Caregiver Alliance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Find caregiver education, care-planning, wellness, respite, and legal or financial support resources. <span className="font-semibold text-teal-700">Open resource <ExternalLink className="inline h-3 w-3" /></span></p>
            </a>
            <div key="AARP Caregiving Resource Center" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AARP Caregiving Resource Center</h4>
              <p className="text-xs text-gray-500 leading-relaxed">aarp.org/caregiving — Tools, guides, and community for caregivers.</p>
            </div>
            <div key="211" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">211</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Call 211 or visit 211.org to find local caregiver support services.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
