import { useState } from "react";
import { Link } from "wouter";
import { CheckCircle2, Loader2, MapPin, Upload } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { loadMapScript } from "@/components/Map";

type Submission = {
  id: number;
  organizationName: string;
  website?: string | null;
  publishedListingId?: number | null;
  publishedAt?: Date | string | null;
};

export function VeteransListingConversionPanel({ submission, onFeedback }: { submission: Submission; onFeedback: (message: string) => void }) {
  const utils = trpc.useUtils();
  const [region, setRegion] = useState("usa");
  const [country, setCountry] = useState("United States");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [sourceUrl, setSourceUrl] = useState(submission.website ?? "");
  const [sourceTitle, setSourceTitle] = useState("");
  const [reviewerNotes, setReviewerNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const conversion = trpc.veteransDirectory.adminConvertApprovedToListing.useMutation({
    onSuccess: result => {
      utils.veteransDirectory.adminList.invalidate();
      utils.veteransDirectory.adminSummary.invalidate();
      setError("");
      onFeedback(result.alreadyConverted ? "This approved submission was already converted to a live directory listing." : "Live listing created with a retained source URL and address-based location data.");
    },
    onError: failure => setError(failure.message),
  });

  if (submission.publishedListingId) {
    return <section className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-emerald-800"><CheckCircle2 className="h-4 w-4" />Live directory listing</p><h3 className="mt-1 text-lg font-bold text-emerald-950">Already converted</h3><p className="mt-1 text-sm leading-6 text-emerald-900">This approved submission is linked to listing #{submission.publishedListingId}. It will not create another copy.</p></div><Link href={`/directory?type=Organization&q=${encodeURIComponent(submission.organizationName)}`} className="rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-800">Open public directory search</Link></div></section>;
  }

  const convert = async () => {
    setError("");
    if (!confirmed) { setError("Confirm that the public source page supports this exact numbered address before creating the listing."); return; }
    try {
      await loadMapScript();
      if (!window.google?.maps) throw new Error("The address geocoder is unavailable. Try again shortly.");
      const query = [address, city, state, country].filter(Boolean).join(", ");
      const coordinates = await new Promise<{ lat: number; lng: number } | null>(resolve => {
        new window.google.maps.Geocoder().geocode({ address: query }, (results, status) => {
          const point = status === "OK" && results?.[0]?.geometry?.location;
          resolve(point ? { lat: point.lat(), lng: point.lng() } : null);
        });
      });
      if (!coordinates) { setError("The confirmed address could not be geocoded. Check the address, city, state, and country before creating the listing."); return; }
      conversion.mutate({ id: submission.id, region: region as any, country, state: state || undefined, city: city || undefined, address, sourceUrl, sourceTitle: sourceTitle || undefined, reviewerNotes: reviewerNotes || undefined, latitude: coordinates.lat, longitude: coordinates.lng, addressConfirmed: true });
    } catch (failure) { setError(failure instanceof Error ? failure.message : "The listing could not be created."); }
  };

  const inputClass = "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-100";
  return <section className="mt-6 rounded-2xl border border-indigo-200 bg-indigo-50 p-5"><div className="flex items-start gap-3"><div className="mt-0.5 rounded-xl bg-indigo-700 p-2 text-white"><Upload className="h-5 w-5" /></div><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-800">Approved submission action</p><h3 className="mt-1 text-lg font-bold text-indigo-950">Create live directory listing</h3><p className="mt-1 max-w-3xl text-sm leading-6 text-indigo-950">This one-time action publishes the organization details, source URL, and only the address that you confirm on that public source. Contact details and private reviewer notes remain private. An address geocode is saved only from the confirmed address so eligible members can see a distance label.</p></div></div><div className="mt-5 grid gap-4 md:grid-cols-2"><label className="text-sm font-bold text-slate-800">Country<input value={country} onChange={event => setCountry(event.target.value)} className={inputClass} /></label><label className="text-sm font-bold text-slate-800">Coverage region<select value={region} onChange={event => setRegion(event.target.value)} className={inputClass}><option value="usa">United States</option><option value="canada">Canada</option><option value="uk">United Kingdom</option><option value="europe">Europe</option><option value="middle-east">Middle East</option><option value="asia-pacific">Asia-Pacific</option><option value="africa">Africa</option><option value="south-america">South America</option></select></label><label className="text-sm font-bold text-slate-800">State / province<input value={state} onChange={event => setState(event.target.value)} className={inputClass} /></label><label className="text-sm font-bold text-slate-800">City<input value={city} onChange={event => setCity(event.target.value)} className={inputClass} /></label><label className="text-sm font-bold text-slate-800 md:col-span-2">Numbered address from the public source<input value={address} onChange={event => setAddress(event.target.value)} placeholder="123 Main Street" className={inputClass} /></label><label className="text-sm font-bold text-slate-800 md:col-span-2">Public page that supports this address<input type="url" value={sourceUrl} onChange={event => setSourceUrl(event.target.value)} placeholder="https://…" className={inputClass} /></label><label className="text-sm font-bold text-slate-800 md:col-span-2">Source page title <span className="font-normal text-slate-500">(optional)</span><input value={sourceTitle} onChange={event => setSourceTitle(event.target.value)} className={inputClass} /></label><label className="text-sm font-bold text-slate-800 md:col-span-2">Private reviewer note <span className="font-normal text-slate-500">(optional)</span><textarea value={reviewerNotes} onChange={event => setReviewerNotes(event.target.value)} rows={2} className={inputClass} /></label></div><label className="mt-5 flex items-start gap-3 rounded-xl border border-indigo-200 bg-white p-4 text-sm leading-6 text-indigo-950"><input type="checkbox" checked={confirmed} onChange={event => setConfirmed(event.target.checked)} className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-700 focus:ring-indigo-600" /><span><strong>I confirmed that this source page publicly supports the exact numbered address above.</strong> The website itself is not automatically treated as proof.</span></label>{error && <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-900">{error}</p>}<button type="button" disabled={conversion.isPending} onClick={() => void convert()} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-indigo-700 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-800 disabled:opacity-60">{conversion.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <MapPin className="h-4 w-4" />}Create verified live listing</button></section>;
}
