/* AbilityHub Directory Page — Search, filter, browse by type/region */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import { useState } from "react";
import {
  Search, MapPin, Building2, Users, Stethoscope,
  GraduationCap, Heart, Scale, HandHeart, ArrowRight,
  Star, Shield, Globe
} from "lucide-react";

const professionalTypes = [
  { icon: Stethoscope, label: "Healthcare Professionals", count: "8,400+", color: "oklch(0.48 0.12 192)", href: "/directory?type=healthcare" },
  { icon: Heart, label: "Therapists & Counselors", count: "6,200+", color: "oklch(0.55 0.15 10)", href: "/directory?type=therapy" },
  { icon: GraduationCap, label: "Educators & Tutors", count: "4,800+", color: "oklch(0.55 0.15 140)", href: "/directory?type=education" },
  { icon: Scale, label: "Advocates & Legal", count: "2,100+", color: "oklch(0.45 0.12 260)", href: "/directory?type=advocates" },
  { icon: HandHeart, label: "Caregivers", count: "5,300+", color: "oklch(0.60 0.15 30)", href: "/directory?type=caregivers" },
  { icon: Users, label: "Social Workers", count: "2,200+", color: "oklch(0.48 0.12 192)", href: "/directory?type=social-work" },
];

const orgTypes = [
  { icon: Building2, label: "Non-Profits & Charities", count: "3,200+", href: "/directory?org=nonprofit" },
  { icon: Globe, label: "Government Programs", count: "1,800+", href: "/directory?org=government" },
  { icon: GraduationCap, label: "Schools & Education", count: "2,400+", href: "/directory?org=education" },
  { icon: Heart, label: "Support Groups", count: "1,600+", href: "/directory?org=support-groups" },
  { icon: Stethoscope, label: "Medical Centers", count: "900+", href: "/directory?org=medical" },
  { icon: HandHeart, label: "Faith-Based Organizations", count: "400+", href: "/directory?org=faith" },
];

const regions = [
  { flag: "🇺🇸", name: "United States", sub: "All 50 states", count: "21,000+", href: "/directory?region=usa" },
  { flag: "🇨🇦", name: "Canada", sub: "All provinces", count: "4,200+", href: "/directory?region=canada" },
  { flag: "🇬🇧", name: "United Kingdom", sub: "England, Scotland, Wales, NI", count: "2,800+", href: "/directory?region=uk" },
  { flag: "🇪🇺", name: "Europe", sub: "27+ countries", count: "1,300+", href: "/directory?region=europe" },
];

const featuredListings = [
  { name: "Dr. Sarah Chen", role: "Developmental Pediatrician", location: "Boston, MA", specialty: "Autism, ADHD, Developmental Delays", verified: true, rating: 4.9 },
  { name: "Bright Futures Therapy", role: "ABA & Speech Therapy Center", location: "Toronto, ON", specialty: "Autism, Communication Disorders", verified: true, rating: 4.8 },
  { name: "Dr. James Okafor", role: "Special Needs Dentist", location: "London, UK", specialty: "Sensory-Friendly Dentistry, Sedation", verified: true, rating: 4.9 },
  { name: "Inclusive Learning Academy", role: "Special Education School", location: "Chicago, IL", specialty: "Learning Disabilities, Autism, ADHD", verified: true, rating: 4.7 },
  { name: "Disability Rights Network", role: "Advocacy Organization", location: "Washington, DC", specialty: "IEP Advocacy, Legal Aid, Rights", verified: true, rating: 4.8 },
  { name: "Caring Hands Home Support", role: "In-Home Caregiver Agency", location: "Vancouver, BC", specialty: "Personal Care, Respite, Companion Care", verified: true, rating: 4.6 },
];

export default function DirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("all");

  return (
    <PageLayout
      title="Find Help — Professional Directory"
      subtitle="Search 29,000+ verified professionals and 10,300+ organizations across the USA, Canada, UK, and Europe."
      heroImage="/manus-storage/hero-main_4305d6b6.jpg"
      heroColor="oklch(0.48 0.12 192)"
      badge="29,000+ Professionals · 10,300+ Organizations"
      breadcrumb={[{ label: "Directory", href: "/directory" }]}
    >
      {/* Search bar */}
      <section className="py-10 bg-white border-b border-gray-100 sticky top-[88px] z-20 shadow-sm">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, condition, specialty, or organization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="City, state, or country..."
                className="w-full md:w-56 pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2"
              />
            </div>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-3.5 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 bg-white"
            >
              <option value="all">All Regions</option>
              <option value="usa">🇺🇸 United States</option>
              <option value="canada">🇨🇦 Canada</option>
              <option value="uk">🇬🇧 United Kingdom</option>
              <option value="europe">🇪🇺 Europe</option>
            </select>
            <button
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5"
              style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
            >
              <Search className="h-4 w-4" />
              Search
            </button>
          </div>
        </div>
      </section>

      <div className="py-16">
        <div className="container">
          {/* Browse by Professional Type */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Browse by Professional Type</h2>
            <p className="text-gray-600 mb-8">Find the right specialist for your needs</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {professionalTypes.map(({ icon: Icon, label, count, color, href }) => (
                <Link key={label} href={href} className="group p-5 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-center">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${color}15` }}>
                    <Icon className="h-6 w-6" style={{ color }} />
                  </div>
                  <div className="font-semibold text-sm text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors leading-tight mb-1">{label}</div>
                  <div className="text-xs font-bold" style={{ color }}>{count}</div>
                </Link>
              ))}
            </div>
          </div>

          {/* Browse by Organization Type */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Browse Organizations</h2>
            <p className="text-gray-600 mb-8">Non-profits, government programs, schools, and more</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {orgTypes.map(({ icon: Icon, label, count, href }) => (
                <Link key={label} href={href} className="group p-5 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-center">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 bg-[oklch(0.94_0.04_192)]">
                    <Icon className="h-6 w-6" style={{ color: "oklch(0.48 0.12 192)" }} />
                  </div>
                  <div className="font-semibold text-sm text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors leading-tight mb-1">{label}</div>
                  <div className="text-xs font-bold" style={{ color: "oklch(0.48 0.12 192)" }}>{count}</div>
                </Link>
              ))}
            </div>
          </div>

          {/* Browse by Region */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Browse by Region</h2>
            <p className="text-gray-600 mb-8">Find support in your country</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {regions.map(({ flag, name, sub, count, href }) => (
                <Link key={name} href={href} className="group p-6 rounded-2xl border-2 border-gray-100 hover:border-[oklch(0.48_0.12_192)] bg-white hover:bg-[oklch(0.97_0.02_192)] transition-all duration-300 text-center">
                  <div className="text-4xl mb-3">{flag}</div>
                  <h3 className="font-bold text-gray-900 mb-1 group-hover:text-[oklch(0.48_0.12_192)] transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</h3>
                  <p className="text-xs text-gray-500 mb-2">{sub}</p>
                  <span className="text-sm font-bold" style={{ color: "oklch(0.48 0.12 192)" }}>{count} listings</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Featured Listings */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Featured Listings</h2>
                <p className="text-gray-600">Verified professionals and organizations</p>
              </div>
              <Link href="/directory?view=all" className="flex items-center gap-1 text-sm font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredListings.map(({ name, role, location, specialty, verified, rating }) => (
                <div key={name} className="p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                      {name.charAt(0)}
                    </div>
                    {verified && (
                      <span className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full text-white" style={{ backgroundColor: "oklch(0.55 0.15 140)" }}>
                        <Shield className="h-3 w-3" /> Verified
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</h3>
                  <p className="text-sm text-gray-500 mb-1">{role}</p>
                  <p className="text-xs text-gray-400 flex items-center gap-1 mb-3">
                    <MapPin className="h-3 w-3" /> {location}
                  </p>
                  <p className="text-xs text-gray-600 mb-4 leading-relaxed">{specialty}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold text-gray-700">{rating}</span>
                    </div>
                    <button className="text-xs font-semibold px-3 py-1.5 rounded-lg text-white transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                      View Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Join CTA */}
          <div className="p-10 rounded-3xl text-center" style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.40 0.12 192) 100%)" }}>
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Are You a Professional or Organization?
            </h3>
            <p className="text-teal-100 mb-6 max-w-xl mx-auto">
              Join 29,000+ professionals in the world's most comprehensive disability support directory. Free to list, easy to manage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact?type=join" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                Join the Directory →
              </Link>
              <Link href="/about" className="px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
