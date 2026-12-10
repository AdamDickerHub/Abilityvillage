import { useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { HUB_NAV_BY_ROOT as HUB_ARCHITECTURE_BY_ROOT } from "@shared/hubNavIndex";
import { trpc } from "@/lib/trpc";

export type PublicPageInterest =
  | { surface: "home" }
  | { surface: "support_hubs" }
  | { surface: "hub_root"; hubId: string };

const STORAGE_PREFIX = "ability-village:page-interest:v1:";
const PRODUCTION_HOSTS = new Set(["abilityvillage.com", "www.abilityvillage.com"]);

function normalizePath(location: string) {
  const pathname = location.split(/[?#]/, 1)[0] || "/";
  return pathname === "/" ? "/" : pathname.replace(/\/+$/, "") || "/";
}

/**
 * Classifies only fixed public entry surfaces. It intentionally ignores child,
 * search, private, admin, CMS, token, form, and detail routes.
 */
export function classifyPublicPageInterest(location: string): PublicPageInterest | null {
  const pathname = normalizePath(location);
  if (pathname === "/") return { surface: "home" };
  if (pathname === "/hubs" || pathname === "/support-hubs") return { surface: "support_hubs" };
  const hub = HUB_ARCHITECTURE_BY_ROOT.get(pathname);
  return hub ? { surface: "hub_root", hubId: hub.id } : null;
}

/** Local, preview, and test runtimes never write into the production planning signal. */
export function shouldRecordPublicPageInterest(hostname: string) {
  return PRODUCTION_HOSTS.has(hostname.toLocaleLowerCase());
}

export default function PublicPageInterestTracker() {
  const [location] = useLocation();
  const sentInMemory = useRef(new Set<string>());
  const record = trpc.pageInterest.record.useMutation();

  useEffect(() => {
    if (!shouldRecordPublicPageInterest(window.location.hostname)) return;
    const interest = classifyPublicPageInterest(location);
    if (!interest) return;

    const scope = interest.surface === "hub_root" ? `${interest.surface}:${interest.hubId}` : interest.surface;
    const storageKey = `${STORAGE_PREFIX}${scope}`;
    try {
      if (window.sessionStorage.getItem(storageKey)) return;
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      if (sentInMemory.current.has(scope)) return;
      sentInMemory.current.add(scope);
    }
    record.mutate(interest);
  }, [location, record, sentInMemory]);

  return null;
}
