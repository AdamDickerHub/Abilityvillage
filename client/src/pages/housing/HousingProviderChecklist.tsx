import { useState, useEffect } from "react";
import { Check, Printer, Share2, Home, DollarSign, Shield, Users, Heart, FileText, Star } from "lucide-react";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import SEO from "@/components/SEO";
import { Link } from "wouter";

const HOUSING_NAV: HubNavItem[] = [
  { label: "Housing Resource Hub", href: "/housing", icon: Home },
  { label: "Housing Provider Checklist", href: "/housing/provider-checklist", icon: Check },
];
const HUB_COLOR = "oklch(0.48 0.12 192)";
const HUB_BG = "oklch(0.97 0.02 192)";
const LS_KEY = "av-housing-checklist-v1";

type ProviderData = {
  name: string;
  type: string;
  location: string;
  notes: string;
  checked: string[];
};

function emptyProvider(): ProviderData {
  return { name: "", type: "", location: "", notes: "", checked: [] };
}

function loadFromStorage(): ProviderData[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [emptyProvider(), emptyProvider(), emptyProvider()];
}

const QUESTIONS = [
  {
    category: "Licensing & Safety",
    icon: Shield,
    color: "oklch(0.48 0.12 192)",
    items: [
      { id: "h1", text: "Is the facility licensed by the state? Can you provide the license number?" },
      { id: "h2", text: "When was the last state inspection, and were there any violations or citations?" },
      { id: "h3", text: "What is the staff-to-resident ratio during the day and overnight?" },
      { id: "h4", text: "Are all staff trained in first aid, CPR, and disability-specific crisis response?" },
      { id: "h5", text: "What is the protocol for medical emergencies? Is there a nurse on staff or on call?" },
    ],
  },
  {
    category: "Staffing & Training",
    icon: Users,
    color: "oklch(0.55 0.15 260)",
    items: [
      { id: "h6", text: "What is the average staff tenure? How do you handle high staff turnover?" },
      { id: "h7", text: "Are staff trained specifically in the resident's disability (e.g., autism, intellectual disability, TBI)?" },
      { id: "h8", text: "How are staff screened — background checks, references, and abuse registry checks?" },
      { id: "h9", text: "Is there a dedicated case manager or support coordinator for each resident?" },
    ],
  },
  {
    category: "Daily Life & Supports",
    icon: Heart,
    color: "oklch(0.65 0.15 10)",
    items: [
      { id: "h10", text: "What does a typical daily schedule look like for residents?" },
      { id: "h11", text: "What community activities, day programs, or employment supports are offered?" },
      { id: "h12", text: "How are individual goals and support plans developed and reviewed?" },
      { id: "h13", text: "Can residents personalize their room? Are pets allowed?" },
      { id: "h14", text: "What is the policy for family visits, overnight stays, and home visits?" },
    ],
  },
  {
    category: "Medical & Behavioral Supports",
    icon: Star,
    color: "oklch(0.60 0.15 140)",
    items: [
      { id: "h15", text: "How are medications managed and administered? Who oversees medication administration?" },
      { id: "h16", text: "Do you have experience supporting residents with challenging behaviors or mental health needs?" },
      { id: "h17", text: "What behavioral support approaches do you use? Are restraints ever used?" },
      { id: "h18", text: "How do you coordinate with the resident's doctors, therapists, and specialists?" },
    ],
  },
  {
    category: "Funding & Contracts",
    icon: DollarSign,
    color: "oklch(0.72 0.15 55)",
    items: [
      { id: "h19", text: "Do you accept Medicaid HCBS waivers? Which waiver programs are you enrolled in?" },
      { id: "h20", text: "What is the monthly cost, and what is included vs. billed separately?" },
      { id: "h21", text: "What is the notice period required to move out? What happens if funding changes?" },
      { id: "h22", text: "Is there a waiting list? How long is the typical wait for a placement?" },
    ],
  },
  {
    category: "Rights & Advocacy",
    icon: FileText,
    color: "oklch(0.55 0.16 80)",
    items: [
      { id: "h23", text: "What is your grievance and complaint process for residents and families?" },
      { id: "h24", text: "How do you protect residents' rights to privacy, dignity, and self-determination?" },
      { id: "h25", text: "Is there a resident council or family advisory group? How often do they meet?" },
      { id: "h26", text: "What is your policy on restraints, seclusion, and restrictive interventions?" },
    ],
  },
];

const TOTAL_Q = QUESTIONS.reduce((a, c) => a + c.items.length, 0);

export default function HousingProviderChecklist() {
  const [activeProvider, setActiveProvider] = useState(0);
  const [providers, setProviders] = useState<ProviderData[]>(loadFromStorage);
  const [savedToast, setSavedToast] = useState(false);
  const [sharedToast, setSharedToast] = useState(false);
  const [showCompare, setShowCompare] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(LS_KEY, JSON.stringify(providers)); } catch {}
  }, [providers]);

  // Load from URL if shared
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const cmp = params.get("cmp");
      if (cmp) {
        const loaded = JSON.parse(decodeURIComponent(atob(cmp)));
        if (Array.isArray(loaded) && loaded.length === 3) setProviders(loaded);
      }
    } catch {}
  }, []);

  const updateField = (field: keyof ProviderData, value: string) => {
    setProviders(prev => prev.map((p, i) => i === activeProvider ? { ...p, [field]: value } : p));
  };

  const toggleCheck = (id: string) => {
    setProviders(prev => prev.map((p, i) => {
      if (i !== activeProvider) return p;
      const next = p.checked.includes(id) ? p.checked.filter(c => c !== id) : [...p.checked, id];
      return { ...p, checked: next };
    }));
  };

  const clearProvider = (idx: number) => {
    setProviders(prev => prev.map((p, i) => i === idx ? emptyProvider() : p));
  };

  const handleSave = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleShare = () => {
    try {
      const payload = btoa(encodeURIComponent(JSON.stringify(providers)));
      const url = `${window.location.origin}/housing/provider-checklist?cmp=${payload}`;
      navigator.clipboard.writeText(url).then(() => {
        setSharedToast(true);
        setTimeout(() => setSharedToast(false), 2500);
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handlePrintCompare = () => {
    const el = document.getElementById("compare-table-housing");
    if (!el) return;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`<html><head><title>Housing Provider Comparison — Ability Village</title>
      <style>body{font-family:sans-serif;padding:20px;font-size:12px}table{width:100%;border-collapse:collapse}th,td{border:1px solid #ddd;padding:8px;text-align:left}th{background:#f5f5f5;font-weight:600}tr:nth-child(even){background:#fafafa}.cat{background:#e8f4f8;font-weight:700;color:#1a6b7a;font-size:11px;text-transform:uppercase;letter-spacing:.05em}.check{text-align:center;font-size:16px}.total{font-weight:700;background:#e8f4f8}</style>
    </head><body>${el.innerHTML}</body></html>`);
    win.document.close();
    win.print();
  };

  const current = providers[activeProvider];
  const checkedCount = current.checked.length;

  return (
    <>
      <SEO
        title="Questions to Ask a Housing Provider — Group Home Checklist"
        description="Interactive checklist to evaluate and compare up to 3 group homes or supported living facilities for a person with a disability. Covers licensing, staffing, daily life, medical supports, funding, and resident rights."
        url="/housing/provider-checklist"
        breadcrumbs={[
          { name: "Housing Resource Hub", url: "https://abilityvillage.com/housing" },
          { name: "Housing Provider Checklist", url: "https://abilityvillage.com/housing/provider-checklist" },
        ]}
      />
      <HubLayout
        hubTitle="Questions to Ask a Housing Provider"
        hubTagline="Evaluate and compare up to 3 group homes, supported living facilities, or residential programs — licensing, staffing, daily life, medical supports, funding, and resident rights"
        hubColor={HUB_COLOR}
        hubBg={HUB_BG}
        hubIcon={Home}
        navItems={HOUSING_NAV}
        rootLabel="Housing Resource Hub"
        rootHref="/housing"
      >
        {/* Intro */}
        <div className="mb-6 p-5 rounded-2xl border border-teal-100 bg-teal-50">
          <h2 className="font-bold text-gray-900 mb-1">How to use this checklist</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Use the tabs below to compare up to 3 housing providers. This checklist covers group homes, supported living facilities, ICF/IDD settings, and other residential programs. Not all questions apply to every setting — focus on the categories most relevant to your loved one's needs. Your progress is automatically saved in your browser.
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
              Housing Provider Comparison Checklist
            </h2>
            <p className="text-sm text-gray-500 mt-1">Compare up to 3 providers. Answers auto-saved in your browser.</p>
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
            <div id="compare-table-housing">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr>
                    <th className="text-left py-2 pr-4 font-semibold text-gray-500 w-1/2">Question</th>
                    {providers.map((p, i) => (
                      <th key={i} className="text-center py-2 px-3 font-semibold text-gray-700 min-w-[100px]">
                        {p.name || p.type || `Provider ${i + 1}`}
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
                          {providers.map((p, i) => (
                            <td key={i} className="text-center py-2 px-3">
                              {p.checked.includes(id)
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
                    {providers.map((p, i) => (
                      <td key={i} className="text-center py-3 font-bold" style={{ color: HUB_COLOR }}>
                        {p.checked.length}/{TOTAL_Q}
                      </td>
                    ))}
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}

        {/* Provider tabs */}
        <div className="flex gap-2 mb-5 print:hidden">
          {[0, 1, 2].map(idx => {
            const p = providers[idx];
            const label = p.name || p.type || `Provider ${idx + 1}`;
            const isActive = activeProvider === idx;
            const hasData = p.checked.length > 0 || p.name || p.type;
            return (
              <button key={idx} onClick={() => setActiveProvider(idx)}
                className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all relative ${isActive ? "text-white border-transparent" : "text-gray-600 border-gray-200 bg-white hover:border-teal-200"}`}
                style={isActive ? { backgroundColor: HUB_COLOR } : {}}
              >
                {label}
                {hasData && !isActive && <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ backgroundColor: HUB_COLOR }} />}
                {p.checked.length > 0 && (
                  <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"}`}>
                    {p.checked.length}/{TOTAL_Q}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="mb-5 print:hidden">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-gray-500">{checkedCount} of {TOTAL_Q} questions asked for {current.name || `Provider ${activeProvider + 1}`}</span>
            <span className="text-xs font-bold" style={{ color: HUB_COLOR }}>{TOTAL_Q > 0 ? Math.round((checkedCount / TOTAL_Q) * 100) : 0}%</span>
          </div>
          <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
            <div className="h-full rounded-full transition-all duration-300" style={{ width: `${TOTAL_Q > 0 ? Math.round((checkedCount / TOTAL_Q) * 100) : 0}%`, backgroundColor: HUB_COLOR }} />
          </div>
        </div>

        {/* Provider info fields */}
        <div className="grid sm:grid-cols-3 gap-3 mb-5 p-4 rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div>
            <label className="text-xs font-semibold text-gray-500 block mb-1">Facility Name</label>
            <input type="text" placeholder="Sunrise Group Home..." value={current.name} onChange={e => updateField("name", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 print:border-gray-400" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 block mb-1">Type / Program</label>
            <input type="text" placeholder="Group Home / ICF / SLS..." value={current.type} onChange={e => updateField("type", e.target.value)}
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
                        className={`w-5 h-5 rounded border flex-shrink-0 mt-0.5 flex items-center justify-center transition-all print:border-gray-400 ${isChecked ? "border-transparent" : "border-gray-300 group-hover:border-teal-300"}`}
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
            <FileText className="h-4 w-4" style={{ color: HUB_COLOR }} />
            Notes — {current.name || `Provider ${activeProvider + 1}`}
          </h3>
          <textarea rows={4} placeholder="Write down anything the provider told you — waitlist length, Medicaid acceptance, inspection history, impressions, etc."
            value={current.notes} onChange={e => updateField("notes", e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 resize-none print:border-gray-400" />
        </div>

        {/* Clear + credit */}
        <div className="flex items-center justify-between mt-3 print:hidden">
          <p className="text-xs text-gray-400">Answers auto-saved. Free tool from Ability Village.</p>
          <button onClick={() => clearProvider(activeProvider)} className="text-xs text-red-400 hover:text-red-600 underline transition-colors">
            Clear Provider {activeProvider + 1}
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-3 hidden print:block">
          Printed from abilityvillage.com/housing/provider-checklist
        </p>

        {/* Related resources */}
        <div className="mt-10 p-5 rounded-2xl border border-gray-100 bg-white shadow-sm">
          <h3 className="font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Related Resources</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { title: "Housing Resource Hub", href: "/housing", desc: "Group homes, supported living, Section 8, and housing waitlists for people with disabilities." },
              { title: "Disability Benefits Guide", href: "/benefits-guide", desc: "SSI, SSDI, Medicaid HCBS waivers, and state programs that fund residential supports." },
              { title: "Questions to Ask a Dentist", href: "/dentistry/sensory-friendly", desc: "Compare up to 3 dental offices for sensory-friendly care and Medicaid acceptance." },
              { title: "Parent Resource Library", href: "/resources/parent-library", desc: "All free guides, resource packs, and interactive tools in one place." },
            ].map(r => (
              <Link key={r.href} href={r.href} className="flex flex-col p-4 rounded-xl border border-gray-100 hover:border-teal-100 hover:shadow-sm transition-all">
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
