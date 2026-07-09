/* AbilityHub Volunteers Page — Full Build */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import {
  Star, Heart, Users, Globe, GraduationCap, Building2,
  ChevronRight, ExternalLink, CheckCircle, Handshake,
  ArrowRight, Baby, Shield, Clock, MapPin,
} from "lucide-react";

const navy = "oklch(0.22 0.06 240)";
const green = "oklch(0.55 0.15 140)";
const orange = "oklch(0.72 0.15 55)";
const teal = "oklch(0.48 0.12 192)";

const volunteerRoles = [
  { icon: GraduationCap, title: "Tutoring & Academic Support", desc: "Help students with disabilities with reading, math, and homework. Many organizations need volunteers for after-school programs and summer camps.", color: teal, time: "2–4 hrs/week" },
  { icon: Heart, title: "Companion & Buddy Programs", desc: "Provide social connection and friendship to individuals with disabilities — attending events, going for walks, or just spending time together.", color: green, time: "1–3 hrs/week" },
  { icon: Users, title: "Respite Care Support", desc: "Give caregivers a break by supervising or engaging individuals with disabilities for a few hours. Training is typically provided.", color: orange, time: "Flexible" },
  { icon: Star, title: "Adaptive Sports Coaching", desc: "Coach or assist in wheelchair basketball, bocce, swimming, and other adaptive sports programs at local disability organizations.", color: green, time: "2–6 hrs/week" },
  { icon: Globe, title: "Advocacy & Awareness", desc: "Help organizations spread the word, run social media, write newsletters, or represent disability rights at community events.", color: teal, time: "Flexible" },
  { icon: Building2, title: "Administrative & Skilled Volunteering", desc: "Use professional skills — accounting, legal, IT, marketing — to support disability nonprofits that need expertise, not just hands.", color: orange, time: "Project-based" },
];

const volunteerOrganizations = [
  { name: "Special Olympics", region: "🌍 International", desc: "Year-round sports training and athletic competition for people with intellectual disabilities. Needs coaches, unified partners, and event volunteers.", url: "https://specialolympics.org", tags: ["Sports", "IDD"] },
  { name: "Best Buddies International", region: "🌍 International", desc: "One-to-one friendships, integrated employment, and leadership programs for people with IDD. Chapters at schools and universities worldwide.", url: "https://bestbuddies.org", tags: ["Friendship", "IDD"] },
  { name: "Easterseals", region: "🇺🇸 USA", desc: "Services for people with disabilities across the lifespan — needs volunteers for day programs, camps, and community events.", url: "https://easterseals.com", tags: ["Services", "National"] },
  { name: "Disability Rights Advocates (DRA)", region: "🇺🇸 USA", desc: "Pro bono legal work and advocacy — law students and attorneys can volunteer on disability rights cases.", url: "https://dralegal.org", tags: ["Legal", "Pro Bono"] },
  { name: "Mencap (UK)", region: "🇬🇧 UK", desc: "UK's leading charity for people with learning disabilities — needs volunteers for befriending, events, and fundraising.", url: "https://mencap.org.uk", tags: ["Learning Disability", "UK"] },
  { name: "L'Arche International", region: "🌍 International", desc: "Communities where people with and without intellectual disabilities live and work together. Long-term and short-term volunteer opportunities.", url: "https://larche.org", tags: ["Community", "IDD"] },
];

const howToStart = [
  { step: "1", title: "Identify Your Skills & Availability", desc: "Consider what you can offer — professional skills, physical energy, emotional support, or simply time. Be realistic about your schedule." },
  { step: "2", title: "Choose the Right Organization", desc: "Match your interests to an organization's mission. Visit their website, attend an orientation, and talk to current volunteers before committing." },
  { step: "3", title: "Complete Training & Background Check", desc: "Most disability organizations require a background check and orientation training. This protects the people you'll serve and prepares you to help effectively." },
  { step: "4", title: "Start Small & Build Relationships", desc: "Begin with a single commitment. The most impactful volunteers are consistent and build genuine relationships over time — not one-time helpers." },
];

const impactStats = [
  { value: "26%", label: "of Americans volunteer each year", sub: "That's 63 million people" },
  { value: "1 in 4", label: "adults in the US has a disability", sub: "Disability affects every community" },
  { value: "80%", label: "of disability nonprofits rely on volunteers", sub: "Your time makes a real difference" },
  { value: "100+", label: "hours/year average volunteer commitment", sub: "Just 2 hours/week adds up" },
];

export default function VolunteersPage() {
  return (
    <PageLayout
      title="Volunteer with Disability Organizations"
      subtitle="Find meaningful volunteer opportunities with disability organizations near you — from adaptive sports coaching to one-to-one companionship programs."
      heroImage="/manus-storage/section-volunteers_521c466e.jpg"
      heroColor="oklch(0.55 0.15 140)"
      badge="USA · Canada · UK · International"
      breadcrumb={[{ label: "Volunteers", href: "/volunteers" }]}
    >
      <div className="py-16">
        <div className="container space-y-20">

          {/* IMPACT STATS */}
          <section>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {impactStats.map(({ value, label, sub }) => (
                <div key={label} className="p-6 rounded-xl text-center border border-gray-100 bg-white hover:shadow-sm transition-shadow">
                  <div className="text-3xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: green }}>{value}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{label}</div>
                  <div className="text-xs text-gray-500">{sub}</div>
                </div>
              ))}
            </div>
          </section>

          {/* VOLUNTEER ROLES */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Ways to Help</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Volunteer Roles & Opportunities
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Volunteering with disability organizations takes many forms. Whether you have a few hours a week or professional skills to donate, there's a meaningful role for you.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {volunteerRoles.map(({ icon: Icon, title, desc, color, time }) => (
                <div key={title} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
                      <Icon className="h-5 w-5" style={{ color }} />
                    </div>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: `${color}10`, color }}>{time}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* HOW TO START */}
          <section className="rounded-2xl p-8 md:p-10" style={{ backgroundColor: "oklch(0.97 0.02 140)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: green }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: green }}>Getting Started</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              How to Start Volunteering
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Effective volunteering starts with the right match between your skills and an organization's needs. Follow these steps to get started.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {howToStart.map(({ step, title, desc }) => (
                <div key={step} className="bg-white rounded-xl p-5">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm mb-3" style={{ backgroundColor: green }}>{step}</div>
                  <h3 className="font-bold text-gray-900 mb-2 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ORGANIZATIONS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Organizations</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Organizations Seeking Volunteers
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              These organizations have active volunteer programs and welcome new helpers at all skill levels.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {volunteerOrganizations.map(({ name, region, desc, url, tags }) => (
                <div key={name} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="font-bold text-gray-900 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{region}</div>
                    </div>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                      <ExternalLink className="h-4 w-4 text-gray-400" />
                    </a>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">{desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {tags.map(t => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ backgroundColor: "oklch(0.55 0.15 140 / 0.1)", color: green }}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* DIRECTORY LINKS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: green }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: green }}>Find Local Opportunities</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Find Volunteer Opportunities Near You
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Disability Nonprofits", href: "/directory?q=disability+nonprofit+volunteer", icon: Building2 },
                { label: "Special Olympics Chapters", href: "/directory?q=special+olympics", icon: Star },
                { label: "Adaptive Sports Programs", href: "/directory?q=adaptive+sports+volunteer", icon: Heart },
                { label: "Respite Care Programs", href: "/directory?q=respite+care+volunteer", icon: Users },
              ].map(({ label, href, icon: Icon }) => (
                <Link key={label} href={href} className="group flex items-center gap-3 p-5 rounded-xl border-2 border-gray-100 hover:border-[oklch(0.55_0.15_140)] bg-white hover:bg-[oklch(0.97_0.02_140)] transition-all duration-200">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.55 0.15 140 / 0.1)" }}>
                    <Icon className="h-4 w-4" style={{ color: green }} />
                  </div>
                  <span className="font-semibold text-sm text-gray-800 group-hover:text-[oklch(0.55_0.15_140)] transition-colors">{label}</span>
                  <ChevronRight className="h-4 w-4 ml-auto text-gray-400 group-hover:text-[oklch(0.55_0.15_140)] transition-colors" />
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="rounded-2xl p-10 md:p-14 text-center" style={{ background: "linear-gradient(135deg, oklch(0.55 0.15 140) 0%, oklch(0.45 0.15 140) 100%)" }}>
            <Star className="h-12 w-12 text-white/80 mx-auto mb-5" />
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Make a Difference Today
            </h3>
            <p className="text-green-100 text-lg mb-8 max-w-xl mx-auto">
              Volunteering with disability organizations is one of the most impactful things you can do. Your time, skills, and presence change lives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/directory?q=volunteer+disability" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: orange }}>
                Find Volunteer Opportunities →
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                Contact Our Team
              </Link>
            </div>
          </section>

        </div>
      </div>
    </PageLayout>
  );
}
