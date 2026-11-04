import { trpc } from "@/lib/trpc";
import { COOKIE_NAME, UNAUTHED_ERR_MSG } from '@shared/const';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink, TRPCClientError } from "@trpc/client";
import { createRoot } from "react-dom/client";
import superjson from "superjson";
import App from "./App";
import { startLogin } from "./const";
import { initializePerformanceMeasurement } from "./lib/performanceMeasurement";
import { buildCrashReport, markCrashReported } from "./lib/crashTelemetry";
import "./index.css";
import { getHubSubdomainRedirect } from "@shared/hubSubdomainRedirects";

const queryClient = new QueryClient();
const hubSubdomainDestination = getHubSubdomainRedirect(window.location.hostname, window.location.pathname);
if (!hubSubdomainDestination) initializePerformanceMeasurement();

const protectedPathPrefixes = ["/account", "/admin", "/editors", "/cms", "/person-hub"];

const isProtectedBrowserPath = () => {
  if (typeof window === "undefined") return false;
  return protectedPathPrefixes.some(prefix => window.location.pathname === prefix || window.location.pathname.startsWith(`${prefix}/`));
};

const redirectToLoginIfUnauthorized = (error: unknown) => {
  if (!(error instanceof TRPCClientError)) return;
  if (typeof window === "undefined") return;

  const isUnauthorized = error.message === UNAUTHED_ERR_MSG;

  if (!isUnauthorized || !isProtectedBrowserPath()) return;

  startLogin();
};

queryClient.getQueryCache().subscribe(event => {
  if (event.type === "updated" && event.action.type === "error") {
    const error = event.query.state.error;
    redirectToLoginIfUnauthorized(error);
    console.error("[API Query Error]", error);
  }
});

queryClient.getMutationCache().subscribe(event => {
  if (event.type === "updated" && event.action.type === "error") {
    const error = event.mutation.state.error;
    redirectToLoginIfUnauthorized(error);
    console.error("[API Mutation Error]", error);
  }
});

const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: "/api/trpc",
      transformer: superjson,
      headers() {
        // Preview auto-login fallback: when the browser blocks iframe cookies
        // (Safari ITP / private browsing / WebView), the runtime mirrors the
        // session into sessionStorage so we can forward it as a Bearer token.
        // The regular OAuth cookie flow keeps working and takes priority server-side.
        try {
          const raw = sessionStorage.getItem("manus-cookie");
          if (raw) {
            const prefix = `${COOKIE_NAME}=`;
            const pair = raw.split(";").find(s => s.trim().startsWith(prefix));
            const token = pair?.trim().slice(prefix.length);
            if (token) {
              return { Authorization: `Bearer ${token}` };
            }
          }
        } catch {
          // sessionStorage unavailable
        }
        return {};
      },
      fetch(input, init) {
        return globalThis.fetch(input, {
          ...(init ?? {}),
          credentials: "include",
        });
      },
    }),
  ],
});

// A boundary handles render failures; these listeners cover browser script and
// promise failures that escape React. Only a short redacted summary and the
// pathname are reported. Query strings, stacks, form data, and account details
// are intentionally excluded by the shared telemetry helper.
const reportUnhandledClientCrash = (source: "window-error" | "unhandled-rejection", value: unknown) => {
  const report = buildCrashReport(source, value);
  if (!markCrashReported(report)) return;
  void trpcClient.clientTelemetry.reportCrash.mutate(report).catch(() => {
    // Never allow telemetry failure to disrupt the visitor's recovery path.
  });
};

if (typeof window !== "undefined") {
  window.addEventListener("error", event => reportUnhandledClientCrash("window-error", event.error ?? event.message));
  window.addEventListener("unhandledrejection", event => reportUnhandledClientCrash("unhandled-rejection", event.reason));
}

if (hubSubdomainDestination) {
  // Gateway fallback: no homepage or its data queries mount before leaving this alias.
  window.location.replace(hubSubdomainDestination);
  // A recovery link is useful only if navigation is genuinely blocked; avoid
  // flashing an intermediate page during a normal successful redirect.
  window.setTimeout(() => {
    if (!getHubSubdomainRedirect(window.location.hostname, window.location.pathname)) return;
    createRoot(document.getElementById("root")!).render(
      <main className="min-h-screen bg-background text-foreground p-8">
        <p role="status">If your hub has not opened, continue using the link below.</p>
        <a className="underline focus-visible:outline-2" href={hubSubdomainDestination}>Continue to your resource hub</a>
      </main>
    );
  }, 3000);
} else {
  createRoot(document.getElementById("root")!).render(
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </trpc.Provider>
  );
}
