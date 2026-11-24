/* Ability Village Veterans Page — Enhanced */
import PageLayout from "@/components/PageLayout";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";
import { Link } from "wouter";
import AccordionList from "@/components/AccordionList";
import PrintShareBar from "@/components/PrintShareBar";
import OrgFilterBar, { OrgItem } from "@/components/OrgFilterBar";
import {
  Shield, Star, Heart, Users, ChevronRight, ArrowRight, Phone, BookOpen,
} from "lucide-react";
import {
  Brain, DollarSign, Car, Briefcase, Scale, Globe, Building2, AlertTriangle, ExternalLink, FileText
} from "lucide-react";
import RelatedResources from "@/components/RelatedResources";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import HubProductCollection from "@/components/HubProductCollection";
import { ConditionToHubCards } from "@/components/ConditionToHubCards";
import VeteransHubGuideFinder from "@/components/VeteransHubGuideFinder";
import { VETERANS_TOP_50, veteransIssueAnchor } from "@shared/veteransTop50";
import { VETERANS_TRANSITION_GUIDES } from "@/pages/veterans/VeteransTransitionGuide";
import { CIVILIAN_GUIDE_PATHWAYS, VETERANS_CIVILIAN_GUIDES } from "@/data/veteransCivilianGuides";
import { FAMILY_REINTEGRATION_PATHWAYS, VETERANS_FAMILY_REINTEGRATION_GUIDES } from "@/data/veteransFamilyReintegrationGuides";
import { VETERANS_EXTENDED_SUPPORT_GUIDES, VETERANS_EXTENDED_SUPPORT_PATHWAYS } from "@/data/veteransExtendedSupportGuides";
import { VETERANS_BADGE_IMAGE, VETERANS_DIRECTORY_SUBMISSION_PATH } from "@shared/veteransDirectory";
import { VETERAN_AI_PROGRAM_PATH } from "@shared/veteransAIProgram";


const HUB_COLOR = "oklch(0.45 0.12 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

const HUB_SECTIONS = [
  { icon: AlertTriangle, title: "Top 50 Crisis Situations", href: "/veterans/crisis-situations", desc: "A rapid-reference guide for safety, emotional crisis, housing loss, legal emergencies, caregiver strain, and urgent VA support.", badge: "Start Here in a Crisis" },
  { icon: Brain, title: "Mental Health", href: "/veterans/mental-health", desc: "PTSD, TBI, depression, MST, suicide prevention, and pathways to VA mental health care.", badge: "Crisis: 988 Press 1" },
  { icon: DollarSign, title: "Benefits & Back Pay for a Child", href: "/veterans/benefits-back-pay", desc: "A careful family planning guide for retroactive benefits, child needs, SSI dedicated-account rules, records, and future support.", badge: "Plan Before Spending" },
  { icon: Heart, title: "Medical vs. Educational Disability", href: "/guides/medical-vs-educational-disability", desc: "For veteran families: understand how a child’s diagnosis, IEP, and 504 Plan can fit together.", badge: "Parent Guide" },
  { icon: DollarSign, title: "Benefits & Compensation", href: "/veterans/benefits", desc: "General VA disability, pension, education, healthcare, home-loan, and decision-review information; verify current rules with VA.", badge: "Official VA Links" },
  { icon: Building2, title: "Housing & Homelessness", href: "/veterans/housing", desc: "HUD-VASH, adapted-housing questions, transitional housing, and emergency-resource pathways.", badge: "Housing Pathways" },
  { icon: Car, title: "Transportation", href: "/veterans/transportation", desc: "Free DAV rides, VA travel pay, adaptive vehicle grants, and solutions for older veterans.", badge: "Free Rides Available" },
  { icon: Briefcase, title: "Employment", href: "/veterans/employment", desc: "VR&E vocational rehab, job placement programs, federal hiring advantages, and business resources.", badge: "Chapter 31 VR&E" },
  { icon: Briefcase, title: "Veteran Entrepreneurship & Business Development", href: "/veterans/entrepreneurship", desc: "From Service to Startup — build your next mission with a four-stage roadmap, editable business tools, and source-reviewed support.", badge: "Free Business Sub-Village" },
  { icon: Scale, title: "Legal Rights", href: "/veterans/legal", desc: "VSOs, discharge upgrades, benefits appeals, SCRA protections, and free legal aid.", badge: "Free VSO Help" },
  { icon: Heart, title: "Women Veterans", href: "/veterans/women", desc: "Women's health, MST resources, housing, employment, and organizations for women veterans.", badge: "Call: 1-855-829-6636" },
  { icon: Users, title: "Caregiver Support", href: "/veterans/caregivers", desc: "Caregiver-program, respite, family, and health-coverage questions for those supporting Veterans.", badge: "Family Support" },
  { icon: Globe, title: "International Resources", href: "/veterans/international", desc: "UK, Canada, Australia, New Zealand, and Israel veteran support systems and crisis lines.", badge: "Global Coverage" },
];

const navy = "oklch(0.22 0.06 240)";
const blue = "oklch(0.45 0.12 260)";
const orange = "oklch(0.72 0.15 55)";
const VETERANS_DAY_SHIRT_URL = "https://polarmagicdesigns.com/products/va-veterans-day";
const VETERANS_DAY_SHIRT_IMAGE_URL = "https://polarmagicdesigns.com/cdn/shop/files/ninjapod_media_3551155_575538_625c_FRONT.jpg?v=1793328004&width=960";

const vaPrograms = [
  { step: "1", title: "List what needs support", desc: "Write down conditions, injuries, exposures, and daily-life barriers in your own words. Note where service and current records may be located." },
  { step: "2", title: "Review VA’s current instructions", desc: "Use the official VA filing and evidence pages to understand the current process, forms, deadlines, and available next steps." },
  { step: "3", title: "Talk with accredited help", desc: "Use VA’s directory to find an accredited representative or a Veterans Service Organization before relying on paid claims assistance." },
  { step: "4", title: "Keep your documents and notices", desc: "Save submitted evidence, appointment information, decision letters, and follow-up questions in one secure place. Ask VA or an accredited representative about any deadline." },
];

const disabilityRatings = [
  { label: "Read the decision closely", desc: "A VA decision can address each condition, service connection, an evaluation, effective date, and evidence considered. Keep a copy and note the date on the letter." },
  { label: "Separate programs have separate rules", desc: "Health care, compensation, education, caregiver, family, housing, and state programs may use different requirements. Do not assume one VA decision settles another program." },
  { label: "Ask before a deadline passes", desc: "If a letter is unclear or you disagree with a decision, consult VA’s current review options and an accredited representative promptly. Ability Village cannot advise on an individual appeal." },
  { label: "Review when circumstances change", desc: "A new condition, dependent, move, change in work, or change in care needs may create questions for a program administrator or local Veterans service office." },
];

const veteranOrgs: OrgItem[] = [
  { name: "Disabled American Veterans (DAV)", region: "🇺🇸 USA — Kentucky", desc: "Free claims assistance, transportation to VA appointments, and employment support for disabled veterans and their families.", url: "https://dav.org", tags: ["Claims", "Benefits"] },
  { name: "Veterans of Foreign Wars (VFW)", region: "🇺🇸 USA — Missouri", desc: "VSO providing free VA claims assistance, legislative advocacy, and community programs for combat veterans.", url: "https://vfw.org", tags: ["VSO", "Advocacy"] },
  { name: "Wounded Warrior Project (WWP)", region: "🇺🇸 USA", desc: "Programs for post-9/11 veterans with physical and mental health injuries — mental health, career counseling, and peer support.", url: "https://woundedwarriorproject.org", tags: ["Mental Health", "Employment"] },
  { name: "Veterans Affairs Canada", region: "🇨🇦 Canada", desc: "Federal department providing disability benefits, rehabilitation, mental health services, and transition support for Canadian veterans.", url: "https://veterans.gc.ca", tags: ["Benefits", "Government"] },
  { name: "Royal British Legion", region: "🇬🇧 UK — England", desc: "UK's largest armed forces charity — welfare support, Poppy Appeal, and advocacy for veterans and their families.", url: "https://britishlegion.org.uk", tags: ["Welfare", "UK"] },
  { name: "Soldier On (Canada)", region: "🇨🇦 Canada", desc: "Adaptive sports and recreation programs for Canadian Armed Forces members and veterans with physical or mental health disabilities.", url: "https://soldieron.ca", tags: ["Adaptive Sports", "Recreation"] },
];

export default function VeteransPage() {
  return (
    <>
      <SEO
        title="Veterans Resource Hub | Benefits, Transition & Support"
        description="Practical Veterans transition, family-reintegration, and benefits resources, including official VA links, DD-214 guidance, health-care enrollment, claims navigation, state and local support, crisis resources, caregiver help, and coming-home guides for Veterans and families."
        url="/veterans"
        keywords="veterans disability benefits, VA disability, veteran mental health, veteran housing, PTSD resources"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How do I begin a VA disability claim?", "acceptedAnswer": { "@type": "Answer", "text": "Review VA’s current filing and evidence guidance, organize records and evidence locations, and consider speaking with a VA-accredited representative or VSO. Ability Village does not determine eligibility or predict an outcome." } },
            { "@type": "Question", "name": "What is a VA disability rating and how is it calculated?", "acceptedAnswer": { "@type": "Answer", "text": "A VA disability rating is a percentage (0–100%) reflecting how much your service-connected condition affects your ability to work and function. Multiple ratings are combined using VA's 'whole person' formula, not simple addition. Higher ratings mean higher monthly tax-free compensation." } },
            { "@type": "Question", "name": "How do I find VA mental health support?", "acceptedAnswer": { "@type": "Answer", "text": "VA provides mental health services and has eligibility pathways that can vary. Review current VA guidance or contact VA to discuss what applies. For urgent emotional crisis in the U.S., call or text 988 and press 1 for the Veterans Crisis Line." } },
            { "@type": "Question", "name": "What housing benefits are available for disabled veterans?", "acceptedAnswer": { "@type": "Answer", "text": "Disabled veterans may qualify for HUD-VASH vouchers (Section 8 for homeless veterans), SAH/SHA grants for home modifications up to $109,000, and VA home loan benefits with no down payment. Contact your local VA regional office to apply." } },
          ]
        }}
      />
    <PageLayout section="community"
      title="Veterans Resource Hub"
      subtitle="A clearer path through benefits, civilian careers, family life, and everyday support. Start where you are, learn at your pace, and take one practical next step."
      heroPresentation="image-header"
      heroImage="/manus-storage/veterans-community-header-web_0e333865.jpg"
      heroImageAlt="Illustration of three adults, including a wheelchair user, sharing a supportive conversation around a laptop in a community space"
      heroEyebrow="Ability Village · Veterans & Military Families"
      heroIntro="Your service. Your next chapter."
      heroActions={[
        { label: "Find my next step", href: "/veterans/before-discharge" },
        { label: "Explore AI & careers", href: VETERAN_AI_PROGRAM_PATH },
      ]}
      hubSecondaryNavigation={false}
      heroColor="oklch(0.45 0.12 260)"
      badge="VA Benefits · PTSD · Adaptive Sports · VSOs"
      breadcrumb={[{ label: "Veterans Resource Hub", href: "/veterans" }]}
      heroAside={
        <section data-testid="veterans-day-shirt-hero" className="grid overflow-hidden rounded-xl border border-indigo-200 bg-white sm:grid-cols-[12rem_minmax(0,1fr)]">
          <img
            src={VETERANS_DAY_SHIRT_IMAGE_URL}
            alt="Pink Veterans Day graphic T-shirt with an eagle, U.S. flag, service members, and the words Honor, Support, Empower, No One Left Behind"
            className="h-40 w-full object-contain object-center bg-indigo-50 sm:h-full"
            loading="eager"
            decoding="async"
          />
          <div className="p-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-800">Veterans Day shirt · External product feature</p>
            <h2 className="mt-1 text-lg font-bold leading-6 text-slate-950">Honor. Support. Empower. No One Left Behind.</h2>
            <p className="mt-2 text-sm leading-5 text-slate-700">Choose a color and size at Polar Magic Designs. Check its product page for current price, sizing, colors, and availability.</p>
            <a
              href={VETERANS_DAY_SHIRT_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-base font-bold text-white transition-colors hover:bg-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:ring-offset-2"
            >
              Buy now <ExternalLink className="h-4 w-4" aria-hidden="true" /><span className="sr-only"> — opens Polar Magic Designs in a new tab</span>
            </a>
          </div>
        </section>
      }
    >
		        <div className="py-16">
		          <div className="container space-y-20">
                <section data-testid="veterans-ai-program-entry" className="border-y border-teal-200 bg-teal-50/60 px-5 py-8 md:px-8">
                  <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
                    <div>
                      <p className="text-base font-bold uppercase tracking-wide text-teal-800">A program within this hub</p>
                      <h2 className="mt-2 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Veterans AI &amp; Next Chapter</h2>
                      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-700">Learn AI safely, translate your experience into civilian work, explore a business idea, find source-reviewed resources, choose accessible tools, and prepare for human mentorship.</p>
                      <p className="mt-3 text-base leading-7 text-slate-700">Use a private, rule-based starting-point tool and a clearly labeled Navigator demonstration. No account is required. Live AI and Ability Village mentor matching are not active.</p>
                    </div>
                    <div className="flex min-w-0 flex-col gap-3">
                      <Link href={VETERAN_AI_PROGRAM_PATH} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-teal-800 px-5 py-3 text-base font-bold text-white transition-colors hover:bg-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2">Explore AI &amp; Next Chapter <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
                      <Link href={`${VETERAN_AI_PROGRAM_PATH}/academy`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-teal-800 bg-white px-5 py-3 text-base font-bold text-teal-900 hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2">Open the 8-module Academy <BookOpen className="h-5 w-5" aria-hidden="true" /></Link>
                    </div>
                  </div>
                </section>
		                <VeteransHubGuideFinder />
			                <section data-testid="veterans-directory-network" className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 text-white shadow-sm">
			                  <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-center">
		                    <div>
		                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-200">Strengthen the Veterans Resource Network</p>
		                      <h2 className="mt-2 text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Help Veterans find the right support sooner</h2>
		                      <p className="mt-3 max-w-3xl text-base leading-7 text-slate-200">Organizations can partner with Ability Village by sharing clear Veterans services, access, eligibility, cost, safety, and referral information for private review. A submission is never published automatically. Administrators review each resource before any future directory listing or supporter badge eligibility is considered.</p>
		                      <div className="mt-6 flex flex-wrap gap-3">
		                        <Link href="/veterans/partner-with-us" className="inline-flex items-center justify-center gap-2 rounded-xl border border-teal-200/60 bg-teal-50/10 px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-teal-50/20"><Shield className="h-4 w-4" />Partner with us</Link>
		                        <Link href={VETERANS_DIRECTORY_SUBMISSION_PATH} className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-extrabold text-slate-950 transition-colors hover:bg-teal-200"><FileText className="h-4 w-4" />Submit a Veterans resource</Link>
		                        <Link href="/directory?type=Organization" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10">Explore the full directory <ArrowRight className="h-4 w-4" /></Link>
		                      </div>
	                      <p className="mt-4 text-xs leading-5 text-slate-300">A supporter badge identifies an approved directory-network participant. It does not represent Ability Village endorsement, certification, or a guarantee of services.</p>
	                    </div>
	                    <div className="mx-auto max-w-56 rounded-full bg-white/5 p-3 ring-1 ring-white/15">
	                      <img src={VETERANS_BADGE_IMAGE} alt="Proud Supporter of the Ability Village Veterans Hub" className="h-auto w-full rounded-full" />
	                    </div>
	                  </div>
	                </section>
	                <section data-testid="veterans-transition-navigator" className="border-y border-slate-200 py-10 md:py-12">
                  <div className="max-w-3xl">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Your practical starting point</p>
                    <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Start with the stage you are in</h2>
                    <p className="mt-3 text-lg leading-relaxed text-slate-700">Whether you are still serving, newly separated, organizing a DD-214, exploring a first claim, or setting up care, these guides turn the supplied Veterans materials into clear next steps and official source links.</p>
                  </div>
                  <div className="mt-7 grid gap-x-8 border-t border-slate-200 md:grid-cols-2">
                    {VETERANS_TRANSITION_GUIDES.map((guide, index) => (
                      <Link key={guide.slug} href={`/veterans/${guide.slug}`} className="group flex items-start gap-4 border-b border-slate-200 py-5 text-left">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: HUB_COLOR }}>{index + 1}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold uppercase tracking-wide text-slate-500">{guide.eyebrow}</span>
                          <span className="mt-1 block text-lg font-bold text-slate-900 group-hover:text-[oklch(0.45_0.12_260)]">{guide.title}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-slate-600">{guide.description}</span>
                        </span>
                        <ChevronRight className="mt-5 h-5 w-5 shrink-0 text-slate-400 group-hover:text-[oklch(0.45_0.12_260)]" />
                      </Link>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div><h3 className="font-bold text-slate-900">Need state or local help too?</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">Choose a state for its official Veterans agency and documented local service-office locator.</p></div>
                    <Link href="/veterans/state-benefits" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white" style={{ backgroundColor: HUB_COLOR }}>Open 50-state navigator <ArrowRight className="h-4 w-4" /></Link>
                  </div>
	                </section>

	                <section data-testid="veterans-everyday-support-pathway" className="border-y border-slate-200 py-10 md:py-12">
	                  <div className="max-w-3xl">
	                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Health, household stability and getting unstuck</p>
	                    <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>When the next question is about everyday life, care, money, housing, or a system problem</h2>
	                    <p className="mt-3 text-lg leading-relaxed text-slate-700">Use the situation that fits—health and care changes, money and housing pressure, a record or VA navigation problem, or urgent support. Health guides retain separate Veteran and family perspectives. These resources organize questions and official next doors; they do not diagnose, determine eligibility, or replace medical, legal, financial, benefits, or crisis professionals.</p>
	                  </div>
	                  <div className="mt-7 grid gap-x-8 border-t border-slate-200 md:grid-cols-2">
	                    {VETERANS_EXTENDED_SUPPORT_PATHWAYS.map((pathway, index) => {
	                      const isUrgent = pathway.id === "safety";
	                      const firstGuide = VETERANS_EXTENDED_SUPPORT_GUIDES.find((guide) => guide.pathway === pathway.id);
	                      return <Link key={pathway.id} href={`/veterans/everyday-support#${firstGuide?.slug ?? ""}`} className={`group flex items-start gap-4 border-b py-5 text-left ${isUrgent ? "border-red-200 bg-red-50 px-4 md:col-span-2" : "border-slate-200"}`}>
	                        <span className={`mt-0.5 text-sm font-bold ${isUrgent ? "text-red-800" : "text-[oklch(0.45_0.12_260)]"}`}>0{index + 1}</span>
	                        <span className="min-w-0 flex-1"><span className="block text-lg font-bold text-slate-900 group-hover:text-[oklch(0.45_0.12_260)]">{pathway.label}</span><span className="mt-1 block text-sm leading-relaxed text-slate-600">{pathway.description}</span>{isUrgent && <span className="mt-2 block text-sm font-semibold text-red-900">Immediate danger: call 911. Veterans Crisis Line: 988 then press 1, text 838255, or chat.</span>}</span>
	                        <ArrowRight className={`mt-2 h-5 w-5 shrink-0 ${isUrgent ? "text-red-700" : "text-slate-400 group-hover:text-[oklch(0.45_0.12_260)]"}`} />
	                      </Link>;
	                    })}
	                  </div>
	                  <div className="mt-6 flex flex-col gap-3 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
	                    <div><h3 className="font-bold text-slate-900">49 new health, stability, advocacy, orientation and safety guides</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">Search by situation or perspective, read a short online starting point, or download the supplied original guide. Urgent and survivor-first safety routes remain visibly separate.</p></div>
	                    <Link href="/veterans/everyday-support" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white" style={{ backgroundColor: HUB_COLOR }}>Open health, stability and advocacy guides <ArrowRight className="h-4 w-4" /></Link>
	                  </div>
	                </section>

	                <section data-testid="veterans-civilian-transition-pathway" className="border-y border-slate-200 py-10 md:py-12">
                  <div className="max-w-3xl">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Civilian transition and work</p>
                    <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>What comes next outside the military?</h2>
                    <p className="mt-3 text-lg leading-relaxed text-slate-700">Start with the question that feels most urgent—what fits, how to explain your experience, how to navigate work, or how to choose training. These guides do not promise a job or decide what is right for you; they provide practical reflection prompts and documented resource links.</p>
                  </div>
                  <div className="mt-7 grid gap-x-8 border-t border-slate-200 md:grid-cols-2">
                    {CIVILIAN_GUIDE_PATHWAYS.map((pathway, index) => (
                      <Link key={pathway.id} href={`/veterans/civilian-transition#${VETERANS_CIVILIAN_GUIDES.find((guide) => guide.pathway === pathway.id)?.slug ?? ""}`} className="group flex items-start gap-4 border-b border-slate-200 py-5 text-left">
                        <span className="mt-0.5 text-sm font-bold" style={{ color: HUB_COLOR }}>0{index + 1}</span>
                        <span className="min-w-0 flex-1"><span className="block text-lg font-bold text-slate-900 group-hover:text-[oklch(0.45_0.12_260)]">{pathway.label}</span><span className="mt-1 block text-sm leading-relaxed text-slate-600">{pathway.description}</span></span>
                        <ArrowRight className="mt-2 h-5 w-5 shrink-0 text-slate-400 group-hover:text-[oklch(0.45_0.12_260)]" />
                      </Link>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div><h3 className="font-bold text-slate-900">18 civilian-transition guides, organized in four paths</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">Search the complete library, open the original supplied guide, and use the linked official or recognized starting points when you are ready.</p></div>
                    <Link href="/veterans/civilian-transition" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white" style={{ backgroundColor: HUB_COLOR }}>Open civilian transition library <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </section>

                <section data-testid="veterans-family-reintegration-pathway" className="border-y border-slate-200 py-10 md:py-12">
                  <div className="max-w-3xl">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Family, relationships and coming home</p>
                    <h2 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Find support for the changes that happen at home</h2>
                    <p className="mt-3 text-lg leading-relaxed text-slate-700">Choose a situation, then choose the perspective that fits: Veteran or spouse/family. These 21 supplied guides cover returning home, parenting, relationships, household roles, caregiving, community, substance-use concerns, separation, and urgent safety. They offer general planning prompts and support routes, not diagnoses or individual medical, legal, financial, benefits, or relationship advice.</p>
                  </div>
                  <div className="mt-7 grid gap-x-8 border-t border-slate-200 md:grid-cols-2">
                    {FAMILY_REINTEGRATION_PATHWAYS.map((pathway, index) => {
                      const isUrgent = pathway.id === "safety";
                      const firstGuide = VETERANS_FAMILY_REINTEGRATION_GUIDES.find((guide) => guide.pathway === pathway.id);
                      return <Link key={pathway.id} href={`/veterans/family-reintegration#${firstGuide?.slug ?? ""}`} className={`group flex items-start gap-4 border-b py-5 text-left ${isUrgent ? "border-red-200 bg-red-50 px-4 md:col-span-2" : "border-slate-200"}`}>
                        <span className={`mt-0.5 text-sm font-bold ${isUrgent ? "text-red-800" : "text-[oklch(0.45_0.12_260)]"}`}>0{index + 1}</span>
                        <span className="min-w-0 flex-1"><span className="block text-lg font-bold text-slate-900 group-hover:text-[oklch(0.45_0.12_260)]">{pathway.label}</span><span className="mt-1 block text-sm leading-relaxed text-slate-600">{pathway.description}</span>{isUrgent && <span className="mt-2 block text-sm font-semibold text-red-900">Immediate danger: call 911. Veterans Crisis Line: 988 then press 1, text 838255, or chat.</span>}</span>
                        <ArrowRight className={`mt-2 h-5 w-5 shrink-0 ${isUrgent ? "text-red-700" : "text-slate-400 group-hover:text-[oklch(0.45_0.12_260)]"}`} />
                      </Link>;
                    })}
                  </div>
                  <div className="mt-6 flex flex-col gap-3 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div><h3 className="font-bold text-slate-900">21 Veteran and family guides, organized by situation</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">Search by topic, filter to the Veteran or spouse/family perspective, read a short online starting point, or download the supplied original guide.</p></div>
                    <Link href="/veterans/family-reintegration" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white" style={{ backgroundColor: HUB_COLOR }}>Open family and reintegration guides <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </section>

	                <section data-testid="veterans-priority-actions" className="grid gap-x-8 border-y border-slate-200 md:grid-cols-2">
	                  {[
	                    { title: "Need help now?", description: "Open fast official routes for immediate safety, emotional crisis, housing loss, substance-use concerns, and urgent basic needs.", href: "/veterans/everyday-support/need-help-now", label: "Urgent support" },
	                    { title: "Find my state and local Veterans office", description: "Open official state-benefits and local-service links for any U.S. state.", href: "/veterans/state-benefits", label: "State and local help" },
	                    { title: "Organize a first VA disability claim", description: "Build a private record and question list, then review current VA instructions and accredited help.", href: "/veterans/first-va-claim", label: "Claims starting point" },
	                    { title: "Understand VA health care", description: "Review enrollment, eligibility questions, care-team planning, and community-care verification.", href: "/veterans/va-healthcare", label: "Health-care guide" },
	                  ].map((action, index) => (
                    <Link key={action.href} href={action.href} className="group flex gap-4 border-b border-slate-200 py-5 text-left md:[&:nth-last-child(-n+2)]:border-b-0">
                      <span className="mt-0.5 text-sm font-bold" style={{ color: HUB_COLOR }}>0{index + 1}</span>
                      <span className="min-w-0 flex-1"><span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">{action.label}</span><span className="mt-1 block text-lg font-bold text-slate-900 group-hover:text-[oklch(0.45_0.12_260)]">{action.title}</span><span className="mt-1 block text-sm leading-relaxed text-slate-600">{action.description}</span></span>
                      <ArrowRight className="mt-6 h-5 w-5 shrink-0 text-slate-400 group-hover:text-[oklch(0.45_0.12_260)]" />
                    </Link>
                  ))}
                </section>

	            {/* HUB NAVIGATION */}
            <section>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Keep exploring</span>
              </div>
              <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
                Find the support area that fits your next question
              </h2>
              <p className="text-gray-600 mb-6 max-w-2xl">Use these additional pathways for crisis support, housing, transportation, work, caregiving, mental health, and international resources. Always verify program rules with the agency that administers them.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {HUB_SECTIONS.map(section => {
                  const Icon = section.icon;
                  return (
                    <Link key={section.href} href={section.href}
                      className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 flex flex-col">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: HUB_BG }}>
                          <Icon className="h-5 w-5" style={{ color: HUB_COLOR }} />
                        </div>
                        <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ backgroundColor: HUB_BG, color: HUB_COLOR }}>{section.badge}</span>
                      </div>
                      <h3 className="font-bold text-gray-900 mb-1">{section.title}</h3>
                      <p className="text-xs text-gray-600 leading-relaxed flex-1 mb-3">{section.desc}</p>
                      <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: HUB_COLOR }}>
                        Read Guide <ChevronRight className="h-3.5 w-3.5" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* TOP 50 ISSUES */}
            <section data-testid="veterans-hub-top-50" className="rounded-2xl p-8" style={{ backgroundColor: HUB_BG }}>
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: HUB_COLOR }}>Same order as the full guide</p>
                  <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
                    Top 50 Issues Facing Veterans Today
                  </h2>
                  <p className="text-gray-600 max-w-2xl">This ordered list matches the full Veterans crisis guide exactly. Select any issue to jump to the most relevant crisis-response pathway, including warning signs, what to do now, and follow-up support.</p>
                </div>
                <Link data-testid="full-veterans-crisis-guide-cta" href="/veterans/crisis-situations#top-50-issues" className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5" style={{ backgroundColor: HUB_COLOR }}>
                  Open Full Crisis Guide <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div data-testid="veterans-hub-top-50-list" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {VETERANS_TOP_50.map((issue) => (
                  <Link key={issue.number} href={`/veterans/crisis-situations#${veteransIssueAnchor(issue.number)}`} className="group flex items-start gap-2 rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm text-xs text-gray-700 transition-all hover:-translate-y-0.5 hover:border-[oklch(0.45_0.12_260)] hover:shadow-md">
                    <span className="text-xs font-bold w-5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }}>{issue.number}.</span>
                    <span className="flex-1">{issue.label}</span><ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-400 group-hover:text-[oklch(0.45_0.12_260)]" />
                  </Link>
                ))}
              </div>
            </section>

	          {/* VA PROGRAMS GUIDE — PrintShareBar */}
	          <section>
	            <div className="flex items-center gap-3 mb-3">
	              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
	              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#a94d00" }}>First-claim orientation</span>
	            </div>
	            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
	              <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
	                Organize a first VA disability claim
	              </h2>
	              <PrintShareBar title="First VA Disability Claim Orientation" accentColor={blue} />
	            </div>
	            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
	              This short orientation can help you organize questions, records, and official sources. It cannot predict eligibility, ratings, or claim outcomes.
	            </p>
	            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
	              {vaPrograms.map(({ step, title, desc }) => (
	                <div key={step} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
	                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm mb-4" style={{ backgroundColor: blue }}>{step}</div>
	                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
	                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
	                </div>
	              ))}
	            </div>
	            <div className="mt-6 flex flex-wrap gap-3">
	              <Link href="/veterans/first-va-claim" className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white" style={{ backgroundColor: blue }}>Open first-claim guide <ArrowRight className="h-4 w-4" /></Link>
	              <a href="https://www.va.gov/disability/how-to-file-claim/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm font-bold text-blue-900">VA filing instructions <ExternalLink className="h-4 w-4" /></a>
	              <a href="https://www.va.gov/get-help-from-accredited-representative/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm font-bold text-blue-900">Find accredited help <ExternalLink className="h-4 w-4" /></a>
	            </div>
	          </section>

          {/* DISABILITY RATINGS — ACCORDION */}
          <section className="rounded-2xl p-8 md:p-10" style={{ backgroundColor: "oklch(0.97 0.02 260)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: blue }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: blue }}>Rating Tiers</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Understanding a VA Decision
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              VA decisions can be important, but different programs have different rules. Use this overview to organize questions and verify the current guidance for the program you are considering.
            </p>
            <AccordionList items={disabilityRatings} accentColor={blue} showCheck={false} />
            <div className="mt-6">
              <a href="https://www.va.gov/disability/compensation-rates/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: blue }}>
                View current VA compensation rates <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </section>

          {/* MENTAL HEALTH */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#a94d00" }}>Mental Health</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              PTSD & Mental Health Resources
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { title: "Veterans Crisis Line", desc: "Call 988, press 1. Text 838255. Chat at veteranscrisisline.net. Available 24/7 — confidential support for veterans, service members, and their families.", urgent: true },
                { title: "VA Mental Health Services", desc: "Review VA mental-health and Vet Center information, then contact VA to understand current eligibility, care options, and any cost questions that apply to you.", urgent: false },
                { title: "Make the Connection", desc: "VA's peer-to-peer resource connecting veterans with others who've experienced similar challenges — mental health, relationships, and transition.", urgent: false },
                { title: "Give an Hour", desc: "Free mental health care from volunteer licensed providers for military families — no insurance required, no copay.", urgent: false },
              ].map(({ title, desc, urgent }) => (
                <div key={title} className={`p-6 rounded-xl border-2 ${urgent ? "border-red-200 bg-red-50" : "border-gray-100 bg-white"}`}>
                  {urgent && <div className="text-xs font-bold text-red-700 uppercase tracking-widest mb-2">Crisis Support</div>}
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                  {urgent && (
                    <a href="tel:988" className="inline-flex items-center gap-2 mt-3 text-sm font-bold text-red-700">
                      <Phone className="h-4 w-4" /> Call 988 Now
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* ADAPTIVE SPORTS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: blue }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: blue }}>Adaptive Sports</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Adaptive Sports & Recreation
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { name: "VA Adaptive Sports", desc: "VA-funded adaptive sports programs at VA medical centers nationwide — wheelchair basketball, handcycling, sitting volleyball, and more.", url: "https://www.va.gov/adaptivesports/" },
                { name: "Warrior Games", desc: "DoD adaptive sports competition for wounded, ill, and injured service members and veterans — 8 sports including archery, swimming, and powerlifting.", url: "https://warriorgames.defense.gov" },
                { name: "Disabled Sports USA", desc: "Year-round adaptive sports programs for people with physical disabilities — skiing, cycling, water sports, and more. 100+ chapters nationwide.", url: "https://disabledsportsusa.org" },
                { name: "Invictus Games", desc: "International adaptive sports competition for wounded, injured, and sick armed forces personnel and veterans — founded by Prince Harry in 2014.", url: "https://invictusgamesfoundation.org" },
              ].map(({ name, desc, url }) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="group flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <Star className="h-5 w-5 mb-3" style={{ color: blue }} />
                  <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[oklch(0.45_0.12_260)] transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </a>
              ))}
            </div>
          </section>

                    <RelatedResources
            currentPage="veterans"
            topicTags={["veterans", "va", "ptsd", "benefits", "military", "disability", "mental health"]}
            accentColor="oklch(0.22 0.06 240)"
          />
          {/* ORGANIZATIONS — OrgFilterBar */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#a94d00" }}>Organizations</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Veteran Support Organizations
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              These organizations provide free claims assistance, mental health support, adaptive sports, and advocacy for veterans with disabilities.
            </p>
            <OrgFilterBar orgs={veteranOrgs} accentColor={blue} />
          </section>

	          {/* DIRECTORY */}
	          <section>
	            <div className="flex items-center gap-3 mb-3">
	              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: blue }} />
	              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: blue }}>Find Local Help</span>
	            </div>
	            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
	              Find official and community support near you
	            </h2>
	            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-3xl">Begin with the 50-state navigator for official state and documented local Veterans-service links. Then explore Ability Village’s published local directory for additional community-support listings. These are different tools: program rules and eligibility must be confirmed with the administering agency.</p>
	            <div className="mb-6 grid gap-3 sm:grid-cols-2">
	              <Link href="/veterans/state-benefits" className="flex items-center justify-between rounded-xl p-5 text-white" style={{ backgroundColor: HUB_COLOR }}><span><span className="block text-sm font-semibold uppercase tracking-wide text-blue-100">Official starting point</span><span className="mt-1 block text-lg font-bold">Choose a state and local office</span></span><ArrowRight className="h-5 w-5" /></Link>
	              <a href="https://www.va.gov/get-help-from-accredited-representative/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-blue-200 bg-white p-5 text-blue-900"><span><span className="block text-sm font-semibold uppercase tracking-wide text-blue-700">Claims and benefits help</span><span className="mt-1 block text-lg font-bold">Find VA-accredited help</span></span><ExternalLink className="h-5 w-5" /></a>
	            </div>
	            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
	              {[
	                { label: "VA-Accredited Claims Agents", href: "/directory?q=va+claims+agent" },
	                { label: "PTSD Therapists", href: "/directory?q=ptsd+therapist+veteran" },
	                { label: "Veteran Service Organizations", href: "/directory?q=veteran+service+organization" },
	                { label: "Adaptive Sports Programs", href: "/directory?q=adaptive+sports+veteran" },
	              ].map(({ label, href }) => (
	                <Link key={label} href={href} className="group flex items-center gap-3 p-5 rounded-xl border-2 border-gray-100 hover:border-[oklch(0.45_0.12_260)] bg-white hover:bg-[oklch(0.97_0.02_260)] transition-all duration-200">
	                  <Shield className="h-4 w-4 flex-shrink-0" style={{ color: blue }} />
	                  <span className="font-semibold text-sm text-gray-800 group-hover:text-[oklch(0.45_0.12_260)] transition-colors">{label}</span>
	                  <ChevronRight className="h-4 w-4 ml-auto text-gray-400" />
	                </Link>
	              ))}
	            </div>
	            <div className="mt-6">
	              <HubLocalDiscovery hubName="veteran disability support" directoryCategory="Veterans Support" directoryQuery="veteran disability VA claims PTSD support" description="Search published Veterans-support listings near you. This directory is for discovery; use the official state navigator for state-administered benefits and local Veterans-service offices." />
	            </div>
	          </section>

          {/* CTA */}
          {/* Resource Pack CTA */}
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6 mb-8 flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Veterans Resource Pack</h3>
              <p className="text-sm text-gray-600">A printable one-page summary of key VA benefits, contacts (Veterans Crisis Line, DAV, VFW), and a 14-item benefits checklist. Take it to your VSO appointment.</p>
            </div>
            <Link href="/veterans/resource-pack" className="shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-md" style={{ backgroundColor: "oklch(0.45 0.12 260)" }}>
              <span>View Resource Pack →</span>
            </Link>
          </div>

          <PeopleAlsoAsk
            accentColor="oklch(0.45 0.12 260)"
            items={[
              { question: "How do I begin a VA disability claim?", answer: "Review VA’s current filing and evidence guidance, organize records and questions, and consider VA-accredited help. Ability Village does not determine eligibility or predict an outcome." },
              { question: "What should I look for in a VA decision?", answer: "A decision may address claimed conditions, service connection, evaluations, effective dates, and evidence considered. Keep the letter and verify current review options with VA or an accredited representative if you have questions." },
              { question: "How do I find VA mental health support?", answer: "VA has mental-health services and eligibility pathways that can vary. Review current VA guidance or contact VA to discuss what applies. In urgent emotional crisis in the U.S., call or text 988 and press 1." },
              { question: "What housing benefits might be available to Veterans with disabilities?", answer: "VA, HUD, and state or local programs may have different housing, accessibility, homelessness-prevention, or case-management pathways. Use the Veterans Housing guide and confirm current rules with the administering agency." },
              { question: "What is the Veterans Crisis Line?", answer: "The Veterans Crisis Line is a free, confidential 24/7 crisis support service for veterans, service members, and their families. Call 988 and press 1, text 838255, or chat online at VeteransCrisisLine.net. Trained VA responders are available around the clock." },
            ]}
          />
          <section className="rounded-2xl p-10 md:p-14 text-center" style={{ background: "linear-gradient(135deg, oklch(0.45 0.12 260) 0%, oklch(0.35 0.12 260) 100%)" }}>
            <Shield className="h-12 w-12 text-white/80 mx-auto mb-5" />
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              You Served. Now Let Us Serve You.
            </h3>
            <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
              Ability Village connects veterans with the benefits, mental health support, and community they've earned through their service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/directory?q=veteran+disability" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: orange, color: navy }}>
                Find Veteran Services
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                Contact Our Team
              </Link>
            </div>
          </section>

        </div>
      </div>
    </PageLayout>
    </>
  );
}
