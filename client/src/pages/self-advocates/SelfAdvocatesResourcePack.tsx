import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Printer, ArrowLeft } from "lucide-react";

const HUB_COLOR = "oklch(0.48 0.12 192)";

export default function ResourcePack() {
  return (
    <>
      <SEO title="Self-Advocates Resource Pack" description="A printable resource pack for Self-Advocates Resource Hub." url="https://abilityvillage.com/self-advocates/resource-pack" 
        breadcrumbs={[
          { name: "Self-Advocates Resource Hub", url: "https://abilityvillage.com/self-advocates" },
          { name: "Self-Advocates Resource Pack", url: "https://abilityvillage.com/self-advocates/resource-pack" },
        ]}
      />
      <Header />
      <main className="min-h-screen pt-[88px]" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
        <div className="py-10" style={{ backgroundColor: HUB_COLOR }}>
          <div className="container">
            <Link href="/self-advocates" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4" />Back to Self-Advocates Resource Hub
            </Link>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Self-Advocates Resource Pack</h1>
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
            <div key="Americans with Disabilities Act — your core protection" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.12 192)", fontFamily: "'Playfair Display', serif" }}>ADA</div>
              <div className="text-xs text-gray-500 leading-tight">Americans with Disabilities Act — your core protection</div>
            </div>
            <div key="Free Appropriate Public Education — your school right" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.12 192)", fontFamily: "'Playfair Display', serif" }}>FAPE</div>
              <div className="text-xs text-gray-500 leading-tight">Free Appropriate Public Education — your school right</div>
            </div>
            <div key="EEOC complaint filing deadline from discriminatory act" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.12 192)", fontFamily: "'Playfair Display', serif" }}>180 days</div>
              <div className="text-xs text-gray-500 leading-tight">EEOC complaint filing deadline from discriminatory act</div>
            </div>
            <div key="P&A legal help in every state" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.48 0.12 192)", fontFamily: "'Playfair Display', serif" }}>Free</div>
              <div className="text-xs text-gray-500 leading-tight">P&A legal help in every state</div>
            </div>
          </div>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Your Core Legal Rights</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
              <div key="ADA Title I (Employment)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">ADA Title I (Employment)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in hiring, firing, and all employment terms. Employers with 15+ employees must provide reasonable accommodations.</div>
                </div>
              </div>
              <div key="ADA Title II (Government)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">ADA Title II (Government)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination by state and local governments including courts, schools, and public transportation.</div>
                </div>
              </div>
              <div key="ADA Title III (Public Places)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">ADA Title III (Public Places)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Businesses open to the public must be accessible and provide effective communication.</div>
                </div>
              </div>
              <div key="Section 504 (Federal Programs)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Section 504 (Federal Programs)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in programs receiving federal funding including public schools, colleges, and hospitals.</div>
                </div>
              </div>
              <div key="Fair Housing Act" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Fair Housing Act</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in housing. Landlords must provide reasonable accommodations and allow modifications.</div>
                </div>
              </div>
              <div key="IDEA (Education)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">IDEA (Education)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Guarantees free appropriate public education in the least restrictive environment for children with disabilities ages 3-21.</div>
                </div>
              </div>
              </div>
            </div>
          </section>
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Contacts</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
              <div key="EEOC (Employment Discrimination)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">EEOC (Employment Discrimination)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">1-800-669-4000 | eeoc.gov — File employment discrimination charges.</div>
                </div>
              </div>
              <div key="DOJ ADA Information Line" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">DOJ ADA Information Line</div>
                  <div className="text-xs text-gray-500 leading-relaxed">1-800-514-0301 | ada.gov — ADA questions and complaints.</div>
                </div>
              </div>
              <div key="HUD Fair Housing" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">HUD Fair Housing</div>
                  <div className="text-xs text-gray-500 leading-relaxed">1-800-669-9777 | hud.gov/fairhousing — Housing discrimination complaints.</div>
                </div>
              </div>
              <div key="Your State P&A Organization" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Your State P&A Organization</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Free legal help for disability discrimination. Find yours at ndrn.org.</div>
                </div>
              </div>
              <div key="Job Accommodation Network (JAN)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Job Accommodation Network (JAN)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">1-800-526-7234 | askjan.org — Free workplace accommodation consulting.</div>
                </div>
              </div>
              <div key="988 Mental Health Crisis Line" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">988 Mental Health Crisis Line</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Call or text 988 — 24/7 mental health crisis support.</div>
                </div>
              </div>
              </div>
            </div>
          </section>
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Action Checklist</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-2">
                  <div key="Know your disability and how it affects your daily life" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Know your disability and how it affects your daily life</span>
                  </div>
                  <div key="Request accommodations in writing and keep copies" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Request accommodations in writing and keep copies</span>
                  </div>
                  <div key="Document all incidents of discrimination with dates and names" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Document all incidents of discrimination with dates and names</span>
                  </div>
                  <div key="File EEOC complaint within 180-300 days of employment discrimination" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">File EEOC complaint within 180-300 days of employment discrimination</span>
                  </div>
                  <div key="File HUD complaint within 1 year of housing discrimination" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">File HUD complaint within 1 year of housing discrimination</span>
                  </div>
                  <div key="Contact your state's P&A organization for free legal help" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Contact your state's P&A organization for free legal help</span>
                  </div>
                  <div key="Register to vote at vote.gov" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Register to vote at vote.gov</span>
                  </div>
                  <div key="Request accessible voting options from your local election office" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Request accessible voting options from your local election office</span>
                  </div>
                  <div key="Complete advance directives (healthcare proxy, living will)" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Complete advance directives (healthcare proxy, living will)</span>
                  </div>
                  <div key="Join a self-advocacy organization in your community" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Join a self-advocacy organization in your community</span>
                  </div>
                  <div key="Connect with your local Independent Living Center (ilru.org)" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Connect with your local Independent Living Center (ilru.org)</span>
                  </div>
                  <div key="Know your right to refuse medical treatment" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Know your right to refuse medical treatment</span>
                  </div>
              </div>
            </div>
          </section>
          <div className="rounded-2xl p-6 text-center print:hidden" style={{ backgroundColor: HUB_COLOR }}>
            <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Explore the Full Self-Advocates Resource Hub</h3>
            <Link href="/self-advocates" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50">
              <span style={{ color: HUB_COLOR }}>Go to Self-Advocates Resource Hub →</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
