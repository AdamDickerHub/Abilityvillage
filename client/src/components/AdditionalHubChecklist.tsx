import { useEffect, useRef, useState, type CSSProperties } from "react";

const focusClass = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#203a5a] focus-visible:ring-offset-4";

type StorageMode = "loading" | "ready" | "saved" | "memory" | "corrupt" | "reset" | "reset-blocked";

/** Only completion numbers are stored. No answers, personal notes, or clinical data. */
export default function AdditionalHubChecklist({
  hubId,
  tasks,
}: {
  hubId: string;
  tasks: readonly string[];
}) {
  const storageKey = `ability-village.additional-hub.${hubId}.checklist.v1`;
  const [checked, setChecked] = useState<number[]>([]);
  const [storageMode, setStorageMode] = useState<StorageMode>("loading");
  const currentChecked = useRef<number[]>([]);
  const canPersist = useRef(false);
  const visibleTasks = tasks.slice(0, 3);

  useEffect(() => {
    currentChecked.current = [];
    setChecked([]);
    canPersist.current = false;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw === null) {
        canPersist.current = true;
        setStorageMode("ready");
        return;
      }
      const saved: unknown = JSON.parse(raw);
      if (
        !Array.isArray(saved) ||
        !saved.every((value) => Number.isInteger(value) && value >= 1 && value <= 3) ||
        new Set(saved).size !== saved.length
      ) {
        setStorageMode("corrupt");
        return;
      }
      currentChecked.current = saved as number[];
      setChecked(saved as number[]);
      canPersist.current = true;
      setStorageMode("saved");
    } catch {
      // Corrupt or blocked storage must not prevent in-memory use.
      setStorageMode("memory");
    }
  }, [storageKey]);

  const toggle = (taskNumber: number) => {
    const next = currentChecked.current.includes(taskNumber)
      ? currentChecked.current.filter((number) => number !== taskNumber)
      : [...currentChecked.current, taskNumber].sort((a, b) => a - b);
    currentChecked.current = next;
    setChecked(next);
    // Never write on mount, passive viewing, or a state effect.
    if (canPersist.current) {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
        setStorageMode("saved");
      } catch {
        canPersist.current = false;
        setStorageMode("memory");
      }
    }
  };

  const reset = () => {
    currentChecked.current = [];
    setChecked([]);
    try {
      window.localStorage.removeItem(storageKey);
      canPersist.current = true;
      setStorageMode("reset");
    } catch {
      canPersist.current = false;
      setStorageMode("reset-blocked");
    }
  };

  const storageStatus: Record<StorageMode, string> = {
    loading: "Checking whether this browser has saved task marks. Nothing is saved just by opening this page.",
    ready: "Nothing has been saved for this hub. After you mark a task, only its number (1, 2, or 3) is saved in this browser on this device, if storage is available.",
    saved: "Task marks are saved in this browser on this device only. They do not sync to an account or get sent to Ability Village by this checklist.",
    memory: "Browser storage could not be read or updated. You can still use this checklist in memory for this visit; new marks are not being saved. Older saved marks, if any, may remain in the browser.",
    corrupt: "The saved checklist was not a valid list of task numbers and has not been used or changed. New marks stay in memory for this visit. Use Reset this hub’s checklist to remove that saved entry and try device-only saving again.",
    reset: "This hub’s saved checklist was removed. Other hubs and browser data were not changed. Nothing new is saved until you mark a task.",
    "reset-blocked": "The marks were cleared for this visit, but browser storage blocked removal. An older saved entry may still remain. New marks stay in memory for this visit; you can remove the entry through your browser’s site-data settings.",
  };

  return (
    <section
      aria-labelledby="checklist"
      data-testid="additional-hub-checklist"
      className="border-y border-[#dcd5c8] bg-[#f3efe5] py-12 sm:py-16"
    >
      <div className="container max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div className="min-w-0">
            <p className="text-base font-semibold text-[#6b4d1c]">A plan at your own pace</p>
            <h2
              id="checklist"
              tabIndex={-1}
              style={{ scrollMarginTop: "calc(var(--additional-header-height, 88px) + 24px)" } as CSSProperties}
              className={`mt-2 font-serif text-3xl font-bold leading-tight text-[#172c47] sm:text-4xl ${focusClass}`}
            >
              Your next-step checklist
            </h2>
            <p className="mt-4 text-base leading-7 text-[#35465a]">
              These are optional planning tasks, not a test, assessment, or complete care or safety plan. Choose what is useful and leave the rest.
            </p>
            <p className="mt-4 text-base leading-7 text-[#35465a]">
              If a task suggests writing a note, make it privately outside this website. This checklist has no text fields and does not collect names, locations, medical details, photos, or answers.
            </p>
            <p className="mt-6 text-base font-bold text-[#172c47]" role="status" aria-live="polite" aria-atomic="true">
              {checked.length} of {visibleTasks.length} tasks marked
            </p>
          </div>
          <div className="min-w-0">
            <fieldset disabled={storageMode === "loading"}>
              <legend className="sr-only">Optional planning tasks for this hub</legend>
              <ol className="divide-y divide-[#d0c7b6] border-y border-[#d0c7b6]">
                {visibleTasks.map((task, index) => {
                  const number = index + 1;
                  return (
                    <li key={number} className="py-5">
                      <label className="flex min-h-11 cursor-pointer items-start gap-4 text-base leading-7 text-[#172c47]">
                        <input
                          type="checkbox"
                          checked={checked.includes(number)}
                          onChange={() => toggle(number)}
                          data-testid={`additional-hub-checklist-task-${number}`}
                          className={`mt-1 h-6 w-6 shrink-0 cursor-pointer accent-[#203a5a] ${focusClass}`}
                        />
                        <span className="min-w-0"><span className="font-bold">{number}. </span>{task}</span>
                      </label>
                    </li>
                  );
                })}
              </ol>
            </fieldset>
            <p className="mt-5 text-base leading-7 text-[#35465a]" role="status" aria-live="polite" aria-atomic="true" data-testid="additional-hub-checklist-storage-status">
              {storageStatus[storageMode]}
            </p>
            <p className="mt-3 text-base leading-7 text-[#35465a]">
              Anyone using the same browser profile may see these task marks. They can disappear if you clear site data or use private browsing.
            </p>
            <button
              type="button"
              disabled={storageMode === "loading"}
              onClick={reset}
              className={`mt-4 min-h-11 rounded-md px-1 py-2 text-left text-base font-bold text-[#172c47] underline underline-offset-4 hover:text-[#6b4d1c] disabled:cursor-wait disabled:opacity-60 ${focusClass}`}
            >
              Reset this hub’s checklist
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
