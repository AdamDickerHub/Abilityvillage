/* Special Needs Directory Veterans Page — Enhanced */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import AccordionList from "@/components/AccordionList";
import PrintShareBar from "@/components/PrintShareBar";
import OrgFilterBar, { OrgItem } from "@/components/OrgFilterBar";
import {
  Shield, Star, Heart, Users, ChevronRight, ArrowRight, Phone,
} from "lucide-react";
import RelatedResources from "@/components/RelatedResources";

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
          <section className="rounded-2xl p-10 md:p-14 text-center" style={{ background: "linear-gradient(135deg, oklch(0.45 0.12 260) 0%, oklch(0.35 0.12 260) 100%)" }}>
            <Shield className="h-12 w-12 text-white/80 mx-auto mb-5" />
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              You Served. Now Let Us Serve You.
            </h3>
            <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
              Special Needs Directory connects veterans with the benefits, mental health support, and community they've earned through their service.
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
  );
}
