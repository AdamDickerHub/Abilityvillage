import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Printer, ArrowLeft } from "lucide-react";

const HUB_COLOR = "oklch(0.48 0.18 260)";

export default function ResourcePack() {
  return (
    <>
      <SEO title="Education Resource Pack — Ability Village" description="A printable resource pack for Education Resource Hub." url="https://abilityvillage.com/education/resource-pack" 
        breadcrumbs={[
          { name: "Education Resource Hub", url: "https://abilityvillage.com/education" },
          { name: "Education Resource Pack", url: "https://abilityvillage.com/education/resource-pack" },
        ]}
      />
      <Header />
      <main className="min-h-screen pt-[88px]" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
        <div className="py-10" style={{ backgroundColor: HUB_COLOR }}>
          <div className="container">
            <Link href="/education" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4" />Back to Education Resource Hub
            </Link>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Education Resource Pack</h1>
                <p className="text-white/80 text-lg">A printable summary of key rights, benefits, contacts, and action steps</p>
              </div>
              <button onClick={() => window.print()} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50 shadow-lg print:hidden" style={{ color: HUB_COLOR }}>
                <Printer className="h-4 w-4" />Print / Save as PDF
              </button>
            </div>
          </div>
        </div>
        <div className="container py-10 max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div key="Free Appropriate Public Education — your child's right" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.18 260)", fontFamily: "'Playfair Display', serif" }}>FAPE</div>
              <div className="text-xs text-gray-500 leading-tight">Free Appropriate Public Education — your child's right</div>
            </div>
            <div key="School must evaluate after you give written consent" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.18 260)", fontFamily: "'Playfair Display', serif" }}>60 days</div>
              <div className="text-xs text-gray-500 leading-tight">School must evaluate after you give written consent</div>
            </div>
            <div key="Free Early Intervention services under IDEA Part C" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.18 260)", fontFamily: "'Playfair Display', serif" }}>Ages 0–3</div>
              <div className="text-xs text-gray-500 leading-tight">Free Early Intervention services under IDEA Part C</div>
            </div>
            <div key="PTI advocacy help in every state" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.18 260)", fontFamily: "'Playfair Display', serif" }}>Free</div>
              <div className="text-xs text-gray-500 leading-tight">PTI advocacy help in every state</div>
            </div>
          </div>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Your Child's Education Rights</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
              <div key="FAPE (Free Appropriate Public Education)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">FAPE (Free Appropriate Public Education)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Every child with a disability ages 3-21 has the right to a free, appropriate public education in the least restrictive environment.</div>
                </div>
              </div>
              <div key="IEP (Individualized Education Program)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">IEP (Individualized Education Program)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Legally binding document outlining goals, services, and accommodations. Request one in writing from your school district's special ed coordinator.</div>
                </div>
              </div>
              <div key="504 Plan" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">504 Plan</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Accommodations for students who don't qualify for an IEP. Broader eligibility. Examples: extended time, sensory breaks, preferential seating.</div>
                </div>
              </div>
              <div key="Early Intervention (Ages 0-3)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Early Intervention (Ages 0-3)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Free therapy services under IDEA Part C. Contact your state's EI program immediately if you have concerns.</div>
                </div>
              </div>
              <div key="Parent Rights Under IDEA" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Parent Rights Under IDEA</div>
                  <div className="text-xs text-gray-500 leading-relaxed">You are an equal IEP team member. You can bring an advocate or attorney. You can request an independent evaluation at school expense.</div>
                </div>
              </div>
              <div key="Transition Planning (Age 16+)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Transition Planning (Age 16+)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">IEP must include transition goals for post-secondary education, employment, and independent living starting at age 16.</div>
                </div>
              </div>
              </div>
            </div>
          </section>
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Education Resources</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
              <div key="Parent Training & Information Centers (PTI)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Parent Training & Information Centers (PTI)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">parentcenterhub.org — Free IEP advocacy help in every state.</div>
                </div>
              </div>
              <div key="Wrightslaw" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Wrightslaw</div>
                  <div className="text-xs text-gray-500 leading-relaxed">wrightslaw.com — Comprehensive special education law and advocacy resources.</div>
                </div>
              </div>
              <div key="Understood.org" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Understood.org</div>
                  <div className="text-xs text-gray-500 leading-relaxed">understood.org — Resources for parents of children with learning and attention issues.</div>
                </div>
              </div>
              <div key="COPAA (Council of Parent Attorneys and Advocates)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">COPAA (Council of Parent Attorneys and Advocates)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">copaa.org — Find special education attorneys and advocates.</div>
                </div>
              </div>
              <div key="OSEP (Office of Special Education Programs)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">OSEP (Office of Special Education Programs)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">ed.gov/osep — Federal oversight of IDEA. File complaints about state violations.</div>
                </div>
              </div>
              <div key="Vocational Rehabilitation (VR)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Vocational Rehabilitation (VR)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Free employment and education services for students with disabilities. Contact your state's VR agency.</div>
                </div>
              </div>
              </div>
            </div>
          </section>
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Action Checklist</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-2">
                  <div key="Contact your state's Early Intervention program if child is under 3" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Contact your state's Early Intervention program if child is under 3</span>
                  </div>
                  <div key="Request an evaluation in writing from your school district" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Request an evaluation in writing from your school district</span>
                  </div>
                  <div key="Attend all IEP meetings — you are an equal team member" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Attend all IEP meetings — you are an equal team member</span>
                  </div>
                  <div key="Request all evaluation reports at least 5 days before IEP meetings" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Request all evaluation reports at least 5 days before IEP meetings</span>
                  </div>
                  <div key="Never sign an IEP under pressure — take it home to review" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Never sign an IEP under pressure — take it home to review</span>
                  </div>
                  <div key="Contact your state's PTI for free IEP advocacy help" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Contact your state's PTI for free IEP advocacy help</span>
                  </div>
                  <div key="Apply for your state's DD services waitlist (for post-school services)" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Apply for your state's DD services waitlist (for post-school services)</span>
                  </div>
                  <div key="Contact VR about funding for college or vocational training" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Contact VR about funding for college or vocational training</span>
                  </div>
                  <div key="Request AT evaluation as part of your child's IEP" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Request AT evaluation as part of your child's IEP</span>
                  </div>
                  <div key="Plan for transition to adult services starting at age 14-16" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Plan for transition to adult services starting at age 14-16</span>
                  </div>
                  <div key="Apply for SSI at age 18 (processing takes months — apply early)" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Apply for SSI at age 18 (processing takes months — apply early)</span>
                  </div>
                  <div key="Contact your state's P&A organization if school violates IDEA" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Contact your state's P&A organization if school violates IDEA</span>
                  </div>
              </div>
            </div>
          </section>
          <div className="rounded-2xl p-6 text-center print:hidden" style={{ backgroundColor: HUB_COLOR }}>
            <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Explore the Full Education Resource Hub</h3>
            <Link href="/education" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50">
              <span style={{ color: HUB_COLOR }}>Go to Education Resource Hub →</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
