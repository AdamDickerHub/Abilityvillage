import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Printer, ExternalLink, CheckCircle, Medal, DollarSign, Building2, Brain, Car, Phone, ArrowLeft } from "lucide-react";

const HUB_COLOR = "oklch(0.45 0.12 260)";

export default function VeteransResourcePack() {
  return (
    <>
      <SEO
        title="Veterans Resource Pack — Ability Village"
        description="A printable one-page summary of key VA benefits, key contacts, and a benefits checklist for veterans with disabilities."
        url="https://abilityvillage.com/veterans/resource-pack"
      
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" },
          { name: "Veterans Resource Pack", url: "https://abilityvillage.com/veterans/resource-pack" },
        ]}
      />
      <Header />
      <main className="min-h-screen pt-[88px]" style={{ backgroundColor: "oklch(0.97 0.02 260)" }}>
        {/* Hero */}
        <div className="py-10" style={{ backgroundColor: HUB_COLOR }}>
          <div className="container">
            <Link href="/veterans" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4" />Back to Veterans Resource Hub
            </Link>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Veterans Resource Pack
                </h1>
                <p className="text-white/80 text-lg">A printable summary of key VA benefits, contacts, and a benefits checklist for veterans with disabilities</p>
              </div>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50 shadow-lg print:hidden"
                style={{ color: HUB_COLOR }}
              >
                <Printer className="h-4 w-4" />Print / Save as PDF
              </button>
            </div>
          </div>
        </div>

        <div className="container py-10 max-w-4xl">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { value: "3.9M", label: "Veterans with service-connected disabilities" },
              { value: "$3,737", label: "Max monthly VA disability (100%)" },
              { value: "$0", label: "Down payment with VA home loan" },
              { value: "Free", label: "VA healthcare for eligible veterans" },
            ].map(s => (
              <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
                <div className="text-xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>

          {/* VA Disability Benefits */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-50">
                <DollarSign className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>VA Disability Benefits</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "VA Disability Compensation", desc: "Tax-free monthly payments for service-connected disabilities. Rates range from $171/month (10%) to $3,737/month (100%) plus additional amounts for dependents." },
                  { title: "VA Healthcare", desc: "Free or low-cost healthcare for eligible veterans. Priority Group 1 (100% disabled) receives free care. Covers medical, mental health, dental, and prescriptions." },
                  { title: "TDIU — Total Disability Individual Unemployability", desc: "If your disabilities prevent you from working, you may receive 100% compensation even with a lower rating. Must be unable to maintain substantially gainful employment." },
                  { title: "SMC — Special Monthly Compensation", desc: "Additional compensation for veterans with specific severe disabilities: loss of limb, blindness, need for aid and attendance, or housebound status." },
                  { title: "VA Pension", desc: "Needs-based benefit for wartime veterans with limited income who are permanently and totally disabled. Not the same as disability compensation." },
                  { title: "Dependency and Indemnity Compensation (DIC)", desc: "Monthly benefit for surviving spouses and dependents of veterans who died from a service-connected condition or while receiving 100% disability compensation." },
                ].map(b => (
                  <div key={b.title} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 shrink-0 mt-0.5 text-green-500" />
                    <div>
                      <div className="font-semibold text-sm text-gray-900">{b.title}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Housing Benefits */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-50">
                <Building2 className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Housing Benefits</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "VA Home Loan", desc: "No down payment, no PMI, competitive rates. One of the most powerful benefits available to veterans. Use multiple times." },
                  { title: "SAH Grant — Up to $117,014", desc: "Specially Adapted Housing grant for veterans with severe service-connected disabilities. Build, buy, or modify a home." },
                  { title: "SHA Grant — Up to $23,444", desc: "Special Home Adaptation grant for veterans with specific disabilities. Adapts an existing home." },
                  { title: "HUD-VASH", desc: "Rental assistance (Section 8 voucher) plus VA case management for homeless veterans. Contact your local VA." },
                  { title: "HISA Grant — Up to $6,800", desc: "Home Improvements and Structural Alterations grant for disability-related home improvements." },
                  { title: "Homelessness Hotline", desc: "1-877-4AID-VET (1-877-424-3838). 24/7 crisis line for homeless veterans. Connects to local VA homeless programs." },
                ].map(b => (
                  <div key={b.title} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                    <div>
                      <div className="font-semibold text-sm text-gray-900">{b.title}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Mental Health */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-50">
                <Brain className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Mental Health Resources</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "Veterans Crisis Line", desc: "Call 988 and press 1, or text 838255. Available 24/7. Confidential support for veterans in crisis." },
                  { title: "VA Mental Health Services", desc: "Free mental health care for eligible veterans including PTSD treatment, substance use treatment, and MST support. Available at all VA facilities." },
                  { title: "Vet Centers", desc: "Community-based counseling centers providing readjustment counseling, PTSD treatment, and MST support. More accessible than VA medical centers." },
                  { title: "Make the Connection", desc: "maketheconnection.net — VA resource with veteran stories and mental health information." },
                  { title: "PTSD Coach App", desc: "Free VA app for managing PTSD symptoms. Available for iOS and Android." },
                  { title: "Whole Health Program", desc: "VA's holistic approach to health and wellbeing. Includes complementary and integrative health services like yoga, meditation, and acupuncture." },
                ].map(b => (
                  <div key={b.title} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 shrink-0 mt-0.5 text-green-500" />
                    <div>
                      <div className="font-semibold text-sm text-gray-900">{b.title}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Key Contacts */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-50">
                <Phone className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Key Contacts</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { title: "Veterans Crisis Line", contact: "Call 988, press 1 | Text 838255", url: "https://veteranscrisisline.net" },
                  { title: "VA Benefits Hotline", contact: "1-800-827-1000", url: "https://va.gov" },
                  { title: "VA Caregiver Support Line", contact: "1-855-260-3274", url: "https://caregiver.va.gov" },
                  { title: "Homeless Veterans Hotline", contact: "1-877-424-3838", url: "https://va.gov/homeless" },
                  { title: "DAV (Disabled American Veterans)", contact: "dav.org | Free claims help", url: "https://dav.org" },
                  { title: "VFW (Veterans of Foreign Wars)", contact: "vfw.org | Free claims help", url: "https://vfw.org" },
                  { title: "American Legion", contact: "legion.org | Free claims help", url: "https://legion.org" },
                  { title: "Hire Heroes USA", contact: "hireheroesusa.org | Free career help", url: "https://hireheroesusa.org" },
                ].map(c => (
                  <a key={c.title} href={c.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 group">
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 mt-0.5 text-gray-400 group-hover:text-gray-600" />
                    <div>
                      <div className="font-semibold text-xs text-gray-900 group-hover:underline">{c.title}</div>
                      <div className="text-xs text-gray-500">{c.contact}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* Benefits Checklist */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-50">
                <Medal className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Benefits Checklist</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-2">
                {[
                  "File a VA disability claim at va.gov/disability/how-to-file-claim/",
                  "Enroll in VA healthcare at va.gov/health-care/apply/",
                  "Apply for TDIU if disabilities prevent employment",
                  "Apply for VA home loan Certificate of Eligibility",
                  "Apply for SAH/SHA grant if you have severe disabilities",
                  "Apply for VR&E (Chapter 31) if you need education or job training",
                  "Contact a VSO (DAV, VFW, American Legion) for free claims help",
                  "Apply for PCAFC if you have a family caregiver",
                  "Register with your state's veterans affairs office for state benefits",
                  "Apply for property tax exemptions (available in most states)",
                  "Request a copy of your DD-214 if you don't have one",
                  "Ensure your advance directives are on file with the VA",
                  "Connect with your local Vet Center for mental health support",
                  "Ask about the VA Whole Health program at your VA facility",
                ].map(item => (
                  <div key={item} className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <div className="rounded-2xl p-6 text-center print:hidden" style={{ backgroundColor: HUB_COLOR }}>
            <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Explore the Full Veterans Resource Hub</h3>
            <p className="text-white/80 text-sm mb-4">This resource pack is a summary. The full Veterans Resource Hub has 9 comprehensive guides covering every aspect of veteran disability support.</p>
            <Link href="/veterans" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50">
              <Medal className="h-4 w-4" style={{ color: HUB_COLOR }} />
              <span style={{ color: HUB_COLOR }}>Go to Veterans Resource Hub</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
