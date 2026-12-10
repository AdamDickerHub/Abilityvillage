import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, Phone, AlertTriangle, Clock, Star, Shield, FileText, Clipboard } from "lucide-react";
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
];
const HUB_COLOR = "oklch(0.55 0.15 30)";
const HUB_BG = "oklch(0.98 0.02 30)";

const FOSTER_PARENT_FAQS = [
            { q: "Can I foster if I have my own children?", a: "Yes. Many foster families have biological children. Your children will be interviewed as part of the home study. Most agencies require that your youngest biological child be at least 2 years older than the youngest foster child placed (to prevent competition for developmental milestones), though exceptions exist." },
            { q: "Can I foster if I have a criminal record?", a: "It depends on the nature and recency of the offense. Convictions involving violence, sexual offenses, or child abuse are automatic disqualifiers. Many other offenses are reviewed case-by-case. Be honest on your application — agencies appreciate transparency and can often work with your history." },
            { q: "How much does fostering cost?", a: "Fostering should not cost you money. Monthly stipends (typically $400–$1,000+ per child depending on age and needs) are designed to cover the child's expenses. Medicaid covers the child's medical needs. Many agencies also provide clothing allowances, respite care, and other supports." },
            { q: "Can I choose the age or gender of the child?", a: "Yes. During licensing, you specify the age range, gender, and types of needs you're prepared for. You can also decline individual placements that don't feel like a good fit. Being flexible (especially about age and gender) typically leads to faster placement." },
            { q: "What if the child is returned to their birth family?", a: "Reunification is the primary goal of foster care, and it's normal to feel grief when a child leaves. Many foster parents maintain contact with the child and birth family after reunification. Your agency should provide support during transitions. This is one of the hardest parts of fostering — and also one of the most important." },
            { q: "What if I want to adopt the child I'm fostering?", a: "If the child's case plan changes to adoption (parental rights are terminated), you will typically be given first consideration as the adoptive family if you've expressed interest. However, this is not guaranteed — the court considers the child's best interests, which may include kinship placements." },
            { q: "How long will a child stay in my home?", a: "Placement lengths vary enormously — from 24 hours (emergency placements) to several years. You cannot predict the length when a child arrives. Most placements are intended to be temporary, but many extend as court processes take time." },
            { q: "Can I take vacation or travel with a foster child?", a: "Yes, with advance notice and approval from your caseworker. Out-of-state travel typically requires written permission. International travel requires court approval. Plan ahead and communicate with your agency." },
          ];

export default function FosterParents() {
  return (
    <>
    <SEO jsonLd={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FOSTER_PARENT_FAQS.map(item => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) }} title="Becoming a Foster Parent — Foster Care Resource Hub" description="Complete guide to becoming a foster parent — requirements, home study, training, and the matching process." url="/foster-care/parents" 
        breadcrumbs={[
          { name: "Foster Care Resource Hub", url: "https://abilityvillage.com/foster-care" },
          { name: "Becoming a Foster Parent", url: "https://abilityvillage.com/foster-care/parents" },
        ]}
      />
<HubLayout hubTitle="Becoming a Foster Parent" hubTagline="Requirements, training, licensing, home study, and what to expect every step of the way" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={FOSTER_NAV} rootLabel="Foster Care Resource Hub" rootHref="/foster-care">
      {/* Intro */}
      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">There are approximately <strong>400,000 children in foster care</strong> in the United States on any given day, and over <strong>100,000 are waiting to be adopted</strong>. Foster parents provide safe, stable, and nurturing homes for children who have experienced abuse, neglect, or family crisis. This comprehensive guide walks you through every step — from first inquiry to placement and beyond.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { value: "400,000+", label: "Children in foster care (USA)" },
          { value: "100,000+", label: "Waiting to be adopted" },
          { value: "3–6 mo", label: "Typical licensing timeline" },
          { value: "30–40 hrs", label: "Required pre-service training" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
            <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Who Can Foster */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Who Can Become a Foster Parent?</h2>
        <p className="text-gray-600 mb-5">Foster care is open to a much wider range of people than most realize. The system prioritizes the child's safety and stability — not a "perfect" household.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" />Eligible to Foster</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Single individuals (any gender)", "Married couples", "Unmarried couples (in most states)", "Same-sex couples", "People who rent (not just homeowners)", "People with disabilities (evaluated individually)", "People who work full-time (with childcare plan)", "People of all races, religions, and backgrounds", "Grandparents and other relatives", "Empty nesters and retirees (under 65 in most states)"].map(i => (
                <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-amber-500" />Universal Requirements</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Must be at least 18–21 years old (varies by state)", "Pass criminal background check (all household members 18+)", "Pass child abuse and neglect registry check", "Have adequate space — each child needs their own bed", "Be financially stable (foster stipend helps, but you need a base income)", "Complete pre-service training (30–40 hours)", "Pass a home study evaluation", "Provide personal and professional references", "Complete first aid and CPR certification", "Have reliable transportation in most states"].map(i => (
                <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Types of Foster Care */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Types of Foster Care Placements</h2>
        <p className="text-gray-600 mb-5">Not all foster care is the same. Understanding the different types helps you decide what's right for your family.</p>
        <div className="space-y-3">
          {[
            { title: "Traditional Foster Care", badge: "Most Common", desc: "You provide a temporary home while the child's birth family works toward reunification. Most placements are short-term (days to months), though some extend to years. The goal is always family reunification first.", color: "oklch(0.55 0.15 260)" },
            { title: "Therapeutic / Treatment Foster Care", badge: "Specialized", desc: "For children with significant emotional, behavioral, or mental health needs. Requires additional training and support. Foster parents work closely with therapists and case managers. Higher stipends are provided.", color: "oklch(0.55 0.15 30)" },
            { title: "Respite Care", badge: "Short-Term", desc: "Temporary relief care for other foster families — typically weekends or a few weeks. A great way to 'try' fostering before committing to long-term placements. Requires the same licensing as regular foster care.", color: "oklch(0.55 0.15 140)" },
            { title: "Emergency / Crisis Foster Care", badge: "Urgent", desc: "Children placed within hours of a crisis removal. You may receive a call at any time of day or night. Placements can be very short (24–72 hours) while a more permanent placement is arranged.", color: "oklch(0.65 0.15 10)" },
            { title: "Kinship Foster Care", badge: "Relatives", desc: "Relatives (grandparents, aunts/uncles, siblings) or close family friends become licensed foster parents. Kinship placements are prioritized by courts because they maintain family connections. Same licensing requirements apply.", color: "oklch(0.48 0.12 192)" },
            { title: "Foster-to-Adopt", badge: "Adoption Path", desc: "You foster a child who is legally free for adoption or whose parental rights are likely to be terminated. If reunification fails, you have the opportunity to adopt. This is not guaranteed — reunification is always the first goal.", color: "oklch(0.60 0.15 300)" },
            { title: "Teen Foster Care", badge: "Ages 13–21", desc: "Specifically for teenagers, including those aging out of the system. Teen foster parents receive specialized training. Many teens in care desperately need stable adult relationships even if adoption isn't the goal.", color: "oklch(0.55 0.15 200)" },
            { title: "Medically Complex / NICU Foster Care", badge: "Medical", desc: "Caring for infants or children with significant medical needs — feeding tubes, oxygen, medication schedules. Requires additional medical training provided by the agency. Higher stipends and nursing support available.", color: "oklch(0.55 0.15 140)" },
          ].map(t => (
            <div key={t.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-gray-900">{t.title}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: t.color }}>{t.badge}</span>
                </div>
                <p className="text-sm text-gray-600">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Step-by-Step Licensing */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>The Licensing Process: Step by Step</h2>
        <p className="text-gray-600 mb-5">The process typically takes 3–6 months from first inquiry to receiving your first placement. Here's exactly what to expect.</p>
        <div className="space-y-3">
          {[
            { step: "1", title: "Attend an Information Meeting", time: "Week 1–2", desc: "Most agencies require a free orientation session before you begin. This is a no-commitment opportunity to learn about the process, ask questions, meet agency staff, and decide if fostering is right for you. Many agencies offer virtual orientations." },
            { step: "2", title: "Submit Your Application", time: "Week 2–4", desc: "Complete the agency or state application. This includes personal information, household members, employment history, financial information, your motivation for fostering, and the age range and type of child you're open to. There is no application fee." },
            { step: "3", title: "Background Checks", time: "Week 3–6", desc: "All household members 18 and older undergo: criminal background checks (state and federal), child abuse and neglect registry checks, sex offender registry checks, and in many states, fingerprinting. Certain convictions are automatic disqualifiers; others are reviewed case-by-case." },
            { step: "4", title: "Pre-Service Training", time: "Weeks 4–10", desc: "Complete required training hours (typically 30–40 hours) covering: child development and trauma-informed care, behavior management and de-escalation, cultural sensitivity and identity, the foster care system and your role in it, working with birth families, and preparing your household. Training is usually offered evenings and weekends." },
            { step: "5", title: "Home Study", time: "Weeks 6–14", desc: "A licensed social worker visits your home (typically 2–3 visits) to: assess your living space for safety and adequacy, interview all household members including children, review your references, discuss your background, values, and parenting philosophy, and evaluate your readiness and support system. This is not a 'white glove inspection' — it's about safety and fit, not perfection." },
            { step: "6", title: "Home Safety Inspection", time: "Week 8–12", desc: "A separate safety inspection checks: smoke detectors on every level, carbon monoxide detectors, locked storage for medications and firearms, safe sleeping arrangements, fenced yard (required in some states for young children), and general hazard assessment. Most issues are easily corrected." },
            { step: "7", title: "First Aid & CPR Certification", time: "Anytime during process", desc: "All foster parents must be certified in pediatric first aid and CPR. Most agencies offer free training or reimburse the cost. Certification must be renewed every 2 years." },
            { step: "8", title: "Receive Your License", time: "Month 3–6", desc: "Once approved, you receive a foster care license specifying the age range and number of children you're approved to care for. Your license is typically valid for 1–2 years and requires annual renewal with continuing education hours." },
            { step: "9", title: "Matching & First Placement", time: "After licensing", desc: "Your caseworker will call you with placement opportunities that match your approved profile. You can ask questions and decline placements that don't feel right. Your first placement may come within days of licensing or may take weeks — it depends on the needs in your area." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-full text-white font-bold text-sm shrink-0 mt-0.5" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900">{s.title}</h4>
                  <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="h-3 w-3" />{s.time}</span>
                </div>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The Home Study */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Understanding the Home Study</h2>
        <p className="text-gray-600 mb-5">The home study is the most misunderstood part of the process. Many prospective foster parents fear it unnecessarily. Here's what it actually involves.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
            <h4 className="font-semibold text-green-800 mb-3">What the Home Study IS</h4>
            <ul className="space-y-2 text-sm text-green-700">
              {["A conversation about your life, values, and parenting approach", "An assessment of your support system and coping skills", "A safety check of your physical home", "An opportunity to ask questions and get prepared", "A collaborative process — the worker wants you to succeed", "A chance to identify areas where you need more training or support"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
            <h4 className="font-semibold text-red-800 mb-3">What the Home Study is NOT</h4>
            <ul className="space-y-2 text-sm text-red-700">
              {["A white-glove inspection of your housekeeping", "A test you can 'fail' for having a small home", "A judgment of your income level (stipends help cover costs)", "A requirement to be married or have a partner", "A disqualifier for having a past mental health history (treated and stable is fine)", "An automatic disqualifier for a past minor criminal record (reviewed case-by-case)"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <h4 className="font-semibold text-gray-900 mb-3">Questions You'll Be Asked During the Home Study</h4>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
            {["Why do you want to foster?", "What is your childhood like? How were you parented?", "How do you handle stress and conflict?", "What is your support network like?", "How does your household handle discipline?", "What are your expectations of a foster child?", "How will you handle a child returning to birth family?", "What age range and behaviors are you prepared for?", "How will fostering affect your biological children?", "What is your experience with trauma or loss?"].map(q => (
              <div key={q} className="flex items-start gap-2 text-sm text-gray-600 py-1 border-b border-gray-50">
                <ChevronRight className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />{q}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Service Training */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Pre-Service Training: What You'll Learn</h2>
        <p className="text-gray-600 mb-5">Pre-service training prepares you for the realities of fostering. Most states use a structured curriculum — the most common is PRIDE (Parent Resources for Information, Development, and Education).</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "Trauma-Informed Care", desc: "Understanding how early trauma, abuse, and neglect affect brain development, behavior, and attachment. Learn to see behavior as communication." },
            { title: "Child Development", desc: "Age-appropriate expectations for infants through teenagers. Understanding developmental delays and how foster care affects development." },
            { title: "Attachment & Bonding", desc: "How children form (and struggle to form) attachments. Reactive Attachment Disorder, ambivalent attachment, and strategies to build trust." },
            { title: "Working with Birth Families", desc: "Your role in supporting reunification. How to handle visitation, co-parenting with birth parents, and maintaining appropriate boundaries." },
            { title: "Cultural Sensitivity", desc: "Maintaining a child's cultural, racial, and religious identity. Transracial placements and the importance of cultural connections." },
            { title: "Behavior Management", desc: "Positive discipline strategies, de-escalation techniques, and what to do when a child is in crisis. What you cannot do (physical punishment is prohibited)." },
            { title: "The Foster Care System", desc: "How the child welfare system works, your role as a foster parent, court processes, case plans, and working with your child's caseworker." },
            { title: "Loss & Grief", desc: "Every child in foster care has experienced loss. Understanding grief responses and helping children process transitions, moves, and family separation." },
            { title: "Self-Care & Compassion Fatigue", desc: "Recognizing burnout, building your support network, and taking care of yourself so you can take care of the children in your home." },
          ].map(t => (
            <div key={t.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{t.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* After Placement */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>After Placement: What to Expect</h2>
        <p className="text-gray-600 mb-5">The first days and weeks after a child is placed in your home are often the hardest. Understanding what's normal helps you respond with patience and compassion.</p>
        <div className="space-y-3">
          {[
            { phase: "Days 1–7", title: "The Honeymoon Phase (or Immediate Crisis)", desc: "Some children are quiet, compliant, and seem 'easy' at first — they're in survival mode, testing whether you're safe. Others may act out immediately. Both are normal trauma responses. Don't interpret early behavior as permanent." },
            { phase: "Weeks 2–6", title: "Testing Begins", desc: "As the child starts to feel safer, they may test limits more aggressively. This is actually a positive sign — it means they're starting to trust that you won't abandon them. Consistent, calm responses to testing build the foundation of trust." },
            { phase: "Month 2–3", title: "Settling In", desc: "Routines begin to take hold. The child starts to understand the household's expectations. Sleep, eating, and behavior often improve. School performance may still lag — advocate for an educational assessment if needed." },
            { phase: "Ongoing", title: "Ongoing Visits & Court Dates", desc: "Most foster children have weekly or bi-weekly visits with birth family. You may be required to transport the child to visits. Court hearings happen every 3–6 months to review the case plan. You have the right to attend and provide input." },
          ].map(p => (
            <div key={p.phase} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="shrink-0">
                <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{p.phase}</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">{p.title}</h4>
                <p className="text-sm text-gray-600">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Support Resources */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Support Resources for Foster Parents</h2>
        <p className="text-gray-600 mb-5">You are not alone. A strong support network is essential for successful fostering.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "National Foster Parent Association (NFPA)", url: "https://nfpaonline.org", desc: "Training, advocacy, support groups, and resources for foster families nationwide." },
            { title: "Child Welfare Information Gateway", url: "https://childwelfare.gov", desc: "Federal resource with guides, research, and state-specific information on foster care." },
            { title: "Foster Club", url: "https://fosterclub.com", desc: "Resources for foster youth and foster families, including peer support and transition guides." },
            { title: "Dave Thomas Foundation for Adoption", url: "https://davethomasfoundation.org", desc: "Resources and support for foster-to-adopt families, including the Wendy's Wonderful Kids program." },
            { title: "Therapeutic Foster Care Network", url: "https://tfcnetwork.org", desc: "Resources for therapeutic foster parents caring for children with complex behavioral and mental health needs." },
            { title: "AdoptUSKids", url: "https://adoptuskids.org", desc: "National resource for families fostering or adopting children from the U.S. child welfare system." },
          ].map(r => (
            <a key={r.title} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md hover:border-gray-200 transition-all group">
              <ExternalLink className="h-4 w-4 shrink-0 mt-0.5 text-gray-400 group-hover:text-gray-600" />
              <div>
                <div className="font-semibold text-sm text-gray-900 group-hover:underline">{r.title}</div>
                <div className="text-xs text-gray-500 mt-0.5">{r.desc}</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FOSTER_PARENT_FAQS.map(item => (
            <div key={item.q} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2 flex items-start gap-2"><Star className="h-4 w-4 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{item.q}</h4>
              <p className="text-sm text-gray-600 pl-6">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Crisis / Help */}
      <div className="rounded-2xl p-5 border border-orange-100" style={{ background: "oklch(0.98 0.02 55)" }}>
        <div className="flex items-start gap-3">
          <Phone className="h-5 w-5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
          <div>
            <h4 className="font-semibold text-gray-900 mb-1">Need Support Right Now?</h4>
            <p className="text-sm text-gray-600 mb-3">Foster parenting is hard. If you're in crisis with a placement, contact your agency's 24/7 crisis line. If you're considering disrupting a placement, call first — support is available.</p>
            <div className="flex flex-wrap gap-2">
              <a href="https://nfpaonline.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg text-white" style={{ backgroundColor: HUB_COLOR }}>NFPA Support <ExternalLink className="h-3 w-3" /></a>
              <a href="/foster-care/agencies" className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50">Find Your Agency <ChevronRight className="h-3 w-3" /></a>
            </div>
          </div>
        </div>
      </div>
    </HubLayout>
    </>
  );
}
