/* Ability Village — Inclusive Dentistry Resource Hub
 * Comprehensive content covering sensory-friendly care, sedation, oral health,
 * condition-specific guides, insurance/funding, and sub-page navigation.
 */
import PageLayout from "@/components/PageLayout";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";
import { Link } from "wouter";
import { useMemo, useState } from "react";
import { useGeo } from "@/contexts/GeoContext";
import {
  ArrowRight, CheckCircle, Phone, Smile, Shield, Heart, BookOpen,
  Globe, Star, AlertCircle, Lightbulb, ClipboardList, DollarSign,
  MapPin, Users, Clock, Zap
} from "lucide-react";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import HubProductCollection from "@/components/HubProductCollection";
import { AppointmentPreparationCta } from "@/components/AppointmentPreparationCta";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { trpc } from "@/lib/trpc";

const SUB_PAGES = [
  {
    href: "/dentistry/sensory-friendly",
    icon: Heart,
    title: "Sensory-Friendly Dentistry",
    desc: "Find dentists who offer dim lighting, weighted blankets, noise-canceling headphones, and visual schedules to reduce sensory overwhelm.",
    badge: "Most Popular",
    color: "oklch(0.55 0.15 200)",
  },
  {
    href: "/dentistry/sedation",
    icon: Shield,
    title: "Sedation Dentistry",
    desc: "Nitrous oxide, oral sedation, IV sedation, and general anesthesia options for patients who cannot tolerate standard dental procedures.",
    badge: "For Complex Needs",
    color: "oklch(0.48 0.12 192)",
  },
  {
    href: "/dentistry/oral-health",
    icon: Smile,
    title: "Oral Health Guides",
    desc: "Condition-specific oral health tips for autism, Down syndrome, cerebral palsy, and more — including adapted brushing techniques.",
    badge: "Condition-Specific",
    color: "oklch(0.60 0.15 140)",
  },
  {
    href: "/dentistry/insurance",
    icon: DollarSign,
    title: "Insurance & Funding",
    desc: "Medicaid dental coverage by state, NHS dental bands in the UK, provincial plans in Canada, and charitable dental programs worldwide.",
    badge: "Financial Help",
    color: "oklch(0.65 0.15 55)",
  },
  {
    href: "/dentistry/international",
    icon: Globe,
    title: "International Resources",
    desc: "Disability dental resources in Canada, UK, Australia, and Europe — including NHS special care dentistry and provincial programs.",
    badge: "Global Coverage",
    color: "oklch(0.55 0.15 260)",
  },
];

const CONDITION_GUIDES = [
  {
    condition: "Autism Spectrum Disorder",
    slug: "autism-spectrum-disorder",
    color: "oklch(0.55 0.15 200)",
    challenges: ["Sensory sensitivities to light, sound, and touch", "Difficulty sitting still for extended periods", "Strong gag reflex", "Resistance to new environments and routines"],
    tips: ["Request a pre-visit tour of the dental office", "Use visual schedules and social stories beforehand", "Ask for a quiet room and dimmed lighting", "Consider nitrous oxide for anxiety management"],
  },
  {
    condition: "Down Syndrome",
    slug: "down-syndrome",
    color: "oklch(0.60 0.15 140)",
    challenges: ["Higher risk of periodontal disease", "Missing or malformed teeth", "Tongue thrusting habits", "Increased risk of bruxism (teeth grinding)"],
    tips: ["Begin dental visits by age 1 or within 6 months of first tooth", "Use electric toothbrushes for more effective cleaning", "Regular periodontal monitoring every 3–4 months", "Ask about orthodontic evaluation early"],
  },
  {
    condition: "Cerebral Palsy",
    slug: "cerebral-palsy",
    color: "oklch(0.48 0.12 192)",
    challenges: ["Uncontrolled muscle movements make treatment difficult", "Drooling increases cavity risk", "Gastroesophageal reflux erodes enamel", "Difficulty with oral hygiene due to motor impairments"],
    tips: ["Use adaptive toothbrush handles or electric brushes", "Position the patient in a reclined wheelchair if transfer is difficult", "Consider a mouth prop to keep mouth open safely", "Fluoride varnish applications every 3 months"],
  },
  {
    condition: "Intellectual Disability",
    slug: "intellectual-disability",
    color: "oklch(0.65 0.15 55)",
    challenges: ["Difficulty understanding dental instructions", "Fear and anxiety about unfamiliar procedures", "Medication side effects causing dry mouth", "Limited ability to communicate pain"],
    tips: ["Use simple, concrete language and show-tell-do technique", "Build rapport over multiple short visits before treatment", "Involve caregivers in oral hygiene routines at home", "Watch for behavioral changes that may indicate dental pain"],
  },
  {
    condition: "ADHD",
    slug: "adhd",
    color: "oklch(0.72 0.15 55)",
    challenges: ["Difficulty sitting still during appointments", "Impulsivity can interrupt procedures", "Medications may cause dry mouth", "Poor oral hygiene habits due to executive function challenges"],
    tips: ["Schedule morning appointments when medication is most effective", "Use frequent breaks during procedures", "Weighted blankets can help with sensory regulation", "Electric toothbrushes with timers improve home hygiene"],
  },
  {
    condition: "Epilepsy",
    slug: "epilepsy",
    color: "oklch(0.55 0.15 260)",
    challenges: ["Seizure medications cause gum overgrowth (gingival hyperplasia)", "Risk of dental injury during a seizure", "Dry mouth from anticonvulsants increases cavity risk", "Emergency protocols must be in place"],
    tips: ["Inform the dentist of seizure type, frequency, and medications", "Ensure dentist has a seizure emergency protocol", "More frequent cleanings to manage gingival hyperplasia", "Use fluoride toothpaste and rinse daily to combat dry mouth"],
  },
];

const PREP_TIPS = [
  { icon: Clock, title: "Book a Pre-Visit Tour", desc: "Many sensory-friendly practices offer a free 'meet the team' visit before the first appointment so the patient can explore the chair, tools, and sounds without pressure." },
  { icon: BookOpen, title: "Use Social Stories", desc: "Create or download a simple social story (3–5 pages with pictures) showing each step of a dental visit. Read it together daily in the week before the appointment." },
  { icon: Lightbulb, title: "Bring Comfort Items", desc: "Sunglasses for bright lights, noise-canceling headphones, a favorite fidget toy, or a weighted lap pad can all significantly reduce sensory distress during the visit." },
  { icon: ClipboardList, title: "Complete a Health History Form", desc: "Fill out a detailed health history including all medications, allergies, behavioral triggers, communication style, and what has worked or not worked at past visits." },
  { icon: Users, title: "Involve the Care Team", desc: "Share the dentist's contact information with therapists, teachers, and other providers. A coordinated approach — especially for patients with complex needs — leads to better outcomes." },
  { icon: Zap, title: "Desensitization Practice", desc: "Practice at home: let the patient explore a toothbrush, mirror, and dental floss. For young children, play 'dentist' with stuffed animals to normalize the experience." },
];

const OPEN_DENTAL_CHAIR_STEPS = [
  {
    step: "1",
    title: "Share what helps before the appointment",
    description: "Tell the office how the patient communicates, what can be difficult, what supports work, and whether a caregiver or AAC device should be included. A short pre-visit call can prevent the family from repeating the same information at check-in.",
  },
  {
    step: "2",
    title: "Agree on a predictable visit plan",
    description: "Ask about a quiet arrival, shorter or longer visit options, a low-pressure introduction, sensory changes, wait-time supports, breaks, and a simple stop or pause signal. Put the plan in writing when possible and check it with the patient in an accessible way.",
  },
  {
    step: "3",
    title: "Ask about fit, scope, and the next referral",
    description: "Confirm which services the practice currently provides and what happens if the patient needs a setting, specialist, sedation assessment, or hospital-based care that the office does not provide. A useful referral should include a clear handoff, not simply a dead end.",
  },
];

const ACCOMMODATION_EXAMPLES = [
  {
    label: "Quieter arrival",
    detail: "Examples to ask about include a first or last appointment, waiting in a car or quiet space, and a shorter check-in process when the office can arrange it.",
  },
  {
    label: "Sensory changes",
    detail: "Ask whether lighting, noise, scents, tools, or the pace of explanations can be adjusted when clinically appropriate. Sunglasses, headphones, or a familiar comfort item may also help some patients.",
  },
  {
    label: "Communication & choice",
    detail: "A patient may use AAC, a visual schedule, one-step language, extra processing time, or a simple choice and pause system. Ask what the team can review before the visit.",
  },
  {
    label: "Break or stop plan",
    detail: "Before treatment starts, agree on how the patient or caregiver can request a pause. The dental team determines when a procedure can safely pause or needs another clinical approach.",
  },
];

const FUNDING_OPTIONS = [
  {
    region: "🇺🇸 USA",
    color: "oklch(0.55 0.15 200)",
    options: [
      { name: "Medicaid EPSDT", desc: "Children under 21 are entitled to comprehensive dental care under Early and Periodic Screening, Diagnostic, and Treatment (EPSDT) — regardless of state." },
      { name: "Adult Medicaid Dental", desc: "Coverage varies by state. About 17 states offer comprehensive adult dental; others cover emergency only. Check your state Medicaid office." },
      { name: "Dental Schools", desc: "Accredited dental schools provide care at 50–70% lower cost, supervised by licensed faculty. Many have special care clinics for patients with disabilities." },
      { name: "Special Olympics SOFit", desc: "The Special Olympics Special Smiles program provides free dental screenings and referrals at state games events." },
    ],
  },
  {
    region: "🇨🇦 Canada",
    color: "oklch(0.48 0.12 192)",
    options: [
      { name: "Canadian Dental Care Plan", desc: "Federal plan launched 2024 covers uninsured Canadians with household income under $90,000, including adults with disabilities." },
      { name: "Provincial Programs", desc: "Most provinces have supplemental dental programs for social assistance recipients and children. Contact your provincial health authority." },
      { name: "Assistive Devices Program (ON)", desc: "Ontario's ADP covers some dental appliances. Similar programs exist in BC, AB, and QC for people with disabilities." },
    ],
  },
  {
    region: "🇬🇧 UK",
    color: "oklch(0.60 0.15 140)",
    options: [
      { name: "NHS Special Care Dentistry", desc: "NHS provides free dental treatment for people with disabilities who cannot access general dental services. Referral through your GP or community dental service." },
      { name: "NHS Band Charges", desc: "Standard NHS dental treatment is available in 3 bands (£26.80–£319.10 in 2024). Patients on certain benefits receive free treatment." },
      { name: "Community Dental Services", desc: "Every NHS region has a Community Dental Service providing domiciliary (home visit) dental care for housebound patients." },
    ],
  },
  {
    region: "🇦🇺 Australia",
    color: "oklch(0.65 0.15 55)",
    options: [
      { name: "Child Dental Benefits Schedule", desc: "Up to $1,095 in benefits over 2 years for eligible children aged 2–17 for basic dental services." },
      { name: "Public Dental Services", desc: "State and territory public dental services provide care for eligible adults including those with disabilities and Health Care Card holders." },
      { name: "NDIS Dental Support", desc: "The NDIS may fund dental supports if directly related to a participant's disability — discuss with your NDIS planner." },
    ],
  },
];

const NEW_YORK_MEDICAID_DENTIST_DIRECTORY_HREF = "/directory?region=usa&state=NY&type=Professional&profession=Dentist&insurance=Medicaid";
const NEW_YORK_DENTIST_DIRECTORY_HREF = "/directory?region=usa&state=NY&type=Professional&profession=Dentist";
const NEW_YORK_MEDICAID_DENTIST_QUERY = {
  region: "usa",
  state: "NY",
  type: "Professional" as const,
  profession: "Dentist",
  insurance: "Medicaid",
  sortBy: "relevance" as const,
  limit: 1,
  offset: 0,
};

export default function DentistryPage() {
  const { country: detectedCountry, state: detectedState } = useGeo();
  const [showInternationalFunding, setShowInternationalFunding] = useState(false);
  const newYorkMedicaidDentistQuery = trpc.directory.search.useQuery(NEW_YORK_MEDICAID_DENTIST_QUERY, {
    staleTime: 30_000,
  });
  const newYorkMedicaidDentistCount = newYorkMedicaidDentistQuery.data?.total;
  const hasNewYorkMedicaidDentistMatches = typeof newYorkMedicaidDentistCount === "number" && newYorkMedicaidDentistCount > 0;
  const newYorkMedicaidDentistLabel = hasNewYorkMedicaidDentistMatches
    ? `${newYorkMedicaidDentistCount} New York Dentist + Medicaid ${newYorkMedicaidDentistCount === 1 ? "match" : "matches"}`
    : "New York Dentist + Medicaid directory";
  const localizedFundingOptions = useMemo(() => {
    if (showInternationalFunding || !detectedCountry) return FUNDING_OPTIONS;
    const normalizedCountry = detectedCountry.toLowerCase();
    const matching = FUNDING_OPTIONS.filter(option =>
      (normalizedCountry.includes("united states") && option.region.includes("USA")) ||
      (normalizedCountry.includes("canada") && option.region.includes("Canada")) ||
      ((normalizedCountry.includes("united kingdom") || normalizedCountry.includes("ireland")) && option.region.includes("UK")) ||
      (normalizedCountry.includes("australia") && option.region.includes("Australia"))
    );
    return matching.length > 0 ? matching : FUNDING_OPTIONS;
  }, [detectedCountry, showInternationalFunding]);

  return (
    <>
      <SEO
        title="Dentistry Resource Hub — Ability Village"
        description="Find sensory-friendly dentists, sedation options, and oral health guides for people with disabilities. Covers autism, Down syndrome, cerebral palsy, and more."
        url="/dentistry"
        keywords="sensory-friendly dentist, disability dentistry, sedation dentistry, special needs dental care, autism dentist"
        breadcrumbs={[{ name: "Dentistry Resource Hub", url: "/dentistry" }]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How do I find a sensory-friendly dentist for my child with autism?", "acceptedAnswer": { "@type": "Answer", "text": "Search for dentists who specialize in patients with special needs or who offer sensory accommodations — dim lighting, weighted blankets, noise-canceling headphones, and visual schedules. Ask your child's pediatrician or autism specialist for referrals, or search the Ability Village directory for sensory-friendly dental practices." } },
            { "@type": "Question", "name": "What is sedation dentistry and is it safe for people with disabilities?", "acceptedAnswer": { "@type": "Answer", "text": "Sedation dentistry uses nitrous oxide, oral sedation, IV sedation, or general anesthesia to help patients who cannot tolerate standard dental procedures. It is safe when administered by trained professionals. General anesthesia is typically performed in a hospital setting for patients with significant behavioral or medical needs." } },
            { "@type": "Question", "name": "Does Medicaid cover dental care for adults with disabilities?", "acceptedAnswer": { "@type": "Answer", "text": "Medicaid dental coverage for adults varies significantly by state. Some states cover emergency dental only; others cover comprehensive care. Children with disabilities are covered under EPSDT. Contact your state Medicaid office or a dental school for low-cost options if coverage is limited." } }
          ]
        }}
      />
      <PageLayout
        section="community"
        title="Dentistry Resource Hub"
        subtitle="Sensory-friendly dental practices, sedation options, condition-specific oral health guides, and funding resources for people with disabilities across 100+ countries."
        heroImage="/manus-storage/section-dentistry_f5baa58d.jpg"
        heroColor="oklch(0.48 0.12 192)"
        badge="Sensory-Friendly · Sedation · Pediatric · International"
        hubTableOfContents={[
          { label: "Sign the Dental Access petition", href: "#dental-petition-notice-heading" },
          { label: "Plan the next dental visit", href: "#sensory-dentist-start-heading" },
          { label: "Find New York Dentist + Medicaid matches", href: NEW_YORK_MEDICAID_DENTIST_DIRECTORY_HREF },
          { label: "Use the Open the Dental Chair pathway", href: "#open-dental-chair-pathway" },
        ]}
        breadcrumb={[{ label: "Dentistry Resource Hub", href: "/dentistry" }]}
      >
	        <div className="py-16">
	          <div className="container space-y-20">
	            <section aria-labelledby="dental-petition-notice-heading" className="overflow-hidden rounded-3xl border-2 border-amber-400 bg-slate-950 p-6 text-white shadow-lg sm:p-8">
	              <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
	                <div>
	                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-200">Dental Access for Every Ability petition</p>
	                  <h2 id="dental-petition-notice-heading" className="mt-2 text-3xl font-bold leading-tight sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>Help make inclusive dental care easier to find.</h2>
	                  <p className="mt-4 max-w-2xl text-base leading-7 text-slate-100">The petition brings together families, self-advocates, dental professionals, and community partners to support practical changes in accessible dental care.</p>
	                  <Link href="/petiton_for_dental_care" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"><Users className="h-4 w-4" />Read &amp; sign the petition <ArrowRight className="h-4 w-4" /></Link>
	                </div>
		                <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
		                  <h3 className="text-lg font-bold text-white">Looking for care now?</h3>
		                  <p className="mt-2 text-sm leading-6 text-slate-100">The petition is a campaign for better access. Use the directory and call each office directly to confirm current supports, availability, and fit.</p>
		                  <Link href={NEW_YORK_MEDICAID_DENTIST_DIRECTORY_HREF} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-amber-200 underline underline-offset-4 hover:text-white"><MapPin className="h-4 w-4" />Browse New York Dentist + Medicaid matches</Link>
		                </div>
	              </div>
	            </section>
	            <section className="overflow-hidden rounded-3xl border border-teal-200 bg-teal-50" aria-labelledby="sensory-dentist-start-heading">
	              <div className="grid gap-0 lg:grid-cols-[1.2fr_.8fr]">
	                <div className="p-7 sm:p-9">
	                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Start here for a calmer visit</p>
	                  <h2 id="sensory-dentist-start-heading" className="mt-2 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>Finding a sensory-friendly dentist</h2>
		                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700">A good first conversation can help an office prepare for sensory, communication, mobility, behavioral, and medical needs. Use the guide to plan questions, request a low-pressure introduction, and identify practical accommodations before booking.</p>
		                  <div className="mt-6 flex flex-wrap gap-3">
		                    <Link href="/dentistry/sensory-friendly" className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-800"><Heart className="h-4 w-4" />Open sensory-friendly dentist guide <ArrowRight className="h-4 w-4" /></Link>
		                    <Link href={NEW_YORK_MEDICAID_DENTIST_DIRECTORY_HREF} className="inline-flex items-center gap-2 rounded-xl border border-teal-300 bg-white px-5 py-3 text-sm font-bold text-teal-900 transition-colors hover:bg-teal-100"><MapPin className="h-4 w-4" />Browse New York Dentist + Medicaid matches</Link>
                  </div>
                </div>
                <Link href="/petiton_for_dental_care" className="group relative isolate min-h-[330px] overflow-hidden bg-slate-950 p-7 text-white sm:p-9" aria-label="Open the Dental Access for Every Ability petition for special-needs dental care">
                  <img src="/manus-storage/dental-access-petition-special-needs_f8f8c8fb.jpg" alt="A wheelchair user, caregiver, and dentist preparing together for an inclusive dental visit" className="absolute inset-0 -z-10 h-full w-full object-cover object-right" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/35" aria-hidden="true" />
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-100">Dental Access petition</p>
                  <h3 className="mt-2 max-w-sm text-2xl font-bold leading-tight">Special-needs dentistry should be easier to find.</h3>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-slate-100">Support the Dental Access for Every Ability petition for more inclusive dental care, stronger provider support, and clearer pathways for families.</p>
                  <span className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-teal-900 transition-colors group-hover:bg-teal-50"><Users className="h-4 w-4" />Open the petition <ArrowRight className="h-4 w-4" /></span>
                  <p className="mt-5 max-w-sm text-xs leading-5 text-slate-200">Signing is optional. The petition shows only an aggregate supporter count publicly.</p>
                </Link>
              </div>
            </section>
	            <section id="open-dental-chair-pathway" className="rounded-3xl border-2 border-slate-800 bg-white p-7 sm:p-9" aria-labelledby="open-dental-chair-heading">
	              <div className="grid gap-8 lg:grid-cols-[.82fr_1.18fr] lg:items-start">
	                <div>
	                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-800">Open the Dental Chair family access pathway</p>
	                  <h2 id="open-dental-chair-heading" className="mt-2 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>Plan the visit around the person—not just the procedure</h2>
	                  <p className="mt-4 text-base leading-relaxed text-slate-700">The Open the Dental Chair guide highlights a practical question for every family and dental team: what support will help this person receive safe, effective care? Use this short pathway to prepare for a conversation with an office. It does not replace a dental assessment or the office’s clinical judgment.</p>
	                  <div className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-5">
	                    <h3 className="font-bold text-slate-950">What this does—and does not—mean</h3>
	                    <p className="mt-2 text-sm leading-6 text-slate-700">Ability Village shares this family-facing preparation guide; it is not a provider certification or a clinical recommendation. Confirm current services, accessibility, insurance participation, and care fit directly with each office.</p>
	                  </div>
	                </div>
	                <div className="space-y-3">
	                  {OPEN_DENTAL_CHAIR_STEPS.map(({ step, title, description }) => (
	                    <article key={step} className="grid grid-cols-[2.6rem_1fr] gap-4 rounded-2xl border border-slate-300 bg-slate-50 p-5">
	                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white" aria-hidden="true">{step}</span>
	                      <div>
	                        <h3 className="text-base font-bold text-slate-950">{title}</h3>
	                        <p className="mt-1 text-sm leading-6 text-slate-700">{description}</p>
	                      </div>
	                    </article>
	                  ))}
	                  <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
	                    <div className="flex items-start justify-between gap-3">
	                      <div>
	                        <h3 className="text-base font-bold text-slate-950">Common accommodation examples</h3>
	                        <p className="mt-1 text-sm leading-6 text-slate-700">Select an example for a quick conversation starter. These are ideas to discuss, not services every practice can provide.</p>
	                      </div>
	                      <Lightbulb className="h-5 w-5 shrink-0 text-slate-900" aria-hidden="true" />
	                    </div>
	                    <div className="mt-4 flex flex-wrap gap-2" aria-label="Accommodation examples">
	                      {ACCOMMODATION_EXAMPLES.map(({ label, detail }) => (
	                        <Tooltip key={label}>
	                          <TooltipTrigger asChild>
	                            <button type="button" className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-800 bg-white px-3 py-2 text-xs font-bold text-slate-950 outline-none transition-colors hover:bg-slate-100 focus-visible:ring-4 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2" aria-label={`${label}: show example`}>
	                              {label}<span aria-hidden="true">?</span>
	                            </button>
	                          </TooltipTrigger>
	                          <TooltipContent side="bottom" sideOffset={8} className="max-w-xs border border-slate-700 bg-slate-950 px-3 py-2 text-sm leading-5 text-white shadow-lg">
	                            {detail}
	                          </TooltipContent>
	                        </Tooltip>
	                      ))}
	                    </div>
	                  </div>
	                  <div className="flex flex-wrap gap-3 pt-2">
	                    <Link href="/dentistry/sensory-friendly" className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-700"><ClipboardList className="h-4 w-4" />Use the dental-visit questions <ArrowRight className="h-4 w-4" /></Link>
		                    <Link href={NEW_YORK_MEDICAID_DENTIST_DIRECTORY_HREF} className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-800 bg-white px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-slate-100"><MapPin className="h-4 w-4" />View New York Dentist + Medicaid matches</Link>
	                  </div>
	                </div>
	              </div>
	              <p className="mt-7 border-t border-slate-200 pt-5 text-xs leading-5 text-slate-600">For background on individualized care, accommodation, coordination, and referral decisions, review the <a className="font-bold text-slate-900 underline underline-offset-2" href="https://www.aapd.org/research/oral-health-policies--recommendations/management-of-dental-patients-with-special-health-care-needs/" target="_blank" rel="noreferrer">American Academy of Pediatric Dentistry’s guidance for patients with special health care needs</a> and the <a className="font-bold text-slate-900 underline underline-offset-2" href="https://www.nidcr.nih.gov/health-info/developmental-disabilities" target="_blank" rel="noreferrer">National Institute of Dental and Craniofacial Research’s developmental-disabilities oral-health resources</a>.</p>
	            </section>
		          <HubLocalDiscovery hubName="dental care" directoryQuery="" defaultProfession="Dentist" defaultCountry="United States" defaultStateOrProvince="New York" defaultInsurance="Medicaid" description="Start with the published New York Dentist + Medicaid matches. You can change location or add a condition, age, telehealth, or accessibility filter when it is useful to you, then use this hub’s preparation and funding resources." professionalOnly />
	          <section id="new-york-special-needs-dentistry" className="rounded-2xl border border-teal-100 bg-teal-50 p-6 sm:p-8">
	              <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-start">
	                <div>
	                  <p className="text-sm font-bold uppercase tracking-[0.14em] text-teal-800">{detectedState === "New York" ? "Your New York discovery focus" : "New York discovery focus"}</p>
	                  <h2 className="mt-2 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Special-needs dentistry in New York</h2>
	                  <p className="mt-3 max-w-2xl text-slate-700">Use the New York dental directory to find published listings, then call the office to confirm fit. We are expanding coverage through source review, and every new candidate is checked privately before it can appear publicly.</p>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-teal-950"><strong>Start with the Dentist + Medicaid filter.</strong> {typeof newYorkMedicaidDentistCount !== "number" ? "The directory will show complete published dentist records when its check finishes." : hasNewYorkMedicaidDentistMatches ? `It currently finds ${newYorkMedicaidDentistCount} complete published dentist ${newYorkMedicaidDentistCount === 1 ? "record" : "records"} in New York.` : "No complete published dentist record currently matches both filters in New York; we do not substitute general medical listings."} A published insurance detail is a discovery signal—not confirmation of current plan participation, covered care, or appointment availability.</p>
	                  <div className="mt-5 flex flex-wrap gap-3">
	                    <Link data-testid="ny-dentist-medicaid-directory-link" href={NEW_YORK_MEDICAID_DENTIST_DIRECTORY_HREF} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-800"><MapPin className="h-4 w-4" />View {newYorkMedicaidDentistLabel}</Link>
	                    <Link href={NEW_YORK_DENTIST_DIRECTORY_HREF} className="inline-flex items-center gap-2 rounded-xl border border-teal-300 bg-white px-5 py-3 text-sm font-bold text-teal-800 transition hover:bg-teal-100"><Smile className="h-4 w-4" />Browse New York Dentist matches</Link>
	                    <Link href="/directory?region=usa&state=NY&type=Professional&service=special-needs%20dental%20care&sedation=published" className="inline-flex items-center gap-2 rounded-xl border border-teal-300 bg-white px-5 py-3 text-sm font-bold text-teal-800 transition hover:bg-teal-100"><Shield className="h-4 w-4" />Published sedation options</Link>
	                    <Link href="/directory?region=usa&state=NY&type=Professional&service=Published%20oral-surgery%20or%20extraction%20service" className="inline-flex items-center gap-2 rounded-xl border border-teal-300 bg-white px-5 py-3 text-sm font-bold text-teal-800 transition hover:bg-teal-100"><Smile className="h-4 w-4" />Published oral-surgery options</Link>
	                    <Link href="/dentistry/sedation" className="inline-flex items-center gap-2 rounded-xl border border-teal-300 bg-white px-5 py-3 text-sm font-bold text-teal-800 transition hover:bg-teal-100"><Shield className="h-4 w-4" />Review sedation questions</Link>
	                  </div>
	                </div>
	                <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-teal-100">
	                  <h3 className="font-bold text-slate-900">Ask every office before booking</h3>
	                  <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-700">
	                    <li><strong>Experience:</strong> Do you support the patient’s communication, sensory, mobility, or medical needs?</li>
	                    <li><strong>Sedation:</strong> Which options are available, who provides them, and where are they delivered?</li>
	                    <li><strong>Complex care:</strong> Can you provide extractions or oral surgery, or refer to a hospital-based team?</li>
	                    <li><strong>Access:</strong> Are you accepting new patients, and what is the current consultation or treatment timeline?</li>
	                  </ul>
	                  <p className="mt-4 text-xs leading-5 text-slate-500">Wait times change frequently. Ability Village records only provider-published scheduling information and otherwise labels timing as “call to ask.”</p>
	                </div>
	              </div>
	            </section>
	            <HubProductCollection title="Books and practical resources" description="Explore general sensory-friendly oral-care, visual-preparation, and daily dental-support resources alongside the free checklists and provider guides in this hub." queries={[{ label: "Sensory-friendly oral care", query: "sensory friendly dental care tools disability", note: "General oral-care resources to explore based on individual sensory needs." }, { label: "Dental visit preparation", query: "dental visit visual schedule children special needs", note: "General communication and preparation aids for discussing a dental visit." }, { label: "Daily oral-care support", query: "adaptive toothbrush oral care disability", note: "General daily-living oral-care resources to compare with a dental professional." }]} />
	            <AppointmentPreparationCta audience="dental visit" accent="teal" />

	            {/* ── STATS BAR ── */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: "1 in 3", label: "People with disabilities have unmet dental needs" },
                { value: "3×", label: "Higher rate of untreated tooth decay vs. general population" },
                { value: "50+", label: "Dental schools with special care clinics in the USA" },
                { value: "100+", label: "Countries covered in our international dental guides" },
              ].map(({ value, label }) => (
                <div key={label} className="text-center p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
                  <div className="text-3xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.48 0.12 192)" }}>{value}</div>
                  <div className="text-sm text-gray-500 leading-snug">{label}</div>
                </div>
              ))}
            </div>

            {/* ── SUB-PAGE NAVIGATION CARDS ── */}
            <section>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Explore the Hub</span>
              </div>
              <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Everything You Need in One Place
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SUB_PAGES.map(({ href, icon: Icon, title, desc, badge, color }) => (
                  <Link
                    key={href}
                    href={href}
                    className="group p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: color }}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: color }}>{badge}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[oklch(0.48_0.12_192)] transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{desc}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color }}>
                      Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* ── CONDITION-SPECIFIC GUIDES ── */}
            <section>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Condition-Specific</span>
              </div>
              <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Dental Challenges by Condition
              </h2>
              <p className="text-gray-600 text-lg mb-8 max-w-2xl">
                Different disabilities create different dental challenges. Here's what to know — and what to ask your dentist — for the most common conditions.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CONDITION_GUIDES.map(({ condition, slug, color, challenges, tips }) => (
                  <div key={slug} className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{condition}</h3>
                      <Link href={`/conditions/${slug}`} className="text-xs font-semibold px-3 py-1 rounded-full text-white" style={{ backgroundColor: color }}>
                        Full Guide →
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <AlertCircle className="h-4 w-4 flex-shrink-0" style={{ color: "oklch(0.65 0.15 30)" }} />
                          <span className="text-xs font-bold uppercase tracking-wide text-gray-500">Common Challenges</span>
                        </div>
                        <ul className="space-y-1.5">
                          {challenges.map((c, i) => (
                            <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                              <span className="mt-0.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "oklch(0.65 0.15 30)" }} />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="h-4 w-4 flex-shrink-0" style={{ color }} />
                          <span className="text-xs font-bold uppercase tracking-wide text-gray-500">What Helps</span>
                        </div>
                        <ul className="space-y-1.5">
                          {tips.map((t, i) => (
                            <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                              <span className="mt-0.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── PREPARING FOR A DENTAL VISIT ── */}
            <section>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Before the Appointment</span>
              </div>
              <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Preparing for a Dental Visit
              </h2>
              <p className="text-gray-600 text-lg mb-8 max-w-2xl">
                Preparation is the single most effective way to reduce dental anxiety and improve outcomes for people with disabilities.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {PREP_TIPS.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                      <Icon className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1.5">{title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── FUNDING & INSURANCE ── */}
            <section>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Financial Help</span>
              </div>
	              <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
	                {detectedCountry && !showInternationalFunding ? `Funding & Insurance for ${detectedCountry}` : "Funding & Insurance by Country"}
	              </h2>
	              <p className="text-gray-600 text-lg mb-8 max-w-2xl">
	                Dental care for people with disabilities can be expensive. {detectedCountry && !showInternationalFunding ? "Start with the options most relevant to your detected country, then expand the view if you need to compare other systems." : "Explore the available support pathways and verify eligibility directly with the named program."}
	              </p>
	              {detectedCountry && <button type="button" onClick={() => setShowInternationalFunding(value => !value)} className="mb-5 rounded-lg border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800 transition-colors hover:bg-teal-100">{showInternationalFunding ? `Show ${detectedCountry} options first` : "Compare international funding options"}</button>}
	              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
	                {localizedFundingOptions.map(({ region, color, options }) => (
                  <div key={region} className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
                    <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>{region}</h3>
                    <div className="space-y-3">
                      {options.map(({ name, desc }) => (
                        <div key={name} className="flex gap-3">
                          <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: color }} />
                          <div>
                            <div className="font-semibold text-sm text-gray-900">{name}</div>
                            <div className="text-sm text-gray-600 leading-relaxed">{desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Link href="/dentistry/insurance" className="inline-flex items-center gap-1.5 text-sm font-semibold mt-4" style={{ color }}>
                      Full insurance guide <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* ── FIND A DENTIST CTA ── */}
            <section className="p-8 rounded-2xl" style={{ background: "linear-gradient(135deg, oklch(0.55 0.15 200) 0%, oklch(0.48 0.12 192) 100%)" }}>
              <div className="flex flex-col md:flex-row items-center gap-6">
		                <div className="flex-1 text-white">
		                  <div className="flex items-center gap-2 mb-2">
		                    <MapPin className="h-5 w-5" />
		                    <span className="text-sm font-semibold uppercase tracking-wide text-white/80">New York directory default</span>
		                  </div>
		                  <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
		                    Start with New York Dentist + Medicaid matches
		                  </h3>
		                  <p className="text-white/85 text-sm leading-relaxed">
		                    Begin with published Dentist records in New York that include a Medicaid detail. Then confirm current plan participation, availability, supports, and care fit directly with each office.
		                  </p>
		                </div>
		                <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
		                  <Link
		                    href={NEW_YORK_MEDICAID_DENTIST_DIRECTORY_HREF}
		                    className="px-6 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-sm text-center"
		                    style={{ color: "oklch(0.48 0.12 192)" }}
		                  >
		                    View New York matches
                  </Link>
                  <Link
                    href="/dentistry/sensory-friendly"
                    className="px-6 py-3 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all text-center"
                  >
                    Use Our Checklist
                  </Link>
                </div>
              </div>
            </section>

            {/* ── PEOPLE ALSO ASK ── */}
            <PeopleAlsoAsk
              accentColor="oklch(0.55 0.15 200)"
              items={[
                { question: "How do I find a sensory-friendly dentist for my child with autism?", answer: "Search for dentists who specialize in patients with special needs or who offer sensory accommodations — dim lighting, weighted blankets, noise-canceling headphones, and visual schedules. Ask your child's pediatrician or autism specialist for referrals, or search the Ability Village directory for sensory-friendly dental practices." },
                { question: "What is sedation dentistry and is it safe for people with disabilities?", answer: "Sedation dentistry uses nitrous oxide, oral sedation, IV sedation, or general anesthesia to help patients who cannot tolerate standard dental procedures. It is safe when administered by trained professionals. General anesthesia is typically performed in a hospital setting for patients with significant behavioral or medical needs." },
                { question: "Does Medicaid cover dental care for adults with disabilities?", answer: "Medicaid dental coverage for adults varies significantly by state. Some states cover emergency dental only; others cover comprehensive care. Children with disabilities are covered under EPSDT. Contact your state Medicaid office or a dental school for low-cost options if coverage is limited." },
                { question: "What oral health problems are common in people with disabilities?", answer: "People with disabilities have higher rates of tooth decay, gum disease, and tooth loss due to medication side effects (dry mouth), difficulty with oral hygiene, sensory sensitivities, and limited access to dental care. Regular preventive care and adapted oral hygiene tools can significantly reduce these risks." },
                { question: "How do I prepare my child with a disability for their first dental visit?", answer: "Schedule a pre-visit tour of the dental office, read social stories about dental visits in the days before, bring comfort items like sunglasses and headphones, and choose a dentist who specializes in patients with special needs. Desensitization visits — where the child just sits in the chair without treatment — can also help." },
              ]}
            />

            {/* ── DENTAL QUESTIONS CHECKLIST CTA ── */}
            <div className="p-6 rounded-2xl border-2 flex flex-col sm:flex-row items-start sm:items-center gap-5" style={{ borderColor: "oklch(0.60 0.15 200)", backgroundColor: "oklch(0.97 0.02 200)" }}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.60 0.15 200)" }}>
                <span className="text-2xl">📋</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">Not sure what to ask a dentist?</h3>
                <p className="text-sm text-gray-600">Use our free interactive checklist to compare up to 3 dental offices side-by-side — covering services, sedation, Medicaid, and sensory accommodations. Your answers are saved automatically.</p>
              </div>
              <Link
                href="/dentistry/sensory-friendly"
                className="flex-shrink-0 px-5 py-2.5 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-sm whitespace-nowrap"
                style={{ backgroundColor: "oklch(0.60 0.15 200)" }}
              >
                Use Free Checklist →
              </Link>
            </div>

            {/* ── NEED MORE HELP ── */}
            <div className="p-8 rounded-2xl text-center" style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.48 0.12 192)cc 100%)" }}>
              <Phone className="h-8 w-8 text-white/80 mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                Need More Help?
              </h3>
              <p className="text-white/85 mb-6 max-w-lg mx-auto">Our team can help you find the right dental resources, locate a specialist in your area, or navigate insurance coverage for disability dental care.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/contact" className="px-6 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ color: "oklch(0.48 0.12 192)" }}>
                  Contact Us
                </Link>
		                <Link href={NEW_YORK_MEDICAID_DENTIST_DIRECTORY_HREF} className="px-6 py-3 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
		                  New York Dentist + Medicaid
                </Link>
                <Link href="/dentistry/insurance" className="px-6 py-3 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                  Insurance Guide
                </Link>
              </div>
            </div>

          </div>
        </div>
      </PageLayout>
    </>
  );
}
