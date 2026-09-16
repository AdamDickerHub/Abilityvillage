import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Printer, ArrowLeft } from "lucide-react";

const HUB_COLOR = "oklch(0.60 0.15 200)";

export default function DentistryResourcePack() {
  return (
    <>
      <SEO title="Dentistry Resource Pack — Ability Village" description="A printable resource pack for inclusive dentistry and dental care for people with disabilities." url="https://abilityvillage.com/dentistry/resource-pack" 
        breadcrumbs={[
          { name: "Dentistry Resource Hub", url: "https://abilityvillage.com/dentistry" },
          { name: "Dentistry Resource Pack", url: "https://abilityvillage.com/dentistry/resource-pack" },
        ]}
      />
      <Header />
      <main className="min-h-screen pt-[88px]" style={{ backgroundColor: "oklch(0.97 0.02 200)" }}>
        <div className="py-10" style={{ backgroundColor: HUB_COLOR }}>
          <div className="container">
            <Link href="/dentistry" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft className="h-4 w-4" />Back to Dentistry Resource Hub
            </Link>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Dentistry Resource Pack</h1>
                <p className="text-white/80 text-lg">A printable summary of key dental rights, funding, contacts, and action steps for people with disabilities</p>
              </div>
              <button onClick={() => window.print()} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50 shadow-lg print:hidden" style={{ color: HUB_COLOR }}>
                <Printer className="h-4 w-4" />Print / Save as PDF
              </button>
            </div>
          </div>
        </div>
        <div className="container py-10 max-w-4xl">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { value: "EPSDT", label: "Medicaid must cover dental for children under 21" },
              { value: "Free", label: "Donated Dental Services (DDS) for people with disabilities" },
              { value: "SCDA", label: "Special Care Dentistry Association — find trained dentists" },
              { value: "Sliding Scale", label: "Community Health Centers offer affordable dental care" },
            ].map(s => (
              <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
                <div className="text-xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Dental Rights */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Your Dental Rights & Coverage</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { t: "Medicaid EPSDT (Children)", d: "Medicaid must cover comprehensive dental care for children under 21 including preventive, restorative, and sedation dentistry." },
                  { t: "Medicaid Adult Dental", d: "Adult dental coverage varies by state. Some states provide comprehensive coverage; others provide emergency-only. Check your state's Medicaid dental benefits." },
                  { t: "Dental Sedation Coverage", d: "Medicaid covers dental sedation for children in most states. Prior authorization required with documentation of medical necessity from your dentist." },
                  { t: "ADA — Reasonable Accommodations", d: "Dental offices are places of public accommodation under the ADA. They must provide reasonable accommodations for patients with disabilities." },
                  { t: "School-Based Dental Services", d: "Some school districts provide dental screenings and referrals. Ask your child's school nurse or special education coordinator." },
                  { t: "Veterans Dental Benefits", d: "VA dental benefits for eligible veterans. Coverage varies based on service-connected disability rating. va.gov/dental" },
                ].map(i => (
                  <div key={i.t} className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-xs text-gray-900">{i.t}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{i.d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Key Contacts */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Dental Contacts & Resources</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { t: "Special Care Dentistry Association (SCDA)", d: "scdaonline.org — Find dentists trained in special care dentistry including sedation." },
                  { t: "Donated Dental Services (DDS)", d: "ddsprograms.com — Free comprehensive dental care for people with disabilities who cannot afford care." },
                  { t: "Community Health Centers", d: "findahealthcenter.hrsa.gov — Sliding-fee dental care based on income." },
                  { t: "Special Olympics Special Smiles", d: "specialolympics.org/specialsmiles — Free dental screenings at Special Olympics events." },
                  { t: "Give Kids a Smile (ADA)", d: "ada.org/givekidsasmile — Free dental care for underserved children." },
                  { t: "University Dental Schools", d: "ada.org/dental-schools — Reduced-cost dental care supervised by experienced faculty." },
                ].map(i => (
                  <div key={i.t} className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-xs text-gray-900">{i.t}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{i.d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Action Checklist */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Action Checklist</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-2">
                {[
                  "Find a sensory-friendly or special care dentist (scdaonline.org)",
                  "Call the dental office in advance to explain your needs",
                  "Request a desensitization visit before treatment",
                  "Ask about sedation options if needed",
                  "Check Medicaid dental coverage in your state",
                  "Request prior authorization for sedation from Medicaid/insurance",
                  "Contact DDS for free dental care if you cannot afford treatment",
                  "Find a Community Health Center for sliding-fee dental care",
                  "Establish a daily oral hygiene routine with adaptive tools",
                  "Schedule dental cleanings every 3-6 months for high-risk patients",
                  "Bring comfort items (weighted blanket, headphones, fidget tool)",
                  "Create a social story about the dental visit to reduce anxiety",
                ].map(item => (
                  <div key={item} className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0 mt-0.5 print:border-gray-400" />
                    <span className="text-xs text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="rounded-2xl p-6 text-center print:hidden" style={{ backgroundColor: HUB_COLOR }}>
            <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Explore the Full Dentistry Resource Hub</h3>
            <Link href="/dentistry" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50">
              <span style={{ color: HUB_COLOR }}>Go to Dentistry Resource Hub →</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
