import { Link, useParams } from "wouter";
import { AlertTriangle, ArrowRight, CheckCircle2, ClipboardCheck, HeartHandshake, Phone, Printer, ShieldAlert } from "lucide-react";
import { useLayoutEffect } from "react";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";
import { MissingPublicPage } from "@/components/PublicPageStatus";
import { useLocalDraft } from "@/hooks/useLocalDraft";
import { getHubCrisisGuide } from "@/data/hubCrisisGuides";

type CrisisPlanDraft = { safePlace: string; supportPerson: string; providerOrAgency: string; essentialNeed: string; nextStep: string };
const emptyDraft: CrisisPlanDraft = { safePlace: "", supportPerson: "", providerOrAgency: "", essentialNeed: "", nextStep: "" };

export default function HubCrisisSupport() {
  const { hub } = useParams<{ hub: string }>();
  const guide = getHubCrisisGuide(hub);
  const { value: plan, setValue: setPlan, clear, lastSavedAt } = useLocalDraft<CrisisPlanDraft>({ key: `av-hub-crisis-plan:${hub ?? "unknown"}:v1`, initialValue: emptyDraft });
  const opensAtUrgentInformation = typeof window !== "undefined" && window.location.hash === "#crisis-guide";

  useLayoutEffect(() => {
    if (window.location.hash !== "#crisis-guide") return;
    const scrollToGuide = () => document.getElementById("crisis-guide")?.scrollIntoView({ block: "start", behavior: "auto" });
    scrollToGuide();
    const frame = window.requestAnimationFrame(scrollToGuide);
    const retry = window.setTimeout(scrollToGuide, 120);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(retry);
    };
  }, [hub]);

  if (!guide) return <MissingPublicPage title="Crisis support guide not found" description="There is no crisis support guide at this address. View our available Community crisis guides. If there is immediate danger, call 911; for emotional crisis support in the U.S., call or text 988." backHref="/crisis-support" backLabel="View Community crisis guides" />;
  const update = (key: keyof CrisisPlanDraft, value: string) => setPlan(current => ({ ...current, [key]: value }));

  return <PageLayout title={`${guide.hubName}: Crisis Support & Safety Plan`} subtitle={guide.description} section="community" badge="Safety Planning" heroColor={guide.accent} accentColor={guide.accent} breadcrumb={[{ label: guide.hubName, href: guide.hubPath }]} skipHero={opensAtUrgentInformation}>
    <SEO title={`${guide.hubName} Crisis Support & Safety Plan | Ability Village`} description={`Warning signs, immediate response steps, follow-up support, and a private printable safety plan for ${guide.hubName.toLowerCase()}.`} />
    <style>{`@media print {
      header, footer, main > section:first-child, .hub-crisis-print-exclude, .hub-crisis-plan-actions, .fixed { display: none !important; }
      main { padding-top: 0 !important; }
      .hub-crisis-plan-sheet-one { break-before: auto; min-height: 95vh; }
      .hub-crisis-plan-sheet-two { break-before: page; }
      .hub-crisis-plan-sheet-two > div:last-child { break-before: avoid-page; break-inside: avoid-page; page-break-before: avoid; page-break-inside: avoid; }
    }`}</style>
    <div className="container py-10 space-y-10">
      <section id="crisis-guide" tabIndex={-1} aria-labelledby="urgent-crisis-guide-heading" className="hub-crisis-print-exclude scroll-mt-28 rounded-2xl border border-red-200 bg-red-50 p-6 outline-none print:border-red-300">
        <div className="flex gap-3"><ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-red-700" /><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-red-800">Start with safety</p><h2 id="urgent-crisis-guide-heading" className="mt-1 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>If there is immediate danger, call 911 or go to the nearest emergency department.</h2><p className="mt-2 text-sm leading-relaxed text-slate-700">{guide.boundary}</p><div className="mt-4 flex flex-wrap gap-2"><a href="tel:911" className="rounded-xl bg-red-700 px-4 py-2 text-sm font-bold text-white">Call 911</a><a href="tel:988" className="rounded-xl border border-red-300 bg-white px-4 py-2 text-sm font-bold text-red-800">Call or text 988</a><a href="sms:741741?body=HOME" className="rounded-xl border border-red-300 bg-white px-4 py-2 text-sm font-bold text-red-800">Text HOME to 741741</a></div></div></div>
      </section>

      <section className="hub-crisis-print-exclude grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5"><AlertTriangle className="h-6 w-6 text-amber-700" /><h2 className="mt-3 text-xl font-bold text-slate-900">Warning signs</h2><ul className="mt-3 space-y-3">{guide.warningSigns.map(item => <li key={item} className="flex gap-2 text-sm leading-relaxed text-slate-700"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />{item}</li>)}</ul></div>
        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5"><ArrowRight className="h-6 w-6 text-blue-700" /><h2 className="mt-3 text-xl font-bold text-slate-900">What to do now</h2><ol className="mt-3 space-y-3">{guide.responseSteps.map((item, index) => <li key={item} className="flex gap-2 text-sm leading-relaxed text-slate-700"><span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-700 text-[11px] font-bold text-white">{index + 1}</span>{item}</li>)}</ol></div>
        <div className="rounded-2xl border border-teal-200 bg-teal-50 p-5"><HeartHandshake className="h-6 w-6 text-teal-700" /><h2 className="mt-3 text-xl font-bold text-slate-900">Support routes</h2><div className="mt-3 space-y-2">{guide.resources.map(resource => <a key={resource.label} href={resource.href} target={resource.href.startsWith("http") ? "_blank" : undefined} rel={resource.href.startsWith("http") ? "noreferrer" : undefined} className="block rounded-xl border border-teal-200 bg-white p-3 hover:border-teal-500"><span className="text-sm font-bold text-teal-800">{resource.label}</span><span className="mt-1 block text-xs leading-relaxed text-slate-600">{resource.note}</span></a>)}</div></div>
      </section>

      <section aria-labelledby="situations" className="hub-crisis-print-exclude space-y-4"><div><p className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: guide.accent }}>Situation-specific support</p><h2 id="situations" className="mt-1 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Notice. Act. Follow up.</h2><p className="mt-2 max-w-3xl text-slate-600">Use the matching section as a starting point. Choose emergency services whenever a person’s immediate safety is uncertain.</p></div><div className="grid gap-4 md:grid-cols-3">{guide.scenarios.map((scenario, index) => <article id={scenario.id} key={scenario.id} className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm print:break-inside-avoid"><span className="text-xs font-bold" style={{ color: guide.accent }}>Situation {index + 1}</span><h3 className="mt-2 text-lg font-bold text-slate-900">{scenario.title}</h3><div className="mt-4 space-y-3 text-sm leading-relaxed"><div><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Warning signs</p><p className="mt-1 text-slate-700">{scenario.warning}</p></div><div><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Do now</p><p className="mt-1 text-slate-700">{scenario.now}</p></div><div><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Follow up</p><p className="mt-1 text-slate-700">{scenario.followUp}</p></div></div></article>)}</div></section>

      <section className="hub-crisis-plan-sheet-one rounded-3xl border border-slate-200 bg-white p-6 shadow-sm print:border-0 print:shadow-none">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: guide.accent }}>Private planning worksheet</p><h2 className="mt-1 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>My {guide.hubName} Crisis Plan</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">This plan saves only in this browser. Do not enter account numbers, Social Security numbers, or other highly sensitive information. You can clear it at any time.</p></div><div className="hub-crisis-plan-actions flex gap-2 print:hidden"><button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-white" style={{ backgroundColor: guide.accent }}><Printer className="h-4 w-4" /> Print my plan</button><button onClick={clear} className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700">Clear this device</button></div></div>
        <p className="mt-3 text-xs text-slate-500 print:hidden">{lastSavedAt ? `Saved on this device at ${lastSavedAt.toLocaleTimeString()}.` : "Your entries will save automatically on this device."}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2"><label className="text-sm font-semibold text-slate-700">Safe place or accessible location<textarea value={plan.safePlace} onChange={event => update("safePlace", event.target.value)} className="mt-2 min-h-24 w-full rounded-xl border border-slate-300 p-3 text-sm font-normal" placeholder="Where could we go or meet safely?" /></label><label className="text-sm font-semibold text-slate-700">First support person<textarea value={plan.supportPerson} onChange={event => update("supportPerson", event.target.value)} className="mt-2 min-h-24 w-full rounded-xl border border-slate-300 p-3 text-sm font-normal" placeholder="Name and safe contact method" /></label><label className="text-sm font-semibold text-slate-700">Provider, agency, or support route<textarea value={plan.providerOrAgency} onChange={event => update("providerOrAgency", event.target.value)} className="mt-2 min-h-24 w-full rounded-xl border border-slate-300 p-3 text-sm font-normal" placeholder="Provider, agency, after-hours line, or advocate" /></label><label className="text-sm font-semibold text-slate-700">Essential need right now<textarea value={plan.essentialNeed} onChange={event => update("essentialNeed", event.target.value)} className="mt-2 min-h-24 w-full rounded-xl border border-slate-300 p-3 text-sm font-normal" placeholder="Safety, housing, communication, medication, support staff, transport…" /></label></div><label className="mt-4 block text-sm font-semibold text-slate-700">My next small step<textarea value={plan.nextStep} onChange={event => update("nextStep", event.target.value)} className="mt-2 min-h-24 w-full rounded-xl border border-slate-300 p-3 text-sm font-normal" placeholder="One realistic step I can take in the next hour" /></label>
        <div className="hub-crisis-plan-sheet-two mt-8 hidden print:block"><h2 className="text-2xl font-bold text-slate-900">{guide.hubName} Family Emergency Plan — Quick Reference</h2><p className="mt-2 text-sm text-slate-600">Call 911 for immediate danger. Call or text 988 for emotional crisis support. Use this page to hand off essential information safely.</p><div className="mt-5 grid grid-cols-2 gap-4 text-sm"><div className="rounded-lg border p-3"><strong>Safe place</strong><p className="mt-2 whitespace-pre-wrap">{plan.safePlace || "____________________________"}</p></div><div className="rounded-lg border p-3"><strong>Support person</strong><p className="mt-2 whitespace-pre-wrap">{plan.supportPerson || "____________________________"}</p></div><div className="rounded-lg border p-3"><strong>Provider or agency</strong><p className="mt-2 whitespace-pre-wrap">{plan.providerOrAgency || "____________________________"}</p></div><div className="rounded-lg border p-3"><strong>Essential need</strong><p className="mt-2 whitespace-pre-wrap">{plan.essentialNeed || "____________________________"}</p></div><div className="col-span-2 rounded-lg border p-3"><strong>Next step</strong><p className="mt-2 whitespace-pre-wrap">{plan.nextStep || "____________________________"}</p></div></div></div>
      </section>
      <div className="flex flex-wrap justify-between gap-3 print:hidden"><Link href={guide.hubPath} className="inline-flex items-center gap-2 text-sm font-bold text-slate-700"><ArrowRight className="h-4 w-4 rotate-180" /> Back to {guide.hubName}</Link><Link href="/crisis-support" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: guide.accent }}>All Community crisis guides <ArrowRight className="h-4 w-4" /></Link></div>
    </div>
  </PageLayout>;
}
