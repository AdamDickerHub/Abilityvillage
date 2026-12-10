// Server rendering entry (built with `vite build --ssr`). Renders the same App
// the browser runs, for one URL, so crawlers and AI agents receive the real
// page body (headings, text, links) instead of an empty shell.
import "./ssrShims";
import { PassThrough } from "node:stream";
import { prerenderToNodeStream } from "react-dom/static";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpLink } from "@trpc/client";
import superjson from "superjson";
import { Router } from "wouter";
import App from "./App";
import { trpc } from "@/lib/trpc";

export async function render(url: string): Promise<string> {
  const parsed = new URL(url, "https://abilityvillage.com");
  // Data queries don't run during server rendering (no effects); pages show
  // their static content and fill in live data after hydration.
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false, enabled: false } } });
  const trpcClient = trpc.createClient({ links: [httpLink({ url: "http://127.0.0.1:0/api/trpc", transformer: superjson })] });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const { prelude } = await prerenderToNodeStream(
      <trpc.Provider client={trpcClient} queryClient={queryClient}>
        <QueryClientProvider client={queryClient}>
          <Router ssrPath={parsed.pathname} ssrSearch={parsed.search.replace(/^\?/, "")}>
            <App />
          </Router>
        </QueryClientProvider>
      </trpc.Provider>,
      { signal: controller.signal, onError: () => undefined }
    );
    const chunks: Buffer[] = [];
    const sink = new PassThrough();
    prelude.pipe(sink);
    for await (const chunk of sink) chunks.push(Buffer.from(chunk));
    return Buffer.concat(chunks).toString("utf8");
  } finally {
    clearTimeout(timer);
  }
}
