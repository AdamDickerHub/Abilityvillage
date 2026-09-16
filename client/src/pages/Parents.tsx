/* Ability Village Parents & Families Page — Enhanced */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import AccordionList from "@/components/AccordionList";
import PrintShareBar from "@/components/PrintShareBar";
import OrgFilterBar, { OrgItem } from "@/components/OrgFilterBar";
import { AppealReadinessCta } from "@/components/AppealReadinessCta";
import {
  Baby, Heart, GraduationCap, Users,
  ChevronRight, ArrowRight, Star, Stethoscope, Brain,
} from "lucide-react";
import { DollarSign, Scale, Globe, BookOpen } from "lucide-react";
const PARENTS_HUB_COLOR = "oklch(0.55 0.15 140)";
const PARENTS_HUB_BG = "oklch(0.97 0.02 140)";
const PARENTS_HUB_SECTIONS = [
  { icon: Baby, title: "Newly Diagnosed", href: "/parents/newly-diagnosed", desc: "First steps, emotional journey, building your team, and condition-specific resources.", badge: "Start Here" },
  { icon: BookOpen, title: "School & IEP Rights", href: "/parents/school-rights", desc: "IDEA, IEP, 504 plan, your rights as a parent, and how to advocate effectively.", badge: "Know Your Rights" },
  { icon: Brain, title: "Therapy Guide", href: "/parents/therapy", desc: "ABA, OT, PT, speech therapy — what each does, how to find providers, and insurance tips.", badge: "6 Therapy Types" },
  { icon: DollarSign, title: "Financial Resources", href: "/parents/financial", desc: "SSI for children, Medicaid waivers, ABLE accounts, tax credits, and grants.", badge: "Up to $943/mo SSI" },
  { icon: Heart, title: "Emotional Support", href: "/parents/emotional", desc: "Grief, acceptance, marriage stress, mental health, and finding your community.", badge: "You Matter Too" },
  { icon: Users, title: "Sibling Support", href: "/parents/siblings", desc: "Supporting the brothers and sisters of children with disabilities.", badge: "Often Overlooked" },
  { icon: Scale, title: "Single Parents", href: "/parents/single-parents", desc: "Resources, respite, legal rights, and financial support for single parents.", badge: "You're Not Alone" },
  { icon: Globe, title: "International Resources", href: "/parents/international", desc: "UK, Canada, Australia, Costa Rica, Israel, and global parent resources.", badge: "Global Coverage" },
];
import RelatedResources from "@/components/RelatedResources";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import { GuidedStartCta } from "@/components/StartWithSituation";
import HubProductCollection from "@/components/HubProductCollection";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";


const navy = "oklch(0.22 0.06 240)";
const amber = "oklch(0.72 0.15 55)";
const teal = "oklch(0.48 0.12 192)";

const earlyStepsGuide = [
  { step: "1", title: "Get an Evaluation", desc: "Request a free developmental evaluation through your school district (ages 3+) or Early Intervention program (ages 0–3). You do not need a doctor's referral." },
  { step: "2", title: "Understand the Diagnosis", desc: "A diagnosis opens doors to services. Ask your doctor for a referral to a developmental pediatrician or neuropsychologist for a comprehensive evaluation." },
  { step: "3", title: "Connect with Other Parents", desc: "Parent support groups — both local and online — are often the most valuable resource. Other parents know the system, the best providers, and what actually works." },
  { step: "4", title: "Build Your Team", desc: "Assemble a team: pediatrician, therapists (OT, PT, SLP), educators, and a case manager. You are the team captain — advocate fiercely." },
];

const conditionGuides = [
  { name: "Autism Spectrum Disorder", href: "/conditions#autism", icon: Brain, desc: "Diagnosis, therapies, IEP strategies, school placement, and adult transition planning." },
  { name: "ADHD", href: "/conditions#adhd", icon: Brain, desc: "Medication, behavioral strategies, 504 plans, school accommodations, and executive function support." },
  { name: "Down Syndrome", href: "/conditions#down-syndrome", icon: Heart, desc: "Early intervention, medical monitoring, inclusion strategies, and adult independence programs." },
  { name: "Cerebral Palsy", href: "/conditions#cerebral-palsy", icon: Stethoscope, desc: "Therapy approaches, adaptive equipment, school inclusion, and long-term care planning." },
  { name: "Intellectual Disability", href: "/conditions#intellectual-disability", icon: GraduationCap, desc: "Functional goals, supported employment, guardianship alternatives, and community living." },
  { name: "Sensory Processing Disorder", href: "/conditions#sensory-processing", icon: Star, desc: "Sensory diets, OT strategies, school accommodations, and home environment modifications." },
];

const financialResources = [
  { label: "Supplemental Security Income (SSI)", badge: "🇺🇸 USA", desc: "Monthly payments for children with disabilities from low-income families. Apply at birth for children with severe disabilities — don't wait. Visit ssa.gov/ssi to apply online." },
  { label: "Medicaid Waiver Programs (HCBS)", badge: "🇺🇸 USA", desc: "Home and Community-Based Services waivers fund therapies, respite care, assistive technology, and supported living. Waitlists can be long — apply early. Contact your state Medicaid office." },
  { label: "ABLE Accounts", badge: "🇺🇸 USA", desc: "Tax-advantaged savings accounts for people with disabilities. Funds can be used for education, housing, transportation, and assistive technology without affecting SSI. Visit ablenrc.org." },
  { label: "Disability Tax Credit (DTC)", badge: "🇨🇦 Canada", desc: "Non-refundable tax credit for Canadians with severe and prolonged disabilities. Also unlocks the Registered Disability Savings Plan (RDSP). Apply through the CRA using Form T2201." },
  { label: "Child Disability Benefit (CDB)", badge: "🇨🇦 Canada", desc: "Monthly tax-free benefit for families caring for a child under 18 with a severe and prolonged disability. Part of the Canada Child Benefit — apply through the CRA." },
  { label: "Disability Living Allowance (DLA) for Children", badge: "🇬🇧 UK", desc: "Tax-free benefit for children under 16 with care or mobility needs due to a disability. Paid to the parent or guardian. Apply at gov.uk/disability-living-allowance-children." },
];

const educationRights = [
  { label: "Free Appropriate Public Education (FAPE)", desc: "Every child with a disability is entitled to a free appropriate public education in the least restrictive environment. This is guaranteed under IDEA for ages 3–21." },
  { label: "Individualized Education Program (IEP)", desc: "A legally binding document outlining your child's goals, services, accommodations, and placement. You must consent before it takes effect. You can request changes at any time." },
  { label: "Section 504 Plan", desc: "For children who need accommodations but don't qualify for special education — covers extended time, preferential seating, reduced homework loads, and more. No diagnosis required for 504." },
  { label: "Prior Written Notice (PWN)", desc: "Schools must notify you in writing before changing your child's placement or services. You have the right to disagree and request mediation or due process within 30 days." },
  { label: "Independent Educational Evaluation (IEE)", desc: "If you disagree with the school's evaluation, you can request an IEE at the school's expense. The school must either fund the IEE or file for due process." },
  { label: "Transition Planning (age 16+)", desc: "IEPs must include transition goals for post-secondary education, employment, and independent living starting at age 16. This is a legally required component of the IEP." },
];

const supportOrgs: OrgItem[] = [
  { name: "Parent Training & Information Centers (PTI)", region: "🇺🇸 USA", desc: "Federally funded centers in every state providing free training and information to parents of children with disabilities.", url: "https://parentcenterhub.org", tags: ["Training", "Free"] },
  { name: "Arc of the United States", region: "🇺🇸 USA — DC", desc: "Advocacy, services, and community for people with intellectual and developmental disabilities and their families.", url: "https://thearc.org", tags: ["IDD", "National"] },
  { name: "Autism Society of America", region: "🇺🇸 USA — Maryland", desc: "Education, advocacy, and community for individuals with autism and their families — local chapters nationwide.", url: "https://autismsociety.org", tags: ["Autism", "Community"] },
  { name: "Contact (UK)", region: "🇬🇧 UK", desc: "UK charity for families with disabled children — benefits advice, peer support, and family connections.", url: "https://contact.org.uk", tags: ["Families", "Benefits"] },
  { name: "Autism Canada", region: "🇨🇦 Canada", desc: "National organization supporting autistic individuals and their families with resources, research, and advocacy.", url: "https://autismcanada.org", tags: ["Autism", "National"] },
  { name: "Down Syndrome International", region: "🌍 International", desc: "Global network connecting Down syndrome organizations and families worldwide — resources in multiple languages.", url: "https://ds-int.org", tags: ["Down Syndrome", "Global"] },
];

export default function ParentsPage() {
  return (
    <>
      <SEO
        title="Parents Resource Hub — Ability Village"
        description="Guides for parents raising children with disabilities — newly diagnosed, school rights, therapy, financial assistance, and emotional support."
        url="/parents"
        keywords="parents special needs child, disability parenting guide, IEP parents, autism parenting resources"

        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is an IEP and how do I get one for my child?", "acceptedAnswer": { "@type": "Answer", "text": "An IEP (Individualized Education Program) is a legally binding plan for children with disabilities in public schools. Request an evaluation in writing from your school district. If your child qualifies, the school must develop an IEP within 60 days. You are an equal member of the IEP team." } },
            { "@type": "Question", "name": "What financial assistance is available for parents of children with disabilities?", "acceptedAnswer": { "@type": "Answer", "text": "Families may qualify for SSI (Supplemental Security Income) for children, Medicaid waiver programs, ABLE accounts for tax-free savings, state disability grants, and the Child and Dependent Care Tax Credit. Contact your state's developmental disability agency to find local programs." } },
            { "@type": "Question", "name": "What is the ABLE Act and how does it help families?", "acceptedAnswer": { "@type": "Answer", "text": "The ABLE Act allows people with disabilities (onset before age 26) to open tax-advantaged savings accounts without losing SSI or Medicaid eligibility. Families can contribute up to $18,000 per year. Funds can be used for education, housing, transportation, and assistive technology." } },
            { "@type": "Question", "name": "How do I find a therapist or specialist for my child with a disability?", "acceptedAnswer": { "@type": "Answer", "text": "Search the Ability Village directory by condition and location. Ask your pediatrician for referrals, contact your state's early intervention program (for ages 0-3), or reach out to condition-specific organizations like the Autism Society or CHADD for ADHD." } },
            { "@type": "Question", "name": "What rights do parents have at IEP meetings?", "acceptedAnswer": { "@type": "Answer", "text": "You have the right to participate as an equal team member, bring an advocate or attorney, request an independent evaluation, disagree with the IEP without losing services, and file a complaint with your state education agency if the school violates IDEA." } }
          ]
        }}
      />
    <PageLayout section="community"
      title="Parents Resource Hub"
      subtitle="Guides, community, and expert resources for parents raising children with disabilities or special needs — from early intervention through adulthood."
      heroImage="/manus-storage/section-parents_c076b6d3.jpg"
      heroColor="oklch(0.72 0.15 55)"
      badge="Early Intervention · IEP · Benefits · Community"
      hubTableOfContents={[
        { label: "Parent guides", href: "#parents-guides" },
        { label: "Family plan", href: "#family-plan" },
        { label: "Early steps", href: "#early-steps" },
        { label: "School rights", href: "#school-rights" },
        { label: "Financial help", href: "#financial-help" },
        { label: "Support organizations", href: "#parent-support" },
      ]}
      breadcrumb={[{ label: "Parents Resource Hub", href: "/parents" }]}
    >
        <div className="py-16">
	        <div className="container space-y-20">
	          <GuidedStartCta audience="parents" message="Use a guided starting path for a new diagnosis, school supports, benefits, caregiving, future planning, or finding support near you." />
	          <section className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6 md:p-8">
	            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
	              <div>
	                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">For family caregivers</p>
	                <h2 className="mt-2 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Plan a little more breathing room.</h2>
	                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">Use a private, printable worksheet to name what is heavy, think through respite support, and choose manageable next steps.</p>
	              </div>
	              <Link href="/tools/caregiver-respite-planner" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">Open the Caregiver Plan <ArrowRight className="ml-2 h-4 w-4" /></Link>
	            </div>
	          </section>
	          <HubLocalDiscovery hubName="Parents and Families" directoryQuery="pediatric disability support" description="Find family support, therapies, school advocacy, and disability resources near you." />
	            <AppealReadinessCta />
            <HubProductCollection title="Books and practical resources" description="Explore general education, organization, and sensory-support resources alongside the free guides and planning tools in this hub." queries={[{ label: "IEP and school planning", query: "special education IEP planning workbooks parents", note: "General workbooks and organizers for preparing school conversations." }, { label: "Sensory and calming items", query: "sensory regulation calming aids special needs children", note: "Practical items to explore with your child’s needs and preferences in mind." }, { label: "Parent resilience books", query: "caregiver support resilience self care books parents", note: "General reading for parent and caregiver wellbeing." }]} />
            <section className="rounded-3xl border border-teal-200 bg-teal-50 p-6 md:p-7">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-teal-800">Puberty & body changes</p>
                  <h2 className="mt-2 text-2xl font-bold text-teal-950" style={{ fontFamily: "'Playfair Display', serif" }}>Support your child through body changes with dignity and practical preparation.</h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-teal-900">Find plain-language planning steps for communication, consent, privacy, personal care, and when to involve a qualified clinician.</p>
                </div>
                <Link href="/guides/puberty-support" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800">Open the Puberty Support Guide <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </section>
            <section id="parents-guides" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 rounded-full" style={{ backgroundColor: PARENTS_HUB_COLOR }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: PARENTS_HUB_COLOR }}>Parents Resource Hub — Deep Dive Guides</span>
              </div>
              <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>Explore Every Parents Topic</h2>
              <p className="text-gray-600 mb-6 max-w-2xl">Each section is a comprehensive guide built for parents raising children with disabilities — from the day of diagnosis through adulthood.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PARENTS_HUB_SECTIONS.map(section => {
                  const Icon = section.icon;
                  return (
                    <Link key={section.href} href={section.href} className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 flex flex-col">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: PARENTS_HUB_BG }}><Icon className="h-5 w-5" style={{ color: PARENTS_HUB_COLOR }} /></div>
                        <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ backgroundColor: PARENTS_HUB_BG, color: PARENTS_HUB_COLOR }}>{section.badge}</span>
                      </div>
                      <h3 className="font-bold text-gray-900 mb-1 text-sm">{section.title}</h3>
                      <p className="text-xs text-gray-600 leading-relaxed flex-1 mb-3">{section.desc}</p>
                      <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: PARENTS_HUB_COLOR }}>Read Guide <ChevronRight className="h-3.5 w-3.5" /></div>
                    </Link>
                  );
                })}
              </div>
            </section>

            <section id="family-plan" className="scroll-mt-28 rounded-3xl border p-7 md:p-8" style={{ borderColor: "oklch(0.72 0.15 55 / 0.45)", backgroundColor: "oklch(0.98 0.04 80)" }}>
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: amber }}>Free private planning tool</p>
                  <h2 className="mt-2 text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>Build a plan around what matters most right now.</h2>
                  <p className="mt-2 max-w-2xl text-gray-600">Choose from 50 practical family goals across education, health, benefits, advocacy, independence, caregiver wellbeing, and long-term planning. Your selections save only on your device.</p>
                </div>
                <Link href="/parents/top-50-goals" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white" style={{ backgroundColor: amber }}>
                  Open Top 50 Family Goals <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </section>

          {/* EARLY STEPS — with PrintShareBar */}
          <section id="early-steps" className="scroll-mt-28">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: amber }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: amber }}>Where to Start</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
              <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
                First Steps After a Diagnosis
              </h2>
              <PrintShareBar title="First Steps After a Diagnosis" accentColor={amber} />
            </div>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              A diagnosis can feel overwhelming. These four steps will help you move from shock to action — and connect your child with the support they need.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {earlyStepsGuide.map(({ step, title, desc }) => (
                <div key={step} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm mb-4" style={{ backgroundColor: amber }}>{step}</div>
                  <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CONDITION GUIDES */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Condition Guides</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Guides by Condition
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Each condition has its own path. These guides cover diagnosis, therapies, education rights, and long-term planning.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {conditionGuides.map(({ name, href, icon: Icon, desc }) => (
                <Link key={name} href={href} className="group flex gap-4 p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md hover:border-[oklch(0.48_0.12_192)] transition-all duration-200">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
                    <Icon className="h-5 w-5" style={{ color: teal }} />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</div>
                    <p className="text-sm text-gray-600 leading-relaxed mt-1">{desc}</p>
                    <div className="flex items-center gap-1 mt-3 text-xs font-semibold" style={{ color: teal }}>
                      Read guide <ChevronRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/conditions" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: teal }}>
                Browse All 120+ Conditions <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* EDUCATION RIGHTS — ACCORDION */}
          <section id="school-rights" className="scroll-mt-28 rounded-2xl p-8 md:p-10" style={{ backgroundColor: "oklch(0.97 0.02 55)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: amber }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: amber }}>Education Rights</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Your Child's Education Rights
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              Under IDEA and Section 504, your child has legally protected rights to appropriate education. Tap any right to expand its details.
            </p>
            <AccordionList items={educationRights} accentColor={amber} showCheck={true} />
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link href="/directory?q=iep+advocate" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: amber }}>
                Find an IEP Advocate <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/advocates" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 font-semibold text-sm hover:bg-white transition-colors" style={{ borderColor: amber, color: amber }}>
                Learn More About Advocacy
              </Link>
            </div>
          </section>

          {/* FINANCIAL RESOURCES — ACCORDION */}
          <section id="financial-help" className="scroll-mt-28">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Financial Support</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Financial Assistance for Families
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              Raising a child with a disability has real financial costs. Tap any program to learn more — many require early applications and long waitlists.
            </p>
            <AccordionList items={financialResources} accentColor={teal} showCheck={false} />
          </section>

                    <RelatedResources
            currentPage="parents"
            topicTags={["parents", "family", "children", "iep", "education", "diagnosis", "financial"]}
            accentColor="oklch(0.48 0.12 192)"
          />
          {/* SUPPORT ORGANIZATIONS — OrgFilterBar */}
          <section id="parent-support" className="scroll-mt-28">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: amber }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: amber }}>Organizations</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Parent Support Organizations
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-2xl">
              These organizations provide training, advocacy, peer support, and direct services to families raising children with disabilities.
            </p>
            <OrgFilterBar orgs={supportOrgs} accentColor={amber} />
          </section>

          {/* DIRECTORY LINKS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Find Local Help</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Find Support Near You
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Pediatric Therapists", href: "/directory?q=pediatric+therapist", icon: Stethoscope },
                { label: "Early Intervention Programs", href: "/directory?q=early+intervention", icon: Baby },
                { label: "Special Education Advocates", href: "/directory?q=special+education+advocate", icon: GraduationCap },
                { label: "Parent Support Groups", href: "/directory?q=parent+support+group", icon: Users },
              ].map(({ label, href, icon: Icon }) => (
                <Link key={label} href={href} className="group flex items-center gap-3 p-5 rounded-xl border-2 border-gray-100 hover:border-[oklch(0.72_0.15_55)] bg-white hover:bg-[oklch(0.97_0.02_55)] transition-all duration-200">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.72 0.15 55 / 0.1)" }}>
                    <Icon className="h-4 w-4" style={{ color: amber }} />
                  </div>
                  <span className="font-semibold text-sm text-gray-800 group-hover:text-[oklch(0.72_0.15_55)] transition-colors">{label}</span>
                  <ChevronRight className="h-4 w-4 ml-auto text-gray-400 group-hover:text-[oklch(0.72_0.15_55)] transition-colors" />
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          {/* Resource Pack CTA */}
          <div className="rounded-2xl border border-green-100 bg-green-50 p-6 mb-8 flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Parents Resource Pack</h3>
              <p className="text-sm text-gray-600">A printable one-page summary of SSI, Medicaid waivers, ABLE accounts, IEP rights, and key contacts. Take it to your first attorney or specialist meeting.</p>
            </div>
            <Link href="/parents/resource-pack" className="shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-md" style={{ backgroundColor: "oklch(0.55 0.15 140)" }}>
              <span>View Resource Pack →</span>
            </Link>
          </div>

          
          <PeopleAlsoAsk
            accentColor="oklch(0.72 0.15 55)"
            items={[
              { question: "What is an IEP and how do I get one for my child?", answer: "An IEP (Individualized Education Program) is a legally binding plan for children with disabilities in public schools. Request an evaluation in writing from your school district. If your child qualifies, the school must develop an IEP within 60 days. You are an equal member of the IEP team." },
              { question: "What financial assistance is available for parents of children with disabilities?", answer: "Families may qualify for SSI (Supplemental Security Income) for children, Medicaid waiver programs, ABLE accounts for tax-free savings, state disability grants, and the Child and Dependent Care Tax Credit. Contact your state's developmental disability agency to find local programs." },
              { question: "What is the ABLE Act and how does it help families?", answer: "The ABLE Act allows people with disabilities (onset before age 26) to open tax-advantaged savings accounts without losing SSI or Medicaid eligibility. Families can contribute up to $18,000 per year. Funds can be used for education, housing, transportation, and assistive technology." },
              { question: "How do I find a therapist or specialist for my child with a disability?", answer: "Search the Ability Village directory by condition and location. Ask your pediatrician for referrals, contact your state's early intervention program (for ages 0–3), or reach out to condition-specific organizations like the Autism Society or CHADD for ADHD." },
              { question: "What rights do parents have at IEP meetings?", answer: "You have the right to participate as an equal team member, bring an advocate or attorney, request an independent evaluation, disagree with the IEP without losing services, and file a complaint with your state education agency if the school violates IDEA." },
            ]}
          />
          <section className="rounded-2xl p-10 md:p-14 text-center" style={{ background: "linear-gradient(135deg, oklch(0.72 0.15 55) 0%, oklch(0.62 0.15 55) 100%)" }}>
            <Baby className="h-12 w-12 text-white/80 mx-auto mb-5" />
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              You Are Not Alone in This Journey
            </h3>
            <p className="text-amber-100 text-lg mb-8 max-w-xl mx-auto">
              Ability Village connects parents with the professionals, programs, and community they need to help their children thrive — at every stage of life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/directory?q=pediatric+disability" className="px-8 py-4 rounded-xl text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg" style={{ backgroundColor: teal }}>
                Find Professionals
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                Contact Our Team
              </Link>
            </div>
          </section>

        </div>
      </div>
    </PageLayout>
    </>
  );
}
