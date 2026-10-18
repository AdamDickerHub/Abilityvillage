import { Link } from "wouter";
import PageLayout from "@/components/PageLayout";
import PrintShareBar from "@/components/PrintShareBar";
import SEO from "@/components/SEO";
import HubProductCollection from "@/components/HubProductCollection";
import { AppointmentPreparationCta } from "@/components/AppointmentPreparationCta";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";
import { Accessibility, AlertTriangle, BadgeCheck, ClipboardCheck, FileText, Globe2, HeartHandshake, Hotel, MapPinned, Plane, ShieldCheck, Stethoscope, WalletCards } from "lucide-react";

const navy = "oklch(0.22 0.06 240)";
const teal = "oklch(0.48 0.12 192)";
const orange = "oklch(0.72 0.15 55)";

const commonNeeds = [
  { icon: Stethoscope, title: "A second opinion or complex diagnosis", desc: "Plan care travel when a specialist center, multidisciplinary clinic, or rare-condition expertise is not available close to home." },
  { icon: HeartHandshake, title: "Coordinated pediatric or adult specialty care", desc: "Consider travel when several appointments can be coordinated around a child’s or adult’s medical, therapy, behavioral-health, or transition needs." },
  { icon: Accessibility, title: "Rehabilitation, assistive technology, or accessibility expertise", desc: "Some families travel for seating, mobility, communication, vision, hearing, rehabilitation, or complex equipment evaluations." },
  { icon: BadgeCheck, title: "Inclusive dental or procedural care", desc: "Sensory-friendly dentistry, hospital dentistry, anesthesia planning, and condition-specific care may require a regional referral." },
  { icon: FileText, title: "A service gap that needs a focused plan", desc: "Travel is sometimes considered when local care has long gaps, but continuity and aftercare should be confirmed before booking." },
  { icon: Globe2, title: "International care exploration", desc: "Care abroad can add licensing, infection-control, communication, insurance, travel, and follow-up questions that require extra planning." },
];

const planningSteps = [
  { number: "1", title: "Define the care question", desc: "Write the decision you need help with, the diagnosis or support need, what has already been tried, and what a successful trip would change." },
  { number: "2", title: "Verify the clinician and facility", desc: "Ask about qualifications, condition-specific experience, accreditation, accessibility, emergency protocols, interpreter access, and who will coordinate your records." },
  { number: "3", title: "Confirm the full cost and coverage path", desc: "Ask your plan about network status, referrals, prior authorization, travel benefits, what is excluded, and how a complication or follow-up visit would be handled." },
  { number: "4", title: "Build an access and travel plan", desc: "Confirm mobility support, equipment handling, medication storage, sensory needs, companion care, lodging, transport, service animals, and backup plans in writing." },
  { number: "5", title: "Protect continuity after the trip", desc: "Bring a concise care summary, request discharge records before leaving, and arrange who will handle medications, therapy, complications, and progress follow-up at home." },
];

const checklistGroups = [
  {
    icon: ClipboardCheck,
    title: "Provider and facility questions",
    items: ["Who is licensed to provide this care, and where can I verify it?", "How often does the team support this condition, procedure, or access need?", "What accessibility, communication, sensory, or caregiver supports are available?", "Who responds if there is a complication during or after the visit?"],
  },
  {
    icon: FileText,
    title: "Records and care continuity",
    items: ["What records, imaging, medication list, allergies, and care plan should I bring?", "Can the facility send a plain-language treatment summary to our local clinician?", "Who is responsible for follow-up once we return home?", "How will urgent care or a change in plan be communicated across teams?"],
  },
  {
    icon: WalletCards,
    title: "Cost and coverage questions",
    items: ["What is the total estimate, including tests, anesthesia, equipment, lodging, and follow-up?", "Which costs are covered, excluded, or subject to prior authorization?", "Does the plan cover travel or a medically necessary companion?", "What would happen financially if the trip must change or care becomes more complex?"],
  },
  {
    icon: Accessibility,
    title: "Access and travel support",
    items: ["Can the airline, hotel, ground transportation, and facility meet the needed access requirements?", "How will mobility devices, communication devices, feeding supplies, and medications be handled?", "Who can assist with transfers, personal care, sensory regulation, or overnight support?", "What is the emergency plan if travel is delayed or the person becomes unwell?"],
  },
];

export default function MedicalTourismPage() {
  return (
    <>
      <SEO
        title="Medical Tourism Resource Hub | Specialty Care Travel Planning"
        description="Plan specialty care travel across U.S. states or internationally with disability access, records, cost, coverage, and aftercare checklists."
        url="/medical-tourism"
        keywords="medical tourism disability, specialty care travel, accessible medical travel, second opinion travel, pediatric specialty travel"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is medical tourism?", "acceptedAnswer": { "@type": "Answer", "text": "Medical tourism includes travel within a country or across borders to receive planned medical or specialty care. Families should verify credentials, access needs, costs, records, and follow-up care before travel." } },
            { "@type": "Question", "name": "Can a family travel to another state for specialty care?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Families may travel to a regional center or specialist for a second opinion, evaluation, procedure, or coordinated care. Coverage, referrals, prior authorization, accessibility, and follow-up should be confirmed first." } },
            { "@type": "Question", "name": "What should a caregiver bring when traveling for care?", "acceptedAnswer": { "@type": "Answer", "text": "Bring a concise care summary, medication and allergy list, key records, device and support instructions, insurance details, and a written follow-up plan. Confirm records transfer and emergency contacts before departure." } },
          ],
        }}
      />
      <PageLayout
        section="resources"
        title="Medical Tourism Resource Hub"
        subtitle="Plan care travel with disability access, clear records, realistic costs, and a safe path back home."
        heroColor={teal}
        badge="Specialty Care · U.S. Travel · International Planning"
        hubTableOfContents="auto"
        hubSecondaryNavigation
        breadcrumb={[{ label: "Medical Tourism Resource Hub", href: "/medical-tourism" }]}
      >
	        <div className="py-16">
	        <div className="container space-y-16">
	          <AppointmentPreparationCta audience="specialty-care or travel-planning visit" accent="blue" />
	          <HubLocalDiscovery hubName="Specialty Care Travel" directoryQuery="specialty care travel disability support" description="Find local specialists, advocacy, records support, and disability services to help prepare care travel and follow-up plans." />
	          <section className="rounded-3xl border border-red-200 bg-red-50 p-6 md:p-8">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white"><AlertTriangle className="h-5 w-5" /></div>
                <div>
                  <h2 className="text-xl font-bold text-red-950" style={{ fontFamily: "'Playfair Display', serif" }}>Planned care travel is not an emergency plan</h2>
                  <p className="mt-2 max-w-4xl text-sm leading-relaxed text-red-900">For immediate danger, a medical emergency, or a mental-health crisis, use local emergency services or a crisis line. This hub helps families plan non-emergency specialty care travel; it does not recommend individual providers or replace medical, legal, or insurance advice.</p>
                </div>
              </div>
              <Link href="/medical-tourism/crisis-support#crisis-guide" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-800">
                Build a care-travel crisis plan
              </Link>
            </section>

            <section id="care-travel-need" className="scroll-mt-32">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="max-w-3xl">
                  <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Start with the need, not the destination</p>
                  <h2 className="mt-2 text-3xl font-bold" style={{ color: navy, fontFamily: "'Playfair Display', serif" }}>Common reasons families consider care travel</h2>
                  <p className="mt-3 text-lg leading-relaxed text-gray-700">Travel can make sense when it gives a person access to a more appropriate specialist, a coordinated evaluation, or a service that is not available locally. It should always include a realistic plan for access, records, costs, and aftercare.</p>
                </div>
                <PrintShareBar title="Medical Tourism & Specialty Care Travel Planning" accentColor={teal} />
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {commonNeeds.map(({ icon: Icon, title, desc }) => (
                  <article key={title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.12)" }}><Icon className="h-5 w-5" style={{ color: teal }} /></div>
                    <h3 className="mt-4 text-lg font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-700">{desc}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="grid gap-6 lg:grid-cols-2">
              <article className="rounded-3xl bg-[oklch(0.97_0.02_192)] p-7 md:p-9">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ backgroundColor: teal }}><MapPinned className="h-6 w-6" /></div>
                <h2 className="mt-5 text-2xl font-bold" style={{ color: navy, fontFamily: "'Playfair Display', serif" }}>Traveling within the United States</h2>
                <p className="mt-3 leading-relaxed text-gray-700">State-to-state travel may make specialty care more reachable, but coverage rules can still differ by plan and network. Confirm referral requirements, authorization, accessible lodging and transportation, records transfer, and who manages follow-up at home.</p>
                <div className="mt-5 rounded-2xl bg-white p-4 text-sm leading-relaxed text-gray-700"><strong>Ask first:</strong> Is there an in-network option? Does the plan offer case management or travel support for medically necessary care? Can the local clinician coordinate before and after the trip?</div>
              </article>
              <article className="rounded-3xl bg-[oklch(0.98_0.025_55)] p-7 md:p-9">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ backgroundColor: orange }}><Plane className="h-6 w-6" /></div>
                <h2 className="mt-5 text-2xl font-bold" style={{ color: navy, fontFamily: "'Playfair Display', serif" }}>Planning care outside the United States</h2>
                <p className="mt-3 leading-relaxed text-gray-700">International care adds questions about licensing, infection prevention, communication, records, travel insurance, emergency evacuation, accessibility, and return travel. Confirm the entire pathway in writing before committing.</p>
                <div className="mt-5 rounded-2xl bg-white p-4 text-sm leading-relaxed text-gray-700"><strong>Important:</strong> Medicare and Medicaid generally do not cover medical care outside the United States. Review your plan and any travel or evacuation coverage directly before you book.</div>
              </article>
            </section>

            <section id="care-travel-planning" className="scroll-mt-32">
	              <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Use before you book</p>
              <h2 className="mt-2 text-3xl font-bold" style={{ color: navy, fontFamily: "'Playfair Display', serif" }}>A five-step medical travel planning path</h2>
              <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                {planningSteps.map(({ number, title, desc }) => (
                  <article key={number} className="relative rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: number === "3" ? orange : teal }}>{number}</span>
                    <h3 className="mt-4 font-bold text-gray-900">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-700">{desc}</p>
                  </article>
                ))}
	              </div>
	            </section>

	            <HubProductCollection title="Optional books and practical resources" description="After you have a clear care and travel plan, explore general resources for records organization, accessibility, and travel details." queries={[{ label: "Medical travel planners", query: "medical travel planner organizer", note: "General planning resources to support records, appointments, and travel details." }, { label: "Care record organizers", query: "medical records organizer binder travel", note: "General tools for keeping care summaries, medications, and contacts together." }, { label: "Accessible travel resources", query: "accessible travel equipment organizers", note: "General equipment and organization aids to explore based on individual access needs." }]} />

            <section id="care-travel-checklist" className="scroll-mt-32 rounded-3xl border border-slate-100 bg-white p-6 md:p-10 shadow-sm">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Your planning checklist</p>
                <h2 className="mt-2 text-3xl font-bold" style={{ color: navy, fontFamily: "'Playfair Display', serif" }}>Questions that prevent avoidable surprises</h2>
                <p className="mt-3 text-lg leading-relaxed text-gray-700">Use these questions with the clinic, insurer, local care team, travel provider, and anyone who will support the person during the trip.</p>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {checklistGroups.map(({ icon: Icon, title, items }) => (
                  <article key={title} className="rounded-2xl border border-gray-100 p-5">
                    <div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.12)" }}><Icon className="h-5 w-5" style={{ color: teal }} /></div><h3 className="font-bold text-gray-900">{title}</h3></div>
                    <ul className="mt-4 space-y-3">
                      {items.map(item => <li key={item} className="flex gap-2 text-sm leading-relaxed text-gray-700"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: teal }} />{item}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <article className="rounded-3xl bg-[oklch(0.22_0.06_240)] p-7 text-white md:p-9">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15"><Hotel className="h-6 w-6" /></div>
                <h2 className="mt-5 text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Make accessibility part of every booking</h2>
                <p className="mt-3 leading-relaxed text-teal-50">A hospital may be accessible while the trip to it is not. Confirm the airline, airport support, ground transportation, room layout, bathroom equipment, medication refrigeration, device charging, service-animal rules, food needs, and overnight caregiver policies separately.</p>
                <p className="mt-4 rounded-2xl bg-white/10 p-4 text-sm leading-relaxed text-teal-50"><strong>Tip:</strong> Ask each provider to confirm accommodations in writing. A generic “accessible” label does not tell you whether the specific support you need is available.</p>
              </article>
              <article className="rounded-3xl border border-teal-100 bg-teal-50 p-7 md:p-9">
                <h2 className="text-2xl font-bold" style={{ color: navy, fontFamily: "'Playfair Display', serif" }}>Find the right starting point</h2>
                <p className="mt-3 leading-relaxed text-gray-700">Use the directory to identify local specialists and advocates who can help prepare a referral, compare care options, coordinate records, or build a practical follow-up plan.</p>
                <div className="mt-6 space-y-3">
                  <Link href="/directory?q=specialist" className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold shadow-sm" style={{ color: teal }}>Find specialty providers <span>→</span></Link>
                  <Link href="/dentistry" className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold shadow-sm" style={{ color: teal }}>Explore inclusive dentistry <span>→</span></Link>
                  <Link href="/technology/mobility" className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold shadow-sm" style={{ color: teal }}>Plan mobility and equipment support <span>→</span></Link>
                  <Link href="/advocates" className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold shadow-sm" style={{ color: teal }}>Find advocacy guidance <span>→</span></Link>
                </div>
              </article>
            </section>

            <section className="rounded-2xl border border-gray-100 bg-gray-50 p-6 text-sm leading-relaxed text-gray-600">
              <h2 className="font-bold text-gray-900">Reliable travel-health references</h2>
              <p className="mt-2">For international care and accessibility planning, review the <a className="font-semibold underline" style={{ color: teal }} href="https://wwwnc.cdc.gov/travel/page/medical-tourism" target="_blank" rel="noreferrer">CDC medical tourism guidance</a>, the <a className="font-semibold underline" style={{ color: teal }} href="https://www.cdc.gov/yellow-book/hcp/travelers-with-additional-considerations/travelers-with-disabilities.html" target="_blank" rel="noreferrer">CDC guidance for travelers with disabilities</a>, and the <a className="font-semibold underline" style={{ color: teal }} href="https://travel.state.gov/en/international-travel/planning/guidance/insurance.html" target="_blank" rel="noreferrer">U.S. Department of State insurance guidance</a>. Requirements and coverage can change, so verify details with the facility, insurer, and care team before travel.</p>
            </section>
          </div>
        </div>
      </PageLayout>
    </>
  );
}
