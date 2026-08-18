import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { GraduationCap, BookOpen, School, Users, Globe, ArrowRight, Baby, Cpu, Scale, DollarSign, ClipboardList, Home } from "lucide-react";
import { Star, FileText, CheckSquare, Brain, Wrench, Stethoscope } from "lucide-react";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import { GuidedStartCta } from "@/components/StartWithSituation";
import HubProductCollection from "@/components/HubProductCollection";
import { ConditionToHubCards } from "@/components/ConditionToHubCards";
import { AppointmentPreparationCta } from "@/components/AppointmentPreparationCta";
import HubHeroTableOfContents from "@/components/HubHeroTableOfContents";
import HubSecondaryNavigation from "@/components/HubSecondaryNavigation";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";
import HubResourcesShelf from "@/components/HubResourcesShelf";
import HubContentWithSideNavigation from "@/components/HubContentWithSideNavigation";


const HUB_COLOR = "oklch(0.48 0.18 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

const SUB_PAGES = [
  { icon: Baby, title: "Early Intervention (Ages 0–3)", desc: "IFSP process, finding EI services, what to expect, and how to advocate for your child from the start.", href: "/education/early-intervention", badge: "Birth to 3", color: "oklch(0.55 0.15 30)" },
  { icon: ClipboardList, title: "IEP Guide", desc: "Individualized Education Programs — how to request, write, negotiate, and enforce your child's IEP.", href: "/education/iep", badge: "Most Important", color: "oklch(0.48 0.18 260)" },
  { icon: School, title: "504 Plans", desc: "Section 504 accommodations for students who don't qualify for an IEP but need support in school.", href: "/education/504", badge: "Accommodations", color: "oklch(0.55 0.15 200)" },
  { icon: GraduationCap, title: "College & Higher Education", desc: "Disability services, accommodations, FAFSA, scholarships, and succeeding in college with a disability.", href: "/education/college", badge: "Higher Ed", color: "oklch(0.60 0.15 140)" },
  { icon: Cpu, title: "Vocational Training", desc: "Trade schools, apprenticeships, vocational rehabilitation, and career training programs for people with disabilities.", href: "/education/vocational", badge: "Career Training", color: "oklch(0.65 0.15 55)" },
  { icon: Home, title: "Homeschooling", desc: "Homeschooling children with disabilities — legal rights, curriculum options, therapy integration, and support networks.", href: "/education/homeschooling", badge: "Home Learning", color: "oklch(0.55 0.15 10)" },
  { icon: Globe, title: "International Education Rights", desc: "Education rights for children with disabilities in the UK, Canada, Australia, Israel, and worldwide.", href: "/education/international", badge: "Global", color: "oklch(0.48 0.12 145)" },
  { icon: Star, title: "School Options Parent Guide", desc: "A Supportive Minds™ guide to 19 school types, ABA therapy questions, red flags, and a step-by-step decision process for finding the right learning environment for your child.", href: "/education/school-options-guide", badge: "Supportive Minds™", color: "oklch(0.55 0.16 80)" },
  { icon: Stethoscope, title: "Medical vs. Educational Disability", desc: "A parent-friendly guide to diagnosis, IEP eligibility, Section 504, and choosing school supports based on your child’s needs.", href: "/guides/medical-vs-educational-disability", badge: "Right-Fit Guide", color: "oklch(0.48 0.12 192)" },
  { icon: Star, title: "Questions to Ask a School", desc: "Interactive checklist to compare up to 3 schools — IEP experience, inclusion model, related services, behavior support, staff training, and funding. Answers auto-saved.", href: "/education/school-questions-checklist", badge: "Free Checklist", color: "oklch(0.48 0.12 192)" },
];

const EDUCATION_PATHWAYS = [
  { icon: Baby, title: "Early learning", detail: "Early intervention, evaluations, and first school conversations.", href: "/education/early-intervention" },
  { icon: ClipboardList, title: "School supports", detail: "IEP, 504, evaluations, accommodations, and meeting preparation.", href: "/education/iep" },
  { icon: School, title: "Choose and compare schools", detail: "School options, questions to ask, and practical planning resources.", href: "/education/school-options-guide" },
  { icon: GraduationCap, title: "Prepare for adulthood", detail: "College, vocational training, transition planning, and self-advocacy.", href: "/education/college" },
];

export default function EducationHub() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 260)" }}>
      <SEO
        title="Disability Education Hub"
        description="Education rights for students with disabilities — IEP guides, 504 plans, early intervention, college support, and vocational training."
        url="/education"
        keywords="disability education rights, IEP guide, 504 plan, special education, early intervention"

        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is an IEP and how is it different from a 504 plan?", "acceptedAnswer": { "@type": "Answer", "text": "An IEP (Individualized Education Program) is a legally binding plan under IDEA for students with disabilities who need specialized instruction. A 504 plan provides accommodations only - no specialized instruction - for students whose disability impacts a major life activity. IEPs are more comprehensive and enforceable." } },
            { "@type": "Question", "name": "What rights do parents have in the special education process?", "acceptedAnswer": { "@type": "Answer", "text": "Parents have the right to participate in all IEP meetings, request independent evaluations at no cost, disagree with placement decisions, bring advocates to meetings, and file complaints with the state education agency. Schools must provide prior written notice before changing any services." } },
            { "@type": "Question", "name": "How do I get my child evaluated for special education services?", "acceptedAnswer": { "@type": "Answer", "text": "Submit a written evaluation request to your school district. The school must respond within 60 days (varies by state). If the evaluation confirms a disability that affects education, the school must develop an IEP within 30 days. You can also request a private evaluation if you disagree." } },
            { "@type": "Question", "name": "What is early intervention and who qualifies?", "acceptedAnswer": { "@type": "Answer", "text": "Early intervention (IDEA Part C) provides free developmental services for children ages 0-3 with developmental delays or disabilities. Services include speech therapy, OT, PT, and family support. Contact your state's early intervention program - services are provided in the child's natural environment, usually the home." } }
          ]
        }}
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="py-16 lg:py-20" style={{ background: `linear-gradient(135deg, oklch(0.22 0.08 260) 0%, oklch(0.28 0.10 200) 100%)` }}>
          <div className="container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: HUB_COLOR }}>
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-semibold uppercase tracking-widest text-blue-300">Education Hub</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Every Child Deserves the Right Education
              </h1>
              <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                From early intervention at birth to college accommodations and vocational training — this hub covers every stage of the educational journey for people with disabilities and their families.
              </p>
              <HubHeroTableOfContents items="auto" hubKey="/education" />
              <div className="flex flex-wrap gap-3">
                <Link href="/education/iep" className="inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-3 rounded-xl font-semibold text-sm hover:bg-blue-50 transition-colors shadow">
                  <ClipboardList className="h-4 w-4" style={{ color: HUB_COLOR }} /> IEP Guide
                </Link>
                <Link href="/education/early-intervention" className="inline-flex items-center gap-2 bg-white/20 text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-white/30 transition-colors border border-white/30">
                  <Baby className="h-4 w-4" /> Early Intervention
                </Link>
                <Link href="/education/504" className="inline-flex items-center gap-2 bg-white/20 text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-white/30 transition-colors border border-white/30">
                  <School className="h-4 w-4" /> 504 Plans
                </Link>
                <Link href="/guides/medical-vs-educational-disability" className="inline-flex items-center gap-2 bg-white/20 text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-white/30 transition-colors border border-white/30">
                  <Stethoscope className="h-4 w-4" /> Diagnosis vs. School Support
                </Link>
                <Link href="/education/crisis-support" className="inline-flex items-center gap-2 bg-orange-500 text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-orange-600 transition-colors shadow">
                  <CheckSquare className="h-4 w-4" /> School Crisis Plan
                </Link>
              </div>
              <div className="flex flex-wrap gap-3 mt-3">
                <Link href="/education/iep#how-to-request" className="inline-flex items-center gap-2 bg-orange-500 text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-orange-600 transition-colors shadow">
                  <FileText className="h-4 w-4" /> Request an IEP
                </Link>
              </div>
              {/* IEP Tools Quick Strip */}
              <div className="mt-6 flex flex-wrap gap-2 items-center">
                <span className="text-blue-300 text-xs font-semibold uppercase tracking-widest">Free Tools:</span>
                <Link href="/iep-prep" className="inline-flex items-center gap-1.5 bg-white/10 text-white text-xs px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors border border-white/20">
                  <CheckSquare className="h-3 w-3" /> IEP Meeting Prep
                </Link>
                <Link href="/tools/education-planning-template" className="inline-flex items-center gap-1.5 bg-white/10 text-white text-xs px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors border border-white/20">
                  <CheckSquare className="h-3 w-3" /> IEP/504 Planning Template
                </Link>
                <Link href="/iep-analyzer" className="inline-flex items-center gap-1.5 bg-white/10 text-white text-xs px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors border border-white/20">
                  <Brain className="h-3 w-3" /> Rate My IEP (AI)
                </Link>
                <Link href="/education/school-questions-checklist" className="inline-flex items-center gap-1.5 bg-white/10 text-white text-xs px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors border border-white/20">
                  <Wrench className="h-3 w-3" /> School Checklist
                </Link>
                <Link href="/education/therapist-questions-checklist" className="inline-flex items-center gap-1.5 bg-white/10 text-white text-xs px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors border border-white/20">
                  <Wrench className="h-3 w-3" /> Therapist Checklist
                </Link>
                <Link href="/transition-timeline" className="inline-flex items-center gap-1.5 bg-white/10 text-white text-xs px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors border border-white/20">
                  <FileText className="h-3 w-3" /> Transition Timeline
                </Link>
              </div>
            </div>
          </div>
        </section>
        <HubSecondaryNavigation title="On this hub" />
	      <HubResourcesShelf hubKey="/education" accentColor={HUB_COLOR} />
	      <HubContentWithSideNavigation hubName="Education Hub" hubHref="/education">
        <HubLocalDiscovery hubName="education and school support" directoryCategory="Special Education" directoryQuery="special education IEP 504 advocates" description="Start with local special-education, early-intervention, and school-support listings, then use the guides and planning tools in this hub to prepare questions." />

        <section id="start-here" className="container py-8">
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Start with the school question you have</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Choose an existing education pathway</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">These paths organize the current guides, checklists, and preparation tools already available in this hub. They are informational and do not determine eligibility, accommodations, or legal rights.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {EDUCATION_PATHWAYS.map(({ icon: Icon, title, detail, href }) => (
                <Link key={href} href={href} className="group rounded-xl border border-blue-100 bg-white p-4 hover:shadow-md hover:-translate-y-0.5 transition-all">
                  <Icon className="h-5 w-5" style={{ color: HUB_COLOR }} />
                  <h3 className="mt-2 text-sm font-bold text-gray-900 group-hover:text-blue-700">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">{detail}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="container pt-10 space-y-8"><GuidedStartCta audience="education" message="Begin with the school question you need to solve—evaluation, IEP, 504, early intervention, benefits, advocacy, or a future transition." /><AppointmentPreparationCta audience="school meeting or evaluation" accent="blue" /><HubProductCollection title="Books and practical resources" description="Explore general IEP planning, inclusive classroom, and sensory learning resources alongside the rights, school-choice, and preparation guides in this hub." queries={[{ label: "IEP and advocacy books", query: "special education advocacy IEP guide books", note: "General reading and planning aids for school conversations." }, { label: "Classroom accessibility tools", query: "assistive technology learning tools classroom", note: "General tools to explore with educators and the learner’s support team." }, { label: "Focus and regulation items", query: "sensory focus regulation tools students", note: "Practical items to consider based on individual classroom needs." }]} /><ConditionToHubCards accentColor={HUB_COLOR} title="Start with the condition, then plan school support" description="These condition guides pair practical condition information with links to education, family, therapy, and support resources. They do not determine IEP or 504 eligibility." conditions={[{ label: "Dyslexia", href: "/conditions/dyslexia", note: "Reading differences, evaluation conversations, and school accommodations." }, { label: "ADHD", href: "/conditions/adhd", note: "Executive-function support, classroom strategies, and 504 planning." }, { label: "Autism Spectrum Disorder", href: "/conditions/autism-spectrum-disorder", note: "Communication, sensory access, and individualized school planning." }, { label: "Learning Disabilities", href: "/conditions/learning-disabilities", note: "Assessment pathways and learning-support conversations." }]} /></section>

        <section className="container py-16">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Explore the Hub</span>
            </div>
              <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Explore the existing guide library</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {SUB_PAGES.map(({ icon: Icon, title, desc, href, badge, color }) => (
              <Link key={href} href={href} className="group relative rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col">
                <span className="absolute top-3 right-3 text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: color }}>{badge}</span>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${color}20` }}>
                  <Icon className="h-5 w-5" style={{ color }} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm leading-snug pr-20">{title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed flex-1">{desc}</p>
                <div className="flex items-center gap-1 mt-3 text-xs font-semibold" style={{ color }}>
                  Explore <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
          <div className="rounded-2xl p-8" style={{ backgroundColor: HUB_BG }}>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Related Resources</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: "Advocates & Legal Hub", href: "/advocates", desc: "IEP advocacy and disability rights law" },
                { label: "Funding & Grants Hub", href: "/funding", desc: "Education grants and scholarships" },
                { label: "Assistive Tech Hub", href: "/technology", desc: "AT for learning and communication" },
                { label: "Playbooks by Life Stage", href: "/playbooks", desc: "Age-by-age educational roadmaps" },
                { label: "Parents Hub", href: "/parents", desc: "School rights and advocacy for parents" },
                { label: "Self-Advocates: College", href: "/self-advocates/college", desc: "College resources for self-advocates" },
                { label: "Speech Progress Tracker", href: "/tools/speech-progress-tracker", desc: "Track communication progress" },
                { label: "Conditions A–Z", href: "/conditions", desc: "Condition-specific education resources" },
                { label: "IEP Meeting Prep Wizard", href: "/iep-prep", desc: "Step-by-step IEP meeting preparation" },
                { label: "Rate My IEP (AI)", href: "/iep-analyzer", desc: "AI analysis of your IEP document" },
                { label: "Transition Timeline", href: "/transition-timeline", desc: "Age-by-age planning from birth to adulthood" },
                { label: "School Options Guide", href: "/education/school-options-guide", desc: "19 school types compared side-by-side" },
                { label: "Medical vs. Educational Disability", href: "/guides/medical-vs-educational-disability", desc: "Diagnosis, IEP, and 504 explained" },
              ].map(({ label, href, desc }) => (
                <Link key={href} href={href} className="group flex gap-3 p-3 rounded-xl border border-gray-100 bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <GraduationCap className="h-4 w-4 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                  <div>
                    <div className="font-semibold text-xs text-gray-900 group-hover:text-blue-700 transition-colors">{label}</div>
                    <div className="text-xs text-gray-500">{desc}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        
      <PeopleAlsoAsk
        accentColor="oklch(0.48 0.15 200)"
        items={[
        { question: "What is an IEP and how is it different from a 504 plan?", answer: "An IEP (Individualized Education Program) is a legally binding plan under IDEA for students with disabilities who need specialized instruction. A 504 plan provides accommodations only — no specialized instruction — for students whose disability impacts a major life activity. IEPs are more comprehensive and enforceable." },
        { question: "What rights do parents have in the special education process?", answer: "Parents have the right to participate in all IEP meetings, request independent evaluations at no cost, disagree with placement decisions, bring advocates to meetings, and file complaints with the state education agency. Schools must provide prior written notice before changing any services." },
        { question: "How do I get my child evaluated for special education services?", answer: "Submit a written evaluation request to your school district. The school must respond within 60 days (varies by state). If the evaluation confirms a disability that affects education, the school must develop an IEP within 30 days. You can also request a private evaluation if you disagree." },
        { question: "What is early intervention and who qualifies?", answer: "Early intervention (IDEA Part C) provides free developmental services for children ages 0–3 with developmental delays or disabilities. Services include speech therapy, OT, PT, and family support. Contact your state's early intervention program — services are provided in the child's natural environment, usually the home." },
        { question: "Can a child with a disability attend a private school and still receive services?", answer: "Yes. Students with disabilities placed in private schools by their parents may receive 'equitable services' from the public school district, though not a full IEP. Students placed by the district in private schools retain full IDEA rights and services at no cost to the family." },
        ]}
      />
      {/* Resource Pack CTA */}
        <section className="py-10 text-center" style={{ backgroundColor: "oklch(0.48 0.18 260)" }}>
          <div className="container max-w-2xl">
            <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Take It With You</h2>
            <p className="text-white/80 mb-5">Download our free printable resource pack — key rights, benefits, contacts, and action steps on one page.</p>
            <a href="/education/resource-pack" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white font-semibold text-sm shadow-lg hover:bg-gray-50 transition-all" style={{ color: "oklch(0.48 0.18 260)" }}>
              🖨️ Get the Education Resource Pack
            </a>
          </div>
        </section>
	      </HubContentWithSideNavigation>
      </main>
      <Footer />
    </div>
  );
}
