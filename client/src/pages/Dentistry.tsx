/* Ability Village Dentistry Page */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";


export default function DentistryPage() {
  return (
    <>
      <SEO
        title="Inclusive Dentistry Hub"
        description="Sensory-friendly dental practices, sedation dentistry, and oral health resources for people with disabilities and special needs."
        url="/dentistry"
        keywords="sensory-friendly dentist, disability dentistry, sedation dentistry, special needs dental care"

        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How do I find a sensory-friendly dentist for my child with autism?", "acceptedAnswer": { "@type": "Answer", "text": "Search for dentists who specialize in patients with special needs or who offer sensory accommodations - dim lighting, weighted blankets, noise-canceling headphones, and visual schedules. Ask your child's pediatrician or autism specialist for referrals, or search the Ability Village directory for sensory-friendly dental practices." } },
            { "@type": "Question", "name": "What is sedation dentistry and is it safe for people with disabilities?", "acceptedAnswer": { "@type": "Answer", "text": "Sedation dentistry uses nitrous oxide, oral sedation, IV sedation, or general anesthesia to help patients who cannot tolerate standard dental procedures. It is safe when administered by trained professionals. General anesthesia is typically performed in a hospital setting for patients with significant behavioral or medical needs." } },
            { "@type": "Question", "name": "Does Medicaid cover dental care for adults with disabilities?", "acceptedAnswer": { "@type": "Answer", "text": "Medicaid dental coverage for adults varies significantly by state. Some states cover emergency dental only; others cover comprehensive care. Children with disabilities are covered under EPSDT. Contact your state Medicaid office or a dental school for low-cost options if coverage is limited." } }
          ]
        }}
      />
      <PageLayout
      title="Inclusive Dentistry"
      subtitle="Find sensory-friendly dental practices, sedation dentistry specialists, and oral health resources designed for people with disabilities across four countries."
      heroImage="/manus-storage/section-dentistry_f5baa58d.jpg"
      heroColor="oklch(0.48 0.12 192)"
      badge="Sensory-Friendly · Sedation · Pediatric"
      breadcrumb={[{ label: "Dentistry", href: "/dentistry" }]}
    >
      <div className="py-16">
        <div className="container">
          
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Find a Special Needs Dentist
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">Search our directory of dental professionals trained in treating patients with disabilities.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="p-5 rounded-xl border border-gray-100 bg-white shadow-sm">
                  <div className="h-2 w-16 rounded-full mb-3" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}></div>
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-50 rounded w-full mb-1"></div>
                  <div className="h-3 bg-gray-50 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          </div>
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Preparing for a Dental Visit
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">Tips, visual guides, and social stories to help reduce anxiety before dental appointments.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="p-5 rounded-xl border border-gray-100 bg-white shadow-sm">
                  <div className="h-2 w-16 rounded-full mb-3" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}></div>
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-50 rounded w-full mb-1"></div>
                  <div className="h-3 bg-gray-50 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          </div>
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Funding & Insurance
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">Medicaid, NHS dental coverage, provincial plans, and charitable dental programs.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="p-5 rounded-xl border border-gray-100 bg-white shadow-sm">
                  <div className="h-2 w-16 rounded-full mb-3" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}></div>
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-50 rounded w-full mb-1"></div>
                  <div className="h-3 bg-gray-50 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          </div>


          <PeopleAlsoAsk
            accentColor="oklch(0.55 0.15 200)"
            items={[
              { question: "How do I find a sensory-friendly dentist for my child with autism?", answer: "Search for dentists who specialize in patients with special needs or who offer sensory accommodations — dim lighting, weighted blankets, noise-canceling headphones, and visual schedules. Ask your child's pediatrician or autism specialist for referrals, or search the Ability Village directory for sensory-friendly dental practices." },
              { question: "What is sedation dentistry and is it safe for people with disabilities?", answer: "Sedation dentistry uses nitrous oxide, oral sedation, IV sedation, or general anesthesia to help patients who cannot tolerate standard dental procedures. It is safe when administered by trained professionals. General anesthesia is typically performed in a hospital setting for patients with significant behavioral or medical needs." },
              { question: "Does Medicaid cover dental care for adults with disabilities?", answer: "Medicaid dental coverage for adults varies significantly by state. Some states cover emergency dental only; others cover comprehensive care. Children with disabilities are covered under EPSDT. Contact your state Medicaid office or a dental school for low-cost options if coverage is limited." },
              { question: "What oral health problems are common in people with disabilities?", answer: "People with disabilities have higher rates of tooth decay, gum disease, and tooth loss due to medication side effects (dry mouth), difficulty with oral hygiene, sensory sensitivities, and limited access to dental care. Regular preventive care and adapted oral hygiene tools can significantly reduce these risks." },
            ]}
          />

          {/* Dental Questions Checklist CTA */}
          <div className="mt-10 p-6 rounded-2xl border-2 flex flex-col sm:flex-row items-start sm:items-center gap-5" style={{ borderColor: "oklch(0.60 0.15 200)", backgroundColor: "oklch(0.97 0.02 200)" }}>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.60 0.15 200)" }}>
              <span className="text-2xl">📋</span>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">Not sure what to ask a dentist?</h3>
              <p className="text-sm text-gray-600">Use our free interactive checklist to compare up to 3 dental offices side-by-side — covering services, sedation, Medicaid, and sensory accommodations. Your answers are saved automatically in your browser.</p>
            </div>
            <Link href="/dentistry/sensory-friendly"
              className="flex-shrink-0 px-5 py-2.5 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-sm whitespace-nowrap"
              style={{ backgroundColor: "oklch(0.60 0.15 200)" }}>
              Use Free Checklist →
            </Link>
          </div>

          <div className="mt-10 p-8 rounded-2xl text-center" style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.48 0.12 192)cc 100%)" }}>
            <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Need More Help?
            </h3>
            <p className="text-white/85 mb-6">Our team is here to help you find the right resources and support.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact" className="px-6 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ color: "oklch(0.48 0.12 192)" }}>
                Contact Us
              </Link>
              <Link href="/directory" className="px-6 py-3 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                Search Directory
              </Link>
            </div>
          </div>
        </div>
      </div>
      </PageLayout>
    </>
  );
}
