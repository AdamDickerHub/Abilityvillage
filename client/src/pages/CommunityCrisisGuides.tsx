import { Link } from "wouter";
import { AlertTriangle, ArrowRight, HeartHandshake, ShieldAlert } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import SEO from "@/components/SEO";
import { HUB_CRISIS_GUIDES } from "@/data/hubCrisisGuides";

export default function CommunityCrisisGuides() {
  return <>
    <SEO title="Crisis and Safety Support | Ability Village" description="Immediate crisis support actions and hub-specific safety-planning guides for families, caregivers, self-advocates, and disability communities." url="/crisis-support" />
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-[88px]" id="main-content">
        <section className="border-b-4 border-red-800 bg-red-50" aria-labelledby="crisis-support-heading" role="alert">
          <div className="container py-6 sm:py-8">
            <div className="flex max-w-4xl gap-4">
              <ShieldAlert className="mt-1 h-8 w-8 shrink-0 text-red-800" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-red-900">Immediate safety support</p>
                <h1 id="crisis-support-heading" className="mt-1 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>If there is immediate danger, call emergency services now.</h1>
                <p className="av-strong-surface-copy mt-3 max-w-3xl text-slate-800">In the United States and Canada, call 911. In the United Kingdom, call 999. In Europe, call 112. For emotional crisis support in the United States, call or text 988. Ability Village is not a crisis service.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href="tel:911" className="rounded-xl bg-red-800 px-5 py-3 text-base font-bold text-white outline-none transition-colors hover:bg-red-950 focus-visible:ring-4 focus-visible:ring-red-800/30 focus-visible:ring-offset-2">Call 911</a>
                  <a href="tel:988" className="rounded-xl border-2 border-red-800 bg-white px-5 py-3 text-base font-bold text-red-950 outline-none transition-colors hover:bg-red-100 focus-visible:ring-4 focus-visible:ring-red-800/30 focus-visible:ring-offset-2">Call or text 988</a>
                  <a href="sms:741741?body=HOME" className="rounded-xl border-2 border-slate-800 bg-white px-5 py-3 text-base font-bold text-slate-950 outline-none transition-colors hover:bg-slate-100 focus-visible:ring-4 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2">Text HOME to 741741</a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="container py-10 sm:py-12">
          <section aria-labelledby="crisis-guides-heading"><div className="flex items-start gap-3"><HeartHandshake className="mt-1 h-7 w-7 shrink-0 text-teal-800" aria-hidden="true" /><div><p className="text-sm font-bold uppercase tracking-[0.14em] text-teal-800">Choose a situation-specific guide</p><h2 id="crisis-guides-heading" className="mt-1 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Crisis guidance that fits the situation</h2><p className="mt-2 max-w-3xl text-base leading-7 text-slate-700">Each guide offers warning signs, immediate actions, follow-up ideas, tailored support routes, a browser-only plan worksheet, and a printable emergency plan.</p></div></div><div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{HUB_CRISIS_GUIDES.map(guide => <Link key={guide.slug} href={`/${guide.slug}/crisis-support#crisis-guide`} className="group rounded-2xl border-2 border-slate-300 bg-white p-5 shadow-sm outline-none transition-colors hover:border-slate-700 hover:bg-slate-50 focus-visible:ring-4 focus-visible:ring-slate-900/30"><span className="inline-flex rounded-full border border-slate-800 bg-slate-900 px-2.5 py-1 text-sm font-bold text-white">{guide.hubName}</span><h3 className="mt-3 text-xl font-bold text-slate-950">Crisis Support & Safety Plan</h3><p className="mt-2 text-base leading-7 text-slate-700">{guide.description}</p><span className="mt-4 inline-flex items-center gap-2 text-base font-bold text-slate-950 underline underline-offset-4">Open guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></Link>)}</div></section>
          <p className="mt-10 flex gap-3 border-l-4 border-amber-600 bg-amber-50 p-5 text-sm leading-6 text-slate-800"><AlertTriangle className="h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />Support options and availability vary by location. Contact the listed organization or your local emergency service to confirm current assistance.</p>
        </div>
      </main>
      <Footer />
      <BackToTop accentColor="oklch(0.577 0.245 27.325)" />
    </div>
  </>;
}
