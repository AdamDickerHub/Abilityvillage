/* AbilityHub Veterans Page — Full Build */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import {
  Medal, Shield, Heart, Users, Home, Brain,
  ChevronRight, ExternalLink, CheckCircle, DollarSign,
  ArrowRight, Star, Stethoscope, Globe, Phone, Building2,
} from "lucide-react";

const navy = "oklch(0.22 0.06 240)";
const blue = "oklch(0.45 0.12 260)";
const orange = "oklch(0.72 0.15 55)";
const teal = "oklch(0.48 0.12 192)";

const vaDisabilityRatings = [
  { rating: "0%", benefit: "No monthly payment, but access to VA healthcare and other benefits", note: "Still qualifies for VA healthcare" },
  { rating: "10–20%", benefit: "$165 – $338/month (2024 rates, single veteran)", note: "Partial disability compensation" },
  { rating: "30–40%", benefit: "$508 – $730/month + dependent allowances", note: "Dependent allowances begin at 30%" },
  { rating: "50–60%", benefit: "$1,020 – $1,295/month + dependent allowances", note: "Significant monthly support" },
  { rating: "70–90%", benefit: "$1,629 – $2,241/month + dependent allowances", note: "Substantial compensation" },
  { rating: "100% (P&T)", benefit: "$3,737+/month + full VA healthcare + CHAMPVA for dependents", note: "Maximum benefit + additional programs" },
];

const vaPrograms = [
  { title: "VA Disability Compensation", desc: "Monthly tax-free payments for veterans with service-connected disabilities. File a claim at VA.gov or through a VSO (Veterans Service Organization).", link: "https://va.gov/disability", icon: DollarSign, color: blue },
  { title: "VA Healthcare", desc: "Comprehensive healthcare for eligible veterans — primary care, mental health, specialty care, and long-term care at VA medical centers nationwide.", link: "https://va.gov/health-care", icon: Stethoscope, color: teal },
  { title: "VA Mental Health Services", desc: "Free mental health care for veterans including PTSD treatment, substance use disorder, MST counseling, and crisis intervention.", link: "https://va.gov/health-care/health-needs-conditions/mental-health", icon: Brain, color: orange },
  { title: "Specially Adapted Housing (SAH)", desc: "Grants up to $109,986 to help veterans with severe service-connected disabilities build, buy, or modify a home for independent living.", link: "https://va.gov/housing-assistance/disability-housing-grants", icon: Home, color: blue },
  { title: "Vocational Rehabilitation (VR&E)", desc: "Chapter 31 program helping veterans with service-connected disabilities prepare for, find, and maintain suitable employment.", link: "https://va.gov/careers-employment/vocational-rehabilitation", icon: Building2, color: teal },
  { title: "Caregiver Support Program", desc: "Support for family caregivers of eligible veterans — monthly stipend, healthcare coverage, mental health services, and respite care.", link: "https://va.gov/family-member-benefits/comprehensive-assistance-for-family-caregivers", icon: Heart, color: orange },
];

const ptsdResources = [
  { name: "Veterans Crisis Line", contact: "988, then Press 1 | Text 838255", desc: "Free, confidential 24/7 crisis support for veterans, service members, and their families.", url: "https://veteranscrisisline.net", urgent: true },
  { name: "VA PTSD Treatment", contact: "Find a VA PTSD program near you", desc: "Evidence-based PTSD treatments including Cognitive Processing Therapy (CPT) and Prolonged Exposure (PE) at VA facilities.", url: "https://va.gov/find-locations/?facilityType=health", urgent: false },
  { name: "Make the Connection", contact: "maketheconnection.net", desc: "VA resource connecting veterans with mental health support, peer stories, and treatment options.", url: "https://maketheconnection.net", urgent: false },
  { name: "Vet Center Program", contact: "1-877-927-8387", desc: "Community-based counseling for combat veterans and MST survivors — readjustment counseling, PTSD treatment, and family services.", url: "https://va.gov/find-locations/?facilityType=vet_center", urgent: false },
];

const veteranOrgs = [
  { name: "Disabled American Veterans (DAV)", region: "🇺🇸 USA", desc: "Free VA claims assistance, transportation to VA appointments, and advocacy for disabled veterans and their families.", url: "https://dav.org", tags: ["Claims", "Advocacy"] },
  { name: "Wounded Warrior Project (WWP)", region: "🇺🇸 USA", desc: "Programs for post-9/11 veterans with physical and mental health injuries — mental health, career counseling, and long-term support.", url: "https://woundedwarriorproject.org", tags: ["Mental Health", "Employment"] },
  { name: "Veterans of Foreign Wars (VFW)", region: "🇺🇸 USA", desc: "VA claims assistance, community support, and advocacy for veterans and their families — posts in every state.", url: "https://vfw.org", tags: ["Claims", "Community"] },
  { name: "Paralyzed Veterans of America (PVA)", region: "🇺🇸 USA", desc: "Advocacy, legal support, and services for veterans with spinal cord injuries and disorders.", url: "https://pva.org", tags: ["SCI", "Advocacy"] },
  { name: "Royal British Legion", region: "🇬🇧 UK", desc: "UK's largest armed forces charity — welfare, financial assistance, and advocacy for veterans and their families.", url: "https://britishlegion.org.uk", tags: ["UK", "Welfare"] },
  { name: "Veterans Affairs Canada", region: "🇨🇦 Canada", desc: "Canadian government programs for veterans — disability benefits, rehabilitation, mental health, and transition support.", url: "https://veterans.gc.ca", tags: ["Canada", "Benefits"] },
];

const adaptiveSports = [
  { name: "National Veterans Wheelchair Games", desc: "Annual multi-sport event for wheelchair-using veterans — largest wheelchair sports event in the world.", url: "https://wheelchairgames.org" },
  { name: "Warrior Games", desc: "DoD adaptive sports competition for wounded, ill, and injured service members and veterans.", url: "https://dodwarriorgames.com" },
  { name: "Disabled Sports USA", desc: "Nationwide adaptive sports programs for veterans and civilians with disabilities.", url: "https://disabledsportsusa.org" },
  { name: "Team Red White & Blue", desc: "Enriches veterans' lives through physical and social activity — running, cycling, and community events.", url: "https://teamrwb.org" },
];

export default function VeteransPage() {
  return (
    <PageLayout
      title="Veterans with Disabilities"
      subtitle="VA disability benefits, veteran-specific support programs, and resources for service members with disabilities across the USA, Canada, and the UK."
      heroImage="/manus-storage/section-veterans_7db60993.jpg"
      heroColor="oklch(0.45 0.12 260)"
      badge="VA Benefits · PTSD · Adaptive Sports · Caregiver Support"
      breadcrumb={[{ label: "Veterans", href: "/veterans" }]}
    >
      <div className="py-16">
        <div className="container space-y-20">

          {/* VA PROGRAMS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>VA Programs</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Key VA Programs for Veterans with Disabilities
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              The VA offers a comprehensive range of benefits for veterans with service-connected disabilities. These are the most important programs to know.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {vaPrograms.map(({ title, desc, link, icon: Icon, color }) => (
                <div key={title} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
                      <Icon className="h-5 w-5" style={{ color }} />
                    </div>
                    <a href={link} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                      <ExternalLink className="h-4 w-4 text-gray-400" />
                    </a>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* DISABILITY RATINGS */}
          <section className="rounded-2xl p-8 md:p-10" style={{ backgroundColor: "oklch(0.97 0.02 260)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: blue }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: blue }}>VA Disability Ratings</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Understanding VA Disability Ratings
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              VA disability ratings range from 0% to 100% in 10% increments. Your rating determines your monthly compensation and access to additional benefits.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4 font-bold text-gray-900">Rating</th>
                    <th className="text-left py-3 px-4 font-bold text-gray-900">Monthly Benefit (2024)</th>
                    <th className="text-left py-3 px-4 font-bold text-gray-900 hidden md:table-cell">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {vaDisabilityRatings.map(({ rating, benefit, note }) => (
                    <tr key={rating} className="border-b border-gray-100 hover:bg-white transition-colors">
                      <td className="py-3 px-4">
                        <span className="font-bold px-2.5 py-1 rounded-full text-white text-xs" style={{ backgroundColor: blue }}>{rating}</span>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{benefit}</td>
                      <td className="py-3 px-4 text-gray-500 hidden md:table-cell">{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <a href="https://va.gov/disability/compensation-rates/veteran-rates" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: blue }}>
                Current VA Rates <ExternalLink className="h-4 w-4" />
              </a>
              <a href="https://va.gov/disability/how-to-file-claim" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 font-semibold text-sm hover:bg-white transition-colors" style={{ borderColor: blue, color: blue }}>
                How to File a Claim <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </section>

          {/* PTSD & MENTAL HEALTH */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Mental Health</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              PTSD & Mental Health Resources
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              PTSD, depression, anxiety, and TBI affect hundreds of thousands of veterans. These resources provide free, confidential support.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {ptsdResources.map(({ name, contact, desc, url, urgent }) => (
                <div key={name} className={`flex flex-col p-6 rounded-xl border-2 ${urgent ? "border-red-200 bg-red-50" : "border-gray-100 bg-white"} hover:shadow-md transition-all duration-200`}>
                  {urgent && (
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-red-600 text-white">CRISIS SUPPORT</span>
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</div>
                      <div className="text-sm font-semibold mt-0.5" style={{ color: urgent ? "#dc2626" : blue }}>{contact}</div>
                    </div>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                      <ExternalLink className="h-4 w-4 text-gray-400" />
                    </a>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ADAPTIVE SPORTS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Adaptive Sports</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Adaptive Sports & Recreation
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              Adaptive sports programs help veterans with disabilities rebuild strength, community, and purpose. These programs are open to veterans at all ability levels.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {adaptiveSports.map(({ name, desc, url }) => (
                <div key={name} className="flex items-start gap-4 p-5 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-shadow">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
                    <Star className="h-4 w-4" style={{ color: teal }} />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</div>
                    <p className="text-sm text-gray-600 leading-relaxed mb-2">{desc}</p>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: teal }}>
                      Learn more <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* VETERAN ORGANIZATIONS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: blue }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: blue }}>Organizations</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Veteran Service Organizations
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              These organizations provide free VA claims assistance, advocacy, and direct services to veterans with disabilities and their families.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {veteranOrgs.map(({ name, region, desc, url, tags }) => (
                <div key={name} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="font-bold text-gray-900 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{region}</div>
                    </div>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                      <ExternalLink className="h-4 w-4 text-gray-400" />
                    </a>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">{desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {tags.map(t => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ backgroundColor: "oklch(0.45 0.12 260 / 0.1)", color: blue }}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* DIRECTORY LINKS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Find Local Help</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Find Veteran Support Near You
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "VA Medical Centers", href: "/directory?q=va+medical+center", icon: Stethoscope },
                { label: "Vet Centers", href: "/directory?q=vet+center+counseling", icon: Heart },
                { label: "VSO Claims Assistance", href: "/directory?q=veteran+service+organization", icon: Shield },
                { label: "Adaptive Sports Programs", href: "/directory?q=adaptive+sports+veteran", icon: Star },
              ].map(({ label, href, icon: Icon }) => (
                <Link key={label} href={href} className="group flex items-center gap-3 p-5 rounded-xl border-2 border-gray-100 hover:border-[oklch(0.45_0.12_260)] bg-white hover:bg-[oklch(0.97_0.02_260)] transition-all duration-200">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.45 0.12 260 / 0.1)" }}>
                    <Icon className="h-4 w-4" style={{ color: blue }} />
                  </div>
                  <span className="font-semibold text-sm text-gray-800 group-hover:text-[oklch(0.45_0.12_260)] transition-colors">{label}</span>
                  <ChevronRight className="h-4 w-4 ml-auto text-gray-400 group-hover:text-[oklch(0.45_0.12_260)] transition-colors" />
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="rounded-2xl p-10 md:p-14 text-center" style={{ background: "linear-gradient(135deg, oklch(0.45 0.12 260) 0%, oklch(0.35 0.12 260) 100%)" }}>
            <Medal className="h-12 w-12 text-white/80 mx-auto mb-5" />
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Serving Those Who Served
            </h3>
            <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
              Veterans with disabilities have earned every benefit available to them. AbilityHub connects you with the VA programs, VSOs, and community organizations that will fight for what you deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/directory?q=veteran+disability" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: orange }}>
                Find Veteran Resources →
              </Link>
              <a href="https://va.gov/disability/how-to-file-claim" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all inline-flex items-center gap-2">
                File a VA Claim <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </section>

        </div>
      </div>
    </PageLayout>
  );
}
