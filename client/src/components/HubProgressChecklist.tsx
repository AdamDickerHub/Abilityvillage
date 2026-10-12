import { CheckCircle2, RotateCcw, ShieldCheck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { HubArchitectureRecord } from "@shared/hubArchitecture";

const STORAGE_PREFIX = "ability-village:hub-progress:";

function getStoredProgress(storageKey: string, topicCount: number): number[] {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(new Set(parsed.filter((value): value is number => Number.isInteger(value) && value >= 1 && value <= topicCount))).sort((a, b) => a - b);
  } catch {
    return [];
  }
}

export function HubProgressChecklist({ hub }: { hub: HubArchitectureRecord }) {
  const storageKey = useMemo(() => `${STORAGE_PREFIX}${hub.id}`, [hub.id]);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    setCompletedSteps(getStoredProgress(storageKey, hub.topics.length));
    setHydrated(true);
  }, [hub.topics.length, storageKey]);

  const saveProgress = (nextSteps: number[]) => {
    setCompletedSteps(nextSteps);
    try {
      if (nextSteps.length === 0) {
        window.localStorage.removeItem(storageKey);
      } else {
        window.localStorage.setItem(storageKey, JSON.stringify(nextSteps));
      }
    } catch {
      // The checklist remains usable for this visit if browser storage is unavailable.
    }
  };

  const toggleStep = (position: number) => {
    const nextSteps = completedSteps.includes(position)
      ? completedSteps.filter((item) => item !== position)
      : [...completedSteps, position].sort((a, b) => a - b);
    saveProgress(nextSteps);
    setAnnouncement(`${nextSteps.length} of ${hub.topics.length} steps marked complete on this device.`);
  };

  const resetProgress = () => {
    saveProgress([]);
    setAnnouncement("Progress cleared on this device.");
  };

  const completedCount = completedSteps.length;

  return (
    <section
      data-testid={`hub-progress-checklist-${hub.id}`}
      aria-labelledby={`${hub.id}-progress-heading`}
      className="mt-6 rounded-2xl border border-sky-200 bg-sky-50/80 p-4 md:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-sky-900">
            <CheckCircle2 className="h-4 w-4" /> Pick up where you left off
          </div>
          <h3 id={`${hub.id}-progress-heading`} className="mt-2 text-lg font-bold text-slate-950">
            Your progress on this hub
          </h3>
          <p className="mt-1 text-sm leading-6 text-slate-700">
            Mark a task after you have taken the step. This optional checklist helps you return to the same hub later.
          </p>
        </div>
        <div className="shrink-0 rounded-xl border border-sky-200 bg-white px-3 py-2 text-sm font-bold tabular-nums text-sky-900" aria-label={`${completedCount} of ${hub.topics.length} steps complete`}>
          {hydrated ? `${completedCount} of ${hub.topics.length} complete` : "Checking saved progress…"}
        </div>
      </div>

      <fieldset className="mt-4 space-y-2" aria-describedby={`${hub.id}-progress-privacy`}>
        <legend className="sr-only">Task progress for {hub.title}</legend>
        {hub.topics.map((topic, index) => {
          const position = index + 1;
          const checkboxId = `${hub.id}-progress-step-${position}`;
          return (
            <label key={topic.label} htmlFor={checkboxId} data-testid={`hub-progress-step-${hub.id}-${position}`} className="flex cursor-pointer items-start gap-3 rounded-xl border border-sky-100 bg-white px-3 py-3 text-sm text-slate-800 transition-colors hover:border-sky-300 focus-within:ring-2 focus-within:ring-sky-700 focus-within:ring-offset-2">
              <input
                id={checkboxId}
                type="checkbox"
                checked={completedSteps.includes(position)}
                onChange={() => toggleStep(position)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-400 text-teal-700 focus:ring-sky-700"
              />
              <span className="min-w-0 leading-6"><span className="font-bold">Step {position}:</span> {topic.label}</span>
            </label>
          );
        })}
      </fieldset>

      <div className="mt-4 flex flex-col gap-3 border-t border-sky-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${hub.id}-progress-privacy`} className="flex max-w-2xl items-start gap-2 text-xs leading-5 text-slate-600">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-800" />
          Saved only in this browser on this device. It is not connected to an account and is never sent to Ability Village.
        </p>
        <button
          type="button"
          onClick={resetProgress}
          disabled={!completedCount}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-sky-300 bg-white px-3 py-2 text-sm font-bold text-sky-900 transition-colors hover:bg-sky-100 focus:outline-none focus:ring-2 focus:ring-sky-700 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RotateCcw className="h-4 w-4" /> Clear progress
        </button>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
    </section>
  );
}
