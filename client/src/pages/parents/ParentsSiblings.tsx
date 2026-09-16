import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Baby, BookOpen, Brain, DollarSign, Heart, Users, Scale, Globe, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
import SEO from "@/components/SEO";

const PARENTS_NAV: HubNavItem[] = [
  { label: "Parents Resource Hub", href: "/parents", icon: Home },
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
    <>
    <SEO title="Sibling Support — Parents Resource Hub" description="Supporting siblings of children with disabilities — how to talk about disability, sibling groups, and family balance." url="/parents/siblings" 
        breadcrumbs={[
          { name: "Parents Resource Hub", url: "https://abilityvillage.com/parents" },
          { name: "Sibling Support", url: "https://abilityvillage.com/parents/siblings" },
        ]}
      />
<HubLayout hubTitle="Sibling Support Guide" hubTagline="Supporting the siblings of children with disabilities — their needs, emotions, and unique role in the family" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Users} navItems={PARENTS_NAV} rootLabel="Parents Resource Hub" rootHref="/parents">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Understanding the Sibling Experience</h2>
        <p className="text-gray-600 mb-5">Siblings of children with disabilities have a unique and often overlooked experience.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Mixed Emotions" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Mixed Emotions</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Siblings often feel a complex mix of love, pride, frustration, resentment, guilt, and grief. All of these feelings are normal and valid. Creating space for siblings to express all of their feelings — without judgment — is essential.</p>
            </div>
            <div key="The 'Forgotten Child' Experience" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">The 'Forgotten Child' Experience</h4>
              <p className="text-xs text-gray-500 leading-relaxed">When a sibling with a disability requires significant attention and resources, typically developing siblings can feel overlooked, invisible, or less important. This is one of the most common and painful sibling experiences.</p>
            </div>
            <div key="Parentification" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Parentification</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Older siblings may take on caregiving responsibilities beyond their years. While some responsibility is healthy, excessive caregiving can interfere with their own development, friendships, and childhood.</p>
            </div>
            <div key="Embarrassment and Social Challenges" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Embarrassment and Social Challenges</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Siblings may feel embarrassed by their sibling's behavior in public, or struggle to explain their family situation to peers. This is especially common in adolescence.</p>
            </div>
            <div key="Resilience and Strengths" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Resilience and Strengths</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Research consistently shows that siblings of children with disabilities often develop exceptional empathy, patience, advocacy skills, and perspective. These are real strengths worth acknowledging.</p>
            </div>
            <div key="Future Concerns" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Future Concerns</h4>
              <p className="text-xs text-gray-500 leading-relaxed">As siblings grow older, they often worry about their future role as caregivers. These concerns deserve honest, age-appropriate conversations.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Supporting Siblings at Every Age</h2>
        <p className="text-gray-600 mb-5">Different ages have different needs.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Ages 0-5" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Ages 0-5</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Young children need simple, honest explanations. 'Your brother's brain works differently, so he needs extra help.' Focus on feelings and reassurance. Maintain routines.</p>
            </div>
            <div key="Ages 6-12" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Ages 6-12</h4>
              <p className="text-xs text-gray-500 leading-relaxed">School-age children need more detailed explanations and opportunities to ask questions. Connect them with Sibshops or sibling support groups. Help them develop language to explain their family to peers.</p>
            </div>
            <div key="Adolescence" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Adolescence</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Teens may pull away from the family or feel intense pressure. Give them space while maintaining connection. Acknowledge their right to their own life and future. Address future caregiving expectations directly.</p>
            </div>
            <div key="Adulthood" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Adulthood</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Adult siblings may feel guilt about moving away, starting their own families, or not taking on more caregiving. Have explicit conversations about expectations. Create legal and financial plans that don't burden siblings unfairly.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Practical Strategies for Parents</h2>
        <p className="text-gray-600 mb-5">How to support all your children.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="One-on-One Time" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">One-on-One Time</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Schedule regular individual time with each child. Even 20 minutes of undivided attention makes a significant difference.</p>
            </div>
            <div key="Sibshops" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Sibshops</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Sibshops are peer support workshops specifically for siblings of children with disabilities. Available in many communities and online. Find one at siblingsupport.org.</p>
            </div>
            <div key="Family Meetings" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Family Meetings</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Regular family meetings where everyone's voice is heard help siblings feel valued and included in family decisions.</p>
            </div>
            <div key="Honest Conversations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Honest Conversations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Answer questions honestly and age-appropriately. Children fill in gaps with their imagination — which is often worse than the truth.</p>
            </div>
            <div key="Acknowledge Their Feelings" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Acknowledge Their Feelings</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Validate all emotions, including the difficult ones. 'It makes sense that you feel frustrated sometimes' is more helpful than 'you shouldn't feel that way.'</p>
            </div>
            <div key="Don't Burden Them with Guilt" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Don't Burden Them with Guilt</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Avoid language that implies siblings should feel grateful or lucky. Don't make them feel responsible for their sibling's happiness or your stress.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
