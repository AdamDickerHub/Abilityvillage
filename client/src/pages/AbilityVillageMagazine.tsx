import { Link } from "wouter";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  FileText,
  HeartHandshake,
  Layers3,
  Mail,
  Newspaper,
  Search,
  UsersRound,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HubVisualMark from "@/components/HubVisualMark";
import NewsletterSignup from "@/components/NewsletterSignup";
import SEO from "@/components/SEO";
import { getHubMagazineVisual } from "@/data/hubMagazineVisuals";
import { HUB_ARCHITECTURE } from "@shared/hubArchitecture";

const NAVY = "#06264b";
const MAGAZINE_COVER = "/manus-storage/magazine-concept-reference_0ee1dfa6.png";

export default function AbilityVillageMagazine() {
  return (
    <>
      <SEO
        title="Ability Village Magazine — November 2026 Preview"
        description="A preview of the planned Ability Village Magazine, launching in November 2026. Explore existing Support Hubs and sign up for confirmed launch updates."
        url="/magazine"
        keywords="Ability Village Magazine, disability community magazine, family advocacy magazine, disability resources"
        breadcrumbs={[{ name: "Ability Village Magazine", url: "https://abilityvillage.com/magazine" }]}
      />
      <Header />
      <main className="min-h-screen bg-[#f8f7f2] pt-[88px] text-slate-900">
        <section className="relative overflow-hidden border-b border-slate-700" style={{ background: `radial-gradient(circle at 84% 12%, rgba(34, 164, 130, 0.38), transparent 23rem), linear-gradient(135deg, ${NAVY} 0%, #083b59 56%, #0a665d 100%)` }}>
          <div className="container grid items-center gap-10 py-12 md:grid-cols-[0.86fr_1.14fr] md:py-16 lg:py-20">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-amber-100 backdrop-blur-sm">
                <CalendarDays className="h-3.5 w-3.5" /> Planned for November 2026
              </div>
              <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.03] text-white sm:text-5xl lg:text-6xl">The Ability Village <span className="text-amber-200">Magazine</span></h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-100">Stories, practical resources, and community voices—built to complement the free Ability Village support platform and lead people back to helpful next steps.</p>
              <p className="mt-4 max-w-xl text-sm leading-6 text-teal-100">The cover and hub artwork introduce the magazine direction. Confirmed publication details will be shared as launch plans are finalized.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#hub-preview" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-900 transition-transform hover:-translate-y-0.5 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950"><Layers3 className="h-4 w-4" /> Explore our hubs</Link>
                <Link href="/contact?type=media" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/35 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950"><HeartHandshake className="h-4 w-4" /> Share feedback or partner</Link>
              </div>
            </div>
            <figure className="relative overflow-hidden rounded-3xl border border-white/25 bg-white/10 p-2 shadow-2xl backdrop-blur-sm">
              <img data-testid="magazine-cover-artwork" src={MAGAZINE_COVER} alt="Ability Village The Magazine concept cover showing disability community members together and a Veterans Hub supporter badge." className="aspect-[3/2] w-full rounded-[1.3rem] object-cover" />
              <figcaption className="sr-only">Ability Village Magazine concept cover.</figcaption>
            </figure>
          </div>
        </section>

        <section id="hub-preview" className="scroll-mt-28 py-14 md:py-20">
          <div className="container">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Explore our hubs</p>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">The Magazine begins with the Resource Hubs people already use.</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">Every hub keeps its current public URL, guides, tools, and safety pathways. Magazine stories can introduce a topic, then guide readers back to the appropriate hub for practical support.</p>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HUB_ARCHITECTURE.map((hub) => {
                const visual = getHubMagazineVisual(hub.id);
                return (
                  <Link key={hub.id} href={hub.rootPath} className="group flex min-h-[11.5rem] flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">
                    <HubVisualMark hubId={hub.id} size="md" />
                    <h3 className="mt-4 text-lg font-bold leading-snug text-slate-950 group-hover:text-teal-800">{hub.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{visual.magazineLabel !== hub.title ? visual.magazineLabel : hub.description}</p>
                    <span className="mt-auto pt-4 text-sm font-bold text-teal-800 underline decoration-teal-200 underline-offset-4">Open hub <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white py-14 md:py-20">
          <div className="container grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div>
              <Newspaper className="h-10 w-10 text-teal-700" />
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Magazine direction</p>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">Real people. Practical solutions. Stronger communities.</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">The planned editorial experience will make it easier to discover helpful ideas, understand a topic in context, and continue into the corresponding Ability Village Resource Hub.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["Stories with a next step", "Each feature should point readers toward a relevant hub, guide, directory search, or practical tool."],
                ["One connected platform", "The Magazine complements existing free resources rather than creating another disconnected place to search."],
                ["Community-centered", "The direction centers families, self-advocates, caregivers, Veterans, professionals, and community partners."],
              ].map(([title, copy]) => <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5"><h3 className="font-bold text-slate-950">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p></article>)}
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="container grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Building toward launch</p>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">The publication is being shaped around what the community can use.</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">The November 2026 launch window gives Ability Village time to shape the editorial process, publication format, and the right way for community voices to participate.</p>
              <Link href="/contact?type=media" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-teal-800"><Mail className="h-4 w-4" /> Connect with the Magazine team</Link>
            </div>
            <aside className="rounded-3xl bg-slate-950 p-6 text-white shadow-xl sm:p-8">
              <FileText className="h-9 w-9 text-amber-200" />
              <h2 className="mt-5 font-serif text-3xl font-bold">What comes next</h2>
              <ol className="mt-6 space-y-5">
                {[
                  ["1", "Editorial plan", "Set the publication’s format, feature themes, source standards, and correction process."],
                  ["2", "Community participation", "Invite stories and contributions with the right consent and release process."],
                  ["3", "Launch details", "Share confirmed timing and access details as those plans are ready."],
                ].map(([number, title, copy]) => <li key={number} className="flex gap-4"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-200 text-xs font-black text-slate-950">{number}</span><div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-300">{copy}</p></div></li>)}
              </ol>
            </aside>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-[#edf7f4] py-14 md:py-20">
          <div className="container grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-700 text-white"><UsersRound className="h-6 w-6" /></div>
              <h2 className="mt-5 font-serif text-3xl font-bold text-slate-950">Receive Ability Village updates.</h2>
              <p className="mt-3 max-w-lg text-base leading-7 text-slate-600">Join the existing newsletter for new resources, community updates, and confirmed Magazine news as plans come together.</p>
              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-teal-900"><Search className="h-4 w-4" /> Free Resource Hubs stay available to everyone.</div>
            </div>
            <NewsletterSignup variant="inline" className="bg-white shadow-sm" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
