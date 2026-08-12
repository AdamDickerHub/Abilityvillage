const previews = [
  {
    label: "Profile setup preview",
    title: "Start with the whole communication picture",
    description: "Capture communication methods, meaningful words, preferred supports, and notes that help a care team understand the person beyond a score.",
    visual: (
      <div className="space-y-3" aria-hidden="true">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-700 text-sm font-bold text-white">A</div>
          <div><div className="h-2.5 w-24 rounded bg-slate-800" /><div className="mt-1.5 h-2 w-16 rounded bg-slate-300" /></div>
        </div>
        <div className="flex flex-wrap gap-1.5"><span className="rounded-full bg-teal-50 px-2 py-1 text-[10px] text-teal-800">AAC device</span><span className="rounded-full bg-blue-50 px-2 py-1 text-[10px] text-blue-800">Speech</span><span className="rounded-full bg-amber-50 px-2 py-1 text-[10px] text-amber-900">Sign</span></div>
      </div>
    ),
  },
  {
    label: "Session review preview",
    title: "Record observations with context",
    description: "Review a spoken word, AAC selection, sign, picture message, or other attempt after a real interaction, then confirm what belongs in the record.",
    visual: (
      <div className="space-y-2.5" aria-hidden="true">
        <div className="flex items-center justify-between rounded-lg border border-teal-200 bg-teal-50 p-2.5"><span className="text-xs font-semibold text-slate-800">“more”</span><span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-teal-800">Confirmed</span></div>
        <div className="grid grid-cols-3 gap-1.5"><div className="rounded-md border-2 border-teal-600 bg-teal-50 px-1.5 py-2 text-center text-[10px] font-semibold text-teal-800">Clear</div><div className="rounded-md border border-slate-200 px-1.5 py-2 text-center text-[10px] text-slate-500">Close</div><div className="rounded-md border border-slate-200 px-1.5 py-2 text-center text-[10px] text-slate-500">Not yet</div></div>
      </div>
    ),
  },
  {
    label: "Progress view preview",
    title: "Look for patterns, not perfection",
    description: "Bring a clear, non-clinical summary of family-reported observations to appointments and celebrate progress at the person’s pace.",
    visual: (
      <div className="space-y-3" aria-hidden="true">
        <div className="flex h-16 items-end gap-2 px-1"><span className="h-6 w-5 rounded-t bg-teal-300" /><span className="h-9 w-5 rounded-t bg-teal-400" /><span className="h-12 w-5 rounded-t bg-teal-500" /><span className="h-16 w-5 rounded-t bg-teal-700" /></div>
        <div className="flex justify-between text-[10px] text-slate-500"><span>First observations</span><span>Over time</span></div>
      </div>
    ),
  },
];

export default function SpeechTrackerPreview() {
  return (
    <section aria-labelledby="tracker-preview-heading" className="mt-10">
      <div className="text-center mb-6">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-800">Before you begin</p>
        <h2 id="tracker-preview-heading" className="mt-2 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>A quick look inside the tracker</h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">These illustrative previews show the kind of information the tracker organizes. They do not include real people or records.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {previews.map(({ label, title, description, visual }) => (
          <figure key={label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left shadow-sm">
            <div role="img" aria-label={label} className="flex min-h-[132px] items-center rounded-xl border border-slate-200 bg-white p-4">{visual}</div>
            <figcaption className="mt-4"><h3 className="font-bold text-slate-900">{title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
