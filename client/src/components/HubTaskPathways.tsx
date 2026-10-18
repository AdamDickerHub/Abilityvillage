import { ArrowRight, Compass, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "wouter";
import { HUB_ARCHITECTURE_BY_ROOT, type HubArchitectureRecord } from "@shared/hubArchitecture";
import { trpc } from "@/lib/trpc";

function DestinationLink({ href, children, className, onClick, testId }: { href: string; children: ReactNode; className?: string; onClick?: () => void; testId?: string }) {
  if (/^https?:\/\//.test(href)) {
    return <a href={href} target="_blank" rel="noreferrer" className={className} onClick={onClick} data-testid={testId}>{children}</a>;
  }
  return <Link href={href} className={className} onClick={onClick} data-testid={testId}>{children}</Link>;
}

function TopicCard({ topic, position, hubId, onTaskClick }: { topic: HubArchitectureRecord["topics"][number]; position: number; hubId: string; onTaskClick: (position: number) => void }) {
  const destination = topic.actionHref;
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <h3 className="text-lg font-bold leading-snug text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{topic.label}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{topic.description}</p>
      <DestinationLink
        href={destination}
        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 transition-colors hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"
        onClick={() => onTaskClick(position)}
        testId={`hub-task-card-link-${hubId}-${position}`}
      >
        {topic.actionLabel}
        {/^https?:\/\//.test(destination) ? <ExternalLink className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
      </DestinationLink>
    </article>
  );
}

export function HubTaskPathways({ rootPath, compact = false }: { rootPath: string; compact?: boolean }) {
  const hub = HUB_ARCHITECTURE_BY_ROOT.get(rootPath);
  const recordTaskClick = trpc.hubTaskInsights.record.useMutation();
  if (!hub) return null;

  const recordTaskCardClick = (taskPosition: number) => {
    const sessionKey = `ability-village:hub-task-click:${hub.id}:${taskPosition}`;
    try {
      if (window.sessionStorage.getItem(sessionKey)) return;
      window.sessionStorage.setItem(sessionKey, "1");
    } catch {
      // A task click can still be counted if browser storage is unavailable.
    }
    recordTaskClick.mutate({ hubId: hub.id, taskPosition });
  };

  return (
    <section data-testid={`hub-task-pathways-${hub.id}`} aria-labelledby={`${hub.id}-next-steps`} className={compact ? "py-7" : "bg-slate-50 py-10 md:py-12"}>
      <div className="container">
        <div className="rounded-3xl border border-teal-100 bg-teal-50/70 p-5 shadow-sm md:p-7">
          <div className="flex flex-col gap-3 border-b border-teal-100 pb-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-800"><Compass className="h-4 w-4" /> Choose a next step</p>
              <h2 id={`${hub.id}-next-steps`} className="mt-2 text-2xl font-bold text-slate-950 md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>What would help you today?</h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">Choose any option that fits. These are independent paths, not steps you need to complete in order.</p>
            </div>
            <DestinationLink href="/hubs" className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">Explore other hubs <ArrowRight className="h-4 w-4" /></DestinationLink>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {hub.topics.map((topic, index) => <TopicCard key={topic.label} topic={topic} position={index + 1} hubId={hub.id} onTaskClick={recordTaskCardClick} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
