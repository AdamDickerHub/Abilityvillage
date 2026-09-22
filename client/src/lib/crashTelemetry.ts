export type CrashSource = "error-boundary" | "window-error" | "unhandled-rejection";

export type CrashReport = {
  fingerprint: string;
  errorSource: CrashSource;
  message: string;
  route: string;
};

const reportedFingerprints = new Set<string>();
const SENSITIVE_CONTENT = /(?:https?:\/\/|\b(?:token|password|secret|authorization|cookie|email|postal|zip)\b|[?&][^\s]+)/i;

function conciseMessage(value: unknown) {
  const raw = value instanceof Error ? value.message : typeof value === "string" ? value : "An unexpected page error occurred.";
  const normalized = raw
    .replace(/https?:\/\/\S+/gi, "[URL]")
    .replace(/[?&][A-Za-z0-9_-]+=[^\s&]+/g, "[parameter]")
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, "[redacted]")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 280);
  return !normalized || SENSITIVE_CONTENT.test(normalized) ? "An unexpected page error occurred." : normalized;
}

function routePath() {
  if (typeof window === "undefined") return "/";
  return window.location.pathname.slice(0, 512) || "/";
}

function compactHash(value: string) {
  let hash = 5381;
  for (let index = 0; index < value.length; index += 1) hash = (hash * 33) ^ value.charCodeAt(index);
  return (hash >>> 0).toString(36);
}

export function buildCrashReport(errorSource: CrashSource, value: unknown): CrashReport {
  const route = routePath();
  const message = conciseMessage(value);
  return {
    errorSource,
    message,
    route,
    fingerprint: `v1-${errorSource}-${compactHash(`${errorSource}:${route}:${message}`)}`,
  };
}

/** Reports one sanitized occurrence per fingerprint per page session. */
export function markCrashReported(report: CrashReport) {
  if (reportedFingerprints.has(report.fingerprint)) return false;
  reportedFingerprints.add(report.fingerprint);
  return true;
}
