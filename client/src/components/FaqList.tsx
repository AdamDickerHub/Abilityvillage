import type { FaqCategory } from "@/data/conditionFaqs/types";

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * A long FAQ grouped by category. Answers sit in native <details>, so every answer is in the HTML
 * (for search engines and AI tools) while the page stays short for readers. Emits FAQPage schema.
 */
export default function FaqList({ id = "faq", title, intro, categories }: { id?: string; title: string; intro?: string; categories: FaqCategory[] }) {
  const total = categories.reduce((sum, category) => sum + category.questions.length, 0);
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: categories.flatMap(category => category.questions.map(item => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    }))),
  };
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-32 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-7">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <h2 id={`${id}-heading`} className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2>
      <p className="mt-2 text-sm leading-6 text-gray-600">{intro ?? `${total} common questions, grouped by topic.`} General information only, not medical or legal advice.</p>
      <nav aria-label="FAQ topics" className="mt-4 flex flex-wrap gap-2">
        {categories.map(category => (
          <a key={category.category} href={`#${id}-${slugify(category.category)}`} className="rounded-full border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-teal-500 hover:text-teal-900">
            {category.category} ({category.questions.length})
          </a>
        ))}
      </nav>
      <div className="mt-6 space-y-8">
        {categories.map(category => (
          <div key={category.category} id={`${id}-${slugify(category.category)}`} className="scroll-mt-32">
            <h3 className="text-lg font-bold text-gray-900">{category.category}</h3>
            <div className="mt-3 divide-y divide-gray-100 rounded-xl border border-gray-100">
              {category.questions.map(item => (
                <details key={item.q} className="group px-4 py-3 open:bg-gray-50">
                  <summary className="cursor-pointer list-none font-semibold text-gray-900 marker:hidden">
                    <span className="flex items-start justify-between gap-3">
                      <span>{item.q}</span>
                      <span aria-hidden="true" className="mt-0.5 text-teal-700 transition group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
