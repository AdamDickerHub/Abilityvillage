import { useState } from "react";
import { ArrowRight, CheckCircle2, HeartHandshake, Info } from "lucide-react";
import { Link } from "wouter";

type DonationPendingPanelProps = {
  campaignSlug?: string;
  headline?: string;
  body?: string;
  compact?: boolean;
};

export function DonationPendingPanel({
  campaignSlug = "build-the-village",
  headline = "Did AbilityVillage Help You Today?",
  body = "Help us make sure the next family can find the answers they need too.",
  compact = false,
}: DonationPendingPanelProps) {
  const [notice, setNotice] = useState(false);
  const amounts = [10, 25, 50, 100, 250, 500];

  return (
    <section className={`rounded-3xl border border-[oklch(0.48_0.12_192/0.18)] bg-[oklch(0.97_0.02_192)] ${compact ? "p-5" : "p-7 md:p-9"}`} aria-labelledby="support-resource-heading">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[oklch(0.48_0.12_192)]"><HeartHandshake className="h-4 w-4" />Support AbilityVillage</div>
          <h2 id="support-resource-heading" className={`${compact ? "text-2xl" : "text-3xl md:text-4xl"} font-bold text-[oklch(0.22_0.06_240)]`} style={{ fontFamily: "'Playfair Display', serif" }}>{headline}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 md:text-base">{body}</p>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:w-[390px]">
          {amounts.map((amount) => (
            <button key={amount} type="button" onClick={() => setNotice(true)} className={`min-h-11 rounded-xl border px-2 text-sm font-bold transition hover:border-[oklch(0.48_0.12_192)] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[oklch(0.48_0.12_192)] ${amount === 25 ? "border-[oklch(0.72_0.15_55)] bg-[oklch(0.72_0.15_55)] text-white" : "border-slate-200 bg-white text-slate-700"}`}>${amount}</button>
          ))}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={() => setNotice(true)} className="inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>Choose an amount <ArrowRight className="h-4 w-4" /></button>
        <Link href="/give/monthly" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[oklch(0.48_0.12_192)] bg-white px-5 py-2.5 text-sm font-bold text-[oklch(0.48_0.12_192)]">Become a Village Builder</Link>
      </div>
      {notice && (
        <div role="status" className="mt-5 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <div><strong>Financial contributions are not active yet.</strong> AbilityVillage is preparing a verified GoFundMe Pro connection. This selection has not processed a payment or stored financial information.</div>
        </div>
      )}
      <p className="mt-4 flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 className="h-3.5 w-3.5 text-[oklch(0.48_0.12_192)]" />Planned campaign: {campaignSlug.replaceAll("-", " ")} · No contribution processing is available until a verified provider connection is approved.</p>
    </section>
  );
}
