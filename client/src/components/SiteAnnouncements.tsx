import { useEffect, useMemo, useState } from "react";
import { BellRing, ExternalLink, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

type Tone = "teal" | "blue" | "amber" | "rose";

const toneClasses: Record<Tone, { shell: string; icon: string; eyebrow: string; button: string; close: string }> = {
  teal: { shell: "border-teal-300 bg-teal-950 text-white", icon: "text-teal-200", eyebrow: "text-teal-100", button: "bg-white text-teal-950 hover:bg-teal-50", close: "hover:bg-white/15" },
  blue: { shell: "border-sky-300 bg-sky-950 text-white", icon: "text-sky-200", eyebrow: "text-sky-100", button: "bg-white text-sky-950 hover:bg-sky-50", close: "hover:bg-white/15" },
  amber: { shell: "border-amber-400 bg-slate-950 text-white", icon: "text-amber-300", eyebrow: "text-amber-100", button: "bg-amber-300 text-slate-950 hover:bg-amber-200", close: "hover:bg-white/15" },
  rose: { shell: "border-rose-300 bg-rose-950 text-white", icon: "text-rose-200", eyebrow: "text-rose-100", button: "bg-white text-rose-950 hover:bg-rose-50", close: "hover:bg-white/15" },
};

function dismissalKey(id: number, updatedAt: Date | string) {
  return `ability-village-site-announcement:${id}:${new Date(updatedAt).getTime()}`;
}

function isDismissed(id: number, updatedAt: Date | string) {
  try {
    return sessionStorage.getItem(dismissalKey(id, updatedAt)) === "1";
  } catch {
    return false;
  }
}

function markDismissed(id: number, updatedAt: Date | string) {
  try {
    sessionStorage.setItem(dismissalKey(id, updatedAt), "1");
  } catch {
    // Storage is optional; local state still dismisses this rendered session.
  }
}

function AnnouncementAction({ href, label, className }: { href: string; label: string; className: string }) {
  const common = `mt-2 inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:mt-0 ${className}`;
  const external = /^https:\/\//i.test(href);
  if (external) return <a href={href} target="_blank" rel="noreferrer" className={common}><span>{label}</span><ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /></a>;
  return <Link href={href} className={common}>{label}</Link>;
}

/** A managed, schedule-aware announcement layer that is intentionally omitted from admin and embedded routes. */
export default function SiteAnnouncements() {
  const [location] = useLocation();
  const { isAuthenticated } = useAuth();
  const { data: activeAnnouncements = [] } = trpc.siteAnnouncements.active.useQuery(undefined, { staleTime: 60_000 });
  const [dismissed, setDismissed] = useState<Set<string>>(() => new Set());

  const visibleAnnouncements = useMemo(() => activeAnnouncements.filter((announcement: any) => {
    const pathname = location.split("?")[0];
    if (announcement.placement === "homepage" && pathname !== "/") return false;
    if (announcement.audience === "signed_in" && !isAuthenticated) return false;
    if (announcement.audience === "signed_out" && isAuthenticated) return false;
    const key = dismissalKey(announcement.id, announcement.updatedAt);
    return !dismissed.has(key);
  }).slice(0, 3), [activeAnnouncements, dismissed, isAuthenticated, location]);

  useEffect(() => {
    const persisted = new Set<string>();
    activeAnnouncements.forEach((announcement: any) => {
      if (announcement.dismissible && isDismissed(announcement.id, announcement.updatedAt)) {
        persisted.add(dismissalKey(announcement.id, announcement.updatedAt));
      }
    });
    if (persisted.size) setDismissed(previous => {
      const next = new Set<string>();
      previous.forEach(key => next.add(key));
      persisted.forEach(key => next.add(key));
      return next;
    });
  }, [activeAnnouncements]);

  const dismiss = (id: number, updatedAt: Date | string) => {
    const key = dismissalKey(id, updatedAt);
    markDismissed(id, updatedAt);
    setDismissed(previous => {
      const next = new Set<string>();
      previous.forEach(value => next.add(value));
      next.add(key);
      return next;
    });
  };

  if (!visibleAnnouncements.length) return null;

  return <div className="pointer-events-none fixed inset-x-0 top-[88px] z-[60] px-3 pt-3 sm:px-4" aria-live="polite">
    <div className="mx-auto flex max-w-5xl flex-col gap-2">
      {visibleAnnouncements.map((announcement: any) => {
        const tone = toneClasses[(announcement.tone as Tone) ?? "teal"] ?? toneClasses.teal;
        return <aside key={announcement.id} data-testid={`site-announcement-${announcement.id}`} aria-label={`${announcement.title} announcement`} className={`pointer-events-auto rounded-xl border shadow-xl ${tone.shell}`}>
          <div className="flex items-start gap-3 px-4 py-3 sm:items-center sm:px-5">
            <BellRing className={`mt-0.5 h-5 w-5 shrink-0 sm:mt-0 ${tone.icon}`} aria-hidden="true" />
            <div className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-4">
              <div>
                <p className={`text-xs font-bold uppercase tracking-[0.13em] ${tone.eyebrow}`}>{announcement.title}</p>
                <p className="mt-0.5 text-sm leading-5 text-white sm:text-base">{announcement.message}</p>
              </div>
              {announcement.ctaUrl && announcement.ctaLabel && <AnnouncementAction href={announcement.ctaUrl} label={announcement.ctaLabel} className={tone.button} />}
            </div>
            {announcement.dismissible && <button type="button" onClick={() => dismiss(announcement.id, announcement.updatedAt)} className={`-mr-1 rounded-lg p-2 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${tone.close}`} aria-label={`Dismiss ${announcement.title} announcement`}><X className="h-5 w-5" aria-hidden="true" /></button>}
          </div>
        </aside>;
      })}
    </div>
  </div>;
}
