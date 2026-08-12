import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, FileDown, Printer, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { THERAPIST_QUESTIONS } from "./TherapistQuestionsChecklist";

const STORAGE_KEY = "av-therapist-checklist-v2";
const LEGACY_STORAGE_KEY = "av-therapist-checklist-v1";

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

const ratingLabels: Record<Exclude<ResponseRating, "">, string> = {
  "good-fit": "Good fit",
  "follow-up": "Ask more",
  concern: "Concern",
};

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

function loadComparison(): TherapistData[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) return parsed.slice(0, 3).map(normalizeTherapist);
  } catch {
    // The private export remains usable even when a browser draft is unavailable.
  }
  return [];
}

function hasSavedData(therapist: TherapistData) {
  return Boolean(therapist.name || therapist.specialty || therapist.location || therapist.notes || therapist.checked.length || Object.keys(therapist.responses).length);
}

export default function TherapistComparisonExport() {
  const [therapists] = useState(loadComparison);
  const populatedTherapists = useMemo(() => therapists.filter(hasSavedData), [therapists]);
  const exportedOn = useMemo(() => new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }), []);

  useEffect(() => {
    document.title = "Therapist Comparison — Print-Ready PDF | Ability Village";
  }, []);

  return (
    <>
      <SEO title="Therapist Comparison Export" description="Private, print-ready therapist comparison export." url="/education/therapist-questions-checklist/export" noindex />
      <div className="min-h-screen bg-stone-50">
        <Header />
        <main className="pt-[88px] pb-12 print:pt-0 print:pb-0">
          <div className="mx-auto max-w-6xl px-4 print:max-w-none print:px-0">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
              <Link href="/education/therapist-questions-checklist" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:underline">
                <ArrowLeft className="h-4 w-4" /> Back to checklist
              </Link>
              <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5">
                <FileDown className="h-4 w-4" /> Download PDF / Print
              </button>
            </div>

            <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm print:rounded-none print:border-0 print:p-0 print:shadow-none">
              <header className="border-b border-stone-200 pb-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">Ability Village · Private comparison</p>
                    <h1 className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Therapist Comparison Summary</h1>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">A structured record of questions asked, provider responses, decision ratings, and follow-up notes. Generated {exportedOn}.</p>
                  </div>
                  <div className="rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 text-sm text-teal-950">
                    <div className="flex items-center gap-2 font-semibold"><ShieldCheck className="h-4 w-4" /> Private browser data</div>
                    <p className="mt-1 text-xs leading-relaxed">This export is assembled from information stored in this browser. It is not shared through a link.</p>
                  </div>
                </div>
              </header>

              {populatedTherapists.length === 0 ? (
                <section className="py-16 text-center">
                  <h2 className="text-xl font-bold text-slate-900">No saved comparison yet</h2>
                  <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-600">Return to the checklist, add provider names, answers, or ratings, then choose <strong>Export structured PDF</strong> again. Your data stays in this browser unless you print or save it.</p>
                  <Link href="/education/therapist-questions-checklist" className="mt-5 inline-flex rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white">Return to checklist</Link>
                </section>
              ) : (
                <>
                  <section className="mt-8 overflow-x-auto" aria-labelledby="provider-summary-heading">
                    <h2 id="provider-summary-heading" className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>At a glance</h2>
                    <table className="mt-3 w-full min-w-[720px] border-collapse text-left text-sm">
                      <thead><tr className="border-b-2 border-slate-800 text-slate-800"><th className="px-3 py-2 font-bold">Provider</th><th className="px-3 py-2 font-bold">Specialty / clinic</th><th className="px-3 py-2 font-bold">Location</th><th className="px-3 py-2 font-bold">Questions asked</th><th className="px-3 py-2 font-bold">Decision signals</th></tr></thead>
                      <tbody>
                        {populatedTherapists.map((therapist, index) => {
                          const ratings = Object.values(therapist.responses).reduce<Record<Exclude<ResponseRating, "">, number>>((total, response) => {
                            if (response.rating) total[response.rating] += 1;
                            return total;
                          }, { "good-fit": 0, "follow-up": 0, concern: 0 });
                          return <tr key={index} className="border-b border-stone-200 align-top"><td className="px-3 py-3 font-semibold text-slate-900">{therapist.name || `Provider ${index + 1}`}</td><td className="px-3 py-3 text-slate-700">{therapist.specialty || "—"}</td><td className="px-3 py-3 text-slate-700">{therapist.location || "—"}</td><td className="px-3 py-3 text-slate-700">{therapist.checked.length}</td><td className="px-3 py-3 text-xs leading-relaxed text-slate-700">{ratings["good-fit"]} good fit · {ratings["follow-up"]} ask more · {ratings.concern} concern</td></tr>;
                        })}
                      </tbody>
                    </table>
                  </section>

                  <section className="mt-10" aria-labelledby="response-details-heading">
                    <h2 id="response-details-heading" className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Questions and responses</h2>
                    <p className="mt-1 text-sm text-slate-600">Blank response cells indicate that no answer or rating was saved for that provider.</p>
                    {THERAPIST_QUESTIONS.map(category => (
                      <section key={category.category} className="mt-7 break-inside-avoid">
                        <h3 className="border-b-2 pb-2 text-base font-bold" style={{ color: category.color, borderColor: category.color }}>{category.category}</h3>
                        <p className="mt-2 rounded-lg bg-stone-50 px-3 py-2 text-xs leading-relaxed text-slate-600"><strong>Listen for:</strong> {category.listenFor}</p>
                        <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[780px] border-collapse text-left text-xs"><thead><tr className="border-b border-stone-300"><th className="w-[29%] px-2 py-2 font-bold text-slate-800">Question</th>{populatedTherapists.map((therapist, index) => <th key={index} className="px-2 py-2 font-bold text-slate-800">{therapist.name || therapist.specialty || `Provider ${index + 1}`}</th>)}</tr></thead><tbody>{category.items.map(({ id, text }) => <tr key={id} className="border-b border-stone-200 align-top"><td className="px-2 py-3 leading-relaxed text-slate-800">{text}</td>{populatedTherapists.map((therapist, index) => { const response = therapist.responses[id]; return <td key={index} className="px-2 py-3 leading-relaxed text-slate-700">{response?.rating && <strong>{ratingLabels[response.rating]}<br /></strong>}{response?.note || (therapist.checked.includes(id) ? "Asked — no response note saved" : "—")}</td>; })}</tr>)}</tbody></table></div>
                      </section>
                    ))}
                  </section>

                  <section className="mt-10 break-inside-avoid" aria-labelledby="overall-notes-heading">
                    <h2 id="overall-notes-heading" className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Overall notes and next steps</h2>
                    <div className="mt-3 grid gap-4 md:grid-cols-2">{populatedTherapists.map((therapist, index) => <div key={index} className="rounded-xl border border-stone-200 p-4"><h3 className="font-bold text-slate-900">{therapist.name || therapist.specialty || `Provider ${index + 1}`}</h3><p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{therapist.notes || "No overall notes saved."}</p></div>)}</div>
                  </section>
                </>
              )}

              <footer className="mt-10 border-t border-stone-200 pt-4 text-xs leading-relaxed text-slate-500">This is a family decision-support tool, not clinical, legal, or financial advice. Keep printed copies in a private place. Printed from AbilityVillage.com.</footer>
            </article>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
