import { useEffect, useId, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import {
  ACADEMY_SCENARIOS,
  EMPTY_ACADEMY_PLAN,
  academyPlanText,
  buildAcademyPracticePrompt,
  type AcademyActionPlan,
  type AcademyScenarioId,
} from "@shared/veteransAcademy";

const fieldClass =
  "w-full min-h-[44px] rounded-lg border border-border bg-background p-3 text-base text-foreground";
const buttonClass =
  "min-h-[44px] min-w-[44px] rounded-lg border border-border bg-background px-4 py-2 text-base font-semibold text-foreground hover:bg-accent hover:text-accent-foreground";
const primaryButtonClass =
  "min-h-[44px] min-w-[44px] rounded-lg bg-primary px-4 py-2 text-base font-semibold text-primary-foreground";

function NativeToolStyles() {
  return (
    <style>{`
      .academy-native-tool :is(button, select, textarea, input, a):focus-visible {
        outline: 3px solid #0369a1;
        outline-offset: 3px;
      }
      .academy-native-tool textarea { line-height: 1.6; }
      .academy-native-tool { overflow-wrap: anywhere; }
      @media (prefers-reduced-motion: reduce) {
        .academy-native-tool *, .academy-native-tool *::before,
        .academy-native-tool *::after {
          animation: none !important;
          transition: none !important;
          scroll-behavior: auto !important;
        }
      }
    `}</style>
  );
}

/** Clipboard writes happen only on a visitor's click; no legacy silent copy. */
function useVisitorCopy() {
  const previewRef = useRef<HTMLTextAreaElement>(null);
  const [notice, setNotice] = useState("");
  const [manualCopy, setManualCopy] = useState(false);
  const operation = useRef(0);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      operation.current += 1;
    };
  }, []);

  function clearNotice() {
    operation.current += 1;
    setNotice("");
    setManualCopy(false);
  }

  function selectPreview() {
    previewRef.current?.focus();
    previewRef.current?.select();
  }

  function showManualCopy(message: string) {
    setManualCopy(true);
    setNotice(message);
    selectPreview();
  }

  async function copy(text: string, description: string) {
    const currentOperation = ++operation.current;
    setManualCopy(false);
    setNotice("");
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard is unavailable");
      }
      await navigator.clipboard.writeText(text);
      if (mounted.current && currentOperation === operation.current) {
        setNotice(
          `${description} copied. This is your own copy; it may remain on this device's clipboard.`
        );
      }
    } catch {
      if (mounted.current && currentOperation === operation.current) {
        showManualCopy(
          `Automatic copying is unavailable. Select the ${description.toLowerCase()} below and use your device's Copy command (Ctrl+C or Command+C). On a touch device, touch and hold the text to select and copy it.`
        );
      }
    }
  }

  return {
    previewRef,
    notice,
    manualCopy,
    copy,
    clearNotice,
    selectPreview,
    showManualCopy,
  };
}

export function AcademyScenarioPractice() {
  const id = useId();
  const [scenarioId, setScenarioId] = useState<AcademyScenarioId>("career");
  const [draft, setDraft] = useState(() =>
    buildAcademyPracticePrompt("career")
  );
  const [checked, setChecked] = useState<boolean[]>([false, false, false]);
  const clipboard = useVisitorCopy();
  const scenario =
    ACADEMY_SCENARIOS.find(entry => entry.id === scenarioId) ??
    ACADEMY_SCENARIOS[0];
  const verificationQuestions = [
    scenario.check,
    "Have I kept the invented details separate from real facts and avoided adding unsupported claims?",
    "Which important claim would I check myself with the original provider or a trusted supporter?",
  ];

  function resetScenario(nextId: AcademyScenarioId) {
    setScenarioId(nextId);
    setDraft(buildAcademyPracticePrompt(nextId));
    setChecked([false, false, false]);
    clipboard.clearNotice();
  }

  return (
    <section
      data-testid="academy-scenario-practice"
      aria-labelledby={`${id}-heading`}
      className="academy-native-tool space-y-6 rounded-xl border border-border bg-card p-5 text-base text-card-foreground sm:p-6"
    >
      <NativeToolStyles />
      <header className="space-y-2">
        <h3 id={`${id}-heading`} className="text-xl font-bold">
          Practice with an invented scenario
        </h3>
        <p>
          This is a native prompt-writing exercise, not a live AI service. No AI
          answer is generated, and there is no submit-to-AI button.
        </p>
      </header>

      <aside
        id={`${id}-privacy`}
        className="space-y-2 rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-950"
      >
        <p className="font-bold">Before typing: use invented details only.</p>
        <p>
          Never enter names, identifiers, a DD214, medical records or financial
          records. Your prompt and checklist stay only in this tool's memory;
          they are not saved, sent or synced and clear when you leave this
          module or reload. A clipboard copy belongs to you and may remain on
          your device, including a shared device.
        </p>
      </aside>

      <div className="space-y-2">
        <label htmlFor={`${id}-scenario`} className="block font-semibold">
          Practice scenario
        </label>
        <select
          id={`${id}-scenario`}
          value={scenarioId}
          className={fieldClass}
          onChange={event => {
            const next = ACADEMY_SCENARIOS.find(
              entry => entry.id === event.target.value
            );
            if (next) resetScenario(next.id);
          }}
        >
          {ACADEMY_SCENARIOS.map(entry => (
            <option key={entry.id} value={entry.id}>
              {entry.title}
            </option>
          ))}
        </select>
        <p>
          Changing the scenario replaces the prompt and clears the checklist.
        </p>
      </div>

      <dl className="space-y-4 rounded-lg bg-muted p-4 text-muted-foreground">
        <div>
          <dt className="font-bold">Invented context</dt>
          <dd className="mt-1">{scenario.context}</dd>
        </div>
        <div>
          <dt className="font-bold">Practice task</dt>
          <dd className="mt-1">{scenario.task}</dd>
        </div>
        <div>
          <dt className="font-bold">How to verify</dt>
          <dd className="mt-1">{scenario.check}</dd>
        </div>
      </dl>

      <div className="space-y-2">
        <label htmlFor={`${id}-prompt`} className="block font-semibold">
          Edit your practice prompt
        </label>
        <p id={`${id}-prompt-help`}>
          Revise this harmless fictional prompt in your own words. Up to 2,000
          characters. Editing does not run an AI model.
        </p>
        <textarea
          ref={clipboard.previewRef}
          id={`${id}-prompt`}
          data-testid="prompt-preview"
          value={draft}
          maxLength={2000}
          rows={10}
          autoComplete="off"
          spellCheck={false}
          aria-describedby={`${id}-privacy ${id}-prompt-help`}
          className={fieldClass}
          onChange={event => {
            setDraft(event.target.value.slice(0, 2000));
            clipboard.clearNotice();
          }}
        />
        <p>{draft.length} / 2,000 characters</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className={primaryButtonClass}
          onClick={() => void clipboard.copy(draft, "Practice prompt")}
        >
          Copy practice prompt
        </button>
        <button
          type="button"
          className={buttonClass}
          onClick={() => resetScenario(scenarioId)}
        >
          Reset to scenario
        </button>
        {clipboard.manualCopy && (
          <button
            type="button"
            className={buttonClass}
            onClick={clipboard.selectPreview}
          >
            Select prompt for manual copy
          </button>
        )}
      </div>
      <p role="status" aria-live="polite" aria-atomic="true">
        {clipboard.notice}
      </p>

      <fieldset className="space-y-3 rounded-lg border border-border p-4">
        <legend className="px-1 font-bold">Your verification checklist</legend>
        <p id={`${id}-checklist-help`}>
          Use these as self-directed questions, not a grade or completion
          record. Checking a box does not verify a claim. Checks are temporary
          and are cleared when you change or reset the scenario.
        </p>
        {verificationQuestions.map((question, index) => (
          <label
            key={`${scenario.id}-${index}`}
            htmlFor={`${id}-check-${index}`}
            className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg p-2"
          >
            <input
              id={`${id}-check-${index}`}
              type="checkbox"
              checked={checked[index] ?? false}
              aria-describedby={`${id}-checklist-help`}
              className="mt-1 h-5 w-5 shrink-0 accent-primary"
              onChange={event => {
                const isChecked = event.target.checked;
                setChecked(previous =>
                  previous.map((value, item) =>
                    item === index ? isChecked : value
                  )
                );
              }}
            />
            <span>{question}</span>
          </label>
        ))}
      </fieldset>

      <div className="space-y-2">
        <a
          href={scenario.onward}
          className="inline-flex min-h-[44px] items-center rounded-md py-2 font-semibold underline underline-offset-4"
        >
          Read the related guide for {scenario.title.toLowerCase()}
        </a>
        <p>
          Follow the guide's original-source references yourself. This tool does
          not fetch sources or verify AI output for you.
        </p>
        <p>
          Educational practice only: not a certification, professional advice,
          service application, or a complete résumé or business-planning app.
        </p>
      </div>
    </section>
  );
}

const focusChoices = [
  "AI learning",
  "Civilian career",
  "Business ideas",
  "Accessible tools",
] as const;

const planFields: {
  key: Exclude<keyof AcademyActionPlan, "focus">;
  label: string;
  help: string;
}[] = [
  {
    key: "goal",
    label: "My learning goal",
    help: "Describe a skill or topic to explore, without personal details.",
  },
  {
    key: "firstStep",
    label: "One manageable next step",
    help: "Choose one small action you can take at your own pace.",
  },
  {
    key: "source",
    label: "Original source to check",
    help: "Write a source title, provider or public reference. This is plain text: links are not opened, fetched or checked here.",
  },
  {
    key: "support",
    label: "Question for a trusted supporter",
    help: "Write a general question, not a person's name, contact details or private history.",
  },
  {
    key: "review",
    label: "When I will review this",
    help: "Choose a general time, such as next week or after one practice session.",
  },
];

export function AcademyNextStepsPlan() {
  const id = useId();
  const [plan, setPlan] = useState<AcademyActionPlan>(() => ({
    ...EMPTY_ACADEMY_PLAN,
  }));
  const [exportNotice, setExportNotice] = useState("");
  const [printRequested, setPrintRequested] = useState(false);
  const downloads = useRef(new Map<number, string>());
  const clipboard = useVisitorCopy();
  const preview = academyPlanText(plan);

  useEffect(() => {
    const pendingDownloads = downloads.current;
    return () => {
      pendingDownloads.forEach((url, timer) => {
        window.clearTimeout(timer);
        URL.revokeObjectURL(url);
      });
      pendingDownloads.clear();
    };
  }, []);

  useEffect(() => {
    if (!printRequested) return;
    const finishPrint = () => setPrintRequested(false);
    window.addEventListener("afterprint", finishPrint);
    return () => window.removeEventListener("afterprint", finishPrint);
  }, [printRequested]);

  function clearTransientNotices() {
    clipboard.clearNotice();
    setExportNotice("");
  }

  function updateField(key: keyof AcademyActionPlan, value: string) {
    setPlan(previous => ({ ...previous, [key]: value.slice(0, 1000) }));
    clearTransientNotices();
  }

  function downloadPlan() {
    clearTransientNotices();
    let url: string | undefined;
    let anchor: HTMLAnchorElement | undefined;
    try {
      const blob = new Blob([academyPlanText(plan)], {
        type: "text/plain;charset=utf-8",
      });
      url = URL.createObjectURL(blob);
      anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "veterans-academy-next-step-plan.txt";
      anchor.hidden = true;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      // Give the browser time to take ownership of the click's download, then
      // release the object URL. Unmount cleanup also releases pending URLs.
      const downloadUrl = url;
      const timer = window.setTimeout(() => {
        URL.revokeObjectURL(downloadUrl);
        downloads.current.delete(timer);
      }, 1000);
      downloads.current.set(timer, downloadUrl);
      setExportNotice(
        "Text download requested. If your browser permits it, the file is your own device-held copy, not synced by this tool. If no file appears, copy the preview manually."
      );
    } catch {
      anchor?.remove();
      if (url) URL.revokeObjectURL(url);
      clipboard.showManualCopy(
        "The text download is unavailable. Select the plan preview and use your device's Copy command, then paste it into your own text document."
      );
    }
  }

  function printPlan() {
    clearTransientNotices();
    try {
      if (typeof window.print !== "function")
        throw new Error("Printing is unavailable");
      // Commit the latest preview and print-only scope before the user-click
      // print dialog opens. afterprint clears the scope without a timer race.
      flushSync(() => setPrintRequested(true));
      window.print();
      setExportNotice(
        "Print dialog requested for this page's plan. Check the preview before printing; any printed or PDF copy belongs to you and is not synced."
      );
    } catch {
      setPrintRequested(false);
      clipboard.showManualCopy(
        "Printing is unavailable. Select and copy the plan preview manually into your own document if you want a printable copy."
      );
    }
  }

  return (
    <section
      data-testid="academy-next-steps-plan"
      aria-labelledby={`${id}-heading`}
      className="academy-native-tool space-y-6 rounded-xl border border-border bg-card p-5 text-base text-card-foreground sm:p-6"
    >
      <NativeToolStyles />
      <style>{`
        .academy-plan-print-sheet { display: none; }
        @media print {
          /* The React portal is a direct body child. Only an explicit Print
             plan click activates this rule; it removes nav/quiz page layout.
             :has is supported in current Chrome, Firefox and Safari. */
          body:has(> .academy-plan-print-sheet[data-print-active="true"])
            > :not(.academy-plan-print-sheet[data-print-active="true"]) {
            display: none !important;
          }
          body > .academy-plan-print-sheet[data-print-active="true"] {
            display: block !important;
            position: static !important;
            color: #000 !important;
            background: #fff !important;
            padding: 1rem;
            font-size: 16px;
          }
          .academy-plan-print-sheet pre {
            white-space: pre-wrap;
            overflow-wrap: anywhere;
            font: inherit;
            line-height: 1.6;
          }
        }
      `}</style>
      <header className="space-y-2">
        <h3 id={`${id}-heading`} className="text-xl font-bold">
          Your next-step learning plan
        </h3>
        <p>
          Make a small, self-directed plan. This is an educational worksheet,
          not AI-generated advice, a certification or a service application. It
          is not a complete résumé or business-planning app.
        </p>
      </header>

      <aside
        id={`${id}-privacy`}
        className="space-y-2 rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-950"
      >
        <p className="font-bold">
          Before typing: keep your plan free of private information.
        </p>
        <p>
          Do not enter names, records or identifiers, including DD214, medical
          or financial details. All six fields, including your questions, stay
          only in React memory. Nothing is saved, sent, synced or exported to a
          third-party service by this tool. Leaving this module or reloading
          clears these fields.
        </p>
        <p>
          Copying, downloading or printing creates a visitor-owned copy that may
          remain on your device or clipboard. Clearing this worksheet cannot
          remove those copies. Take particular care on shared devices.
        </p>
      </aside>

      <div className="space-y-2">
        <label htmlFor={`${id}-focus`} className="block font-semibold">
          Your main focus
        </label>
        <select
          id={`${id}-focus`}
          value={plan.focus}
          aria-describedby={`${id}-privacy`}
          className={fieldClass}
          onChange={event => {
            const value = event.target.value;
            if (value === "" || focusChoices.some(choice => choice === value)) {
              updateField("focus", value);
            }
          }}
        >
          <option value="">Choose a focus</option>
          {focusChoices.map(focus => (
            <option key={focus} value={focus}>
              {focus}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {planFields.map(field => (
          <div key={field.key} className="space-y-2">
            <label
              htmlFor={`${id}-${field.key}`}
              className="block font-semibold"
            >
              {field.label}
            </label>
            <p id={`${id}-${field.key}-help`}>
              {field.help} Up to 1,000 characters.
            </p>
            <textarea
              id={`${id}-${field.key}`}
              value={plan[field.key]}
              maxLength={1000}
              rows={4}
              autoComplete="off"
              spellCheck={false}
              className={fieldClass}
              aria-describedby={`${id}-privacy ${id}-${field.key}-help`}
              onChange={event => updateField(field.key, event.target.value)}
            />
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <label htmlFor={`${id}-preview`} className="block font-semibold">
          Your plan text preview
        </label>
        <p id={`${id}-preview-help`}>
          This selectable, read-only preview reflects your latest edits. You can
          also select its text and use your device's Copy command yourself.
        </p>
        <textarea
          ref={clipboard.previewRef}
          id={`${id}-preview`}
          data-testid="academy-plan-preview"
          value={preview}
          readOnly
          rows={15}
          spellCheck={false}
          aria-describedby={`${id}-preview-help`}
          className={fieldClass}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className={primaryButtonClass}
          onClick={() => {
            setExportNotice("");
            void clipboard.copy(academyPlanText(plan), "Plan");
          }}
        >
          Copy plan
        </button>
        <button type="button" className={buttonClass} onClick={downloadPlan}>
          Download text plan
        </button>
        <button type="button" className={buttonClass} onClick={printPlan}>
          Print plan
        </button>
        <button
          type="button"
          className={buttonClass}
          onClick={() => {
            setPlan({ ...EMPTY_ACADEMY_PLAN });
            setPrintRequested(false);
            clearTransientNotices();
          }}
        >
          Clear plan
        </button>
        {clipboard.manualCopy && (
          <button
            type="button"
            className={buttonClass}
            onClick={clipboard.selectPreview}
          >
            Select plan for manual copy
          </button>
        )}
      </div>
      <p role="status" aria-live="polite" aria-atomic="true">
        {clipboard.notice || exportNotice}
      </p>
      <p>
        Nothing exports automatically. Print plan uses your browser's
        current-page print dialog; in modern browsers only the plan is included.
        Check the print preview and cancel if other page content appears. Verify
        important information yourself with the original provider before acting
        on it.
      </p>

      {typeof document !== "undefined" &&
        createPortal(
          <div
            className="academy-plan-print-sheet"
            data-print-active={printRequested ? "true" : "false"}
            aria-hidden="true"
          >
            <pre>{preview}</pre>
          </div>,
          document.body
        )}
    </section>
  );
}
