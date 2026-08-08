/* Ability Village Technology Page */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";


export default function TechnologyPage() {
  return (
    <>
      <SEO
        title="Assistive Technology for Independence"
        description="AAC devices, hearing aids, vision aids, smart home technology, and apps that empower independence for people with disabilities."
        url="/technology"
        keywords="assistive technology, AAC devices, hearing aids, disability technology, communication devices"

        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is AAC and who benefits from it?", "acceptedAnswer": { "@type": "Answer", "text": "AAC (Augmentative and Alternative Communication) includes any tool that helps people with speech or language disabilities communicate - from picture boards to high-tech speech-generating devices. AAC benefits people with autism, cerebral palsy, ALS, stroke, and other conditions. Research shows AAC does not reduce speech development and often enhances it." } },
            { "@type": "Question", "name": "How do I get funding for assistive technology?", "acceptedAnswer": { "@type": "Answer", "text": "Funding sources include Medicaid (AT is covered as a medically necessary service), state AT programs (every state has one under the AT Act), ABLE accounts, vocational rehabilitation, school districts (for educational AT under IDEA), and private foundations. Contact your state's AT program for a free device demonstration and funding guidance." } },
            { "@type": "Question", "name": "What assistive technology is available for people with visual impairments?", "acceptedAnswer": { "@type": "Answer", "text": "Options include screen readers (JAWS, NVDA, VoiceOver), magnification software (ZoomText), refreshable Braille displays, talking GPS devices, smartphone accessibility features (iOS and Android), and smart home devices. The American Foundation for the Blind (AFB) maintains a comprehensive AT product database at afb.org." } }
          ]
        }}
      />
    <PageLayout
      title="Assistive Technology"
      subtitle="AAC devices, hearing aids, vision aids, mobility tools, apps, and smart home solutions — curated to empower independence for people with disabilities."
      heroImage="/manus-storage/section-technology_8c889e01.jpg"
      heroColor="oklch(0.48 0.12 192)"
      badge="AAC · Mobility · Vision · Hearing · Apps"
      breadcrumb={[{ label: "Technology", href: "/technology" }]}
    >
      <div className="py-16">
        <div className="container">
          
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Communication Devices (AAC)
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">Augmentative and alternative communication devices, apps, and letter boards.</p>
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
              Hearing & Vision Technology
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">Hearing aids, cochlear implants, screen readers, magnifiers, and more.</p>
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
              Mobility & Daily Living Aids
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">Wheelchairs, adaptive equipment, smart home devices, and daily living tools.</p>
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

          <div className="mt-16 p-8 rounded-2xl text-center" style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.48 0.12 192)cc 100%)" }}>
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
      
      <PeopleAlsoAsk
        accentColor="oklch(0.48 0.12 192)"
        items={[
        { question: "What is AAC and who benefits from it?", answer: "AAC (Augmentative and Alternative Communication) includes any tool that helps people with speech or language disabilities communicate — from picture boards to high-tech speech-generating devices. AAC benefits people with autism, cerebral palsy, ALS, stroke, and other conditions. Research shows AAC does not reduce speech development and often enhances it." },
        { question: "How do I get funding for assistive technology?", answer: "Funding sources include Medicaid (AT is covered as a medically necessary service), state AT programs (every state has one under the AT Act), ABLE accounts, vocational rehabilitation, school districts (for educational AT under IDEA), and private foundations. Contact your state's AT program for a free device demonstration and funding guidance." },
        { question: "What assistive technology is available for people with visual impairments?", answer: "Options include screen readers (JAWS, NVDA, VoiceOver), magnification software (ZoomText), refreshable Braille displays, talking GPS devices, smartphone accessibility features (iOS and Android), and smart home devices. The American Foundation for the Blind (AFB) maintains a comprehensive AT product database at afb.org." },
        { question: "What is the best tablet or device for a child with autism?", answer: "iPads with AAC apps (Proloquo2Go, TouchChat, Snap Core First) are widely used for children with autism who need communication support. For sensory or motor needs, consider durable cases, stylus options, and screen protectors. Your child's SLP or OT can recommend the best device and app combination based on their specific needs." },
        ]}
      />
      {/* Resource Pack CTA */}
      <section className="py-10 text-center" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
        <div className="container max-w-2xl">
          <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Take It With You</h2>
          <p className="text-white/80 mb-5">Download our free printable resource pack — key rights, benefits, contacts, and action steps on one page.</p>
          <a href="/technology/resource-pack" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white font-semibold text-sm shadow-lg hover:bg-gray-50 transition-all" style={{ color: "oklch(0.48 0.12 192)" }}>
            🖨️ Get the Assistive Technology Resource Pack
          </a>
        </div>
      </section>
    </>
  );
}
