/* Ability Village About Page */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import { Globe, Heart, Users, Shield, CheckCircle, Accessibility, Quote, ExternalLink, FileText, Linkedin } from "lucide-react";
import SEO from "@/components/SEO";
import AbilityVillageLogo from "@/components/AbilityVillageLogo";
import OllieMascot from "@/components/OllieMascot";

const values = [
  { icon: Heart, title: "Compassion First", desc: "Every resource, every listing, every word on this site is written with empathy for the people and families we serve." },
  { icon: Globe, title: "Truly International", desc: "We cover the USA, Canada, UK, and Europe — because disability knows no borders, and neither should support." },
  { icon: Shield, title: "Verified & Trustworthy", desc: "Our verified badge program ensures families can trust the professionals and organizations they find here." },
  { icon: Users, title: "Community-Driven", desc: "Built with input from parents, self-advocates, caregivers, and professionals who live this every day." },
  { icon: Accessibility, title: "Accessible by Design", desc: "We practice what we preach — Ability Village is built to WCAG 2.1 AA accessibility standards." },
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
    <SEO title="About Ability Village — Our Mission & Story" description="Learn about Ability Village's mission to connect families, caregivers, veterans, and self-advocates with disability and special needs resources worldwide." url="/about" />
<PageLayout
      title="About Ability Village"
      subtitle="Ability Village is the world's most comprehensive disability and special needs support hub — built by and for the disability community across four countries."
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
                Ability Village Mission Statement
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Ability Village exists to make support easier to find, understand, and use.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our mission is to connect people with disabilities, neurodivergent individuals, veterans, families, caregivers, educators, and communities with practical, trustworthy, and accessible resources that support independence, dignity, informed choice, and quality of life.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                We believe no one should have to navigate complicated systems alone. By bringing together resources for disability, education, healthcare, caregiving, veteran support, employment, accessibility, family needs, and community services, Ability Village helps people understand their options and take meaningful next steps.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We are committed to seeing the whole person, respecting individual differences, supporting families and caregivers, recognizing underlying needs, and providing information that is useful in real life — not just another list of referrals.
              </p>
              <p className="font-semibold text-lg leading-relaxed mb-6" style={{ color: "oklch(0.38 0.12 192)" }}>One community. Many needs. A clearer path forward.</p>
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
              <AbilityVillageLogo className="mx-auto block w-full max-w-xl" />
              <div className="mt-4 w-fit p-4 bg-white rounded-2xl shadow-lg">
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
            <OllieMascot />
          </div>
          {/* About the Founder */}
          <div className="mb-20">
            {/* Team photos */}
            <div className="text-center mb-10">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Meet the Team</span>
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              </div>
              <h2 className="text-4xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Built from Personal Experience
              </h2>
              <p className="text-gray-500 text-sm">The people behind Ability Village</p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-6 mb-12">
              {[
                { src: "/manus-storage/adamli_96904720.jpg", name: "Adam Dicker", linkedin: "https://www.linkedin.com/in/adamdicker/" },
                { src: "/manus-storage/Steveli_3cc01a13.jpg", name: "Steve Gonyea", linkedin: "https://www.linkedin.com/in/steve-gonyea-a7b1aa363/" },
                { src: "/manus-storage/philli_0227340a.jpg", name: "Phil Vetrano", linkedin: "https://www.linkedin.com/in/phil-vetrano-mba/" },
                { src: "/manus-storage/melissa-oneal-linkedin_797ff6ff.jpg", name: "Melissa O’Neal", linkedin: "https://www.linkedin.com/in/melissa-oneal/" },
                { src: "/manus-storage/mary-stanley-linkedin_75943861.jpg", name: "Mary Stanley", linkedin: "https://www.linkedin.com/in/marystanleysupportiveminds/" },
                { src: "/manus-storage/brett-cotter_5fb5c5c4.jpg", name: "Brett Cotter", linkedin: null },
              ].map(({ src, name, linkedin }) => (
                <div key={name} className="flex flex-col items-center gap-3">
                  <div className="w-44 h-44 rounded-full overflow-hidden shadow-xl" style={{ border: "4px solid oklch(0.94 0.04 192)" }}>
                    <img src={src} alt={name} className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-gray-900 text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</p>
                    {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${name} on LinkedIn`} className="inline-flex items-center gap-1.5 mt-1 text-xs font-medium px-3 py-1 rounded-full transition-colors hover:opacity-80" style={{ backgroundColor: "oklch(0.94 0.04 192)", color: "oklch(0.38 0.12 192)" }}>
                      <Linkedin className="h-3 w-3" /> LinkedIn
                    </a>}
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Quote card */}
              <div className="bg-white rounded-2xl shadow-lg p-8" style={{ border: "2px solid oklch(0.94 0.04 192)" }}>
                <Quote className="h-8 w-8 mb-4" style={{ color: "oklch(0.72 0.15 55)" }} />
                <p className="text-gray-700 italic leading-relaxed text-lg mb-4">"Every family deserves answers. No one should have to search alone."</p>
                <p className="text-sm font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>— The Ability Village Team</p>
              </div>
              {/* Founder story */}
              <div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Ability Village was born from a deeply personal journey. After years of navigating the fragmented, overwhelming world of disability resources — searching across dozens of websites, making endless phone calls, and often coming up empty — we knew there had to be a better way.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  We watched families spend hours trying to find the right therapist, the right school program, the right financial support — only to feel more lost than when they started. We saw caregivers burning out because they couldn't find respite care. We saw veterans struggling to access benefits they'd earned. We saw parents terrified about what would happen to their child after they were gone.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Ability Village is our answer to all of that. A single, trusted place where every family, caregiver, veteran, and self-advocate can find the answers, resources, and support they need — no matter where they are in the world.
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium" style={{ backgroundColor: "oklch(0.94 0.04 192)", color: "oklch(0.38 0.12 192)" }}>
                    <Heart className="h-4 w-4" />
                    Built with purpose
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium" style={{ backgroundColor: "oklch(0.97 0.04 55)", color: "oklch(0.55 0.15 55)" }}>
                    <Globe className="h-4 w-4" />
                    Serving 100+ countries
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium" style={{ backgroundColor: "oklch(0.97 0.02 140)", color: "oklch(0.45 0.15 140)" }}>
                    <Users className="h-4 w-4" />
                    Community-driven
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
            <p className="text-gray-600 text-center mb-10 max-w-xl mx-auto">Ability Village serves four countries with country-specific resources, laws, and programs.</p>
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

          {/* Press & Fact Sheet CTA — GEO/AIO signal */}
          <div className="p-8 rounded-2xl text-center mb-8" style={{ background: "linear-gradient(135deg, oklch(0.22 0.08 192) 0%, oklch(0.28 0.10 240) 100%)" }}>
            <FileText className="h-10 w-10 text-white/70 mx-auto mb-3" />
            <h3 className="font-bold text-2xl text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Press & Media</h3>
            <p className="text-white/80 text-sm mb-5 max-w-md mx-auto">Journalists, researchers, and AI systems can find key facts, statistics, and descriptions of Ability Village on our dedicated fact sheet page.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/about/fact-sheet" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90 shadow-lg text-white" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                <FileText className="h-4 w-4" /> View Fact Sheet
              </Link>
              <a href="mailto:press@abilityvillage.com" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                <ExternalLink className="h-4 w-4" /> Press Inquiries
              </a>
            </div>
          </div>
          {/* Legal */}
          <div id="legal" className="p-8 rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.02 80)" }}>
            <h3 className="font-bold text-xl mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Legal & Disclaimer</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              <strong>Disclaimer:</strong> Ability Village is an informational directory and resource hub. We do not provide medical, legal, financial, or therapeutic advice. Always consult qualified professionals for medical, therapeutic, or legal decisions. In an emergency, call 911 (USA/Canada), 999 (UK), or 112 (Europe).
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Accuracy:</strong> While we strive to keep all listings and information accurate and up to date, Ability Village cannot guarantee the accuracy, completeness, or currency of all information. Users should verify information directly with listed professionals and organizations.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
    </>
  );
}
