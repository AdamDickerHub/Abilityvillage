/* AbilityHub Conditions Page */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";

export default function ConditionsPage() {
  return (
    <PageLayout
      title="Conditions A–Z"
      subtitle="Comprehensive guides for 111+ disabilities and special needs conditions — symptoms, causes, treatments, and support resources."
      heroImage="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=80"
      heroColor="oklch(0.55 0.15 260)"
      badge="111+ Conditions Covered"
      breadcrumb={[{ label: "Conditions", href: "/conditions" }]}
    >
      <div className="py-16">
        <div className="container">
          
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Neurodevelopmental Disorders
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">Autism, ADHD, intellectual disability, dyslexia, speech and language disorders.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="p-5 rounded-xl border border-gray-100 bg-white shadow-sm">
                  <div className="h-2 w-16 rounded-full mb-3" style={{ backgroundColor: "oklch(0.55 0.15 260)" }}></div>
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-50 rounded w-full mb-1"></div>
                  <div className="h-3 bg-gray-50 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          </div>
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Genetic & Chromosomal Conditions
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">Down syndrome, Fragile X, Rett syndrome, Prader-Willi, Angelman syndrome.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="p-5 rounded-xl border border-gray-100 bg-white shadow-sm">
                  <div className="h-2 w-16 rounded-full mb-3" style={{ backgroundColor: "oklch(0.55 0.15 260)" }}></div>
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-50 rounded w-full mb-1"></div>
                  <div className="h-3 bg-gray-50 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          </div>
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Neurological & Physical Conditions
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">Cerebral palsy, epilepsy, spina bifida, muscular dystrophy, TBI.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="p-5 rounded-xl border border-gray-100 bg-white shadow-sm">
                  <div className="h-2 w-16 rounded-full mb-3" style={{ backgroundColor: "oklch(0.55 0.15 260)" }}></div>
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-50 rounded w-full mb-1"></div>
                  <div className="h-3 bg-gray-50 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 p-8 rounded-2xl text-center" style={{ background: "linear-gradient(135deg, oklch(0.55 0.15 260) 0%, oklch(0.55 0.15 260)cc 100%)" }}>
            <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Need More Help?
            </h3>
            <p className="text-white/85 mb-6">Our team is here to help you find the right resources and support.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact" className="px-6 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ color: "oklch(0.55 0.15 260)" }}>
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
  );
}
