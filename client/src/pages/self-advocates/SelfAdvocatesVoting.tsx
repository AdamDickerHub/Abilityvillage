import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Scale, Briefcase, Building, Heart, Vote, GraduationCap, Globe, CheckCircle, ChevronRight, ExternalLink, Phone, Shield, Users, FileText } from "lucide-react";
import SEO from "@/components/SEO";

const SA_NAV: HubNavItem[] = [
  { label: "Self-Advocates Resource Hub", href: "/self-advocates", icon: Home },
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
    <>
    <SEO title="Voting Rights for People with Disabilities" description="Your right to vote with a disability — accessible voting, voter ID, and how to register." url="/self-advocates/voting" 
        breadcrumbs={[
          { name: "Self-Advocates Resource Hub", url: "https://abilityvillage.com/self-advocates" },
          { name: "Voting Rights for People with Disabilities", url: "https://abilityvillage.com/self-advocates/voting" },
        ]}
      />
<HubLayout hubTitle="Voting Rights for People with Disabilities" hubTagline="Your right to vote, accessible voting options, and how to register and cast your ballot" hubColor={COLOR} hubBg={BG} hubIcon={Vote} navItems={SA_NAV} rootLabel="Self-Advocates Resource Hub" rootHref="/self-advocates">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Your Voting Rights</h2>
        <p className="text-gray-600 mb-5">People with disabilities have the same right to vote as everyone else.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Help America Vote Act (HAVA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Help America Vote Act (HAVA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Federal law requiring accessible polling places, accessible voting systems, and provisional ballots. Every polling place must have at least one accessible voting system.</p>
            </div>
            <div key="ADA and Voting" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ADA and Voting</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The ADA requires that polling places be physically accessible and that election officials provide assistance to voters with disabilities.</p>
            </div>
            <div key="Rehabilitation Act Section 504" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Rehabilitation Act Section 504</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prohibits disability discrimination in federally funded programs, including elections.</p>
            </div>
            <div key="Right to Assistance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Right to Assistance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You have the right to bring a person of your choice to assist you in voting (with some exceptions). Poll workers can also assist you.</p>
            </div>
            <div key="Absentee / Mail-In Voting" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Absentee / Mail-In Voting</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Most states allow people with disabilities to vote by mail without needing an excuse. Some states have specific provisions for voters with disabilities.</p>
            </div>
            <div key="Guardianship and Voting" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Guardianship and Voting</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Having a guardian does not automatically mean you cannot vote. Voting rights can only be removed by a specific court order. Many people under guardianship retain the right to vote.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>How to Register and Vote</h2>
        <p className="text-gray-600 mb-5">Step-by-step guide to exercising your right to vote.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Register to Vote" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Register to Vote</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Register at vote.gov. You can also register at your state's DMV, public assistance agencies, and many other locations. Deadlines vary by state.</p>
            </div>
            <div key="Request Accessible Voting" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Request Accessible Voting</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Contact your local election office before Election Day to request accessible voting options: curbside voting, absentee ballot, accessible voting machine.</p>
            </div>
            <div key="Know Your Polling Place" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Know Your Polling Place</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Find your polling place at vote.gov. Check if it is accessible. If it is not accessible, contact your local election office to request an accommodation.</p>
            </div>
            <div key="Bring ID" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Bring ID</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many states require ID to vote. Check your state's requirements. If you don't have ID, contact your state's disability rights organization for help.</p>
            </div>
            <div key="Get Help if Needed" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Get Help if Needed</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You can bring a person of your choice to help you vote. Poll workers must also assist you. You cannot be turned away because of your disability.</p>
            </div>
            <div key="Report Problems" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Report Problems</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you experience problems voting, contact your state's Protection & Advocacy organization or the Disability Rights Advocates Election Protection Hotline.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Civic Participation Beyond Voting</h2>
        <p className="text-gray-600 mb-5">Other ways to participate in democracy.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Contact Your Representatives" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Contact Your Representatives</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Call, email, or write to your elected officials about issues that matter to you. They work for you.</p>
            </div>
            <div key="Attend Public Meetings" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Attend Public Meetings</h4>
              <p className="text-xs text-gray-500 leading-relaxed">City council meetings, school board meetings, and other public meetings are open to everyone. Your voice matters.</p>
            </div>
            <div key="Join Advocacy Organizations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Join Advocacy Organizations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Organizations like ADAPT, ASAN (Autistic Self Advocacy Network), and NCIL (National Council on Independent Living) advocate for disability rights at the national level.</p>
            </div>
            <div key="Run for Office" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Run for Office</h4>
              <p className="text-xs text-gray-500 leading-relaxed">People with disabilities can and do run for office at all levels of government. Your perspective is needed.</p>
            </div>
            <div key="Voter Registration Drives" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Voter Registration Drives</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Help register other voters with disabilities. Many disability organizations run voter registration programs.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
