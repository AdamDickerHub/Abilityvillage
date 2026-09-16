import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Printer, ArrowLeft } from "lucide-react";

const HUB_COLOR = "oklch(0.48 0.12 192)";

export default function ResourcePack() {
  return (
    <>
      <SEO title="Assistive Technology Resource Pack" description="A printable resource pack for Assistive Technology Resource Hub." url="https://abilityvillage.com/technology/resource-pack" 
        breadcrumbs={[
          { name: "Assistive Technology Resource Hub", url: "https://abilityvillage.com/technology" },
          { name: "Assistive Technology Resource Pack", url: "https://abilityvillage.com/technology/resource-pack" },
        ]}
      />
      <Header />
      <main className="min-h-screen pt-[88px]" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
        <div className="py-10" style={{ backgroundColor: HUB_COLOR }}>
          <div className="container">
            <Link href="/technology" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4" />Back to Assistive Technology Resource Hub
            </Link>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Assistive Technology Resource Pack</h1>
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
            <div key="AT evaluation from your state's AT program" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.12 192)", fontFamily: "'Playfair Display', serif" }}>Free</div>
              <div className="text-xs text-gray-500 leading-tight">AT evaluation from your state's AT program</div>
            </div>
            <div key="AT device loans from state AT lending libraries" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.12 192)", fontFamily: "'Playfair Display', serif" }}>$0</div>
              <div className="text-xs text-gray-500 leading-tight">AT device loans from state AT lending libraries</div>
            </div>
            <div key="School districts must provide AT if needed for education" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.12 192)", fontFamily: "'Playfair Display', serif" }}>IDEA</div>
              <div className="text-xs text-gray-500 leading-tight">School districts must provide AT if needed for education</div>
            </div>
            <div key="Primary funder of AT for people with disabilities" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.12 192)", fontFamily: "'Playfair Display', serif" }}>Medicaid</div>
              <div className="text-xs text-gray-500 leading-tight">Primary funder of AT for people with disabilities</div>
            </div>
          </div>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>AT Funding Sources</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
              <div key="Medicaid HCBS Waivers" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Medicaid HCBS Waivers</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Many states' waivers cover AT. Contact your state's DD agency or Medicaid office. Requires documentation of medical necessity.</div>
                </div>
              </div>
              <div key="School Districts (IDEA)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">School Districts (IDEA)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Schools must provide AT if needed for a student to benefit from special education. AT belongs to the school.</div>
                </div>
              </div>
              <div key="Vocational Rehabilitation (VR)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Vocational Rehabilitation (VR)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">VR can fund AT needed for employment or education. Contact your state's VR agency.</div>
                </div>
              </div>
              <div key="Medicare Part B" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Medicare Part B</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Covers durable medical equipment including power wheelchairs and communication devices. Requires physician's order.</div>
                </div>
              </div>
              <div key="State AT Programs" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">State AT Programs</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Every state has an AT program with device loans, demonstrations, and funding assistance. Find yours at ataporg.org.</div>
                </div>
              </div>
              <div key="VA AT Benefits" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">VA AT Benefits</div>
                  <div className="text-xs text-gray-500 leading-relaxed">The VA provides AT to eligible veterans through the Prosthetics and Sensory Aids Service. va.gov</div>
                </div>
              </div>
              </div>
            </div>
          </section>
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key AT Resources</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
              <div key="Your State AT Program" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Your State AT Program</div>
                  <div className="text-xs text-gray-500 leading-relaxed">ataporg.org — Find your state's AT program for free device loans, demonstrations, and funding help.</div>
                </div>
              </div>
              <div key="ASHA (AAC/Communication)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">ASHA (AAC/Communication)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">asha.org — Find SLPs with AAC expertise. AAC information for families.</div>
                </div>
              </div>
              <div key="ATIA (AT Industry Association)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">ATIA (AT Industry Association)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">atia.org — Annual conference and resources for AT professionals.</div>
                </div>
              </div>
              <div key="Job Accommodation Network (JAN)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Job Accommodation Network (JAN)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">askjan.org — Free workplace AT consulting. 1-800-526-7234.</div>
                </div>
              </div>
              <div key="Be My Eyes (Vision)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Be My Eyes (Vision)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">bemyeyes.com — Free app connecting blind users with sighted volunteers.</div>
                </div>
              </div>
              <div key="Communication First (AAC)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Communication First (AAC)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">communicationfirst.org — Advocacy for people who use AAC.</div>
                </div>
              </div>
              </div>
            </div>
          </section>
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Action Checklist</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-2">
                  <div key="Contact your state's AT program for a free AT evaluation" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Contact your state's AT program for a free AT evaluation</span>
                  </div>
                  <div key="Borrow AT devices from your state's AT lending library before buying" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Borrow AT devices from your state's AT lending library before buying</span>
                  </div>
                  <div key="Request an AT evaluation as part of your child's IEP" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Request an AT evaluation as part of your child's IEP</span>
                  </div>
                  <div key="Ask your SLP about AAC options if your child has communication challenges" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Ask your SLP about AAC options if your child has communication challenges</span>
                  </div>
                  <div key="Contact VR about AT funding for employment" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Contact VR about AT funding for employment</span>
                  </div>
                  <div key="Check Medicaid waiver coverage for AT in your state" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Check Medicaid waiver coverage for AT in your state</span>
                  </div>
                  <div key="Explore free AT apps (Be My Eyes, Seeing AI, Otter.ai) before buying hardware" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Explore free AT apps (Be My Eyes, Seeing AI, Otter.ai) before buying hardware</span>
                  </div>
                  <div key="Request AT as a workplace accommodation from your employer" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Request AT as a workplace accommodation from your employer</span>
                  </div>
                  <div key="Ask your school district about AT for your child's 504 plan" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Ask your school district about AT for your child's 504 plan</span>
                  </div>
                  <div key="Contact ASHA to find an SLP with AAC expertise" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Contact ASHA to find an SLP with AAC expertise</span>
                  </div>
                  <div key="Check if your insurance covers durable medical equipment" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Check if your insurance covers durable medical equipment</span>
                  </div>
                  <div key="Explore AT reuse programs for refurbished devices at low cost" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Explore AT reuse programs for refurbished devices at low cost</span>
                  </div>
              </div>
            </div>
          </section>
          <div className="rounded-2xl p-6 text-center print:hidden" style={{ backgroundColor: HUB_COLOR }}>
            <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Explore the Full Assistive Technology Resource Hub</h3>
            <Link href="/technology" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50">
              <span style={{ color: HUB_COLOR }}>Go to Assistive Technology Resource Hub →</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
