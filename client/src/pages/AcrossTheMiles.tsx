import { Link } from "wouter";
import {
  ArrowRight,
  CheckCircle2,
  FileLock2,
  Gift,
  Heart,
  Info,
  LockKeyhole,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const HERO_IMAGE = "/manus-storage/across-the-miles-holiday-hero_080cd43b.jpg";
const VETERANS_TRANSITIONS_BADGE = "/manus-storage/veterans-supporter-artwork_a6d865a5.png";

const contributionTypes = [
  "Holiday greeting or message",
  "Veteran or military-family story",
  "Child’s artwork through a parent or guardian",
  "Photograph, drawing, or creative work",
] as const;

const reviewSteps = [
  {
    number: "01",
    title: "Receive privately",
    detail: "A submission is assigned a reference number and is never shown as a public post or private message thread.",
  },
  {
    number: "02",
    title: "Check permission and safety",
    detail: "Editors confirm the right permission, and route child, active-duty, remembrance, or safety-sensitive material for the review it requires.",
  },
  {
    number: "03",
    title: "Review with care",
    detail: "An editor considers the material for respectful presentation, accuracy, context, and the contributor’s intended display name.",
  },
  {
    number: "04",
    title: "Ask before publishing",
    detail: "Nothing is published automatically. Publication requires the appropriate documented permission and a final editorial decision.",
  },
] as const;

export default function AcrossTheMiles() {
  return (
    <>
      <SEO
        title="Across the Miles | Holiday Messages of Gratitude"
        description="Across the Miles is an Ability Village Magazine holiday feature honoring connection among Veterans, service members, military families, children with guardian support, and community supporters."
        image={HERO_IMAGE}
        imageAlt="Snowy evergreen branches, warm lights, red ornaments, and a lantern for Across the Miles"
        imageWidth={2688}
        imageHeight={1152}
        url="/magazine/across-the-miles"
        keywords="Across the Miles, Veterans holiday messages, military family holiday stories, Ability Village Magazine"
        breadcrumbs={[
          { name: "Ability Village Magazine", url: "/magazine" },
          { name: "Across the Miles", url: "/magazine/across-the-miles" },
        ]}
      />
      <Header />
      <main className="min-h-screen bg-[#fbfaf7] pt-[88px] text-slate-900">
        <section className="relative isolate overflow-hidden border-b border-slate-800 bg-slate-950">
          <img
            src={HERO_IMAGE}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
            fetchPriority="high"
            decoding="async"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(3,19,36,0.98)_0%,rgba(3,19,36,0.90)_47%,rgba(3,19,36,0.50)_78%,rgba(3,19,36,0.22)_100%)]" />
          <div className="container grid min-h-[34rem] items-center gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_17rem] lg:py-20">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-amber-100/40 bg-slate-950/45 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-100 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Ability Village Magazine
              </p>
              <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-teal-100">A Season of Belonging · November–December</p>
              <h1 className="mt-3 font-serif text-5xl font-bold leading-[0.96] text-white sm:text-6xl lg:text-7xl">Across the Miles</h1>
              <p className="mt-3 font-serif text-2xl italic leading-tight text-amber-100 sm:text-3xl">Holiday Messages of Gratitude</p>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-100">A thoughtful holiday feature recognizing Veterans, service members, military families, children with guardian support, and community members who carry connection across distance.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#share-your-message" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#c91424] px-5 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#ad101d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"><Heart className="h-4 w-4" aria-hidden="true" /> Share Your Message</a>
                <Link href="/veterans" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/40 bg-slate-950/25 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">Explore the Veterans Resource Hub <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </div>
            <aside className="mx-auto w-full max-w-[13rem] rounded-full border-4 border-amber-100/80 bg-white/95 p-2 shadow-2xl lg:max-w-[15rem]">
              <img src={VETERANS_TRANSITIONS_BADGE} alt="Ability Village Veterans & Transitions Hub supporter badge" className="h-auto w-full rounded-full" />
            </aside>
          </div>
        </section>

        <section aria-labelledby="welcome-heading" className="border-b border-amber-100 bg-[#fffaf0] py-12 md:py-16">
          <div className="container grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-teal-800">A shared holiday project</p>
              <h2 id="welcome-heading" className="mt-3 max-w-3xl font-serif text-4xl font-bold leading-tight text-slate-950">Every message is a chance to remind someone: you are seen, valued, and not alone.</h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">Across the Miles is being prepared as a curated Magazine feature—not a public social feed or a private-message service. Selected greetings, stories, and artwork will be considered with care and only after the permissions and reviews they need.</p>
            </div>
            <aside className="rounded-2xl border border-teal-200 bg-white p-6 shadow-sm">
              <div className="flex gap-3"><Gift className="mt-0.5 h-6 w-6 shrink-0 text-teal-700" aria-hidden="true" /><div><h3 className="font-serif text-2xl font-bold text-slate-950">Who this is for</h3><p className="mt-2 text-base leading-7 text-slate-700">Veterans, active-duty service members, military families, parent or guardian-supported children, and community supporters.</p></div></div>
              <p className="mt-5 border-t border-slate-100 pt-4 text-sm leading-6 text-slate-600">If you are in immediate emotional crisis or concerned about someone’s safety, this project cannot provide urgent help. <Link href="/crisis-support" className="font-bold text-teal-800 underline decoration-teal-300 underline-offset-4">Open crisis and safety resources</Link>.</p>
            </aside>
          </div>
        </section>

        <section id="share-your-message" aria-labelledby="share-heading" className="scroll-mt-24 py-14 md:py-20">
          <div className="container max-w-6xl">
            <div className="grid gap-9 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] text-[#b20f20]"><Heart className="h-4 w-4" aria-hidden="true" /> Share Your Message</p>
                <h2 id="share-heading" className="mt-4 font-serif text-4xl font-bold leading-tight text-slate-950">A secure submission experience is being prepared.</h2>
                <p className="mt-5 text-lg leading-8 text-slate-700">This area is not open for messages or uploads yet. When a moderated participation process is ready, the public instructions will appear here.</p>
                <div className="mt-7 rounded-2xl border-l-4 border-amber-500 bg-amber-50 p-5 text-base leading-7 text-amber-950">
                  <div className="flex gap-3"><Info className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /><div><p className="font-bold">What to expect when it opens</p><p className="mt-1">The process will be private, reviewed by authorized editors, and designed to make clear what permission is needed before any material can be considered for publication.</p></div></div>
                </div>
              </div>

              <aside data-testid="across-the-miles-held-submissions" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg sm:p-7">
                <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div><p className="text-sm font-bold uppercase tracking-[0.14em] text-teal-800">Private submission preview</p><h3 className="mt-1 font-serif text-2xl font-bold text-slate-950">Your information</h3></div>
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-950"><LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" /> Not accepting submissions yet</span>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {["Private contact details", "Contributor category", "Story, greeting, or artwork description", "Clear review and publication permissions"].map((detail) => <div key={detail} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold leading-6 text-slate-700">{detail}</div>)}
                </div>
                <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center"><FileLock2 className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" /><p className="mt-2 text-sm font-bold text-slate-700">Planned private attachment process</p><p className="mt-1 text-sm leading-6 text-slate-600">When available, uploads will have defined review and privacy protections. No files can be selected or sent from this page today.</p></div>
                <p className="mt-5 rounded-xl bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600">This information-only preview does not collect a message, contact details, or attachments. A future submission will not guarantee publication.</p>
              </aside>
            </div>
          </div>
        </section>

        <section aria-labelledby="contributions-heading" className="border-y border-slate-200 bg-white py-14 md:py-20">
          <div className="container max-w-6xl">
            <div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.15em] text-teal-800">What the future form will welcome</p><h2 id="contributions-heading" className="mt-3 font-serif text-4xl font-bold text-slate-950">Small moments of connection, handled with care.</h2><p className="mt-4 text-lg leading-8 text-slate-700">Choose what is comfortable to share. You will be able to use a preferred display name, and editors may follow up privately only when they need to clarify permission or publication scope.</p></div>
            <ul className="mt-9 grid gap-4 sm:grid-cols-2">{contributionTypes.map((item) => <li key={item} className="flex gap-3 rounded-2xl border border-slate-200 bg-[#fffdf9] p-5 text-base font-semibold leading-7 text-slate-800"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />{item}</li>)}</ul>
          </div>
        </section>

        <section aria-labelledby="review-heading" className="bg-[#063243] py-14 text-white md:py-20">
          <div className="container max-w-6xl"><div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.15em] text-amber-200">Editorial review</p><h2 id="review-heading" className="mt-3 font-serif text-4xl font-bold">Every contribution follows a private, human review.</h2><p className="mt-4 text-lg leading-8 text-slate-100">Only authorized editorial team members can view submitted contact details and original material. A submission starts a review; it is never a promise to publish.</p></div><ol className="mt-10 grid gap-5 md:grid-cols-2">{reviewSteps.map((step) => <li key={step.number} className="rounded-2xl border border-white/15 bg-white/5 p-6"><p className="text-sm font-bold tracking-[0.15em] text-amber-200">{step.number}</p><h3 className="mt-3 font-serif text-2xl font-bold text-white">{step.title}</h3><p className="mt-3 text-base leading-7 text-slate-200">{step.detail}</p></li>)}</ol></div>
        </section>

        <section aria-labelledby="safety-heading" className="bg-[#f8f7f2] py-14 md:py-20">
          <div className="container grid max-w-6xl gap-8 lg:grid-cols-[.86fr_1.14fr] lg:items-start">
            <div><ShieldCheck className="h-10 w-10 text-teal-700" aria-hidden="true" /><h2 id="safety-heading" className="mt-4 font-serif text-4xl font-bold text-slate-950">A few important protections</h2><p className="mt-4 text-lg leading-8 text-slate-700">These guardrails help us honor people’s stories without asking them to disclose more than they want to share.</p></div>
            <ul className="space-y-4 text-base leading-7 text-slate-700"><li className="flex gap-3"><ShieldAlert className="mt-1 h-5 w-5 shrink-0 text-[#b20f20]" aria-hidden="true" /><span><strong className="text-slate-950">Active-duty OPSEC:</strong> Please do not include precise locations, units, mission details, deployment schedules, travel plans, or geotagged media. Editors will review active-duty material before it can move forward.</span></li><li className="flex gap-3"><UsersRound className="mt-1 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" /><span><strong className="text-slate-950">Children:</strong> A parent or legal guardian must submit and give the relevant review and publication permissions for a child’s material.</span></li><li className="flex gap-3"><Heart className="mt-1 h-5 w-5 shrink-0 text-[#b20f20]" aria-hidden="true" /><span><strong className="text-slate-950">Remembrance and crisis:</strong> We will not use this project to collect graphic loss or crisis narratives. For urgent emotional support, use <Link href="/crisis-support" className="font-bold text-teal-800 underline decoration-teal-300 underline-offset-4">Ability Village’s crisis and safety resources</Link>.</span></li></ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
