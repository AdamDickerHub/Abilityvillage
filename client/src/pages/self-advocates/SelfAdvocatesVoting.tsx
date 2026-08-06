import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, Scale, Briefcase, Building, Heart, Vote, GraduationCap, Globe, CheckCircle, ChevronRight, ExternalLink } from "lucide-react";

const SA_NAV: HubNavItem[] = [
  { label: "Self-Advocates Hub", href: "/self-advocates", icon: Home },
  { label: "Know Your Rights", href: "/self-advocates/rights", icon: Scale },
  { label: "Employment", href: "/self-advocates/employment", icon: Briefcase },
  { label: "Housing", href: "/self-advocates/housing", icon: Building },
  { label: "Healthcare Decisions", href: "/self-advocates/healthcare", icon: Heart },
  { label: "Voting", href: "/self-advocates/voting", icon: Vote },
  { label: "College & Higher Ed", href: "/self-advocates/college", icon: GraduationCap },
  { label: "International Rights", href: "/self-advocates/international", icon: Globe },
];
const COLOR = "oklch(0.48 0.12 192)";
const BG = "oklch(0.97 0.02 192)";

export default function SelfAdvocatesVoting() {
  return (
    <HubLayout hubTitle="Voting Rights" hubTagline="Your right to vote, accessible polling places, absentee voting, and voting with a disability" hubColor={COLOR} hubBg={BG} hubIcon={Vote} navItems={SA_NAV} rootLabel="Self-Advocates Hub" rootHref="/self-advocates">
      <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 mb-8">
        <p className="text-teal-800 text-sm leading-relaxed"><strong>Your vote matters.</strong> People with disabilities make up one of the largest voting blocs in the United States — over 35 million eligible voters. Your vote can change elections. You have the right to vote privately and independently.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Your Voting Rights</h2>
        <div className="space-y-3">
          {[
            { right: "Right to Vote Privately and Independently", desc: "You have the right to vote privately and independently. Poll workers must provide assistance if you request it, but they cannot tell you how to vote." },
            { right: "Right to Accessible Polling Places", desc: "The ADA requires polling places to be physically accessible. If your polling place is not accessible, you can request an accommodation or vote by absentee ballot." },
            { right: "Right to Assistance", desc: "You can bring a person of your choice to assist you in voting (with limited exceptions). You can also request assistance from poll workers." },
            { right: "Right to Accessible Voting Equipment", desc: "Polling places must provide accessible voting equipment, including audio ballots, large-print ballots, and accessible voting machines." },
            { right: "Right to Absentee Voting", desc: "Most states allow you to vote by mail or absentee ballot. Many states have no-excuse absentee voting. Contact your local election office to request an absentee ballot." },
            { right: "Guardianship and Voting", desc: "Having a guardian does not automatically mean you cannot vote. Most states allow people under guardianship to vote. Check your state's specific laws." },
          ].map(r => (
            <div key={r.right} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.right}</h4>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Voting Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Vote.org", url: "vote.org", desc: "Register to vote, check your registration, find your polling place, and request an absentee ballot." },
            { name: "Disability Vote", url: "disabilityvote.org", desc: "Resources specifically for voters with disabilities. Accessible voting information and voter registration." },
            { name: "National Disability Rights Network — Voting", url: "ndrn.org/voting", desc: "Know your voting rights and how to report violations." },
            { name: "Self Advocates Becoming Empowered (SABE)", url: "sabeusa.org", desc: "National self-advocacy organization that promotes voting rights for people with intellectual disabilities." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.name}</h4>
              <p className="text-xs text-gray-500 mb-1">{r.url}</p>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="self-advocates-voting"
        guideTitle="Voting Rights"
        guideHref="/self-advocates/voting"
        hubName="Self-Advocates Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Disability Rights Advocate", searchQuery: "disability rights advocate voting", description: "Advocates who protect voting rights for people with disabilities" },
          { label: "Self-Advocacy Organization", searchQuery: "self advocacy organization disability", description: "Organizations run by and for people with disabilities" },
        ]}
      />
    </HubLayout>
  );
}
