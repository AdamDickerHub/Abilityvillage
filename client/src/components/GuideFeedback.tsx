import { useState } from "react";
import { Flag, ThumbsDown, ThumbsUp } from "lucide-react";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function GuideFeedback({ path }: { path: string }) {
  const { trackEvent } = useAnalytics();
  const [response, setResponse] = useState<"helpful" | "not_yet" | null>(null);

  const record = (value: "helpful" | "not_yet") => {
    setResponse(value);
    trackEvent("guide_helpfulness_recorded", { response: value, guide_path: path });
  };

  return (
    <section className="border-t border-slate-100 bg-slate-50 py-7" aria-labelledby="guide-feedback-heading">
      <div className="container max-w-5xl">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:p-5">
          <div>
            <h2 id="guide-feedback-heading" className="font-bold text-slate-900">Was this guide helpful?</h2>
            <p className="mt-1 text-sm text-slate-600">Your response helps us prioritize clearer guidance. Do not include personal, medical, legal, or financial details.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => record("helpful")} aria-pressed={response === "helpful"} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold ${response === "helpful" ? "bg-teal-700 text-white" : "bg-teal-50 text-teal-800 hover:bg-teal-100"}`}><ThumbsUp className="h-4 w-4" />Yes</button>
            <button type="button" onClick={() => record("not_yet")} aria-pressed={response === "not_yet"} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold ${response === "not_yet" ? "bg-slate-700 text-white" : "bg-slate-100 text-slate-800 hover:bg-slate-200"}`}><ThumbsDown className="h-4 w-4" />Not yet</button>
            <a href={`mailto:info@abilityvillage.com?subject=${encodeURIComponent(`Content correction suggestion: ${path}`)}`} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold text-amber-800 hover:bg-amber-50"><Flag className="h-4 w-4" />Report a correction</a>
          </div>
        </div>
      </div>
    </section>
  );
}
