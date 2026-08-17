type FundraisingEvent = "give_cta_view" | "give_cta_click" | "give_pending_view" | "village_wall_view" | "corporate_inquiry_start";

export function trackFundraisingEvent(event: FundraisingEvent, details: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", event, { ...details, system_status: "provider_pending" });
}
