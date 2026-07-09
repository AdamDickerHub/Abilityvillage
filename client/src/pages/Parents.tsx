/* AbilityHub Parents & Families Page — Full Build */
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import {
  Baby, Heart, BookOpen, GraduationCap, Shield, Users,
  DollarSign, Home, Brain, ChevronRight, ExternalLink,
  CheckCircle, Globe, ArrowRight, Star, Stethoscope,
} from "lucide-react";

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
  { title: "Supplemental Security Income (SSI)", region: "🇺🇸 USA", desc: "Monthly payments for children with disabilities from low-income families. Apply at birth for children with severe disabilities — don't wait.", link: "https://ssa.gov/ssi" },
  { title: "Medicaid Waiver Programs (HCBS)", region: "🇺🇸 USA", desc: "Home and Community-Based Services waivers fund therapies, respite care, assistive technology, and supported living. Waitlists can be long — apply early.", link: "https://medicaid.gov/medicaid/home-community-based-services" },
  { title: "ABLE Accounts", region: "🇺🇸 USA", desc: "Tax-advantaged savings accounts for people with disabilities. Funds can be used for education, housing, transportation, and assistive technology without affecting SSI.", link: "https://ablenrc.org" },
  { title: "Disability Tax Credit (DTC)", region: "🇨🇦 Canada", desc: "Non-refundable tax credit for Canadians with severe and prolonged disabilities. Also unlocks the Registered Disability Savings Plan (RDSP).", link: "https://canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities" },
  { title: "Child Disability Benefit (CDB)", region: "🇨🇦 Canada", desc: "Monthly tax-free benefit for families caring for a child under 18 with a severe and prolonged disability. Part of the Canada Child Benefit.", link: "https://canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html" },
  { title: "Disability Living Allowance (DLA) for Children", region: "🇬🇧 UK", desc: "Tax-free benefit for children under 16 with care or mobility needs due to a disability. Paid to the parent or guardian.", link: "https://gov.uk/disability-living-allowance-children" },
];

const educationRights = [
  { label: "Free Appropriate Public Education (FAPE)", desc: "Every child with a disability is entitled to a free appropriate public education in the least restrictive environment." },
  { label: "Individualized Education Program (IEP)", desc: "A legally binding document outlining your child's goals, services, accommodations, and placement. You must consent before it takes effect." },
  { label: "Section 504 Plan", desc: "For children who need accommodations but don't qualify for special education — covers extended time, preferential seating, and more." },
  { label: "Prior Written Notice (PWN)", desc: "Schools must notify you in writing before changing your child's placement or services. You have the right to disagree and request mediation." },
  { label: "Independent Educational Evaluation (IEE)", desc: "If you disagree with the school's evaluation, you can request an IEE at the school's expense." },
  { label: "Transition Planning (age 16+)", desc: "IEPs must include transition goals for post-secondary education, employment, and independent living starting at age 16." },
];

const supportOrgs = [
  { name: "Parent Training & Information Centers (PTI)", region: "🇺🇸 USA", desc: "Federally funded centers in every state providing free training and information to parents of children with disabilities.", url: "https://parentcenterhub.org", tags: ["Training", "Free"] },
  { name: "Arc of the United States", region: "🇺🇸 USA", desc: "Advocacy, services, and community for people with intellectual and developmental disabilities and their families.", url: "https://thearc.org", tags: ["IDD", "National"] },
  { name: "Autism Society of America", region: "🇺🇸 USA", desc: "Education, advocacy, and community for individuals with autism and their families — local chapters nationwide.", url: "https://autismsociety.org", tags: ["Autism", "Community"] },
  { name: "Contact (UK)", region: "🇬🇧 UK", desc: "UK charity for families with disabled children — benefits advice, peer support, and family connections.", url: "https://contact.org.uk", tags: ["Families", "Benefits"] },
  { name: "Autism Canada", region: "🇨🇦 Canada", desc: "National organization supporting autistic individuals and their families with resources, research, and advocacy.", url: "https://autismcanada.org", tags: ["Autism", "National"] },
  { name: "Down Syndrome International", region: "🌍 International", desc: "Global network connecting Down syndrome organizations and families worldwide — resources in multiple languages.", url: "https://ds-int.org", tags: ["Down Syndrome", "Global"] },
];

export default function ParentsPage() {
  return (
    <PageLayout
      title="Parents & Families"
      subtitle="Guides, community, and expert resources for parents raising children with disabilities or special needs — from early intervention through adulthood."
      heroImage="/manus-storage/section-parents_c076b6d3.jpg"
      heroColor="oklch(0.72 0.15 55)"
      badge="Early Intervention · IEP · Benefits · Community"
      breadcrumb={[{ label: "Parents & Families", href: "/parents" }]}
    >
      <div className="py-16">
        <div className="container space-y-20">

          {/* EARLY STEPS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: amber }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: amber }}>Where to Start</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              First Steps After a Diagnosis
            </h2>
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
              Each condition has its own path. These guides cover diagnosis, therapies, education rights, and long-term planning for the most common conditions.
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
                Browse All 111+ Conditions <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* EDUCATION RIGHTS */}
          <section className="rounded-2xl p-8 md:p-10" style={{ backgroundColor: "oklch(0.97 0.02 55)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: amber }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: amber }}>Education Rights</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Your Child's Education Rights
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Under IDEA and Section 504, your child has legally protected rights to appropriate education. Know these rights — they are your most powerful advocacy tools.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {educationRights.map(({ label, desc }) => (
                <div key={label} className="p-5 rounded-xl bg-white border border-gray-100">
                  <div className="flex items-start gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: amber }} />
                    <div className="font-bold text-gray-900 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{label}</div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed pl-6">{desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link href="/directory?q=iep+advocate" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: amber }}>
                Find an IEP Advocate <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/advocates" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 font-semibold text-sm hover:bg-white transition-colors" style={{ borderColor: amber, color: amber }}>
                Learn More About Advocacy
              </Link>
            </div>
          </section>

          {/* FINANCIAL RESOURCES */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: teal }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: teal }}>Financial Support</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Financial Assistance for Families
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              Raising a child with a disability has real financial costs. These programs can help — but many require early applications and long waitlists.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {financialResources.map(({ title, region, desc, link }) => (
                <div key={title} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{region}</div>
                    </div>
                    <a href={link} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                      <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                    </a>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* SUPPORT ORGANIZATIONS */}
          <section>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: amber }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: amber }}>Organizations</span>
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Parent Support Organizations
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
              These organizations provide training, advocacy, peer support, and direct services to families raising children with disabilities.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {supportOrgs.map(({ name, region, desc, url, tags }) => (
                <div key={name} className="flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="font-bold text-gray-900 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{region}</div>
                    </div>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                      <ExternalLink className="h-4 w-4 text-gray-400" />
                    </a>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">{desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {tags.map(t => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ backgroundColor: "oklch(0.72 0.15 55 / 0.1)", color: amber }}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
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
          <section className="rounded-2xl p-10 md:p-14 text-center" style={{ background: "linear-gradient(135deg, oklch(0.72 0.15 55) 0%, oklch(0.62 0.15 55) 100%)" }}>
            <Baby className="h-12 w-12 text-white/80 mx-auto mb-5" />
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              You Are Not Alone in This Journey
            </h3>
            <p className="text-amber-100 text-lg mb-8 max-w-xl mx-auto">
              AbilityHub connects parents with the professionals, programs, and community they need to help their children thrive — at every stage of life.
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
  );
}
