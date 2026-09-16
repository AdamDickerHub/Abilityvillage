import { Fragment, useEffect, useState } from "react";
import { Check, ClipboardCopy, DollarSign, FileDown, Heart, MessageSquareText, Phone, Printer, Shield, Star, Users, Brain, Accessibility } from "lucide-react";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import SEO from "@/components/SEO";
import { Link } from "wouter";

const EDUCATION_NAV: HubNavItem[] = [
  { label: "Education Resource Hub", href: "/education", icon: Brain },
  { label: "School Options Guide", href: "/education/school-options-guide", icon: Brain },
  { label: "School Questions Checklist", href: "/education/school-questions-checklist", icon: Check },
  { label: "Therapist Questions Checklist", href: "/education/therapist-questions-checklist", icon: Heart },
];

const HUB_COLOR = "oklch(0.65 0.15 10)";
const HUB_BG = "oklch(0.98 0.01 10)";
const LS_KEY = "av-therapist-checklist-v2";
const LEGACY_LS_KEY = "av-therapist-checklist-v1";

type ResponseRating = "good-fit" | "follow-up" | "concern" | "";
type TherapistResponse = { note: string; rating: ResponseRating };
type TherapistData = {
  name: string;
  specialty: string;
  location: string;
  notes: string;
  checked: string[];
  responses: Record<string, TherapistResponse>;
};

type QuestionItem = { id: string; text: string };
type QuestionCategory = {
  category: string;
  icon: typeof Star;
  color: string;
  listenFor: string;
  items: QuestionItem[];
};

function emptyTherapist(): TherapistData {
  return { name: "", specialty: "", location: "", notes: "", checked: [], responses: {} };
}

function normalizeTherapist(value: unknown): TherapistData {
  const source = value && typeof value === "object" ? value as Partial<TherapistData> : {};
  const rawResponses = source.responses && typeof source.responses === "object" ? source.responses : {};
  const responses: Record<string, TherapistResponse> = {};
  Object.entries(rawResponses).forEach(([id, response]) => {
    const entry = response && typeof response === "object" ? response as Partial<TherapistResponse> : {};
    responses[id] = {
      note: typeof entry.note === "string" ? entry.note : "",
      rating: entry.rating === "good-fit" || entry.rating === "follow-up" || entry.rating === "concern" ? entry.rating : "",
    };
  });
  return {
    name: typeof source.name === "string" ? source.name : "",
    specialty: typeof source.specialty === "string" ? source.specialty : "",
    location: typeof source.location === "string" ? source.location : "",
    notes: typeof source.notes === "string" ? source.notes : "",
    checked: Array.isArray(source.checked) ? source.checked.filter((id): id is string => typeof id === "string") : [],
    responses,
  };
}

function loadFromStorage(): TherapistData[] {
  try {
    const raw = localStorage.getItem(LS_KEY) ?? localStorage.getItem(LEGACY_LS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) return [0, 1, 2].map(index => normalizeTherapist(parsed[index]));
  } catch {
    // A corrupt browser draft should never block access to this free tool.
  }
  return [emptyTherapist(), emptyTherapist(), emptyTherapist()];
}

export const THERAPIST_QUESTIONS: QuestionCategory[] = [
  {
    category: "Credentials, Experience & Staffing",
    icon: Star,
    color: "oklch(0.65 0.15 10)",
    listenFor: "A clear license, relevant experience, and a direct answer about who will be in the room with your family.",
    items: [
      { id: "t1", text: "What are your credentials and license type? (SLP, PT, OTR/L, BCBA, LCSW, etc.)" },
      { id: "t2", text: "How many years have you worked with people whose needs are similar to ours?" },
      { id: "t3", text: "What percentage of your current caseload has a similar diagnosis, communication style, or support need?" },
      { id: "t4", text: "Do you have specialized certifications or training relevant to our goals?" },
      { id: "t5", text: "Who will actually deliver most sessions — a licensed therapist, assistant, technician, student, or a mix — and how are they supervised?" },
    ],
  },
  {
    category: "Speech-Language Pathology (SLP)",
    icon: Phone,
    color: "oklch(0.48 0.12 192)",
    listenFor: "Experience with your person's communication style and a plan that treats all communication, including AAC, as meaningful.",
    items: [
      { id: "t6", text: "Do you have experience with AAC (augmentative and alternative communication) devices, sign, picture systems, or communication boards?" },
      { id: "t7", text: "How do you support late talkers, non-speaking people, or people who communicate in more than one way?" },
      { id: "t8", text: "Do you address feeding and swallowing concerns as well as speech and language?" },
      { id: "t9", text: "How will you involve families in communication practice between sessions without making home life feel like therapy all day?" },
    ],
  },
  {
    category: "Occupational Therapy (OT)",
    icon: Brain,
    color: "oklch(0.55 0.16 80)",
    listenFor: "Goals tied to daily life, regulation, participation, and your family's routines — not a one-size-fits-all list of activities.",
    items: [
      { id: "t10", text: "Do you have training in sensory integration or experience supporting sensory processing differences?" },
      { id: "t11", text: "What fine-motor, self-care, play, school, work, or community participation skills would you address?" },
      { id: "t12", text: "Do you work on handwriting, visual-motor skills, executive functioning, or school readiness when those are meaningful goals?" },
      { id: "t13", text: "Can you create a practical sensory or home plan that fits our real daily routines?" },
    ],
  },
  {
    category: "Physical Therapy (PT)",
    icon: Accessibility,
    color: "oklch(0.48 0.14 145)",
    listenFor: "A plan that connects movement goals to safe, meaningful participation at home, school, work, and in the community.",
    items: [
      { id: "t14", text: "What will your physical therapy evaluation assess — mobility, balance, strength, endurance, pain, equipment, or access to everyday activities?" },
      { id: "t15", text: "How will you set movement or mobility goals that matter to the person and family, rather than goals based only on age norms?" },
      { id: "t16", text: "Do you have experience with orthotics, wheelchairs, walkers, transfers, adaptive equipment, or home and school access needs?" },
      { id: "t17", text: "How will you teach us to practice safely between sessions and know when to ask for more help?" },
    ],
  },
  {
    category: "ABA & Behavior Supports",
    icon: Shield,
    color: "oklch(0.55 0.15 260)",
    listenFor: "Respectful, person-centered support with transparent supervision, assent, and goals that improve quality of life rather than suppress harmless differences.",
    items: [
      { id: "t18", text: "Is the program supervised by a Board Certified Behavior Analyst (BCBA), and how often will that clinician observe and adjust the plan?" },
      { id: "t19", text: "What is the ratio of BCBA supervision hours to technician-delivered therapy hours?" },
      { id: "t20", text: "Do you use naturalistic, play-based approaches as well as structured teaching when appropriate?" },
      { id: "t21", text: "How do you honor communication, refusal, breaks, sensory needs, and consent during sessions?" },
      { id: "t22", text: "How will you measure progress toward goals and share that information with us?" },
    ],
  },
  {
    category: "Evaluation, Goals & Continuity",
    icon: MessageSquareText,
    color: "oklch(0.60 0.15 140)",
    listenFor: "A transparent evaluation, goals shaped by the person's and family's priorities, and a plan for reviewing, changing, and eventually completing therapy.",
    items: [
      { id: "t23", text: "What does your evaluation look like, and how will you explain the results in plain language?" },
      { id: "t24", text: "How are goals set, and how will the person’s and family’s priorities drive those goals?" },
      { id: "t25", text: "How will we know whether therapy is helping, and what happens if progress is slower or different than expected?" },
      { id: "t26", text: "How will we know when therapy is complete, needs a planned break, or should transition to another kind of support?" },
      { id: "t27", text: "Can we arrange a trial session or consultation before committing to a longer course of therapy?" },
      { id: "t28", text: "What happens if our therapist leaves, changes schedules, or is unexpectedly unavailable?" },
    ],
  },
  {
    category: "Session Structure & Family Partnership",
    icon: Users,
    color: "oklch(0.60 0.15 140)",
    listenFor: "Specific, realistic communication and a partnership that includes the person receiving services and the people who support them.",
    items: [
      { id: "t29", text: "How long is each session, how often do you recommend meeting, and why is that schedule a good fit?" },
      { id: "t30", text: "Can family members observe sessions or receive coaching to use helpful strategies at home?" },
      { id: "t31", text: "How do you communicate progress — written reports, meetings, a portal, or another method?" },
      { id: "t32", text: "Do you offer after-school, evening, telehealth, in-home, or community-based appointment options?" },
      { id: "t33", text: "Do you offer services in our preferred language or provide a qualified interpreter?" },
    ],
  },
  {
    category: "Insurance, Fees & Logistics",
    icon: DollarSign,
    color: "oklch(0.55 0.15 55)",
    listenFor: "Clear costs, practical scheduling information, and no surprises about coverage, cancellations, or waitlists.",
    items: [
      { id: "t34", text: "Do you accept our insurance, and can someone help us confirm what it covers before services start?" },
      { id: "t35", text: "What is the self-pay rate per session if insurance does not cover the service?" },
      { id: "t36", text: "What is your cancellation policy, current waitlist, and expected timeline to begin?" },
      { id: "t37", text: "Are there additional costs for evaluations, reports, materials, travel, missed visits, or parent meetings?" },
    ],
  },
];

const TOTAL_Q = THERAPIST_QUESTIONS.reduce((total, category) => total + category.items.length, 0);
const ratingConfig: Record<Exclude<ResponseRating, "">, { label: string; className: string }> = {
  "good-fit": { label: "Good fit", className: "border-emerald-500 bg-emerald-50 text-emerald-800" },
  "follow-up": { label: "Ask more", className: "border-amber-600 bg-amber-50 text-amber-900" },
  concern: { label: "Concern", className: "border-rose-500 bg-rose-50 text-rose-800" },
};

export default function TherapistQuestionsChecklist() {
  const [activeTherapist, setActiveTherapist] = useState(0);
  const [therapists, setTherapists] = useState<TherapistData[]>(loadFromStorage);
  const [savedToast, setSavedToast] = useState(false);
  const [sharedToast, setSharedToast] = useState(false);
  const [showCompare, setShowCompare] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(LS_KEY, JSON.stringify(therapists)); } catch { /* browser storage can be unavailable */ }
  }, [therapists]);

  const updateField = (field: keyof Omit<TherapistData, "checked" | "responses">, value: string) => {
    setTherapists(previous => previous.map((therapist, index) => index === activeTherapist ? { ...therapist, [field]: value } : therapist));
  };

  const toggleCheck = (id: string) => {
    setTherapists(previous => previous.map((therapist, index) => {
      if (index !== activeTherapist) return therapist;
      const checked = therapist.checked.includes(id) ? therapist.checked.filter(item => item !== id) : [...therapist.checked, id];
      return { ...therapist, checked };
    }));
  };

  const updateResponse = (id: string, patch: Partial<TherapistResponse>) => {
    setTherapists(previous => previous.map((therapist, index) => {
      if (index !== activeTherapist) return therapist;
      const existing = therapist.responses[id] ?? { note: "", rating: "" as ResponseRating };
      const response: TherapistResponse = { note: patch.note ?? existing.note, rating: patch.rating ?? existing.rating };
      const checked = therapist.checked.includes(id) ? therapist.checked : [...therapist.checked, id];
      return { ...therapist, checked, responses: { ...therapist.responses, [id]: response } };
    }));
  };

  const clearTherapist = (index: number) => setTherapists(previous => previous.map((therapist, therapistIndex) => therapistIndex === index ? emptyTherapist() : therapist));
  const handleSave = () => { setSavedToast(true); window.setTimeout(() => setSavedToast(false), 2500); };
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/education/therapist-questions-checklist`);
      setSharedToast(true);
      window.setTimeout(() => setSharedToast(false), 3000);
    } catch {
      window.prompt("Copy this blank checklist link:", `${window.location.origin}/education/therapist-questions-checklist`);
    }
  };
  const handleStructuredExport = () => {
    window.open("/education/therapist-questions-checklist/export", "_blank", "noopener,noreferrer");
  };

  const current = therapists[activeTherapist];
  const checkedCount = current.checked.length;
  const responseCount = Object.values(current.responses).filter(response => response.note.trim() || response.rating).length;

  return (
    <>
      <SEO
        title="Questions to Ask a Therapist — Therapy Comparison Checklist"
        description="Compare up to three speech, occupational, physical, and ABA therapists with questions, provider-answer notes, decision ratings, and practical guidance."
        url="/education/therapist-questions-checklist"
        breadcrumbs={[
          { name: "Education Resource Hub", url: "https://abilityvillage.com/education" },
          { name: "Questions to Ask a Therapist", url: "https://abilityvillage.com/education/therapist-questions-checklist" },
        ]}
      />
      <HubLayout
        hubTitle="Questions to Ask a Therapist"
        hubTagline="A practical comparison tool for speech, occupational, physical, ABA, and other therapy providers"
        hubColor={HUB_COLOR}
        hubBg={HUB_BG}
        hubIcon={Heart}
        navItems={EDUCATION_NAV}
        rootLabel="Education Resource Hub"
        rootHref="/education"
      >
        <div className="mb-6 p-5 rounded-2xl border border-red-100 bg-red-50">
          <h2 className="font-bold text-gray-900 mb-1">How to use this checklist</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Compare up to three providers. Mark each question when you ask it, then save the provider’s answer and a quick decision rating. Your information stays only in this browser unless you print it. This tool now includes Speech-Language Pathology, Occupational Therapy, Physical Therapy, ABA, and practical questions for any provider.
          </p>
          <div className="flex flex-wrap gap-3 mt-3 text-xs text-gray-600">
            <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-green-600" /> {TOTAL_Q} questions across {THERAPIST_QUESTIONS.length} categories</span>
            <span className="flex items-center gap-1"><MessageSquareText className="h-3.5 w-3.5 text-teal-700" /> Notes and ratings per question</span>
            <span className="flex items-center gap-1"><Printer className="h-3.5 w-3.5 text-blue-600" /> Printable comparison</span>
          </div>
        </div>

        <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Therapist Comparison Checklist</h2>
            <p className="text-sm text-gray-600 mt-1">Compare questions, notes, and your overall impression side by side.</p>
          </div>
          <div className="flex items-center gap-2 print:hidden flex-wrap">
            {savedToast && <span aria-live="polite" className="text-xs font-semibold text-green-700 flex items-center gap-1"><Check className="h-3.5 w-3.5" /> Saved in this browser</span>}
            <button type="button" onClick={() => setShowCompare(value => !value)} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5" style={{ borderColor: HUB_COLOR, color: showCompare ? "white" : HUB_COLOR, backgroundColor: showCompare ? HUB_COLOR : "transparent" }}>
              {showCompare ? "Hide comparison" : "Compare providers"}
            </button>
            <button type="button" onClick={handleSave} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5" style={{ backgroundColor: HUB_COLOR }}>
              <Check className="h-4 w-4" /> Save in this browser
            </button>
            <button type="button" onClick={handleShare} aria-describedby="share-privacy-note" className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5" style={{ borderColor: HUB_COLOR, color: HUB_COLOR }}>
              {sharedToast ? <><Check className="h-4 w-4 text-green-600" /> Blank link copied</> : <><ClipboardCopy className="h-4 w-4" /> Copy blank checklist link</>}
            </button>
            <button type="button" onClick={handleStructuredExport} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
              <FileDown className="h-4 w-4" /> Export structured PDF
            </button>
            <button type="button" onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5" style={{ borderColor: HUB_COLOR, color: HUB_COLOR }}>
              <Printer className="h-4 w-4" /> Print my comparison
            </button>
          </div>
        </div>
        <p id="share-privacy-note" className="print:hidden mb-5 text-xs text-gray-600 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2">
          <strong>Privacy note:</strong> the copied link opens a blank checklist. It never includes therapist names, answers, ratings, or private notes.
        </p>

        {showCompare && (
          <div className="mb-6 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm overflow-x-auto">
            <h3 className="font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Side-by-Side Comparison</h3>
            <p className="text-xs text-gray-600 mb-4">This view stays private to this browser and is included when you print.</p>
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr>
                  <th scope="col" className="text-left py-2 pr-4 font-semibold text-gray-600 min-w-[280px]">Question</th>
                  {therapists.map((therapist, index) => <th scope="col" key={index} className="text-left py-2 px-3 font-semibold text-gray-800 min-w-[180px]">{therapist.name || therapist.specialty || `Therapist ${index + 1}`}</th>)}
                </tr>
              </thead>
              <tbody>
                {THERAPIST_QUESTIONS.map(category => (
                  <Fragment key={category.category}>
                    <tr><td colSpan={4} className="py-2 pt-5"><span className="text-xs font-bold uppercase tracking-wide" style={{ color: category.color }}>{category.category}</span></td></tr>
                    {category.items.map(({ id, text }) => (
                      <tr key={id} className="border-t border-gray-100 align-top">
                        <td className="py-3 pr-4 text-gray-700 leading-relaxed">{text}</td>
                        {therapists.map((therapist, index) => {
                          const response = therapist.responses[id];
                          return <td key={index} className="py-3 px-3 text-gray-700 leading-relaxed">
                            {response?.rating ? <span className={`inline-flex rounded-full border px-2 py-0.5 font-semibold ${ratingConfig[response.rating].className}`}>{ratingConfig[response.rating].label}</span> : therapist.checked.includes(id) ? <span className="inline-flex items-center gap-1 font-semibold text-teal-700"><Check className="w-3.5 h-3.5" /> Asked</span> : <span className="text-gray-400">Not recorded</span>}
                            {response?.note && <p className="mt-1.5 text-gray-600 whitespace-pre-wrap">{response.note}</p>}
                          </td>;
                        })}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-gray-200"><td className="py-3 font-bold text-gray-800">Questions asked / answers saved</td>{therapists.map((therapist, index) => <td key={index} className="py-3 px-3 font-bold" style={{ color: HUB_COLOR }}>{therapist.checked.length}/{TOTAL_Q} · {Object.values(therapist.responses).filter(response => response.note.trim() || response.rating).length} notes</td>)}</tr>
              </tfoot>
            </table>
          </div>
        )}

        <div className="flex gap-2 mb-5 print:hidden">
          {[0, 1, 2].map(index => {
            const therapist = therapists[index];
            const label = therapist.name || therapist.specialty || `Therapist ${index + 1}`;
            const isActive = activeTherapist === index;
            const hasData = therapist.checked.length > 0 || Boolean(therapist.name || therapist.specialty || therapist.notes);
            return <button type="button" key={index} onClick={() => setActiveTherapist(index)} className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all relative ${isActive ? "text-white border-transparent" : "text-gray-700 border-gray-200 bg-white hover:border-red-200"}`} style={isActive ? { backgroundColor: HUB_COLOR } : {}}>{label}{hasData && !isActive && <span aria-label="Information saved" className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ backgroundColor: HUB_COLOR }} />}<span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600"}`}>{therapist.checked.length}/{TOTAL_Q}</span></button>;
          })}
        </div>

        <div className="mb-5 print:hidden">
          <div className="flex items-center justify-between mb-1.5"><span className="text-xs font-semibold text-gray-600">{checkedCount} of {TOTAL_Q} questions asked · {responseCount} answer notes or ratings saved for {current.name || `Therapist ${activeTherapist + 1}`}</span><span className="text-xs font-bold" style={{ color: HUB_COLOR }}>{TOTAL_Q ? Math.round((checkedCount / TOTAL_Q) * 100) : 0}%</span></div>
          <div className="h-2 rounded-full bg-gray-100 overflow-hidden"><div className="h-full rounded-full transition-all duration-300" style={{ width: `${TOTAL_Q ? Math.round((checkedCount / TOTAL_Q) * 100) : 0}%`, backgroundColor: HUB_COLOR }} /></div>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 mb-5 p-4 rounded-2xl border border-gray-100 bg-white shadow-sm">
          <label><span className="text-xs font-semibold text-gray-600 block mb-1">Therapist name</span><input type="text" placeholder="Jane Smith, SLP" value={current.name} onChange={event => updateField("name", event.target.value)} className="w-full px-3 py-2 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 print:border-gray-400" /></label>
          <label><span className="text-xs font-semibold text-gray-600 block mb-1">Specialty or clinic</span><input type="text" placeholder="SLP / Bright Futures Therapy" value={current.specialty} onChange={event => updateField("specialty", event.target.value)} className="w-full px-3 py-2 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 print:border-gray-400" /></label>
          <label><span className="text-xs font-semibold text-gray-600 block mb-1">City, state, or province</span><input type="text" placeholder="Austin, TX" value={current.location} onChange={event => updateField("location", event.target.value)} className="w-full px-3 py-2 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 print:border-gray-400" /></label>
        </div>

        <div className="space-y-5">
          {THERAPIST_QUESTIONS.map(({ category, icon: Icon, color, listenFor, items }) => (
            <section key={category} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm" aria-labelledby={`category-${category.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}>
              <h3 id={`category-${category.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`} className="font-bold text-base mb-1 flex items-center gap-2" style={{ color }}><Icon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />{category}</h3>
              <p className="text-xs text-gray-700 leading-relaxed mb-4 rounded-lg border-l-4 bg-gray-50 px-3 py-2" style={{ borderColor: color }}><strong>Listen for:</strong> {listenFor}</p>
              <ul className="space-y-3">
                {items.map(({ id, text }) => {
                  const isChecked = current.checked.includes(id);
                  const response = current.responses[id] ?? { note: "", rating: "" as ResponseRating };
                  const isExpanded = isChecked || Boolean(response.note || response.rating);
                  return <li key={id} className="rounded-xl border border-gray-200 p-3.5 transition-colors hover:border-gray-300">
                    <div className="flex items-start gap-3">
                      <button type="button" onClick={() => toggleCheck(id)} aria-pressed={isChecked} aria-label={`${isChecked ? "Mark as not asked" : "Mark as asked"}: ${text}`} className={`w-6 h-6 rounded border flex-shrink-0 mt-0.5 flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${isChecked ? "border-transparent" : "border-gray-400 hover:border-red-400"}`} style={isChecked ? { backgroundColor: color } : {}}>{isChecked && <Check className="w-3.5 h-3.5 text-white" aria-hidden="true" />}</button>
                      <div className="min-w-0 flex-1"><p className="text-sm leading-relaxed text-gray-800">{text}</p><button type="button" onClick={() => !isChecked && toggleCheck(id)} className="mt-1 text-xs font-semibold underline underline-offset-2" style={{ color }}>{isChecked ? "Answer and rating" : "Mark asked to add an answer and rating"}</button></div>
                    </div>
                    {isExpanded && <div className="mt-3 ml-9 grid gap-3 rounded-lg bg-gray-50 p-3">
                      <fieldset><legend className="text-xs font-semibold text-gray-700 mb-2">How did that answer feel?</legend><div className="flex flex-wrap gap-2">{(Object.entries(ratingConfig) as [Exclude<ResponseRating, "">, typeof ratingConfig["good-fit"]][]).map(([rating, config]) => <button type="button" key={rating} onClick={() => updateResponse(id, { rating: response.rating === rating ? "" : rating })} aria-pressed={response.rating === rating} className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${response.rating === rating ? config.className : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"}`}>{config.label}</button>)}</div></fieldset>
                      <label><span className="text-xs font-semibold text-gray-700 block mb-1">What did the provider say?</span><textarea rows={2} value={response.note} onChange={event => updateResponse(id, { note: event.target.value })} placeholder="Capture the answer, a follow-up question, or your impression…" className="w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2" /></label>
                    </div>}
                  </li>;
                })}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-5 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <h3 className="font-bold text-sm text-gray-800 mb-2 flex items-center gap-2"><MessageSquareText className="h-4 w-4" style={{ color: HUB_COLOR }} aria-hidden="true" />Overall notes — {current.name || `Therapist ${activeTherapist + 1}`}</h3>
          <textarea rows={4} placeholder="Write down overall impressions, waitlist details, next steps, or questions to revisit…" value={current.notes} onChange={event => updateField("notes", event.target.value)} className="w-full px-3 py-2 rounded-xl border border-gray-300 text-sm text-gray-800 focus:outline-none focus:ring-2 resize-none print:border-gray-400" />
        </section>

        <div className="flex items-center justify-between mt-3 print:hidden"><p className="text-xs text-gray-500">Answers are automatically saved only in this browser. Use Print for a private paper copy.</p><button type="button" onClick={() => clearTherapist(activeTherapist)} className="text-xs text-red-600 hover:text-red-800 underline transition-colors">Clear Therapist {activeTherapist + 1}</button></div>
        <p className="text-xs text-gray-500 mt-3 hidden print:block">Printed from abilityvillage.com/education/therapist-questions-checklist</p>

        <section className="mt-10 p-5 rounded-2xl border border-gray-100 bg-white shadow-sm">
          <h3 className="font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Related Resources</h3>
          <div className="grid sm:grid-cols-2 gap-3">{[
            { title: "Questions to Ask a School", href: "/education/school-questions-checklist", desc: "Compare up to three schools for IEP experience, inclusion, related services, and more." },
            { title: "Questions to Ask a Dentist", href: "/dentistry/sensory-friendly", desc: "Compare up to three dental offices for sensory-friendly care and Medicaid acceptance." },
            { title: "IEP Meeting Prep Wizard", href: "/iep-prep", desc: "Prepare for an IEP meeting with questions, goals, and talking points." },
            { title: "Parent Resource Library", href: "/resources/parent-library", desc: "Browse free guides, resource packs, and interactive tools." },
          ].map(resource => <Link key={resource.href} href={resource.href} className="flex flex-col p-4 rounded-xl border border-gray-100 hover:border-red-200 hover:shadow-sm transition-all"><span className="font-semibold text-sm text-gray-900 mb-1">{resource.title}</span><span className="text-xs text-gray-600">{resource.desc}</span></Link>)}</div>
        </section>
      </HubLayout>
    </>
  );
}
