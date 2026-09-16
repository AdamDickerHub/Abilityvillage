import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Printer, ExternalLink, CheckCircle, Baby, DollarSign, BookOpen, Brain, Phone, ArrowLeft, Heart, Scale } from "lucide-react";

const HUB_COLOR = "oklch(0.55 0.15 140)";

export default function ParentsResourcePack() {
  return (
    <>
      <SEO
        title="Parents Resource Pack — Ability Village"
        description="A printable one-page summary of SSI, Medicaid waivers, ABLE accounts, IEP rights, and key contacts for parents of children with disabilities."
        url="https://abilityvillage.com/parents/resource-pack"
      
        breadcrumbs={[
          { name: "Parents Resource Hub", url: "https://abilityvillage.com/parents" },
          { name: "Parents Resource Pack", url: "https://abilityvillage.com/parents/resource-pack" },
        ]}
      />
      <Header />
      <main className="min-h-screen pt-[88px]" style={{ backgroundColor: "oklch(0.97 0.02 140)" }}>
        {/* Hero */}
        <div className="py-10" style={{ backgroundColor: HUB_COLOR }}>
          <div className="container">
            <Link href="/parents" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4" />Back to Parents Resource Hub
            </Link>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Parents Resource Pack
                </h1>
                <p className="text-white/80 text-lg">A printable summary of key benefits, IEP rights, financial tools, and contacts — take it to your first attorney or specialist meeting</p>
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
              { value: "$943/mo", label: "Max SSI payment (2024)" },
              { value: "Free", label: "Medicaid for qualifying children" },
              { value: "$18,000", label: "Annual ABLE account contribution limit" },
              { value: "FAPE", label: "Free Appropriate Public Education — your child's right" },
            ].map(s => (
              <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
                <div className="text-xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Financial Benefits */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 140 / 0.15)" }}>
                <DollarSign className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Benefits</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "SSI — Supplemental Security Income", desc: "Monthly cash payments up to $943/month (2024) for children with disabilities whose families have limited income. Apply at ssa.gov or your local Social Security office. Apply as early as possible — processing takes months." },
                  { title: "Medicaid", desc: "Free health insurance covering medical, dental, vision, mental health, therapy, and prescriptions. Children who qualify for SSI automatically qualify for Medicaid in most states. Apply through your state's Medicaid office." },
                  { title: "Medicaid HCBS Waivers", desc: "Fund in-home and community services: respite care, personal care, therapies, assistive technology, and more. Waitlists can be years long — apply now even if you don't need services yet. Contact your state's DD agency." },
                  { title: "ABLE Account", desc: "Tax-advantaged savings account for people with disabilities. Up to $18,000/year (2024). Doesn't affect SSI eligibility up to $100,000. Use for disability-related expenses. Open at your state's ABLE program or ABLEnow.org." },
                  { title: "Special Needs Trust (SNT)", desc: "Legal trust that holds assets for your child without affecting government benefits. Essential if you have significant assets or expect an inheritance. Requires an attorney. Consult a special needs attorney." },
                  { title: "Child and Dependent Care Tax Credit", desc: "Up to $3,000 for one child, $6,000 for two or more. Covers childcare and special needs programs that allow you to work. File with your federal tax return." },
                  { title: "Medical Expense Deduction", desc: "Deduct medical expenses exceeding 7.5% of your adjusted gross income. Includes therapy, medical equipment, and special education tuition. Keep all receipts." },
                  { title: "State Disability Programs", desc: "Many states have additional financial assistance programs. Contact your state's developmental disability agency for state-specific benefits." },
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

          {/* School Rights */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 140 / 0.15)" }}>
                <BookOpen className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>School Rights (IDEA & Section 504)</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "FAPE — Free Appropriate Public Education", desc: "Your child has the legal right to a free, appropriate public education in the least restrictive environment. This is guaranteed by IDEA for children ages 3–21." },
                  { title: "IEP — Individualized Education Program", desc: "A legally binding document outlining your child's educational goals, services, and accommodations. Request one in writing from your school district's special education coordinator." },
                  { title: "504 Plan", desc: "For children who need accommodations but not specialized instruction. Broader eligibility than IEP. Examples: extended time, preferential seating, sensory breaks." },
                  { title: "Early Intervention (Ages 0–3)", desc: "Free therapy services (speech, OT, PT) for children under 3 with developmental delays under IDEA Part C. Contact your state's EI program immediately — don't wait." },
                  { title: "Your Rights as a Parent", desc: "You are a full member of the IEP team. You can bring an advocate or attorney. You can request an independent evaluation at school expense. You can disagree with the IEP and request mediation." },
                  { title: "When Schools Don't Comply", desc: "Document everything in writing. Contact your state's Parent Training & Information Center (PTI) — free help available in every state at parentcenterhub.org." },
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

          {/* Planning Tools */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 140 / 0.15)" }}>
                <Scale className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Future Planning Essentials</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "Letter of Intent", desc: "A non-legal document describing your child's daily routines, medical needs, preferences, and wishes. Essential for future caregivers and guardians. Use Ability Village's Letter of Intent builder at /letter-of-intent." },
                  { title: "Guardianship", desc: "When your child turns 18, you lose legal authority to make decisions for them unless you obtain guardianship. Start the process 6–12 months before their 18th birthday. Consider less restrictive alternatives first." },
                  { title: "Supported Decision-Making", desc: "A less restrictive alternative to guardianship. Your child retains their legal rights but gets support making decisions. Recognized in many states." },
                  { title: "Special Needs Trust", desc: "Holds assets for your child without affecting benefits eligibility. Essential for estate planning. Consult a special needs attorney." },
                  { title: "ABLE Account", desc: "Open one now — even with a small amount. It establishes the account and gets your child familiar with managing their own finances." },
                  { title: "DD Waitlists", desc: "Apply for your state's developmental disability services waitlist now. Waitlists can be 5–10+ years. You can decline services when offered if you don't need them yet." },
                ].map(p => (
                  <div key={p.title} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 shrink-0 mt-0.5 text-green-500" />
                    <div>
                      <div className="font-semibold text-sm text-gray-900">{p.title}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{p.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Key Contacts */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 140 / 0.15)" }}>
                <Phone className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Key Contacts</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { title: "Social Security Administration (SSI)", contact: "1-800-772-1213 | ssa.gov", url: "https://ssa.gov" },
                  { title: "Parent Training & Information Centers", contact: "parentcenterhub.org — free IEP help", url: "https://parentcenterhub.org" },
                  { title: "Special Needs Alliance (Attorneys)", contact: "specialneedsalliance.org", url: "https://specialneedsalliance.org" },
                  { title: "ABLE National Resource Center", contact: "ablenrc.org", url: "https://ablenrc.org" },
                  { title: "Family Voices", contact: "familyvoices.org", url: "https://familyvoices.org" },
                  { title: "Wrightslaw (IEP Law)", contact: "wrightslaw.com", url: "https://wrightslaw.com" },
                  { title: "988 Mental Health Crisis Line", contact: "Call or text 988", url: "https://988lifeline.org" },
                  { title: "Ability Village Parents Resource Hub", contact: "abilityvillage.com/parents", url: "/parents" },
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

          {/* First Steps Checklist */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 140 / 0.15)" }}>
                <Baby className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>First Steps Checklist</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-2">
                {[
                  "Get a complete copy of all evaluation reports",
                  "Contact your school district's special education coordinator in writing",
                  "Apply for SSI at ssa.gov (processing takes months — apply now)",
                  "Apply for Medicaid through your state's office",
                  "Contact your state's Early Intervention program (if child is under 3)",
                  "Apply for your state's DD services waitlist",
                  "Open an ABLE account (even with a small amount)",
                  "Find your state's Parent Training & Information Center (PTI)",
                  "Request an IEP meeting from your school district",
                  "Call your insurance company to understand therapy coverage",
                  "Find a diagnosis-specific parent support group",
                  "Consult a special needs attorney about guardianship and trusts",
                  "Start a Letter of Intent at /letter-of-intent",
                  "Connect with Ability Village's Conditions A-Z for your child's diagnosis",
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
            <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Explore the Full Parents Resource Hub</h3>
            <p className="text-white/80 text-sm mb-4">This resource pack is a summary. The full Parents Resource Hub has 8 comprehensive guides covering every aspect of parenting a child with a disability.</p>
            <Link href="/parents" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50">
              <Baby className="h-4 w-4" style={{ color: HUB_COLOR }} />
              <span style={{ color: HUB_COLOR }}>Go to Parents Resource Hub</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
