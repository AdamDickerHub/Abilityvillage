import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Printer, Download, ExternalLink, CheckCircle, Heart, DollarSign, Scale, Users, Brain, Building2, Phone, ArrowLeft } from "lucide-react";

const HUB_COLOR = "oklch(0.55 0.15 30)";

export default function FosterCareResourcePack() {
  const handlePrint = () => window.print();

  return (
    <>
      <SEO
        title="Foster Care Resource Pack — Ability Village"
        description="A printable one-page summary of key foster care resources: stipend ranges, Medicaid, legal rights, key contacts, and support programs."
        url="https://abilityvillage.com/foster-care/resource-pack"
      
        breadcrumbs={[
          { name: "Foster Care Resource Hub", url: "https://abilityvillage.com/foster-care" },
          { name: "Foster Care Resource Pack", url: "https://abilityvillage.com/foster-care/resource-pack" },
        ]}
      />
      <Header />
      <main className="min-h-screen pt-[88px]" style={{ backgroundColor: "oklch(0.98 0.02 30)" }}>
        {/* Hero */}
        <div className="py-10" style={{ backgroundColor: HUB_COLOR }}>
          <div className="container">
            <Link href="/foster-care" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4" />Back to Foster Care Resource Hub
            </Link>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Foster Care Resource Pack
                </h1>
                <p className="text-white/80 text-lg">A printable summary of key resources for foster parents and prospective foster parents</p>
              </div>
              <button
                onClick={handlePrint}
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
              { value: "400,000+", label: "Children in US foster care" },
              { value: "$700–$2,400", label: "Monthly PCAFC stipend range" },
              { value: "30 days", label: "Annual respite care (PCAFC)" },
              { value: "Free", label: "Medicaid for all foster children" },
            ].map(s => (
              <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
                <div className="text-xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Financial Support */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${HUB_COLOR.replace(')', ' / 0.15)')}` }}>
                <DollarSign className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Support</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "Foster Care Stipend", desc: "Monthly payments to cover the child's food, clothing, and daily needs. Ranges from $400–$900+/month depending on state and child's age/needs. Therapeutic Foster Care (TFC) pays significantly more." },
                  { title: "Medicaid for Foster Children", desc: "All foster children are automatically enrolled in Medicaid. Covers medical, dental, vision, mental health, and prescription drugs. Free — no premiums or copays." },
                  { title: "PCAFC Caregiver Stipend", desc: "If you qualify for the Program of Comprehensive Assistance for Family Caregivers, you may receive $700–$2,400/month plus free health insurance (CHAMPVA)." },
                  { title: "Adoption Assistance", desc: "If you adopt a foster child with special needs, you may receive monthly adoption assistance payments, Medicaid, and a one-time adoption expense reimbursement up to $2,000." },
                  { title: "Tax Benefits", desc: "Foster care stipends are generally not taxable income. If you adopt, the Adoption Tax Credit can be up to $15,950 (2023). Consult a tax professional." },
                  { title: "Clothing Allowance", desc: "Many states provide an additional clothing allowance when a child first enters your home. Ask your agency about initial placement clothing funds." },
                ].map(f => (
                  <div key={f.title} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 shrink-0 mt-0.5 text-green-500" />
                    <div>
                      <div className="font-semibold text-sm text-gray-900">{f.title}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Legal Rights */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${HUB_COLOR.replace(')', ' / 0.15)')}` }}>
                <Scale className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Legal Rights</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "Right to Information", desc: "You have the right to know about the child's medical history, behavioral history, and prior placements before accepting a placement." },
                  { title: "Right to Participate in Court", desc: "Foster parents have the right to be notified of and attend court hearings for children in their care. You can submit written statements to the court." },
                  { title: "Right to Appeal Removal", desc: "If a child is being removed from your home, you have the right to request an administrative review of that decision in most states." },
                  { title: "ASFA — Adoption and Safe Families Act", desc: "Federal law requiring states to move children toward permanency. If a child has been in care 15 of the last 22 months, the state must file for termination of parental rights." },
                  { title: "ICWA — Indian Child Welfare Act", desc: "Federal law giving tribal courts jurisdiction over placement of Native American children. Applies to children who are members of or eligible for membership in a federally recognized tribe." },
                  { title: "Foster Parent Bill of Rights", desc: "Many states have enacted Foster Parent Bills of Rights. Contact your state's foster care association to learn your specific rights in your state." },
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

          {/* Mental Health & Support */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${HUB_COLOR.replace(')', ' / 0.15)')}` }}>
                <Brain className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Mental Health & Support Services</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "Mental Health Services for Foster Children", desc: "All foster children are entitled to mental health services through Medicaid. Request a mental health screening within 30 days of placement." },
                  { title: "Trauma-Focused CBT (TF-CBT)", desc: "The gold standard evidence-based therapy for children who have experienced trauma. Ask your agency to refer to a TF-CBT trained therapist." },
                  { title: "Respite Care", desc: "Temporary relief for foster parents. PCAFC provides up to 30 days/year. Ask your agency about respite care options in your area." },
                  { title: "Foster Parent Support Groups", desc: "Connect with other foster parents for peer support and practical advice. Ask your agency or contact your state foster care association." },
                  { title: "Therapeutic Foster Care (TFC)", desc: "Specialized foster care for children with significant mental health or behavioral needs. Provides additional training, support, and higher stipends." },
                  { title: "Crisis Support", desc: "If you're in crisis, call your agency's 24/7 crisis line. For mental health emergencies, call 988. For immediate danger, call 911." },
                ].map(m => (
                  <div key={m.title} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 shrink-0 mt-0.5 text-green-500" />
                    <div>
                      <div className="font-semibold text-sm text-gray-900">{m.title}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{m.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Key Contacts */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${HUB_COLOR.replace(')', ' / 0.15)')}` }}>
                <Phone className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Key Contacts & Resources</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { title: "Childhelp National Child Abuse Hotline", contact: "1-800-422-4453", url: "https://childhelp.org" },
                  { title: "National Foster Parent Association", contact: "nfpaonline.org", url: "https://nfpaonline.org" },
                  { title: "Child Welfare Information Gateway", contact: "childwelfare.gov", url: "https://childwelfare.gov" },
                  { title: "VA Caregiver Support Line", contact: "1-855-260-3274", url: "https://caregiver.va.gov" },
                  { title: "988 Mental Health Crisis Line", contact: "Call or text 988", url: "https://988lifeline.org" },
                  { title: "Adoption Assistance Program", contact: "childwelfare.gov/topics/adoption/", url: "https://childwelfare.gov/topics/adoption/" },
                  { title: "National Alliance on Mental Illness (NAMI)", contact: "1-800-950-6264", url: "https://nami.org" },
                  { title: "Ability Village Foster Care Resource Hub", contact: "abilityvillage.com/foster-care", url: "/foster-care" },
                ].map(c => (
                  <a key={c.title} href={c.url.startsWith('/') ? c.url : c.url} target={c.url.startsWith('/') ? '_self' : '_blank'} rel="noopener noreferrer" className="flex items-start gap-2 group">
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

          {/* Planning Checklist */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${HUB_COLOR.replace(')', ' / 0.15)')}` }}>
                <Heart className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>First 30 Days Checklist</h2>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-2">
                {[
                  "Schedule a well-child medical exam within 72 hours of placement",
                  "Request the child's complete medical and dental records",
                  "Enroll the child in school (within 3 days in most states)",
                  "Request a mental health screening",
                  "Confirm Medicaid enrollment and get the insurance card",
                  "Apply for the foster care stipend through your agency",
                  "Ask about clothing allowance for initial placement",
                  "Request the child's educational records and IEP (if applicable)",
                  "Connect with the child's CASA volunteer (if assigned)",
                  "Attend the first court hearing and introduce yourself",
                  "Ask about sibling visitation schedule",
                  "Connect with a foster parent support group",
                  "Ask your agency about respite care options",
                  "Review the child's case plan and permanency goal",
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
            <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Explore the Full Foster Care Resource Hub</h3>
            <p className="text-white/80 text-sm mb-4">This resource pack is a summary. The full Foster Care Resource Hub has 11 comprehensive guides covering every aspect of foster care.</p>
            <Link href="/foster-care" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50">
              <Heart className="h-4 w-4" style={{ color: HUB_COLOR }} />
              <span style={{ color: HUB_COLOR }}>Go to Foster Care Resource Hub</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
