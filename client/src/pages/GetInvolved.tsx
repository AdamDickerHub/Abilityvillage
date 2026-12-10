import UnetworksCta from "@/components/UnetworksCta";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Building2, HeartHandshake, ShoppingBag, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const participationPaths = [
  {
    title: "Contribute knowledge",
    description: "Share a resource, topic idea, or lived-experience perspective that could make Ability Village more useful. The team reviews submissions before publishing anything.",
    action: "Share an idea",
    href: "/feature-requests",
    icon: BookOpen,
  },
  {
    title: "Share your story",
    description: "Write, record or upload your own experience. Review it before sending it privately; separate permission is required before any public use.",
    action: "Open the story studio",
    href: "/share-your-story",
    icon: Users,
  },
  {
    title: "Partner with us",
    description: "Organizations, professionals, and community groups can contact Ability Village about a practical collaboration or local resource connection.",
    action: "Contact the partnership team",
    href: "/contact",
    icon: Building2,
  },
  {
    title: "Support access",
    description: "Explore current support options that help keep free resources and practical tools available. Support is optional and never changes access to free information.",
    action: "Explore support options",
    href: "/give",
    icon: HeartHandshake,
  },
] as const;

export default function GetInvolvedPage() {
  return (
    <>
      <SEO title="Get Involved | Ability Village" description="Volunteer, contribute knowledge, partner with Ability Village, or explore optional ways to support free access." url="/get-involved" />
      <div className="flex min-h-screen flex-col bg-slate-50">
        <Header />
        <main className="flex-1 pt-[88px]">
          <section className="bg-slate-950 py-12 text-white md:py-16"><div className="container max-w-5xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-200">Get Involved</p><h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>Help make practical support easier to find and use.</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">Choose a contribution path that fits your time, knowledge, or organization. We keep every pathway clear about what happens next.</p></div></section>

          <div className="container max-w-6xl py-10 md:py-14">
            <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4" aria-label="Ways to get involved">{participationPaths.map(({ title, description, action, href, icon: Icon }) => <article key={title} className="flex min-h-72 flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"><Icon className="h-8 w-8 text-teal-700" /><h2 className="mt-5 text-2xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2><p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{description}</p><Link href={href} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950">{action} <ArrowRight className="h-4 w-4" /></Link></article>)}</section>

            <UnetworksCta className="mt-10" />
            <section className="mt-10 grid gap-6 rounded-3xl border border-teal-100 bg-teal-50 p-6 md:grid-cols-[1.1fr_0.9fr] md:p-8"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Volunteer</p><h2 className="mt-2 text-3xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>Volunteer with Ability Village</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-700">Applications are private. The team reviews each application before following up, so applying does not guarantee a role or placement.</p><Link href="/volunteers#volunteer-application" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-800"><Users className="h-4 w-4" /> Apply to volunteer</Link></div><aside className="rounded-2xl border border-teal-100 bg-white p-5"><ShoppingBag className="h-7 w-7 text-teal-700" /><h3 className="mt-4 text-xl font-bold text-slate-950">Optional merchandise support</h3><p className="mt-2 text-sm leading-6 text-slate-600">If you choose to shop, review the current store page for product, contribution, shipping, and return details before ordering.</p><Link href="/shop" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline decoration-teal-300 underline-offset-4">Browse merchandise <ArrowRight className="h-4 w-4" /></Link></aside></section>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
