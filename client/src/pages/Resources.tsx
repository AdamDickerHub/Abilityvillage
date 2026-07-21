/* AbilityHub Resources Page
 * 6 fully-populated sections replacing skeleton placeholders:
 * 1. Guides & Playbooks (age-based + topic-based)
 * 2. Financial Benefits & Grants (9 real programs)
 * 3. Legal Rights & Laws (5 key laws + free resources)
 * 4. Spelling Communication (S2C, RPM, AAC)
 * 5. Support Groups & Organizations (8 national orgs)
 * 6. Printable Resources (6 downloadable guides)
 */
import { useState } from "react";
import { Link } from "wouter";
import PageLayout from "@/components/PageLayout";
import {
  BookOpen, DollarSign, Scale, MessageSquare, Users, Printer,
  ArrowRight, ExternalLink, ChevronDown, ChevronUp, CheckCircle,
  Baby, GraduationCap, Briefcase, Heart, Shield, Star, Globe,
  FileText, Download, AlertCircle, Info,
} from "lucide-react";

const teal = "oklch(0.48 0.12 192)";
const navy = "oklch(0.22 0.06 240)";
const orange = "oklch(0.72 0.15 55)";

// ── Section 1: Guides & Playbooks ──────────────────────────────────────────
const agePlaybooks = [
  { age: "0 – 3", title: "Early Intervention Playbook", desc: "Navigate Early Intervention services, IFSP development, and the critical first three years of brain development. Includes warning signs, therapy types, and the transition to preschool IEP.", href: "https://specialneeds.help/playbook-0-3", icon: Baby, color: "oklch(0.65 0.15 10)", badge: "IDEA Part C" },
  { age: "4 – 17", title: "School-Age Playbook", desc: "IEP rights, 504 plans, special education law, transition planning, and how to advocate effectively at every grade level from elementary through high school.", href: "https://specialneeds.help/playbook-4-17", icon: GraduationCap, color: "oklch(0.55 0.15 260)", badge: "IDEA Part B" },
  { age: "18 – 21", title: "Transition to Adulthood", desc: "Supported decision-making vs. guardianship, post-secondary education options, vocational rehabilitation, and navigating the shift from school-based to adult services.", href: "https://specialneeds.help/playbook-over-18", icon: Briefcase, color: teal, badge: "Adult Services" },
  { age: "21+", title: "Adult Independence Playbook", desc: "SSI/SSDI benefits, Medicaid waiver programs, supported employment, housing options, ABLE accounts, and community integration resources for adults with disabilities.", href: "https://specialneeds.help/playbook-over-21", icon: Star, color: "oklch(0.55 0.15 140)", badge: "Benefits & Housing" },
  { age: "55+", title: "Aging with a Disability", desc: "Medicare, Medicaid, aging-in-place modifications, caregiver planning, long-term care options, and resources for older adults with lifelong or acquired disabilities.", href: "https://specialneeds.help/playbook-over-55", icon: Heart, color: orange, badge: "Medicare · Aging" },
  { age: "College", title: "College Readiness Playbook", desc: "Disability services offices, academic accommodations, ADA vs. IDEA in higher education, self-advocacy skills, and choosing the right college program.", href: "https://specialneeds.help/playbook-college", icon: GraduationCap, color: "oklch(0.60 0.15 30)", badge: "Higher Education" },
];

const topicGuides = [
  { title: "IEP Guide", desc: "Complete guide to Individualized Education Programs — SMART goals, 504 vs. IEP comparison, your rights at every meeting, and when to hire an advocate.", href: "https://specialneeds.help/iep", icon: FileText, tags: ["Education", "Legal"] },
  { title: "Crisis Playbook", desc: "Step-by-step guide for families navigating a disability-related crisis — hospitalization, school refusal, behavioral escalation, and emergency planning.", href: "https://specialneeds.help/crisis-playbook", icon: AlertCircle, tags: ["Crisis", "Safety"] },
  { title: "Caregivers Playbook", desc: "Comprehensive guide for family and professional caregivers — respite care, self-care strategies, legal rights, financial assistance, and avoiding burnout.", href: "https://specialneeds.help/caregivers-playbook", icon: Heart, tags: ["Caregiving", "Self-Care"] },
  { title: "Top 50 Parent Goals", desc: "Practical, actionable goals for parents of children with special needs — from securing the right IEP to building a support network and planning for adulthood.", href: "https://specialneeds.help/top-50-goals", icon: CheckCircle, tags: ["Parents", "Planning"] },
  { title: "Career Readiness Playbook", desc: "Job search strategies, disclosure decisions, workplace accommodations, vocational rehabilitation, and supported employment programs for adults with disabilities.", href: "https://specialneeds.help/playbook-career", icon: Briefcase, tags: ["Employment", "Adults"] },
  { title: "Military Readiness Playbook", desc: "Resources for service members with disabilities, veterans transitioning to civilian life, VA benefits navigation, and military family support programs.", href: "https://specialneeds.help/playbook-military", icon: Shield, tags: ["Veterans", "Military"] },
];

// ── Section 2: Financial Benefits ─────────────────────────────────────────
const financialBenefits = [
  { name: "Supplemental Security Income (SSI)", type: "Federal", amount: "Up to $943/month (individuals) · $1,415/month (couples) — 2025 rates", desc: "Monthly cash assistance for individuals with disabilities who have limited income and resources. Children and adults with qualifying disabilities are eligible. New York adds a state supplement of up to $87/month.", url: "https://www.ssa.gov/benefits/ssi/", country: "🇺🇸 USA" },
  { name: "Social Security Disability Insurance (SSDI)", type: "Federal", amount: "Average $1,537/month (2025) — varies by work history", desc: "Monthly benefits for adults who have worked and paid Social Security taxes but can no longer work due to a significant disability. Adult children disabled before age 22 may qualify on a parent's record.", url: "https://www.ssa.gov/benefits/disability/", country: "🇺🇸 USA" },
  { name: "ABLE Account (Achieving a Better Life Experience)", type: "Federal", amount: "Save up to $18,000/year tax-free without losing SSI/Medicaid", desc: "Tax-advantaged savings accounts for individuals with disabilities. Funds can be used for disability-related expenses including education, housing, and transportation. Disability must have onset before age 46.", url: "https://www.ablenrc.org/", country: "🇺🇸 USA" },
  { name: "Autism Care Today (ACT) Grant", type: "Nonprofit Grant", amount: "Up to $5,000 per family", desc: "Grants for families impacted by autism, covering therapy, equipment, and other autism-related expenses not covered by insurance. Application opens annually (typically September–October).", url: "https://www.act-today.org/apply-for-grant/", country: "🇺🇸 USA" },
  { name: "Disability Living Allowance / Personal Independence Payment (PIP)", type: "Government Benefit", amount: "Up to £184.30/week (PIP enhanced rate, 2025)", desc: "UK government payments to help with extra living costs if you have a long-term physical or mental health condition or disability. DLA for children under 16; PIP for adults 16–64.", url: "https://www.gov.uk/pip", country: "🇬🇧 UK" },
  { name: "Canada Disability Benefit (CDB)", type: "Federal", amount: "Up to $2,400/year (2025 federal rate)", desc: "New federal benefit for working-age Canadians with disabilities. Supplements provincial disability programs. Administered through the Canada Revenue Agency.", url: "https://www.canada.ca/en/employment-social-development/programs/canada-disability-benefit.html", country: "🇨🇦 Canada" },
  { name: "Muscular Dystrophy Association (MDA) Financial Assistance", type: "Nonprofit", amount: "Equipment repair, insurance access, mobility device support", desc: "MDA provides repair and assistance for durable medical equipment, help with insurance access, and support for mobility devices for individuals with muscular dystrophy or related neuromuscular diseases.", url: "https://www.mda.org/care/financial-assistance", country: "🌍 International" },
  { name: "Epilepsy Foundation Financial Assistance", type: "Nonprofit", amount: "Emergency grants for seizure medication and treatment costs", desc: "Provides grants for seizure medication, emergency assistance, and links to programs that help cover the cost of epilepsy treatment and care. Some programs are income-based.", url: "https://www.epilepsy.com/tools-resources/role-of-financial-assistance", country: "🌍 International" },
  { name: "United Cerebral Palsy (UCP) Grants", type: "Nonprofit", amount: "Assistive technology, home modifications, adaptive equipment", desc: "UCP provides funding for assistive technology, home modifications, and adaptive equipment for individuals with cerebral palsy and related disabilities. Varies by local UCP affiliate.", url: "https://www.ucp.org/", country: "🌍 International" },
];

// ── Section 3: Legal Rights ────────────────────────────────────────────────
const legalLaws = [
  { name: "Americans with Disabilities Act (ADA)", country: "🇺🇸 USA · 1990/2008", summary: "Comprehensive civil rights law prohibiting discrimination in employment (Title I), public services (Title II), public accommodations (Title III), and telecommunications. Requires reasonable accommodations.", url: "https://www.ada.gov/", keyPoints: ["Employment protections (Title I)", "Accessible public spaces (Title II)", "Reasonable accommodations required", "Covers physical and mental disabilities"] },
  { name: "Individuals with Disabilities Education Act (IDEA)", country: "🇺🇸 USA · 1975/2004", summary: "Guarantees children with disabilities a free appropriate public education (FAPE) in the least restrictive environment, with an Individualized Education Program (IEP). Covers ages 3–21.", url: "https://sites.ed.gov/idea/", keyPoints: ["Free appropriate public education (FAPE)", "IEP required for eligible children", "Least Restrictive Environment (LRE)", "Due process rights for parents"] },
  { name: "Accessibility for Ontarians with Disabilities Act (AODA)", country: "🇨🇦 Canada · 2005", summary: "Ontario law requiring organizations to identify, remove, and prevent barriers for people with disabilities across customer service, employment, and public spaces. Full compliance required by 2025.", url: "https://www.ontario.ca/laws/statute/05a11", keyPoints: ["Customer service standards", "Employment accessibility", "Information and communications", "Transportation and built environment"] },
  { name: "Equality Act 2010", country: "🇬🇧 UK · 2010", summary: "UK law protecting people with disabilities from discrimination in employment, education, housing, and services. Requires reasonable adjustments by employers and service providers. Disability is one of 9 protected characteristics.", url: "https://www.legislation.gov.uk/ukpga/2010/15/contents", keyPoints: ["Reasonable adjustments duty", "Direct and indirect discrimination", "Harassment and victimisation", "Applies to employment, education, services"] },
  { name: "UN Convention on the Rights of Persons with Disabilities (CRPD)", country: "🌍 International · 2006", summary: "International human rights treaty ratified by 185+ countries, establishing the rights of people with disabilities and obligations of signatory states. Covers education, employment, health, and political participation.", url: "https://www.un.org/development/desa/disabilities/convention-on-the-rights-of-persons-with-disabilities.html", keyPoints: ["Ratified by 185+ countries", "Education, employment, health rights", "Political participation", "Accessibility standards"] },
];

const legalResources = [
  { name: "Wrightslaw — Special Education Law", url: "https://www.wrightslaw.com/", desc: "Trusted resource for parents on special education law, IEP rights, and how to advocate effectively." },
  { name: "PACER Center — Parent Advocacy", url: "https://www.pacer.org/", desc: "National parent training and information center helping families of children with disabilities navigate IEPs and the law." },
  { name: "Disability Rights Advocates (DRA)", url: "https://dralegal.org/", desc: "National nonprofit law firm fighting for the rights of people with all types of disabilities through impact litigation." },
  { name: "National Disability Rights Network (NDRN)", url: "https://ndrn.org/", desc: "Largest voluntary membership organization of disability rights agencies in the US — P&A systems in every state." },
  { name: "Disability Rights UK", url: "https://disabilityrightsuk.org/", desc: "UK's leading disability charity run by and for disabled people — policy, legal rights, and individual advocacy support." },
  { name: "ARCH Disability Law Centre (Canada)", url: "https://archdisabilitylaw.ca/", desc: "Ontario-based legal clinic providing legal services, advocacy, and education to people with disabilities." },
];

// ── Section 4: Spelling Communication ─────────────────────────────────────
const spellingMethods = [
  { name: "Spelling to Communicate (S2C)", abbr: "S2C", desc: "A method using a letterboard to support nonspeaking or minimally speaking individuals in communicating through spelling. Developed by Elizabeth Vosseller, S2C focuses on building motor skills to access the letterboard reliably.", url: "https://i-asc.org/", org: "I-ASC (International Association for Spelling as Communication)", color: "oklch(0.55 0.15 260)" },
  { name: "Rapid Prompting Method (RPM)", abbr: "RPM", desc: "Developed by Soma Mukhopadhyay, RPM uses a stencil board or letterboard with rapid prompting to teach academic subjects and enable communication for nonspeaking individuals, particularly those with autism.", url: "https://halo-soma.org/", org: "HALO (Helping Autism through Learning and Outreach)", color: "oklch(0.60 0.15 30)" },
  { name: "Augmentative & Alternative Communication (AAC)", abbr: "AAC", desc: "A broad category of communication methods for individuals who cannot rely on speech alone — including letterboards, speech-generating devices, PECS, and apps like Proloquo2Go and TouchChat.", url: "https://www.asha.org/public/speech/disorders/aac/", org: "American Speech-Language-Hearing Association (ASHA)", color: teal },
];

const spellingOrgs = [
  { name: "I-ASC (International Association for Spelling as Communication)", url: "https://i-asc.org/", desc: "Professional organization for S2C practitioners. Find certified practitioners, training resources, and research." },
  { name: "HALO (Helping Autism through Learning and Outreach)", url: "https://halo-soma.org/", desc: "Soma Mukhopadhyay's organization offering RPM training and resources for families and practitioners." },
  { name: "Spellers Foundation", url: "https://spellersfoundation.org/", desc: "Nonprofit supporting spellers and their families through community, advocacy, and access to practitioners." },
  { name: "Autistic Self Advocacy Network (ASAN)", url: "https://autisticadvocacy.org/", desc: "Run by and for autistic people — policy advocacy, resources, and community for nonspeaking and minimally speaking individuals." },
  { name: "Communication First", url: "https://communicationfirst.org/", desc: "Disability rights organization focused on the rights of people who rely on AAC and alternative communication methods." },
];

// ── Section 5: Support Groups ──────────────────────────────────────────────
const supportGroups = [
  { name: "Autism Society of America", focus: "Autism Spectrum Disorder", url: "https://autismsociety.org/", desc: "Nation's largest grassroots autism organization — local chapters, family support, and advocacy across all 50 states.", country: "🇺🇸 USA", members: "200+ chapters" },
  { name: "CHADD (Children and Adults with ADHD)", focus: "ADHD", url: "https://chadd.org/", desc: "Leading nonprofit providing education, advocacy, and support for individuals with ADHD and their families. Local chapters and online community.", country: "🇺🇸 USA", members: "12,000+ members" },
  { name: "National Down Syndrome Society (NDSS)", focus: "Down Syndrome", url: "https://www.ndss.org/", desc: "Advocacy, resources, and community for individuals with Down syndrome and their families. Policy work, health guides, and local affiliate network.", country: "🇺🇸 USA", members: "375+ affiliates" },
  { name: "National Alliance on Mental Illness (NAMI)", focus: "Mental Health & Behavioral", url: "https://nami.org/", desc: "America's largest grassroots mental health organization. Free education programs, peer support groups, and helpline (1-800-950-NAMI).", country: "🇺🇸 USA", members: "600+ affiliates" },
  { name: "Family Voices", focus: "All Disabilities — Family-Led", url: "https://familyvoices.org/", desc: "National family-led organization promoting quality healthcare for children and youth with special health care needs. State-based Family-to-Family Health Information Centers.", country: "🇺🇸 USA", members: "50 state orgs" },
  { name: "Parent to Parent USA", focus: "All Disabilities — Parent Support", url: "https://www.p2pusa.org/", desc: "Connects parents of children with disabilities to trained support parents who have 'been there.' Emotional and informational support through one-on-one matching.", country: "🇺🇸 USA", members: "45+ state programs" },
  { name: "Contact (UK)", focus: "All Disabilities — UK Families", url: "https://contact.org.uk/", desc: "UK charity for families with disabled children — helpline, local groups, benefits advice, and connecting families with similar conditions.", country: "🇬🇧 UK", members: "Helpline: 0808 808 3555" },
  { name: "Autism Canada", focus: "Autism — Canada", url: "https://autismcanada.org/", desc: "National organization supporting autistic individuals and their families across Canada — resources, research, and provincial connections.", country: "🇨🇦 Canada", members: "National network" },
];

// ── Section 6: Printable Resources ────────────────────────────────────────
const printableResources = [
  { title: "IEP Meeting Checklist", desc: "A 2-page checklist covering what to bring, what to ask, and what to review before signing any IEP document. Includes a section for noting agreed services and follow-up actions.", icon: CheckCircle, color: "oklch(0.55 0.15 260)", tags: ["Education", "IEP", "Parents"], href: "https://www.parentcenterhub.org/iep/" },
  { title: "Medication & Treatment Log", desc: "Daily log for tracking medications, dosages, side effects, and therapy appointments. Designed for families managing complex medical and therapeutic schedules.", icon: FileText, color: teal, tags: ["Medical", "Daily Living"], href: "https://www.autismspeaks.org/tool-kit/family-services-guide" },
  { title: "Emergency Information Card", desc: "Wallet-sized emergency card template with space for diagnosis, medications, allergies, communication needs, and emergency contacts. Print and laminate for your child's backpack.", icon: AlertCircle, color: "oklch(0.65 0.15 10)", tags: ["Safety", "Emergency"], href: "https://www.autismspeaks.org/tool-kit/family-services-guide" },
  { title: "Developmental Milestone Chart", desc: "CDC-based milestone chart for ages 2 months through 5 years covering social, language, cognitive, and movement milestones. Use to track progress and identify areas for evaluation.", icon: Baby, color: orange, tags: ["Development", "Ages 0–5"], href: "https://www.cdc.gov/ncbddd/actearly/milestones/index.html" },
  { title: "Disability Rights Quick Reference Card", desc: "One-page summary of key rights under ADA, IDEA, Section 504, and the Equality Act (UK). Includes hotline numbers and how to file a complaint in the USA, Canada, and UK.", icon: Scale, color: "oklch(0.55 0.15 140)", tags: ["Legal", "Rights"], href: "https://www.ada.gov/" },
  { title: "Benefits & Programs Checklist", desc: "Checklist of federal and state/provincial benefit programs to apply for — SSI, SSDI, Medicaid waivers, ABLE accounts, DLA/PIP (UK), and Canada Disability Benefit. Includes application links.", icon: DollarSign, color: "oklch(0.60 0.15 30)", tags: ["Benefits", "Financial"], href: "https://www.ssa.gov/benefits/disability/" },
];

// ── Section nav ────────────────────────────────────────────────────────────
const sections = [
  { id: "guides", label: "Guides & Playbooks", icon: BookOpen },
  { id: "financial", label: "Financial Benefits", icon: DollarSign },
  { id: "legal", label: "Legal Rights", icon: Scale },
  { id: "spelling", label: "Spelling Communication", icon: MessageSquare },
  { id: "support", label: "Support Groups", icon: Users },
  { id: "printable", label: "Printable Resources", icon: Printer },
];

export default function ResourcesPage() {
  const [activeSection, setActiveSection] = useState("guides");
  const [benefitsFilter, setBenefitsFilter] = useState("All");
  const [expandedLaw, setExpandedLaw] = useState<string | null>(null);

  const benefitCountries = ["All", "🇺🇸 USA", "🇬🇧 UK", "🇨🇦 Canada", "🌍 International"];
  const filteredBenefits = benefitsFilter === "All"
    ? financialBenefits
    : financialBenefits.filter(b => b.country === benefitsFilter);

  return (
    <PageLayout
      title="Resources & Guides"
      subtitle="Comprehensive guides, financial benefits, legal rights, spelling communication resources, support groups, and printable materials for the disability and special needs community."
      heroImage="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=80"
      heroColor={teal}
      badge="Guides · Benefits · Legal · Support"
      breadcrumb={[{ label: "Resources", href: "/resources" }]}
    >
      {/* ── Sticky section nav ── */}
      <div className="sticky top-[88px] z-30 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="container">
          <div className="flex gap-1 overflow-x-auto py-3" style={{ scrollbarWidth: "none" }}>
            {sections.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => {
                  setActiveSection(id);
                  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all flex-shrink-0"
                style={activeSection === id
                  ? { backgroundColor: teal, color: "white" }
                  : { color: "#4b5563" }
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="container space-y-24">

          {/* ══ SECTION 1: GUIDES & PLAYBOOKS ══════════════════════════════ */}
          <section id="guides">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: orange }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: orange }}>Step-by-Step</span>
            </div>
            <h2 className="text-4xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Guides & Playbooks
            </h2>
            <p className="text-gray-600 text-lg mb-10 max-w-2xl leading-relaxed">
              Age-based playbooks and topic guides written for families, caregivers, and self-advocates navigating every stage of the disability journey.
            </p>

            <h3 className="text-xl font-bold mb-5" style={{ color: navy }}>By Life Stage</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
              {agePlaybooks.map(({ age, title, desc, href, icon: Icon, color, badge }) => (
                <a key={title} href={href} target="_blank" rel="noopener noreferrer"
                  className="group relative p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition-all duration-200 hover:-translate-y-1 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ backgroundColor: color }} />
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: color + "20" }}>
                      <Icon className="h-6 w-6" style={{ color }} />
                    </div>
                    <span className="text-xs font-bold px-2 py-1 rounded-full text-white" style={{ backgroundColor: color }}>Ages {age}</span>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2 group-hover:text-[oklch(0.48_0.12_192)] transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{desc}</p>
                  <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: teal }}>
                    <span>{badge}</span>
                    <ExternalLink className="h-3 w-3" />
                  </div>
                </a>
              ))}
            </div>

            <h3 className="text-xl font-bold mb-5" style={{ color: navy }}>By Topic</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topicGuides.map(({ title, desc, href, icon: Icon, tags }) => (
                <a key={title} href={href} target="_blank" rel="noopener noreferrer"
                  className="group flex items-start gap-4 p-5 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                    <Icon className="h-5 w-5" style={{ color: teal }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="font-bold text-gray-900 text-sm group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{title}</h4>
                      <ExternalLink className="h-3.5 w-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed mb-2">{desc}</p>
                    <div className="flex gap-1.5 flex-wrap">
                      {tags.map(t => <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{t}</span>)}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-8 p-5 rounded-2xl border-2 flex items-center gap-4" style={{ borderColor: teal + "40", backgroundColor: "oklch(0.97 0.02 192)" }}>
              <Info className="h-5 w-5 flex-shrink-0" style={{ color: teal }} />
              <p className="text-sm text-gray-700">
                All playbooks link to specialneeds.help, our partner resource hub. For local professional support,{" "}
                <Link href="/directory" className="font-semibold underline" style={{ color: teal }}>search our directory</Link>.
              </p>
            </div>
          </section>

          {/* ══ SECTION 2: FINANCIAL BENEFITS ══════════════════════════════ */}
          <section id="financial">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.55 0.15 140)" }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.55 0.15 140)" }}>Money & Benefits</span>
            </div>
            <h2 className="text-4xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Financial Benefits & Grants
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl leading-relaxed">
              Federal programs, government benefits, and nonprofit grants available to individuals with disabilities and their families across four countries.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {benefitCountries.map(c => (
                <button key={c} onClick={() => setBenefitsFilter(c)}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                  style={benefitsFilter === c ? { backgroundColor: teal, color: "white" } : { backgroundColor: "#f3f4f6", color: "#4b5563" }}>
                  {c}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredBenefits.map(({ name, type, amount, desc, url, country }) => (
                <div key={name} className="p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition-all">
                  <div className="flex flex-wrap items-start gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h4 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</h4>
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium text-white" style={{ backgroundColor: teal }}>{type}</span>
                        <span className="text-xs text-gray-500">{country}</span>
                      </div>
                      <p className="text-sm font-semibold mb-2" style={{ color: "oklch(0.55 0.15 140)" }}>💰 {amount}</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                  <a href={url} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors hover:underline" style={{ color: teal }}>
                    Apply / Learn More <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.02 80)" }}>
              <h4 className="font-bold text-gray-900 mb-2">Need Help Applying?</h4>
              <p className="text-sm text-gray-600 mb-4">Benefits navigators and disability advocates can help you identify and apply for every program you qualify for — often at no cost.</p>
              <Link href="/advocates" className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: teal }}>
                Find an Advocate <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* ══ SECTION 3: LEGAL RIGHTS ════════════════════════════════════ */}
          <section id="legal">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.55 0.15 260)" }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.55 0.15 260)" }}>Know Your Rights</span>
            </div>
            <h2 className="text-4xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Legal Rights & Laws
            </h2>
            <p className="text-gray-600 text-lg mb-10 max-w-2xl leading-relaxed">
              Key disability rights laws across the USA, Canada, UK, and internationally. Understanding your rights is the first step to effective advocacy.
            </p>

            <div className="space-y-4 mb-12">
              {legalLaws.map(({ name, country, summary, url, keyPoints }) => (
                <div key={name} className="rounded-2xl border border-gray-100 bg-white overflow-hidden">
                  <button onClick={() => setExpandedLaw(expandedLaw === name ? null : name)}
                    className="w-full flex items-start justify-between p-6 text-left hover:bg-gray-50 transition-colors">
                    <div className="flex-1 min-w-0 pr-4">
                      <h4 className="font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</h4>
                      <p className="text-xs text-gray-500">{country}</p>
                    </div>
                    {expandedLaw === name
                      ? <ChevronUp className="h-5 w-5 text-gray-400 flex-shrink-0 mt-1" />
                      : <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0 mt-1" />}
                  </button>
                  {expandedLaw === name && (
                    <div className="px-6 pb-6 border-t border-gray-100">
                      <p className="text-sm text-gray-600 leading-relaxed mt-4 mb-4">{summary}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                        {keyPoints.map(pt => (
                          <div key={pt} className="flex items-center gap-2 text-sm text-gray-700">
                            <CheckCircle className="h-4 w-4 flex-shrink-0" style={{ color: teal }} />
                            {pt}
                          </div>
                        ))}
                      </div>
                      <a href={url} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: teal }}>
                        Read Full Law <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <h3 className="text-xl font-bold mb-5" style={{ color: navy }}>Free Legal Resources & Advocacy Organizations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {legalResources.map(({ name, url, desc }) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer"
                  className="group flex items-start gap-3 p-5 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                    <Scale className="h-4 w-4" style={{ color: teal }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <h4 className="font-semibold text-sm text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{name}</h4>
                      <ExternalLink className="h-3 w-3 text-gray-400" />
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* ══ SECTION 4: SPELLING COMMUNICATION ═════════════════════════ */}
          <section id="spelling">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.60 0.15 30)" }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.60 0.15 30)" }}>Communication</span>
            </div>
            <h2 className="text-4xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Spelling Communication
            </h2>
            <p className="text-gray-600 text-lg mb-10 max-w-2xl leading-relaxed">
              Letterboard-based and augmentative communication methods for nonspeaking and minimally speaking individuals. S2C, RPM, and AAC explained — with organizations and practitioners.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
              {spellingMethods.map(({ name, abbr, desc, url, org, color }) => (
                <div key={name} className="relative p-6 rounded-2xl border border-gray-100 bg-white overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ backgroundColor: color }} />
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-xl font-bold text-white" style={{ backgroundColor: color }}>
                    {abbr}
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{desc}</p>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-500 mb-2">Primary organization:</p>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold flex items-center gap-1" style={{ color: teal }}>
                      {org} <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="text-xl font-bold mb-5" style={{ color: navy }}>Spelling Communication Organizations</h3>
            <div className="space-y-3">
              {spellingOrgs.map(({ name, url, desc }) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer"
                  className="group flex items-start gap-4 p-5 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                    <MessageSquare className="h-4 w-4" style={{ color: teal }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <h4 className="font-semibold text-sm text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">{name}</h4>
                      <ExternalLink className="h-3 w-3 text-gray-400" />
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-2xl border-2" style={{ borderColor: "oklch(0.60 0.15 30 / 0.3)", backgroundColor: "oklch(0.98 0.02 30)" }}>
              <h4 className="font-bold text-gray-900 mb-2">Find an AAC / Spelling Communication Practitioner</h4>
              <p className="text-sm text-gray-600 mb-4">Search our directory for speech-language pathologists and AAC specialists who work with nonspeaking individuals.</p>
              <Link href="/directory?category=Speech-Language+Pathology" className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: teal }}>
                Search SLP Directory <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* ══ SECTION 5: SUPPORT GROUPS ══════════════════════════════════ */}
          <section id="support">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.55 0.15 140)" }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.55 0.15 140)" }}>Community</span>
            </div>
            <h2 className="text-4xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Support Groups & Organizations
            </h2>
            <p className="text-gray-600 text-lg mb-10 max-w-2xl leading-relaxed">
              National and international organizations offering peer support, family connections, advocacy, and community for people with disabilities and their families.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {supportGroups.map(({ name, focus, url, desc, country, members }) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer"
                  className="group p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1 group-hover:text-[oklch(0.48_0.12_192)] transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</h4>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: teal }}>{focus}</span>
                    </div>
                    <ExternalLink className="h-4 w-4 text-gray-400 flex-shrink-0 mt-1" />
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-3">{desc}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>{country}</span>
                    <span>·</span>
                    <span>{members}</span>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-2xl" style={{ background: `linear-gradient(135deg, ${teal} 0%, oklch(0.55 0.15 260) 100%)` }}>
              <h4 className="font-bold text-white text-xl mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Find Local Support Near You</h4>
              <p className="text-white/85 text-sm mb-5">Our directory includes 41,000+ professionals and organizations across 100+ countries. Search by condition, location, or service type.</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/directory" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ color: teal }}>
                  <Globe className="h-4 w-4" />
                  Search Directory
                </Link>
                <Link href="/conditions" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                  Browse by Condition
                </Link>
              </div>
            </div>
          </section>

          {/* ══ SECTION 6: PRINTABLE RESOURCES ════════════════════════════ */}
          <section id="printable">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "oklch(0.65 0.15 10)" }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.65 0.15 10)" }}>Take With You</span>
            </div>
            <h2 className="text-4xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: navy }}>
              Printable Resources
            </h2>
            <p className="text-gray-600 text-lg mb-10 max-w-2xl leading-relaxed">
              Checklists, logs, and reference cards you can print and bring to appointments, IEP meetings, and emergency situations.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {printableResources.map(({ title, desc, icon: Icon, color, tags, href }) => (
                <a key={title} href={href} target="_blank" rel="noopener noreferrer"
                  className="group relative p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition-all duration-200 hover:-translate-y-1 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ backgroundColor: color }} />
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: color + "20" }}>
                    <Icon className="h-6 w-6" style={{ color }} />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2 group-hover:text-[oklch(0.48_0.12_192)] transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {tags.map(t => <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{t}</span>)}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: teal }}>
                    <Download className="h-4 w-4" />
                    <span>View Resource</span>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-2xl border border-gray-200 bg-gray-50">
              <p className="text-sm text-gray-600">
                <strong>Note:</strong> Printable resources link to trusted external organizations (CDC, SSA, Autism Speaks, ADA.gov). AbilityHub does not host PDF files directly — all links open the official source in a new tab.
              </p>
            </div>
          </section>

          {/* ── Bottom CTA ── */}
          <div className="p-10 rounded-3xl text-center" style={{ background: `linear-gradient(135deg, ${teal} 0%, oklch(0.48 0.12 192) 100%)` }}>
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Still Need Help Finding Support?
            </h3>
            <p className="text-white/85 mb-8 max-w-xl mx-auto">
              Our directory connects you to 41,000+ verified professionals and organizations across 100+ countries — from therapists and advocates to crisis support and assistive technology specialists.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/directory" className="px-8 py-4 rounded-xl bg-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-md" style={{ color: teal }}>
                Search the Directory
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all">
                Contact Us
              </Link>
            </div>
          </div>

        </div>
      </div>
    </PageLayout>
  );
}
