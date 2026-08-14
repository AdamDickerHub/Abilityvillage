/**
 * IEP Guide — /iep
 * Comprehensive guide to the Individualized Education Program (IEP) process,
 * with global equivalents for Canada, UK, Europe, and other countries.
 */
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import {
  BookOpen, ChevronDown, ChevronUp, ExternalLink, CheckCircle,
  AlertCircle, Users, Scale, Globe, FileText, Phone,
  ChevronRight, Shield, Heart, Lightbulb, ArrowRight
} from "lucide-react";
import SEO from "@/components/SEO";

const IEP_STEPS = [
  { n: 1, title: "Request an Evaluation", icon: FileText, color: "oklch(0.48 0.12 192)",
    summary: "The IEP process begins with a written request for a comprehensive evaluation. You have the right to request this at any time.",
    details: [
      "Send a written request to your school principal or special education director",
      "The school must respond within 60 days (varies by state)",
      "The evaluation must assess all areas of suspected disability",
      "You must provide written consent before the evaluation begins",
      "The evaluation is FREE — you cannot be charged for it",
    ],
    tips: "Put your request in writing and keep a copy. Include the date and send it via email or certified mail so you have proof.",
    warning: "If the school refuses to evaluate, they must give you a written explanation and your procedural safeguards notice." },
  { n: 2, title: "Attend the Eligibility Meeting", icon: Users, color: "oklch(0.55 0.15 260)",
    summary: "After the evaluation, the IEP team meets to determine if your child is eligible for special education services.",
    details: [
      "The team reviews all evaluation results",
      "Your child must have a disability in one of 13 IDEA categories",
      "The disability must adversely affect educational performance",
      "You are a full member of the team — your input matters",
      "If found eligible, an IEP must be developed within 30 days",
    ],
    tips: "Bring your own notes and observations about your child. You know your child best.",
    warning: "If you disagree with the eligibility decision, you have the right to request an Independent Educational Evaluation (IEE) at school expense." },
  { n: 3, title: "Develop the IEP", icon: BookOpen, color: "oklch(0.55 0.15 140)",
    summary: "The IEP is a legally binding document describing your child's needs, goals, and the services the school will provide.",
    details: [
      "Present levels of academic achievement and functional performance (PLAAFP)",
      "Annual measurable goals — specific, measurable, achievable, relevant, time-bound",
      "Special education and related services (speech, OT, PT, counseling, etc.)",
      "Accommodations and modifications",
      "Placement (least restrictive environment)",
      "Transition planning (required at age 16, recommended at 14)",
    ],
    tips: "Review the draft IEP before the meeting. You do not have to sign at the meeting — you can take it home and review it.",
    warning: "You must give written consent for initial services. After that, services begin even if you haven't signed the annual IEP update." },
  { n: 4, title: "Implement and Monitor", icon: CheckCircle, color: "oklch(0.72 0.15 55)",
    summary: "Once the IEP is signed, the school must implement it as written. You have the right to regular progress reports.",
    details: [
      "Services must begin as soon as the IEP is signed",
      "Progress reports must be provided as often as report cards",
      "All teachers and service providers must have access to the IEP",
      "You can request an IEP meeting at any time if you have concerns",
      "Keep copies of all progress reports and communications",
    ],
    tips: "Visit the classroom and observe. Ask teachers how they are implementing the IEP. Document everything.",
    warning: "If the school is not implementing the IEP as written, this is a violation. Document it and request a meeting immediately." },
  { n: 5, title: "Annual Review and Triennial Re-evaluation", icon: ArrowRight, color: "oklch(0.48 0.12 192)",
    summary: "The IEP must be reviewed annually. A full re-evaluation is required every 3 years.",
    details: [
      "Annual IEP review: goals are updated, services adjusted",
      "Triennial re-evaluation: full assessment of current needs",
      "You can request a re-evaluation at any time if needs have changed",
      "You can consent or refuse the triennial re-evaluation",
      "Transition planning becomes the focus at age 14–16",
    ],
    tips: "Come to annual reviews with data — therapy progress notes, teacher observations, your own observations.",
    warning: "If you are not happy with the annual IEP, you can request mediation or file a state complaint. You do not have to sign an IEP you disagree with." },
  { n: 6, title: "Dispute Resolution", icon: Scale, color: "oklch(0.65 0.15 10)",
    summary: "If you disagree with the school, you have multiple legal options to resolve the dispute.",
    details: [
      "IEP Team Meeting: request a meeting to discuss concerns first",
      "Mediation: voluntary, free, and confidential — a neutral mediator helps resolve disputes",
      "State Complaint: file with your state education agency — resolved within 60 days",
      "Due Process Hearing: formal legal proceeding — consider hiring a special education attorney",
      "Compensatory Education: if services were denied, you may be entitled to make-up services",
    ],
    tips: "Try to resolve disputes at the IEP team level first. Mediation is faster and less adversarial than due process.",
    warning: "There are strict timelines for filing complaints and due process. Do not wait — contact a parent advocate or attorney as soon as a dispute arises." },
];

const GLOBAL_EQUIVALENTS = [
  { country: "🇨🇦 Canada", name: "Individual Education Plan (IEP)", system: "Provincial education systems",
    summary: "Each province has its own IEP framework. Ontario's IEP is the most developed, with similar rights to the US system.",
    url: "https://www.ontario.ca/document/special-education-ontario-policy-and-resource-guide-kindergarten-grade-12/individual-education-plan-iep" },
  { country: "🇬🇧 United Kingdom", name: "Education, Health and Care (EHC) Plan", system: "Department for Education",
    summary: "The EHC Plan replaced Statements of Special Educational Needs in 2014. It covers ages 0–25 and includes health and social care needs.",
    url: "https://www.gov.uk/children-with-special-educational-needs/extra-SEN-help" },
  { country: "🇦🇺 Australia", name: "Individual Learning Plan (ILP)", system: "State Education Departments",
    summary: "Each state has its own framework. The NDIS (National Disability Insurance Scheme) funds supports outside school.",
    url: "https://www.ndis.gov.au" },
  { country: "🇩🇪 Germany", name: "Förderplan (Support Plan)", system: "State (Länder) Education Systems",
    summary: "Germany has a dual system of special schools (Förderschulen) and inclusive education. Each child with special needs has a Förderplan.",
    url: "https://www.kmk.org/themen/bildung-in-der-digitalen-welt/inklusion.html" },
  { country: "🇫🇷 France", name: "Projet Personnalisé de Scolarisation (PPS)", system: "MDPH (Maison Départementale des Personnes Handicapées)",
    summary: "The PPS is developed by the MDPH and specifies the educational accommodations and support services for students with disabilities.",
    url: "https://www.service-public.fr/particuliers/vosdroits/F21392" },
  { country: "🇮🇱 Israel", name: "Individual Education Program (תוכנית חינוכית יחידנית)", system: "Ministry of Education",
    summary: "Israel's special education law provides for individualized programs for students with disabilities in both special and mainstream settings.",
    url: "https://edu.gov.il/special-education" },
  { country: "🇨🇷 Costa Rica", name: "Adecuación Curricular", system: "Ministerio de Educación Pública",
    summary: "Costa Rica provides curricular adaptations (adecuaciones curriculares) for students with special needs within the regular education system.",
    url: "https://www.mep.go.cr" },
  { country: "🌍 Other Countries", name: "Varies by country", system: "National Education Ministries",
    summary: "Most countries that have ratified the UN CRPD have some form of individualized support for students with disabilities. Contact your national education ministry.",
    url: "https://www.un.org/development/desa/disabilities/convention-on-the-rights-of-persons-with-disabilities.html" },
];

const KEY_RIGHTS = [
  { title: "Free Appropriate Public Education (FAPE)", desc: "Your child is entitled to a free education that meets their unique needs. 'Appropriate' means specially designed instruction, not the best possible education." },
  { title: "Least Restrictive Environment (LRE)", desc: "Students with disabilities must be educated alongside non-disabled peers to the maximum extent appropriate." },
  { title: "Individualized Education", desc: "The IEP must be tailored to your child's unique needs — not a one-size-fits-all approach." },
  { title: "Parent Participation", desc: "You are a full, equal member of the IEP team. Your input must be considered and documented." },
  { title: "Procedural Safeguards", desc: "You have the right to prior written notice, consent, access to records, mediation, state complaints, and due process hearings." },
  { title: "Independent Educational Evaluation (IEE)", desc: "If you disagree with the school's evaluation, you can request an IEE at school expense." },
];

export default function IEPGuidePage() {
  const [expandedStep, setExpandedStep] = useState<number | null>(1);
  const [showGlobal, setShowGlobal] = useState(false);

  return (
    <>
    <SEO title="IEP Guide — Ability Village" description="Complete guide to Individualized Education Programs (IEP) — your rights, the process, and how to advocate for your child." url="/iep-guide" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero */}
        <section className="py-12" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="h-5 w-5 text-blue-400" />
                <span className="text-blue-300 text-sm font-semibold uppercase tracking-widest">IEP Guide</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                The IEP: Your Complete Guide
              </h1>
              <p className="text-gray-300 text-lg mb-4">
                The Individualized Education Program (IEP) is one of the most powerful tools available to families of children with disabilities. This guide walks you through every step — from requesting an evaluation to resolving disputes.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#steps" className="px-5 py-2.5 rounded-xl text-white font-semibold text-sm transition-colors"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                  IEP Step-by-Step Guide
                </a>
                <a href="#rights" className="px-5 py-2.5 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors">
                  Your Legal Rights
                </a>
                <button onClick={() => setShowGlobal(true)}
                  className="px-5 py-2.5 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors flex items-center gap-2">
                  <Globe className="h-4 w-4" /> Global Equivalents
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="container py-10">
          {/* Key rights */}
          <section id="rights" className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Your 6 Core Legal Rights Under IDEA
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {KEY_RIGHTS.map(right => (
                <div key={right.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="h-4 w-4 text-teal-500 shrink-0" />
                    <h3 className="font-semibold text-gray-900 text-sm">{right.title}</h3>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">{right.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Step-by-step */}
          <section id="steps" className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              The IEP Process: Step by Step
            </h2>
            <div className="space-y-3">
              {IEP_STEPS.map(step => {
                const Icon = step.icon;
                const isOpen = expandedStep === step.n;
                return (
                  <div key={step.n} className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
                    <button onClick={() => setExpandedStep(isOpen ? null : step.n)}
                      className="w-full flex items-center gap-4 p-4 text-left hover:bg-gray-50 transition-colors">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white text-sm font-bold"
                        style={{ backgroundColor: step.color }}>
                        {step.n}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-sm">{step.title}</h3>
                        {!isOpen && <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{step.summary}</p>}
                      </div>
                      {isOpen ? <ChevronUp className="h-4 w-4 text-gray-400 shrink-0" /> : <ChevronDown className="h-4 w-4 text-gray-400 shrink-0" />}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-5 border-t border-gray-50">
                        <p className="text-sm text-gray-700 mt-3 mb-4 leading-relaxed">{step.summary}</p>
                        <ul className="space-y-1.5 mb-4">
                          {step.details.map(d => (
                            <li key={d} className="flex items-start gap-2 text-sm text-gray-600">
                              <CheckCircle className="h-4 w-4 text-teal-500 mt-0.5 shrink-0" /> {d}
                            </li>
                          ))}
                        </ul>
                        <div className="rounded-xl bg-blue-50 p-3 mb-3">
                          <p className="text-xs font-semibold text-blue-700 mb-1 flex items-center gap-1">
                            <Lightbulb className="h-3 w-3" /> Pro Tip
                          </p>
                          <p className="text-xs text-blue-700 leading-relaxed">{step.tips}</p>
                        </div>
                        <div className="rounded-xl bg-orange-50 p-3">
                          <p className="text-xs font-semibold text-orange-700 mb-1 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" /> Know Your Rights
                          </p>
                          <p className="text-xs text-orange-700 leading-relaxed">{step.warning}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Global equivalents */}
          <section className="mb-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Global Equivalents
              </h2>
              <span className="text-sm text-gray-500">Ability Village covers 4+ countries</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {GLOBAL_EQUIVALENTS.map(eq => (
                <div key={eq.country} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <p className="text-sm font-bold text-gray-900">{eq.country}</p>
                      <p className="text-xs font-semibold text-teal-600">{eq.name}</p>
                      <p className="text-xs text-gray-500">{eq.system}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-2">{eq.summary}</p>
                  <a href={eq.url} target="_blank" rel="noopener noreferrer"
                    className="text-xs text-teal-600 hover:underline flex items-center gap-1">
                    <ExternalLink className="h-3 w-3" /> Official Resource
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Resources */}
          <section className="rounded-2xl border border-teal-100 bg-teal-50 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Key Resources</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { label: "Wrightslaw — Special Ed Law", url: "https://www.wrightslaw.com", desc: "The definitive resource for special education law and advocacy" },
                { label: "PACER Center", url: "https://www.pacer.org", desc: "Parent Training and Information Center with IEP guides and templates" },
                { label: "Parent Training Centers", url: "https://www.parentcenterhub.org/find-your-center/", desc: "Find your state's free parent training and information center" },
                { label: "Understood.org — IEP Guide", url: "https://www.understood.org/en/articles/understanding-individualized-education-programs", desc: "Plain-language IEP guides for parents" },
                { label: "COPAA — Council of Parent Attorneys", url: "https://www.copaa.org", desc: "Find a special education attorney or advocate" },
                { label: "Ability Village Advocates", url: "/advocates", desc: "Find IEP advocates and special education attorneys near you" },
                { label: "Medical vs. Educational Disability", url: "/guides/medical-vs-educational-disability", desc: "Understand diagnosis, IEP eligibility, and 504 access supports" },
              ].map(r => (
                <a key={r.url} href={r.url.startsWith("/") ? r.url : r.url} target={r.url.startsWith("/") ? "_self" : "_blank"} rel="noopener noreferrer"
                  className="flex flex-col gap-1 rounded-xl bg-white p-3 shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-sm font-semibold text-teal-700 flex items-center gap-1">
                    <ExternalLink className="h-3 w-3" /> {r.label}
                  </span>
                  <span className="text-xs text-gray-500">{r.desc}</span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
}
