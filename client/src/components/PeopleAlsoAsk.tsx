/* Ability Village — "People Also Ask" FAQ Component
   AEO (Answer Engine Optimisation): concise 40-60 word answers for featured snippet targeting.
   Each answer is injected via FAQPage JSON-LD through the SEO component.
*/
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export interface PAA {
  question: string;
  answer: string;
}

interface PeopleAlsoAskProps {
  items: PAA[];
  title?: string;
  accentColor?: string;
}

export default function PeopleAlsoAsk({
  items,
  title = "People Also Ask",
  accentColor = "oklch(0.48 0.12 192)",
}: PeopleAlsoAskProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="my-10">
      <div className="flex items-center gap-3 mb-5">
        <div className="h-1 w-10 rounded-full flex-shrink-0" style={{ backgroundColor: accentColor }} />
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 flex-shrink-0" style={{ color: accentColor }} />
          <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            {title}
          </h2>
        </div>
      </div>

      <div className="divide-y divide-gray-100 rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
        {items.map((item, i) => (
          <div key={i}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-gray-50 transition-colors"
              aria-expanded={open === i}
            >
              <span className="font-semibold text-gray-900 text-sm leading-snug">{item.question}</span>
              <ChevronDown
                className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}
                style={{ color: accentColor }}
              />
            </button>
            {open === i && (
              <div className="px-5 pb-5 pt-1">
                <p className="text-gray-700 text-sm leading-relaxed">{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
