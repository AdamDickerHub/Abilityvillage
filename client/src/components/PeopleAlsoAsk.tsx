/* Ability Village — "People Also Ask" FAQ Component
   AEO (Answer Engine Optimisation): concise 40-60 word answers for featured snippet targeting.
   Each answer is injected via FAQPage JSON-LD through the SEO component.
*/
import { useId, useState } from "react";
import { ChevronDown, HelpCircle, Link2, Check } from "lucide-react";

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
  const instanceId = useId();
  const [open, setOpen] = useState<number | null>(0);
  const [copied, setCopied] = useState<number | null>(null);

  const copyLink = (i: number, question: string) => {
    const slug = question.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
    const url = `${window.location.href.split("#")[0]}#paa-${slug}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(i);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const shareAnswer = (platform: "twitter" | "facebook" | "whatsapp", question: string, answer: string) => {
    const slug = question.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
    const url = encodeURIComponent(`${window.location.href.split("#")[0]}#paa-${slug}`);
    const text = encodeURIComponent(`${question}\n\n${answer.slice(0, 120)}...\n\nMore at Ability Village:`);
    const tweetText = encodeURIComponent(`${question} — ${answer.slice(0, 100)}... via @abilityvillage`);
    if (platform === "twitter") window.open(`https://twitter.com/intent/tweet?text=${tweetText}&url=${url}`, "_blank", "noopener,noreferrer");
    else if (platform === "facebook") window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank", "noopener,noreferrer");
    else if (platform === "whatsapp") window.open(`https://wa.me/?text=${text}%20${url}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="my-10">
      <div className="flex items-center gap-3 mb-5">
        <div className="h-1 w-10 rounded-full flex-shrink-0" style={{ backgroundColor: accentColor }} />
        <div className="flex items-center gap-2">
          <HelpCircle aria-hidden="true" className="h-5 w-5 flex-shrink-0" style={{ color: accentColor }} />
          <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            {title}
          </h2>
        </div>
      </div>

      <div className="divide-y divide-gray-100 rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
          {items.map((item, i) => (
          <div key={i} id={`paa-${item.question.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60)}`}>
            <button
              id={`${instanceId}-question-${i}`}
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-gray-50 transition-colors"
              aria-expanded={open === i}
              aria-controls={open === i ? `${instanceId}-answer-${i}` : undefined}
            >
              <span className="font-semibold text-gray-900 text-sm leading-snug">{item.question}</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}
                style={{ color: accentColor }}
              />
            </button>
              {open === i && (
              <div
                id={`${instanceId}-answer-${i}`}
                role="region"
                aria-labelledby={`${instanceId}-question-${i}`}
                className="px-5 pb-5 pt-1"
              >
                <p className="text-gray-700 text-sm leading-relaxed">{item.answer}</p>
                <button
                  onClick={() => copyLink(i, item.question)}
                  className="mt-3 flex items-center gap-1.5 text-xs font-medium transition-colors"
                  style={{ color: copied === i ? "oklch(0.43 0.15 140)" : "oklch(0.48 0.04 240)" }}
                  title="Copy link to this answer"
                >
                  {copied === i
                    ? <><Check aria-hidden="true" className="h-3.5 w-3.5" /> Copied!</>
                    : <><Link2 aria-hidden="true" className="h-3.5 w-3.5" /> Copy link to this answer</>
                  }
                </button>
                <div className="mt-2 flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-gray-600">Share:</span>
                  <button
                    onClick={() => shareAnswer("twitter", item.question, item.answer)}
                    className="flex items-center gap-1 text-xs px-2 py-1 rounded-md transition-colors hover:bg-gray-100 text-gray-500 hover:text-gray-800"
                    title="Share on Twitter/X"
                    aria-label="Share this answer on X"
                  >
                    <svg aria-hidden="true" focusable="false" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    X
                  </button>
                  <button
                    onClick={() => shareAnswer("facebook", item.question, item.answer)}
                    className="flex items-center gap-1 text-xs px-2 py-1 rounded-md transition-colors hover:bg-gray-100 text-gray-500 hover:text-gray-800"
                    title="Share on Facebook"
                    aria-label="Share this answer on Facebook"
                  >
                    <svg aria-hidden="true" focusable="false" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    Facebook
                  </button>
                  <button
                    onClick={() => shareAnswer("whatsapp", item.question, item.answer)}
                    className="flex items-center gap-1 text-xs px-2 py-1 rounded-md transition-colors hover:bg-gray-100 text-gray-500 hover:text-gray-800"
                    title="Share on WhatsApp"
                    aria-label="Share this answer on WhatsApp"
                  >
                    <svg aria-hidden="true" focusable="false" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    WhatsApp
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
