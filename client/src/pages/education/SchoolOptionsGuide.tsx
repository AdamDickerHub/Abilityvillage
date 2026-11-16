/* Ability Village — Supportive Minds™ School Options Parent Guide
   Education Resource Hub sub-page
   Content used with permission from Supportive Minds™
*/
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { ArrowLeft, Printer, ExternalLink, CheckSquare, AlertTriangle, CheckCircle2, BookOpen, Users, Shield, Heart, Star, ChevronRight } from "lucide-react";
import { Download, Share2 } from "lucide-react";
import React from "react";

const AFFILIATE_TAG = "specialnee06a-20";
const SCHOOL_BOOKS = [
  { asin: "0814436250", title: "From Emotions to Advocacy: The Special Education Survival Guide", author: "Pam Wright & Pete Wright", rating: 4.8, reviewCount: "1,200+ reviews", ageGroup: "Parents" },
  { asin: "1935274058", title: "Wrightslaw: All About IEPs", author: "Pam Wright & Pete Wright", rating: 4.7, reviewCount: "900+ reviews", ageGroup: "Parents" },
  { asin: "0807766445", title: "The Everyday Advocate: Standing Up for Your Child with Autism", author: "Areva Martin", rating: 4.6, reviewCount: "500+ reviews", ageGroup: "Parents" },
  { asin: "1598572717", title: "Negotiating the Special Education Maze", author: "Winifred Anderson et al.", rating: 4.7, reviewCount: "700+ reviews", ageGroup: "Parents" },
  { asin: "1935274139", title: "Wrightslaw: Special Education Law", author: "Pam Wright & Pete Wright", rating: 4.8, reviewCount: "1,100+ reviews", ageGroup: "Advocates" },
  { asin: "0807766429", title: "The Complete IEP Guide", author: "Lawrence Siegel", rating: 4.5, reviewCount: "400+ reviews", ageGroup: "Parents" },
];

const HUB_COLOR = "oklch(0.55 0.16 80)";
const HUB_BG = "oklch(0.97 0.02 80)";

function ShareGuideButton() {
  const [copied, setCopied] = React.useState(false);
  const url = "https://abilityvillage.com/education/school-options-guide";
  const text = "Free parent guide: 19 school options for children with disabilities, ABA questions, red flags, and a step-by-step decision process. Via @AbilityVillage";

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "School Options Parent Guide — Supportive Minds™", text, url });
        return;
      } catch { /* user cancelled */ }
    }
    // Fallback: open Twitter intent
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(tweetUrl, "_blank", "noopener,noreferrer,width=600,height=400");
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <button
      onClick={handleShare}
      className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all hover:opacity-90 shadow-lg border"
      style={{ backgroundColor: copied ? "oklch(0.60 0.15 140)" : "rgba(255,255,255,0.15)", borderColor: "rgba(255,255,255,0.3)", color: "white" }}
    >
      {copied
        ? <><Share2 className="h-4 w-4" /> Shared!</>
        : <><Share2 className="h-4 w-4" /> Share this guide</>
      }
    </button>
  );
}

const SCHOOL_OPTIONS = [
  { name: "Traditional public school", desc: "Neighborhood district school with access to general education, special education evaluation, IEP or 504 supports, specialists, transportation, and extracurriculars.", note: "Ask about class size, staff training, sensory supports, discipline, communication, inclusion, and whether the IEP is consistently implemented." },
  { name: "Public charter school", desc: "Publicly funded school with its own mission or teaching model.", note: "Confirm special education capacity, transportation, enrollment rules, staff stability, and whether the model truly fits your child." },
  { name: "Magnet school", desc: "Public school centered on a specialty such as arts, science, technology, language, or career preparation.", note: "Consider entrance requirements, workload, transportation, accommodations, and alignment with strengths and interests." },
  { name: "Private school", desc: "Independently operated, tuition-based education; may offer small classes or a distinct philosophy.", note: "Do not assume stronger disability services. Ask exactly what supports are available, what they cost, and what legal protections apply." },
  { name: "Faith-based school", desc: "Private education that integrates religious beliefs and instruction.", note: "Evaluate value alignment, disability understanding, discipline, accommodations, inclusion, and special education experience." },
  { name: "Specialized special education school", desc: "Program designed for particular disabilities or support needs, including autism, communication, learning, sensory, physical, or intellectual disabilities.", note: "Look for academics, communication, regulation, independence, dignity, family partnership, peer access, and a transition plan—not compliance alone." },
  { name: "Therapeutic school", desc: "Education combined with mental-health, behavioral, or clinical support.", note: "Review credentials, academics, trauma-informed practice, family involvement, restraint/seclusion policies, outcomes, and reintegration planning." },
  { name: "Montessori school", desc: "Hands-on, self-paced learning that emphasizes independence and mixed-age classrooms.", note: "Observe how much direct instruction is available and whether the school can support communication, executive functioning, regulation, and disability needs." },
  { name: "Waldorf school", desc: "Rhythm-based education emphasizing imagination, nature, storytelling, creativity, and practical activity.", note: "Ask about academic pacing, technology, disability accommodations, and compatibility with your child's learning needs." },
  { name: "Online public school", desc: "Tuition-free public education completed mainly at home, often with licensed teachers and public-school requirements.", note: "Consider screen tolerance, adult support, therapies, movement, executive functioning, social connection, IEP delivery, and attendance expectations." },
  { name: "Private online school", desc: "Tuition-based virtual education with varied flexibility and course offerings.", note: "Verify accreditation, credit transfer, diploma requirements, teacher access, disability support, workload, and total cost." },
  { name: "Homeschool", desc: "Parent-directed education built around the child's pace, interests, regulation, and daily life.", note: "Check state law, curriculum, reporting, testing, time, finances, social opportunities, therapies, records, and caregiver capacity." },
  { name: "Homeschool cooperative", desc: "Homeschool families sharing classes, instruction, activities, and community.", note: "Ask about accessibility, parent responsibilities, behavior expectations, inclusion, group size, and safety." },
  { name: "Microschool", desc: "Small learning community offering personalized or mixed-age instruction.", note: "Verify legal status, qualifications, curriculum, disability support, tuition, oversight, records, and long-term stability." },
  { name: "Hybrid school", desc: "A planned combination of in-person school and learning at home.", note: "Clarify who is responsible for instruction, attendance, accommodations, technology, transportation, and progress monitoring." },
  { name: "Alternative school", desc: "A different structure for students who have struggled in traditional settings.", note: "Investigate safety, academics, discipline, mental-health support, graduation outcomes, peer climate, and why students are referred." },
  { name: "Career and technical education", desc: "Academic learning paired with hands-on preparation in fields such as health, trades, technology, culinary arts, agriculture, manufacturing, or public safety.", note: "Consider interests, accessibility, transportation, safety, accommodations, credentials, work-based learning, and graduation requirements." },
  { name: "Dual enrollment / postsecondary", desc: "Eligible high-school students take college or technical courses for secondary and/or college credit.", note: "Evaluate readiness, executive-function support, disability accommodations, transportation, credit transfer, workload, and emotional fit." },
  { name: "Self-directed learning / unschooling", desc: "Homeschool approach guided largely by interests, projects, everyday life, and natural curiosity.", note: "Families remain responsible for following state law, maintaining records, and ensuring the child receives an appropriate breadth of learning." },
];

const DECISION_AREAS = [
  { area: "Physical and emotional safety", question: "Can my child be safe without fear, humiliation, avoidable restraint, or chronic overwhelm?" },
  { area: "Belonging", question: "Will my child be respected, included, known, and allowed to be authentically themselves?" },
  { area: "Communication access", question: "Will all communication methods—including AAC—be honored across the entire day?" },
  { area: "Regulation and sensory support", question: "Are breaks, movement, quiet spaces, predictable transitions, and co-regulation built in rather than earned?" },
  { area: "Academic fit", question: "Can instruction meet the child's actual level and teach both strengths and gaps without lowering expectations unfairly?" },
  { area: "Disability support", question: "Can the program deliver accommodations, therapies, assistive technology, medical supports, and individualized instruction?" },
  { area: "Response to distress", question: "Do adults investigate the cause and teach missing skills, or default to punishment and compliance?" },
  { area: "Peer experience", question: "Are there realistic opportunities for friendship, inclusion, collaboration, and supported social learning?" },
  { area: "Staff quality", question: "Are staff trained, supported, stable, supervised, and able to explain what they do and why?" },
  { area: "Family partnership", question: "Are parents respected as team members, informed promptly, and involved in goals and decisions?" },
  { area: "Progress", question: "Is growth measured in academics, communication, safety, regulation, independence, quality of life, and self-advocacy?" },
  { area: "Logistics and sustainability", question: "Can the family maintain the cost, transportation, schedule, technology, supervision, and caregiving load?" },
  { area: "Future pathway", question: "Will the program prepare the child for the next placement, graduation, employment, further education, and adult life?" },
];

const RED_FLAGS = [
  { red: '"We don\'t allow behaviors like that here."', green: "Staff ask what the behavior communicates and what support or skill is missing." },
  { red: "Sensory tools, AAC, food, comfort, or breaks must be earned.", green: "Communication and regulation supports remain available throughout the day." },
  { red: "Goals prioritize eye contact, quiet hands, appearing typical, or unquestioning obedience.", green: "Goals prioritize safety, access, self-advocacy, communication, autonomy, and meaningful independence." },
  { red: "Staff dismiss pain, sleep, GI concerns, trauma, or sensory overload as behavior.", green: "Staff collaborate with families and professionals to rule out underlying causes." },
  { red: "Frequent staff turnover, vague credentials, or unclear supervision.", green: "Stable, trained staff can explain their approach and accept appropriate questions." },
  { red: "Parents cannot observe or receive written policies and data.", green: "Reasonable transparency, clear records, timely communication, and shared decision-making." },
  { red: "Heavy reliance on restraint, seclusion, exclusion, suspension, or planned ignoring.", green: "Prevention, co-regulation, de-escalation, positive supports, recovery, reflection, and teaching." },
  { red: "The program promises to cure autism or guarantees outcomes.", green: "The program describes realistic goals, limitations, progress measures, and transition planning." },
  { red: "Academics disappear because the child has behavioral or communication needs.", green: "The child receives meaningful instruction with appropriate access supports." },
];

const ABA_QUESTIONS = [
  "Is this a recognized school, a therapy provider, or both? Who is legally responsible for education?",
  "Who teaches reading, writing, mathematics, science, and social studies? Are teachers licensed?",
  "How are attendance, progress, records, credits, and transition back to school handled?",
  "Does the child retain an IEP, 504 plan, or other protections? Who pays for therapy and education?",
  "Are AAC, sensory tools, breaks, processing time, and harmless stimming available without being earned?",
  "Can the child say no, pause, request help, or withdraw assent?",
  "Are pain, sleep, medical issues, trauma, sensory overload, and communication barriers investigated before a behavior plan?",
  "Are goals about safety, communication, access, and meaningful independence—or making the child appear less autistic?",
  "What are the policies for physical prompting, restraint, seclusion, planned ignoring, food rewards, and parent observation?",
  "How will the child build authentic peer relationships and use skills outside the clinic?",
];

const TOUR_CHECKLIST = [
  "How adults speak to students—and how students respond to adults",
  "Noise, lighting, smells, crowding, seating, visual clutter, and transition pace",
  "Whether children appear comfortable, engaged, shut down, fearful, or highly controlled",
  "Whether staff notice early signs of overload and offer support before escalation",
  "Availability of quiet spaces, movement, sensory tools, AAC, water, food, and bathroom access",
  "Class size, staffing, substitute coverage, turnover, and access to specialists",
  "How mistakes, refusal, aggression, elopement, shutdown, or crying are handled",
  "Accessibility, transportation, nursing, emergency planning, and parent communication",
  "Whether students have meaningful choices, privacy, dignity, and a voice in their goals",
];

const FINAL_CHECKLIST = [
  "Can my child safely be themselves here?",
  "Will adults understand behavior as communication and respond to the cause—not only the outward action?",
  "Will my child have reliable access to communication, regulation tools, sensory supports, and appropriate instruction?",
  "Will this environment build capability without demanding harmful masking or automatic compliance?",
  "Does my child have a meaningful way to express comfort, concern, refusal, preferences, and goals?",
  "Can our family sustain this option without creating an unmanageable burden?",
  "What evidence would tell us this choice is working—and what would tell us it is time to change course?",
];

export default function SchoolOptionsGuide() {
  return (
    <>
      <SEO
        title="School Options Parent Guide — Supportive Minds™ | Ability Village"
        description="A parent guide to 19 school types, ABA therapy questions, red flags, and a step-by-step decision process for children with disabilities."
        url="https://abilityvillage.com/education/school-options-guide"
        breadcrumbs={[
          { name: "Education Resource Hub", url: "https://abilityvillage.com/education" },
          { name: "School Options Parent Guide", url: "https://abilityvillage.com/education/school-options-guide" },
        ]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "School Options Parent Guide — Supportive Minds™",
          "description": "A parent guide to 19 school types, ABA therapy questions, red flags, and a step-by-step decision process for children with disabilities.",
          "url": "https://abilityvillage.com/education/school-options-guide",
          "datePublished": "2026-08-01",
          "dateModified": "2026-08-08",
          "author": {
            "@type": "Organization",
            "name": "Supportive Minds™",
            "url": "https://abilityvillage.com/education/school-options-guide"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Ability Village",
            "url": "https://abilityvillage.com",
            "logo": {
              "@type": "ImageObject",
              "url": "https://abilityvillage.com/manus-storage/ability-village-emblem-1200_1e841235.webp"
            }
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://abilityvillage.com/education/school-options-guide"
          },
          "keywords": "school options, special education, IEP, ABA therapy, disability school placement, parent guide",
          "about": {
            "@type": "Thing",
            "name": "Special Education School Placement"
          }
        }}
      />
      <Header />
      <main className="min-h-screen pt-[88px]" style={{ backgroundColor: HUB_BG }}>

        {/* Hero */}
        <div className="py-10 print:py-4" style={{ backgroundColor: HUB_COLOR }}>
          <div className="container max-w-4xl">
            <Link href="/education" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors print:hidden">
              <ArrowLeft className="h-4 w-4" /> Back to Education Resource Hub
            </Link>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-3 text-white/90 border border-white/20" style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
                  📚 Education Resource Hub Guide
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Finding the Right Learning Environment for Your Child
                </h1>
                <p className="text-white/80 text-base max-w-2xl">A parent-friendly guide to school choices, therapy options, and child-centered decision-making — by Supportive Minds™</p>
                <div className="mt-4 px-4 py-3 rounded-xl text-sm text-white/90 italic" style={{ backgroundColor: "rgba(255,255,255,0.12)", borderLeft: "3px solid rgba(255,255,255,0.5)" }}>
                  "The goal is not to find the 'best' school. The goal is to find the environment where your child can feel safe, communicate, learn, belong, and make meaningful progress—without being required to hide who they are."
                </div>
              </div>

              <div className="flex flex-col gap-2 print:hidden">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:bg-gray-50 shadow-lg"
                  style={{ color: HUB_COLOR }}
                >
                  <Printer className="h-4 w-4" /> Print / Save as PDF
                </button>
                <button
                  onClick={() => {
                    const title = document.title;
                    document.title = "School-Options-Parent-Guide-SupportiveMinds";
                    window.print();
                    setTimeout(() => { document.title = title; }, 500);
                  }}
                  className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90 shadow-lg"
                  style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
                >
                  <Download className="h-4 w-4" /> Download as PDF
                </button>
                <ShareGuideButton />
              </div>
            </div>
          </div>
        </div>

        <div className="container max-w-4xl py-10 space-y-12">

          {/* Intro */}
          <div className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
            <p className="text-gray-600 leading-relaxed mb-4">
              Families are often told to choose between labels: public, private, therapeutic, homeschool, online, or ABA. Supportive Minds encourages a different starting point: <strong>understand what the child's brain and body need in order to access learning</strong>, then evaluate which environment can consistently provide it.
            </p>
            <p className="text-xs text-gray-400 italic">This guide provides general educational information, not legal, medical, or individualized educational advice. Education laws, attendance requirements, funding, and homeschool rules vary by state. Verify current requirements before withdrawing or enrolling a child.</p>
          </div>

          {/* Section 1: Child Profile */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: HUB_COLOR }}>1</div>
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Begin With the Child — Not the Program</h2>
            </div>
            <p className="text-gray-600 mb-5">A program can be highly rated and still be the wrong fit. Begin by identifying the conditions in which your child is most able to feel safe, stay regulated, communicate, and learn.</p>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm mb-5">
              <h3 className="font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Create Your Child's Learning-and-Regulation Profile</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-gray-100"><th className="text-left py-2 pr-4 font-semibold text-gray-700 w-1/3">Area</th><th className="text-left py-2 font-semibold text-gray-700">What to Notice</th></tr></thead>
                  <tbody className="divide-y divide-gray-50">
                    {[
                      ["Strengths and interests", "What captures attention? What helps your child feel capable and motivated?"],
                      ["Learning style", "Direct teaching, hands-on projects, repetition, visuals, movement, independent work, small groups, or a mixture?"],
                      ["Communication", "Spoken language, AAC, sign, writing, gestures, processing time, gestalt language, or multiple methods?"],
                      ["Sensory environment", "Noise, lighting, crowds, smells, touch, seating, movement, clothing, food, and transitions."],
                      ["Regulation", "Early signs of overload; helpful co-regulation; recovery time; need for breaks, predictability, or reduced demands."],
                      ["Social experience", "Preferred group size, friendship goals, bullying history, masking, social fatigue, and need for supported inclusion."],
                      ["Health and access", "Sleep, pain, GI needs, medication, mobility, feeding, toileting, seizures, fatigue, and appointment schedule."],
                      ["Current supports", "IEP, 504 plan, therapies, assistive technology, transportation, nursing, behavior or safety plans."],
                    ].map(([area, notice]) => (
                      <tr key={area}><td className="py-2.5 pr-4 font-medium text-gray-800 align-top">{area}</td><td className="py-2.5 text-gray-600">{notice}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="rounded-xl p-4 border-l-4 text-sm text-gray-700" style={{ backgroundColor: "oklch(0.97 0.02 80)", borderColor: HUB_COLOR }}>
              <strong className="block mb-1" style={{ color: HUB_COLOR }}>Supportive Minds Lens</strong>
              Behavior is information. Before asking, "How do we stop this?" ask, "What is the child communicating, avoiding, seeking, or unable to do safely yet?"
            </div>
          </section>

          {/* Section 2: School Options */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: HUB_COLOR }}>2</div>
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Your Child's Main Learning Options</h2>
            </div>
            <p className="text-gray-600 mb-5">Availability and terminology differ by location. A school's label tells you less than its actual staffing, practices, culture, and ability to individualize.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SCHOOL_OPTIONS.map(opt => (
                <div key={opt.name} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-2 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{opt.name}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed mb-2">{opt.desc}</p>
                  <p className="text-xs font-medium" style={{ color: HUB_COLOR }}><span className="font-semibold">Look closely:</span> {opt.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: ABA */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: HUB_COLOR }}>3</div>
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>ABA Therapy During School Hours</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm mb-5">
              <div className="rounded-xl p-4 mb-5 text-sm" style={{ backgroundColor: "oklch(0.97 0.04 55)", borderLeft: "4px solid oklch(0.72 0.15 55)" }}>
                <strong className="block mb-1 text-orange-800">Important Distinction</strong>
                <p className="text-orange-900">ABA is a therapy. It is not automatically a school, a full academic program, or a legal substitute for compulsory education. A clinic operating during school hours may still leave the family responsible for enrolling the child in a recognized school or establishing a lawful homeschool arrangement.</p>
              </div>
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Questions for a Full-Day ABA Program</h3>
              <ul className="space-y-2">
                {ABA_QUESTIONS.map((q, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckSquare className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 4: Decision Framework */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: HUB_COLOR }}>4</div>
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Compare Every Option Using the Same Standards</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <table className="w-full text-sm">
                <thead><tr style={{ backgroundColor: HUB_COLOR }}><th className="text-left px-5 py-3 text-white font-semibold">Decision Area</th><th className="text-left px-5 py-3 text-white font-semibold">Ask This Question</th></tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {DECISION_AREAS.map(({ area, question }) => (
                    <tr key={area} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3 font-semibold text-gray-800 align-top w-1/3">{area}</td>
                      <td className="px-5 py-3 text-gray-600">{question}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 5: Tour Checklist */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: HUB_COLOR }}>5</div>
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>What to Observe During a Tour</h2>
            </div>
            <p className="text-gray-600 mb-4">Do not rely only on a presentation or website. Observe ordinary moments: arrival, transitions, correction, unstructured time, distress, lunch, and dismissal.</p>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <ul className="space-y-2 mb-6">
                {TOUR_CHECKLIST.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckSquare className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                    {item}
                  </li>
                ))}
              </ul>
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Questions to Ask</h3>
              <ul className="space-y-2">
                {[
                  "Describe what happens when a child becomes overwhelmed.",
                  "How do you distinguish a skill gap, sensory overload, pain, anxiety, trauma response, and deliberate rule-breaking?",
                  "What supports are available without requiring the child to fail first?",
                  "How are bullying reports investigated and communicated to families?",
                  "What are your restraint, seclusion, suspension, exclusion, and emergency-removal practices? Please provide the policies in writing.",
                  "How do you implement IEPs, 504 plans, AAC, and assistive technology across settings?",
                  "How often will we receive meaningful progress information, and what happens when progress stalls?",
                  "May I speak with families whose children have needs similar to mine?",
                ].map((q, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <ChevronRight className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 6: Red Flags & Green Flags */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: HUB_COLOR }}>6</div>
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Red Flags & Green Flags</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <div className="grid grid-cols-2">
                <div className="px-5 py-3 font-semibold text-sm text-red-700 bg-red-50 border-b border-gray-100 flex items-center gap-2"><AlertTriangle className="h-4 w-4" /> Red Flags — Pause and Investigate</div>
                <div className="px-5 py-3 font-semibold text-sm text-green-700 bg-green-50 border-b border-gray-100 flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Green Flags — Child-Centered Culture</div>
              </div>
              {RED_FLAGS.map(({ red, green }, i) => (
                <div key={i} className="grid grid-cols-2 border-b border-gray-50 last:border-0">
                  <div className="px-5 py-3 text-sm text-red-800 bg-red-50/40 border-r border-gray-100">{red}</div>
                  <div className="px-5 py-3 text-sm text-green-800 bg-green-50/40">{green}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 7: Step-by-Step Decision Process */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: HUB_COLOR }}>7</div>
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>A Step-by-Step Decision Process</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <ol className="space-y-4">
                {[
                  ["Build the child profile", "Write down strengths, needs, triggers, communication, sensory preferences, regulation patterns, health, and current supports."],
                  ["Separate needs from preferences", "Identify non-negotiables, strong preferences, and family capacity constraints."],
                  ["List realistic options", "Based on location, finances, transportation, and the child's profile, identify which school types are actually available."],
                  ["Research each option", "Visit websites, request information, and speak with families who have children with similar needs."],
                  ["Tour and observe", "Use the tour checklist. Ask the hard questions. Request written policies."],
                  ["Apply the decision framework", "Score each option against the 13 decision areas. Note gaps and concerns."],
                  ["Consult your team", "Discuss with therapists, educators, advocates, and the child (in whatever way they can participate)."],
                  ["Verify legal and financial details", "Confirm IEP status, funding, attendance requirements, and any legal implications before withdrawing or enrolling."],
                  ["Make a provisional decision", "Choose the best available option with a clear review date and defined signs that it is or is not working."],
                  ["Monitor and adjust", "Track progress across academics, communication, regulation, health, and family sustainability. Change course when needed."],
                ].map(([step, desc], i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5" style={{ backgroundColor: HUB_COLOR }}>{i + 1}</span>
                    <div>
                      <span className="font-semibold text-gray-900 text-sm">{step}.</span>
                      <span className="text-gray-600 text-sm ml-1">{desc}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Section 9: Final Checklist */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: HUB_COLOR }}>8</div>
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Final Family Reflection</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <ul className="space-y-3">
                {FINAL_CHECKLIST.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckSquare className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-5 p-4 rounded-xl text-sm text-gray-700" style={{ backgroundColor: "oklch(0.97 0.02 80)", borderLeft: "4px solid oklch(0.65 0.15 10)" }}>
                <strong className="block mb-1 text-red-800">When a Placement Is Not Working</strong>
                A difficult adjustment period does not always mean a placement is wrong, but persistent fear, shutdown, aggression, school refusal, regression, unexplained injuries, loss of communication, chronic exhaustion, or a major change in sleep, eating, toileting, or health deserves careful investigation. Document patterns, communicate concerns in writing, request a team meeting or evaluation when appropriate, and seek state-specific advocacy or legal guidance if needed.
              </div>
            </div>
          </section>

          {/* Legal Reminders */}
          <section>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                <Shield className="h-5 w-5" style={{ color: HUB_COLOR }} /> Key Legal and Educational Reminders
              </h3>
              <ul className="space-y-2 text-sm text-gray-700 mb-5">
                {[
                  "Eligible children with disabilities have federal rights to a free appropriate public education through IDEA and/or disability protections under Section 504 when applicable.",
                  "Parent-selected private or therapeutic placements may affect services, funding, procedural protections, and reimbursement.",
                  "A therapy clinic is not automatically an accredited or recognized school.",
                  "Homeschool, compulsory-attendance, reporting, testing, and curriculum requirements vary by state.",
                  "Before withdrawing a child, obtain current information directly from the resident district and state education agency; consider qualified advocacy or legal advice for disputes or complex placements.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <ChevronRight className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                    {item}
                  </li>
                ))}
              </ul>
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Reliable Starting Points</h3>
              <ul className="space-y-2 text-sm">
                {[
                  { label: "U.S. Department of Education — IDEA", href: "https://sites.ed.gov/idea/" },
                  { label: "U.S. Department of Education — FAPE and disability discrimination", href: "https://www.ed.gov/laws-and-policy/civil-rights-laws/disability-discrimination/disability-discrimination-key-issues/disability-discrimination-providing-free-appropriate-public-education-fape" },
                  { label: "U.S. Department of Education — State Contacts", href: "https://www.ed.gov/about/contacts/state" },
                ].map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline text-sm font-medium" style={{ color: HUB_COLOR }}>
                      {label} <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Related Education Resource Hub links */}
          {/* Affiliate Books */}
          <section className="print:hidden">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-1 w-10 rounded-full" style={{ backgroundColor: HUB_COLOR }} />
              <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                📚 Recommended Books for Parents & Advocates
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SCHOOL_BOOKS.map(book => (
                <a
                  key={book.asin}
                  href={`https://www.amazon.com/dp/${book.asin}?tag=${AFFILIATE_TAG}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-3 bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                >
                  <img
                    src={`https://images-na.ssl-images-amazon.com/images/P/${book.asin}.01.MZZZZZZZ.jpg`}
                    alt={book.title}
                    className="w-14 h-18 object-cover rounded-lg shadow-sm flex-shrink-0"
                    style={{ height: "72px" }}
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-semibold px-1.5 py-0.5 rounded text-white mb-1 inline-block" style={{ backgroundColor: HUB_COLOR }}>{book.ageGroup}</span>
                    <h4 className="text-xs font-bold text-gray-900 group-hover:text-yellow-700 leading-snug line-clamp-2 mb-0.5">{book.title}</h4>
                    <p className="text-xs text-gray-500 mb-1">{book.author}</p>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400 text-xs">{"★".repeat(Math.round(book.rating))}</span>
                      <span className="text-xs text-gray-400">{book.reviewCount}</span>
                    </div>
                    <span className="inline-block mt-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg text-white" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                      View on Amazon →
                    </span>
                  </div>
                </a>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-3 text-center">As an Amazon Associate, Ability Village earns from qualifying purchases. This helps keep our resources free.</p>
          </section>
          <section className="print:hidden">
            <h3 className="font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>More from the Education Resource Hub</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: "IEP Meeting Prep Wizard", href: "/iep-prep", icon: BookOpen },
                { label: "Rate My IEP Analyzer", href: "/iep-analyzer", icon: Star },
                { label: "Transition Planning Timeline", href: "/transition-timeline", icon: ChevronRight },
              ].map(({ label, href, icon: Icon }) => (
                <Link key={label} href={href} className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-all group">
                  <Icon className="h-5 w-5 flex-shrink-0" style={{ color: HUB_COLOR }} />
                  <span className="text-sm font-semibold text-gray-800 group-hover:text-gray-600">{label}</span>
                  <ChevronRight className="h-4 w-4 ml-auto text-gray-300 group-hover:text-gray-500" />
                </Link>
              ))}
            </div>
          </section>

        </div>

        {/* Credit footer */}
        <div className="border-t border-gray-200 py-10" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-4 text-white/70 border border-white/20">
              Content Credit
            </div>
            <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Supportive Minds™
            </h3>
            <p className="text-white/70 text-sm max-w-xl mx-auto mb-4">
              This guide was created by <strong className="text-white">Supportive Minds™</strong>, which helps families look beneath behavior, understand nervous-system and communication needs, and make practical, child-centered decisions. Their approach values safety, dignity, connection, regulation, self-advocacy, and meaningful independence.
            </p>
            <p className="text-white/50 text-xs italic">
              "Support starts with understanding. We do not force children to fit systems — we help families evaluate whether systems can support the child."
            </p>
            <p className="text-white/40 text-xs mt-4">
              Used with permission. Content © Supportive Minds™. All rights reserved.
            </p>
          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}
