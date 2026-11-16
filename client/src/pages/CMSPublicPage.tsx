import { Link, useRoute } from "wouter";
import { ArrowRight, CheckCircle2, ChevronRight, FileQuestion, Loader2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { trpc } from "@/lib/trpc";
import { getPublicPageState, MissingPublicPage, parsePositivePublicId, TemporaryPublicPage } from "@/components/PublicPageStatus";

type SectionData = Record<string, unknown>;

function parseData(value: string): SectionData {
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed as SectionData : {};
  } catch {
    return {};
  }
}

function asText(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function asItems(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value) ? value.filter(item => item && typeof item === "object") as Record<string, unknown>[] : [];
}

export function CmsSection({ section }: { section: { sectionType: string; data: string } }) {
  const data = parseData(section.data);
  const heading = asText(data.heading, asText(data.title));
  const body = asText(data.body, asText(data.description));
  const image = asText(data.image, asText(data.imageUrl));
  const buttonText = asText(data.buttonText, asText(data.ctaLabel));
  const buttonUrl = asText(data.buttonUrl, asText(data.ctaUrl, "#"));
  const items = asItems(data.items);

  if (section.sectionType === "hero") return <section className="relative overflow-hidden bg-[oklch(0.22_0.06_240)] px-4 py-16 text-white md:py-24"><div className="absolute inset-0 opacity-20" style={image ? { backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined} /><div className="relative mx-auto max-w-4xl text-center"><p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-200">Ability Village Resource</p><h1 className="mt-4 font-serif text-4xl font-bold leading-tight md:text-6xl">{heading}</h1>{body && <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-200">{body}</p>}{buttonText && <Link href={buttonUrl} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[oklch(0.72_0.15_55)] px-5 py-3 font-semibold text-white">{buttonText}<ArrowRight className="h-4 w-4" /></Link>}</div></section>;

  if (section.sectionType === "image" || section.sectionType === "image_text") return <section className="bg-white px-4 py-12 md:py-16"><div className={`mx-auto grid max-w-6xl items-center gap-8 ${section.sectionType === "image_text" ? "md:grid-cols-2" : "max-w-4xl"}`}>{image && <img src={image} alt={asText(data.alt, heading)} className="w-full rounded-2xl object-cover shadow-sm" />}{section.sectionType === "image_text" && <div><h2 className="font-serif text-3xl font-bold text-slate-900">{heading}</h2>{body && <p className="mt-4 whitespace-pre-line leading-relaxed text-slate-600">{body}</p>}</div>}</div></section>;

  if (section.sectionType === "faq") return <section className="bg-slate-50 px-4 py-12 md:py-16"><div className="mx-auto max-w-4xl"><h2 className="font-serif text-3xl font-bold text-slate-900">{heading || "Frequently asked questions"}</h2>{body && <p className="mt-3 text-slate-600">{body}</p>}<div className="mt-6 space-y-3">{items.map((item, index) => <details key={index} className="rounded-xl border border-slate-100 bg-white p-4"><summary className="cursor-pointer font-semibold text-slate-900">{asText(item.question, asText(item.title, "Question"))}</summary><p className="mt-3 whitespace-pre-line leading-relaxed text-slate-600">{asText(item.answer, asText(item.body))}</p></details>)}</div></div></section>;

  if (["cards", "features", "resources", "team", "statistics", "logo_grid", "comparison"].includes(section.sectionType)) return <section className="bg-slate-50 px-4 py-12 md:py-16"><div className="mx-auto max-w-6xl"><h2 className="font-serif text-3xl font-bold text-slate-900">{heading}</h2>{body && <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">{body}</p>}<div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((item, index) => <article key={index} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">{asText(item.image) && <img src={asText(item.image)} alt={asText(item.alt, asText(item.title))} className="mb-4 h-36 w-full rounded-xl object-cover" />}<h3 className="font-semibold text-slate-900">{asText(item.title, asText(item.label, `Item ${index + 1}`))}</h3>{asText(item.description, asText(item.body)) && <p className="mt-2 text-sm leading-relaxed text-slate-600">{asText(item.description, asText(item.body))}</p>}{asText(item.href) && <Link href={asText(item.href)} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700">Learn more<ChevronRight className="h-4 w-4" /></Link>}</article>)}</div></div></section>;

  if (section.sectionType === "cta") return <section className="bg-teal-700 px-4 py-12 text-white"><div className="mx-auto max-w-4xl text-center"><h2 className="font-serif text-3xl font-bold">{heading}</h2>{body && <p className="mx-auto mt-4 max-w-2xl text-teal-50">{body}</p>}{buttonText && <Link href={buttonUrl} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-teal-800">{buttonText}<ArrowRight className="h-4 w-4" /></Link>}</div></section>;

  return <section className="bg-white px-4 py-12 md:py-16"><div className="mx-auto max-w-4xl"><h2 className="font-serif text-3xl font-bold text-slate-900">{heading}</h2>{body && <p className="mt-4 whitespace-pre-line leading-relaxed text-slate-600">{body}</p>}{buttonText && <Link href={buttonUrl} className="mt-6 inline-flex items-center gap-2 font-semibold text-teal-700">{buttonText}<ArrowRight className="h-4 w-4" /></Link>}</div></section>;
}

export default function CMSPublicPage() {
  const [, params] = useRoute("/:slug");
  const slug = params?.slug ?? "";
  const pageQuery = trpc.cms.publicPage.useQuery({ slug }, { enabled: Boolean(slug) });
  const state = getPublicPageState({ invalid: !slug, isLoading: pageQuery.isLoading, error: pageQuery.error, data: pageQuery.data });

  if (state === "missing") return <MissingPublicPage />;
  if (state === "temporary") return <TemporaryPublicPage onRetry={pageQuery.refetch} isRetrying={pageQuery.isFetching} />;
  if (state === "loading") return <div className="min-h-screen bg-slate-50"><SEO title="Loading page" description="Loading Ability Village resources and support." /><Header /><main className="flex min-h-[60vh] items-center justify-center pt-24"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></main><Footer /></div>;
  if (!pageQuery.data) return <TemporaryPublicPage onRetry={pageQuery.refetch} isRetrying={pageQuery.isFetching} />;

  const { page, sections } = pageQuery.data;
  let customSchema: object | undefined;
  if (page.customSchema) {
    try { customSchema = JSON.parse(page.customSchema); } catch { customSchema = undefined; }
  }
  const jsonLd = customSchema ?? { "@context": "https://schema.org", "@type": page.schemaType || "WebPage", name: page.title, description: page.metaDescription || undefined, url: `https://abilityvillage.com/${page.slug}` };

  return <div className="min-h-screen bg-white"><SEO title={page.seoTitle || page.title} description={page.metaDescription || "Ability Village resources and support."} image={page.socialImage || undefined} url={`/${page.slug}`} type="website" noindex={!page.indexable} followLinks={page.followLinks} breadcrumbs={page.breadcrumbEnabled ? [{ name: "Home", url: "/" }, { name: page.title, url: `/${page.slug}` }] : undefined} jsonLd={jsonLd} /><Header />{sections.length > 0 ? sections.map(section => <CmsSection key={section.id} section={section} />) : <main className="mx-auto max-w-4xl px-4 py-20"><div className="rounded-2xl bg-slate-50 p-8"><h1 className="font-serif text-4xl font-bold text-slate-900">{page.title}</h1><p className="mt-4 text-slate-600">This CMS-managed page is ready for sections to be added in the editor workspace.</p><div className="mt-6 flex items-center gap-2 text-sm text-teal-700"><CheckCircle2 className="h-4 w-4" />Published and managed in Ability Village CMS</div></div></main>}<Footer /></div>;
}

export function CMSPreviewPage() {
  const [, params] = useRoute("/cms-preview/:id");
  const id = parsePositivePublicId(params?.id);
  const pageQuery = trpc.cms.pages.get.useQuery({ id: id ?? 0 }, { enabled: id !== null });
  const sectionsQuery = trpc.cms.sections.list.useQuery({ pageId: id ?? 0 }, { enabled: id !== null });
  const page = pageQuery.data;
  const sections = sectionsQuery.data ?? [];

  if (pageQuery.isLoading || sectionsQuery.isLoading) return <div className="min-h-screen bg-slate-50"><SEO title="Loading CMS preview" description="Private CMS page preview." noindex /><Header /><main className="flex min-h-[60vh] items-center justify-center pt-24"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></main><Footer /></div>;
  if (!page || pageQuery.error || sectionsQuery.error) return <div className="min-h-screen bg-slate-50"><SEO title="Preview unavailable" description="Private CMS page preview is unavailable." noindex /><Header /><main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 pt-24 text-center"><FileQuestion className="h-12 w-12 text-teal-700" /><h1 className="mt-4 font-serif text-3xl font-bold text-slate-900">Preview unavailable</h1><p className="mt-3 text-slate-600">Check your CMS author access and the page address, or try again shortly.</p><Link href="/editors" className="mt-6 font-semibold text-teal-700">Return to CMS</Link></main><Footer /></div>;

  return <div className="min-h-screen bg-white"><SEO title={`${page.seoTitle || page.title} (Preview)`} description={page.metaDescription || "CMS page preview"} url={`/cms-preview/${page.id}`} noindex /><Header /><div className="fixed inset-x-0 top-[88px] z-30 bg-amber-400 px-4 py-2 text-center text-sm font-bold text-amber-950">Preview mode — this draft is not public</div><main className="pt-10">{sections.length > 0 ? sections.map(section => <CmsSection key={section.id} section={section} />) : <div className="mx-auto max-w-4xl px-4 py-20"><h1 className="font-serif text-4xl font-bold text-slate-900">{page.title}</h1><p className="mt-4 text-slate-600">Add structured sections in the CMS to complete this preview.</p></div>}</main><Footer /></div>;
}
