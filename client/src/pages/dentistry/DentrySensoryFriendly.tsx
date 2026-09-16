import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { useState, useEffect } from "react";
import { Smile, Search, Heart, BookOpen, DollarSign, Globe, CheckCircle, ExternalLink, ChevronRight, Check, Phone, Printer, Share2 } from "lucide-react";
import SEO from "@/components/SEO";

const DENTISTRY_NAV: HubNavItem[] = [
  { label: "Dentistry Resource Hub", href: "/dentistry", icon: Smile },
  { label: "Find a Sensory-Friendly Dentist", href: "/dentistry/sensory-friendly", icon: Search },
  { label: "Sedation Dentistry", href: "/dentistry/sedation", icon: Heart },
  { label: "Oral Health by Condition", href: "/dentistry/oral-health", icon: BookOpen },
  { label: "Insurance & Funding", href: "/dentistry/insurance", icon: DollarSign },
  { label: "International Dental Care", href: "/dentistry/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.60 0.15 200)";
const HUB_BG = "oklch(0.97 0.02 200)";

const DENTIST_COUNT = 3;
const LS_KEY = "av-dental-checklist-v1";

type DentistData = {
  name: string;
  practice: string;
  location: string;
  notes: string;
  checked: string[];
};

function emptyDentist(): DentistData {
  return { name: "", practice: "", location: "", notes: "", checked: [] };
}

function loadFromStorage(): DentistData[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [emptyDentist(), emptyDentist(), emptyDentist()];
}

export default function DentrySensoryFriendly() {
  const [activeDentist, setActiveDentist] = useState(0);
  const [dentists, setDentists] = useState<DentistData[]>(loadFromStorage);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(LS_KEY, JSON.stringify(dentists)); } catch {}
  }, [dentists]);

  const updateField = (field: keyof DentistData, value: string) => {
    setDentists(prev => prev.map((d, i) => i === activeDentist ? { ...d, [field]: value } : d));
  };

  const toggleCheck = (id: string) => {
    setDentists(prev => prev.map((d, i) => {
      if (i !== activeDentist) return d;
      const next = d.checked.includes(id) ? d.checked.filter(c => c !== id) : [...d.checked, id];
      return { ...d, checked: next };
    }));
  };

  const clearDentist = (idx: number) => {
    setDentists(prev => prev.map((d, i) => i === idx ? emptyDentist() : d));
  };

  const handleSave = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const [sharedToast, setSharedToast] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const handlePrintCompare = () => {
    const el = document.getElementById("compare-table-dental");
    if (!el) return;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`<html><head><title>Dentist Comparison — Ability Village</title>
      <style>body{font-family:sans-serif;padding:20px;font-size:12px}table{width:100%;border-collapse:collapse}th,td{border:1px solid #ddd;padding:8px;text-align:left}th{background:#f5f5f5;font-weight:600}tr:nth-child(even){background:#fafafa}.cat{background:#e0f4f4;font-weight:700;color:#1a6b7a;font-size:11px;text-transform:uppercase;letter-spacing:.05em}.check{text-align:center;font-size:16px}.total{font-weight:700;background:#e0f4f4}</style>
    </head><body>${el.innerHTML}</body></html>`);
    win.document.close();
    win.print();
  };

  const handleShare = () => {
    try {
      const payload = btoa(encodeURIComponent(JSON.stringify(dentists)));
      const url = `${window.location.origin}/dentistry/sensory-friendly?cmp=${payload}`;
      navigator.clipboard.writeText(url).then(() => {
        setSharedToast(true);
        setTimeout(() => setSharedToast(false), 2500);
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const current = dentists[activeDentist];
  const checkedCount = current.checked.length;

    const QUESTIONS = [
    {
      category: "Services for Children with Disabilities",
      color: "oklch(0.60 0.15 200)",
      items: [
        { id: "q1", text: "Do you provide services for children with disabilities?" },
        { id: "q2", text: "Are those services provided in-office, or are patients referred elsewhere?" },
        { id: "q3", text: "Do you have staff who speak other languages? (Spanish, French, Hmong, or other?)" },
        { id: "q4", text: "Do you have hospital privileges for procedures that cannot be done in-office?" },
      ],
    },
    {
      category: "Sedation & Procedures",
      color: "oklch(0.55 0.15 260)",
      items: [
        { id: "q5", text: "Do you offer sedation dentistry for patients who cannot tolerate standard procedures?" },
        { id: "q6", text: "What types of procedures determine where care is administered (in-office vs. hospital)?" },
        { id: "q7", text: "Can procedures be bundled so everything is done in one visit or as few visits as possible? (Especially important for children who cannot tolerate numerous visits.)" },
      ],
    },
    {
      category: "Insurance & Medicaid",
      color: "oklch(0.55 0.15 140)",
      items: [
        { id: "q8", text: "Do you accept Medicaid patients?" },
        { id: "q9", text: "Is there a waiting list for Medicaid patients? If so, how long is the wait?" },
      ],
    },
    {
      category: "Sensory & Anxiety Accommodations",
      color: "oklch(0.72 0.15 55)",
      items: [
        { id: "q10", text: "Does your office have anything in place to make visits more anxiety-friendly or autism-friendly?" },
        { id: "q11", text: "Can we help prepare your team for our child's specific needs before the first visit?" },
        { id: "q12", text: "Are comfort items (weighted blankets, noise-canceling headphones, fidget tools) welcome?" },
      ],
    },
  ];


  return (
    <>
    <SEO title="Finding a Sensory-Friendly Dentist" description="How to find a dentist who specializes in treating patients with autism, sensory sensitivities, and dental anxiety." url="/dentistry/sensory-friendly" 
        breadcrumbs={[
          { name: "Dentistry Resource Hub", url: "https://abilityvillage.com/dentistry" },
          { name: "Finding a Sensory-Friendly Dentist", url: "https://abilityvillage.com/dentistry/sensory-friendly" },
        ]}
      />
<HubLayout hubTitle="Finding a Sensory-Friendly Dentist" hubTagline="How to find a dentist who specializes in treating patients with autism, sensory sensitivities, and anxiety" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Search} navItems={DENTISTRY_NAV} rootLabel="Dentistry Resource Hub" rootHref="/dentistry">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>What Makes a Dentist Sensory-Friendly?</h2>
        <p className="text-gray-600 mb-5">Sensory-friendly dental practices adapt their environment and approach for patients with sensory sensitivities.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Adapted Environment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Adapted Environment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Dimmed lighting, reduced noise, no strong scents, weighted blankets, sunglasses, noise-canceling headphones, and a calm waiting room. These modifications reduce sensory overwhelm before treatment even begins.</p>
            </div>
            <div key="Communication Adaptations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Communication Adaptations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Visual schedules showing each step of the visit, social stories about dental appointments, picture communication boards, AAC device support, and clear simple language. Patients know what to expect at every moment.</p>
            </div>
            <div key="Desensitization Visits" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Desensitization Visits</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Gradual exposure visits where the patient visits the office without receiving treatment — just to meet the staff, sit in the chair, and get comfortable with the environment. Reduces anxiety over multiple visits.</p>
            </div>
            <div key="Tell-Show-Do Technique" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Tell-Show-Do Technique</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The dentist explains each step, shows the instrument, then performs the procedure. Patients are never surprised. This technique is standard in pediatric dentistry and highly effective for adults with sensory sensitivities too.</p>
            </div>
            <div key="Flexible Scheduling" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Flexible Scheduling</h4>
              <p className="text-xs text-gray-500 leading-relaxed">First appointment of the day (quietest time), longer appointments to avoid rushing, and the ability to reschedule without penalty if the patient is having a difficult day.</p>
            </div>
            <div key="Staff Training" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Staff Training</h4>
              <p className="text-xs text-gray-500 leading-relaxed">All staff trained in disability awareness, de-escalation, and sensory-friendly techniques. A calm, patient, non-judgmental team makes all the difference.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>How to Find a Sensory-Friendly Dentist</h2>
        <p className="text-gray-600 mb-5">Resources and strategies for finding the right dental provider.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Ability Village Disability-Aware Dental Directory" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Ability Village Disability-Aware Dental Directory</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Search local dental professionals here, then ask directly about sensory accommodations, communication needs, anesthesia options, and wait times.</p>
            </div>
            <div key="Special Care Dentistry Association (SCDA)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Special Care Dentistry Association (SCDA)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">scdaonline.org — Organization for dentists specializing in patients with special needs. Provider directory available.</p>
            </div>
            <div key="American Academy of Pediatric Dentistry (AAPD)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">American Academy of Pediatric Dentistry (AAPD)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">aapd.org — Pediatric dentists are trained in behavior management and treating children with disabilities.</p>
            </div>
            <div key="Ask Your Child's Developmental Pediatrician" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Ask Your Child's Developmental Pediatrician</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Your child's developmental pediatrician or autism specialist likely has a referral list of sensory-friendly dentists in your area.</p>
            </div>
            <div key="Local Disability Organizations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Local Disability Organizations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Your local Arc chapter, autism society, or disability services organization may maintain a list of recommended dental providers.</p>
            </div>
            <div key="Hospital-Based Dental Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Hospital-Based Dental Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many children's hospitals and university dental schools have special care dentistry programs for patients with complex needs.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Preparing for the Dental Visit</h2>
        <p className="text-gray-600 mb-5">Strategies to make the dental visit successful.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Social Stories" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Social Stories</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Create a social story about the dental visit with photos of the actual office, staff, and equipment. Read it together in the days before the appointment.</p>
            </div>
            <div key="Practice at Home" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Practice at Home</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Practice opening wide, counting teeth, and tolerating a toothbrush or mirror near the mouth. Desensitize the oral area with gentle touch.</p>
            </div>
            <div key="Bring Comfort Items" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Bring Comfort Items</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Bring a favorite toy, weighted blanket, fidget tool, or other comfort item. Ask the dentist's office if these are welcome.</p>
            </div>
            <div key="Communicate in Advance" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Communicate in Advance</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Call the office before the appointment to explain your child's needs, sensory sensitivities, and communication style. A good dental team will appreciate this.</p>
            </div>
            <div key="Schedule Strategically" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Schedule Strategically</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Book the first appointment of the day when the office is quietest. Avoid times when the patient is typically tired or hungry.</p>
            </div>
            <div key="Reward System" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Reward System</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Plan a meaningful reward for after the appointment. Having something to look forward to can motivate cooperation.</p>
            </div>
        </div>
      </section>

      {/* Questions to Ask When Calling a Dentist */}
      <section className="mb-10">
        <div className="flex items-start justify-between flex-wrap gap-3 mb-2">
          <div>
            <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
              Questions to Ask When Calling a Dentist
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Compare up to 3 dental offices side-by-side. Your answers are automatically saved in your browser.
            </p>
          </div>
          <div className="flex items-center gap-2 print:hidden">
            {savedToast && (
              <span className="text-xs font-semibold text-green-600 flex items-center gap-1">
                <Check className="h-3.5 w-3.5" /> Saved!
              </span>
            )}
            <button onClick={() => setShowCompare(!showCompare)} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5" style={{ borderColor: "oklch(0.60 0.15 200)", color: showCompare ? "white" : "oklch(0.60 0.15 200)", backgroundColor: showCompare ? "oklch(0.60 0.15 200)" : "transparent" }}>
              {showCompare ? "Hide Compare" : "Compare All"}
            </button>
            {showCompare && (
              <button onClick={handlePrintCompare} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5" style={{ borderColor: "oklch(0.55 0.15 260)", color: "oklch(0.55 0.15 260)" }}>
                <Printer className="h-4 w-4" /> Print Comparison
              </button>
            )}
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
              style={{ backgroundColor: "oklch(0.60 0.15 200)" }}
            >
              <Check className="h-4 w-4" /> Save Answers
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5"
              style={{ borderColor: "oklch(0.60 0.15 200)", color: "oklch(0.60 0.15 200)" }}
            >
              {sharedToast ? <><Check className="h-4 w-4 text-green-500" /> Link Copied!</> : <><Share2 className="h-4 w-4" /> Share</>}
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:-translate-y-0.5"
              style={{ borderColor: "oklch(0.60 0.15 200)", color: "oklch(0.60 0.15 200)" }}
            >
              <Printer className="h-4 w-4" /> Print
            </button>
          </div>
        </div>

        {/* Compare Summary View */}
        {showCompare && (
          <div className="mb-6 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm overflow-x-auto print:hidden">
            <h3 className="font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Side-by-Side Comparison</h3>
            <div id="compare-table-dental">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr>
                  <th className="text-left py-2 pr-4 font-semibold text-gray-500 w-1/2">Question</th>
                  {dentists.map((d, i) => (
                    <th key={i} className="text-center py-2 px-3 font-semibold text-gray-700 min-w-[100px]">
                      {d.name || d.practice || `Dentist ${i + 1}`}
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
                        {dentists.map((d, i) => (
                          <td key={i} className="text-center py-2 px-3">
                            {d.checked.includes(id)
                              ? <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-teal-500"><Check className="w-3 h-3 text-white" /></span>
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
                  {dentists.map((d, i) => (
                    <td key={i} className="text-center py-3 font-bold text-teal-600">
                      {d.checked.length}/{12}
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
            </div>
          </div>
        )}

        {/* Dentist tabs */}
        <div className="flex gap-2 mb-5 print:hidden">
          {[0, 1, 2].map(idx => {
            const d = dentists[idx];
            const label = d.name || d.practice || `Dentist ${idx + 1}`;
            const isActive = activeDentist === idx;
            const hasData = d.checked.length > 0 || d.name || d.practice;
            return (
              <button
                key={idx}
                onClick={() => setActiveDentist(idx)}
                className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all relative ${isActive ? "text-white border-transparent" : "text-gray-600 border-gray-200 bg-white hover:border-[oklch(0.60_0.15_200)]"}`}
                style={isActive ? { backgroundColor: "oklch(0.60 0.15 200)" } : {}}
              >
                {label}
                {hasData && !isActive && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ backgroundColor: "oklch(0.60 0.15 200)" }} />
                )}
                {d.checked.length > 0 && (
                  <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"}`}>
                    {d.checked.length}/{12}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="mb-5 print:hidden">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-gray-500">{checkedCount} of {QUESTIONS.reduce((a, c) => a + c.items.length, 0)} questions asked for {current.name || `Dentist ${activeDentist + 1}`}</span>
            <span className="text-xs font-bold" style={{ color: "oklch(0.60 0.15 200)" }}>{QUESTIONS.reduce((a, c) => a + c.items.length, 0) > 0 ? Math.round((checkedCount / QUESTIONS.reduce((a, c) => a + c.items.length, 0)) * 100) : 0}%</span>
          </div>
          <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
            <div className="h-full rounded-full transition-all duration-300" style={{ width: `${QUESTIONS.reduce((a, c) => a + c.items.length, 0) > 0 ? Math.round((checkedCount / QUESTIONS.reduce((a, c) => a + c.items.length, 0)) * 100) : 0}%`, backgroundColor: "oklch(0.60 0.15 200)" }} />
          </div>
        </div>

        {/* Dentist info fields */}
        <div className="grid sm:grid-cols-3 gap-3 mb-5 p-4 rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div>
            <label className="text-xs font-semibold text-gray-500 block mb-1">Dentist's Name</label>
            <input type="text" placeholder="Dr. ..." value={current.name} onChange={e => updateField("name", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 print:border-gray-400" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 block mb-1">Practice / Office Name</label>
            <input type="text" placeholder="Smile Dental..." value={current.practice} onChange={e => updateField("practice", e.target.value)}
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
          {QUESTIONS.map(({ category, color, items }) => (
            <div key={category} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <h3 className="font-bold text-sm mb-3 flex items-center gap-2" style={{ color }}>
                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                {category}
              </h3>
              <ul className="space-y-2.5">
                {items.map(({ id, text }) => {
                  const isChecked = current.checked.includes(id);
                  return (
                    <li key={id} className="flex items-start gap-3 cursor-pointer group" onClick={() => toggleCheck(id)}>
                      <span
                        className={`w-5 h-5 rounded border flex-shrink-0 mt-0.5 flex items-center justify-center transition-all print:border-gray-400 ${isChecked ? "border-transparent" : "border-gray-300 group-hover:border-[oklch(0.60_0.15_200)]"}`}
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
            <Phone className="h-4 w-4" style={{ color: "oklch(0.60 0.15 200)" }} />
            Notes from this call — {current.name || `Dentist ${activeDentist + 1}`}
          </h3>
          <textarea
            rows={4}
            placeholder="Write down anything the office told you — wait times, special accommodations, phone number, etc."
            value={current.notes}
            onChange={e => updateField("notes", e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 resize-none print:border-gray-400"
          />
        </div>

        {/* Clear button */}
        <div className="flex items-center justify-between mt-3 print:hidden">
          <p className="text-xs text-gray-400">
            Answers auto-saved in your browser. Questions adapted from community experience.
          </p>
          <button
            onClick={() => clearDentist(activeDentist)}
            className="text-xs text-red-400 hover:text-red-600 underline transition-colors"
          >
            Clear Dentist {activeDentist + 1}
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-3 hidden print:block">
          Printed from abilityvillage.com/dentistry/sensory-friendly
        </p>
      </section>

    </HubLayout>
    </>
  );
}
