import { useEffect, useId, useRef, useState } from "react";
import { Loader2, Navigation, X } from "lucide-react";
import { trpc } from "@/lib/trpc";

type ZipOrigin = { lat: number; lng: number; postalCode: string; state?: string; city?: string };

export default function DirectoryZipSearch({ onResolved, onClear, activeLabel, onUseAccountZip }: {
  onResolved: (origin: ZipOrigin) => void;
  onClear: () => void;
  activeLabel?: string;
  onUseAccountZip?: () => void;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const requestVersion = useRef(0);
  useEffect(() => () => { requestVersion.current++; }, []);
  const [zip, setZip] = useState("");
  const [message, setMessage] = useState("");
  const resolveZip = trpc.directory.resolveUsZip.useMutation();

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (resolveZip.isPending) return;
    if (!/^\d{5}(?:-\d{4})?$/.test(zip.trim())) {
      setMessage("Enter a five-digit U.S. ZIP code, such as 10001.");
      input.current?.focus();
      return;
    }
    const version = ++requestVersion.current;
    setMessage("");
    try {
      const origin = await resolveZip.mutateAsync({ zip: zip.trim() });
      if (version !== requestVersion.current) return;
      onResolved(origin);
      setMessage(`Using ZIP ${origin.postalCode}. Distances are approximate straight-line miles, not driving distances.`);
    } catch {
      if (version !== requestVersion.current) return;
      setMessage("We could not look up that ZIP right now. Check the ZIP and try again. State, city, condition, and other filters still work.");
    }
  }

  return (
    <section id="directory-zip-search" aria-labelledby={`${id}-heading`} className="manus-no-record mt-4 scroll-mt-32 border-t border-teal-100 pt-4">
      <h3 id={`${id}-heading`} className="text-sm font-bold text-slate-950">Find support near your ZIP</h3>
      <p id={`${id}-help`} className="mt-1 text-xs leading-5 text-slate-600">No account required. Your ZIP is used for this lookup, not saved to your profile. Distance is available only for listings with source-backed address coordinates; other results stay visible unless you choose a radius limit.</p>
      <form onSubmit={submit} className="mt-3 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-end">
        <label htmlFor={`${id}-zip`} className="block w-full min-w-0 sm:max-w-60 sm:flex-1">
          <span className="text-xs font-semibold text-slate-700">U.S. ZIP code</span>
          <input ref={input} id={`${id}-zip`} value={zip} onChange={event => { requestVersion.current++; setZip(event.target.value); setMessage(""); }} inputMode="numeric" autoComplete="off" maxLength={10} placeholder="e.g., 10001" aria-describedby={`${id}-help ${id}-status`} className="mt-1 block min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 outline-none focus:ring-2 focus:ring-teal-700" />
        </label>
        <button type="submit" disabled={resolveZip.isPending} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal-800 px-4 py-2 text-sm font-bold text-white hover:bg-teal-900 disabled:opacity-60">
          {resolveZip.isPending ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin motion-reduce:animate-none" /> : <Navigation aria-hidden="true" className="h-4 w-4" />}
          {resolveZip.isPending ? "Looking up ZIP…" : "Search near ZIP"}
        </button>
        {onUseAccountZip && <button type="button" onClick={onUseAccountZip} className="min-h-11 rounded-xl border border-teal-200 bg-white px-3 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50">Use account ZIP</button>}
        {activeLabel && <button type="button" onClick={() => { requestVersion.current++; onClear(); setMessage(""); }} className="inline-flex min-h-11 items-center gap-1.5 px-2 py-2 text-sm font-semibold text-teal-800 underline underline-offset-2"><X aria-hidden="true" className="h-4 w-4" />Clear distance</button>}
      </form>
      <p id={`${id}-status`} role="status" aria-live="polite" className="mt-2 text-xs leading-5 text-teal-900">{message || (activeLabel ? `Distance origin: ${activeLabel}.` : "")}</p>
    </section>
  );
}
