/* Ability Village Veterans Page — Enhanced */
import PageLayout from "@/components/PageLayout";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";
import { Link } from "wouter";
import AccordionList from "@/components/AccordionList";
import PrintShareBar from "@/components/PrintShareBar";
import OrgFilterBar, { OrgItem } from "@/components/OrgFilterBar";
import {
  Shield, Star, Heart, Users, ChevronRight, ArrowRight, Phone,
} from "lucide-react";
import {
  Brain, DollarSign, Car, Briefcase, Scale, Globe, Building2, AlertTriangle, ExternalLink
} from "lucide-react";
import RelatedResources from "@/components/RelatedResources";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import { GuidedStartCta } from "@/components/StartWithSituation";
import HubProductCollection from "@/components/HubProductCollection";
import { ConditionToHubCards } from "@/components/ConditionToHubCards";
import { VETERANS_TOP_50, veteransIssueAnchor } from "@shared/veteransTop50";


const HUB_COLOR = "oklch(0.45 0.12 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

const HUB_SECTIONS = [
  { icon: AlertTriangle, title: "Top 50 Crisis Situations", href: "/veterans/crisis-situations", desc: "A rapid-reference guide for safety, emotional crisis, housing loss, legal emergencies, caregiver strain, and urgent VA support.", badge: "Start Here in a Crisis" },
  { icon: Brain, title: "Mental Health", href: "/veterans/mental-health", desc: "PTSD, TBI, depression, MST, suicide prevention, and pathways to VA mental health care.", badge: "Crisis: 988 Press 1" },
  { icon: DollarSign, title: "Benefits & Back Pay for a Child", href: "/veterans/benefits-back-pay", desc: "A careful family planning guide for retroactive benefits, child needs, SSI dedicated-account rules, records, and future support.", badge: "Plan Before Spending" },
  { icon: Heart, title: "Medical vs. Educational Disability", href: "/guides/medical-vs-educational-disability", desc: "For veteran families: understand how a child’s diagnosis, IEP, and 504 Plan can fit together.", badge: "Parent Guide" },
  { icon: DollarSign, title: "Benefits & Compensation", href: "/veterans/benefits", desc: "VA disability ratings, pension, GI Bill, healthcare enrollment, home loans, and how to appeal.", badge: "Up to $3,737/mo" },
  { icon: Building2, title: "Housing & Homelessness", href: "/veterans/housing", desc: "HUD-VASH vouchers, adapted housing grants, transitional housing, and emergency resources.", badge: "SAH Grant: $109K" },
  { icon: Car, title: "Transportation", href: "/veterans/transportation", desc: "Free DAV rides, VA travel pay, adaptive vehicle grants, and solutions for older veterans.", badge: "Free Rides Available" },
  { icon: Briefcase, title: "Employment", href: "/veterans/employment", desc: "VR&E vocational rehab, job placement programs, federal hiring advantages, and business resources.", badge: "Chapter 31 VR&E" },
  { icon: Scale, title: "Legal Rights", href: "/veterans/legal", desc: "VSOs, discharge upgrades, benefits appeals, SCRA protections, and free legal aid.", badge: "Free VSO Help" },
  { icon: Heart, title: "Women Veterans", href: "/veterans/women", desc: "Women's health, MST resources, housing, employment, and organizations for women veterans.", badge: "Call: 1-855-829-6636" },
  { icon: Users, title: "Caregiver Support", href: "/veterans/caregivers", desc: "PCAFC stipend, CHAMPVA health coverage, respite care, and support for those caring for veterans.", badge: "Stipend: $2,700+/mo" },
  { icon: Globe, title: "International Resources", href: "/veterans/international", desc: "UK, Canada, Australia, New Zealand, and Israel veteran support systems and crisis lines.", badge: "Global Coverage" },
];

const navy = "oklch(0.22 0.06 240)";
const blue = "oklch(0.45 0.12 260)";
const orange = "oklch(0.72 0.15 55)";

const vaPrograms = [
  { step: "1", title: "File Your Disability Claim", desc: "File online at va.gov/disability, by mail, in person at a VA regional office, or with the help of a VSO (Veterans Service Organization). Gather service records, medical evidence, and buddy statements." },
  { step: "2", title: "Attend Your C&P Exam", desc: "A Compensation & Pension exam assesses your disability. Prepare by reviewing your medical records, describing your worst days, and bringing a buddy or advocate. Do not minimize your symptoms." },
  { step: "3", title: "Understand Your Rating", desc: "Ratings range from 0–100% in 10% increments. Combined ratings use the 'whole person' method — not simple addition. A 70%+ rating with unemployability can qualify you for TDIU." },
  { step: "4", title: "Appeal if Denied", desc: "You have 3 appeal options: Supplemental Claim (new evidence), Higher-Level Review (senior reviewer), or Board of Veterans' Appeals. Use a VSO or disability attorney — it's free under the fee cap." },
];

const disabilityRatings = [
  { label: "10–20% Rating", desc: "Eligible for disability compensation payments. At 10%, approximately $175/month (2024 rate). No healthcare or education benefits at this tier alone." },
  { label: "30–40% Rating", desc: "Compensation increases significantly. Eligible to add dependents (spouse, children, parents) to your compensation rate. Access to VA healthcare priority group 1." },
  { label: "50–60% Rating", desc: "Substantial monthly compensation. Eligible for VA dental care. Spouse may qualify for Civilian Health and Medical Program (CHAMPVA) if veteran is 100% P&T." },
  { label: "70–90% Rating", desc: "High-tier compensation. May qualify for Total Disability Individual Unemployability (TDIU) if unable to maintain substantially gainful employment." },
  { label: "100% Rating (Schedular)", desc: "Maximum compensation — approximately $3,737/month for a single veteran (2024). Full VA healthcare, dental, and CHAMPVA for dependents." },
  { label: "100% P&T (Permanent & Total)", desc: "Permanent and Total designation means the disability is unlikely to improve. Dependents qualify for DEA education benefits and Survivors Benefit Plan (SBP)." },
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
        title="Veterans Disability Hub"
        description="Comprehensive resources for veterans with disabilities — VA benefits, mental health, housing, transportation, employment, legal aid, and caregiver support."
        url="/veterans"
        keywords="veterans disability benefits, VA disability, veteran mental health, veteran housing, PTSD resources"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How do I apply for VA disability benefits?", "acceptedAnswer": { "@type": "Answer", "text": "File a claim online at VA.gov, by mail, or at a VA regional office. You'll need service records, medical evidence, and a nexus statement connecting your disability to service. A VSO (Veterans Service Organization) can help you file for free and maximize your rating." } },
            { "@type": "Question", "name": "What is a VA disability rating and how is it calculated?", "acceptedAnswer": { "@type": "Answer", "text": "A VA disability rating is a percentage (0–100%) reflecting how much your service-connected condition affects your ability to work and function. Multiple ratings are combined using VA's 'whole person' formula, not simple addition. Higher ratings mean higher monthly tax-free compensation." } },
            { "@type": "Question", "name": "Can veterans get free mental health care through the VA?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. All veterans who served on active duty are eligible for free VA mental health services, including PTSD treatment, substance use counseling, and crisis support, regardless of discharge status or income. Call the Veterans Crisis Line at 988, then press 1." } },
            { "@type": "Question", "name": "What housing benefits are available for disabled veterans?", "acceptedAnswer": { "@type": "Answer", "text": "Disabled veterans may qualify for HUD-VASH vouchers (Section 8 for homeless veterans), SAH/SHA grants for home modifications up to $109,000, and VA home loan benefits with no down payment. Contact your local VA regional office to apply." } },
          ]
        }}
      />
    <PageLayout section="community"
      title="Veterans with Disabilities"
      subtitle="VA disability benefits, veteran-specific support programs, adaptive sports, and resources for service members with disabilities — USA, Canada, and UK."
      heroImage="/manus-storage/section-veterans_7db60993.jpg"
      heroColor="oklch(0.45 0.12 260)"
      badge="VA Benefits · PTSD · Adaptive Sports · VSOs"
      breadcrumb={[{ label: "Veterans", href: "/veterans" }]}
    >
        <div className="py-16">
          <div className="container space-y-20">
            <HubLocalDiscovery hubName="veteran disability support" directoryCategory="Veterans Support" directoryQuery="veteran disability VA claims PTSD support" description="Find published Veterans-support organizations and disability-service listings near you, then use the VA, benefits, crisis, and caregiver guides in this hub." />
            <GuidedStartCta audience="veterans" message="Choose a practical next step for benefits, family caregiving, work and housing, advocacy, or urgent support without losing access to the Veterans-specific guides below." />

	            <HubProductCollection title="Books and practical resources" description="Explore general resources for transition planning, daily routines, and home or travel access alongside the benefits and crisis pathways on this hub." queries={[{ label: "Transition and support books", query: "veteran transition disability support books", note: "General reading for service members, veterans, and families navigating transition." }, { label: "Adaptive daily living aids", query: "adaptive daily living aids veterans disability", note: "General-purpose tools to explore for home routines and access." }, { label: "Ergonomic comfort items", query: "ergonomic comfort mobility accessories", note: "Practical comfort items; not a replacement for clinical care or VA guidance." }]} />

	            <ConditionToHubCards accentColor={HUB_COLOR} title="Condition guides for common Veteran support needs" description="Use these starting points to organize questions and explore support options. For urgent safety or emotional crisis, use the Veterans crisis guide or call 988 then press 1 in the U.S." conditions={[{ label: "PTSD", href: "/conditions/ptsd", note: "Mental-health information, coping support, and professional discovery." }, { label: "Traumatic Brain Injury", href: "/conditions/traumatic-brain-injury", note: "Rehabilitation, communication, and daily-living support pathways." }, { label: "Amputations", href: "/conditions/amputations", note: "Mobility, prosthetic, home-access, and independence resources." }, { label: "Chronic Pain", href: "/conditions/chronic-pain", note: "Pain-management conversations, access needs, and follow-up planning." }]} />

	            {/* HUB NAVIGATION */}
            <section>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Veterans Hub — Deep Dive Guides</span>
              </div>
              <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
                Explore Every Veterans Topic
              </h2>
              <p className="text-gray-600 mb-6 max-w-2xl">Each section below is a comprehensive guide with real information, real resources, and real crisis lines. This hub is designed to be everything a veteran needs in one place.</p>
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
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>VA Benefits Guide</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
              <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
                How to File a VA Disability Claim
              </h2>
              <PrintShareBar title="How to File a VA Disability Claim" accentColor={blue} />
            </div>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              The VA disability claims process can be complex. This 4-step guide will help you navigate it effectively and maximize your rating.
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
          </section>

          {/* DISABILITY RATINGS — ACCORDION */}
          <section className="rounded-2xl p-8 md:p-10" style={{ backgroundColor: "oklch(0.97 0.02 260)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: blue }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: blue }}>Rating Tiers</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Understanding VA Disability Ratings
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              Your disability rating determines your monthly compensation and access to benefits. Tap each tier to see what it unlocks.
            </p>
            <AccordionList items={disabilityRatings} accentColor={blue} showCheck={false} />
            <div className="mt-6">
              <a href="https://www.va.gov/disability/compensation-rates/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: blue }}>
                View 2024 VA Compensation Rates <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </section>

          {/* MENTAL HEALTH */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Mental Health</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              PTSD & Mental Health Resources
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { title: "Veterans Crisis Line", desc: "Call 988, press 1. Text 838255. Chat at veteranscrisisline.net. Available 24/7 — confidential support for veterans, service members, and their families.", urgent: true },
                { title: "VA Mental Health Services", desc: "VA provides PTSD treatment, substance use disorder programs, MST counseling, and Vet Centers in every state. No copay for mental health care related to service.", urgent: false },
                { title: "Make the Connection", desc: "VA's peer-to-peer resource connecting veterans with others who've experienced similar challenges — mental health, relationships, and transition.", urgent: false },
                { title: "Give an Hour", desc: "Free mental health care from volunteer licensed providers for military families — no insurance required, no copay.", urgent: false },
              ].map(({ title, desc, urgent }) => (
                <div key={title} className={`p-6 rounded-xl border-2 ${urgent ? "border-red-200 bg-red-50" : "border-gray-100 bg-white"}`}>
                  {urgent && <div className="text-xs font-bold text-red-600 uppercase tracking-widest mb-2">Crisis Support</div>}
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                  {urgent && (
                    <a href="tel:988" className="inline-flex items-center gap-2 mt-3 text-sm font-bold text-red-600">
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
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Organizations</span>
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
              Find Veteran Services Near You
            </h2>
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
              { question: "How do I apply for VA disability benefits?", answer: "File a claim online at VA.gov, by mail, or at a VA regional office. You'll need service records, medical evidence, and a nexus statement connecting your disability to service. A VSO (Veterans Service Organization) can help you file for free and maximize your rating." },
              { question: "What is a VA disability rating and how is it calculated?", answer: "A VA disability rating is a percentage (0–100%) reflecting how much your service-connected condition affects your ability to work and function. Multiple ratings are combined using VA's 'whole person' formula, not simple addition. Higher ratings mean higher monthly tax-free compensation." },
              { question: "Can veterans get free mental health care through the VA?", answer: "Yes. All veterans who served on active duty are eligible for free VA mental health services, including PTSD treatment, substance use counseling, and crisis support, regardless of discharge status or income. Call the Veterans Crisis Line at 988, then press 1." },
              { question: "What housing benefits are available for disabled veterans?", answer: "Disabled veterans may qualify for HUD-VASH vouchers (Section 8 for homeless veterans), SAH/SHA grants for home modifications up to $109,000, and VA home loan benefits with no down payment. Contact your local VA regional office to apply." },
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
              <Link href="/directory?q=veteran+disability" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: orange }}>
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
