import HubBadge from "./HubBadge";
import { getHubBadge } from "@shared/hubBadges";

export default function HubSupporterBadges({ hubId }: { hubId: string }) {
  if (!getHubBadge(hubId)) return null;
  return <section data-testid={`hub-supporter-badges-${hubId}`} aria-label="Ability Village hub artwork" className="mt-6 border-t border-teal-100 pt-6">
    <div className="flex flex-col gap-5 rounded-2xl border border-teal-100 bg-white p-4 sm:flex-row sm:items-center sm:p-5">
      <div className="min-w-0 flex-1">
        <p className="text-base font-bold text-teal-900">Your Ability Village hub</p>
        <p className="mt-2 max-w-xl text-base leading-6 text-slate-700">Explore guides, practical next steps and community resources for this hub.</p>
      </div>
      <HubBadge hubId={hubId} className="w-40 shrink-0" />
    </div>
  </section>;
}
