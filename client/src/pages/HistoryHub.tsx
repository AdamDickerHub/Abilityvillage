import { Link } from "wouter";
import { BookOpen, CalendarDays, HeartHandshake, Landmark, Lightbulb, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import SEO from "@/components/SEO";
import PageLayout from "@/components/PageLayout";

const futureTopics = [
  { icon: Landmark, title: "People & places", text: "Stories about communities, landmarks, and the people who shaped them." },
  { icon: Lightbulb, title: "Ideas & inventions", text: "Simple explanations of discoveries and changes that affect everyday life." },
  { icon: UsersRound, title: "Rights & civic life", text: "Age-appropriate learning about fairness, voting, service, and working together." },
];

export default function HistoryHub() {
  return (
    <PageLayout
      title="History Hub"
      subtitle="Clear, caring history lessons for children, families, and classrooms—built one topic at a time."
      section="resources"
      badge="Learn together"
      heroColor="oklch(0.28 0.08 250)"
    >
      <SEO
        title="History Hub — Child-Friendly History Lessons | Ability Village"
        description="A growing collection of clear, caring history lessons for children, families, and classrooms. Begin with a gentle guide to understanding 9/11."
        url="/history"
        breadcrumbs={[{ name: "Resources", url: "/resources" }, { name: "History Hub", url: "/history" }]}
      />

      <section className="bg-slate-50 py-12">
        <div className="container grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">A gentle place to learn</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              History can be honest, understandable, and hopeful.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">
              Some historical topics bring up big feelings or difficult questions. This hub uses clear language, avoids graphic detail, and makes room for children to learn alongside a trusted adult.
            </p>
          </div>
          <aside className="rounded-3xl border border-teal-100 bg-white p-6 shadow-sm">
            <div className="flex gap-3">
              <ShieldCheck className="mt-0.5 h-7 w-7 shrink-0 text-teal-700" />
              <div>
                <h3 className="font-bold text-slate-900">Our learning promise</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">We name facts carefully, never blame whole groups for the actions of individuals, and end difficult lessons with context, helpers, and thoughtful questions.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white py-14" aria-labelledby="start-here">
        <div className="container">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700">Start here</p>
              <h2 id="start-here" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>The first learning guide</h2>
            </div>
            <span className="hidden rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800 sm:inline-flex">Ages 7–12 with an adult</span>
          </div>

          <Link href="/history/what-was-9-11" className="group block overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
            <div className="grid gap-6 p-7 md:grid-cols-[auto_1fr] md:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
                <CalendarDays className="h-8 w-8" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-200">Child-friendly history guide</p>
                <h3 className="mt-2 text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>What Was 9/11?</h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200">A calm, age-appropriate introduction to September 11, 2001, focused on facts, helpers, remembrance, and how to talk about difficult history with care.</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white">Read the learning guide <span aria-hidden="true">→</span></span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-slate-50 py-14" aria-labelledby="coming-next">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">Growing collection</p>
            <h2 id="coming-next" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>More ways to make sense of the past</h2>
            <p className="mt-3 text-slate-700">Future topics will use the same child-centered structure: a clear introduction, key ideas, honest questions, helpful context, and sources for learning more.</p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {futureTopics.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <Icon className="h-7 w-7 text-teal-700" />
                <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-400"><Sparkles className="h-3.5 w-3.5" /> Coming next</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container rounded-3xl border border-amber-100 bg-amber-50 px-6 py-8 md:px-10">
          <div className="flex max-w-3xl gap-4">
            <HeartHandshake className="mt-1 h-7 w-7 shrink-0 text-amber-700" />
            <div>
              <h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>For grown-ups learning alongside children</h2>
              <p className="mt-2 leading-relaxed text-slate-700">You do not have to have every answer. Choose a calm moment, invite questions, and pause whenever a child needs a break. A trusted school counselor or pediatrician can help if a difficult topic keeps causing worry.</p>
              <Link href="/history/what-was-9-11#grown-ups" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-800 hover:underline"><BookOpen className="h-4 w-4" /> See guidance for parents and teachers</Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
