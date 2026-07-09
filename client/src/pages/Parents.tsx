/* AbilityHub Parents Page */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";

export default function ParentsPage() {
  return (
    <PageLayout
      title="Parents & Families"
      subtitle="Guides, community, and expert resources for parents raising children with disabilities or special needs — from diagnosis to adulthood."
      heroImage="/manus-storage/section-parents_c076b6d3.jpg"
      heroColor="oklch(0.72 0.15 55)"
      badge="From Diagnosis to Adulthood"
      breadcrumb={[{ label: "Parents", href: "/parents" }]}
    >
      <div className="py-16">
        <div className="container">
          
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              After a Diagnosis
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">What to do after receiving a diagnosis — next steps, specialists, and early intervention.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="p-5 rounded-xl border border-gray-100 bg-white shadow-sm">
                  <div className="h-2 w-16 rounded-full mb-3" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}></div>
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-50 rounded w-full mb-1"></div>
                  <div className="h-3 bg-gray-50 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          </div>
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Education & IEP
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">Understanding your child's educational rights and navigating the IEP or EHCP process.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="p-5 rounded-xl border border-gray-100 bg-white shadow-sm">
                  <div className="h-2 w-16 rounded-full mb-3" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}></div>
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-50 rounded w-full mb-1"></div>
                  <div className="h-3 bg-gray-50 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          </div>
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Transition to Adulthood
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">Planning for employment, housing, and independence as your child grows up.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="p-5 rounded-xl border border-gray-100 bg-white shadow-sm">
                  <div className="h-2 w-16 rounded-full mb-3" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}></div>
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-50 rounded w-full mb-1"></div>
                  <div className="h-3 bg-gray-50 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 p-8 rounded-2xl text-center" style={{ background: "linear-gradient(135deg, oklch(0.72 0.15 55) 0%, oklch(0.72 0.15 55)cc 100%)" }}>
            <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Need More Help?
            </h3>
            <p className="text-white/85 mb-6">Our team is here to help you find the right resources and support.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact" className="px-6 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ color: "oklch(0.72 0.15 55)" }}>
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
