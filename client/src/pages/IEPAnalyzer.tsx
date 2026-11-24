/* Rate My IEP — AI-Powered IEP Analyzer
 * Paste or type your IEP text → AI analyzes it and returns:
 * - Overall quality score
 * - Strengths
 * - Issues with severity and recommendations
 * - Missing accommodations and services
 * - Questions to ask at the next meeting
 */
import { useRef, useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { conditions } from "@/data/conditions";
import { trpc } from "@/lib/trpc";
import {
  ChevronRight, Loader2, AlertTriangle, CheckCircle, Info,
  Star, HelpCircle, Lightbulb, ArrowRight, RotateCcw, Shield, Upload, FileText, X, Sparkles
} from "lucide-react";
import { toast } from "sonner";

const SEVERITY_STYLES = {
  high: { label: "High Priority", color: "oklch(0.65 0.15 10)", bg: "oklch(0.97 0.02 10)", icon: <AlertTriangle className="h-4 w-4" /> },
  medium: { label: "Medium Priority", color: "oklch(0.60 0.15 55)", bg: "oklch(0.97 0.03 55)", icon: <Info className="h-4 w-4" /> },
  low: { label: "Low Priority", color: "oklch(0.55 0.12 260)", bg: "oklch(0.97 0.02 260)", icon: <Info className="h-4 w-4" /> },
};

const CATEGORY_LABELS: Record<string, string> = {
  goals: "IEP Goals",
  accommodations: "Accommodations",
  services: "Related Services",
  rights: "Legal Rights",
  language: "Goal Language",
  transition: "Transition Planning",
  other: "Other",
};

function ScoreRing({ score }: { score: number }) {
  const color = score >= 85 ? "oklch(0.55 0.15 140)" : score >= 70 ? "oklch(0.60 0.15 55)" : score >= 50 ? "oklch(0.65 0.15 10)" : "oklch(0.55 0.15 10)";
  const label = score >= 85 ? "Strong IEP" : score >= 70 ? "Adequate" : score >= 50 ? "Needs Work" : "Significant Gaps";
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="oklch(0.92 0.01 240)" strokeWidth="8" />
          <circle cx="50" cy="50" r="45" fill="none" stroke={color} strokeWidth="8"
            strokeDasharray={circumference} strokeDashoffset={strokeDashoffset}
            strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s ease" }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-gray-900">{score}</span>
          <span className="text-xs text-gray-500">/100</span>
        </div>
      </div>
      <span className="text-sm font-semibold mt-2" style={{ color }}>{label}</span>
    </div>
  );
}

export default function IEPAnalyzerPage() {
  const [iepText, setIepText] = useState("");
  const [childAge, setChildAge] = useState("");
  const [condition, setCondition] = useState("");
  const [state, setState] = useState("");
  const [result, setResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"issues" | "strengths" | "missing" | "questions">("issues");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [uploadStatus, setUploadStatus] = useState<"idle" | "extracting" | "ready">("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const analyzeMutation = trpc.iepAnalyzer.analyzeIEP.useMutation({
    onSuccess: (data) => { setResult(data); window.scrollTo({ top: 0, behavior: "smooth" }); },
    onError: (e) => toast.error(e.message || "Analysis failed. Please try again."),
  });

  const handleAnalyze = () => {
    if (iepText.trim().length < 100) {
      toast.error("Please paste at least 100 characters of IEP text for analysis.");
      return;
    }
    analyzeMutation.mutate({
      iepText: iepText.trim(),
      childAge: childAge ? parseInt(childAge) : undefined,
      primaryCondition: condition || undefined,
      state: state || undefined,
    });
  };

  const handleIepUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const supportedTypes = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "text/plain"];
    const isSupportedExtension = /\.(pdf|docx|txt)$/i.test(file.name);
    if (!supportedTypes.includes(file.type) && !isSupportedExtension) {
      toast.error("Choose a PDF, DOCX, or TXT copy of the IEP.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Please choose a file smaller than 10 MB.");
      return;
    }

    setUploadStatus("extracting");
    try {
      let extractedText = "";
      const lowerName = file.name.toLowerCase();
      if (lowerName.endsWith(".txt") || file.type === "text/plain") {
        extractedText = await file.text();
      } else if (lowerName.endsWith(".docx") || file.type.includes("wordprocessingml")) {
        const mammoth = await import("mammoth/mammoth.browser");
        const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
        extractedText = result.value;
      } else {
        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
        const pdf = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), useWorkerFetch: false }).promise;
        const pages = await Promise.all(Array.from({ length: pdf.numPages }, async (_, index) => {
          const page = await pdf.getPage(index + 1);
          const content = await page.getTextContent();
          return content.items.map(item => "str" in item ? item.str : "").join(" ");
        }));
        extractedText = pages.join("\n\n");
      }

      if (extractedText.trim().length < 100) {
        throw new Error("We could not extract enough selectable text. If this is a scanned PDF, paste the text or use a text-based PDF/DOCX copy.");
      }
      setIepText(extractedText.trim());
      setUploadedFileName(file.name);
      setUploadStatus("ready");
      toast.success("IEP text is ready. Review and edit it before starting your audit.");
    } catch (error) {
      setUploadStatus("idle");
      setUploadedFileName("");
      toast.error(error instanceof Error ? error.message : "We could not read that document. Try a text-based PDF, DOCX, or TXT file.");
    }
  };

  const clearUploadedIep = () => {
    setIepText("");
    setUploadedFileName("");
    setUploadStatus("idle");
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <SEO
        title="Rate My IEP — Free AI-Powered IEP Analyzer"
        description="Paste your child's IEP and get an instant AI analysis: quality score, missing accommodations, weak goal language, and specific questions to ask at your next IEP meeting."
        url="https://abilityvillage.com/iep-analyzer"
      />
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero */}
        <section className="py-14" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <nav className="flex items-center gap-1.5 text-sm mb-5" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/education" className="hover:text-white transition-colors">Education Resource Hub</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white">Rate My IEP</span>
            </nav>
            <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-white mb-3" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>AI-Powered Tool</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Audit My IEP</h1>
            <p className="text-gray-300 text-lg max-w-xl">Upload or paste an IEP, review the extracted text, and get an AI-guided audit of strengths, missing supports, goal language, and questions for the next meeting.</p>
          </div>
        </section>

        <div className="container py-10">
          {result ? (
            /* Results view */
            <div>
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>IEP Analysis Results</h2>
                <button onClick={() => { setResult(null); setActiveTab("issues"); }} className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-600 transition-colors px-3 py-2 rounded-xl hover:bg-gray-100">
                  <RotateCcw className="h-4 w-4" /> Analyze Another IEP
                </button>
              </div>

              {/* Score + summary */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
                <div className="flex items-start gap-6 flex-wrap">
                  <ScoreRing score={result.overallScore} />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Overall Assessment</h3>
                    <p className="text-gray-700 text-sm leading-relaxed mb-4">{result.summary}</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-1.5 text-green-700"><CheckCircle className="h-4 w-4" /> {result.strengthsCount} Strength{result.strengthsCount !== 1 ? "s" : ""}</div>
                      <div className="flex items-center gap-1.5 text-red-600"><AlertTriangle className="h-4 w-4" /> {result.issuesCount} Issue{result.issuesCount !== 1 ? "s" : ""} Found</div>
                      <div className="flex items-center gap-1.5 text-amber-600"><Lightbulb className="h-4 w-4" /> {result.missingAccommodations?.length ?? 0} Missing Accommodations</div>
                      <div className="flex items-center gap-1.5 text-blue-600"><HelpCircle className="h-4 w-4" /> {result.questionsToAsk?.length ?? 0} Questions to Ask</div>
                    </div>
                  </div>
                </div>
              </div>

              {result.plainEnglishSummary && (
                <section aria-labelledby="plain-english-summary" className="mb-6 overflow-hidden rounded-2xl border border-teal-100 bg-[oklch(0.97_0.02_192)] shadow-sm">
                  <div className="flex items-center gap-3 border-b border-teal-100 bg-teal-50 px-5 py-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white"><Sparkles className="h-5 w-5" /></div>
                    <div><p className="text-xs font-bold uppercase tracking-wider text-teal-700">Parent-friendly guide</p><h3 id="plain-english-summary" className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>In Plain English</h3></div>
                  </div>
                  <div className="p-5 md:p-6">
                    <h4 className="text-lg font-bold text-slate-900">{result.plainEnglishSummary.headline}</h4>
                    <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-700">{result.plainEnglishSummary.explanation}</p>
                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                      <div className="rounded-xl bg-white p-4 ring-1 ring-teal-100"><p className="mb-2 text-xs font-bold uppercase tracking-wide text-teal-700">Good to know</p><ul className="space-y-2">{result.plainEnglishSummary.goodToKnow?.map((item: string, index: number) => <li key={index} className="flex gap-2 text-sm leading-relaxed text-slate-700"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />{item}</li>)}</ul></div>
                      <div className="rounded-xl bg-white p-4 ring-1 ring-orange-100"><p className="mb-2 text-xs font-bold uppercase tracking-wide text-orange-700">Focus on next</p><ul className="space-y-2">{result.plainEnglishSummary.priorityNextSteps?.map((item: string, index: number) => <li key={index} className="flex gap-2 text-sm leading-relaxed text-slate-700"><ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />{item}</li>)}</ul></div>
                    </div>
                    <p className="mt-4 text-xs leading-relaxed text-slate-500">This is an educational summary, not legal or medical advice. Use it to prepare questions and review the original IEP with the school team or a qualified advocate.</p>
                  </div>
                </section>
              )}

              {/* Tabs */}
              <div className="flex border-b border-gray-100 mb-6 overflow-x-auto">
                {[
                  { id: "issues", label: `Issues (${result.issuesCount})` },
                  { id: "strengths", label: `Strengths (${result.strengthsCount})` },
                  { id: "missing", label: `Missing (${(result.missingAccommodations?.length ?? 0) + (result.missingServices?.length ?? 0)})` },
                  { id: "questions", label: `Questions (${result.questionsToAsk?.length ?? 0})` },
                ].map(t => (
                  <button key={t.id} onClick={() => setActiveTab(t.id as typeof activeTab)}
                    className={`flex-shrink-0 px-5 py-3 text-sm font-semibold border-b-2 transition-all ${activeTab === t.id ? "border-teal-500 text-teal-700" : "border-transparent text-gray-500 hover:text-gray-700"}`}
                  >{t.label}</button>
                ))}
              </div>

              {/* Issues tab */}
              {activeTab === "issues" && (
                <div className="space-y-4">
                  {result.issues?.length === 0 && <p className="text-gray-500 text-sm text-center py-8">No major issues found — great IEP!</p>}
                  {result.issues?.map((issue: any, idx: number) => {
                    const style = SEVERITY_STYLES[issue.severity as keyof typeof SEVERITY_STYLES];
                    return (
                      <div key={idx} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: style.bg, color: style.color }}>{style.icon}</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: style.bg, color: style.color }}>{style.label}</span>
                              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{CATEGORY_LABELS[issue.category] ?? issue.category}</span>
                            </div>
                            <h4 className="font-bold text-gray-900 text-sm mb-1">{issue.title}</h4>
                            <p className="text-sm text-gray-600 mb-2">{issue.description}</p>
                            <div className="flex items-start gap-2 p-3 rounded-xl" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
                              <Lightbulb className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.48 0.12 192)" }} />
                              <p className="text-xs text-gray-700"><strong>Recommendation:</strong> {issue.recommendation}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Strengths tab */}
              {activeTab === "strengths" && (
                <div className="space-y-3">
                  {result.strengths?.length === 0 && <p className="text-gray-500 text-sm text-center py-8">No specific strengths identified.</p>}
                  {result.strengths?.map((s: any, idx: number) => (
                    <div key={idx} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5 text-green-500" />
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-0.5">{s.title}</h4>
                        <p className="text-xs text-gray-600">{s.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Missing tab */}
              {activeTab === "missing" && (
                <div className="space-y-6">
                  {result.missingAccommodations?.length > 0 && (
                    <div>
                      <h3 className="font-bold text-gray-900 mb-3 text-sm">Missing Accommodations</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {result.missingAccommodations.map((a: string, idx: number) => (
                          <div key={idx} className="flex items-center gap-2 p-3 rounded-xl bg-white border border-amber-100">
                            <AlertTriangle className="h-3.5 w-3.5 flex-shrink-0 text-amber-500" />
                            <span className="text-xs text-gray-700">{a}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {result.missingServices?.length > 0 && (
                    <div>
                      <h3 className="font-bold text-gray-900 mb-3 text-sm">Missing Related Services</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {result.missingServices.map((s: string, idx: number) => (
                          <div key={idx} className="flex items-center gap-2 p-3 rounded-xl bg-white border border-blue-100">
                            <Info className="h-3.5 w-3.5 flex-shrink-0 text-blue-500" />
                            <span className="text-xs text-gray-700">{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Questions tab */}
              {activeTab === "questions" && (
                <div className="space-y-2">
                  {result.questionsToAsk?.map((q: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>{idx + 1}</div>
                      <p className="text-sm text-gray-700">{q}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* CTA */}
              <div className="mt-8 p-6 rounded-2xl text-center" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
                <p className="text-white font-semibold mb-2">Ready to take action?</p>
                <p className="text-gray-400 text-sm mb-4">Use our IEP Prep Wizard to create a customized checklist for your next meeting.</p>
                <Link href="/iep-prep" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.72 0.15 55)", color: "white" }}>
                  Open IEP Prep Wizard <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            /* Input form */
              <div className="max-w-3xl mx-auto">
              <section className="mb-6 rounded-2xl border border-teal-100 bg-teal-50 p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-sm font-bold text-white">1</div>
                  <div><p className="font-bold text-slate-900">Add your IEP</p><p className="mt-1 text-sm leading-relaxed text-slate-700">Upload a PDF, DOCX, or TXT copy, or paste the text below. We extract the text in your browser so you can review it before starting the audit.</p></div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3 text-sm">
                  {["2. Review and remove identifying details", "3. Add optional context", "4. Start your IEP audit"].map(step => <div key={step} className="rounded-xl border border-teal-100 bg-white px-3 py-2 font-medium text-slate-700">{step}</div>)}
                </div>
              </section>

              {/* Disclaimer */}
              <div className="flex items-start gap-3 p-4 rounded-2xl mb-6" style={{ backgroundColor: "oklch(0.97 0.02 55)", border: "1px solid oklch(0.88 0.06 55)" }}>
                <Shield className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.60 0.15 55)" }} />
                <div className="text-sm text-gray-700">
                  <strong>Privacy:</strong> The selected file is read locally to fill the review box; the original file is not uploaded or stored by this step. Only the text you choose to submit is sent to the AI for analysis. Remove names, student IDs, addresses, and other identifying details if you prefer.
                </div>
              </div>

              {/* Optional context */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Child's Age (optional)</label>
                  <input type="number" min={3} max={22} value={childAge} onChange={e => setChildAge(e.target.value)} placeholder="e.g. 8"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Primary Disability (optional)</label>
                  <input type="text" value={condition} onChange={e => setCondition(e.target.value)} placeholder="e.g. Autism, ADHD"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">State (optional)</label>
                  <input type="text" value={state} onChange={e => setState(e.target.value)} placeholder="e.g. California"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
                </div>
              </div>

              {/* IEP upload and text review */}
              <div className="mb-4">
                <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-teal-300 bg-teal-50/60 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3"><div className="rounded-xl bg-white p-2 text-teal-700 shadow-sm"><Upload className="h-5 w-5" /></div><div><label htmlFor="iep-document-upload" className="block font-bold text-slate-900">Upload your IEP to begin</label><p className="mt-0.5 text-xs leading-relaxed text-slate-600">PDF, DOCX, or TXT · up to 10 MB · scanned PDFs may need a text-based copy.</p></div></div>
                  <div className="flex shrink-0 gap-2"><input ref={fileInputRef} id="iep-document-upload" type="file" accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" onChange={handleIepUpload} className="sr-only" /><button type="button" onClick={() => fileInputRef.current?.click()} disabled={uploadStatus === "extracting"} className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>{uploadStatus === "extracting" ? <><Loader2 className="h-4 w-4 animate-spin" /> Reading document…</> : <><Upload className="h-4 w-4" /> Upload IEP</>}</button></div>
                </div>
                {uploadedFileName && <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-3 py-2.5 text-sm text-green-800"><span className="flex min-w-0 items-center gap-2"><FileText className="h-4 w-4 shrink-0" /><span className="truncate"><strong>Ready to review:</strong> {uploadedFileName}</span></span><button type="button" onClick={clearUploadedIep} className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold hover:bg-green-100"><X className="h-3.5 w-3.5" /> Clear</button></div>}
              </div>

              <div className="mb-4">
                <label htmlFor="iep-audit-text" className="block text-xs font-semibold text-gray-600 mb-1">
                  Review IEP Text for Your Audit <span className="text-red-400">*</span>
                  <span className="font-normal text-gray-400 ml-1">({iepText.length} characters)</span>
                </label>
                <textarea
                  id="iep-audit-text"
                  value={iepText}
                  onChange={e => setIepText(e.target.value)}
                  placeholder="Upload an IEP above or paste the text here. Review the text and remove any personal information you do not want included before starting your audit.

Example sections to include:
• Present Levels of Academic Achievement
• Annual Goals and Objectives
• Special Education Services
• Accommodations and Modifications
• Transition Planning (if applicable)"
                  rows={16}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none"
                />
              </div>

              <button
                onClick={handleAnalyze}
                disabled={iepText.trim().length < 100 || analyzeMutation.isPending}
                className="w-full py-4 rounded-2xl text-white font-bold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 shadow-lg"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                {analyzeMutation.isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Analyzing IEP... This may take 15–30 seconds
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Star className="h-5 w-5" />
                    Start My IEP Audit
                  </span>
                )}
              </button>

              {/* What to expect */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: <Star className="h-5 w-5" />, label: "Quality Score", desc: "0–100 rating" },
                  { icon: <AlertTriangle className="h-5 w-5" />, label: "Issues Found", desc: "With severity" },
                  { icon: <Lightbulb className="h-5 w-5" />, label: "Missing Items", desc: "Accommodations & services" },
                  { icon: <HelpCircle className="h-5 w-5" />, label: "Questions to Ask", desc: "At your next meeting" },
                ].map(item => (
                  <div key={item.label} className="bg-white rounded-2xl border border-gray-100 p-3 text-center">
                    <div className="flex justify-center mb-1" style={{ color: "oklch(0.48 0.12 192)" }}>{item.icon}</div>
                    <p className="text-xs font-semibold text-gray-900">{item.label}</p>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
