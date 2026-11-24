/* IEP Meeting Prep Wizard
 * Enter child's condition, age, and state → get a customized checklist of:
 * - What to bring to the IEP meeting
 * - Questions to ask the school team
 * - Accommodations to request
 * - Your legal rights
 * Printable and shareable.
 */
import { useEffect, useState, useMemo, useId } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { conditions } from "@/data/conditions";
import { ChevronLeft, ChevronRight, Printer, CheckCircle, HelpCircle, Scale, Wrench, ArrowRight, RotateCcw } from "lucide-react";
import { useLocalDraft } from "@/hooks/useLocalDraft";

const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware",
  "Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky",
  "Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi",
  "Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico",
  "New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania",
  "Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont",
  "Virginia","Washington","West Virginia","Wisconsin","Wyoming","Washington D.C."
];

const AGE_GROUPS = [
  { value: "early", label: "Ages 3–5 (Preschool / Early Childhood)" },
  { value: "elementary", label: "Ages 6–11 (Elementary School)" },
  { value: "middle", label: "Ages 12–14 (Middle School)" },
  { value: "transition", label: "Ages 14–21 (Transition Age)" },
];

interface PrepAnswers { condition: string; conditionName: string; ageGroup: string; state: string; }

interface IepPrepDraft { step: number; answers: Partial<PrepAnswers>; conditionSearch: string; checkedItems: string[]; }

interface ChecklistItem { text: string; note?: string; }
interface Section { title: string; icon: React.ReactNode; color: string; items: ChecklistItem[]; }

function buildChecklist(answers: PrepAnswers): Section[] {
  const { conditionName, ageGroup, state } = answers;
  const isTransition = ageGroup === "transition";
  const isEarly = ageGroup === "early";
  const condLabel = conditionName || "your child's disability";

  const sections: Section[] = [
    {
      title: "What to Bring",
      icon: <Wrench className="h-5 w-5" />,
      color: "oklch(0.48 0.12 192)",
      items: [
        { text: "Copy of your child's most recent IEP (if this is a review meeting)" },
        { text: "Any recent evaluations, assessments, or medical reports related to " + condLabel },
        { text: "Notes from teachers, therapists, or doctors about your child's progress" },
        { text: "A list of your child's strengths, challenges, and goals" },
        { text: "Documentation of any concerns you want to address" },
        { text: "A trusted advocate, friend, or family member (you have the right to bring support)" },
        { text: "A notebook and pen to take notes during the meeting" },
        ...(isTransition ? [
          { text: "Any vocational assessments or transition evaluations", note: "Required for transition-age students" },
          { text: "Your child's preferences for post-secondary education, employment, and living", note: "Student voice must be included in transition IEPs" },
        ] : []),
      ],
    },
    {
      title: "Questions to Ask the School Team",
      icon: <HelpCircle className="h-5 w-5" />,
      color: "oklch(0.72 0.15 55)",
      items: [
        { text: `How is my child performing on their current IEP goals for ${condLabel}?` },
        { text: "What data are you using to measure progress on each goal?" },
        { text: "What does my child's typical school day look like? How much time is spent in general education?" },
        { text: "What specific accommodations and modifications are being used in the classroom?" },
        { text: "What related services (speech, OT, PT, counseling) is my child receiving, and how often?" },
        { text: "Is my child making meaningful progress? If not, what changes are you proposing?" },
        { text: "What is the least restrictive environment (LRE) placement, and why was it chosen?" },
        ...(isTransition ? [
          { text: "What transition services are being planned for post-secondary education and employment?", note: "Required by IDEA at age 14–16" },
          { text: "Has a vocational assessment been completed? What did it show?" },
          { text: "What adult services agencies (DVR, DDD, etc.) should we be connecting with in " + state + "?" },
        ] : []),
        ...(isEarly ? [
          { text: "How will services transition when my child turns 5 and enters kindergarten?", note: "Transition from IDEA Part C to Part B" },
        ] : []),
        { text: "What can I do at home to support my child's IEP goals?" },
        { text: "When is the next IEP review, and what should I expect?" },
      ],
    },
    {
      title: "Accommodations to Request",
      icon: <CheckCircle className="h-5 w-5" />,
      color: "oklch(0.55 0.15 140)",
      items: [
        { text: "Extended time on tests and assignments (1.5x or 2x time)" },
        { text: "Preferential seating (near the teacher, away from distractions)" },
        { text: "Reduced homework load or modified assignments" },
        { text: "Frequent breaks and movement opportunities" },
        { text: "Use of assistive technology (text-to-speech, AAC device, calculator)" },
        { text: "Visual schedules and advance notice of schedule changes" },
        { text: "Quiet testing environment or small group testing" },
        { text: "Sensory accommodations (noise-canceling headphones, fidget tools, lighting adjustments)" },
        { text: "Behavior support plan (BIP) if behavior is impacting learning" },
        { text: "Social skills support and peer interaction opportunities" },
        ...(isTransition ? [
          { text: "Work-based learning experiences and internship opportunities", note: "Transition accommodation" },
          { text: "Self-advocacy training and independent living skills instruction", note: "Transition accommodation" },
        ] : []),
        { text: "Regular communication between school and home (weekly progress notes)" },
      ],
    },
    {
      title: "Your Legal Rights",
      icon: <Scale className="h-5 w-5" />,
      color: "oklch(0.55 0.15 260)",
      items: [
        { text: "You are an equal member of the IEP team — your input carries the same weight as any professional.", note: "IDEA §300.321" },
        { text: "You have the right to request an IEP meeting at any time — not just at the annual review." },
        { text: "You have the right to receive a copy of the IEP before signing it, and to take time to review it." },
        { text: "You do NOT have to sign the IEP at the meeting — you can take it home and review it first." },
        { text: "You have the right to request an Independent Educational Evaluation (IEE) if you disagree with the school's evaluation, at no cost to you.", note: "IDEA §300.502" },
        { text: "If you disagree with the IEP, you can write 'I disagree with this IEP' before signing, which preserves your rights while allowing services to continue." },
        { text: "You have the right to bring an advocate, attorney, or support person to any IEP meeting." },
        { text: "You can request mediation or file a state complaint if you believe the school is not following IDEA.", note: `Contact ${state} Department of Education for your state's complaint process` },
        { text: "Prior Written Notice (PWN): The school must notify you in writing before making any changes to your child's IEP, placement, or services.", note: "IDEA §300.503" },
        ...(isTransition ? [
          { text: "Your child must be invited to their own IEP meeting once transition planning begins.", note: "IDEA §300.321(b)" },
        ] : []),
      ],
    },
  ];

  return sections;
}

export default function IEPPrepWizardPage() {
  const controlId = useId();
  const { value: storedDraft, setValue: setStoredDraft, clear: clearStoredDraft, lastSavedAt } = useLocalDraft<IepPrepDraft>({
    key: "av-iep-prep-draft:v1",
    initialValue: { step: 1, answers: {}, conditionSearch: "", checkedItems: [] },
    isValid: (value): value is IepPrepDraft => Boolean(value && typeof value === "object" && "step" in value && "answers" in value),
  });
  const [step, setStep] = useState(() => storedDraft.step || 1);
  const [answers, setAnswers] = useState<Partial<PrepAnswers>>(() => storedDraft.answers || {});
  const [conditionSearch, setConditionSearch] = useState(() => storedDraft.conditionSearch || "");
  const [checkedItems, setCheckedItems] = useState<Set<string>>(() => new Set(storedDraft.checkedItems || []));

  useEffect(() => {
    setStoredDraft({ step, answers, conditionSearch, checkedItems: Array.from(checkedItems) });
  }, [answers, checkedItems, conditionSearch, setStoredDraft, step]);

  const filteredConditions = useMemo(() =>
    conditionSearch.length < 2 ? [] :
    conditions.filter(c => c.name.toLowerCase().includes(conditionSearch.toLowerCase())).slice(0, 8),
    [conditionSearch]
  );

  const sections = step === 4 ? buildChecklist(answers as PrepAnswers) : [];
  const hasStartedDraft = Boolean(answers.condition || answers.ageGroup || answers.state || conditionSearch || checkedItems.size);

  const toggleItem = (key: string) => {
    setCheckedItems(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key); else next.add(key);
      return next;
    });
  };

  const continueFromCondition = () => {
    const conditionName = answers.conditionName || conditionSearch.trim() || "my child's disability";
    setAnswers((current) => ({ ...current, condition: current.condition || "other", conditionName }));
    setStep(2);
  };

  const totalItems = sections.reduce((sum, s) => sum + s.items.length, 0);
  const checkedCount = checkedItems.size;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <SEO
        title="IEP Meeting Prep Wizard — Free Checklist"
        description="Enter your child's condition, age, and state to get a customized IEP meeting checklist: what to bring, questions to ask, accommodations to request, and your legal rights."
        url="https://abilityvillage.com/iep-prep"
        breadcrumbs={[
          { name: "Education Resource Hub", url: "https://abilityvillage.com/education" },
          { name: "IEP Meeting Prep Wizard", url: "https://abilityvillage.com/iep-prep" },
        ]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How to Prepare for an IEP Meeting",
          "description": "A step-by-step guide to preparing for your child's IEP meeting — from gathering documents to knowing your legal rights.",
          "url": "https://abilityvillage.com/iep-prep",
          "totalTime": "PT15M",
          "estimatedCost": { "@type": "MonetaryAmount", "currency": "USD", "value": "0" },
          "step": [
            { "@type": "HowToStep", "position": 1, "name": "Enter your child's condition", "text": "Select your child's primary disability or special needs condition. This customizes the checklist with condition-specific accommodations and therapy recommendations.", "url": "https://abilityvillage.com/iep-prep" },
            { "@type": "HowToStep", "position": 2, "name": "Select your child's age group", "text": "Choose your child's age group (Preschool, Elementary, Middle School, or Transition Age). Age determines which IDEA rights and transition planning requirements apply.", "url": "https://abilityvillage.com/iep-prep" },
            { "@type": "HowToStep", "position": 3, "name": "Choose your state", "text": "Select your US state to include state-specific special education regulations, complaint procedures, and parent training center contacts in your checklist.", "url": "https://abilityvillage.com/iep-prep" },
            { "@type": "HowToStep", "position": 4, "name": "Review your personalized IEP checklist", "text": "Get a customized checklist covering documents to bring, questions to ask about goals and services, accommodations to request, and your legal rights under IDEA. Print or save it before your meeting.", "url": "https://abilityvillage.com/iep-prep" }
          ],
          "tool": [
            { "@type": "HowToTool", "name": "Child's current IEP (if available)" },
            { "@type": "HowToTool", "name": "Recent evaluation reports" }
          ],
          "supply": [
            { "@type": "HowToSupply", "name": "Printed checklist from this wizard" },
            { "@type": "HowToSupply", "name": "Pen and notepad for the meeting" }
          ]
        }}
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="py-14" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <nav className="flex items-center gap-1.5 text-sm mb-5" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/education" className="hover:text-white transition-colors">Education Resource Hub</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white">IEP Prep Wizard</span>
            </nav>
            <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-white mb-3" style={{ backgroundColor: "oklch(0.72 0.15 55)", color: "oklch(0.22 0.06 240)" }}>Free Tool</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>IEP Meeting Prep Wizard</h1>
            <p className="text-gray-300 text-lg max-w-xl">Get a customized checklist for your next IEP meeting — what to bring, questions to ask, accommodations to request, and your legal rights.</p>
          </div>
        </section>

          <div className="container py-12">
            {lastSavedAt && hasStartedDraft && (
              <div className="mx-auto mb-5 flex max-w-2xl items-center justify-end gap-1.5 text-xs text-gray-600">
                <CheckCircle className="h-3.5 w-3.5 text-teal-600" /> Saved on this device
              </div>
            )}
          {step === 1 && (
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center gap-2 mb-6">
                {[1,2,3].map(i => <div key={i} className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: i < 1 ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }} />)}
                <span className="text-xs text-gray-600 font-medium flex-shrink-0">1/3</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}><label htmlFor={`${controlId}-condition`}>What is your child's primary disability or condition?</label></h2>
              <p id={`${controlId}-condition-hint`} className="text-sm text-gray-600 mb-3">Optional — leave blank to use a general checklist.</p>
              <div className="relative mb-4">
                <input id={`${controlId}-condition`} aria-describedby={`${controlId}-condition-hint`} autoFocus type="text" placeholder="Search conditions (e.g. Autism, ADHD, Down Syndrome...)" value={conditionSearch} onChange={e => setConditionSearch(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white" />
              </div>
              {filteredConditions.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                  {filteredConditions.map(c => (
                    <button key={c.slug} aria-pressed={answers.condition === c.slug} onClick={() => { setAnswers(a => ({ ...a, condition: c.slug, conditionName: c.name })); setConditionSearch(c.name); }}
                      className="flex items-center gap-3 p-3 rounded-xl border-2 bg-white hover:border-teal-400 hover:shadow-sm transition-all text-left"
                      style={{ borderColor: answers.condition === c.slug ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }}
                    >
                      <span className="text-sm font-medium text-gray-800">{c.name}</span>
                    </button>
                  ))}
                </div>
              )}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button onClick={() => { setAnswers(a => ({ ...a, condition: "other", conditionName: conditionSearch || "my child's disability" })); continueFromCondition(); }} className="text-sm text-gray-600 hover:text-gray-600 transition-colors underline">Skip / Use general checklist</button>
                <button onClick={continueFromCondition} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 active:scale-[0.97]" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center gap-2 mb-6">
                {[1,2,3].map(i => <div key={i} className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: i < 2 ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }} />)}
                <span className="text-xs text-gray-600 font-medium flex-shrink-0">2/3</span>
              </div>
              <h2 id={`${controlId}-age-label`} className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>What age group is your child in?</h2>
              <p id={`${controlId}-age-hint`} className="text-sm text-gray-600 mb-3">Required — select an age group to continue.</p>
              <div role="group" aria-labelledby={`${controlId}-age-label`} aria-describedby={`${controlId}-age-hint`} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AGE_GROUPS.map(a => (
                  <button key={a.value} aria-pressed={answers.ageGroup === a.value} onClick={() => { setAnswers(prev => ({ ...prev, ageGroup: a.value })); }}
                    className="p-4 rounded-2xl border-2 bg-white text-sm font-semibold text-gray-700 hover:border-teal-400 hover:shadow-sm transition-all text-left active:scale-[0.97]"
                    style={{ borderColor: answers.ageGroup === a.value ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }}
                  >{a.label}</button>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between gap-3">
                <button onClick={() => setStep(1)} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"><ChevronLeft className="h-4 w-4" /> Back</button>
                <button onClick={() => setStep(3)} disabled={!answers.ageGroup} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-50 hover:-translate-y-0.5 active:scale-[0.97]" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>Next <ChevronRight className="h-4 w-4" /></button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center gap-2 mb-6">
                {[1,2,3].map(i => <div key={i} className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: i < 3 ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }} />)}
                <span className="text-xs text-gray-600 font-medium flex-shrink-0">3/3</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}><label htmlFor={`${controlId}-state`}>What state are you in?</label></h2>
              <p id={`${controlId}-state-hint`} className="text-sm text-gray-600 mb-3">Required — select your state to generate the checklist.</p>
              <select id={`${controlId}-state`} aria-describedby={`${controlId}-state-hint`} aria-required="true" value={answers.state ?? ""} onChange={e => setAnswers(a => ({ ...a, state: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white mb-4"
              >
                <option value="">Select your state...</option>
                {US_STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <div className="flex items-center justify-between gap-3">
                <button onClick={() => setStep(2)} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"><ChevronLeft className="h-4 w-4" /> Back</button>
                <button
                  onClick={() => setStep(4)}
                  disabled={!answers.state}
                  className="rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-50 hover:-translate-y-0.5 active:scale-[0.97]"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  Generate My Checklist <ArrowRight className="ml-1 inline h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Your IEP Prep Checklist</h2>
                  <p className="text-gray-500 text-sm mt-1">
                    For {answers.conditionName} · {AGE_GROUPS.find(a => a.value === answers.ageGroup)?.label} · {answers.state}
                    {checkedCount > 0 && <span className="ml-2 font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>· {checkedCount}/{totalItems} checked</span>}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors print:hidden">
                    <Printer className="h-4 w-4" /> Print
                  </button>
                  <button onClick={() => { clearStoredDraft(); setStep(1); setAnswers({}); setConditionSearch(""); setCheckedItems(new Set()); }} className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-gray-600 hover:text-gray-600 transition-colors hover:bg-gray-100 print:hidden">
                    <RotateCcw className="h-4 w-4" /> Redo
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                {sections.map(section => (
                  <div key={section.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-50" style={{ backgroundColor: `${(section.color as string).replace(")", " / 0.06)")}` }}>
                      <span style={{ color: section.color as string }}>{section.icon}</span>
                      <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{section.title}</h3>
                    </div>
                    <ul className="divide-y divide-gray-50">
                      {section.items.map((item, idx) => {
                        const key = `${section.title}-${idx}`;
                        const checked = checkedItems.has(key);
                        return (
                          <li key={key} className="hover:bg-gray-50 transition-colors">
                            <label className="flex items-start gap-3 px-5 py-3.5 cursor-pointer">
                              <input type="checkbox" checked={checked} onChange={() => toggleItem(key)} className="w-5 h-5 flex-shrink-0 mt-0.5 accent-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700" />
                              <span className="flex-1">
                                <span className={`block text-sm text-gray-800 ${checked ? "line-through" : ""}`}>{item.text}</span>
                                {item.note && <span className="block text-xs text-gray-600 mt-0.5 italic">{item.note}</span>}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 rounded-2xl text-center" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
                <p className="text-white font-semibold mb-2">Need an IEP advocate?</p>
                <p className="text-gray-400 text-sm mb-4">Find a certified IEP specialist or disability advocate in our directory who can attend the meeting with you.</p>
                <Link href="/advocates/iep" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.72 0.15 55)", color: "oklch(0.22 0.06 240)" }}>
                  Find an IEP Advocate <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
