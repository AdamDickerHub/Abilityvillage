import { useCallback } from "react";
import { trpc } from "@/lib/trpc";
import { useAnalytics } from "@/hooks/useAnalytics";
import type { OnePagerAudienceKey } from "@shared/onePagerAudiences";

const MAX_TARGET_LENGTH = 72;
const MAX_SOURCE_LENGTH = 48;

function cleanValue(value: string | null | undefined, fallback: string, maximum: number) {
  const cleaned = (value ?? "").trim().toLowerCase().replace(/[^a-z0-9:_-]+/g, "-").slice(0, maximum);
  return cleaned || fallback;
}

export function getOnePagerReferralSource() {
  if (typeof window === "undefined") return "direct";
  const params = new URLSearchParams(window.location.search);
  return cleanValue(params.get("utm_source") ?? params.get("ref"), "direct", MAX_SOURCE_LENGTH);
}

function seenKey(target: string) {
  return `ability-village-one-pager:${target}`;
}

export function useOnePagerTracking(audience?: OnePagerAudienceKey) {
  const record = trpc.onePagerInsights.record.useMutation();
  const { trackEvent } = useAnalytics();

  const track = useCallback((target: string, action = "pathway", source?: string) => {
    const safeTarget = cleanValue(target, "overview", MAX_TARGET_LENGTH);
    const safeAction = cleanValue(action, "pathway", 32);
    const safeSource = cleanValue(source, getOnePagerReferralSource(), MAX_SOURCE_LENGTH);

    // Avoid repeatedly recording the same click during a single browser session.
    try {
      if (sessionStorage.getItem(seenKey(`${safeAction}:${safeTarget}`))) return;
      sessionStorage.setItem(seenKey(`${safeAction}:${safeTarget}`), "1");
    } catch {
      // Storage may be unavailable; the aggregate event is still safe to submit.
    }

    record.mutate({ target: safeTarget, action: safeAction, audience, referralSource: safeSource });
    trackEvent("overview_pathway", { target: safeTarget, action: safeAction, audience: audience ?? "general", referral_source: safeSource });
  }, [audience, record, trackEvent]);

  return { track };
}
