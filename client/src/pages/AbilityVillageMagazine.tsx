import { Link } from "wouter";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  FileText,
  HeartHandshake,
  ImageIcon,
  Layers3,
  Mail,
  Newspaper,
  Search,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HubVisualMark from "@/components/HubVisualMark";
import NewsletterSignup from "@/components/NewsletterSignup";
import SEO from "@/components/SEO";
import { getHubMagazineVisual, MAGAZINE_COLLECTIONS } from "@/data/hubMagazineVisuals";
import { HUB_ARCHITECTURE, HUB_ARCHITECTURE_BY_ID } from "@shared/hubArchitecture";

const NAVY = "#06264b";
const TEAL = "#0f766e";
const GOLD = "#b7791f";

function ReviewArtworkCard({ hubId }: { hubId: string }) {
  const visual = getHubMagazineVisual(hubId);
  const hub = HUB_ARCHITECTURE_BY_ID.get(hubId);
  if (!hub || !visual.supporterArtwork) return null;

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <img src={visual.supporterArtwork.src} alt={visual.supporterArtwork.alt} className="aspect-square w-full object-cover" loading="lazy" />
      <div className="p-5">
        <div className="flex items-center gap-2">
          <HubVisualMark hubId={hub.id} size="sm" />
          <p className="text-sm font-bold text-slate-950">{hub.title}</p>
        </div>
        <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-amber-800">Submitted supporter artwork — review required</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">This concept is held as campaign artwork for review. It is not an official program mark, certification, provider qualification, or endorsement.</p>
        <Link href={hub.rootPath} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950">
          Open the existing hub <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export default function AbilityVillageMagazine() {
  const reviewArtworkHubs = HUB_ARCHITECTURE.filter((hub) => Boolean(getHubMagazineVisual(hub.id).supporterArtwork));

  return (
    <>
      <SEO
        title="Ability Village Magazine — November 2026 Preview"
        description="A reviewable preview of the planned Ability Village Magazine, launching in November 2026. Explore the existing Support Hubs, proposed editorial themes, and ways to share feedback."
        url="/magazine"
        keywords="Ability Village Magazine, disability community magazine, family advocacy magazine, disability resources"
        breadcrumbs={[{ name: "Ability Village Magazine", url: "https://abilityvillage.com/magazine" }]}
      />
      <Header />
      <main className="min-h-screen bg-[#f8f7f2] pt-[88px] text-slate-900">
        <section className="relative overflow-hidden border-b border-slate-700" style={{ background: `radial-gradient(circle at 84% 12%, rgba(34, 164, 130, 0.38), transparent 23rem), linear-gradient(135deg, ${NAVY} 0%, #083b59 56%, #0a665d 100%)` }}>
          <div className="container grid gap-10 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-20 lg:py-24">
            <div className="relative z-10 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-amber-100 backdrop-blur-sm">
                <CalendarDays className="h-3.5 w-3.5" /> Planned for November 2026
              </div>
              <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.03] text-white sm:text-5xl lg:text-6xl">The Ability Village <span className="text-amber-200">Magazine</span></h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">A reviewable editorial preview for stories, practical resources, and community voices—built to complement the free Ability Village resource platform, not replace it.</p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-teal-100">This preview does not offer checkout, pricing, subscriptions, named contributors, or a confirmed issue lineup. Those details will appear only after editorial, governance, and launch decisions are approved.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#hub-preview" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-900 transition-transform hover:-translate-y-0.5 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950"><Layers3 className="h-4 w-4" /> Explore our hubs</Link>
                <Link href="/contact?type=media" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/35 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-950"><HeartHandshake className="h-4 w-4" /> Share feedback or partner</Link>
              </div>
            </div>
            <aside className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-6 text-white shadow-2xl backdrop-blur-sm md:p-7">
              <Newspaper className="absolute right-5 top-5 h-24 w-24 text-white/10" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-100">Preview scope</p>
              <h2 className="mt-2 max-w-xs font-serif text-2xl font-bold leading-tight">A companion editorial space, grounded in the support people use today.</h2>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-100">
                {[
                  "All 16 existing Resource Hubs remain distinct and linked.",
                  "Submitted supporter artwork is shown only as reviewable concept material.",
                  "Proposed feature themes point back to existing resources instead of inventing new programs.",
                ].map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />{item}</li>)}
              </ul>
              <div className="mt-6 border-t border-white/15 pt-5">
                <Link href="/hubs" className="inline-flex items-center gap-2 text-sm font-bold text-white underline decoration-teal-200 underline-offset-4 hover:text-amber-100">Browse the current Support Hubs <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </aside>
          </div>
        </section>

        <section id="hub-preview" className="scroll-mt-28 py-14 md:py-20">
          <div className="container">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Explore our hubs</p>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">One clear directory for every existing Ability Village Resource Hub.</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">The magazine preview changes presentation—not the structure people rely on. Each link leads to its current, public hub and keeps its existing URL, content ownership, and safety boundaries intact.</p>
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
          <div className="container">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Artwork & naming review</p>
                <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">Submitted supporter artwork is visible for review, never treated as approval.</h2>
                <p className="mt-4 text-base leading-7 text-slate-600">The supplied badge-style images may inform hub introductions or magazine features after approval. On small navigation controls, Ability Village uses simple, readable marks instead of full badges.</p>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-950"><ShieldCheck className="h-5 w-5" /> Review required before campaign use</div>
            </div>
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {reviewArtworkHubs.map((hub) => <ReviewArtworkCard key={hub.id} hubId={hub.id} />)}
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="container grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Proposed editorial collections</p>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">Cross-hub themes without new promises or duplicate platforms.</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">These are design directions for future magazine coverage. They do not create new clinical services, legal guidance, benefit programs, or separate Resource Hubs.</p>
              <div className="mt-8 space-y-5">
                {MAGAZINE_COLLECTIONS.map((collection) => (
                  <article key={collection.id} className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm sm:grid-cols-[10rem_1fr]">
                    <img src={collection.src} alt={collection.alt} className="h-full min-h-52 w-full object-cover" loading="lazy" />
                    <div className="p-5 sm:p-6">
                      <p className="text-xs font-bold uppercase tracking-[0.13em] text-amber-800">{collection.eyebrow}</p>
                      <h3 className="mt-2 text-xl font-bold text-slate-950">{collection.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{collection.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {collection.hubIds.map((hubId) => {
                          const hub = HUB_ARCHITECTURE_BY_ID.get(hubId);
                          return hub ? <Link key={hubId} href={hub.rootPath} className="rounded-full border border-teal-100 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-900 transition-colors hover:bg-teal-100">{hub.title}</Link> : null;
                        })}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <aside className="rounded-3xl bg-slate-950 p-6 text-white shadow-xl sm:p-8">
              <FileText className="h-9 w-9 text-amber-200" />
              <h2 className="mt-5 font-serif text-3xl font-bold">What needs review before launch</h2>
              <ol className="mt-6 space-y-5">
                {[
                  ["1", "Editorial charter", "Define the publication’s scope, source and lived-experience review, and corrections path."],
                  ["2", "Artwork & naming", "Approve how concept artwork, canonical hub labels, and supporter language can appear."],
                  ["3", "Contributors & consent", "Confirm any named voices, roles, profiles, photography, and release permissions before publishing."],
                  ["4", "Access & launch terms", "Set any future product, pricing, frequency, access, and fulfillment terms before promoting availability."],
                ].map(([number, title, copy]) => <li key={number} className="flex gap-4"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-200 text-xs font-black text-slate-950">{number}</span><div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-300">{copy}</p></div></li>)}
              </ol>
              <Link href="/contact?type=media" className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition-transform hover:-translate-y-0.5 hover:bg-amber-50"><Mail className="h-4 w-4" /> Start an editorial conversation</Link>
            </aside>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-[#edf7f4] py-14 md:py-20">
          <div className="container grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-700 text-white"><UsersRound className="h-6 w-6" /></div>
              <h2 className="mt-5 font-serif text-3xl font-bold text-slate-950">Receive launch updates—not a sales promise.</h2>
              <p className="mt-3 max-w-lg text-base leading-7 text-slate-600">Join the existing Ability Village newsletter for resource and community updates. We will share confirmed magazine news only after review and launch decisions are complete.</p>
              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-teal-900"><Search className="h-4 w-4" /> Free Resource Hubs stay available whether or not you subscribe.</div>
            </div>
            <NewsletterSignup variant="inline" className="bg-white shadow-sm" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
