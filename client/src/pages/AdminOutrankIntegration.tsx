import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Check, Copy, KeyRound, RotateCcw, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function AdminOutrankIntegration() {
  const { user, loading } = useAuth();
  const [issuedToken, setIssuedToken] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const status = trpc.admin.getOutrankWebhookStatus.useQuery(undefined, { enabled: user?.role === "admin" });
  const issue = trpc.admin.issueOutrankWebhookToken.useMutation({
    onSuccess: ({ token }) => {
      setIssuedToken(token);
      setCopied(false);
      void status.refetch();
    },
  });

  async function copyToken() {
    if (!issuedToken) return;
    await navigator.clipboard.writeText(issuedToken);
    setCopied(true);
  }

  if (loading) return <div className="min-h-screen bg-slate-50" />;

  return <div className="min-h-screen flex flex-col bg-slate-50">
    <Header />
    <main className="flex-1 pt-[88px]">
      <section className="bg-[oklch(0.22_0.06_240)] py-12 text-white">
        <div className="container max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-white/70"><Link href="/admin" className="hover:text-white">Admin Dashboard</Link> <span className="px-2">›</span> Outrank integration</nav>
          <div className="flex items-start gap-4"><div className="rounded-2xl bg-teal-400/15 p-3 text-teal-200"><KeyRound className="h-7 w-7" /></div><div><h1 className="text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Outrank webhook setup</h1><p className="mt-2 max-w-2xl text-white/80">Issue a dedicated receiver token, then copy it into Outrank. Incoming articles remain reviewable drafts; issuing a new token invalidates the prior administrator-issued token.</p></div></div>
        </div>
      </section>
      <section className="container max-w-5xl py-10">
        {user?.role !== "admin" ? <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-950"><h2 className="font-bold">Administrator access required</h2><p className="mt-2 text-sm">This page is restricted because it can rotate a webhook credential.</p></div> : <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="flex items-center gap-2 text-teal-700"><ShieldCheck className="h-5 w-5" /><h2 className="font-bold">Receiver status</h2></div><p className="mt-3 text-sm text-slate-600">{status.isLoading ? "Checking secure configuration…" : status.data?.configured ? "A secure receiver token is configured." : "No receiver token has been configured yet."}</p><p className="mt-4 text-xs text-slate-500">Only a SHA-256 hash of tokens issued here is stored. The raw value is never saved or displayed again after this screen is closed.</p></aside>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Issue a token</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Use a new token for the Outrank access-token field. Do not place it in a public URL, document, or article content.</p><button type="button" onClick={() => issue.mutate()} disabled={issue.isPending} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"><RotateCcw className="h-4 w-4" />{issue.isPending ? "Issuing token…" : issuedToken ? "Rotate and issue a new token" : "Issue new access token"}</button>{issue.error && <p className="mt-3 text-sm text-red-700">Unable to issue a token. Please try again.</p>}
            {issuedToken && <div className="mt-6 rounded-xl border border-teal-200 bg-teal-50 p-4"><p className="text-sm font-bold text-teal-950">Copy this token now — it will not be shown after you leave or refresh this page.</p><code className="mt-3 block break-all rounded-lg bg-white p-3 text-sm text-slate-900 ring-1 ring-teal-100">{issuedToken}</code><button type="button" onClick={copyToken} className="mt-3 inline-flex items-center gap-2 rounded-lg border border-teal-300 bg-white px-3 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-100">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? "Copied" : "Copy token"}</button><ol className="mt-5 list-decimal space-y-2 pl-5 text-sm text-teal-950"><li>Open Outrank’s webhook integration.</li><li>Set the endpoint to <code>https://abilityvillage.com/api/webhooks/outrank</code>.</li><li>Paste this value into Outrank’s access-token field, save, then send its test request.</li></ol></div>}
          </div>
        </div>}
      </section>
    </main>
    <Footer />
  </div>;
}
