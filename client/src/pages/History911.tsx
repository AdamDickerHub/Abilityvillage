import { Link } from "wouter";
import { BookOpen, ChevronRight, HeartHandshake, Lightbulb, MapPin, ShieldCheck, UsersRound } from "lucide-react";
import SEO from "@/components/SEO";
import PageLayout from "@/components/PageLayout";
import HistoryKnowledgeCheck from "@/components/HistoryKnowledgeCheck";

const lessons = [
  { id: "what-happened", label: "What happened" },
  { id: "helpers", label: "Who helped" },
  { id: "what-changed", label: "What changed" },
  { id: "remembering", label: "Why we remember" },
  { id: "grown-ups", label: "For grown-ups" },
  { id: "learn-more", label: "Learn more" },
];

function LessonLinkList() {
  return (
    <nav aria-label="Guide sections" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">In this guide</p>
      <ol className="mt-3 space-y-1 border-l border-teal-100">
        {lessons.map(item => <li key={item.id}><a href={`#${item.id}`} className="block rounded-r-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-teal-50 hover:text-teal-900">{item.label}</a></li>)}
      </ol>
    </nav>
  );
}

export default function History911() {
  return (
    <PageLayout
      title="What Was 9/11?"
      subtitle="A child-friendly history guide about September 11, 2001—shared gently, without graphic details."
      section="resources"
      breadcrumb={[{ label: "History Resource Hub", href: "/history" }]}
      badge="Ages 7–12 with a trusted adult"
      heroColor="oklch(0.22 0.06 240)"
    >
      <SEO
        title="What Was 9/11? A Child-Friendly History Guide | Ability Village"
        description="A calm, age-appropriate introduction to 9/11 for children, families, and educators, focused on facts, helpers, remembrance, and thoughtful questions."
        url="/history/what-was-9-11"
        breadcrumbs={[{ name: "Resources", url: "/resources" }, { name: "History Resource Hub", url: "/history" }, { name: "What Was 9/11?", url: "/history/what-was-9-11" }]}
      />

      <section className="border-b border-amber-100 bg-amber-50 py-6">
        <div className="container flex max-w-5xl gap-3 text-sm leading-relaxed text-slate-700"><HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" /><p><strong>Before you begin:</strong> This is a difficult topic. Read with a trusted adult, take breaks when needed, and skip details that do not feel right for the child learning with you.</p></div>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="container grid items-start gap-10 xl:grid-cols-[15rem_minmax(0,1fr)]">
          <aside className="hidden xl:sticky xl:top-28 xl:block"><LessonLinkList /></aside>
          <article className="min-w-0 max-w-3xl">
            <p className="text-lg leading-relaxed text-slate-700">September 11, 2001, is often called <strong>9/11</strong> because of the date. It was a day when a small group of terrorists carried out attacks in the United States. Many people were hurt, and nearly 3,000 people died. It is important to remember the people who were lost and the many people who helped.</p>

            <section id="what-happened" className="scroll-mt-28 mt-10">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">The basic facts</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>What happened?</h2>
              <p className="mt-4 leading-relaxed text-slate-700">On that morning, 19 members of the terrorist group al-Qaeda took control of four passenger airplanes. Two planes were flown into the World Trade Center in New York City. Another hit the Pentagon in Virginia. A fourth crashed in a field in Pennsylvania after passengers and crew members tried to stop the attackers.</p>
              <p className="mt-4 leading-relaxed text-slate-700">The two tallest World Trade Center buildings were called the Twin Towers. They were badly damaged and later collapsed. The attacks affected families, friends, workplaces, schools, and communities in the United States and around the world.</p>
              <div className="mt-6 flex gap-3 rounded-2xl border border-teal-100 bg-teal-50 p-5"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" /><p className="text-sm leading-relaxed text-slate-700"><strong>Remember:</strong> We can learn the facts without looking at frightening images. The most important part is understanding why people remember the day and how communities helped one another.</p></div>
            </section>

            <section id="helpers" className="scroll-mt-28 mt-12">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Courage and care</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Who helped?</h2>
              <p className="mt-4 leading-relaxed text-slate-700">Firefighters, police officers, paramedics, dispatchers, doctors, nurses, rescue workers, volunteers, and ordinary people responded. Some helped people leave dangerous places. Others cared for injured people, comforted families, gave directions, donated supplies, prepared meals, or simply stayed with someone who needed support.</p>
              <p className="mt-4 leading-relaxed text-slate-700">Help came from people of many religions, cultures, jobs, and backgrounds. Remembering the helpers is one way to understand that people can choose courage and kindness even in very hard moments.</p>
            </section>

            <section id="what-changed" className="scroll-mt-28 mt-12">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Afterward</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>What changed?</h2>
              <p className="mt-4 leading-relaxed text-slate-700">The attacks changed everyday life in many ways. Airport security became much stricter, and the Transportation Security Administration (TSA) and Department of Homeland Security were created. The United States also began long wars in Afghanistan and Iraq. History includes looking carefully at what happened afterward and discussing different viewpoints about safety, privacy, war, and freedom.</p>
              <div className="mt-6 flex gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" /><p className="text-sm leading-relaxed text-slate-700"><strong>Important:</strong> The attackers were responsible for their own choices. It is unfair and historically wrong to blame Muslims, Islam, or an entire country for the actions of a terrorist group.</p></div>
            </section>

            <section id="remembering" className="scroll-mt-28 mt-12">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Learning from the past</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Why do people remember 9/11?</h2>
              <p className="mt-4 leading-relaxed text-slate-700">People remember to honor those who died, the people who survived, and those who responded. September 11 is observed as Patriot Day in the United States. At the National September 11 Memorial in New York City, two reflecting pools mark the places where the Twin Towers once stood.</p>
              <p className="mt-4 leading-relaxed text-slate-700">History can teach us about the harm caused by hatred and violence. It can also teach us to ask careful questions, support one another, and choose understanding over blame.</p>
              <div className="mt-6 rounded-2xl bg-slate-900 p-6 text-white"><Lightbulb className="h-6 w-6 text-amber-300" /><p className="mt-3 text-lg font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>A question to talk about</p><p className="mt-2 leading-relaxed text-slate-200">What is one kind, helpful action that people can take when their community is going through a difficult time?</p></div>
            </section>

            <HistoryKnowledgeCheck />

            <section id="grown-ups" className="scroll-mt-28 mt-12 rounded-3xl border border-amber-100 bg-amber-50 p-6 md:p-8">
              <div className="flex gap-3"><UsersRound className="mt-1 h-6 w-6 shrink-0 text-amber-700" /><div><p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-800">For parents and teachers</p><h2 className="mt-2 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Let children set the pace.</h2></div></div>
              <p className="mt-4 leading-relaxed text-slate-700">Choose a calm time, ask what the child has already heard, and answer simply and honestly. It is okay to pause, say “let’s find out together,” or return to the topic another day. Reassure children that they are safe today and end by talking about helpers. If worry keeps affecting sleep, eating, or school, consider speaking with a pediatrician or school counselor.</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-700"><strong>Ages 5–7:</strong> keep it brief and focus on helpers and safety. <strong>Ages 10–12:</strong> children may be ready for more discussion about history, consequences, and differing viewpoints.</p>
            </section>

            <section id="learn-more" className="scroll-mt-28 mt-12">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Continue learning</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Trusted places to learn more</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <a href="https://www.911memorial.org/learn/youth-and-families/talking-children-about-terrorism" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-300 hover:shadow-md"><BookOpen className="h-5 w-5 text-teal-700" /><h3 className="mt-3 font-bold text-slate-900">Talking with children</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">Guidance from the 9/11 Memorial & Museum for family conversations.</p></a>
                <a href="https://www.911memorial.org/learn/students-and-teachers/lesson-plans" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-300 hover:shadow-md"><BookOpen className="h-5 w-5 text-teal-700" /><h3 className="mt-3 font-bold text-slate-900">Lesson plans</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">Grade-aware activities and teaching resources from the 9/11 Memorial & Museum.</p></a>
              </div>
            </section>

            <div className="mt-12 border-t border-slate-200 pt-6"><Link href="/history" className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 hover:underline"><ChevronRight className="h-4 w-4 rotate-180" /> Back to the History Resource Hub</Link></div>
          </article>
        </div>
      </section>
    </PageLayout>
  );
}
