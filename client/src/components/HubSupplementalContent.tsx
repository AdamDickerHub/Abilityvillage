import { Link2 } from "lucide-react";
import type { HubArchitectureRecord } from "@shared/hubArchitecture";
import { HUB_ARCHITECTURE_BY_ID } from "@shared/hubArchitecture";
import { HubProgressChecklist } from "./HubProgressChecklist";
import { HubStartHereVideo } from "./HubStartHereVideo";
import HubSupporterBadges from "./HubSupporterBadges";
import { Link } from "wouter";

export default function HubSupplementalContent({ hub }: { hub: HubArchitectureRecord }) {
  const relatedHubs = hub.relatedHubIds
    .map((hubId) => HUB_ARCHITECTURE_BY_ID.get(hubId))
    .filter((relatedHub): relatedHub is HubArchitectureRecord => Boolean(relatedHub));

  return (
    <aside aria-label={`More ${hub.title} resources`} className="bg-slate-50 py-10 md:py-12">
      <div className="container space-y-6">
        <HubStartHereVideo hub={hub} />
        <HubProgressChecklist hub={hub} />
        {relatedHubs.length > 0 && (
          <section aria-labelledby={`${hub.id}-related-hubs`} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800"><Link2 className="h-4 w-4 text-teal-700" /> Related Hubs</div>
            <h2 id={`${hub.id}-related-hubs`} className="mt-2 text-xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Explore a connected life area</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {relatedHubs.map((relatedHub) => <Link key={relatedHub.id} href={relatedHub.rootPath} className="rounded-full border border-teal-200 bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-900 transition-colors hover:bg-teal-100 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">{relatedHub.title}</Link>)}
            </div>
          </section>
        )}
        <HubSupporterBadges hubId={hub.id} />
      </div>
    </aside>
  );
}
