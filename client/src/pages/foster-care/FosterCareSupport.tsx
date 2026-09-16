import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, HandHeart, Brain, Stethoscope, Phone, Calendar } from "lucide-react";
import SEO from "@/components/SEO";

const FOSTER_NAV: HubNavItem[] = [
  { label: "Foster Care Resource Hub", href: "/foster-care", icon: Home },
  { label: "Becoming a Foster Parent", href: "/foster-care/parents", icon: Heart },
  { label: "Children with Disabilities", href: "/foster-care/children-disabilities", icon: Baby },
  { label: "Financial Support", href: "/foster-care/financial", icon: DollarSign },
  { label: "Agencies & Choosing", href: "/foster-care/agencies", icon: Building2 },
  { label: "Legal Rights", href: "/foster-care/legal", icon: Scale },
  { label: "Aging Out & Transition", href: "/foster-care/transition", icon: BookOpen },
  { label: "Foster-to-Adopt", href: "/foster-care/adoption", icon: Users },
  { label: "International Systems", href: "/foster-care/international", icon: Globe },
  { label: "Support & Respite Care", href: "/foster-care/support", icon: HandHeart },
  { label: "Trauma-Informed Parenting", href: "/foster-care/trauma", icon: Brain },
  { label: "Child Mental Health", href: "/foster-care/mental-health", icon: Stethoscope },
];
const HUB_COLOR = "oklch(0.55 0.15 30)";
const HUB_BG = "oklch(0.98 0.02 30)";

export default function FosterCareSupport() {
  return (
    <>
    <SEO title="Foster Care Support & Respite Care" description="Support groups, respite care, and community resources for foster families." url="/foster-care/support" 
        breadcrumbs={[
          { name: "Foster Care Resource Hub", url: "https://abilityvillage.com/foster-care" },
          { name: "Foster Care Support & Respite Care", url: "https://abilityvillage.com/foster-care/support" },
        ]}
      />
<HubLayout hubTitle="Foster Parent Support & Respite Care" hubTagline="Support groups, respite care, crisis support, peer networks, and self-care resources for foster families" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={HandHeart} navItems={FOSTER_NAV} rootLabel="Foster Care Resource Hub" rootHref="/foster-care">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">Fostering is one of the most rewarding — and most demanding — things a person can do. <strong>You cannot pour from an empty cup.</strong> Foster parents who take care of themselves, build support networks, and use respite care are more effective caregivers and less likely to experience burnout or placement disruption. This guide covers every support resource available to you.</p>
      </div>

      {/* Respite Care */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Respite Care: Your Right to a Break</h2>
        <p className="text-gray-600 mb-5">Respite care is temporary care of a foster child by another licensed caregiver, giving the primary foster parent a planned break. It is not a sign of failure — it is an essential tool for sustainable fostering.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Types of Respite Care</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                "Planned respite: Scheduled breaks (weekends, vacations) arranged in advance",
                "Emergency respite: Unplanned breaks during a crisis or family emergency",
                "Medical respite: Temporary care during a foster parent's illness or hospitalization",
                "Therapeutic respite: Specialized respite for children with complex needs",
                "Shared care: Regular, scheduled sharing of care between two foster families",
              ].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">How to Access Respite Care</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                "Ask your agency — most agencies have a list of approved respite providers",
                "Connect with other foster families who can provide mutual respite",
                "Contact your state's foster parent association for respite networks",
                "Some states have dedicated respite care programs with funding",
                "ARCH National Respite Network can help locate respite providers",
                "Plan ahead — don't wait until you're in crisis to arrange respite",
              ].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-sm text-blue-700"><strong>Know your rights:</strong> Most licensing standards require agencies to provide or arrange respite care for foster families. Ask your agency specifically how many respite days you are entitled to per year and how to access them.</p>
        </div>
      </section>

      {/* Support Groups */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Foster Parent Support Groups</h2>
        <p className="text-gray-600 mb-5">Connecting with other foster parents is one of the most valuable things you can do. No one understands the unique challenges of fostering better than someone who has lived it.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "Agency Support Groups", desc: "Most foster care agencies offer monthly or bi-monthly support groups for their licensed families. These are facilitated by a social worker and provide a safe space to share challenges and strategies." },
            { title: "State Foster Parent Associations", desc: "Every state has a foster parent association that offers support groups, training, advocacy, and community. These are often more independent from the agency and can provide a safe space to discuss agency-related frustrations." },
            { title: "Online Communities", desc: "Facebook groups, Reddit communities (r/fosterparents), and online forums connect foster parents nationally and internationally. Particularly valuable for foster parents in rural areas or those with unusual placements." },
            { title: "Therapeutic Foster Care Support Groups", desc: "Specialized support groups for TFC foster parents who are caring for children with the most complex needs. Often facilitated by a mental health professional." },
            { title: "Adoptive Parent Support Groups", desc: "For foster parents who have adopted or are in the process of adopting. Addresses the unique challenges of post-adoption adjustment and ongoing trauma-informed parenting." },
            { title: "Kinship Caregiver Support Groups", desc: "Specialized support for grandparents, aunts, uncles, and other relatives who are caring for family members' children. Addresses the unique emotional complexity of kinship care." },
          ].map(g => (
            <div key={g.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{g.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{g.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Crisis Support */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Crisis Support for Foster Families</h2>
        <p className="text-gray-600 mb-5">Every foster family will face crises. Knowing where to turn before a crisis happens is essential.</p>
        <div className="space-y-3">
          {[
            { title: "Your Agency's 24/7 Crisis Line", desc: "Every licensed foster care agency is required to have a 24/7 crisis support line. Make sure you have this number saved in your phone before you need it. Call it for behavioral crises, medical emergencies, and any situation where you need immediate guidance.", badge: "First Call" },
            { title: "988 Suicide & Crisis Lifeline", desc: "Call or text 988 for mental health crises affecting you or the child in your care. Available 24/7. Also has a chat option at 988lifeline.org.", badge: "Mental Health" },
            { title: "Crisis Text Line", desc: "Text HOME to 741741 for text-based crisis support. Useful when you can't speak privately.", badge: "Text Support" },
            { title: "Mobile Crisis Teams", desc: "Many communities have mobile crisis teams that can come to your home during a behavioral or mental health crisis. Contact your local mental health authority or call 988 to request a mobile crisis response.", badge: "In-Home" },
            { title: "Emergency Respite", desc: "If you are in crisis and cannot safely care for the child, contact your agency immediately to arrange emergency respite. This is what emergency respite is for — use it without shame.", badge: "Placement" },
          ].map(c => (
            <div key={c.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{c.title}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{c.badge}</span>
                </div>
                <p className="text-sm text-gray-600">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Self-Care */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Self-Care for Foster Parents</h2>
        <p className="text-gray-600 mb-5">Secondary traumatic stress (also called compassion fatigue) is a real occupational hazard for foster parents. Recognizing the signs and taking proactive steps to care for yourself is essential.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
            <h4 className="font-semibold text-red-800 mb-3">Signs of Burnout / Secondary Trauma</h4>
            <ul className="space-y-1.5 text-sm text-red-700">
              {["Feeling emotionally numb or detached from the child", "Dreading the child's return home", "Difficulty sleeping or intrusive thoughts about the child's trauma", "Feeling hopeless about the child's future", "Irritability, anger, or resentment toward the child or agency", "Physical symptoms: headaches, fatigue, illness", "Withdrawing from friends, family, or activities you enjoy", "Feeling like you're failing or that nothing you do matters"].map(s => <li key={s} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" />{s}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
            <h4 className="font-semibold text-green-800 mb-3">Self-Care Strategies That Work</h4>
            <ul className="space-y-1.5 text-sm text-green-700">
              {["Schedule regular respite care — don't wait until you're depleted", "Attend a support group regularly", "Maintain relationships outside of fostering", "Seek your own therapy or counseling", "Set clear boundaries with your agency", "Practice mindfulness or stress-reduction techniques", "Exercise regularly — even short walks help", "Celebrate small wins and milestones", "Give yourself permission to grieve when a child leaves"].map(s => <li key={s} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{s}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Support Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "ARCH National Respite Network", url: "https://archrespite.org", desc: "Find respite care providers and learn about respite programs in your state." },
            { title: "National Foster Parent Association", url: "https://nfpaonline.org", desc: "Support groups, training, advocacy, and community for foster families nationwide." },
            { title: "Foster Club — Foster Parent Resources", url: "https://fosterclub.com", desc: "Resources and community for foster families and foster youth." },
            { title: "988 Suicide & Crisis Lifeline", url: "https://988lifeline.org", desc: "24/7 mental health crisis support. Call or text 988." },
          ].map(r => (
            <a key={r.title} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-all group">
              <ExternalLink className="h-4 w-4 shrink-0 mt-0.5 text-gray-400 group-hover:text-gray-600" />
              <div><div className="font-semibold text-sm text-gray-900 group-hover:underline">{r.title}</div><div className="text-xs text-gray-500 mt-0.5">{r.desc}</div></div>
            </a>
          ))}
        </div>
      </section>
    </HubLayout>
    </>
  );
}
