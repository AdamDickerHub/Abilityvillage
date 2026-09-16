import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Printer, ArrowLeft } from "lucide-react";

const HUB_COLOR = "oklch(0.45 0.14 260)";

export default function ResourcePack() {
  return (
    <>
      <SEO title="Advocates & Legal Resource Pack" description="A printable resource pack for Advocates & Legal Resource Hub." url="https://abilityvillage.com/advocates/resource-pack" 
        breadcrumbs={[
          { name: "Advocates & Legal Resource Hub", url: "https://abilityvillage.com/advocates" },
          { name: "Advocates & Legal Resource Pack", url: "https://abilityvillage.com/advocates/resource-pack" },
        ]}
      />
      <Header />
      <main className="min-h-screen pt-[88px]" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
        <div className="py-10" style={{ backgroundColor: HUB_COLOR }}>
          <div className="container">
            <Link href="/advocates" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4" />Back to Advocates & Legal Resource Hub
            </Link>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Advocates & Legal Resource Pack</h1>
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
            <div key="State must investigate IDEA complaint within 60 days" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.45 0.14 260)", fontFamily: "'Playfair Display', serif" }}>60 days</div>
              <div className="text-xs text-gray-500 leading-tight">State must investigate IDEA complaint within 60 days</div>
            </div>
            <div key="EEOC complaint deadline from discriminatory act" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.45 0.14 260)", fontFamily: "'Playfair Display', serif" }}>180 days</div>
              <div className="text-xs text-gray-500 leading-tight">EEOC complaint deadline from discriminatory act</div>
            </div>
            <div key="HUD fair housing complaint deadline" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.45 0.14 260)", fontFamily: "'Playfair Display', serif" }}>1 year</div>
              <div className="text-xs text-gray-500 leading-tight">HUD fair housing complaint deadline</div>
            </div>
            <div key="P&A legal help and PTI advocacy in every state" className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
              <div className="text-xl font-bold mb-1" style={{ color: "oklch(0.45 0.14 260)", fontFamily: "'Playfair Display', serif" }}>Free</div>
              <div className="text-xs text-gray-500 leading-tight">P&A legal help and PTI advocacy in every state</div>
            </div>
          </div>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Advocacy Resources</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
              <div key="Parent Training & Information Centers (PTI)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Parent Training & Information Centers (PTI)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Free IEP advocacy help in every state. parentcenterhub.org — find your state's PTI.</div>
                </div>
              </div>
              <div key="State Protection & Advocacy (P&A)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">State Protection & Advocacy (P&A)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Free legal help for disability rights issues. Find yours at ndrn.org.</div>
                </div>
              </div>
              <div key="Disability Rights Advocates" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Disability Rights Advocates</div>
                  <div className="text-xs text-gray-500 leading-relaxed">dralegal.org — Nonprofit law firm litigating disability rights cases.</div>
                </div>
              </div>
              <div key="Special Needs Alliance" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Special Needs Alliance</div>
                  <div className="text-xs text-gray-500 leading-relaxed">specialneedsalliance.org — Attorneys specializing in disability planning and benefits.</div>
                </div>
              </div>
              <div key="Wrightslaw" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Wrightslaw</div>
                  <div className="text-xs text-gray-500 leading-relaxed">wrightslaw.com — Comprehensive IEP law and advocacy resources.</div>
                </div>
              </div>
              <div key="IPSEA (UK)" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">IPSEA (UK)</div>
                  <div className="text-xs text-gray-500 leading-relaxed">ipsea.org.uk — Free legal advice for UK SEND families.</div>
                </div>
              </div>
              </div>
            </div>
          </section>
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>When to Escalate IEP Disputes</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
              <div key="Step 1: Request a Meeting in Writing" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Step 1: Request a Meeting in Writing</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Always put IEP concerns in writing. The school must respond.</div>
                </div>
              </div>
              <div key="Step 2: Send a Parent Concerns Letter" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Step 2: Send a Parent Concerns Letter</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Document your concerns in writing before the meeting. This becomes part of the official record.</div>
                </div>
              </div>
              <div key="Step 3: File a State Complaint" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Step 3: File a State Complaint</div>
                  <div className="text-xs text-gray-500 leading-relaxed">File with your state education agency. The state must investigate within 60 days.</div>
                </div>
              </div>
              <div key="Step 4: Request Mediation" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Step 4: Request Mediation</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Free, informal process. A neutral mediator helps both parties reach agreement.</div>
                </div>
              </div>
              <div key="Step 5: Due Process Hearing" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Step 5: Due Process Hearing</div>
                  <div className="text-xs text-gray-500 leading-relaxed">Formal legal proceeding. Consult an attorney first.</div>
                </div>
              </div>
              <div key="Step 6: Contact OCR" className="flex items-start gap-2">
                <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-xs text-gray-900">Step 6: Contact OCR</div>
                  <div className="text-xs text-gray-500 leading-relaxed">File a complaint with the Office for Civil Rights at the Dept. of Education for Section 504 violations.</div>
                </div>
              </div>
              </div>
            </div>
          </section>
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Action Checklist</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-2">
                  <div key="Keep copies of all IEPs, evaluations, and school correspondence" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Keep copies of all IEPs, evaluations, and school correspondence</span>
                  </div>
                  <div key="Request all evaluation reports at least 5 days before IEP meetings" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Request all evaluation reports at least 5 days before IEP meetings</span>
                  </div>
                  <div key="Send a written Parent Concerns letter before every IEP meeting" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Send a written Parent Concerns letter before every IEP meeting</span>
                  </div>
                  <div key="Never sign an IEP under pressure — take it home to review" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Never sign an IEP under pressure — take it home to review</span>
                  </div>
                  <div key="Request an independent evaluation if you disagree with school's evaluation" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Request an independent evaluation if you disagree with school's evaluation</span>
                  </div>
                  <div key="Contact your state's PTI for free IEP advocacy help" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Contact your state's PTI for free IEP advocacy help</span>
                  </div>
                  <div key="File EEOC complaint within 180-300 days of employment discrimination" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">File EEOC complaint within 180-300 days of employment discrimination</span>
                  </div>
                  <div key="File HUD complaint within 1 year of housing discrimination" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">File HUD complaint within 1 year of housing discrimination</span>
                  </div>
                  <div key="Contact P&A for free legal help with disability rights issues" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Contact P&A for free legal help with disability rights issues</span>
                  </div>
                  <div key="Document all incidents of discrimination with dates and names" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Document all incidents of discrimination with dates and names</span>
                  </div>
                  <div key="Know the difference between IEP (IDEA) and 504 Plan (Section 504)" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Know the difference between IEP (IDEA) and 504 Plan (Section 504)</span>
                  </div>
                  <div key="Request mediation before due process — it's free and less adversarial" className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">Request mediation before due process — it's free and less adversarial</span>
                  </div>
              </div>
            </div>
          </section>
          <div className="rounded-2xl p-6 text-center print:hidden" style={{ backgroundColor: HUB_COLOR }}>
            <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Explore the Full Advocates & Legal Resource Hub</h3>
            <Link href="/advocates" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50">
              <span style={{ color: HUB_COLOR }}>Go to Advocates & Legal Resource Hub →</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
