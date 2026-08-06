// Parents: Sibling Support Hub Page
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

export default function ParentsSiblings() {
  return (
    <HubLayout hubTitle="Sibling Support" hubTagline="Supporting the brothers and sisters of children with disabilities" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Users} navItems={PARENTS_NAV} rootLabel="Parents Hub" rootHref="/parents">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Siblings of children with disabilities are often called the "forgotten children" — their needs can be overshadowed by the demands of caring for a sibling with a disability. Yet siblings have unique experiences, emotions, and needs that deserve attention. Supporting siblings well benefits the entire family.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>What Siblings Experience</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { title: "Complex Emotions", desc: "Siblings often feel a mix of love, pride, resentment, guilt, embarrassment, and grief. All of these emotions are normal and valid." },
            { title: "Parentification", desc: "Older siblings may take on caregiving roles beyond what's age-appropriate, leading to stress, resentment, and missed developmental experiences." },
            { title: "Social Challenges", desc: "Siblings may feel embarrassed in public, struggle to explain their sibling's disability to peers, or miss out on activities due to caregiving demands." },
            { title: "Positive Outcomes", desc: "Research also shows that many siblings develop exceptional empathy, patience, advocacy skills, and a deep appreciation for human diversity." },
          ].map(e => (
            <div key={e.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{e.title}</h4>
              <p className="text-sm text-gray-600">{e.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>How to Support Your Other Children</h2>
        <div className="space-y-3">
          {[
            { title: "Give them dedicated one-on-one time", desc: "Even 15-30 minutes of undivided attention each day makes a significant difference. Let them choose the activity. This time communicates that they matter and are seen." },
            { title: "Explain the disability honestly and age-appropriately", desc: "Children who understand their sibling's disability are better equipped to cope and advocate. Use simple, honest language. Answer questions truthfully." },
            { title: "Validate all their feelings", desc: "Don't dismiss or minimize negative feelings. \"It's okay to feel frustrated sometimes\" is more helpful than \"You should be grateful.\"" },
            { title: "Don't assign excessive caregiving responsibilities", desc: "Siblings can help, but caregiving should not be their primary role. They need to be children first." },
            { title: "Connect them with Sibshops or sibling support groups", desc: "Sibshops are peer support workshops specifically for siblings of people with disabilities. They provide a safe space to share experiences with others who understand." },
            { title: "Watch for signs of anxiety or depression", desc: "Siblings are at higher risk for anxiety, depression, and behavioral problems. Take these signs seriously and connect them with professional support if needed." },
          ].map(s => (
            <div key={s.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4>
              <p className="text-sm text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Sibling Support Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Sibling Support Project", url: "siblingsupport.org", desc: "The premier organization for siblings of people with disabilities. Sibshops program, resources, and community." },
            { name: "Sibshops", url: "siblingsupport.org/sibshops", desc: "Peer support workshops for school-age siblings of people with disabilities. Find a Sibshop near you." },
            { name: "SIBO (Siblings of Blind Individuals)", url: "siblingsupport.org", desc: "Specialized support for siblings of people with visual impairments." },
            { name: "Books for Siblings", url: "siblingsupport.org/resources/books", desc: "Age-appropriate books to help siblings understand and cope with their sibling's disability." },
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
        guideId="parents-sibling-support"
        guideTitle="Sibling Support Guide"
        guideHref="/parents/siblings"
        hubName="Parents Hub"
        accentColor="oklch(0.55 0.15 140)"
    relatedProfessionals={[
      { label: "Child Therapist (Siblings)", searchQuery: "child therapist sibling disability", description: "Therapists who work with siblings of children with disabilities" },
      { label: "Sibshops Facilitator", searchQuery: "Sibshops sibling support", description: "Facilitators of Sibshops peer support programs" },
      { label: "Family Therapist", searchQuery: "family therapist special needs", description: "Family therapists who work with disability families" },
    ]}
      />
    </HubLayout>
  );
}
