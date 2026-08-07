/**
 * useAnalytics — thin wrapper around window.gtag() for GA4 event tracking.
 *
 * Usage:
 *   const { trackEvent, trackConversion } = useAnalytics();
 *   trackEvent("newsletter_signup", { region: "usa" });
 *   trackConversion("contact_form_submit", { form_type: "general" });
 *
 * Standard GA4 events used:
 *   - newsletter_signup       → when user subscribes to newsletter
 *   - directory_search        → when user searches the directory
 *   - contact_form_submit     → when user submits the contact form
 *   - condition_page_view     → when user views a condition detail page
 *   - resource_pack_download  → when user opens a resource pack
 *   - tool_used               → when user uses a free tool (calculator, IEP prep, etc.)
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

type EventParams = Record<string, string | number | boolean | undefined>;

function gtag(...args: unknown[]) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag(...args);
  }
}

export function useAnalytics() {
  /**
   * Track a standard GA4 event.
   * @param eventName  GA4 event name (snake_case)
   * @param params     Optional event parameters
   */
  const trackEvent = (eventName: string, params?: EventParams) => {
    gtag("event", eventName, params ?? {});
  };

  /**
   * Track a conversion event (same as trackEvent but semantically distinct).
   * Mark these as conversion events in the GA4 dashboard.
   */
  const trackConversion = (eventName: string, params?: EventParams) => {
    gtag("event", eventName, { ...params, conversion: true });
  };

  /**
   * Track a page view (useful for SPA route changes if needed).
   */
  const trackPageView = (path: string, title?: string) => {
    gtag("event", "page_view", {
      page_path: path,
      page_title: title ?? document.title,
    });
  };

  return { trackEvent, trackConversion, trackPageView };
}
