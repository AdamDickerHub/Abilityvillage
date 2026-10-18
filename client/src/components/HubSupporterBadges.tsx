import { HeartHandshake } from "lucide-react";
import { getHubMagazineVisual } from "@/data/hubMagazineVisuals";

type HubSupporterBadgesProps = {
  hubId: string;
};

/** Approved supporter badges appear only in their matching canonical Resource Hub. */
export default function HubSupporterBadges({ hubId }: HubSupporterBadgesProps) {
  const artwork = getHubMagazineVisual(hubId).supporterArtworks;
  if (!artwork?.length) return null;

  return (
    <section data-testid={`hub-supporter-badges-${hubId}`} aria-label="Ability Village supporter badge" className="mt-6 border-t border-teal-100 pt-6">
      <div className="flex flex-col gap-5 rounded-2xl border border-teal-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-800"><HeartHandshake className="h-4 w-4" /> Ability Village supporter badge</div>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-700">This badge celebrates the community focus of this Resource Hub and belongs with the support pathways shown above.</p>
        </div>
        <div className={`grid w-full shrink-0 gap-3 ${artwork.length > 1 ? "grid-cols-2 sm:w-[21rem]" : "max-w-[11rem] sm:w-[11rem]"}`}>
          {artwork.map((item) => <img key={item.src} src={item.src} alt={item.alt} className="aspect-square w-full rounded-2xl object-cover shadow-sm" loading="eager" />)}
        </div>
      </div>
    </section>
  );
}
