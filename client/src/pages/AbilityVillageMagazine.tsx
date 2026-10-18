import { Link } from "wouter";
import { ArrowRight, BookOpen, Headphones, Mail, Newspaper, UsersRound } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsletterSignup from "@/components/NewsletterSignup";
import SEO from "@/components/SEO";

const MAGAZINE_COVER = "/manus-storage/magazine-concept-reference_0ee1dfa6.png";

const currentPaths = [
  { title: "Articles & Stories", description: "Read current guides, perspectives, and practical updates by topic.", href: "/blog", icon: Newspaper },
  { title: "Podcasts & Media", description: "Listen to published shows and explore accessible hub media at your own pace.", href: "/podcasts", icon: Headphones },
  { title: "Resources & Tools", description: "Open practical guides, tools, and printables connected to everyday questions.", href: "/resources", icon: BookOpen },
] as const;

export default function AbilityVillageMagazine() {
  return (
    <>
      <SEO title="Ability Village Magazine" description="Read Ability Village stories, explore practical resources, and receive updates about new community content." url="/magazine" keywords="Ability Village Magazine, disability community stories, disability resources" breadcrumbs={[{ name: "Ability Village Magazine", url: "https://abilityvillage.com/magazine" }]} />
      <Header />
      <main className="min-h-screen bg-[#f8f7f2] pt-[88px] text-slate-900">
        <section className="border-b border-slate-700 bg-[linear-gradient(135deg,#06264b_0%,#083b59_56%,#0a665d_100%)]">
          <div className="container grid items-center gap-10 py-12 md:grid-cols-[0.86fr_1.14fr] md:py-16 lg:py-20">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-amber-100"><Newspaper className="h-3.5 w-3.5" /> Ability Village Magazine</p>
              <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.03] text-white sm:text-5xl lg:text-6xl">Stories that lead to practical next steps.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-100">Explore helpful ideas, community perspectives, and free Ability Village resources without leaving the support platform behind.</p>
              <div className="mt-8 flex flex-wrap gap-3"><Link href="/blog" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-900 transition-transform hover:-translate-y-0.5 hover:bg-teal-50"><Newspaper className="h-4 w-4" /> Read articles</Link><Link href="/resources" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/35 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10">Explore free resources <ArrowRight className="h-4 w-4" /></Link></div>
            </div>
            <figure className="overflow-hidden rounded-3xl border border-white/25 bg-white/10 p-2 shadow-2xl"><img data-testid="magazine-cover-artwork" src={MAGAZINE_COVER} alt="Ability Village Magazine cover artwork showing people with disabilities and community support" className="aspect-[3/2] w-full rounded-[1.3rem] object-cover" /><figcaption className="sr-only">Ability Village Magazine cover artwork.</figcaption></figure>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="container max-w-6xl"><div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Explore now</p><h2 className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">Choose the kind of content that helps today.</h2><p className="mt-4 text-base leading-7 text-slate-600">Every path below leads to live Ability Village content. No subscription is required to use the free website resources.</p></div><div className="mt-9 grid gap-5 md:grid-cols-3">{currentPaths.map(({ title, description, href, icon: Icon }) => <Link key={href} href={href} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"><Icon className="h-8 w-8 text-teal-700" /><h3 className="mt-5 text-xl font-bold text-slate-950 group-hover:text-teal-800">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4">Open {title.toLowerCase()} <ArrowRight className="h-4 w-4" /></span></Link>)}</div></div>
        </section>

        <section className="border-y border-slate-200 bg-white py-14 md:py-16"><div className="container grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Community content</p><h2 className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">Share a resource, perspective, or partnership idea.</h2><p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">Ability Village welcomes thoughtful ideas that can help people find and use support more easily. Contact the team to share an idea or ask about a partnership.</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-800"><Mail className="h-4 w-4" /> Contact Ability Village</Link></div><aside className="rounded-3xl bg-slate-950 p-6 text-white shadow-xl sm:p-8"><UsersRound className="h-9 w-9 text-amber-200" /><h2 className="mt-5 font-serif text-2xl font-bold">Stay connected</h2><p className="mt-2 text-sm leading-6 text-slate-300">Receive occasional updates about new resources, stories, and community content.</p><div id="updates" className="mt-5"><NewsletterSignup variant="inline" className="bg-white/5" /></div></aside></div></section>
      </main>
      <Footer />
    </>
  );
}
