import { useId } from "react";
import { Link } from "wouter";
import { ArrowRight, Check, RotateCcw, ShieldCheck } from "lucide-react";
import {
  academyModuleHref,
  VETERANS_ACADEMY_MODULE_COUNT,
} from "@shared/veteransAcademy";
import { useVeteransAcademyProgress } from "@/hooks/useVeteransAcademyProgress";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-4";
const button = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-bold text-slate-800 hover:bg-slate-50 ${focusRing}`;
const primary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-base font-bold text-white hover:bg-teal-950 ${focusRing}`;

export interface VeteransAcademyProgressProps {
  moduleId?: number;
  showContinue?: boolean;
}

export function VeteransAcademyProgress({ moduleId, showContinue = true }: VeteransAcademyProgressProps) {
  const progress = useVeteransAcademyProgress();
  const id = useId();
  const nextId = Array.from({ length: VETERANS_ACADEMY_MODULE_COUNT }, (_, index) => index + 1)
    .find(value => !progress.explored.includes(value)) ?? 1;
  const allExplored = progress.explored.length === VETERANS_ACADEMY_MODULE_COUNT;
  const isExplored = moduleId !== undefined && progress.explored.includes(moduleId);

  return (
    <section
      data-testid="academy-progress"
      aria-labelledby={`${id}-heading`}
      className="min-w-0 rounded-2xl border border-teal-200 bg-teal-50 p-5 text-base text-slate-800 sm:p-7"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-teal-800" aria-hidden="true" />
        <div className="min-w-0">
          <h2 id={`${id}-heading`} className="text-2xl font-bold text-navy">Your optional explored list</h2>
          <p id={`${id}-privacy`} className="mt-3 max-w-prose text-base leading-7">
            Mark a module explored when <strong>you</strong> choose. Marks are self-reported,
            not tied to knowledge-check answers, a quiz grade, or official course completion.
            No accredited certificate is issued.
          </p>
          <p className="mt-2 max-w-prose text-base leading-7 text-slate-700">
            Enabling browser progress saves only a list of module numbers (1–8) on this device.
            No quiz answers, prompts, practice notes, plans, or personal records are stored or
            sent by these Academy controls. On a shared device, anyone using this browser may see your marks.
          </p>
        </div>
      </div>

      <p
        id={`${id}-status`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="mt-5 rounded-xl border border-teal-200 bg-white p-4 text-base leading-7 text-teal-950"
      >
        <strong>{progress.mode === "saved" ? "Saved in this browser. " : progress.mode === "session" ? "This-session-only. " : "Progress off. "}</strong>
        {progress.status}
      </p>

      {progress.enabled && (
        <div className="mt-5">
          <label htmlFor={`${id}-meter`} className="block font-bold text-teal-950">
            {progress.explored.length} of {VETERANS_ACADEMY_MODULE_COUNT} modules marked explored by you
          </label>
          <progress
            id={`${id}-meter`}
            value={progress.explored.length}
            max={VETERANS_ACADEMY_MODULE_COUNT}
            className="mt-3 block h-3 w-full max-w-xl overflow-hidden rounded-full accent-teal-800"
          >
            {progress.explored.length} of {VETERANS_ACADEMY_MODULE_COUNT} explored
          </progress>
          {allExplored && (
            <p className="mt-3 text-base leading-7">All eight are on your explored list. Revisit any lesson, or review module 1. This is not a completion credential.</p>
          )}
        </div>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap" aria-describedby={`${id}-privacy ${id}-status`}>
        <label htmlFor={`${id}-enable`} className={`inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-teal-300 bg-white px-5 py-3 text-base font-bold text-teal-950 ${focusRing}`}>
          <input
            id={`${id}-enable`}
            type="checkbox"
            checked={progress.enabled}
            onChange={event => event.target.checked ? progress.enable() : progress.disable()}
            aria-describedby={`${id}-privacy ${id}-status`}
            className={`h-5 w-5 shrink-0 accent-teal-800 ${focusRing}`}
          />
          Enable optional progress (off by default)
        </label>
        {progress.enabled && (
          <>
            {moduleId !== undefined && (
              <button
                type="button"
                className={primary}
                aria-pressed={isExplored}
                onClick={() => isExplored ? progress.unmarkExplored(moduleId) : progress.markExplored(moduleId)}
              >
                <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                {isExplored ? `Remove module ${moduleId}'s explored mark` : `Mark module ${moduleId} explored`}
              </button>
            )}
            {showContinue && (
              <Link href={academyModuleHref(nextId)} className={button}>
                {allExplored ? "Review module 1" : `Continue to module ${nextId}`}
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </Link>
            )}
            <button type="button" className={button} onClick={progress.disable}>Disable / remove saved progress</button>
            <button type="button" className={button} onClick={progress.reset}>
              <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" /> Reset explored marks
            </button>
          </>
        )}
        {!progress.enabled && (
          <button type="button" className={button} onClick={progress.disable}>
            {progress.removalFailed ? "Retry removing Academy data" : "Remove any saved Academy data"}
          </button>
        )}
      </div>
      {!progress.enabled && moduleId !== undefined && (
        <p className="mt-4 text-base leading-7 text-slate-700">You can read, practice, and review every lesson with progress off. Enable it only if you want an explored list; nothing is marked automatically.</p>
      )}
    </section>
  );
}

export default VeteransAcademyProgress;
