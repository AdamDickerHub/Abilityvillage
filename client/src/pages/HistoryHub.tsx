import { Link } from "wouter";
import { BookOpen, CalendarDays, ExternalLink, HeartHandshake, Landmark, Lightbulb, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import SEO from "@/components/SEO";
import PageLayout from "@/components/PageLayout";

const futureTopics = [
  { icon: Landmark, title: "People & places", text: "Stories about communities, landmarks, and the people who shaped them." },
  { icon: Lightbulb, title: "Ideas & inventions", text: "Simple explanations of discoveries and changes that affect everyday life." },
  { icon: UsersRound, title: "Rights & civic life", text: "Age-appropriate learning about fairness, voting, service, and working together." },
];

const historyBooks = [
  {
    title: "The Story of the World, Volume 1",
    author: "Susan Wise Bauer",
    description: "A family-oriented introduction to ancient history that works well as a read-aloud or independent reference.",
    image: "/manus-storage/story-of-the-world-cover_1a850f82.jpg",
    query: "The Story of the World Volume 1 Susan Wise Bauer",
  },
  {
    title: "History Smashers: The Underground Railroad",
    author: "Kate Messner",
    description: "A middle-grade book that encourages students to question oversimplified history and examine sources carefully.",
    image: "/manus-storage/history-smashers-underground-railroad-cover_32edef41.jpg",
    query: "History Smashers The Underground Railroad Kate Messner",
  },
  {
    title: "History Smashers: The Mayflower",
    author: "Kate Messner",
    description: "A child-accessible look at a familiar topic that makes room for more than one perspective and careful questions.",
    image: "/manus-storage/history-smashers-mayflower-cover_b7c27fee.jpg",
    query: "History Smashers The Mayflower Kate Messner",
  },
];

const amazonHistoryBookUrl = (query: string) => `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=specialnee06a-20`;

export default function HistoryHub() {
  return (
    <PageLayout
      title="History Resource Hub"
      subtitle="Clear, caring history lessons for children, families, and classrooms—built one topic at a time."
      section="community"
      breadcrumb={[{ label: "History Resource Hub", href: "/history" }]}
      badge="Learn together"
      heroColor="oklch(0.28 0.08 250)"
    >
      <SEO
        title="History Resource Hub — Child-Friendly History Lessons | Ability Village"
        description="A growing collection of clear, caring history lessons for children, families, and classrooms. Begin with a gentle guide to understanding 9/11."
        url="/history"
        breadcrumbs={[{ name: "Community", url: "/community" }, { name: "History Resource Hub", url: "/history" }]}
      />

      <section className="bg-teal-950 py-10 text-white" aria-labelledby="community-stories">
        <div className="container grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <div><p className="text-xs font-bold uppercase tracking-widest text-teal-200">Your voice belongs here</p><h2 id="community-stories" className="mt-3 font-serif text-3xl font-bold">Tell your story, in your own way.</h2><p className="mt-3 max-w-2xl text-base leading-7 text-teal-50">Adults can write, record audio or share a video about their own experience. Review it first, send it privately, and choose whether you want a conversation about featuring it. Nothing is published automatically.</p></div>
          <Link href="/share-your-story" className="inline-flex min-h-11 w-fit items-center justify-center rounded-xl bg-white px-6 py-3 font-bold text-teal-950 focus-visible:ring-2 focus-visible:ring-amber-300">Share your story <span aria-hidden="true" className="ml-2">→</span></Link>
        </div>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="container grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">A gentle place to learn</p>
            <h2 id="learning-promise" className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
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

      <section id="history-books" className="scroll-mt-32 bg-amber-50 py-14" aria-labelledby="history-book-shelf">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-800">Books & learning resources</p>
            <h2 id="history-book-shelf" className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>History books to explore together</h2>
            <p className="mt-3 text-slate-700">These books offer different ways to learn about people, places, and historical questions. A grown-up can help choose a title that feels right for the child and topic.</p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {historyBooks.map(book => (
              <article key={book.title} className="overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex h-64 items-center justify-center bg-stone-100 p-4">
                  <img src={book.image} alt={`${book.title} book cover`} className="h-full max-w-full rounded-lg object-contain shadow-md" loading="lazy" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-800">Recommended reading</p>
                  <h3 className="mt-2 text-lg font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{book.title}</h3>
                  <p className="mt-1 text-sm font-medium text-slate-500">By {book.author}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{book.description}</p>
                  <a href={amazonHistoryBookUrl(book.query)} target="_blank" rel="noreferrer sponsored" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-800 hover:underline">Buy Now <ExternalLink className="h-4 w-4" /></a>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-slate-500">Ability Village may earn a commission from qualifying purchases at no additional cost to you. Book suggestions are for general learning and are not educational, medical, legal, or professional advice.</p>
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
