import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { GraduationCap, Baby, School, ClipboardList, Home, Globe, Cpu, CheckCircle, ChevronRight, AlertCircle } from "lucide-react";

const EDUCATION_NAV: HubNavItem[] = [
  { label: "Education Hub", href: "/education", icon: GraduationCap },
  { label: "Early Intervention (0–3)", href: "/education/early-intervention", icon: Baby },
  { label: "IEP Guide", href: "/education/iep", icon: ClipboardList },
  { label: "504 Plans", href: "/education/504", icon: School },
  { label: "College & Higher Ed", href: "/education/college", icon: GraduationCap },
  { label: "Vocational Training", href: "/education/vocational", icon: Cpu },
  { label: "Homeschooling", href: "/education/homeschooling", icon: Home },
  { label: "International Education", href: "/education/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.18 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

export default function EducationIEP() {
  return (
    <HubLayout hubTitle="IEP Guide" hubTagline="Individualized Education Programs — how to request, write, negotiate, and enforce your child's IEP" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={ClipboardList} navItems={EDUCATION_NAV} rootLabel="Education Hub" rootHref="/education">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">The Individualized Education Program (IEP) is the most important legal document in your child's educational life. Under IDEA, every child with a disability who needs special education services is entitled to a free, appropriate public education (FAPE) in the least restrictive environment (LRE). The IEP is the legal document that defines what that education looks like.</p>
      </div>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Your Rights Under IDEA</h2>
        <div className="grid sm:grid-cols-2 gap-3 mb-4">
          {["Right to request an evaluation at any time — in writing", "Right to an independent educational evaluation (IEE) if you disagree with the school's evaluation", "Right to participate in all IEP meetings as an equal team member", "Right to receive prior written notice before the school changes your child's placement or services", "Right to request mediation or due process if you disagree with the IEP", "Right to have your child educated in the least restrictive environment", "Right to receive all IEP documents in your native language", "Right to revoke consent for special education services at any time"].map(r => (
            <div key={r} className="flex items-start gap-2 text-sm text-gray-700 rounded-xl border border-gray-100 bg-white p-3 shadow-sm"><CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{r}</div>
          ))}
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>The IEP Process Step by Step</h2>
        <div className="space-y-2 mb-6">
          {[
            { step: "1", title: "Request an evaluation in writing", desc: "Send a written request to the school principal or special education director. Keep a copy. The school has 60 days (varies by state) to complete the evaluation. You must give written consent before evaluation begins." },
            { step: "2", title: "Evaluation by a multidisciplinary team", desc: "The school evaluates your child in all areas of suspected disability. You can request specific evaluations. You can also get an Independent Educational Evaluation (IEE) at school expense if you disagree with results." },
            { step: "3", title: "Eligibility determination meeting", desc: "The team reviews evaluation results and determines if your child is eligible under one of 13 disability categories. If eligible, an IEP meeting is scheduled within 30 days." },
            { step: "4", title: "IEP meeting", desc: "You, the general education teacher, special education teacher, school administrator, and other relevant professionals meet to develop the IEP. You are an equal member of this team." },
            { step: "5", title: "IEP implementation", desc: "Services begin as soon as the IEP is signed. Teachers and service providers receive copies. You should receive a copy of the final IEP." },
            { step: "6", title: "Annual review", desc: "The IEP must be reviewed at least annually. You can request a review at any time. A comprehensive reevaluation is required every 3 years." },
          ].map(s => (
            <div key={s.step} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex h-7 w-7 items-center justify-center rounded-full text-white font-bold text-xs shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><span className="font-semibold text-gray-900 text-sm">{s.title}: </span><span className="text-sm text-gray-600">{s.desc}</span></div>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>What Must Be in Every IEP</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "Present Levels of Academic Achievement and Functional Performance (PLAAFP)", desc: "Describes your child's current abilities and how their disability affects their participation in the general curriculum." },
            { title: "Measurable Annual Goals", desc: "Specific, measurable goals for the year. Goals should be ambitious but achievable. Each goal must have a method for measuring progress." },
            { title: "Special Education and Related Services", desc: "Specific services (speech therapy, OT, PT, counseling), frequency, duration, and who provides them." },
            { title: "Supplementary Aids and Services", desc: "Accommodations and modifications in the general education classroom — extended time, preferential seating, modified assignments, etc." },
            { title: "Participation in General Education", desc: "Explanation of how much time the child will spend with non-disabled peers and why any removal from general education is necessary." },
            { title: "Transition Plan (age 16+)", desc: "Post-secondary goals for education, employment, and independent living. Transition services to help reach those goals." },
          ].map(c => (
            <div key={c.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{c.title}</h4>
              <p className="text-xs text-gray-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>IEP Advocacy Tips</h2>
        <div className="space-y-2">
          {["Bring a support person to every IEP meeting — a friend, advocate, or disability attorney", "Request all evaluations and reports at least 5 days before the meeting", "Record the meeting (check your state's laws — most allow one-party consent)", "Never sign the IEP at the meeting — take it home, review it, and sign within a few days", "If you disagree, write 'Parent disagrees with [specific section]' before signing", "Request progress reports quarterly — not just at annual review", "If services aren't being provided as written, document it in writing to the school", "Know your dispute resolution options: mediation, state complaint, and due process"].map(t => (
            <div key={t} className="flex items-start gap-2 text-sm text-gray-700 rounded-xl border border-gray-100 bg-white p-3 shadow-sm"><ChevronRight className="h-4 w-4 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{t}</div>
          ))}
        </div>
      </section>
      <GuideActions guideId="education-iep" guideTitle="IEP Guide" guideHref="/education/iep" hubName="Education Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "IEP Advocate", searchQuery: "IEP advocate special education", description: "Advocates who help families navigate IEP process" }, { label: "Special Education Attorney", searchQuery: "special education attorney", description: "Attorneys specializing in special education law" }, { label: "Educational Diagnostician", searchQuery: "educational diagnostician", description: "Specialists who conduct educational evaluations" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "IEP Advocacy Guide", description: "Comprehensive IEP advocacy resources.", href: "/advocates/iep" }, { title: "504 Plans", description: "Alternative to IEP for students who need accommodations.", href: "/education/504" }, { title: "Early Intervention (0–3)", description: "Services before school age.", href: "/education/early-intervention" }, { title: "Parents: School Rights", description: "Complete guide to school rights for parents.", href: "/parents/school-rights" }, { title: "Funding: State-by-State", description: "State funding for special education services.", href: "/funding/states" }]} />
    </HubLayout>
  );
}
