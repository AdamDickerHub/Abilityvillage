import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, Briefcase, Brain, Scale, DollarSign, BookOpen, Globe, Coffee, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, Phone, Users } from "lucide-react";
import SEO from "@/components/SEO";

const CAREGIVERS_NAV: HubNavItem[] = [
  { label: "Caregivers Resource Hub", href: "/caregivers", icon: Home },
  { label: "Family Caregiver Guide", href: "/caregivers/family", icon: Heart },
  { label: "Professional Caregivers", href: "/caregivers/professional", icon: Briefcase },
  { label: "Burnout & Self-Care", href: "/caregivers/burnout", icon: Brain },
  { label: "Respite Care", href: "/caregivers/respite", icon: Coffee },
  { label: "Legal & Financial", href: "/caregivers/legal-financial", icon: Scale },
  { label: "Paid Caregiver Programs", href: "/caregivers/paid-programs", icon: DollarSign },
  { label: "End of Life Planning", href: "/caregivers/end-of-life", icon: BookOpen },
  { label: "International Resources", href: "/caregivers/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.12 192)";
const HUB_BG = "oklch(0.97 0.02 192)";

export default function CaregiversBurnout() {
  return (
    <>
    <SEO title="Caregiver Burnout & Self-Care" description="Recognize and prevent caregiver burnout — self-care strategies, mental health resources, and support for family caregivers." url="/caregivers/burnout" 
        breadcrumbs={[
          { name: "Caregivers Resource Hub", url: "https://abilityvillage.com/caregivers" },
          { name: "Caregiver Burnout & Self-Care", url: "https://abilityvillage.com/caregivers/burnout" },
        ]}
      />
<HubLayout hubTitle="Caregiver Burnout & Self-Care" hubTagline="Recognizing burnout, preventing it, and rebuilding your wellbeing as a caregiver" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Brain} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Resource Hub" rootHref="/caregivers">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Understanding Caregiver Burnout</h2>
        <p className="text-gray-600 mb-5">Burnout is not a character flaw — it is a predictable response to chronic stress without adequate support.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="What is Caregiver Burnout?" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">What is Caregiver Burnout?</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Caregiver burnout is a state of physical, emotional, and mental exhaustion that can occur when caregivers don't get the help they need, or when they try to do more than they are able — either physically or financially.</p>
            </div>
            <div key="Warning Signs of Burnout" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Warning Signs of Burnout</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Feeling overwhelmed or constantly worried. Feeling tired and not getting enough sleep. Getting too much sleep. Gaining or losing weight. Becoming easily irritated or angry. Losing interest in activities you used to enjoy. Feeling sad. Having frequent headaches, bodily pain, or other physical problems. Abusing alcohol or drugs, including prescription medications.</p>
            </div>
            <div key="The Compassion Fatigue Cycle" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">The Compassion Fatigue Cycle</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Caregivers who are highly empathetic are especially vulnerable to compassion fatigue — a secondary traumatic stress response from witnessing another person's suffering. It can develop gradually and is often mistaken for burnout.</p>
            </div>
            <div key="Why Caregivers Don't Ask for Help" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Why Caregivers Don't Ask for Help</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Guilt ('I should be able to handle this'), cultural expectations, fear of judgment, not knowing what help is available, and not wanting to burden others are all common barriers to asking for help.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Prevention and Recovery</h2>
        <p className="text-gray-600 mb-5">Practical strategies for preventing and recovering from burnout.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Accept Help" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Accept Help</h4>
              <p className="text-xs text-gray-500 leading-relaxed">When people offer to help, say yes. Give them specific tasks. 'Can you bring dinner on Thursday?' is more effective than 'Let me know if you need anything.'</p>
            </div>
            <div key="Set Boundaries" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Set Boundaries</h4>
              <p className="text-xs text-gray-500 leading-relaxed">It's okay to say no to requests that exceed your capacity. Boundaries are not selfish — they are necessary for sustainable caregiving.</p>
            </div>
            <div key="Use Respite Care" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Use Respite Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Regular breaks from caregiving are essential, not optional. Even a few hours per week can make a significant difference. Ask your case manager about respite care options.</p>
            </div>
            <div key="Maintain Your Own Healthcare" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Maintain Your Own Healthcare</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Keep your own medical, dental, and mental health appointments. Your health is not a luxury — it is a prerequisite for caregiving.</p>
            </div>
            <div key="Connect with Other Caregivers" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Connect with Other Caregivers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Peer support from other caregivers who understand your experience is one of the most effective interventions for caregiver wellbeing.</p>
            </div>
            <div key="Seek Professional Support" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Seek Professional Support</h4>
              <p className="text-xs text-gray-500 leading-relaxed">A therapist who understands caregiving can help you process grief, set boundaries, and develop coping strategies. Many offer sliding scale fees.</p>
            </div>
            <div key="Exercise and Sleep" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Exercise and Sleep</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Physical activity and adequate sleep are the two most evidence-based interventions for stress and depression. Even 20 minutes of walking helps.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Crisis Resources</h2>
        <p className="text-gray-600 mb-5">If you are in crisis, help is available.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="988 Suicide & Crisis Lifeline" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">988 Suicide & Crisis Lifeline</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Call or text 988. Available 24/7. For caregivers experiencing a mental health crisis.</p>
            </div>
            <div key="Caregiver Action Network Helpline" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Caregiver Action Network Helpline</h4>
              <p className="text-xs text-gray-500 leading-relaxed">1-855-227-3640. Support for family caregivers in crisis.</p>
            </div>
            <div key="Crisis Text Line" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Crisis Text Line</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Text HOME to 741741. Free, confidential crisis counseling via text.</p>
            </div>
            <div key="VA Caregiver Support Line" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">VA Caregiver Support Line</h4>
              <p className="text-xs text-gray-500 leading-relaxed">1-855-260-3274. For caregivers of veterans.</p>
            </div>
            <div key="211" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">211</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Call 211 for local crisis resources including emergency respite care.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
