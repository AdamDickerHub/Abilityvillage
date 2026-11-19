import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Copy, Download, Printer, RotateCcw, LockKeyhole } from "lucide-react";
import {
  buildSelfAdvocacyWorksheetText,
  type SelfAdvocacyLearningItem,
} from "@shared/selfAdvocacyLearning";

interface SelfAdvocacyWorksheetProps {
  item: SelfAdvocacyLearningItem;
}

const actionClass =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-semibold leading-snug text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 sm:w-auto";

/** The key is deliberately different for every chapter and practical tool. */
export default function SelfAdvocacyWorksheet({
  item,
}: SelfAdvocacyWorksheetProps) {
  return <MemoryWorksheet key={`${item.kind}:${item.id}`} item={item} />;
}

function MemoryWorksheet({ item }: SelfAdvocacyWorksheetProps) {
  const instanceId = useId();
  const [entries, setEntries] = useState<string[]>(() =>
    item.prompts.map(() => "")
  );
  const [status, setStatus] = useState("");
  const [manualCopy, setManualCopy] = useState(false);
  const [printing, setPrinting] = useState(false);
  const manualCopyRef = useRef<HTMLTextAreaElement>(null);
  const downloadUrls = useRef(new Set<string>());
  const downloadTimers = useRef(new Set<ReturnType<typeof setTimeout>>());
  const worksheetText = buildSelfAdvocacyWorksheetText(item, entries);
  const privacyId = `${instanceId}-privacy`;
  const statusId = `${instanceId}-status`;

  useEffect(() => {
    if (manualCopy) {
      manualCopyRef.current?.focus();
      manualCopyRef.current?.select();
    }
  }, [manualCopy]);

  useEffect(() => {
    // Also clear a document restored from the browser's back/forward cache.
    const discard = () => {
      setEntries(item.prompts.map(() => ""));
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
      window.removeEventListener("pagehide", discard);
      window.removeEventListener("pageshow", restored);
      timers.forEach(timer => clearTimeout(timer));
      urls.forEach(url => URL.revokeObjectURL(url));
    };
  }, [item]);

  useEffect(() => {
    if (!printing) return;
    // The print sheet is a direct child of body, outside all page/layout ancestors.
    // No worksheet other than this instance is ever added to this sheet.
    document.body.classList.add("av-self-advocacy-printing");
    const finish = () => {
      document.body.classList.remove("av-self-advocacy-printing");
      setPrinting(false);
    };
    window.addEventListener("afterprint", finish);
    const printMedia = window.matchMedia?.("print");
    const leavePrint = (event: MediaQueryListEvent) => {
      if (!event.matches) finish();
    };
    printMedia?.addEventListener?.("change", leavePrint);
    const timer = window.setTimeout(() => {
      try {
        window.print();
      } catch {
        finish();
        setStatus(
          "Printing is unavailable here. You can copy or download the text instead."
        );
      }
    }, 0);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("afterprint", finish);
      printMedia?.removeEventListener?.("change", leavePrint);
      document.body.classList.remove("av-self-advocacy-printing");
    };
  }, [printing]);

  async function copyWorksheet() {
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(worksheetText);
      setManualCopy(false);
      setStatus(
        "Worksheet copied. The copy is now on your device's clipboard; share only what you choose."
      );
    } catch {
      setManualCopy(true);
      // Re-select even when the fallback was already visible.
      manualCopyRef.current?.focus();
      manualCopyRef.current?.select();
      setStatus(
        "Automatic copying is unavailable. Select the worksheet text below and use your device's Copy command (Ctrl+C or Command+C on a keyboard)."
      );
    }
  }

  function downloadWorksheet() {
    let url: string | undefined;
    let link: HTMLAnchorElement | undefined;
    try {
      const blob = new Blob([worksheetText], {
        type: "text/plain;charset=utf-8",
      });
      url = URL.createObjectURL(blob);
      downloadUrls.current.add(url);
      link = document.createElement("a");
      link.href = url;
      // Static content ID only: personal entries never enter a filename or URL.
      link.download = `ability-village-${item.kind}-${item.id}-worksheet.txt`;
      document.body.appendChild(link);
      link.click();
      setStatus(
        "Text download requested. A downloaded file stays on your device until you delete it."
      );
    } catch {
      setStatus(
        "The text download is unavailable here. Try Copy worksheet instead."
      );
    } finally {
      link?.remove();
      if (url) {
        const createdUrl = url;
        // Leave time for the browser to consume the Blob before revoking it.
        const timer = setTimeout(() => {
          URL.revokeObjectURL(createdUrl);
          downloadUrls.current.delete(createdUrl);
          downloadTimers.current.delete(timer);
        }, 10000);
        downloadTimers.current.add(timer);
      }
    }
  }

  function clearWorksheet() {
    setEntries(item.prompts.map(() => ""));
    setManualCopy(false);
    setStatus(
      "This worksheet is cleared. Copies, downloaded files, and printed pages are not cleared by this button."
    );
  }

  return (
    <section
      data-testid="self-advocacy-worksheet"
      data-worksheet-id={`${item.kind}:${item.id}`}
      aria-label={`${item.title}: optional worksheet`}
      className="min-w-0 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 text-slate-800 sm:p-6"
    >
      <style>{`
        .av-self-advocacy-print-sheet { display: none; }
        @media print {
          body.av-self-advocacy-printing { margin: 0 !important; padding: 0 !important; background: white !important; color: black !important; }
          body.av-self-advocacy-printing > * { display: none !important; }
          body.av-self-advocacy-printing > .av-self-advocacy-print-sheet {
            display: block !important; position: static !important; width: auto !important;
            max-width: none !important; height: auto !important; overflow: visible !important;
            margin: 0 !important; padding: 12mm !important; background: white !important;
            color: black !important; font: 12pt/1.5 sans-serif !important;
          }
          .av-self-advocacy-print-sheet h1 { font: bold 20pt/1.25 sans-serif !important; margin: 0 0 12pt !important; }
          .av-self-advocacy-print-sheet h2 { font: bold 13pt/1.4 sans-serif !important; margin: 18pt 0 6pt !important; break-after: avoid; }
          .av-self-advocacy-print-sheet p { margin: 0 0 10pt !important; white-space: pre-wrap !important; overflow-wrap: anywhere !important; }
          .av-self-advocacy-print-sheet .av-worksheet-print-note { font-size: 10pt !important; }
        }
      `}</style>
      <div className="flex items-start gap-3">
        <LockKeyhole
          aria-hidden="true"
          className="mt-1 h-5 w-5 shrink-0 text-teal-800"
        />
        <div className="min-w-0">
          <h3 className="text-xl font-bold text-slate-950">
            Optional worksheet — your words, your choice
          </h3>
          <p id={privacyId} className="mt-3 text-base leading-relaxed">
            Your entries are not submitted or saved by Ability Village. They
            stay only in this open page's memory and disappear when you reload
            or leave the page. You can leave any question blank.
          </p>
          <p className="mt-2 text-base leading-relaxed">
            On a shared device, consider who can see your screen and clear the
            worksheet when finished. Avoid names, account numbers, or other
            sensitive details. Copies, downloads, and printouts can remain on
            your device or with someone you share them with.
          </p>
        </div>
      </div>
      <div className="mt-6 space-y-5">
        {item.prompts.map((prompt, index) => (
          <div key={`${item.id}-${index}`} className="min-w-0">
            <label
              htmlFor={`${instanceId}-input-${index}`}
              data-testid={`worksheet-label-${index}`}
              className="block text-base font-semibold leading-relaxed text-slate-900"
            >
              {prompt}{" "}
              <span className="font-normal text-slate-600">(optional)</span>
            </label>
            <textarea
              id={`${instanceId}-input-${index}`}
              data-testid={`worksheet-input-${index}`}
              value={entries[index] ?? ""}
              onChange={event =>
                setEntries(current =>
                  current.map((entry, i) =>
                    i === index ? event.target.value : entry
                  )
                )
              }
              maxLength={2000}
              rows={4}
              autoComplete="off"
              spellCheck={false}
              aria-describedby={privacyId}
              className="mt-2 block min-h-28 w-full min-w-0 max-w-full resize-y rounded-xl border border-slate-400 bg-white p-3 text-base leading-relaxed text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
            />
            <p className="mt-1 text-sm text-slate-600">
              Up to 2,000 characters. Short notes are enough.
            </p>
          </div>
        ))}
      </div>
      <div
        className="mt-6 flex flex-col flex-wrap gap-3 sm:flex-row"
        aria-describedby={statusId}
      >
        <button type="button" onClick={copyWorksheet} className={actionClass}>
          <Copy aria-hidden="true" className="h-4 w-4 shrink-0" />
          Copy worksheet
        </button>
        <button
          type="button"
          onClick={downloadWorksheet}
          className={actionClass}
        >
          <Download aria-hidden="true" className="h-4 w-4 shrink-0" />
          Download text worksheet
        </button>
        <button
          type="button"
          onClick={() => {
            setStatus(
              "Opening print options for this worksheet only. You can choose Save as PDF if your browser offers it."
            );
            setPrinting(true);
          }}
          className={actionClass}
        >
          <Printer aria-hidden="true" className="h-4 w-4 shrink-0" />
          Print worksheet
        </button>
        <button type="button" onClick={clearWorksheet} className={actionClass}>
          <RotateCcw aria-hidden="true" className="h-4 w-4 shrink-0" />
          Clear worksheet
        </button>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        Printing includes only this worksheet, not the rest of the page or other
        tools. Your browser may offer Save as PDF.
      </p>
      <p
        id={statusId}
        data-testid="worksheet-status"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="mt-3 min-h-6 text-base font-medium leading-relaxed text-teal-900"
      >
        {status}
      </p>
      {manualCopy && (
        <div className="mt-4 min-w-0 rounded-xl border border-slate-300 bg-white p-4">
          <label
            htmlFor={`${instanceId}-manual-copy`}
            className="block text-base font-semibold text-slate-900"
          >
            Worksheet text for manual copying
          </label>
          <p className="mt-2 text-base leading-relaxed">
            The text is selected when this opens. You can also select it
            yourself, then use your device's Copy command.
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
            className="mt-3 block w-full min-w-0 max-w-full resize-y rounded-lg border border-slate-400 bg-white p-3 text-base leading-relaxed text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
          />
        </div>
      )}
      {printing &&
        createPortal(
          <article
            className="av-self-advocacy-print-sheet"
            data-print-worksheet-id={`${item.kind}:${item.id}`}
          >
            <h1>Ability Village — {item.title}</h1>
            <p className="av-worksheet-print-note">
              Optional personal worksheet. General information, not a clinical
              assessment or legal advice. Your entries are not sent to Ability
              Village. Keep or share only the details you choose.
            </p>
            {item.prompts.map((prompt, index) => (
              <section key={index}>
                <h2>{prompt}</h2>
                <p>{entries[index]?.trim() || "Optional — left blank"}</p>
              </section>
            ))}
          </article>,
          document.body
        )}
    </section>
  );
}
