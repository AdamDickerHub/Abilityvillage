import { renderToString } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import superjson from "superjson";
import { Router } from "wouter";
import App from "./App";
import { trpc } from "@/lib/trpc";

export function render(url: string) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } } });
  const client = trpc.createClient({ links: [httpBatchLink({ url: "/api/trpc", transformer: superjson })] });
  const questionMark = url.indexOf("?");
  const ssrPath = questionMark === -1 ? url : url.slice(0, questionMark);
  const ssrSearch = questionMark === -1 ? "" : url.slice(questionMark + 1);
  return renderToString(
    <trpc.Provider client={client} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <Router ssrPath={ssrPath} ssrSearch={ssrSearch}><App /></Router>
      </QueryClientProvider>
    </trpc.Provider>
  );
}
