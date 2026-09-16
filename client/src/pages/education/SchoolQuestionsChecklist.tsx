import { useState, useEffect } from "react";
import { Check, Printer, Share2, Phone, BookOpen, Users, Brain, Heart, DollarSign, Shield } from "lucide-react";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import SEO from "@/components/SEO";
import { Link } from "wouter";

const EDUCATION_NAV: HubNavItem[] = [
  { label: "Education Resource Hub", href: "/education", icon: BookOpen },
  { label: "School Options Guide", href: "/education/school-options-guide", icon: BookOpen },
  { label: "School Questions Checklist", href: "/education/school-questions-checklist", icon: Check },
];
const HUB_COLOR = "oklch(0.55 0.16 80)";
const HUB_BG = "oklch(0.97 0.02 80)";
const LS_KEY = "av-school-checklist-v1";
const SCHOOL_COUNT = 3;

type SchoolData = {
  name: string;
  district: string;
  location: string;
  notes: string;
  checked: string[];
};

function emptySchool(): SchoolData {
  return { name: "", district: "", location: "", notes: "", checked: [] };
}

function loadFromStorage(): SchoolData[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [emptySchool(), emptySchool(), emptySchool()];
}

const QUESTIONS = [
  {
    category: "IEP & Special Education Experience",
    icon: Brain,
    color: "oklch(0.55 0.16 80)",
    items: [
      { id: "s1", text: "How many students with IEPs does this school currently serve?" },
      { id: "s2", text: "Do you have a dedicated special education coordinator or case manager on staff?" },
      { id: "s3", text: "How often are IEP meetings held, and who typically attends?" },
      { id: "s4", text: "How do you handle IEP goal progress monitoring and reporting to parents?" },
      { id: "s5", text: "What is your process when a student is not making progress on their IEP goals?" },
    ],
  },
  {
    category: "Inclusion & Classroom Model",
    icon: Users,
    color: "oklch(0.48 0.12 192)",
    items: [
      { id: "s6", text: "What inclusion model do you use? (Full inclusion, resource room, self-contained, or a mix?)" },
      { id: "s7", text: "How much time will my child spend with general education peers?" },
      { id: "s8", text: "How do general education teachers collaborate with special education staff?" },
      { id: "s9", text: "Do you have a 1:1 aide program, and how are aides assigned?" },
    ],
  },
  {
    category: "Related Services",
    icon: Heart,
    color: "oklch(0.65 0.15 10)",
    items: [
      { id: "s10", text: "What related services are available on-site? (Speech, OT, PT, counseling, vision, hearing?)" },
      { id: "s11", text: "Are related services provided in the classroom (push-in) or separately (pull-out)?" },
      { id: "s12", text: "What is the average caseload for your speech-language pathologist and OT?" },
      { id: "s13", text: "How do you coordinate between related service providers and classroom teachers?" },
    ],
  },
  {
    category: "Sensory & Behavioral Support",
    icon: Shield,
    color: "oklch(0.55 0.15 260)",
    items: [
      { id: "s14", text: "Do you have a sensory room or sensory breaks built into the school day?" },
      { id: "s15", text: "What is your approach to behavior support — do you use PBIS, ABA, or another framework?" },
      { id: "s16", text: "How do you handle meltdowns or behavioral crises? What is your de-escalation protocol?" },
      { id: "s17", text: "Do you have a Board Certified Behavior Analyst (BCBA) on staff or available for consultation?" },
    ],
  },
  {
    category: "Staff Training & Culture",
    icon: BookOpen,
    color: "oklch(0.60 0.15 140)",
    items: [
      { id: "s18", text: "What disability awareness and inclusion training do all staff receive?" },
      { id: "s19", text: "How do you handle bullying or social exclusion of students with disabilities?" },
      { id: "s20", text: "What is the teacher-to-student ratio in special education classrooms?" },
      { id: "s21", text: "How do you support transitions — between classrooms, grades, and to middle/high school?" },
    ],
  },
  {
    category: "Funding & Logistics",
    icon: DollarSign,
    color: "oklch(0.72 0.15 55)",
    items: [
      { id: "s22", text: "Is extended school year (ESY / summer school) available for students who need it?" },
      { id: "s23", text: "What transportation accommodations are available for students with disabilities?" },
      { id: "s24", text: "Are there any additional costs for special education services or therapies?" },
      { id: "s25", text: "How do you handle students who may need a more restrictive placement in the future?" },
    ],
  },
];

const TOTAL_Q = QUESTIONS.reduce((a, c) => a + c.items.length, 0);

export default function SchoolQuestionsChecklist() {
  const [activeSchool, setActiveSchool] = useState(0);
  const [schools, setSchools] = useState<SchoolData[]>(loadFromStorage);
  const [savedToast, setSavedToast] = useState(false);
  const [sharedToast, setSharedToast] = useState(false);
  const [showCompare, setShowCompare] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(LS_KEY, JSON.stringify(schools)); } catch {}
  }, [schools]);

  useEffect(() => {
    const sharedComparison = new URLSearchParams(window.location.search).get("cmp");
    if (!sharedComparison) return;
    try {
      const parsed = JSON.parse(decodeURIComponent(atob(sharedComparison)));
      if (Array.isArray(parsed) && parsed.length > 0) {
        const restored = Array.from({ length: SCHOOL_COUNT }, (_, index) => ({ ...emptySchool(), ...(parsed[index] ?? {}) }));
        setSchools(restored);
        setShowCompare(true);
      }
    } catch {
      // An invalid or truncated share link should leave the visitor's saved checklist untouched.
    }
  }, []);

  const updateField = (field: keyof SchoolData, value: string) => {
    setSchools(prev => prev.map((s, i) => i === activeSchool ? { ...s, [field]: value } : s));
  };

  const toggleCheck = (id: string) => {
    setSchools(prev => prev.map((s, i) => {
      if (i !== activeSchool) return s;
      const next = s.checked.includes(id) ? s.checked.filter(c => c !== id) : [...s.checked, id];
      return { ...s, checked: next };
    }));
  };

  const clearSchool = (idx: number) => {
    setSchools(prev => prev.map((s, i) => i === idx ? emptySchool() : s));
  };

  const handleSave = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handlePrintCompare = () => {
    const el = document.getElementById("compare-table-school");
    if (!el) return;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`<html><head><title>School Comparison — Ability Village</title>
      <style>body{font-family:sans-serif;padding:20px;font-size:12px}table{width:100%;border-collapse:collapse}th,td{border:1px solid #ddd;padding:8px;text-align:left}th{background:#f5f5f5;font-weight:600}tr:nth-child(even){background:#fafafa}.cat{font-weight:700;font-size:11px;text-transform:uppercase;letter-spacing:.05em}.total{font-weight:700;background:#f0f0f0}</style>
    </head><body>${el.innerHTML}</body></html>`);
    win.document.close();
    win.print();
  };

  const handleShare = () => {
    try {
      const payload = btoa(encodeURIComponent(JSON.stringify(schools)));
      const url = `${window.location.origin}/education/school-questions-checklist?cmp=${payload}`;
      navigator.clipboard.writeText(url).then(() => {
        setSharedToast(true);
        setTimeout(() => setSharedToast(false), 2500);
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const current = schools[activeSchool];
  const checkedCount = current.checked.length;

  return (
    <>
      <SEO
        title="Questions to Ask a School — Special Needs Checklist"
        description="Interactive checklist to evaluate and compare up to 3 schools for a child with special needs. Covers IEP experience, inclusion, related services, behavior support, and more."
        url="/education/school-questions-checklist"
        breadcrumbs={[
          { name: "Education Resource Hub", url: "https://abilityvillage.com/education" },
          { name: "Questions to Ask a School", url: "https://abilityvillage.com/education/school-questions-checklist" },
        ]}
      />
      <HubLayout
        hubTitle="Questions to Ask a School"
        hubTagline="Evaluate and compare up to 3 schools for a child with special needs — IEP experience, inclusion, related services, behavior support, and more"
        hubColor={HUB_COLOR}
        hubBg={HUB_BG}
        hubIcon={BookOpen}
        navItems={EDUCATION_NAV}
        rootLabel="Education Resource Hub"
        rootHref="/education"
      >
        {/* Intro */}
        <div className="mb-6 p-5 rounded-2xl border border-amber-100 bg-amber-50">
          <h2 className="font-bold text-gray-900 mb-1">How to use this checklist</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Use the tabs below to track your research on up to 3 different schools. Fill in the school name as you call or visit each one. Check off each question as you get an answer. Your progress is automatically saved in your browser — come back anytime. When you're ready, print or share your comparison with your spouse, advocate, or support team.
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
              School Comparison Checklist
            </h2>
            <p className="text-sm text-gray-500 mt-1">Compare up to 3 schools. Answers auto-saved in your browser.</p>
          </div>
          <div className="flex items-center gap-2 print:hidden flex-wrap">
            {savedToast && <span className="text-xs font-semibold text-green-600 flex items-center gap-1"><Check className="h-3.5 w-3.5" /> Saved!</span>}
            <button onClick={() => setShowCompare(!showCompare)} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5" style={{ borderColor: HUB_COLOR, color: showCompare ? "white" : HUB_COLOR, backgroundColor: showCompare ? HUB_COLOR : "transparent" }}>
              {showCompare ? "Hide Compare" : "Compare All"}
            </button>
            {showCompare && (
              <button onClick={handlePrintCompare} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5" style={{ borderColor: "oklch(0.55 0.15 260)", color: "oklch(0.55 0.15 260)" }}>
                <Printer className="h-4 w-4" /> Print Comparison
              </button>
            )}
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
            <div id="compare-table-school">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr>
                  <th className="text-left py-2 pr-4 font-semibold text-gray-500 w-1/2">Question</th>
                  {schools.map((s, i) => (
                    <th key={i} className="text-center py-2 px-3 font-semibold text-gray-700 min-w-[100px]">
                      {s.name || s.district || `School ${i + 1}`}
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
                        {schools.map((s, i) => (
                          <td key={i} className="text-center py-2 px-3">
                            {s.checked.includes(id)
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
                  {schools.map((s, i) => (
                    <td key={i} className="text-center py-3 font-bold" style={{ color: HUB_COLOR }}>
                      {s.checked.length}/{TOTAL_Q}
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
            </div>
          </div>
        )}

        {/* School tabs */}
        <div className="flex gap-2 mb-5 print:hidden">
          {[0, 1, 2].map(idx => {
            const s = schools[idx];
            const label = s.name || s.district || `School ${idx + 1}`;
            const isActive = activeSchool === idx;
            const hasData = s.checked.length > 0 || s.name || s.district;
            return (
              <button key={idx} onClick={() => setActiveSchool(idx)}
                className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all relative ${isActive ? "text-white border-transparent" : "text-gray-600 border-gray-200 bg-white hover:border-amber-300"}`}
                style={isActive ? { backgroundColor: HUB_COLOR } : {}}
              >
                {label}
                {hasData && !isActive && <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ backgroundColor: HUB_COLOR }} />}
                {s.checked.length > 0 && (
                  <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"}`}>
                    {s.checked.length}/{TOTAL_Q}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="mb-5 print:hidden">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-gray-500">{checkedCount} of {TOTAL_Q} questions asked for {current.name || `School ${activeSchool + 1}`}</span>
            <span className="text-xs font-bold" style={{ color: HUB_COLOR }}>{TOTAL_Q > 0 ? Math.round((checkedCount / TOTAL_Q) * 100) : 0}%</span>
          </div>
          <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
            <div className="h-full rounded-full transition-all duration-300" style={{ width: `${TOTAL_Q > 0 ? Math.round((checkedCount / TOTAL_Q) * 100) : 0}%`, backgroundColor: HUB_COLOR }} />
          </div>
        </div>

        {/* School info fields */}
        <div className="grid sm:grid-cols-3 gap-3 mb-5 p-4 rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div>
            <label className="text-xs font-semibold text-gray-500 block mb-1">School Name</label>
            <input type="text" placeholder="Lincoln Elementary..." value={current.name} onChange={e => updateField("name", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 print:border-gray-400" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 block mb-1">School District</label>
            <input type="text" placeholder="Austin ISD..." value={current.district} onChange={e => updateField("district", e.target.value)}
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
                        className={`w-5 h-5 rounded border flex-shrink-0 mt-0.5 flex items-center justify-center transition-all print:border-gray-400 ${isChecked ? "border-transparent" : "border-gray-300 group-hover:border-amber-400"}`}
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
            Notes — {current.name || `School ${activeSchool + 1}`}
          </h3>
          <textarea rows={4} placeholder="Write down anything the school told you — class sizes, waitlists, upcoming tours, contact name, etc."
            value={current.notes} onChange={e => updateField("notes", e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 resize-none print:border-gray-400" />
        </div>

        {/* Clear + credit */}
        <div className="flex items-center justify-between mt-3 print:hidden">
          <p className="text-xs text-gray-400">Answers auto-saved. Free tool from Ability Village.</p>
          <button onClick={() => clearSchool(activeSchool)} className="text-xs text-red-400 hover:text-red-600 underline transition-colors">
            Clear School {activeSchool + 1}
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-3 hidden print:block">
          Printed from abilityvillage.com/education/school-questions-checklist
        </p>

        {/* Related resources */}
        <div className="mt-10 p-5 rounded-2xl border border-gray-100 bg-white shadow-sm">
          <h3 className="font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Related Resources</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { title: "School Options Parent Guide", href: "/education/school-options-guide", desc: "19 school types, ABA questions, red flags, and a decision framework." },
              { title: "IEP Meeting Prep Wizard", href: "/iep-prep", desc: "Prepare for your IEP meeting with questions, goals, and talking points." },
              { title: "Rate My IEP AI Analyzer", href: "/iep-analyzer", desc: "Upload your IEP and get AI-powered feedback on strengths and gaps." },
              { title: "Education Resource Pack", href: "/education/resource-pack", desc: "Printable one-page summary of IEP rights, 504 plans, and early intervention." },
            ].map(r => (
              <Link key={r.href} href={r.href} className="flex flex-col p-4 rounded-xl border border-gray-100 hover:border-amber-200 hover:shadow-sm transition-all">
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
