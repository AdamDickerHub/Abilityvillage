import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { GraduationCap, BookOpen, School, Users, Globe, ArrowRight, Baby, Cpu, Scale, DollarSign, ClipboardList, Home, AlertTriangle, Mail, ShieldCheck } from "lucide-react";
import { Star, FileText, CheckSquare, Brain, Wrench, Stethoscope } from "lucide-react";
import SEO from "@/components/SEO";
import PeopleAlsoAsk from "@/components/PeopleAlsoAsk";
import { GuidedStartCta } from "@/components/StartWithSituation";
import HubProductCollection from "@/components/HubProductCollection";
import { ConditionToHubCards } from "@/components/ConditionToHubCards";
import { AppointmentPreparationCta } from "@/components/AppointmentPreparationCta";
import HubSecondaryNavigation from "@/components/HubSecondaryNavigation";
import HubLocalDiscovery from "@/components/HubLocalDiscovery";
import EducationSchoolSupportTools from "@/components/EducationSchoolSupportTools";
import { HubTaskPathways } from "@/components/HubTaskPathways";
import HubSupplementalContent from "@/components/HubSupplementalContent";
import { HUB_ARCHITECTURE_BY_ROOT } from "@shared/hubArchitecture";


const HUB_COLOR = "oklch(0.48 0.18 260)";
const HUB_BG = "oklch(0.97 0.02 260)";
const EDUCATION_HUB = HUB_ARCHITECTURE_BY_ROOT.get("/education");

const SUB_PAGES = [
  { icon: Baby, title: "Early Intervention (Ages 0–3)", desc: "IFSP process, finding EI services, what to expect, and how to advocate for your child from the start.", href: "/education/early-intervention", badge: "Birth to 3", color: "oklch(0.55 0.15 30)" },
  { icon: ClipboardList, title: "IEP Guide", desc: "Individualized Education Programs — how to request, write, negotiate, and enforce your child's IEP.", href: "/education/iep", badge: "Most Important", color: "oklch(0.48 0.18 260)" },
  { icon: School, title: "504 Plans", desc: "Section 504 accommodations for students who don't qualify for an IEP but need support in school.", href: "/education/504", badge: "Accommodations", color: "oklch(0.55 0.15 200)" },
  { icon: GraduationCap, title: "College & Higher Education", desc: "Disability services, accommodations, FAFSA, scholarships, and succeeding in college with a disability.", href: "/education/college", badge: "Higher Ed", color: "oklch(0.60 0.15 140)" },
  { icon: Cpu, title: "Vocational Training", desc: "Trade schools, apprenticeships, vocational rehabilitation, and career training programs for people with disabilities.", href: "/education/vocational", badge: "Career Training", color: "oklch(0.65 0.15 55)" },
  { icon: Home, title: "Homeschooling", desc: "Homeschooling children with disabilities — legal rights, curriculum options, therapy integration, and support networks.", href: "/education/homeschooling", badge: "Home Learning", color: "oklch(0.55 0.15 10)" },
  { icon: Globe, title: "International Education Rights", desc: "Education rights for children with disabilities in the UK, Canada, Australia, Israel, and worldwide.", href: "/education/international", badge: "Global", color: "oklch(0.48 0.12 145)" },
  { icon: Star, title: "School Options Parent Guide", desc: "A Supportive Minds™ guide to 19 school types, ABA therapy questions, red flags, and a step-by-step decision process for finding the right learning environment for your child.", href: "/education/school-options-guide", badge: "Supportive Minds™", color: "oklch(0.55 0.16 80)" },
  { icon: ShieldCheck, title: "School Safety & Emergency Planning", desc: "A trauma-informed family and individual-support guide for reporting concerns, school drills, accessible emergency plans, reunification, and recovery.", href: "/education/school-safety-emergency-guide", badge: "Safety Planning", color: "oklch(0.48 0.18 260)" },
  { icon: Stethoscope, title: "Medical vs. Educational Disability", desc: "A parent-friendly guide to diagnosis, IEP eligibility, Section 504, and choosing school supports based on your child’s needs.", href: "/guides/medical-vs-educational-disability", badge: "Right-Fit Guide", color: "oklch(0.48 0.12 192)" },
  { icon: Star, title: "Questions to Ask a School", desc: "Interactive checklist to compare up to 3 schools — IEP experience, inclusion model, related services, behavior support, staff training, and funding. Answers auto-saved.", href: "/education/school-questions-checklist", badge: "Free Checklist", color: "oklch(0.48 0.12 192)" },
];

const EDUCATION_PATHWAYS = [
  { icon: AlertTriangle, title: "My child is struggling at school", detail: "Start with the safety, communication, personal-care, and learning concerns you can see today.", href: "#school-support-start" },
  { icon: Baby, title: "Early learning", detail: "Early intervention, evaluations, and first school conversations.", href: "/education/early-intervention" },
  { icon: ClipboardList, title: "School supports", detail: "IEP, 504, evaluations, accommodations, and meeting preparation.", href: "/education/iep" },
  { icon: School, title: "Choose and compare schools", detail: "School options, questions to ask, and practical planning resources.", href: "/education/school-options-guide" },
  { icon: GraduationCap, title: "Prepare for adulthood", detail: "College, vocational training, transition planning, and self-advocacy.", href: "/education/college" },
];

export default function EducationHub() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 260)" }}>
      <SEO
        title="Education Resource Hub — Ability Village"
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
        <section className="border-b border-slate-200 bg-slate-50 py-10 lg:py-12">
          <div className="container">
            <div className="max-w-6xl border-l-4 pl-5 md:pl-7" style={{ borderLeftColor: HUB_COLOR }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-md" style={{ backgroundColor: HUB_COLOR }}>
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-bold uppercase tracking-widest text-indigo-800">Education Resource Hub</span>
              </div>
              <h1 className="mb-4 max-w-3xl text-4xl font-bold leading-tight text-slate-950 md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                Every Child Deserves the Right Education
              </h1>
              <p className="mb-6 max-w-3xl text-lg leading-relaxed text-slate-700">
                From early intervention at birth to college accommodations and vocational training — this hub covers every stage of the educational journey for people with disabilities and their families.
              </p>
              <div className="mt-5 grid border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-slate-200">
                <Link href="#school-support-start" className="group flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 text-sm font-bold text-slate-800 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-700 sm:border-b-0"><span><AlertTriangle className="mr-2 inline h-4 w-4 text-indigo-800" />My child is struggling at school</span><ArrowRight className="h-4 w-4 text-indigo-800" /></Link>
                <Link href="/iep-prep" className="group flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 text-sm font-bold text-slate-800 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-700 sm:border-b-0"><span><CheckSquare className="mr-2 inline h-4 w-4 text-indigo-800" />Prepare for a school meeting</span><ArrowRight className="h-4 w-4 text-indigo-800" /></Link>
                <Link href="/education/school-safety-emergency-guide" className="group flex items-center justify-between gap-3 px-4 py-3 text-sm font-bold text-red-900 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-700"><span><ShieldCheck className="mr-2 inline h-4 w-4 text-red-800" />School Safety Plan</span><ArrowRight className="h-4 w-4 text-red-800" /></Link>
              </div>
            </div>
          </div>
        </section>
        <HubSecondaryNavigation title="On this hub" />
        <HubLocalDiscovery hubName="education and school support" directoryCategory="Special Education" directoryQuery="special education IEP 504 advocates" description="Start with local special-education, early-intervention, and school-support listings, then use the guides and planning tools in this hub to prepare questions." />
        <HubTaskPathways rootPath="/education" />

        <section id="school-support-start" className="container py-10 scroll-mt-28">
          <div className="border border-amber-200 bg-amber-50/70 p-6 md:p-8">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-800">
                <AlertTriangle className="h-4 w-4" /> United States school-support guide
              </div>
              <h2 className="mt-3 text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>My child is struggling at school—where do I start?</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">You do not need to know a diagnosis, an acronym, or the perfect school process before asking for help. Start with what is difficult for your child today, what support would help, who needs to know, and what needs to be put in writing.</p>
            </div>

            <div className="mt-7 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <ol className="space-y-5" aria-label="First steps when a child is struggling at school">
                  <li className="grid grid-cols-[2rem_1fr] gap-3 border-t border-amber-200 pt-4 first:border-t-0 first:pt-0">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-600 text-sm font-bold text-white">1</span>
                    <div><h3 className="font-bold text-gray-900">Start with what you can see—not the label.</h3><p className="mt-1 text-sm leading-relaxed text-gray-700">Write down specific school-day barriers: communication, following instructions, toileting or personal care, eating and drinking, mobility, safety, transitions, sensory needs, learning, regulation, asking for help, or reporting pain. What your child can and cannot do in the school setting is useful information for the school team.</p></div>
                  </li>
                  <li className="grid grid-cols-[2rem_1fr] gap-3 border-t border-amber-200 pt-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-600 text-sm font-bold text-white">2</span>
                    <div><h3 className="font-bold text-gray-900">Address immediate safety, health, and personal-care needs.</h3><p className="mt-1 text-sm leading-relaxed text-gray-700">Ask, “What is the plan for meeting this need during the school day?” Clarify who is responsible, when the support happens, what the backup plan is, what supplies are needed, and when a parent will be notified. This can include wandering risk, communication-device access, feeding needs, mobility help, toileting, or inability to communicate pain.</p></div>
                  </li>
                  <li className="grid grid-cols-[2rem_1fr] gap-3 border-t border-amber-200 pt-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-600 text-sm font-bold text-white">3</span>
                    <div><h3 className="font-bold text-gray-900">Put your concerns and request in writing.</h3><p className="mt-1 text-sm leading-relaxed text-gray-700">Email the teacher and, when appropriate, the principal or special-education staff. Keep a copy of what you sent and any response. If you are requesting an evaluation, say so clearly; classroom interventions can continue, but they should not become an indefinite substitute for an appropriate evaluation request.</p></div>
                  </li>
                  <li className="grid grid-cols-[2rem_1fr] gap-3 border-t border-amber-200 pt-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-600 text-sm font-bold text-white">4</span>
                    <div><h3 className="font-bold text-gray-900">Ask for support now while the school responds.</h3><p className="mt-1 text-sm leading-relaxed text-gray-700">Ask what can be put in place immediately and request a temporary written plan for communication, safety, transitions, regulation, personal care, simplified instructions, or a reliable way to ask for help. A temporary plan does not replace an evaluation, IEP, or 504 process; it gives adults clear responsibilities while that process is underway.</p></div>
                  </li>
                </ol>
              </div>

              <div className="border border-amber-200 bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-900"><Mail className="h-4 w-4 text-amber-700" /> Ready-to-adapt school email</div>
                <p className="mt-2 text-xs leading-relaxed text-gray-600">Use your own words and include only the information needed for the school to understand the concern.</p>
                <blockquote className="mt-4 border-l-4 border-amber-400 bg-amber-50 p-4 text-sm leading-relaxed text-gray-800">Hello [teacher/administrator], I am concerned that my child’s disability or suspected disability may be affecting their education and functional participation at school. I am seeing [specific observations]. I would like to meet to discuss immediate supports. I am also requesting a comprehensive initial special-education evaluation under IDEA, including all suspected areas of need. Please let me know the next steps and who will respond to this request.</blockquote>
                <div className="mt-5 border-t border-gray-100 pt-4">
                  <h3 className="text-sm font-bold text-gray-900">Keep a simple school record</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">Track the date, what happened, what your child may have needed, who you contacted, what you requested, the school’s response, and the next follow-up date. Keep emails, notes, evaluations, plans, incident reports, and letters together.</p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-5 border-t border-amber-200 pt-6 md:grid-cols-3">
              <div><h3 className="flex items-center gap-2 font-bold text-gray-900"><ClipboardList className="h-4 w-4 text-amber-700" /> Evaluation, IEP, or 504?</h3><p className="mt-2 text-sm leading-relaxed text-gray-700">An IEP may be appropriate when an eligible student needs special education and related services. A Section 504 plan may address disability-related access supports. The question is what this individual child needs to access and benefit from school—not the diagnostic label alone.</p><div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold"><Link href="/education/iep" className="text-blue-700 underline underline-offset-4">Explore IEP support</Link><Link href="/education/504" className="text-blue-700 underline underline-offset-4">Understand 504 plans</Link></div></div>
              <div><h3 className="flex items-center gap-2 font-bold text-gray-900"><ShieldCheck className="h-4 w-4 text-amber-700" /> If the school says “wait and see”</h3><p className="mt-2 text-sm leading-relaxed text-gray-700">Ask whether the district is agreeing to evaluate. If it is refusing an IDEA evaluation request, ask for the decision and explanation in Prior Written Notice. State procedures and timelines can differ, so confirm your local requirements.</p><a href="https://sites.ed.gov/idea/regs/b/e/300.503" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-blue-700 underline underline-offset-4">Read IDEA Prior Written Notice guidance</a></div>
              <div><h3 className="flex items-center gap-2 font-bold text-gray-900"><Users className="h-4 w-4 text-amber-700" /> Get free family support</h3><p className="mt-2 text-sm leading-relaxed text-gray-700">Start with the classroom teacher, then the case manager, principal, special-education staff, district coordinator, or 504 coordinator as needed. Parent Training and Information Centers can help families understand the process and prepare for meetings.</p><div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold"><a href="https://www.parentcenterhub.org/find-your-center/" target="_blank" rel="noreferrer" className="text-blue-700 underline underline-offset-4">Find your Parent Center</a><Link href="/iep-prep" className="text-blue-700 underline underline-offset-4">Prepare for a school meeting</Link></div></div>
            </div>

            <p className="mt-7 border-t border-amber-200 pt-4 text-xs leading-relaxed text-gray-600">This United States guide provides general educational information. It does not determine eligibility, services, accommodations, or legal rights. State procedures and timelines may differ; confirm next steps with your school district, state education agency, Parent Training and Information Center, or a qualified advocate or attorney when needed.</p>
          </div>
        </section>

        <section id="start-here" className="container py-8">
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: HUB_COLOR }}>Start with the school question you have</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Choose an existing education pathway</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">These paths organize the current guides, checklists, and preparation tools already available in this hub. They are informational and do not determine eligibility, accommodations, or legal rights.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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

        <EducationSchoolSupportTools />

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
                { label: "Advocates & Legal Resource Hub", href: "/advocates", desc: "IEP advocacy and disability rights law" },
                { label: "Funding & Grants Resource Hub", href: "/funding", desc: "Education grants and scholarships" },
                { label: "Assistive Tech Hub", href: "/technology", desc: "AT for learning and communication" },
                { label: "Playbooks by Life Stage", href: "/playbooks", desc: "Age-by-age educational roadmaps" },
                { label: "Parents Resource Hub", href: "/parents", desc: "School rights and advocacy for parents" },
                { label: "Self-Advocates: College", href: "/self-advocates/college", desc: "College resources for self-advocates" },
                { label: "Speech Progress Tracker", href: "/tools/speech-progress-tracker", desc: "Track communication progress" },
                { label: "Conditions A–Z", href: "/conditions", desc: "Condition-specific education resources" },
                { label: "IEP Meeting Prep Wizard", href: "/iep-prep", desc: "Step-by-step IEP meeting preparation" },
                { label: "Rate My IEP (AI)", href: "/iep-analyzer", desc: "AI analysis of your IEP document" },
                { label: "Transition Timeline", href: "/transition-timeline", desc: "Age-by-age planning from birth to adulthood" },
                { label: "School Options Guide", href: "/education/school-options-guide", desc: "19 school types compared side-by-side" },
                { label: "School Safety & Emergency Planning", href: "/education/school-safety-emergency-guide", desc: "Family and individualized emergency-support planning" },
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
        {EDUCATION_HUB && <HubSupplementalContent hub={EDUCATION_HUB} />}
      </main>
      <Footer />
    </div>
  );
}
