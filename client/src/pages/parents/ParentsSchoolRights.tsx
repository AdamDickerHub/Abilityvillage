import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Baby, BookOpen, Brain, DollarSign, Heart, Users, Scale, Globe, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, FileText } from "lucide-react";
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

export default function ParentsSchoolRights() {
  return (
    <>
    <SEO title="School Rights for Parents — Parents Resource Hub" description="Your child's school rights — IDEA, IEP, 504 plans, and how to advocate for your child in school." url="/parents/school-rights" 
        breadcrumbs={[
          { name: "Parents Resource Hub", url: "https://abilityvillage.com/parents" },
          { name: "School Rights for Parents", url: "https://abilityvillage.com/parents/school-rights" },
        ]}
      />
<HubLayout hubTitle="School Rights & IEP Guide" hubTagline="IDEA, IEP, 504 Plans, your rights as a parent, and how to advocate for your child at school" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={BookOpen} navItems={PARENTS_NAV} rootLabel="Parents Resource Hub" rootHref="/parents">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">Every child with a disability has the right to a <strong>Free Appropriate Public Education (FAPE)</strong> in the Least Restrictive Environment (LRE) under the Individuals with Disabilities Education Act (IDEA). Understanding your rights is the most powerful tool you have as a parent.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Key Federal Laws</h2>
        <div className="space-y-3">
          {[
            { law: "IDEA — Individuals with Disabilities Education Act", desc: "The primary federal law governing special education. Guarantees a free appropriate public education (FAPE) in the least restrictive environment (LRE) for children with disabilities ages 3–21. Requires an Individualized Education Program (IEP) for eligible children.", badge: "Special Education" },
            { law: "Section 504 of the Rehabilitation Act", desc: "Prohibits discrimination against people with disabilities in programs receiving federal funding, including public schools. Provides accommodations for students who don't qualify for an IEP but need support. Broader eligibility than IDEA.", badge: "Accommodations" },
            { law: "ADA — Americans with Disabilities Act", desc: "Prohibits discrimination in public accommodations including schools. Applies to private schools that don't receive federal funding (unlike Section 504). Ensures equal access to school programs and activities.", badge: "Anti-Discrimination" },
            { law: "FERPA — Family Educational Rights and Privacy Act", desc: "Gives parents the right to access and review their child's educational records, request corrections, and control disclosure of records. Essential for IEP advocacy.", badge: "Privacy" },
          ].map(l => (
            <div key={l.law} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{l.law}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{l.badge}</span>
                </div>
                <p className="text-sm text-gray-600">{l.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>The IEP Process — Step by Step</h2>
        <p className="text-gray-600 mb-5">The IEP (Individualized Education Program) is a legally binding document that outlines your child's educational goals, services, and accommodations.</p>
        <div className="space-y-3">
          {[
            { step: "1", title: "Request an Evaluation in Writing", desc: "Send a written request to your school district's special education coordinator. The school has 60 days (varies by state) to complete the evaluation. Keep a copy of your request." },
            { step: "2", title: "Comprehensive Evaluation", desc: "The school must evaluate your child in all areas of suspected disability — academic, cognitive, speech/language, motor, behavioral, etc. You must give written consent. You can also request an Independent Educational Evaluation (IEE) at school expense if you disagree with the results." },
            { step: "3", title: "Eligibility Determination", desc: "The IEP team meets to determine if your child is eligible for special education services under one of 13 disability categories. If eligible, the team develops the IEP. If not eligible, your child may qualify for a 504 Plan." },
            { step: "4", title: "IEP Development Meeting", desc: "You are a full member of the IEP team. The team develops measurable annual goals, determines services and supports, and decides the least restrictive environment. You have the right to bring a support person, advocate, or attorney." },
            { step: "5", title: "IEP Implementation", desc: "Once you sign the IEP, services must begin promptly. The school must provide the services listed in the IEP. You receive progress reports at least as often as general education students receive report cards." },
            { step: "6", title: "Annual Review and Reevaluation", desc: "The IEP must be reviewed at least annually. A comprehensive reevaluation must occur at least every 3 years. You can request a review or reevaluation at any time if you believe your child's needs have changed." },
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

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Your Rights as a Parent</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Rights You Always Have</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Right to participate in all IEP meetings", "Right to bring an advocate or attorney to meetings", "Right to receive all documents in your native language", "Right to request an independent evaluation at school expense", "Right to access all educational records", "Right to receive prior written notice before any change", "Right to disagree with the IEP and request mediation", "Right to file a complaint with the state education agency"].map(r => <li key={r} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{r}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">When Schools Aren't Following the IEP</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Document everything in writing — send emails, not just verbal requests", "Request an IEP meeting to discuss concerns", "Contact your state's Parent Training & Information Center (PTI)", "File a State Complaint with your state education agency", "Request mediation — free, informal, and often effective", "Request a Due Process Hearing — formal legal proceeding", "Contact the Office of Civil Rights (OCR) for Section 504 violations", "Consult a special education attorney"].map(r => <li key={r} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{r}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>IEP vs. 504 Plan — Which Does Your Child Need?</h2>
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 text-sm">IEP (Individualized Education Program)</h4>
              <ul className="space-y-1.5 text-sm text-gray-600">
                {["Governed by IDEA", "For students who need specialized instruction", "Includes measurable annual goals", "Includes related services (speech, OT, PT)", "Legally binding — school must provide services", "Requires eligibility under 1 of 13 categories", "More comprehensive protections", "Annual review required"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 text-sm">504 Plan</h4>
              <ul className="space-y-1.5 text-sm text-gray-600">
                {["Governed by Section 504 of Rehab Act", "For students who need accommodations only", "Focuses on removing barriers to learning", "No specialized instruction required", "Broader eligibility (any disability that limits major life activity)", "Examples: extended time, preferential seating, breaks", "Applies to private schools receiving federal funds", "Less formal process than IEP"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "Wrightslaw — Special Education Law", url: "https://wrightslaw.com", desc: "The most comprehensive resource for special education law, advocacy, and IEP guidance." },
            { title: "Parent Training & Information Centers", url: "https://parentcenterhub.org", desc: "Free training and information for parents in every state. Find your state's PTI." },
            { title: "Ability Village IEP Prep Wizard", url: "/iep-prep", desc: "Our free tool that generates a customized IEP meeting checklist based on your child's condition, age, and state." },
            { title: "Office of Special Education Programs (OSEP)", url: "https://ed.gov/about/offices/list/osers/osep/index.html", desc: "Federal office overseeing IDEA implementation. File complaints here if state fails to act." },
          ].map(r => (
            <a key={r.title} href={r.url} target={r.url.startsWith('/') ? '_self' : '_blank'} rel="noopener noreferrer" className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-all group">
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
