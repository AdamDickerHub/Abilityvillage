import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Printer, ExternalLink, CheckCircle, Heart, DollarSign, Scale, Coffee, Phone, ArrowLeft, Brain } from "lucide-react";

const HUB_COLOR = "oklch(0.48 0.12 192)";

export default function CaregiversResourcePack() {
  return (
    <>
      <SEO
        title="Caregivers Resource Pack — Ability Village"
        description="A printable one-page summary of FMLA, Medicaid self-direction, respite care, caregiver tax benefits, and key contacts for family caregivers."
        url="https://abilityvillage.com/caregivers/resource-pack"
      
        breadcrumbs={[
          { name: "Caregivers Resource Hub", url: "https://abilityvillage.com/caregivers" },
          { name: "Caregivers Resource Pack", url: "https://abilityvillage.com/caregivers/resource-pack" },
        ]}
      />
      <Header />
      <main className="min-h-screen pt-[88px]" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
        {/* Hero */}
        <div className="py-10" style={{ backgroundColor: HUB_COLOR }}>
          <div className="container">
            <Link href="/caregivers" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4" />Back to Caregivers Resource Hub
            </Link>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Caregivers Resource Pack
                </h1>
                <p className="text-white/80 text-lg">A printable summary of FMLA, Medicaid self-direction, respite care, caregiver tax benefits, and key financial support programs</p>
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
              { value: "53M+", label: "Unpaid family caregivers in the US" },
              { value: "12 weeks", label: "FMLA unpaid job-protected leave" },
              { value: "$324K", label: "Average lifetime income loss from caregiving" },
              { value: "$700–$2,400", label: "Monthly VA PCAFC caregiver stipend" },
            ].map(s => (
              <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
                <div className="text-xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Financial Support for Caregivers */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.15)" }}>
                <DollarSign className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Support for Caregivers</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "Medicaid Self-Direction / CDPA", desc: "Many states allow family members (except spouses in most states) to be paid as personal care aides through Medicaid. Contact your state's Medicaid office and ask about 'self-directed services' or 'consumer-directed personal assistance.'" },
                  { title: "VA PCAFC Caregiver Stipend", desc: "For caregivers of eligible veterans: $700–$2,400/month stipend, CHAMPVA health insurance, and 30 days/year respite care. Apply at va.gov or call 1-855-260-3274." },
                  { title: "Caregiver Tax Credits", desc: "You may claim the person you care for as a dependent, deduct medical expenses over 7.5% of AGI, and claim the Dependent Care Tax Credit (up to $3,000). Consult a tax professional." },
                  { title: "State Caregiver Support Programs", desc: "Many states have programs providing financial assistance, training, and respite to family caregivers. Contact your state's Area Agency on Aging or department of social services." },
                  { title: "Paid Family Leave (State Programs)", desc: "Many states now have paid family leave programs providing partial wage replacement during caregiving leave. Check your state's program — currently available in CA, NY, NJ, WA, MA, CT, OR, CO, and more." },
                  { title: "SNAP and Other Assistance", desc: "If caregiving has reduced your income, you may qualify for SNAP (food assistance), LIHEAP (energy assistance), and other means-tested programs. Apply through your state's social services office." },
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

          {/* Legal Protections */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.15)" }}>
                <Scale className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Legal Protections for Caregivers</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "FMLA — Family and Medical Leave Act", desc: "Up to 12 weeks of unpaid, job-protected leave per year for caregiving. Military caregivers get up to 26 weeks. Applies to employers with 50+ employees. You cannot be fired for taking FMLA leave." },
                  { title: "ADA Caregiver Protections", desc: "The ADA prohibits discrimination against employees who are associated with someone with a disability. You cannot be fired or demoted because you care for someone with a disability." },
                  { title: "Power of Attorney (POA)", desc: "Authorizes you to make financial and legal decisions for the person you care for. A durable POA remains in effect if they become incapacitated. Essential for managing finances and legal matters." },
                  { title: "Healthcare Proxy / Medical POA", desc: "Authorizes you to make medical decisions if the person cannot make them themselves. Different from a living will — it designates you as the decision-maker." },
                  { title: "Guardianship", desc: "Court-ordered legal authority to make decisions for someone who has been found legally incapacitated. A significant step — consider less restrictive alternatives (supported decision-making) first." },
                  { title: "Caregiver Agreements", desc: "A written agreement between the caregiver and the person receiving care (or their family) specifying services, compensation, and expectations. Protects both parties and can be used for Medicaid planning." },
                ].map(r => (
                  <div key={r.title} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                    <div>
                      <div className="font-semibold text-sm text-gray-900">{r.title}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{r.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Respite Care */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.15)" }}>
                <Coffee className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Respite Care Options</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "Medicaid HCBS Waiver Respite", desc: "Most states' Medicaid waivers include respite care as a covered service. Contact your state's Medicaid office or DD agency to apply." },
                  { title: "ARCH National Respite Network", desc: "archrrespite.org — The most comprehensive directory of respite care programs in the US. Search by state and disability type." },
                  { title: "LIFESPAN Respite Programs", desc: "Many states have LIFESPAN Respite programs providing vouchers or funding. Contact your state's aging and disability resource center." },
                  { title: "VA Respite Care (PCAFC)", desc: "Up to 30 days/year of respite care for caregivers of eligible veterans. Contact your VA Caregiver Support Coordinator." },
                  { title: "Nonprofit Respite Programs", desc: "Easter Seals, The Arc, United Cerebral Palsy, and many other nonprofits provide or fund respite care. Contact your local chapter." },
                  { title: "Emergency Respite", desc: "For caregivers in crisis. Call 211 for local emergency respite resources. Some states have dedicated crisis respite programs." },
                ].map(r => (
                  <div key={r.title} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 shrink-0 mt-0.5 text-green-500" />
                    <div>
                      <div className="font-semibold text-sm text-gray-900">{r.title}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{r.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Key Contacts */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.15)" }}>
                <Phone className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Key Contacts</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { title: "Caregiver Action Network", contact: "1-855-227-3640 | caregiveraction.org", url: "https://caregiveraction.org" },
                  { title: "Family Caregiver Alliance", contact: "caregiver.org | 1-800-445-8106", url: "https://caregiver.org" },
                  { title: "ARCH National Respite Network", contact: "archrespite.org", url: "https://archrespite.org" },
                  { title: "VA Caregiver Support Line", contact: "1-855-260-3274", url: "https://caregiver.va.gov" },
                  { title: "211 — Local Resources", contact: "Call 211 or visit 211.org", url: "https://211.org" },
                  { title: "988 Mental Health Crisis Line", contact: "Call or text 988", url: "https://988lifeline.org" },
                  { title: "AARP Caregiving Center", contact: "aarp.org/caregiving", url: "https://aarp.org/caregiving" },
                  { title: "Ability Village Caregivers Resource Hub", contact: "abilityvillage.com/caregivers", url: "/caregivers" },
                ].map(c => (
                  <a key={c.title} href={c.url} target={c.url.startsWith('/') ? '_self' : '_blank'} rel="noopener noreferrer" className="flex items-start gap-2 group">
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

          {/* Caregiver Checklist */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.15)" }}>
                <Heart className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Caregiver Action Checklist</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-2">
                {[
                  "Contact your state's Medicaid office about self-directed services",
                  "Apply for FMLA leave if you need to reduce work hours",
                  "Check your state's paid family leave program",
                  "Apply for VA PCAFC if you care for a veteran",
                  "Contact ARCH National Respite Network for local respite options",
                  "Ensure power of attorney documents are in place",
                  "Ensure healthcare proxy / medical POA is in place",
                  "Create a care guide for emergency caregivers",
                  "Connect with a caregiver support group",
                  "Schedule your own medical and dental appointments",
                  "Apply for caregiver tax credits with your tax return",
                  "Contact 211 for local caregiver support services",
                  "Consider a caregiver agreement if you are providing paid care",
                  "Plan for your own future — retirement, health insurance, savings",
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
            <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Explore the Full Caregivers Resource Hub</h3>
            <p className="text-white/80 text-sm mb-4">This resource pack is a summary. The full Caregivers Resource Hub has 8 comprehensive guides covering every aspect of family and professional caregiving.</p>
            <Link href="/caregivers" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50">
              <Heart className="h-4 w-4" style={{ color: HUB_COLOR }} />
              <span style={{ color: HUB_COLOR }}>Go to Caregivers Resource Hub</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
