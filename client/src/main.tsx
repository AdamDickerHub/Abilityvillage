import { trpc } from "@/lib/trpc";
import { COOKIE_NAME, UNAUTHED_ERR_MSG } from '@shared/const';
import { QueryClient, QueryClientProvider, hydrate } from "@tanstack/react-query";
import { httpBatchLink, httpLink, splitLink, TRPCClientError } from "@trpc/client";
import { createRoot, hydrateRoot } from "react-dom/client";
import { reloadForFreshChunks } from "@/lib/chunkRecovery";
import { watchChatWidget } from "@/lib/chatWidgetState";
import superjson from "superjson";
import App from "./App";
import { startLogin } from "./const";
import { initializePerformanceMeasurement } from "./lib/performanceMeasurement";
import { buildCrashReport, markCrashReported } from "./lib/crashTelemetry";
import "./index.css";

const queryClient = new QueryClient();
// Data the server already fetched for this page (see server/_core/ssr.ts).
const serverQueryState = (window as { __AV_QUERY_STATE__?: unknown }).__AV_QUERY_STATE__;
if (typeof serverQueryState === "string") {
  try {
    hydrate(queryClient, superjson.parse(serverQueryState) as Parameters<typeof hydrate>[1]);
  } catch {
    // Fall back to fetching on the client.
  }
}
initializePerformanceMeasurement();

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

const httpOptions = {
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
      fetch(input: RequestInfo | URL, init?: RequestInit) {
        return globalThis.fetch(input, {
          ...(init ?? {}),
          credentials: "include",
        });
      },
};

const trpcClient = trpc.createClient({
  links: [splitLink({
    // Facet aggregation must never hold the independently useful listing response.
    condition: operation => operation.path === "directory.getFilterCounts",
    true: httpLink(httpOptions),
    false: httpBatchLink(httpOptions),
  })],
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

const rootElement = document.getElementById("root")!;
const tree = (
  <trpc.Provider client={trpcClient} queryClient={queryClient}>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </trpc.Provider>
);
// Server-rendered pages are hydrated; differences (saved items, signed-in
// state) are re-rendered on the client without a visible reload.
// Vite reports a failed script preload here; fetch the current files once instead of failing.
window.addEventListener("vite:preloadError", event => { if (reloadForFreshChunks()) event.preventDefault(); });
window.addEventListener("load", () => watchChatWidget(), { once: true });
if (rootElement.hasChildNodes()) hydrateRoot(rootElement, tree, { onRecoverableError: () => undefined });
else createRoot(rootElement).render(tree);
