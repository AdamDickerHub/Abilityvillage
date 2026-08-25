import { Link } from "wouter";
import { ArrowRight, ExternalLink, Heart, ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";

const SHIRTS = [
  {
    title: "See the Ability Shirt",
    image: "/manus-storage/ability-village-shirt_96a9549e.jpg",
    alt: "White Ability Village See the Ability shirt with inclusive community artwork",
    href: "https://polarmagicdesigns.com/products/ability-village-1?variant=48636421341425",
    colors: "White, Spearmint, Natural, Lavender, Cherry Blossom, and Ash",
    support: "Polar Magic Designs states that $2.00 from every shirt sold is donated to Ability Village.",
    message: "A wearable reminder that everyone deserves a place to belong.",
  },
  {
    title: "Kind Hearts. Helping Hands. Shirt",
    image: "/manus-storage/helpipedia-shirt_d7b63b8f.jpg",
    alt: "Pistachio Helpipedia Kind Hearts Helping Hands shirt with community artwork",
    href: "https://polarmagicdesigns.com/products/helpipedia-shirt3?variant=48619299406065",
    colors: "Pistachio, Olive Drab Green Heather, Lavender, Heather Purple, Aquatic Blue, and Aqua",
    support: "Polar Magic Designs states that $2.00 from every shirt sold is donated to HELPipedia.org.",
    message: "A celebration of kindness, compassion, opportunity, and community.",
  },
] as const;

export default function MerchandisePage() {
  return (
    <div className="min-h-screen bg-[oklch(0.985_0.012_85)] text-slate-900">
      <Header />
      <SEO
        title="Wear the Message — Ability Village Shirts"
        description="Find Ability Village and community-support shirts with direct purchase links through Polar Magic Designs."
        image="/manus-storage/ability-village-shop-preview_92b590c7.jpg"
        url="/shop"
        breadcrumbs={[{ name: "Resources", url: "/resources" }, { name: "Wear the Message", url: "/shop" }]}
      />
      <main className="pt-[88px]">
        <section className="relative overflow-hidden bg-[linear-gradient(130deg,oklch(0.22_0.06_240),oklch(0.42_0.13_192))] py-12 md:py-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-300/15 blur-3xl" aria-hidden="true" />
          <div className="container relative">
            <Breadcrumb variant="light" className="mb-6" items={[{ name: "Resources", href: "/resources" }, { name: "Wear the Message" }]} />
            <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-teal-100">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Support through merchandise
                </p>
                <h1 className="mt-5 max-w-3xl font-serif text-4xl font-bold leading-tight text-white md:text-6xl">Wear the message. Strengthen the village.</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">These shirts are available through Polar Magic Designs. Choose a message that matters to you, share it proudly, and support community-centered work.</p>
              </div>
              <aside className="border border-white/15 bg-white/10 p-5 text-sm leading-relaxed text-white/85 backdrop-blur-sm">
                <div className="flex items-start gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-orange-200" aria-hidden="true" /><p>Purchases are completed on Polar Magic Designs. Ability Village does not collect payment, size, shipping, or order information on this page.</p></div>
              </aside>
            </div>
          </div>
        </section>

        <section className="container py-12 md:py-16">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Community apparel</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900">Choose your shirt</h2>
            <p className="mt-3 text-slate-600">Both listings are $17.95 on the external store and offer sizes S–6XL. Review the store page for current availability, color selection, shipping, and return details.</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {SHIRTS.map((shirt, index) => (
              <article key={shirt.title} className="grid overflow-hidden border border-slate-200 bg-white md:grid-cols-[.95fr_1.05fr]">
                <div className={`relative min-h-[320px] ${index === 0 ? "bg-[oklch(0.96_0.03_190)]" : "bg-[oklch(0.96_0.035_115)]"}`}>
                  <img src={shirt.image} alt={shirt.alt} width={1200} height={1200} className="h-full w-full object-contain p-5" loading={index === 0 ? "eager" : "lazy"} />
                </div>
                <div className="flex min-h-[320px] flex-col p-6">
                  <div className="flex items-center gap-2 text-sm font-bold text-orange-700"><Heart className="h-4 w-4" aria-hidden="true" /> $17.95</div>
                  <h3 className="mt-4 font-serif text-3xl font-bold leading-tight text-slate-900">{shirt.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{shirt.message}</p>
                  <p className="mt-4 rounded-lg bg-teal-50 p-3 text-sm font-semibold leading-relaxed text-teal-950">{shirt.support}</p>
                  <p className="mt-4 text-xs leading-relaxed text-slate-500"><strong className="text-slate-700">Colors:</strong> {shirt.colors}<br /><strong className="text-slate-700">Sizes:</strong> S–6XL</p>
                  <a href={shirt.href} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center justify-center gap-2 bg-[oklch(0.48_0.12_192)] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[oklch(0.40_0.12_192)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
                    View shirt at Polar Magic Designs <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-6 border-y border-slate-200 py-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="font-serif text-2xl font-bold text-slate-900">Looking for practical resources too?</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Explore free guides, printable plans, hubs, and tools built to help families, caregivers, and self-advocates find their next step.</p>
            </div>
            <Link href="/resources" className="inline-flex items-center justify-center gap-2 border border-teal-700 px-5 py-3 text-sm font-bold text-teal-800 transition-colors hover:bg-teal-50">Explore free resources <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
