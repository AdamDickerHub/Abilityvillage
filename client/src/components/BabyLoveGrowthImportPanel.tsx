import { useState } from "react";
import { Download, Loader2, ShieldCheck } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function BabyLoveGrowthImportPanel() {
  const [message, setMessage] = useState<string | null>(null);
  const preview = trpc.babyLoveGrowth.preview.useQuery(undefined, { retry: false });
  const importDrafts = trpc.babyLoveGrowth.importDrafts.useMutation({
    onSuccess: result => {
      setMessage(`${result.imported} imported and ${result.updated} updated as drafts. Approval is still required before publication.`);
      preview.refetch();
    },
    onError: error => setMessage(error.message),
  });

  return (
    <section className="mb-6 rounded-2xl border border-violet-200 bg-violet-50 p-5" aria-labelledby="babylovegrowth-import-heading">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-violet-800">External article intake</p>
          <h3 id="babylovegrowth-import-heading" className="mt-1 text-lg font-bold text-slate-900">BabyLoveGrowth drafts</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-700">Imports are keyed by slug, retain provider SEO fields, and always arrive as unpublished drafts. Review each draft in Blog Manager before it is public.</p>
        </div>
        <button type="button" disabled={importDrafts.isPending} onClick={() => importDrafts.mutate({ limit: 20 })} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-60">
          {importDrafts.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />} Import newest 20 as drafts
        </button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-xs text-violet-950">
        <span className="rounded-full bg-white px-3 py-1.5 ring-1 ring-violet-200">{preview.data?.length ?? 0} provider articles previewed</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 ring-1 ring-violet-200"><ShieldCheck className="h-3.5 w-3.5" />No automatic publishing</span>
      </div>
      {message && <p role="status" className="mt-3 rounded-lg bg-white px-3 py-2 text-sm text-slate-700 ring-1 ring-violet-100">{message}</p>}
    </section>
  );
}
