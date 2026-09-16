import { useEffect, useMemo, useState } from "react";
import { Check, CheckCircle2, Download, ExternalLink, FileSearch, ListChecks, RotateCcw, Search } from "lucide-react";
import { Link } from "wouter";

const STORAGE_KEY = "av-education-school-support-checklist:v1";

const CHECKLIST_STEPS = [
  { id: "observe", label: "Write down the specific school-day barriers you are seeing.", detail: "Focus on communication, instructions, safety, personal care, transitions, regulation, learning, or access." },
  { id: "urgent-plan", label: "Ask how immediate safety, health, or personal-care needs will be met today.", detail: "Clarify who is responsible, the timing, backup staff, supplies, and parent notification." },
  { id: "written-concerns", label: "Put your concerns and meeting request in writing.", detail: "Keep a copy of the email and each response in one secure place." },
  { id: "evaluation", label: "Request a comprehensive evaluation if a disability may be affecting school participation.", detail: "Ask that all suspected areas of need are considered, not only a diagnostic label." },
  { id: "temporary-supports", label: "Ask for a temporary written support plan while school processes continue.", detail: "Name current communication, safety, transition, regulation, or personal-care supports." },
  { id: "follow-up", label: "Record the school’s response, next contact, and follow-up date.", detail: "Bring your notes to any meeting and update the plan when needs change." },
] as const;

type Topic = "all" | "evaluation" | "iep" | "504" | "meeting" | "communication" | "family-support";

const RESOURCE_TOPICS: { id: Topic; label: string }[] = [
  { id: "all", label: "All resources" },
  { id: "evaluation", label: "Evaluations" },
  { id: "iep", label: "IEP" },
  { id: "504", label: "504" },
  { id: "meeting", label: "Meetings" },
  { id: "communication", label: "Communication" },
  { id: "family-support", label: "Family help" },
];

const RESOURCES: Array<{
  title: string;
  description: string;
  href: string;
  topic: Exclude<Topic, "all">;
  external?: boolean;
}> = [
  { title: "Request an evaluation", description: "Learn what to ask for when a disability or suspected disability may be affecting access to school.", href: "/education/evaluations-assessments", topic: "evaluation" },
  { title: "IDEA initial evaluation regulation", description: "Review the federal IDEA starting point for initial evaluations; state timelines and procedures may differ.", href: "https://sites.ed.gov/idea/regs/b/d/300.301", topic: "evaluation", external: true },
  { title: "IEP support guide", description: "Explore individualized special education, related services, and meeting preparation.", href: "/education/iep", topic: "iep" },
  { title: "Understand 504 plans", description: "Learn about disability-related access supports and accommodations in school.", href: "/education/504", topic: "504" },
  { title: "Prepare for a school meeting", description: "Use Ability Village’s structured meeting-preparation tool to organize concerns and questions.", href: "/iep-prep", topic: "meeting" },
  { title: "Education planning template", description: "Create a private, browser-local plan for priorities, questions, and next actions.", href: "/tools/education-planning-template", topic: "meeting" },
  { title: "AAC and school communication", description: "Explore communication supports and assistive technology questions to bring to the school team.", href: "/technology/aac", topic: "communication" },
  { title: "IDEA Prior Written Notice", description: "Review the federal rule on written notice when a school proposes or refuses certain IDEA actions.", href: "https://sites.ed.gov/idea/regs/b/e/300.503", topic: "evaluation", external: true },
  { title: "Find your Parent Center", description: "Locate a U.S. Parent Training and Information Center or Community Parent Resource Center for free family support.", href: "https://www.parentcenterhub.org/find-your-center/", topic: "family-support", external: true },
  { title: "Find local school support", description: "Search source-backed special education and school-support listings for your selected location.", href: "/directory?category=Special%20Education", topic: "family-support" },
];

function useStoredChecklist() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setCompleted(parsed.filter((item): item is string => typeof item === "string"));
        }
      }
    } catch {
      // Local progress is optional; retain a usable checklist if storage is unavailable.
    } finally {
      setIsReady(true);
    }
  }, []);

  const save = (next: string[]) => {
    setCompleted(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // The visible state remains available for this visit when browser storage is disabled.
    }
  };

  return { completed, isReady, save };
}

export default function EducationSchoolSupportTools() {
  const { completed, isReady, save } = useStoredChecklist();
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<Topic>("all");
  const completedCount = CHECKLIST_STEPS.filter((step) => completed.includes(step.id)).length;
  const progress = Math.round((completedCount / CHECKLIST_STEPS.length) * 100);

  const resources = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return RESOURCES.filter((resource) => {
      const matchesTopic = topic === "all" || resource.topic === topic;
      const searchText = `${resource.title} ${resource.description} ${resource.topic}`.toLowerCase();
      return matchesTopic && (!normalizedQuery || searchText.includes(normalizedQuery));
    });
  }, [query, topic]);

  const toggleStep = (id: string) => {
    save(completed.includes(id) ? completed.filter((step) => step !== id) : [...completed, id]);
  };

  return (
    <section className="container pb-8" aria-label="School support planning tools">
      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="border border-blue-100 bg-white p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">Private progress checklist</p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Track your next school-support steps</h2>
            </div>
            <ListChecks className="h-7 w-7 shrink-0 text-blue-700" aria-hidden="true" />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">Check off steps as you complete them. Progress is saved only in this browser, not to your account or a school record.</p>
          <a href="/manus-storage/education-school-support-checklist_2175c572.pdf" download className="mt-4 inline-flex items-center gap-2 border border-blue-700 bg-white px-3 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-50"><Download className="h-4 w-4" />Download printable family checklist (PDF)</a>

          <div className="mt-5" aria-live="polite">
            <div className="flex items-center justify-between text-sm font-semibold text-gray-800"><span>{isReady ? `${completedCount} of ${CHECKLIST_STEPS.length} complete` : "Loading your local progress…"}</span><span>{isReady ? `${progress}%` : ""}</span></div>
            <div className="mt-2 h-2 bg-blue-100" aria-hidden="true"><div className="h-2 bg-blue-700 transition-[width] duration-200" style={{ width: `${isReady ? progress : 0}%` }} /></div>
          </div>

          <div className="mt-5 divide-y divide-blue-100 border-y border-blue-100">
            {CHECKLIST_STEPS.map((step) => {
              const checked = completed.includes(step.id);
              return (
                <label key={step.id} className="flex cursor-pointer items-start gap-3 py-4">
                  <input type="checkbox" checked={checked} onChange={() => toggleStep(step.id)} className="sr-only" />
                  <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${checked ? "border-blue-700 bg-blue-700 text-white" : "border-gray-300 bg-white"}`} aria-hidden="true"><Check className={`h-3.5 w-3.5 ${checked ? "opacity-100" : "opacity-0"}`} /></span>
                  <span><span className={`block text-sm font-semibold ${checked ? "text-gray-500 line-through" : "text-gray-900"}`}>{step.label}</span><span className="mt-1 block text-xs leading-relaxed text-gray-600">{step.detail}</span></span>
                </label>
              );
            })}
          </div>

          <button type="button" onClick={() => save([])} disabled={!completed.length} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 underline underline-offset-4 disabled:cursor-not-allowed disabled:text-gray-400"><RotateCcw className="h-4 w-4" />Reset local progress</button>
        </div>

        <div id="education-resource-finder" className="border border-blue-100 bg-blue-50/60 p-5 md:p-6 scroll-mt-28">
          <div className="flex items-start justify-between gap-4">
            <div><p className="text-xs font-semibold uppercase tracking-widest text-blue-700">Education resource finder</p><h2 className="mt-2 text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Find the next IEP or 504 resource</h2></div>
            <FileSearch className="h-7 w-7 shrink-0 text-blue-700" aria-hidden="true" />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">Search by a question or narrow the list by topic. Resources explain options and prepare conversations; they do not determine eligibility or legal rights.</p>

          <div className="relative mt-5"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search evaluation, IEP, 504, communication…" aria-label="Search Education Resource Hub resources" className="w-full border border-blue-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 outline-none ring-blue-600 placeholder:text-gray-500 focus:ring-2" /></div>
          <div className="mt-3 flex flex-wrap gap-2" aria-label="Filter Education Resource Hub resources by topic">
            {RESOURCE_TOPICS.map((item) => <button key={item.id} type="button" aria-pressed={topic === item.id} onClick={() => setTopic(item.id)} className={`border px-3 py-1.5 text-xs font-semibold ${topic === item.id ? "border-blue-700 bg-blue-700 text-white" : "border-blue-200 bg-white text-blue-800 hover:bg-blue-100"}`}>{item.label}</button>)}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2" aria-live="polite">
            {resources.map((resource) => {
              const classes = "group flex min-h-28 flex-col justify-between border border-blue-100 bg-white p-4 hover:border-blue-300 hover:shadow-sm";
              const content = <><div><h3 className="text-sm font-bold text-gray-900 group-hover:text-blue-700">{resource.title}</h3><p className="mt-1 text-xs leading-relaxed text-gray-600">{resource.description}</p></div><span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">Open resource {resource.external ? <ExternalLink className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}</span></>;
              return resource.external ? <a key={resource.href} className={classes} href={resource.href} target="_blank" rel="noreferrer">{content}</a> : <Link key={resource.href} className={classes} href={resource.href}>{content}</Link>;
            })}
          </div>
          {!resources.length && <p className="mt-5 border border-dashed border-blue-200 bg-white p-4 text-sm text-gray-700">No resources match that search yet. Try “evaluation,” “IEP,” “504,” or choose All resources.</p>}
        </div>
      </div>
    </section>
  );
}
