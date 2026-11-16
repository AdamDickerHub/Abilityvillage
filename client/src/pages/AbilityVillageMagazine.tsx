import { Link } from "wouter";
import { ArrowRight, BookOpen, Headphones, HeartHandshake, Mail, Newspaper, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsletterSignup from "@/components/NewsletterSignup";
import SEO from "@/components/SEO";
import { MAGAZINE_COVER, MAGAZINE_PREVIEW_DESCRIPTION, MAGAZINE_COVER_ALT, MAGAZINE_COVER_WIDTH, MAGAZINE_COVER_HEIGHT } from "@shared/magazinePreview";

const currentPaths = [
  { title: "Articles & Stories", description: "Read current guides, perspectives, and practical updates by topic.", href: "/blog", icon: Newspaper },
  { title: "Podcasts & Media", description: "Listen to published shows and explore accessible hub media at your own pace.", href: "/podcasts", icon: Headphones },
  { title: "Resources & Tools", description: "Open practical guides, tools, and printables connected to everyday questions.", href: "/resources", icon: BookOpen },
] as const;

const issueOneFeatures = [
  {
    title: "Santa’s Corner",
    detail: "A warm holiday feature for selected letters, artwork, and family-approved stories that welcome many ways of communicating.",
    note: "Guardian-led and carefully reviewed.",
  },
  {
    title: "Across the Miles",
    detail: "A curated collection of holiday greetings that celebrates connection across service, distance, and community.",
    note: "A public editorial feature, not private message delivery.",
    href: "/magazine/across-the-miles",
  },
  {
    title: "Still Here: Veteran Voices",
    detail: "Thoughtful Veteran perspectives on civilian life, disability, purpose, relationships, and belonging.",
    note: "Reviewed stories, shaped with the contributor.",
  },
  {
    title: "Heroes Among Us",
    detail: "Community recognition for people whose everyday support, creativity, and advocacy make a difference.",
    note: "Published only with direct permission.",
  },
  {
    title: "We Remember",
    detail: "A brief, family-authorized space that honors a person’s life, relationships, and contribution.",
    note: "Handled with care and editorial review.",
  },
  {
    title: "Hope & Help",
    detail: "A separate prevention and support resource panel with clear ways to reach help when it is needed.",
    note: "Resources first; never a personal-story request.",
  },
] as const;

const issueSafeguards = [
  "Child-related material is considered only with verified guardian permission.",
  "Active-duty information receives an operational-safety review before publication.",
  "Remembrance and prevention content is handled with care, context, and support information.",
  "Every selected feature is reviewed before it is scheduled or published.",
] as const;

export default function AbilityVillageMagazine() {
  return (
    <>
      <SEO title="Ability Village Magazine" description={MAGAZINE_PREVIEW_DESCRIPTION} image={MAGAZINE_COVER} imageAlt={MAGAZINE_COVER_ALT} imageWidth={MAGAZINE_COVER_WIDTH} imageHeight={MAGAZINE_COVER_HEIGHT} url="/magazine" keywords="Ability Village Magazine, disability community stories, disability resources, A Season of Belonging" breadcrumbs={[{ name: "Ability Village Magazine", url: "https://abilityvillage.com/magazine" }]} />
      <Header />
      <main className="min-h-screen bg-[#f8f7f2] pt-[88px] text-slate-900">
        <section className="border-b border-slate-700 bg-[linear-gradient(135deg,#06264b_0%,#083b59_56%,#0a665d_100%)]">
          <div className="container grid items-center gap-10 py-12 md:grid-cols-[0.86fr_1.14fr] md:py-16 lg:py-20">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-amber-100"><Newspaper className="h-3.5 w-3.5" /> Ability Village Magazine</p>
              <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.03] text-white sm:text-5xl lg:text-6xl">Stories that lead to practical next steps.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-100">Explore helpful ideas, community perspectives, and free Ability Village resources without leaving the support platform behind.</p>
              <div className="mt-8 flex flex-wrap gap-3"><a href="#issue-one" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-900 transition-transform hover:-translate-y-0.5 hover:bg-teal-50"><Sparkles className="h-4 w-4" /> See what’s coming</a><Link href="/blog" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/35 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10">Read articles <ArrowRight className="h-4 w-4" /></Link></div>
            </div>
            <figure className="mx-auto w-full max-w-md rounded-3xl border border-white/25 bg-white/10 p-2 shadow-2xl"><a href={MAGAZINE_COVER} target="_blank" rel="noreferrer" aria-label="Open the founding issue cover preview at full size" className="block rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-200"><img data-testid="magazine-cover-artwork" src={MAGAZINE_COVER} alt={MAGAZINE_COVER_ALT} width={MAGAZINE_COVER_WIDTH} height={MAGAZINE_COVER_HEIGHT} className="aspect-[3/4] h-auto w-full rounded-2xl object-contain" /></a><figcaption className="px-3 pb-2 pt-3 text-base leading-6 text-slate-100">Founding issue preview · Nov/Dec 2026 · <span className="font-semibold">A Season of Belonging</span></figcaption></figure>
          </div>
        </section>

        <section id="issue-one" aria-labelledby="issue-one-heading" className="scroll-mt-28 border-b border-amber-100 bg-[#fffaf0] py-14 md:py-20">
          <div className="container max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
              <div className="lg:pt-2">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-teal-800"><Sparkles className="h-4 w-4" /> Founding issue</p>
                <h2 id="issue-one-heading" className="mt-4 font-serif text-4xl font-bold leading-tight text-slate-950">A Season of Belonging</h2>
                <p className="mt-4 text-lg leading-8 text-slate-700">Our first Magazine issue is being developed around connection, access, gratitude, and the many ways people find community during the holiday season.</p>
                <div className="mt-7 border-l-4 border-amber-500 bg-white/80 px-5 py-4 text-sm leading-6 text-slate-700"><p className="font-bold text-slate-950">Planning in progress</p><p className="mt-1">We are not accepting public Magazine submissions yet. Selected material will be considered through a carefully moderated editorial process.</p></div>
                <a href="#updates" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4">Get Magazine updates <ArrowRight className="h-4 w-4" /></a>
              </div>
              <ol className="relative space-y-0 border-l border-amber-300 pl-7 sm:pl-9">
                {issueOneFeatures.map((feature, index) => <li key={feature.title} className="relative py-5 first:pt-0 last:pb-0"><span aria-hidden="true" className="absolute -left-[2.05rem] top-5 flex h-5 w-5 items-center justify-center rounded-full border-4 border-[#fffaf0] bg-teal-700 text-[0.6rem] font-bold text-white sm:-left-[2.55rem] first:top-0">{index + 1}</span><h3 className="font-serif text-2xl font-bold text-slate-950">{feature.title}</h3><p className="mt-2 max-w-2xl leading-7 text-slate-700">{feature.detail}</p><p className="mt-2 text-sm font-semibold text-teal-800">{feature.note}</p>{"href" in feature && <Link href={feature.href} className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-teal-200 bg-white px-3 py-2 text-sm font-bold text-teal-800 transition-colors hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2">Explore Across the Miles <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}</li>)}
              </ol>
            </div>
          </div>
        </section>

        <section aria-labelledby="issue-safeguards-heading" className="bg-slate-950 py-12 text-white md:py-16">
          <div className="container max-w-6xl"><div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start"><div><ShieldCheck className="h-9 w-9 text-amber-200" /><h2 id="issue-safeguards-heading" className="mt-4 font-serif text-3xl font-bold">Published with care.</h2><p className="mt-3 max-w-md text-sm leading-6 text-slate-300">The Magazine is not an open social feed. These safeguards help keep the founding issue respectful, accurate, and practical.</p></div><ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">{issueSafeguards.map(safeguard => <li key={safeguard} className="flex gap-3 text-sm leading-6 text-slate-100"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-200" />{safeguard}</li>)}</ul></div><div className="mt-8 border-t border-white/15 pt-6 text-sm text-slate-300"><span className="font-semibold text-white">Need immediate support?</span> Magazine content is not crisis support. <Link href="/crisis-support" className="font-bold text-teal-200 underline underline-offset-4">Open crisis and safety resources</Link>.</div></div>
        </section>

        <section className="py-14 md:py-20">
          <div className="container max-w-6xl"><div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Explore now</p><h2 className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">Choose the kind of content that helps today.</h2><p className="mt-4 text-base leading-7 text-slate-600">Every path below leads to live Ability Village content. No subscription is required to use the free website resources.</p></div><div className="mt-9 grid gap-5 md:grid-cols-3">{currentPaths.map(({ title, description, href, icon: Icon }) => <Link key={href} href={href} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"><Icon className="h-8 w-8 text-teal-700" /><h3 className="mt-5 text-xl font-bold text-slate-950 group-hover:text-teal-800">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4">Open {title.toLowerCase()} <ArrowRight className="h-4 w-4" /></span></Link>)}</div></div>
        </section>

        <section className="border-y border-slate-200 bg-white py-14 md:py-16"><div className="container grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-800">Community content</p><h2 className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">Share a resource, perspective, or partnership idea.</h2><p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">Ability Village welcomes thoughtful ideas that can help people find and use support more easily. Contact the team to share an idea or ask about a partnership.</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-800"><HeartHandshake className="h-4 w-4" /> Contact Ability Village</Link></div><aside className="rounded-3xl bg-slate-950 p-6 text-white shadow-xl sm:p-8"><UsersRound className="h-9 w-9 text-amber-200" /><h2 className="mt-5 font-serif text-2xl font-bold">Stay connected</h2><p className="mt-2 text-sm leading-6 text-slate-300">Receive occasional updates about new resources, stories, and Magazine content.</p><div id="updates" className="mt-5"><NewsletterSignup variant="inline" className="bg-white/5" /></div></aside></div></section>
      </main>
      <Footer />
    </>
  );
}
