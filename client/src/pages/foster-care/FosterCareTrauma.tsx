import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, HandHeart, Brain, Stethoscope, Shield } from "lucide-react";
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

export default function FosterCareTrauma() {
  return (
    <>
    <SEO title="Trauma-Informed Parenting — Foster Care Resource Hub" description="Guide to trauma-informed parenting for foster families — TBRI, de-escalation, and understanding trauma behaviors." url="/foster-care/trauma" 
        breadcrumbs={[
          { name: "Foster Care Resource Hub", url: "https://abilityvillage.com/foster-care" },
          { name: "Trauma-Informed Parenting", url: "https://abilityvillage.com/foster-care/trauma" },
        ]}
      />
<HubLayout hubTitle="Trauma-Informed Parenting" hubTagline="Understanding trauma, de-escalation, connection-based discipline, and healing strategies for foster families" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Brain} navItems={FOSTER_NAV} rootLabel="Foster Care Resource Hub" rootHref="/foster-care">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">The vast majority of children in foster care have experienced significant trauma — abuse, neglect, domestic violence, prenatal substance exposure, multiple placement disruptions, or loss of family. <strong>Trauma-informed parenting</strong> is not a technique — it's a fundamental shift in how you understand children's behavior. When you understand that behavior is communication, everything changes.</p>
      </div>

      {/* Understanding Trauma */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Understanding Trauma and Its Effects</h2>
        <p className="text-gray-600 mb-5">Trauma changes the brain. Understanding how trauma affects development helps you respond with compassion rather than frustration.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "The Developing Brain", desc: "Early trauma disrupts normal brain development. The stress response system (fight/flight/freeze) becomes hypersensitive. Children may react to minor triggers as if they are life-threatening — because their brain learned that the world is dangerous." },
            { title: "Hypervigilance", desc: "Children who grew up in unpredictable or dangerous environments are constantly scanning for threats. They may seem anxious, controlling, or defiant — but they are actually trying to stay safe. Predictability and consistency are the antidote." },
            { title: "Emotional Dysregulation", desc: "Trauma impairs the development of emotional regulation skills. Children may have intense, prolonged emotional reactions that seem disproportionate to the situation. They are not being manipulative — they literally cannot regulate their emotions yet." },
            { title: "Attachment Disruption", desc: "Children who have been abused, neglected, or moved through multiple placements often have disrupted attachment. They may push caregivers away, test relationships, or be indiscriminately affectionate with strangers. This is a protective response." },
            { title: "Developmental Regression", desc: "Traumatized children often function at a younger developmental level than their chronological age, especially under stress. A 10-year-old may have the emotional regulation of a 4-year-old. Meet them where they are, not where they 'should' be." },
            { title: "Shame and Self-Worth", desc: "Many foster children have internalized the message that they are bad, unlovable, or worthless. Their behavior often reflects this belief. Building a sense of worth and belonging is the foundation of healing." },
          ].map(t => (
            <div key={t.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{t.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TBRI */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Trust-Based Relational Intervention (TBRI)</h2>
        <p className="text-gray-600 mb-5">TBRI is one of the most evidence-based approaches to trauma-informed parenting, developed by Dr. Karyn Purvis at Texas Christian University. It is widely used in foster care and adoption.</p>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { principle: "Empowering Principles", color: "bg-blue-50 border-blue-100", textColor: "text-blue-800", items: ["Meet sensory and physical needs", "Provide structure and predictability", "Give choices within boundaries", "Use playful engagement", "Teach self-regulation skills"] },
            { principle: "Connecting Principles", color: "bg-green-50 border-green-100", textColor: "text-green-800", items: ["Build a felt sense of safety", "Use eye contact and touch appropriately", "Be present and attentive", "Validate feelings", "Create rituals and traditions"] },
            { principle: "Correcting Principles", color: "bg-amber-50 border-amber-100", textColor: "text-amber-800", items: ["Use proactive strategies", "Respond to behavior, not react", "Use natural and logical consequences", "Re-do and practice", "Stay regulated yourself"] },
          ].map(p => (
            <div key={p.principle} className={`rounded-2xl border p-5 ${p.color}`}>
              <h4 className={`font-semibold mb-3 ${p.textColor}`}>{p.principle}</h4>
              <ul className={`space-y-1.5 text-sm ${p.textColor}`}>
                {p.items.map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* De-escalation */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>De-Escalation Strategies</h2>
        <p className="text-gray-600 mb-5">When a child is in a heightened state, traditional discipline doesn't work — and often makes things worse. These strategies help bring the nervous system back to a regulated state.</p>
        <div className="space-y-3">
          {[
            { step: "1", title: "Stay Regulated Yourself", desc: "You cannot co-regulate a dysregulated child if you are dysregulated. Take a breath, lower your voice, slow your movements. Your calm is contagious — and so is your anxiety." },
            { step: "2", title: "Reduce Demands", desc: "During a crisis, this is not the time for consequences, lectures, or problem-solving. Remove demands. Give the child space to come back to regulation." },
            { step: "3", title: "Offer Sensory Support", desc: "Many children regulate through sensory input. Offer a weighted blanket, a cold drink of water, a walk outside, or other sensory tools that work for that child." },
            { step: "4", title: "Use a Calm, Low Voice", desc: "Speak slowly and quietly. Use short sentences. Avoid questions (which require cognitive processing that isn't available during a crisis). Say 'I'm here. You're safe.'" },
            { step: "5", title: "Don't Take It Personally", desc: "The child is not attacking you — they are in survival mode. Their behavior is not about you. Keeping this perspective helps you stay regulated and respond therapeutically." },
            { step: "6", title: "Process After Calm", desc: "Once the child is regulated (which may take 20–90 minutes), you can gently process what happened. Keep it brief, non-shaming, and focused on what to do differently next time." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm mb-1">{s.title}</h4>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Common Behaviors */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Understanding Common Trauma Behaviors</h2>
        <p className="text-gray-600 mb-5">These behaviors are often misunderstood as defiance or manipulation. Understanding their roots helps you respond therapeutically.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { behavior: "Lying", understanding: "Often a survival skill developed in unsafe environments where truth-telling was dangerous. May also reflect shame, fear of consequences, or an attempt to control the narrative." },
            { behavior: "Stealing / Hoarding Food", understanding: "Often rooted in food insecurity or deprivation. The child is not being defiant — they are managing fear of not having enough. Address the underlying fear, not just the behavior." },
            { behavior: "Triangulation / Manipulation", understanding: "Children who have learned that adults cannot be trusted may try to control their environment by playing adults against each other. This is a survival skill, not a character flaw." },
            { behavior: "Regression", understanding: "Returning to younger behaviors (bedwetting, baby talk, tantrums) is common after placement changes or during stress. Meet the child at their emotional age, not their chronological age." },
            { behavior: "Indiscriminate Affection", understanding: "Hugging strangers, calling every adult 'mom' or 'dad' — this is often a sign of disrupted attachment, not a healthy social skill. The child has learned to get needs met from any available adult." },
            { behavior: "Sabotaging Good Things", understanding: "Children who expect abandonment may unconsciously sabotage good placements, relationships, or opportunities. They are testing whether you will stay. Stay." },
          ].map(b => (
            <div key={b.behavior} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{b.behavior}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{b.understanding}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Resources */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "Empowered to Connect (TBRI)", url: "https://empoweredtoconnect.org", desc: "Free TBRI training resources, videos, and community for foster and adoptive families." },
            { title: "The Connected Child (Book)", url: "https://www.amazon.com/Connected-Child-Bring-Hope-Family/dp/0071475001?tag=specialnee06a-20", desc: "Dr. Karyn Purvis's foundational book on TBRI and trauma-informed parenting." },
            { title: "Trauma-Informed Care Implementation Resource Center", url: "https://traumainformedcare.chcs.org", desc: "Resources on trauma-informed care for caregivers and professionals." },
            { title: "National Child Traumatic Stress Network", url: "https://nctsn.org", desc: "Resources on childhood trauma, including caregiver guides and training." },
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
