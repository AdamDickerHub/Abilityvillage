import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Baby, BookOpen, Brain, DollarSign, Heart, Users, Scale, Globe, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, Phone } from "lucide-react";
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

export default function ParentsNewlyDiagnosed() {
  return (
    <>
    <SEO title="Newly Diagnosed Guide — Parents Resource Hub" description="What to do when your child is newly diagnosed with a disability — first steps, therapies, and building your support team." url="/parents/newly-diagnosed" 
        breadcrumbs={[
          { name: "Parents Resource Hub", url: "https://abilityvillage.com/parents" },
          { name: "Newly Diagnosed Guide", url: "https://abilityvillage.com/parents/newly-diagnosed" },
        ]}
      />
<HubLayout hubTitle="Your Child Was Just Diagnosed" hubTagline="First steps, building your team, understanding the diagnosis, and navigating the emotional journey" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Baby} navItems={PARENTS_NAV} rootLabel="Parents Resource Hub" rootHref="/parents">

      <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5 mb-8">
        <p className="text-amber-800 text-sm leading-relaxed"><strong>You are not alone.</strong> A diagnosis can feel overwhelming, frightening, and isolating — but it is also the beginning of understanding your child more deeply and getting them the support they need. Thousands of families have walked this path before you. This guide will help you take the right first steps.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Your First 30 Days — What to Do</h2>
        <p className="text-gray-600 mb-5">The period right after a diagnosis can feel chaotic. Here's a clear, prioritized action plan.</p>
        <div className="space-y-3">
          {[
            { step: "1", title: "Process the Diagnosis — Don't Rush", desc: "Give yourself time to absorb the news. It's normal to grieve, feel angry, or feel relieved to finally have an answer. You don't have to do everything at once. Your child is the same child they were before the diagnosis." },
            { step: "2", title: "Get a Second Opinion if You Have Doubts", desc: "For complex or unexpected diagnoses, a second opinion from a specialist is entirely appropriate. Many diagnoses — especially autism, ADHD, and learning disabilities — benefit from evaluation by multiple specialists." },
            { step: "3", title: "Request the Full Evaluation Report", desc: "Ask for a complete written copy of all evaluation reports. These documents are essential for accessing services, school accommodations, and insurance coverage. Keep them in a binder." },
            { step: "4", title: "Contact Your School District Immediately", desc: "If your child is school-age, contact the special education coordinator at your school district. You have the right to a free appropriate public education (FAPE) under IDEA. Request an IEP meeting in writing." },
            { step: "5", title: "Contact Your Insurance Company", desc: "Call your insurance company to understand what services are covered. Ask specifically about therapy (speech, OT, PT, ABA), mental health services, and any diagnosis-specific benefits." },
            { step: "6", title: "Find a Diagnosis-Specific Parent Community", desc: "Connect with other parents who have children with the same diagnosis. Facebook groups, local support groups, and organizations like the Autism Society or CHADD (ADHD) provide invaluable peer support and practical advice." },
            { step: "7", title: "Build Your Professional Team", desc: "Depending on the diagnosis, you may need a pediatrician, developmental pediatrician, neurologist, psychologist, speech therapist, occupational therapist, physical therapist, and/or behavioral therapist. Start with your pediatrician for referrals." },
            { step: "8", title: "Apply for Benefits and Services", desc: "Apply for SSI (Supplemental Security Income), Medicaid waiver programs, and your state's developmental disability services. Waitlists can be years long — apply now even if you don't need services immediately." },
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
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Understanding the Diagnosis</h2>
        <p className="text-gray-600 mb-5">A diagnosis is a label that helps access services — it doesn't define your child. Here's how to understand what the diagnosis means.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Questions to Ask the Diagnosing Professional</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["What does this diagnosis mean for my child's development?", "What are the most important interventions to start now?", "What does the research say about outcomes?", "What services should we pursue first?", "What should I tell my child's school?", "Are there any co-occurring conditions we should screen for?", "What does this mean for my child's future?", "What support groups or resources do you recommend?"].map(q => <li key={q} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{q}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">What a Diagnosis Does and Doesn't Mean</h4>
            <div className="space-y-3">
              <div>
                <div className="text-xs font-semibold text-green-700 mb-1.5">A diagnosis DOES mean:</div>
                <ul className="space-y-1 text-sm text-gray-600">
                  {["Access to services and therapies", "Legal protections at school (IEP/504)", "Insurance coverage for treatments", "A framework for understanding your child", "Connection to a community of families"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
                </ul>
              </div>
              <div>
                <div className="text-xs font-semibold text-red-700 mb-1.5">A diagnosis does NOT mean:</div>
                <ul className="space-y-1 text-sm text-gray-600">
                  {["A fixed ceiling on your child's potential", "That your child cannot have a full, meaningful life", "That you did anything wrong", "That your child's personality will change", "That the future is predetermined"].map(i => <li key={i} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />{i}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Building Your Support Team</h2>
        <p className="text-gray-600 mb-5">You will need a team of professionals, family members, and community supporters. Here's who you might need and what they do.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { role: "Developmental Pediatrician", desc: "Specializes in child development and developmental disabilities. Often the primary diagnostician and care coordinator for complex cases." },
            { role: "Speech-Language Pathologist (SLP)", desc: "Addresses communication, language, and feeding challenges. Essential for autism, Down syndrome, hearing loss, and many other conditions." },
            { role: "Occupational Therapist (OT)", desc: "Helps with sensory processing, fine motor skills, self-care, and daily living skills. Critical for autism, sensory processing disorder, and cerebral palsy." },
            { role: "Physical Therapist (PT)", desc: "Addresses gross motor skills, mobility, strength, and coordination. Important for cerebral palsy, muscular dystrophy, and other physical conditions." },
            { role: "Applied Behavior Analyst (BCBA)", desc: "Provides ABA therapy, the most evidence-based intervention for autism. Also used for other developmental and behavioral conditions." },
            { role: "Special Education Advocate", desc: "Helps parents navigate the IEP process and ensure their child receives appropriate services. Especially valuable when schools are not providing adequate support." },
            { role: "Social Worker / Case Manager", desc: "Helps families navigate the service system, apply for benefits, and connect with community resources. Often available through your state's DD agency." },
            { role: "Psychologist / Therapist", desc: "Addresses mental health, anxiety, behavior, and emotional regulation. Important for the child and often for parents too." },
            { role: "Neurologist", desc: "Addresses brain and nervous system conditions including epilepsy, TBI, and some genetic conditions. May be involved in diagnosis and ongoing management." },
          ].map(t => (
            <div key={t.role} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{t.role}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Early Intervention (Ages 0–3)</h2>
        <p className="text-gray-600 mb-5">If your child is under 3, early intervention is the most important thing you can do. Research consistently shows that early intervention produces the best outcomes.</p>
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm mb-4">
          <p className="text-sm text-gray-700 mb-4">Under the Individuals with Disabilities Education Act (IDEA) Part C, all children under 3 with developmental delays or disabilities are entitled to <strong>free early intervention services</strong>. Contact your state's early intervention program immediately.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <div className="text-xs font-semibold text-gray-700 mb-2">Services available through Early Intervention:</div>
              <ul className="space-y-1 text-sm text-gray-600">
                {["Speech-language therapy", "Occupational therapy", "Physical therapy", "Developmental therapy", "Family training and counseling", "Service coordination"].map(s => <li key={s} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{s}</li>)}
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-700 mb-2">How to access Early Intervention:</div>
              <ul className="space-y-1 text-sm text-gray-600">
                {["Call your pediatrician for a referral", "Contact your state's EI program directly", "Call 1-800-695-0285 (NICHCY) for your state's contact", "Request an evaluation — it's free", "Services begin within 45 days of referral"].map(s => <li key={s} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{s}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "NICHCY — National Center for Learning Disabilities", url: "https://understood.org", desc: "Comprehensive resources for parents of children with learning and attention issues." },
            { title: "Family Voices", url: "https://familyvoices.org", desc: "National organization supporting families of children with special health care needs." },
            { title: "Parent Training & Information Centers (PTI)", url: "https://parentcenterhub.org", desc: "Free training and information for parents of children with disabilities in every state." },
            { title: "Ability Village Conditions A-Z", url: "/conditions", desc: "Detailed guides for 120+ conditions including symptoms, treatments, financial benefits, and school rights." },
            { title: "Medical Tourism Resource Hub", url: "/medical-tourism", desc: "A planning guide for families seeking a specialty second opinion or coordinated care beyond their local area." },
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
