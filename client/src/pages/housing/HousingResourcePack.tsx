import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Printer, ArrowLeft } from "lucide-react";

const HUB_COLOR = "oklch(0.48 0.15 145)";

export default function ResourcePack() {
  return (
    <>
      <SEO title="Housing Resource Pack — Ability Village" description="A printable resource pack for Housing Resource Hub." url="https://abilityvillage.com/housing/resource-pack" 
        breadcrumbs={[
          { name: "Housing Resource Hub", url: "https://abilityvillage.com/housing" },
          { name: "Housing Resource Pack", url: "https://abilityvillage.com/housing/resource-pack" },
        ]}
      />
      <Header />
      <main className="min-h-screen pt-[88px]" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
        <div className="py-10" style={{ backgroundColor: HUB_COLOR }}>
          <div className="container">
            <Link href="/housing" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4" />Back to Housing Resource Hub
            </Link>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Housing Resource Pack</h1>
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
            <div key="Housing Choice Voucher — largest rental assistance program" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.15 145)", fontFamily: "'Playfair Display', serif" }}>Section 8</div>
              <div className="text-xs text-gray-500 leading-tight">Housing Choice Voucher — largest rental assistance program</div>
            </div>
            <div key="HUD fair housing complaint deadline" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.15 145)", fontFamily: "'Playfair Display', serif" }}>1 year</div>
              <div className="text-xs text-gray-500 leading-tight">HUD fair housing complaint deadline</div>
            </div>
            <div key="Maximum % of income for rent with Section 8 voucher" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.15 145)", fontFamily: "'Playfair Display', serif" }}>30%</div>
              <div className="text-xs text-gray-500 leading-tight">Maximum % of income for rent with Section 8 voucher</div>
            </div>
            <div key="HUD housing counseling available nationwide" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.15 145)", fontFamily: "'Playfair Display', serif" }}>Free</div>
              <div className="text-xs text-gray-500 leading-tight">HUD housing counseling available nationwide</div>
            </div>
          </div>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Your Housing Rights</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
              <div key="Fair Housing Act" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Fair Housing Act</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in housing. Landlords must provide reasonable accommodations and allow modifications.</div>
                </div>
              </div>
              <div key="Reasonable Accommodations" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Reasonable Accommodations</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Changes in rules or policies that allow equal housing opportunity. Examples: service animals, accessible parking, first-floor unit.</div>
                </div>
              </div>
              <div key="Reasonable Modifications" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Reasonable Modifications</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Physical changes to the unit. Tenants typically pay in private housing; landlords pay in federally funded housing.</div>
                </div>
              </div>
              <div key="Section 504 (Federally Funded Housing)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Section 504 (Federally Funded Housing)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Landlords receiving federal funding must make accommodations at their own expense and provide accessible units.</div>
                </div>
              </div>
              <div key="File a Fair Housing Complaint" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">File a Fair Housing Complaint</div>
                  <div className="text-xs text-gray-500 leading-relaxed">hud.gov/fairhousing | 1-800-669-9777 — File within 1 year of the discriminatory act.</div>
                </div>
              </div>
              <div key="Olmstead Decision" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Olmstead Decision</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Requires states to provide community-based housing alternatives to people with disabilities who want them.</div>
                </div>
              </div>
              </div>
            </div>
          </section>
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Housing Programs</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
              <div key="Section 8 / Housing Choice Voucher" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Section 8 / Housing Choice Voucher</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Apply through your local PHA. Find yours at hud.gov/pha. Waitlists can be years — apply now.</div>
                </div>
              </div>
              <div key="Section 811 (Disability Housing)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Section 811 (Disability Housing)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">HUD program for very low-income adults with disabilities. Contact your state housing agency.</div>
                </div>
              </div>
              <div key="HUD-VASH (Veterans)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">HUD-VASH (Veterans)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Section 8 + VA services for homeless veterans. Apply through your VA medical center.</div>
                </div>
              </div>
              <div key="Medicaid HCBS Waivers (Supported Living)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Medicaid HCBS Waivers (Supported Living)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Fund in-home supports and supported living. Apply through your state's DD agency.</div>
                </div>
              </div>
              <div key="Disabled Facilities Grant (UK)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Disabled Facilities Grant (UK)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Up to £30,000 for home adaptations. Apply through your local council.</div>
                </div>
              </div>
              <div key="NDIS SDA (Australia)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">NDIS SDA (Australia)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Specialist Disability Accommodation for NDIS participants with high support needs.</div>
                </div>
              </div>
              </div>
            </div>
          </section>
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Action Checklist</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-2">
                  <div key="Apply for Section 8 / Housing Choice Voucher at your local PHA now" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Apply for Section 8 / Housing Choice Voucher at your local PHA now</span>
                  </div>
                  <div key="Apply for your state's DD services waitlist (for supported living)" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Apply for your state's DD services waitlist (for supported living)</span>
                  </div>
                  <div key="Request reasonable accommodations from your landlord in writing" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Request reasonable accommodations from your landlord in writing</span>
                  </div>
                  <div key="Contact HUD if you experience housing discrimination (1-800-669-9777)" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Contact HUD if you experience housing discrimination (1-800-669-9777)</span>
                  </div>
                  <div key="Find a HUD-approved housing counselor at hud.gov/housingcounseling" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Find a HUD-approved housing counselor at hud.gov/housingcounseling</span>
                  </div>
                  <div key="Ask your state's DD agency about supported living options" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Ask your state's DD agency about supported living options</span>
                  </div>
                  <div key="Contact your local Independent Living Center for housing assistance" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Contact your local Independent Living Center for housing assistance</span>
                  </div>
                  <div key="Explore home modification funding (Medicaid waiver, CDBG, VA grants)" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Explore home modification funding (Medicaid waiver, CDBG, VA grants)</span>
                  </div>
                  <div key="Find a CAPS-certified contractor for accessibility modifications (nahb.org/caps)" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Find a CAPS-certified contractor for accessibility modifications (nahb.org/caps)</span>
                  </div>
                  <div key="Register with local emergency management if you need evacuation assistance" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Register with local emergency management if you need evacuation assistance</span>
                  </div>
                  <div key="Contact your state's fair housing organization for free help" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Contact your state's fair housing organization for free help</span>
                  </div>
                  <div key="Explore ABLE account for saving toward housing expenses" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Explore ABLE account for saving toward housing expenses</span>
                  </div>
              </div>
            </div>
          </section>
          <div className="rounded-2xl p-6 text-center print:hidden" style={{ backgroundColor: HUB_COLOR }}>
            <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Explore the Full Housing Resource Hub</h3>
            <Link href="/housing" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50">
              <span style={{ color: HUB_COLOR }}>Go to Housing Resource Hub →</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
