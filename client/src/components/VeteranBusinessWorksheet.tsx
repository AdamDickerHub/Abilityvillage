import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Copy, Download, LockKeyhole, Printer, RotateCcw } from "lucide-react";
import {
  veteranBusinessWorksheetText,
  type VeteranBusinessStage,
} from "@shared/veteranEntrepreneurship";

interface VeteranBusinessWorksheetProps {
  stage: VeteranBusinessStage;
  /** A closed native disclosure must not initiate or retain a print sheet. */
  active?: boolean;
}

const actionClass =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-bold leading-snug text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 sm:w-auto";

export default function VeteranBusinessWorksheet({
  stage,
  active = true,
}: VeteranBusinessWorksheetProps) {
  return <MemoryWorksheet key={stage.id} stage={stage} active={active} />;
}

function MemoryWorksheet({
  stage,
  active = true,
}: VeteranBusinessWorksheetProps) {
  const instanceId = useId();
  const [answers, setAnswers] = useState<string[]>(() =>
    stage.questions.map(() => "")
  );
  const [status, setStatus] = useState("");
  const [manualCopy, setManualCopy] = useState(false);
  const [printing, setPrinting] = useState(false);
  const manualCopyRef = useRef<HTMLTextAreaElement>(null);
  const copyTriggerRef = useRef<Element | null>(null);
  const aliveRef = useRef(true);
  const operationRef = useRef(0);
  const downloadUrls = useRef(new Set<string>());
  const downloadTimers = useRef(new Set<ReturnType<typeof setTimeout>>());
  const privacyId = `${instanceId}-privacy`;
  const limitId = `${instanceId}-limit`;
  const statusId = `${instanceId}-status`;
  const worksheetText = veteranBusinessWorksheetText(stage, answers);

  useEffect(() => {
    if (!manualCopy || !active) return;
    // A delayed clipboard rejection must not pull focus from another field.
    const focused = document.activeElement;
    if (focused === copyTriggerRef.current || focused === document.body) {
      manualCopyRef.current?.focus();
      manualCopyRef.current?.select();
    }
  }, [manualCopy, active]);

  useEffect(() => {
    aliveRef.current = true;
    const discard = () => {
      operationRef.current += 1;
      setAnswers(stage.questions.map(() => ""));
      setManualCopy(false);
      setStatus("");
      setPrinting(false);
    };
    const restored = (event: PageTransitionEvent) => {
      if (event.persisted) discard();
    };
    window.addEventListener("pagehide", discard);
    window.addEventListener("pageshow", restored);
    const urls = downloadUrls.current;
    const timers = downloadTimers.current;
    return () => {
      aliveRef.current = false;
      operationRef.current += 1;
      window.removeEventListener("pagehide", discard);
      window.removeEventListener("pageshow", restored);
      timers.forEach(timer => clearTimeout(timer));
      urls.forEach(url => URL.revokeObjectURL(url));
    };
  }, [stage]);

  useEffect(() => {
    if (!active) {
      operationRef.current += 1;
      setPrinting(false);
    }
  }, [active]);

  useEffect(() => {
    if (!printing || !active) return;
    const body = document.body;
    // Only the instance that owns this attribute may be printed or clean it up.
    if (
      body.dataset.avBusinessPrintOwner &&
      body.dataset.avBusinessPrintOwner !== instanceId
    ) {
      setPrinting(false);
      setStatus(
        "Another worksheet's print options are open. Close them before printing this worksheet."
      );
      return;
    }
    body.dataset.avBusinessPrintOwner = instanceId;
    body.classList.add("av-business-printing");
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      if (body.dataset.avBusinessPrintOwner === instanceId) {
        body.classList.remove("av-business-printing");
        delete body.dataset.avBusinessPrintOwner;
      }
      if (aliveRef.current) setPrinting(false);
    };
    const printMedia = window.matchMedia?.("print");
    const leavePrint = (event: MediaQueryListEvent) => {
      if (!event.matches) finish();
    };
    window.addEventListener("afterprint", finish);
    printMedia?.addEventListener?.("change", leavePrint);
    const timer = window.setTimeout(() => {
      try {
        if (typeof window.print !== "function")
          throw new Error("Print unavailable");
        window.print();
        // Some browsers silently block print and emit neither print event.
        // Once the call returns, restore normal browsing if print mode is absent.
        fallbackTimer = setTimeout(() => {
          if (!printMedia?.matches) {
            finish();
            if (aliveRef.current)
              setStatus(
                "If print options did not open, use Copy worksheet or Download .txt instead. Only this worksheet is included in its print view."
              );
          }
        }, 1500);
      } catch {
        finish();
        setStatus(
          "Printing is unavailable here. Use Copy worksheet or Download .txt instead."
        );
      }
    }, 0);
    return () => {
      window.clearTimeout(timer);
      if (fallbackTimer) clearTimeout(fallbackTimer);
      window.removeEventListener("afterprint", finish);
      printMedia?.removeEventListener?.("change", leavePrint);
      if (body.dataset.avBusinessPrintOwner === instanceId) {
        body.classList.remove("av-business-printing");
        delete body.dataset.avBusinessPrintOwner;
      }
    };
  }, [printing, active, instanceId]);

  async function copyWorksheet() {
    const operation = ++operationRef.current;
    copyTriggerRef.current = document.activeElement;
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(worksheetText);
      if (!aliveRef.current || operation !== operationRef.current) return;
      setManualCopy(false);
      setStatus(
        "Worksheet copied to your device's clipboard. Share only what you choose."
      );
    } catch {
      if (!aliveRef.current || operation !== operationRef.current) return;
      setManualCopy(true);
      if (document.activeElement === copyTriggerRef.current) {
        manualCopyRef.current?.focus();
        manualCopyRef.current?.select();
      }
      setStatus(
        "Automatic copying is unavailable. Select the worksheet text below and use your device's Copy command (Ctrl+C or Command+C on a keyboard)."
      );
    }
  }

  function downloadWorksheet() {
    let url: string | undefined;
    let link: HTMLAnchorElement | undefined;
    try {
      url = URL.createObjectURL(
        new Blob([worksheetText], { type: "text/plain;charset=utf-8" })
      );
      downloadUrls.current.add(url);
      link = document.createElement("a");
      link.href = url;
      // Only the editorial stage ID enters the filename; never an answer.
      const safeStageId = stage.id.replace(/[^a-zA-Z0-9_-]/g, "-") || "stage";
      link.download = `ability-village-business-${safeStageId}-worksheet.txt`;
      document.body.appendChild(link);
      link.click();
      setStatus(
        "Text download requested. Check your browser's downloads; the file stays on your device until you delete it."
      );
    } catch {
      setStatus(
        "The text download is unavailable here. Use Copy worksheet instead."
      );
    } finally {
      link?.remove();
      if (url) {
        const createdUrl = url;
        const timer = setTimeout(() => {
          URL.revokeObjectURL(createdUrl);
          downloadUrls.current.delete(createdUrl);
          downloadTimers.current.delete(timer);
        }, 10000);
        downloadTimers.current.add(timer);
      }
    }
  }

  function resetWorksheet() {
    operationRef.current += 1;
    setAnswers(stage.questions.map(() => ""));
    setManualCopy(false);
    setPrinting(false);
    setStatus(
      "This worksheet is cleared. Reset does not erase clipboard copies, downloaded files, or printed pages."
    );
  }

  return (
    <section
      data-testid="business-worksheet"
      data-stage-id={stage.id}
      aria-label={`${stage.title}: optional worksheet`}
      className="min-w-0 rounded-2xl border border-teal-200 bg-teal-50 p-4 text-base leading-7 text-slate-800 sm:p-6"
    >
      <style>{`
        .av-business-print-sheet { display: none; }
        @media print {
          body.av-business-printing { margin: 0 !important; padding: 0 !important; background: white !important; color: black !important; }
          body.av-business-printing > * { display: none !important; }
          body.av-business-printing > .av-business-print-sheet {
            display: block !important; position: static !important; width: auto !important;
            max-width: none !important; height: auto !important; overflow: visible !important;
            margin: 0 !important; padding: 12mm !important; background: white !important;
            color: black !important; font: 12pt/1.5 sans-serif !important;
          }
          .av-business-print-sheet pre { font: 12pt/1.5 sans-serif !important; white-space: pre-wrap !important; overflow-wrap: anywhere !important; word-break: break-word !important; }
          /* Ordinary page printing must not accidentally include private notes. */
          .veteran-business-shell [data-testid="business-worksheet"] { display: none !important; }
        }
      `}</style>
      <div className="flex items-start gap-3">
        <LockKeyhole
          aria-hidden="true"
          className="mt-1 h-5 w-5 shrink-0 text-teal-800"
        />
        <div className="min-w-0">
          <h4 className="text-xl font-bold leading-snug text-slate-950">
            Your working notes — optional, private, unfinished is fine
          </h4>
          <p id={privacyId} className="mt-3">
            Nothing is submitted or saved by Ability Village. Your answers stay
            only in this open page's memory and clear when you leave or reload.
            Leave any field blank. Closing this section keeps your notes only
            while the page stays open.
          </p>
          <p className="mt-3">
            Avoid personal identifiers, service or health records, bank details,
            passwords, or confidential customer information. On a shared device,
            consider who can see your screen. Copies, downloads, and printouts
            remain wherever you store or share them.
          </p>
        </div>
      </div>
      <p id={limitId} className="mt-5 text-base text-slate-600">
        Up to 2,000 characters per field. A few words are enough; there is no
        score or progress tracking.
      </p>
      <div className="mt-5 space-y-6">
        {stage.questions.map((question, index) => (
          <div key={`${stage.id}-${index}`} className="min-w-0">
            <label
              htmlFor={`${instanceId}-field-${index}`}
              className="block text-base font-bold leading-7 text-slate-900"
            >
              {question}{" "}
              <span className="font-normal text-slate-600">(optional)</span>
            </label>
            <textarea
              id={`${instanceId}-field-${index}`}
              data-testid={`business-field-${index}`}
              value={answers[index] ?? ""}
              onChange={event => {
                const value = event.target.value.slice(0, 2000);
                setAnswers(current =>
                  current.map((answer, i) => (i === index ? value : answer))
                );
              }}
              maxLength={2000}
              rows={4}
              autoComplete="off"
              spellCheck={false}
              aria-describedby={`${privacyId} ${limitId}`}
              className="mt-2 block min-h-28 w-full min-w-0 max-w-full resize-y rounded-xl border border-slate-400 bg-white p-3 text-base leading-7 text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
            />
          </div>
        ))}
      </div>
      <div
        className="mt-6 flex flex-col flex-wrap gap-3 sm:flex-row"
        aria-describedby={statusId}
      >
        <button type="button" onClick={copyWorksheet} className={actionClass}>
          <Copy aria-hidden="true" className="h-5 w-5 shrink-0" />
          Copy worksheet
        </button>
        <button
          type="button"
          onClick={downloadWorksheet}
          className={actionClass}
        >
          <Download aria-hidden="true" className="h-5 w-5 shrink-0" />
          Download .txt
        </button>
        <button
          type="button"
          disabled={!active || printing}
          onClick={() => {
            if (!active) return;
            setStatus(
              "Opening print options for this worksheet only. If nothing opens, copy or download the text instead."
            );
            setPrinting(true);
          }}
          className={`${actionClass} disabled:cursor-not-allowed disabled:opacity-60`}
        >
          <Printer aria-hidden="true" className="h-5 w-5 shrink-0" />
          Print this worksheet
        </button>
        <button type="button" onClick={resetWorksheet} className={actionClass}>
          <RotateCcw aria-hidden="true" className="h-5 w-5 shrink-0" />
          Reset worksheet
        </button>
      </div>
      <p className="mt-4 text-base text-slate-600">
        Worksheet printing includes only this stage's questions and current
        answers, not other stages or page content. Your browser may offer Save
        as PDF.
      </p>
      <p
        id={statusId}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="mt-3 min-h-7 text-base font-medium text-teal-950"
      >
        {status}
      </p>
      {manualCopy && (
        <div className="mt-4 min-w-0 rounded-xl border border-slate-300 bg-white p-4">
          <label
            htmlFor={`${instanceId}-manual-copy`}
            className="block text-base font-bold text-slate-900"
          >
            Worksheet text for manual copying
          </label>
          <p className="mt-2">
            Select this text and use your device's Copy command. It is not a
            submission field.
          </p>
          <textarea
            id={`${instanceId}-manual-copy`}
            ref={manualCopyRef}
            readOnly
            value={worksheetText}
            rows={10}
            autoComplete="off"
            spellCheck={false}
            onFocus={event => event.currentTarget.select()}
            className="mt-3 block w-full min-w-0 max-w-full resize-y rounded-xl border border-slate-400 bg-white p-3 text-base leading-7 text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
          />
        </div>
      )}
      {printing &&
        active &&
        createPortal(
          <article
            className="av-business-print-sheet"
            data-print-stage-id={stage.id}
            aria-label={`${stage.title} worksheet print view`}
          >
            {/* React renders text, never HTML; user answers cannot inject markup. */}
            <pre>{worksheetText}</pre>
          </article>,
          document.body
        )}
    </section>
  );
}
