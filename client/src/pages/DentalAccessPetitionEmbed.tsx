import { HeartHandshake, ShieldCheck } from "lucide-react";
import SEO from "@/components/SEO";
import { trpc } from "@/lib/trpc";

const PETITION_URL = "https://abilityvillage.com/petiton_for_dental_care";
const PETITION_SOCIAL_SHARE_IMAGE = "/manus-storage/pasted_file_vJxVZ1_image_d13d7d57.png";

/** A compact, standalone campaign card designed solely for a third-party iframe. */
export default function DentalAccessPetitionEmbed() {
  const summary = trpc.dentalAccess.publicSummary.useQuery();
  const supporterCount = summary.data?.signatureCount ?? 0;

  return <>
    <SEO
      title="Embed the Dental Access for Every Ability Petition"
      description="An embeddable Ability Village action card for the Dental Access for Every Ability petition."
      image={PETITION_SOCIAL_SHARE_IMAGE}
      imageAlt="Sign the petition to help special-needs children and adults get the dental care they deserve"
      imageWidth={1254}
      imageHeight={1254}
      url="/embed/dental-access-petition"
      noindex
    />
    <main className="min-h-screen bg-slate-50 p-3 font-sans text-slate-950 sm:p-4">
      <article className="mx-auto max-w-[680px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
        <div className="grid sm:grid-cols-[172px_1fr]">
          <div className="relative min-h-[156px] bg-teal-800 sm:min-h-full">
            <img src={PETITION_SOCIAL_SHARE_IMAGE} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-teal-950/20" />
          </div>
          <div className="p-5 sm:p-6">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-800"><HeartHandshake className="h-4 w-4" aria-hidden="true" />Ability Village action</p>
            <h1 className="mt-2 font-serif text-2xl font-bold leading-tight text-slate-950">Dental Access for Every Ability™</h1>
            <p className="mt-3 text-sm leading-6 text-slate-700">Help make inclusive dental care easier to find for children and adults with disabilities and special healthcare needs.</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <p aria-live="polite" className="font-bold text-slate-950">{summary.isLoading ? "Loading supporters…" : `${supporterCount.toLocaleString()} supporter${supporterCount === 1 ? "" : "s"}`}</p>
              <span className="hidden h-4 border-l border-slate-300 sm:block" aria-hidden="true" />
              <p className="inline-flex items-center gap-1.5 text-slate-600"><ShieldCheck className="h-4 w-4 text-teal-700" aria-hidden="true" />Names stay private</p>
            </div>
            <a href={`${PETITION_URL}#sign`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200">Read &amp; sign the petition</a>
            <p className="mt-3 text-xs leading-5 text-slate-500">Opens the official Ability Village petition in a new tab.</p>
          </div>
        </div>
      </article>
    </main>
  </>;
}
