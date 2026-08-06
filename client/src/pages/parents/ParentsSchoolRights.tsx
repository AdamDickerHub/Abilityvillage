// Parents: School Rights Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, BookOpen, DollarSign, Brain, Users, Globe, Baby, Scale, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
import GuideActions from "@/components/GuideActions";


const PARENTS_NAV: HubNavItem[] = [
  { label: "Parents Hub", href: "/parents", icon: Home },
  { label: "Newly Diagnosed", href: "/parents/newly-diagnosed", icon: Baby },
  { label: "School & IEP Rights", href: "/parents/school-rights", icon: BookOpen },
  { label: "Therapy Guide", href: "/parents/therapy", icon: Brain },
  { label: "Financial Resources", href: "/parents/financial", icon: DollarSign },
  { label: "Emotional Support", href: "/parents/emotional", icon: Heart },
  { label: "Sibling Support", href: "/parents/siblings", icon: Users },
  { label: "Single Parents", href: "/parents/single-parents", icon: Scale },
  { label: "International Resources", href: "/parents/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 140)";
const HUB_BG = "oklch(0.97 0.02 140)";

export default function ParentsSchoolRights() {
  return (
    <HubLayout hubTitle="School Rights & IEP Guide" hubTagline="IDEA, IEP, 504 plan, school advocacy, and your child's educational rights" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={BookOpen} navItems={PARENTS_NAV} rootLabel="Parents Hub" rootHref="/parents">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Every child with a disability has the right to a <strong>free and appropriate public education (FAPE)</strong> in the <strong>least restrictive environment (LRE)</strong>. These rights are guaranteed by the Individuals with Disabilities Education Act (IDEA). Understanding your child's rights is the most powerful tool you have as a parent advocate.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>IEP vs. 504 Plan: What's the Difference?</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr style={{ backgroundColor: HUB_BG }}><th className="text-left px-4 py-2 font-semibold text-gray-700">Factor</th><th className="text-left px-4 py-2 font-semibold text-gray-700">IEP (Individualized Education Program)</th><th className="text-left px-4 py-2 font-semibold text-gray-700">504 Plan</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["Law", "IDEA (Individuals with Disabilities Education Act)", "Section 504 of the Rehabilitation Act"],
                ["Eligibility", "13 specific disability categories that affect educational performance", "Any disability that substantially limits a major life activity"],
                ["What it provides", "Specialized instruction, related services, modified curriculum", "Accommodations and modifications, no specialized instruction"],
                ["Who qualifies", "Children who need specialized instruction to access education", "Children who can access general education with accommodations"],
                ["Examples", "Autism, intellectual disability, specific learning disability, speech impairment", "ADHD, anxiety, physical disabilities, chronic illness"],
                ["Cost", "Free", "Free"],
                ["Team", "Parents, teachers, special ed teacher, administrator, and others", "Parents, teachers, administrator"],
              ].map(([factor, iep, plan504]) => (
                <tr key={factor} className="bg-white even:bg-gray-50"><td className="px-4 py-2 font-medium">{factor}</td><td className="px-4 py-2 text-gray-600">{iep}</td><td className="px-4 py-2 text-gray-600">{plan504}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>The IEP Process</h2>
        <div className="space-y-3 mb-4">
          {[
            { step: "1", title: "Request an Evaluation", desc: "Submit a written request to the school principal or special education director. The school has 60 days (varies by state) to complete the evaluation. Keep a copy of your request." },
            { step: "2", title: "Evaluation", desc: "The school evaluates your child in all areas of suspected disability. You must give written consent. You have the right to an Independent Educational Evaluation (IEE) at school expense if you disagree with the school's evaluation." },
            { step: "3", title: "Eligibility Meeting", desc: "The team meets to determine if your child is eligible for special education services. If eligible, the IEP process begins. If not eligible, you can request a 504 plan or appeal the decision." },
            { step: "4", title: "IEP Development", desc: "The IEP team (which includes you) develops the IEP. This includes present levels of performance, annual goals, services, accommodations, and placement. You are an equal member of this team." },
            { step: "5", title: "Implementation", desc: "Services begin. The school must implement the IEP as written. If they're not, document it and address it with the special education coordinator." },
            { step: "6", title: "Annual Review", desc: "The IEP must be reviewed at least annually. You can request a review at any time if your child's needs change. A full reevaluation is required every 3 years." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4><p className="text-sm text-gray-600">{s.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Your Rights as a Parent</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {["Right to participate as an equal member of the IEP team", "Right to receive prior written notice before the school changes your child's placement or services", "Right to give or withhold consent for evaluations and initial placement", "Right to an Independent Educational Evaluation (IEE) at school expense if you disagree with the school's evaluation", "Right to inspect and review all educational records", "Right to request mediation or a due process hearing if you disagree with the school", "Right to be notified of IEP meetings in advance with enough time to attend", "Right to bring an advocate or attorney to IEP meetings", "Right to receive a copy of the IEP at no cost", "Right to request an IEP meeting at any time"].map(r => (
            <div key={r} className="flex items-start gap-2 rounded-xl border border-gray-100 bg-white p-3 shadow-sm text-sm text-gray-700">
              <CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{r}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Parent Advocacy Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Wrightslaw", url: "wrightslaw.com", desc: "The most comprehensive resource for special education law and advocacy. Free articles and books." },
            { name: "Parent Training & Information Centers (PTIs)", url: "parentcenterhub.org", desc: "Federally funded centers in every state providing free training and information to parents of children with disabilities." },
            { name: "Understood.org", url: "understood.org", desc: "Resources for parents of children with learning and thinking differences. IEP guides, advocacy tools, and expert advice." },
            { name: "Council of Parent Attorneys and Advocates (COPAA)", url: "copaa.org", desc: "Find a special education attorney or advocate in your area." },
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
        guideId="parents-school-rights"
        guideTitle="School & IEP Rights"
        guideHref="/parents/school-rights"
        hubName="Parents Hub"
        accentColor="oklch(0.55 0.15 140)"
    relatedProfessionals={[
      { label: "Special Education Advocate", searchQuery: "special education advocate IEP", description: "Advocates who help parents navigate IEP meetings" },
      { label: "Special Education Attorney", searchQuery: "special education attorney IDEA", description: "Attorneys specializing in special education law" },
      { label: "School Psychologist", searchQuery: "school psychologist evaluation", description: "Psychologists who conduct educational evaluations" },
      { label: "Educational Consultant", searchQuery: "educational consultant special needs", description: "Consultants who help families find appropriate schools" },
    ]}
      />
    </HubLayout>
  );
}
