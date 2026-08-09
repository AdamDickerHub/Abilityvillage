import { useState, useEffect } from "react";
import { Check, Printer, Share2, Phone, BookOpen, Users, Brain, Heart, DollarSign, Shield, Star } from "lucide-react";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import SEO from "@/components/SEO";
import { Link } from "wouter";

const EDUCATION_NAV: HubNavItem[] = [
  { label: "Education Hub", href: "/education", icon: BookOpen },
  { label: "School Options Guide", href: "/education/school-options-guide", icon: BookOpen },
  { label: "School Questions Checklist", href: "/education/school-questions-checklist", icon: Check },
  { label: "Therapist Questions Checklist", href: "/education/therapist-questions-checklist", icon: Heart },
];
const HUB_COLOR = "oklch(0.65 0.15 10)";
const HUB_BG = "oklch(0.98 0.01 10)";
const LS_KEY = "av-therapist-checklist-v1";

type TherapistData = {
  name: string;
  specialty: string;
  location: string;
  notes: string;
  checked: string[];
};

function emptyTherapist(): TherapistData {
  return { name: "", specialty: "", location: "", notes: "", checked: [] };
}

function loadFromStorage(): TherapistData[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [emptyTherapist(), emptyTherapist(), emptyTherapist()];
}

const QUESTIONS = [
  {
    category: "Credentials & Experience",
    icon: Star,
    color: "oklch(0.65 0.15 10)",
    items: [
      { id: "t1", text: "What are your credentials and license type? (SLP, OTR/L, BCBA, LCSW, etc.)" },
      { id: "t2", text: "How many years have you worked specifically with children or adults with disabilities?" },
      { id: "t3", text: "What percentage of your current caseload has a similar diagnosis to my child?" },
      { id: "t4", text: "Do you have any specialized certifications? (e.g., DIR/Floortime, PROMPT, Sensory Integration)" },
    ],
  },
  {
    category: "Speech-Language Pathology (SLP)",
    icon: Phone,
    color: "oklch(0.48 0.12 192)",
    items: [
      { id: "t5", text: "Do you have experience with AAC (Augmentative and Alternative Communication) devices?" },
      { id: "t6", text: "What approach do you use for late talkers or non-verbal children?" },
      { id: "t7", text: "Do you address feeding and swallowing disorders in addition to speech?" },
      { id: "t8", text: "How do you involve parents in home practice between sessions?" },
    ],
  },
  {
    category: "Occupational Therapy (OT)",
    icon: Brain,
    color: "oklch(0.55 0.16 80)",
    items: [
      { id: "t9", text: "Do you have training in Sensory Integration (SI) or Sensory Processing Disorder?" },
      { id: "t10", text: "What fine motor and self-care skills do you typically address?" },
      { id: "t11", text: "Do you work on handwriting, visual-motor skills, or school readiness?" },
      { id: "t12", text: "Can you provide a sensory diet or home program for daily routines?" },
    ],
  },
  {
    category: "ABA Therapy",
    icon: Shield,
    color: "oklch(0.55 0.15 260)",
    items: [
      { id: "t13", text: "Is the program supervised by a Board Certified Behavior Analyst (BCBA)?" },
      { id: "t14", text: "What is the ratio of BCBA supervision hours to technician therapy hours?" },
      { id: "t15", text: "Do you use naturalistic ABA or primarily discrete trial training (DTT)?" },
      { id: "t16", text: "How do you measure and report progress toward behavior goals?" },
      { id: "t17", text: "What is your approach to reducing restrictive or challenging behaviors?" },
    ],
  },
  {
    category: "Session Structure & Parent Involvement",
    icon: Users,
    color: "oklch(0.60 0.15 140)",
    items: [
      { id: "t18", text: "How long is each session, and how many sessions per week do you recommend?" },
      { id: "t19", text: "Can parents observe sessions? How are parents trained to carry over strategies at home?" },
      { id: "t20", text: "How do you communicate progress — written reports, parent meetings, app, or portal?" },
      { id: "t21", text: "What happens if my child is not making expected progress after 3 months?" },
    ],
  },
  {
    category: "Insurance, Fees & Logistics",
    icon: DollarSign,
    color: "oklch(0.72 0.15 55)",
    items: [
      { id: "t22", text: "Do you accept our insurance? Which plans do you take?" },
      { id: "t23", text: "What is your self-pay rate per session if insurance doesn't cover it?" },
      { id: "t24", text: "Do you offer telehealth sessions? Is it as effective for our child's needs?" },
      { id: "t25", text: "What is your cancellation policy, and how long is the current waitlist?" },
    ],
  },
];

const TOTAL_Q = QUESTIONS.reduce((a, c) => a + c.items.length, 0);

export default function TherapistQuestionsChecklist() {
  const [activeTherapist, setActiveTherapist] = useState(0);
  const [therapists, setTherapists] = useState<TherapistData[]>(loadFromStorage);
  const [savedToast, setSavedToast] = useState(false);
  const [sharedToast, setSharedToast] = useState(false);
  const [showCompare, setShowCompare] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(LS_KEY, JSON.stringify(therapists)); } catch {}
  }, [therapists]);

  const updateField = (field: keyof TherapistData, value: string) => {
    setTherapists(prev => prev.map((t, i) => i === activeTherapist ? { ...t, [field]: value } : t));
  };

  const toggleCheck = (id: string) => {
    setTherapists(prev => prev.map((t, i) => {
      if (i !== activeTherapist) return t;
      const next = t.checked.includes(id) ? t.checked.filter(c => c !== id) : [...t.checked, id];
      return { ...t, checked: next };
    }));
  };

  const clearTherapist = (idx: number) => {
    setTherapists(prev => prev.map((t, i) => i === idx ? emptyTherapist() : t));
  };

  const handleSave = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleShare = () => {
    try {
      const payload = btoa(encodeURIComponent(JSON.stringify(therapists)));
      const url = `${window.location.origin}/education/therapist-questions-checklist?cmp=${payload}`;
      navigator.clipboard.writeText(url).then(() => {
        setSharedToast(true);
        setTimeout(() => setSharedToast(false), 2500);
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const current = therapists[activeTherapist];
  const checkedCount = current.checked.length;

  return (
    <>
      <SEO
        title="Questions to Ask a Therapist — SLP, OT & ABA Checklist"
        description="Interactive checklist to evaluate and compare up to 3 therapists for a child with special needs. Covers SLP, OT, ABA, credentials, session structure, insurance, and parent involvement."
        url="/education/therapist-questions-checklist"
        breadcrumbs={[
          { name: "Education Hub", url: "https://abilityvillage.com/education" },
          { name: "Questions to Ask a Therapist", url: "https://abilityvillage.com/education/therapist-questions-checklist" },
        ]}
      />
      <HubLayout
        hubTitle="Questions to Ask a Therapist"
        hubTagline="Evaluate and compare up to 3 speech therapists, occupational therapists, or ABA providers — credentials, session structure, insurance, and parent involvement"
        hubColor={HUB_COLOR}
        hubBg={HUB_BG}
        hubIcon={Heart}
        navItems={EDUCATION_NAV}
        rootLabel="Education Hub"
        rootHref="/education"
      >
        {/* Intro */}
        <div className="mb-6 p-5 rounded-2xl border border-red-100 bg-red-50">
          <h2 className="font-bold text-gray-900 mb-1">How to use this checklist</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Use the tabs below to compare up to 3 therapists. This checklist covers Speech-Language Pathology (SLP), Occupational Therapy (OT), ABA therapy, and general questions that apply to any provider. Not all questions apply to every specialty — focus on the categories relevant to your child's needs. Your progress is automatically saved in your browser.
          </p>
          <div className="flex flex-wrap gap-3 mt-3 text-xs text-gray-500">
            <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-green-500" /> {TOTAL_Q} questions across 6 categories</span>
            <span className="flex items-center gap-1"><Printer className="h-3.5 w-3.5 text-blue-500" /> Printable</span>
            <span className="flex items-center gap-1"><Share2 className="h-3.5 w-3.5 text-teal-500" /> Shareable link</span>
          </div>
        </div>

        {/* Header with buttons */}
        <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
              Therapist Comparison Checklist
            </h2>
            <p className="text-sm text-gray-500 mt-1">Compare up to 3 therapists. Answers auto-saved in your browser.</p>
          </div>
          <div className="flex items-center gap-2 print:hidden flex-wrap">
            {savedToast && <span className="text-xs font-semibold text-green-600 flex items-center gap-1"><Check className="h-3.5 w-3.5" /> Saved!</span>}
            <button onClick={() => setShowCompare(!showCompare)} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5" style={{ borderColor: HUB_COLOR, color: showCompare ? "white" : HUB_COLOR, backgroundColor: showCompare ? HUB_COLOR : "transparent" }}>
              {showCompare ? "Hide Compare" : "Compare All"}
            </button>
            <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5" style={{ backgroundColor: HUB_COLOR }}>
              <Check className="h-4 w-4" /> Save
            </button>
            <button onClick={handleShare} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5" style={{ borderColor: HUB_COLOR, color: HUB_COLOR }}>
              {sharedToast ? <><Check className="h-4 w-4 text-green-500" /> Copied!</> : <><Share2 className="h-4 w-4" /> Share</>}
            </button>
            <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5" style={{ borderColor: HUB_COLOR, color: HUB_COLOR }}>
              <Printer className="h-4 w-4" /> Print
            </button>
          </div>
        </div>

        {/* Compare Summary View */}
        {showCompare && (
          <div className="mb-6 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm overflow-x-auto print:hidden">
            <h3 className="font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Side-by-Side Comparison</h3>
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr>
                  <th className="text-left py-2 pr-4 font-semibold text-gray-500 w-1/2">Question</th>
                  {therapists.map((t, i) => (
                    <th key={i} className="text-center py-2 px-3 font-semibold text-gray-700 min-w-[100px]">
                      {t.name || t.specialty || `Therapist ${i + 1}`}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {QUESTIONS.map(cat => (
                  <>
                    <tr key={cat.category}>
                      <td colSpan={4} className="py-2 pt-4">
                        <span className="text-xs font-bold uppercase tracking-wide" style={{ color: cat.color }}>{cat.category}</span>
                      </td>
                    </tr>
                    {cat.items.map(({ id, text }) => (
                      <tr key={id} className="border-t border-gray-50 hover:bg-gray-50">
                        <td className="py-2 pr-4 text-gray-600 leading-relaxed">{text}</td>
                        {therapists.map((t, i) => (
                          <td key={i} className="text-center py-2 px-3">
                            {t.checked.includes(id)
                              ? <span className="inline-flex items-center justify-center w-5 h-5 rounded-full" style={{ backgroundColor: HUB_COLOR }}><Check className="w-3 h-3 text-white" /></span>
                              : <span className="inline-block w-5 h-5 rounded-full border-2 border-gray-200" />
                            }
                          </td>
                        ))}
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-gray-200">
                  <td className="py-3 font-bold text-gray-700">Total questions answered</td>
                  {therapists.map((t, i) => (
                    <td key={i} className="text-center py-3 font-bold" style={{ color: HUB_COLOR }}>
                      {t.checked.length}/{TOTAL_Q}
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        )}

        {/* Therapist tabs */}
        <div className="flex gap-2 mb-5 print:hidden">
          {[0, 1, 2].map(idx => {
            const t = therapists[idx];
            const label = t.name || t.specialty || `Therapist ${idx + 1}`;
            const isActive = activeTherapist === idx;
            const hasData = t.checked.length > 0 || t.name || t.specialty;
            return (
              <button key={idx} onClick={() => setActiveTherapist(idx)}
                className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all relative ${isActive ? "text-white border-transparent" : "text-gray-600 border-gray-200 bg-white hover:border-red-200"}`}
                style={isActive ? { backgroundColor: HUB_COLOR } : {}}
              >
                {label}
                {hasData && !isActive && <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ backgroundColor: HUB_COLOR }} />}
                {t.checked.length > 0 && (
                  <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"}`}>
                    {t.checked.length}/{TOTAL_Q}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="mb-5 print:hidden">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-gray-500">{checkedCount} of {TOTAL_Q} questions asked for {current.name || `Therapist ${activeTherapist + 1}`}</span>
            <span className="text-xs font-bold" style={{ color: HUB_COLOR }}>{TOTAL_Q > 0 ? Math.round((checkedCount / TOTAL_Q) * 100) : 0}%</span>
          </div>
          <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
            <div className="h-full rounded-full transition-all duration-300" style={{ width: `${TOTAL_Q > 0 ? Math.round((checkedCount / TOTAL_Q) * 100) : 0}%`, backgroundColor: HUB_COLOR }} />
          </div>
        </div>

        {/* Therapist info fields */}
        <div className="grid sm:grid-cols-3 gap-3 mb-5 p-4 rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div>
            <label className="text-xs font-semibold text-gray-500 block mb-1">Therapist Name</label>
            <input type="text" placeholder="Jane Smith, SLP..." value={current.name} onChange={e => updateField("name", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 print:border-gray-400" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 block mb-1">Specialty / Clinic</label>
            <input type="text" placeholder="SLP / Bright Futures Therapy..." value={current.specialty} onChange={e => updateField("specialty", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 print:border-gray-400" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 block mb-1">City, State / Province</label>
            <input type="text" placeholder="Austin, TX" value={current.location} onChange={e => updateField("location", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 print:border-gray-400" />
          </div>
        </div>

        {/* Question categories */}
        <div className="space-y-5">
          {QUESTIONS.map(({ category, icon: Icon, color, items }) => (
            <div key={category} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <h3 className="font-bold text-sm mb-3 flex items-center gap-2" style={{ color }}>
                <Icon className="h-4 w-4 flex-shrink-0" />
                {category}
              </h3>
              <ul className="space-y-2.5">
                {items.map(({ id, text }) => {
                  const isChecked = current.checked.includes(id);
                  return (
                    <li key={id} className="flex items-start gap-3 cursor-pointer group" onClick={() => toggleCheck(id)}>
                      <span
                        className={`w-5 h-5 rounded border flex-shrink-0 mt-0.5 flex items-center justify-center transition-all print:border-gray-400 ${isChecked ? "border-transparent" : "border-gray-300 group-hover:border-red-300"}`}
                        style={isChecked ? { backgroundColor: color } : {}}
                      >
                        {isChecked && <Check className="w-3 h-3 text-white" />}
                      </span>
                      <span className={`text-sm leading-relaxed transition-colors ${isChecked ? "line-through text-gray-400" : "text-gray-700"}`}>
                        {text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Notes area */}
        <div className="mt-5 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <h3 className="font-bold text-sm text-gray-700 mb-2 flex items-center gap-2">
            <Phone className="h-4 w-4" style={{ color: HUB_COLOR }} />
            Notes — {current.name || `Therapist ${activeTherapist + 1}`}
          </h3>
          <textarea rows={4} placeholder="Write down anything the therapist told you — waitlist length, insurance details, session frequency, impressions, etc."
            value={current.notes} onChange={e => updateField("notes", e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 resize-none print:border-gray-400" />
        </div>

        {/* Clear + credit */}
        <div className="flex items-center justify-between mt-3 print:hidden">
          <p className="text-xs text-gray-400">Answers auto-saved. Free tool from Ability Village.</p>
          <button onClick={() => clearTherapist(activeTherapist)} className="text-xs text-red-400 hover:text-red-600 underline transition-colors">
            Clear Therapist {activeTherapist + 1}
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-3 hidden print:block">
          Printed from abilityvillage.com/education/therapist-questions-checklist
        </p>

        {/* Related resources */}
        <div className="mt-10 p-5 rounded-2xl border border-gray-100 bg-white shadow-sm">
          <h3 className="font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Related Resources</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { title: "Questions to Ask a School", href: "/education/school-questions-checklist", desc: "Compare up to 3 schools — IEP experience, inclusion model, related services, and more." },
              { title: "Questions to Ask a Dentist", href: "/dentistry/sensory-friendly", desc: "Compare up to 3 dental offices for sensory-friendly care and Medicaid acceptance." },
              { title: "IEP Meeting Prep Wizard", href: "/iep-prep", desc: "Prepare for your IEP meeting with questions, goals, and talking points." },
              { title: "Parent Resource Library", href: "/resources/parent-library", desc: "All free guides, resource packs, and interactive tools in one place." },
            ].map(r => (
              <Link key={r.href} href={r.href} className="flex flex-col p-4 rounded-xl border border-gray-100 hover:border-red-100 hover:shadow-sm transition-all">
                <span className="font-semibold text-sm text-gray-900 mb-1">{r.title}</span>
                <span className="text-xs text-gray-500">{r.desc}</span>
              </Link>
            ))}
          </div>
        </div>

      </HubLayout>
    </>
  );
}
