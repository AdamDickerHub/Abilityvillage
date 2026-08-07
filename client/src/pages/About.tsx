/* Special Needs Directory About Page */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import { Globe, Heart, Users, Shield, CheckCircle, Accessibility } from "lucide-react";
import SEO from "@/components/SEO";

const values = [
  { icon: Heart, title: "Compassion First", desc: "Every resource, every listing, every word on this site is written with empathy for the people and families we serve." },
  { icon: Globe, title: "Truly International", desc: "We cover the USA, Canada, UK, and Europe — because disability knows no borders, and neither should support." },
  { icon: Shield, title: "Verified & Trustworthy", desc: "Our verified badge program ensures families can trust the professionals and organizations they find here." },
  { icon: Users, title: "Community-Driven", desc: "Built with input from parents, self-advocates, caregivers, and professionals who live this every day." },
  { icon: Accessibility, title: "Accessible by Design", desc: "We practice what we preach — Special Needs Directory is built to WCAG 2.1 AA accessibility standards." },
  { icon: CheckCircle, title: "Always Free", desc: "Core directory access and resources are always free for families and individuals. No paywalls for the people who need us most." },
];

const coverage = [
  { flag: "🇺🇸", country: "United States", detail: "All 50 states, 21,000+ listings, ADA-focused resources" },
  { flag: "🇨🇦", country: "Canada", detail: "All provinces & territories, AODA resources, provincial programs" },
  { flag: "🇬🇧", country: "United Kingdom", detail: "England, Scotland, Wales, Northern Ireland, Equality Act resources" },
  { flag: "🇪🇺", country: "Europe", detail: "27+ EU countries plus Norway, Switzerland, and more" },
  { flag: "🌍", country: "100+ Countries Worldwide", detail: "Africa, South America, Middle East, Asia-Pacific, Central America, Caribbean, and more" },
];

export default function AboutPage() {
  return (
    <>
    <SEO title="About AbilityHub — Our Mission & Story" description="Learn about AbilityHub's mission to connect families, caregivers, veterans, and self-advocates with disability and special needs resources worldwide." url="/about" />
<PageLayout
      title="About Special Needs Directory"
      subtitle="Special Needs Directory is the world's most comprehensive disability and special needs support hub — built by and for the disability community across four countries."
      heroImage="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80"
      heroColor="oklch(0.48 0.12 192)"
      badge="Our Mission · Our Story"
      breadcrumb={[{ label: "About", href: "/about" }]}
    >
      <div className="py-16">
        <div className="container">
          {/* Mission */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Our Mission</span>
              </div>
              <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Connecting Every Person to the Support They Deserve
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Special Needs Directory was born from a simple but powerful belief: that every person with a disability or special need — and every family, caregiver, and professional who supports them — deserves access to the best possible resources, regardless of where they live.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We started as a US-focused directory and have grown into a truly international hub covering the USA, Canada, UK, and Europe — with plans to expand further. We cover not just the directory, but dentistry, foster care, advocacy, caregiving, veterans support, assistive technology, and much more.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[["28,971+", "Professionals"], ["10,533+", "Organizations"], ["120+", "Conditions"], ["100+", "Countries"]].map(([val, label]) => (
                  <div key={label} className="p-4 rounded-xl" style={{ backgroundColor: "oklch(0.97 0.02 80)" }}>
                    <div className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.48 0.12 192)" }}>{val}</div>
                    <div className="text-sm text-gray-600">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80" alt="Community" className="w-full rounded-2xl shadow-lg object-cover h-96" />
              <div className="absolute -bottom-4 -left-4 p-4 bg-white rounded-2xl shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                    <Heart className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">Always Free</div>
                    <div className="text-xs text-gray-500">For families & individuals</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Our Values</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                    <Icon className="h-6 w-6" style={{ color: "oklch(0.48 0.12 192)" }} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Coverage */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold mb-4 text-center" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Our Coverage</h2>
            <p className="text-gray-600 text-center mb-10 max-w-xl mx-auto">Special Needs Directory serves four countries with country-specific resources, laws, and programs.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {coverage.map(({ flag, country, detail }) => (
                <div key={country} className="flex items-start gap-4 p-6 rounded-2xl border border-gray-100 bg-white">
                  <div className="text-4xl">{flag}</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{country}</h3>
                    <p className="text-sm text-gray-600">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div id="legal" className="p-8 rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.02 80)" }}>
            <h3 className="font-bold text-xl mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Legal & Disclaimer</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              <strong>Disclaimer:</strong> Special Needs Directory is an informational directory and resource hub. We do not provide medical, legal, financial, or therapeutic advice. Always consult qualified professionals for medical, therapeutic, or legal decisions. In an emergency, call 911 (USA/Canada), 999 (UK), or 112 (Europe).
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Accuracy:</strong> While we strive to keep all listings and information accurate and up to date, Special Needs Directory cannot guarantee the accuracy, completeness, or currency of all information. Users should verify information directly with listed professionals and organizations.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
    </>
  );
}
