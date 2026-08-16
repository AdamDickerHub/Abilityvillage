import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { BookOpenCheck, CalendarCheck, ShieldCheck, TriangleAlert } from "lucide-react";

const practices = [
  { icon: BookOpenCheck, title: "Plain-language resource guidance", text: "We aim to explain options, next steps, and questions to ask without replacing individual professional advice." },
  { icon: ShieldCheck, title: "Source and scope review", text: "High-stakes guides are prepared with official public sources where available and clearly distinguish general information from medical, legal, financial, or clinical advice." },
  { icon: CalendarCheck, title: "Routine review", text: "We maintain a private quarterly review checklist for priority facts such as crisis contacts, benefits figures, official links, and program guidance." },
  { icon: TriangleAlert, title: "Corrections", text: "Visitors can report a possible correction from high-stakes guides. We review the report before changing public content." },
];

export default function EditorialStandards() {
  return <><SEO title="Editorial Standards | Ability Village" description="Learn how Ability Village prepares, reviews, updates, and corrects disability resource guidance." />
    <Header />
    <main className="pt-24">
      <section className="bg-slate-950 py-16 text-white"><div className="container max-w-4xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-300">About our content</p><h1 className="mt-3 text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Editorial standards</h1><p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-200">Ability Village provides practical disability and special needs resource guidance. This page explains how we prepare, review, update, and correct public information.</p></div></section>
      <section className="py-12"><div className="container max-w-4xl"><div className="grid gap-4 md:grid-cols-2">{practices.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><Icon className="h-6 w-6 text-teal-700" /><h2 className="mt-4 text-lg font-bold text-slate-900">{title}</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p></article>)}</div><section className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm leading-relaxed text-amber-950"><h2 className="font-bold">Important scope boundary</h2><p className="mt-2">Our guides are informational. They do not diagnose, provide medical treatment, establish a legal relationship, determine benefit eligibility, or replace local professional guidance. For urgent danger, contact local emergency services; in the United States, call or text 988 for crisis support.</p></section></div></section>
    </main><Footer />
  </>;
}
