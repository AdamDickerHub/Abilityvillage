/**
 * AccordionList — collapsible list of items with a label + description.
 * Used on Community pages for Legal Rights and Financial Assistance sections.
 */
import { useState } from "react";
import { ChevronDown, CheckCircle } from "lucide-react";

export interface AccordionItem {
  label: string;
  desc: string;
  badge?: string; // e.g. "🇺🇸 USA"
}

interface AccordionListProps {
  items: AccordionItem[];
  accentColor?: string;
  /** If true, only one item can be open at a time */
  exclusive?: boolean;
  /** Show a CheckCircle icon instead of a numbered bullet */
  showCheck?: boolean;
}

export default function AccordionList({
  items,
  accentColor = "oklch(0.48 0.12 192)",
  exclusive = false,
  showCheck = true,
}: AccordionListProps) {
  const [openSet, setOpenSet] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(i)) {
        next.delete(i);
      } else {
        if (exclusive) next.clear();
        next.add(i);
      }
      return next;
    });
  };

  return (
    <div className="divide-y divide-gray-100 rounded-xl border border-gray-100 overflow-hidden bg-white">
      {items.map((item, i) => {
        const isOpen = openSet.has(i);
        return (
          <div key={i}>
            <button
              onClick={() => toggle(i)}
              className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset"
              style={{ "--tw-ring-color": accentColor } as React.CSSProperties}
              aria-expanded={isOpen}
            >
              {showCheck ? (
                <CheckCircle
                  className="h-4 w-4 flex-shrink-0 transition-opacity"
                  style={{ color: accentColor, opacity: isOpen ? 1 : 0.4 }}
                />
              ) : (
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{ backgroundColor: accentColor }}
                >
                  {i + 1}
                </span>
              )}
              <span className="flex-1 font-semibold text-sm text-gray-900 text-left">
                {item.label}
              </span>
              {item.badge && (
                <span className="text-xs text-gray-500 mr-2 hidden sm:inline">
                  {item.badge}
                </span>
              )}
              <ChevronDown
                className="h-4 w-4 flex-shrink-0 text-gray-400 transition-transform duration-200"
                style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </button>
            <div
              className="overflow-hidden transition-all duration-200 ease-out"
              style={{ maxHeight: isOpen ? "500px" : "0px" }}
            >
              <div className="px-5 pb-4 pt-1 pl-14 text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
