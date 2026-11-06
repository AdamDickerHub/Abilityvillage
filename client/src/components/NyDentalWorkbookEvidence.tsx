import { Link } from "wouter";
import { NY_DENTAL_CATEGORIES, NY_DENTAL_WORKBOOK_PATH, type NyDentalWorkbookRecord } from "@shared/nyDentalWorkbook";

export default function NyDentalWorkbookEvidence({ record, compact = false }: { record: NyDentalWorkbookRecord; compact?: boolean }) {
  return (
    <section className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-base leading-7 text-slate-900" aria-label="Workbook source evidence">
      <p className="font-bold">Approved for workbook inclusion — not clinical verification</p>
      <p className="mt-1">{record.workbookId} · {record.recordType}. Workbook reviewed November 2, 2026; inclusion approved November 6, 2026.</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {record.categories.map(id => <span key={id} className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm font-semibold">{NY_DENTAL_CATEGORIES.find(category => category.id === id)?.label}: {record.evidence[id]}</span>)}
      </div>
      <p className="mt-2">Provider-reported and directory-listed labels come from the supplied workbook. Directory inclusion does not establish a specific diagnosis or current care fit. Unconfirmed means unknown, not no.</p>
      {!compact && <div className="mt-3 space-y-2 border-t border-amber-300 pt-3">
        <p><strong>Location / service area in workbook:</strong> {record.location}</p>
        <p><strong>Ages listed:</strong> {record.ageLabel}</p>
        <p><strong>Specific needs listed:</strong> {record.specificNeeds.length ? record.specificNeeds.join("; ") : "Specific conditions not stated"}</p>
        <p><strong>Access / sedation in directory:</strong> {record.accessSedationLabel}. Wheelchair access is not certification of ADA compliance.</p>
        <p><strong>New-patient status:</strong> {record.newPatientLabel}</p>
        <p><strong>Insurance and telehealth:</strong> Not confirmed in this workbook.</p>
        {record.evidenceNotes && <p><strong>Workbook evidence note:</strong> {record.evidenceNotes}</p>}
        {record.sourceUrls.map(url => <a key={url} href={url} target="_blank" rel="noreferrer noopener" className="block break-all font-semibold text-teal-900 underline underline-offset-2">Provider source: {url}</a>)}
        {record.directoryUrls.map(url => <a key={url} href={url} target="_blank" rel="noreferrer noopener" className="block break-all font-semibold text-teal-900 underline underline-offset-2">OPWDD directory source: {url}</a>)}
      </div>}
      <Link href={NY_DENTAL_WORKBOOK_PATH} onClick={event => event.stopPropagation()} className="mt-3 inline-block font-bold text-teal-900 underline underline-offset-2">Browse the approved New York workbook collection</Link>
    </section>
  );
}
