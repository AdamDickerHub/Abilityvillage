type MetricName = "fcp_ms" | "lcp_ms" | "cls_milli" | "inp_ms" | "navigation_ms";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Records aggregate rendering and interaction timings only. It intentionally does
 * not collect form values, search terms, user identifiers, health information, or location.
 */
export function initializePerformanceMeasurement() {
  if (typeof window === "undefined" || typeof PerformanceObserver === "undefined") return;

  const metrics: Partial<Record<MetricName, number>> = {};
  const record = (name: MetricName, value: number) => {
    if (!Number.isFinite(value) || value < 0) return;
    metrics[name] = Math.round(value);
  };
  const observe = (type: string, callback: (entries: PerformanceEntryList) => void) => {
    try {
      const observer = new PerformanceObserver(list => callback(list.getEntries()));
      observer.observe({ type, buffered: true } as PerformanceObserverInit);
    } catch {
      // Older browsers may not support every performance entry type.
    }
  };

  observe("paint", entries => {
    const firstContentfulPaint = entries.find(entry => entry.name === "first-contentful-paint");
    if (firstContentfulPaint) record("fcp_ms", firstContentfulPaint.startTime);
  });
  observe("largest-contentful-paint", entries => {
    const latest = entries.at(-1);
    if (latest) record("lcp_ms", latest.startTime);
  });
  observe("layout-shift", entries => {
    const cumulative = entries.reduce((total, entry) => total + ((entry as PerformanceEntry & { value?: number; hadRecentInput?: boolean }).hadRecentInput ? 0 : ((entry as PerformanceEntry & { value?: number }).value ?? 0)), 0);
    if (cumulative) record("cls_milli", cumulative * 1000);
  });
  observe("event", entries => {
    const interaction = entries.reduce((highest, entry) => Math.max(highest, (entry as PerformanceEntry & { duration?: number }).duration ?? 0), 0);
    if (interaction) record("inp_ms", interaction);
  });

  const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  if (navigation) record("navigation_ms", navigation.duration);

  const sendSummary = () => {
    if (!Object.keys(metrics).length || typeof window.gtag !== "function") return;
    window.gtag("event", "aggregate_performance", {
      ...metrics,
      page_path: window.location.pathname,
      transport_type: "beacon",
    });
  };

  window.addEventListener("pagehide", sendSummary, { once: true });
}
