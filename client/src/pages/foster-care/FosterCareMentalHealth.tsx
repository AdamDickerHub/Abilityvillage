import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, HandHeart, Brain, Stethoscope, AlertTriangle } from "lucide-react";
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

export default function FosterCareMentalHealth() {
  return (
    <>
    <SEO title="Child Mental Health in Foster Care" description="Mental health resources for children in foster care — common diagnoses, therapy, and crisis support." url="/foster-care/mental-health" 
        breadcrumbs={[
          { name: "Foster Care Resource Hub", url: "https://abilityvillage.com/foster-care" },
          { name: "Child Mental Health in Foster Care", url: "https://abilityvillage.com/foster-care/mental-health" },
        ]}
      />
<HubLayout hubTitle="Child Mental Health in Foster Care" hubTagline="Common diagnoses, accessing therapy, medication decisions, crisis resources, and supporting mental wellness" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Stethoscope} navItems={FOSTER_NAV} rootLabel="Foster Care Resource Hub" rootHref="/foster-care">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">More than <strong>50% of children in foster care</strong> have a diagnosable mental health condition — compared to about 20% of children in the general population. Many have never received appropriate treatment. As a foster parent, you are often the first person to recognize a child's mental health needs and advocate for appropriate services.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { value: "50%+", label: "Foster children with mental health diagnosis" },
          { value: "80%", label: "Have experienced significant trauma" },
          { value: "30%", label: "Have PTSD (vs 4% general population)" },
          { value: "25%", label: "Have ADHD" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
            <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Common Diagnoses */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Common Mental Health Diagnoses in Foster Children</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "PTSD / Complex Trauma (C-PTSD)", desc: "The most common diagnosis. Symptoms include hypervigilance, flashbacks, emotional dysregulation, sleep disturbances, and avoidance. Complex PTSD results from prolonged, repeated trauma rather than a single event.", link: "/conditions/ptsd" },
            { title: "Reactive Attachment Disorder (RAD)", desc: "Results from early neglect or abuse that disrupted the formation of healthy attachment. Two presentations: inhibited (withdrawn, unresponsive) and disinhibited (indiscriminately affectionate, no stranger danger). Requires specialized therapy.", link: "/conditions/reactive-attachment-disorder" },
            { title: "ADHD", desc: "Extremely common in foster children — both as a genuine neurological condition and as a trauma response that mimics ADHD. Careful evaluation is essential before medication. Behavioral interventions should be tried first.", link: "/conditions/adhd" },
            { title: "Depression", desc: "Foster children experience depression at much higher rates than peers. May present as irritability, withdrawal, hopelessness, or physical complaints. Often co-occurs with anxiety and trauma.", link: "/conditions/depression" },
            { title: "Anxiety Disorders", desc: "Generalized anxiety, separation anxiety, and social anxiety are all common. Often rooted in trauma and unpredictability. May present as school refusal, physical complaints, or extreme clinginess.", link: "/conditions/anxiety-disorder" },
            { title: "Oppositional Defiant Disorder (ODD)", desc: "A pattern of angry, defiant behavior. Often a trauma response rather than a primary diagnosis. Responds better to connection-based approaches than traditional behavioral interventions.", link: "/conditions/oppositional-defiant-disorder" },
            { title: "Bipolar Disorder", desc: "More common in foster children, partly due to genetic factors and partly due to trauma. Can be difficult to diagnose in children. Requires careful evaluation and usually medication management.", link: "/conditions/bipolar-disorder" },
            { title: "Psychosis / Schizophrenia", desc: "Less common but more prevalent in foster youth than the general population. May emerge in adolescence. Requires immediate psychiatric evaluation and treatment.", link: "/conditions/schizophrenia" },
            { title: "Substance Use Disorders", desc: "Foster youth are at significantly higher risk for substance use, particularly as they age into adolescence and young adulthood. Prevention and early intervention are critical.", link: "/conditions/substance-use-disorder" },
          ].map(d => (
            <a key={d.title} href={d.link} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md hover:border-gray-200 transition-all group">
              <h4 className="font-semibold text-sm text-gray-900 mb-1 group-hover:underline">{d.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{d.desc}</p>
              <div className="flex items-center gap-1 text-xs mt-2" style={{ color: HUB_COLOR }}><ChevronRight className="h-3 w-3" />Learn more</div>
            </a>
          ))}
        </div>
      </section>

      {/* Accessing Mental Health Services */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Accessing Mental Health Services</h2>
        <p className="text-gray-600 mb-5">All foster children are entitled to mental health services through Medicaid. Here's how to navigate the system.</p>
        <div className="space-y-3">
          {[
            { title: "Request a Mental Health Screening", desc: "All foster children should receive a mental health screening within 30 days of placement. If this hasn't happened, request it from your agency immediately. Use the CANS (Child and Adolescent Needs and Strengths) tool if available.", badge: "First Step" },
            { title: "Get a Comprehensive Evaluation", desc: "If screening indicates concerns, request a comprehensive psychiatric evaluation. This should include a clinical interview, psychological testing, and review of the child's history. Medicaid covers this.", badge: "Evaluation" },
            { title: "Find a Trauma-Competent Therapist", desc: "Not all therapists are trained in childhood trauma. Look for therapists trained in TF-CBT (Trauma-Focused Cognitive Behavioral Therapy), EMDR, TBRI, or other evidence-based trauma treatments.", badge: "Therapy" },
            { title: "Coordinate with the School", desc: "Mental health services should be coordinated with the child's school. Share relevant information (with appropriate consent) with the school counselor and teachers. Request a 504 Plan or IEP if needed.", badge: "School" },
            { title: "Medication Decisions", desc: "Foster parents typically need agency approval for psychiatric medications. Be cautious about over-medication — request a second opinion if you have concerns. Therapy should always be tried before or alongside medication.", badge: "Medication" },
            { title: "Intensive Community-Based Services", desc: "For children with significant needs, Medicaid covers intensive community-based mental health services including in-home therapy, mobile crisis teams, and intensive outpatient programs.", badge: "Intensive" },
          ].map(s => (
            <div key={s.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{s.title}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{s.badge}</span>
                </div>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Crisis Resources */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Mental Health Crisis Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
            <h4 className="font-semibold text-red-800 mb-3">If a Child is in Immediate Danger</h4>
            <ul className="space-y-2 text-sm text-red-700">
              {["Call 911 if there is immediate danger to the child or others", "Call your agency's 24/7 crisis line", "Go to the nearest emergency room", "Request a mobile crisis team (call 988)", "Do not leave the child alone"].map(i => <li key={i} className="flex items-start gap-2"><AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <h4 className="font-semibold text-blue-800 mb-3">Crisis Hotlines</h4>
            <ul className="space-y-2 text-sm text-blue-700">
              {[
                "988 Suicide & Crisis Lifeline: Call or text 988",
                "Crisis Text Line: Text HOME to 741741",
                "Your agency's 24/7 crisis line (have this number saved)",
                "Local mobile crisis team (contact your local mental health authority)",
                "National Alliance on Mental Illness (NAMI): 1-800-950-6264",
              ].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "National Child Traumatic Stress Network", url: "https://nctsn.org", desc: "Resources on childhood trauma, treatment approaches, and caregiver guides." },
            { title: "NAMI — National Alliance on Mental Illness", url: "https://nami.org", desc: "Mental health resources, support groups, and advocacy for families." },
            { title: "Child Mind Institute", url: "https://childmind.org", desc: "Evidence-based information on children's mental health conditions and treatments." },
            { title: "SAMHSA — Children's Mental Health", url: "https://samhsa.gov/children", desc: "Federal resources on children's mental health services and programs." },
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
