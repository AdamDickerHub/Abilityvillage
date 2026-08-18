/* Ability Village Volunteers Page — Enhanced */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import PrintShareBar from "@/components/PrintShareBar";
import OrgFilterBar, { OrgItem } from "@/components/OrgFilterBar";
import {
  Star, Heart, Users, ChevronRight, ArrowRight, Handshake, Globe, Clock,
} from "lucide-react";
import RelatedResources from "@/components/RelatedResources";
import SEO from "@/components/SEO";
import HubProductCollection from "@/components/HubProductCollection";
import { GuidedStartCta } from "@/components/StartWithSituation";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";

const navy = "oklch(0.22 0.06 240)";
const green = "oklch(0.55 0.15 140)";
const orange = "oklch(0.72 0.15 55)";

const howToStart = [
  { step: "1", title: "Identify Your Skills", desc: "Think about what you bring: professional skills (therapy, law, IT), personal experience (parent of a child with a disability), or simply time and compassion. All are valuable." },
  { step: "2", title: "Choose Your Commitment Level", desc: "Volunteer roles range from one-time events (Special Olympics) to ongoing weekly commitments (buddy programs). Be honest about your availability — consistency matters more than hours." },
  { step: "3", title: "Get Trained", desc: "Most disability organizations provide free training. Topics include disability etiquette, communication strategies, and specific program protocols. Training protects both you and the people you serve." },
  { step: "4", title: "Start and Stay Connected", desc: "Show up, be present, and follow through on your commitments. Disability communities value reliability above all. Connect with other volunteers — it sustains your motivation." },
];

const volunteerRoles = [
  { title: "Buddy / Companion", time: "2–4 hrs/week", desc: "Paired one-on-one with a person with a disability for social activities, outings, and friendship. Programs: Best Buddies, Circle of Friends.", color: green },
  { title: "Sports Coach / Referee", time: "Seasonal", desc: "Coach or referee for adaptive sports leagues — wheelchair basketball, Special Olympics, bocce, swimming. Training provided.", color: orange },
  { title: "Respite Care Provider", time: "Flexible", desc: "Provide temporary relief for family caregivers by caring for their loved one for a few hours or a weekend. Requires background check and training.", color: green },
  { title: "Tutor / Academic Support", time: "1–3 hrs/week", desc: "Help students with disabilities with homework, reading, math, or college prep. Work with schools, libraries, or disability organizations.", color: orange },
  { title: "Transportation Volunteer", time: "As needed", desc: "Drive people with disabilities to medical appointments, therapy, or community activities. Particularly needed in rural areas without accessible transit.", color: green },
  { title: "Professional Skills Volunteer", time: "Project-based", desc: "Donate professional expertise: legal advice, IT support, graphic design, accounting, or healthcare. High-impact, time-efficient volunteering.", color: orange },
];

const volunteerOrgs: OrgItem[] = [
  { name: "Special Olympics", region: "🌍 International", desc: "Year-round sports training and competition for people with intellectual disabilities — volunteer as coaches, officials, and event staff.", url: "https://specialolympics.org", tags: ["Sports", "IDD"] },
  { name: "Best Buddies International", region: "🌍 International", desc: "One-to-one friendships, integrated employment, and leadership development for people with intellectual and developmental disabilities.", url: "https://bestbuddies.org", tags: ["Friendship", "IDD"] },
  { name: "Volunteers of America", region: "🇺🇸 USA — DC", desc: "Provides housing, healthcare, and support services for people with disabilities — volunteers needed for direct care, advocacy, and events.", url: "https://voa.org", tags: ["Housing", "Care"] },
  { name: "Mencap", region: "🇬🇧 UK — England", desc: "UK's leading learning disability charity — volunteers support people with learning disabilities in their communities and through advocacy.", url: "https://mencap.org.uk", tags: ["Learning Disability", "UK"] },
  { name: "L'Arche International", region: "🌍 International", desc: "Communities where people with and without intellectual disabilities live and work together — volunteer assistants welcomed worldwide.", url: "https://larche.org", tags: ["Community", "IDD"] },
  { name: "Disability Rights Advocates (Volunteer)", region: "🇺🇸 USA — California", desc: "Law students and attorneys volunteer with DRA on disability rights impact litigation — pro bono legal work with national impact.", url: "https://dralegal.org/get-involved/", tags: ["Legal", "Pro Bono"] },
];

export default function VolunteersPage() {
  return (
    <>
    <SEO title="Volunteers — Ability Village" description="Volunteer with disability organizations and make a difference in your community." url="/volunteers" />
<PageLayout section="community"
      title="Volunteer with Disability Organizations"
      subtitle="Make a meaningful difference. Find volunteer opportunities with disability organizations in your community — sports coaching, buddy programs, respite care, and more."
      heroImage="/manus-storage/section-volunteers_521c466e.jpg"
      heroColor="oklch(0.55 0.15 140)"
      badge="Sports · Buddy Programs · Respite · Pro Bono"
      breadcrumb={[{ label: "Volunteers", href: "/volunteers" }]}
	    >
	      <div className="py-16">
	        <div className="container space-y-20">
	          <GuidedStartCta audience="volunteers" message="Start with the kind of contribution that fits—one-to-one connection, sports, respite, transportation, or professional skills—then find the role and organization that match your time." href="#volunteer-roles" actionLabel="Explore volunteer roles" />
	          <HubLocalDiscovery hubName="Volunteer Opportunities" directoryQuery="disability organization volunteer opportunities" description="Find disability organizations, inclusive programs, and volunteer opportunities near you." />
	          <HubProductCollection title="Books and practical resources" description="Explore general disability-inclusion training, volunteer coordination, and communication resources alongside the free role, safety, and organization guides in this hub." queries={[{ label: "Disability inclusion training", query: "disability inclusion training volunteer guide", note: "General books and training resources for learning inclusive volunteer practices." }, { label: "Volunteer coordination", query: "volunteer management organizer nonprofit", note: "General planning resources for organizing volunteer commitments and community work." }, { label: "Inclusive communication", query: "inclusive communication disability guide", note: "General communication resources to explore before supporting a disability organization." }]} />

	          {/* IMPACT STATS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Why It Matters</span>
            </div>
            <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              The Impact of Volunteering
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {[
                { value: "1 in 4", label: "adults in the US has a disability — that's 61 million people" },
                { value: "70%", label: "of people with disabilities report feeling socially isolated" },
                { value: "5M+", label: "Special Olympics volunteers worldwide" },
                { value: "100%", label: "free — volunteering costs nothing but your time" },
              ].map(({ value, label }) => (
                <div key={value} className="flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 bg-white">
                  <div className="text-3xl font-bold mb-2" style={{ color: green, fontFamily: "'Playfair Display', serif" }}>{value}</div>
                  <div className="text-sm text-gray-600 leading-relaxed">{label}</div>
                </div>
              ))}
            </div>
          </section>

	          {/* VOLUNTEER ROLES */}
	          <section id="volunteer-roles">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: green }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: green }}>Volunteer Roles</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Ways to Get Involved
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              There's a volunteer role for every skill set and schedule. Here are the most impactful ways to contribute.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {volunteerRoles.map(({ title, time, desc, color }) => (
                <div key={title} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
                      <Heart className="h-4 w-4" style={{ color }} />
                    </div>
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="h-3 w-3" /> {time}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* HOW TO START — PrintShareBar */}
          <section className="rounded-2xl p-8 md:p-10" style={{ backgroundColor: "oklch(0.97 0.02 140)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: green }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: green }}>Getting Started</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
              <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
                How to Start Volunteering
              </h2>
              <PrintShareBar title="How to Start Volunteering with Disability Organizations" accentColor={green} />
            </div>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Getting started is easier than you think. Follow these four steps to find the right opportunity and make a lasting impact.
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

                    <RelatedResources
            currentPage="volunteers"
            topicTags={["volunteers", "community", "support", "organizations", "disability"]}
            accentColor="oklch(0.55 0.15 140)"
          />
          {/* ORGANIZATIONS — OrgFilterBar */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Organizations</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Organizations Seeking Volunteers
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              These organizations actively recruit volunteers across the USA, UK, and internationally. Use the filters to find opportunities near you.
            </p>
            <OrgFilterBar orgs={volunteerOrgs} accentColor={green} />
          </section>

          {/* DIRECTORY */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: green }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: green }}>Find Opportunities</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Find Volunteer Opportunities Near You
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Special Olympics Programs", href: "/directory?q=special+olympics" },
                { label: "Buddy Programs", href: "/directory?q=buddy+program+disability" },
                { label: "Respite Care Agencies", href: "/directory?q=respite+care+volunteer" },
                { label: "Adaptive Sports Clubs", href: "/directory?q=adaptive+sports+volunteer" },
              ].map(({ label, href }) => (
                <Link key={label} href={href} className="group flex items-center gap-3 p-5 rounded-xl border-2 border-gray-100 hover:border-[oklch(0.55_0.15_140)] bg-white hover:bg-[oklch(0.97_0.02_140)] transition-all duration-200">
                  <Star className="h-4 w-4 flex-shrink-0" style={{ color: green }} />
                  <span className="font-semibold text-sm text-gray-800 group-hover:text-[oklch(0.55_0.15_140)] transition-colors">{label}</span>
                  <ChevronRight className="h-4 w-4 ml-auto text-gray-400" />
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="rounded-2xl p-10 md:p-14 text-center" style={{ background: "linear-gradient(135deg, oklch(0.55 0.15 140) 0%, oklch(0.45 0.15 140) 100%)" }}>
            <Handshake className="h-12 w-12 text-white/80 mx-auto mb-5" />
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Your Time Changes Lives
            </h3>
            <p className="text-green-100 text-lg mb-8 max-w-xl mx-auto">
              Volunteering with disability organizations is one of the most direct ways to create inclusion and belonging in your community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/directory?q=volunteer+disability" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: orange }}>
                Find Opportunities
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                Contact Our Team
              </Link>
            </div>
          </section>

        </div>
      </div>
    </PageLayout>
    </>
  );
}
