// Foster Children with Disabilities Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, Brain, AlertTriangle, Star, Shield, Stethoscope, GraduationCap, HandHeart } from "lucide-react";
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

export default function FosterChildrenDisabilities() {
  return (
    <>
    <SEO title="Fostering Children with Disabilities" description="Guide to fostering children with disabilities — specialized training, Medicaid, and therapeutic foster care." url="/foster-care/children-disabilities" 
        breadcrumbs={[
          { name: "Foster Care Resource Hub", url: "https://abilityvillage.com/foster-care" },
          { name: "Fostering Children with Disabilities", url: "https://abilityvillage.com/foster-care/children-disabilities" },
        ]}
      />
<HubLayout hubTitle="Fostering Children with Disabilities" hubTagline="Special needs placements, therapeutic care, IEP rights, and support resources for foster families" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Baby} navItems={FOSTER_NAV} rootLabel="Foster Care Resource Hub" rootHref="/foster-care">
      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">In 2024, <strong>27% of U.S. children and youth in foster care, from birth through age 21, were reported to have at least one diagnosed special health care need</strong> in the Adoption and Foster Care Analysis and Reporting System (AFCARS). This is a specific administrative-data measure, not a universal definition of disability. Children and youth with disabilities or special health care needs may need foster parents who understand their needs, know their rights, and can advocate effectively.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { value: "27%", label: "U.S. foster youth reported with a diagnosed special health care need in 2024" },
          { value: "80%", label: "Have experienced trauma" },
          { value: "50%+", label: "Have mental health diagnoses" },
          { value: "25%", label: "Have a developmental disability" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
            <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
          </div>
        ))}
      </div>

      <p className="-mt-5 mb-10 rounded-xl border border-orange-100 bg-orange-50 px-4 py-3 text-xs leading-relaxed text-gray-700">Source: <a className="font-semibold text-orange-800 underline underline-offset-2" href="https://www.childtrends.org/publications/children-youth-foster-care-special-health-care-need" target="_blank" rel="noreferrer">Child Trends’ 2026 analysis of 2024 AFCARS data</a>. Reporting and definitions vary by state; this statistic is limited to the national U.S. AFCARS measure described above.</p>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Common Disabilities in Foster Care</h2>
        <p className="text-gray-600 mb-5">Understanding the most common conditions helps foster parents prepare and advocate effectively.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "Fetal Alcohol Spectrum Disorder (FASD)", desc: "One of the most common and most misunderstood disabilities in foster care. Caused by prenatal alcohol exposure. Affects memory, impulse control, and cause-and-effect reasoning. Often misdiagnosed as ADHD.", link: "/conditions/fetal-alcohol-spectrum-disorder" },
            { title: "Prenatal Drug Exposure (NAS)", desc: "Neonatal Abstinence Syndrome affects infants born to mothers who used opioids or other substances. Symptoms include irritability, feeding difficulties, and tremors. Most improve significantly with consistent, nurturing care.", link: "/conditions/neonatal-abstinence-syndrome" },
            { title: "Autism Spectrum Disorder (ASD)", desc: "Children with ASD are overrepresented in foster care due to caregiver stress and family breakdown. Foster parents need training in sensory sensitivities, communication differences, and behavioral support strategies.", link: "/conditions/autism-spectrum-disorder" },
            { title: "ADHD", desc: "Extremely common in foster children — both as a genuine diagnosis and as a trauma response that mimics ADHD symptoms. Careful evaluation is essential before medication. Behavioral strategies and structure are highly effective.", link: "/conditions/adhd" },
            { title: "Developmental Delays", desc: "Many foster children enter care with delays in speech, motor skills, or cognitive development due to neglect, lack of stimulation, or prenatal factors. Early intervention services are critical and legally mandated.", link: "/conditions/intellectual-disability" },
            { title: "Reactive Attachment Disorder (RAD)", desc: "A severe attachment disorder resulting from early neglect or abuse. Children with RAD may be indiscriminately affectionate with strangers while rejecting caregivers. Requires specialized therapeutic support.", link: "/conditions/reactive-attachment-disorder" },
            { title: "Complex Trauma / C-PTSD", desc: "Affects the majority of foster children. Symptoms include hypervigilance, emotional dysregulation, dissociation, and re-enactment behaviors. Trauma-informed parenting is essential.", link: "/conditions/ptsd" },
            { title: "Intellectual Disability", desc: "Ranges from mild to profound. Children with ID need consistent routines, concrete communication, and individualized educational plans (IEPs). Many thrive with the right support.", link: "/conditions/intellectual-disability" },
            { title: "Cerebral Palsy & Physical Disabilities", desc: "Children with physical disabilities may require adaptive equipment, medical appointments, and physical/occupational therapy. Foster parents receive higher stipends and additional support for medically complex children.", link: "/conditions/cerebral-palsy" },
          ].map(c => (
            <a key={c.title} href={c.link} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md hover:border-gray-200 transition-all group">
              <h4 className="font-semibold text-sm text-gray-900 mb-1 group-hover:underline">{c.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{c.desc}</p>
              <div className="flex items-center gap-1 text-xs mt-2" style={{ color: HUB_COLOR }}><ChevronRight className="h-3 w-3" />Learn more</div>
            </a>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Legal Rights of Foster Children with Disabilities</h2>
        <p className="text-gray-600 mb-5">Foster children with disabilities have the same legal rights as any child with a disability — and foster parents are their primary advocates for those rights.</p>
        <div className="space-y-3">
          {[
            { law: "IDEA — Individualized Education Program (IEP)", desc: "Every child with a disability ages 3–21 is entitled to a Free Appropriate Public Education (FAPE) in the Least Restrictive Environment (LRE). As a foster parent, you have the right to participate in IEP meetings and advocate for appropriate services.", badge: "Education" },
            { law: "Early Intervention (Part C of IDEA)", desc: "Children ages 0–3 with developmental delays are entitled to free early intervention services including speech therapy, OT, PT, and developmental therapy. Foster parents must proactively request evaluations — delays have lifelong consequences.", badge: "Ages 0–3" },
            { law: "Section 504 of the Rehabilitation Act", desc: "Provides school accommodations for students with disabilities who don't qualify for an IEP — extended time, preferential seating, modified assignments, and other supports.", badge: "School" },
            { law: "Medicaid / EPSDT", desc: "All children in foster care are automatically enrolled in Medicaid. The EPSDT benefit covers comprehensive health, mental health, and developmental services. Ensure children receive all recommended screenings.", badge: "Healthcare" },
            { law: "Every Student Succeeds Act (ESSA)", desc: "Foster children have the right to remain in their school of origin even when they change placements. The local educational agency must provide transportation.", badge: "School Stability" },
            { law: "Foster Care Independence Act", desc: "Requires states to provide independent living services to youth with disabilities aging out of foster care, including housing, employment, and life skills support beyond age 21 in many states.", badge: "Aging Out" },
          ].map(r => (
            <div key={r.law} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{r.law}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{r.badge}</span>
                </div>
                <p className="text-sm text-gray-600">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Therapeutic Foster Care (TFC)</h2>
        <p className="text-gray-600 mb-5">Therapeutic Foster Care is a specialized placement for children with significant emotional, behavioral, or mental health needs. TFC foster parents receive additional training, higher stipends, and intensive support.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">What Makes TFC Different</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Additional 40–80 hours of specialized training", "A treatment team including therapist, case manager, and psychiatrist", "Weekly or bi-weekly home visits from a treatment coordinator", "On-call crisis support 24/7", "Higher monthly stipends ($1,500–$3,000+ per month)", "Smaller caseloads — agencies limit TFC placements per family", "Regular treatment team meetings to review the child's progress"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Children Served by TFC</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Children transitioning from residential treatment or psychiatric hospitalization", "Children with severe trauma histories and complex PTSD", "Children with significant behavioral challenges (aggression, self-harm, running away)", "Children with serious mental health diagnoses", "Children who have had multiple placement disruptions", "Teens who would otherwise be placed in group homes or residential facilities"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>How to Advocate for a Foster Child with Disabilities</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: GraduationCap, title: "Request an Educational Evaluation", desc: "Request one in writing from the school district within 10 days of enrollment. Schools must respond within 60 days." },
            { icon: Stethoscope, title: "Get a Comprehensive Medical Evaluation", desc: "Request a full developmental pediatric evaluation within 30 days of placement. Use the child's Medicaid EPSDT benefit." },
            { icon: Brain, title: "Request a Mental Health Assessment", desc: "All foster children should receive a mental health screening within 30 days of placement. Request therapy if needed." },
            { icon: Shield, title: "Attend Every IEP Meeting", desc: "You have the right to attend, ask questions, and disagree with the proposed plan. Request an independent evaluation if needed." },
            { icon: Star, title: "Document Everything", desc: "Keep a log of behaviors, medical appointments, school incidents, and communications with the agency." },
            { icon: HandHeart, title: "Connect with Disability Organizations", desc: "The Arc, Autism Society, and CHADD have local chapters with resources and advocacy training for foster families." },
          ].map(t => (
            <div key={t.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.55 0.15 30 / 0.12)" }}>
                  <t.icon className="h-4 w-4" style={{ color: HUB_COLOR }} />
                </div>
                <h4 className="font-semibold text-sm text-gray-900">{t.title}</h4>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "Child Welfare Information Gateway — Disabilities", url: "https://childwelfare.gov/topics/outofhome/foster-care/special-needs/", desc: "Federal resource on foster care for children with special needs." },
            { title: "National Foster Parent Association", url: "https://nfpaonline.org", desc: "Training, advocacy, and support for foster families including those caring for children with disabilities." },
            { title: "The Arc — Foster Care Resources", url: "https://thearc.org/policy-advocacy/foster-care/", desc: "Advocacy and resources for individuals with intellectual and developmental disabilities in foster care." },
            { title: "NOFAS — FASD Resources", url: "https://nofas.org", desc: "National Organization on Fetal Alcohol Syndrome — resources for foster families caring for children with FASD." },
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
