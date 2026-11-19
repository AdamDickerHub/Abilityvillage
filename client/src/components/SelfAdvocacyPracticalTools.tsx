import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  ChevronDown,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import SelfAdvocacyWorksheet from "@/components/SelfAdvocacyWorksheet";
import {
  SELF_ADVOCACY_PRACTICAL_TOOLS,
  type SelfAdvocacyLearningItem,
} from "@shared/selfAdvocacyLearning";
import {
  PRACTICAL_TOOL_CATEGORIES,
  filterPracticalTools,
  getPracticalToolCategory,
  practicalToolCategoryCounts,
  practicalToolHref,
  type PracticalToolCategory,
} from "@shared/selfAdvocacyToolSearch";

const resourceLinkClass =
  "inline-flex min-h-11 items-center gap-2 rounded-lg px-2 py-2 text-base font-semibold leading-relaxed text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2";
const filterButtonClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-base font-semibold leading-snug focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2";

/** Re-exported by the overview for the existing chapter-page API. */
export function LearningRelatedLinks({
  item,
}: {
  item: SelfAdvocacyLearningItem;
}) {
  if (!item.relatedLinks.length) return null;
  return (
    <ul className="mt-3 space-y-2">
      {item.relatedLinks.map(link => (
        <li key={link.href}>
          <Link href={link.href} className={resourceLinkClass}>
            {link.label}
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function PracticalTool({
  item,
  visible,
}: {
  item: SelfAdvocacyLearningItem;
  visible: boolean;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    // Close hidden guidance, but leave the worksheet and its React state mounted.
    if (!visible && detailsRef.current) detailsRef.current.open = false;
  }, [visible]);

  return (
    <div hidden={!visible}>
      <details
        ref={detailsRef}
        id={`tool-${item.id}`}
        data-testid="practical-tool"
        data-tool-id={item.id}
        className="group min-w-0 scroll-mt-36 rounded-2xl border border-slate-200 bg-white open:border-teal-300"
      >
        <summary className="min-h-11 cursor-pointer rounded-2xl p-4 text-slate-900 marker:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 sm:p-6">
          <span className="ml-1 inline align-middle">
            <span className="text-sm font-semibold uppercase tracking-wide text-teal-800">
              Practical tool
            </span>
            <span className="mt-2 flex items-start justify-between gap-3">
              <span className="min-w-0 text-xl font-bold leading-snug">
                {item.title}
              </span>
              <ChevronDown
                aria-hidden="true"
                className="mt-1 h-5 w-5 shrink-0 text-teal-700 group-open:rotate-180"
              />
            </span>
            <span className="mt-3 block text-base leading-relaxed text-slate-700">
              {item.summary}
            </span>
            <span className="mt-3 block text-base font-semibold text-teal-800 group-open:hidden">
              Open guidance and optional worksheet
            </span>
            <span className="mt-3 hidden text-base font-semibold text-teal-800 group-open:block">
              Close this tool
            </span>
          </span>
        </summary>
        <div className="min-w-0 space-y-6 border-t border-slate-200 p-4 sm:p-6">
          <div className="space-y-3 text-base leading-relaxed text-slate-700">
            {item.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          {item.sections.map(section => (
            <section key={section.title}>
              <h4 className="text-lg font-bold leading-snug text-slate-900">
                {section.title}
              </h4>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-slate-700">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
          <section>
            <h4 className="text-lg font-bold leading-snug text-slate-900">
              {item.activityTitle}
            </h4>
            <p className="mt-2 text-base leading-relaxed text-slate-600">
              Try this only if it is useful. You can think, write on paper, use
              a communication aid, or skip it.
            </p>
            <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-relaxed text-slate-700">
              {item.steps.map((step, index) => (
                <li key={index} className="pl-1">
                  {step}
                </li>
              ))}
            </ol>
          </section>
          {item.tips.length > 0 && (
            <aside className="rounded-xl border border-amber-200 bg-amber-50 p-4">
              <h4 className="text-lg font-bold text-slate-900">
                Ways to adapt this tool
              </h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700">
                {item.tips.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </aside>
          )}
          {item.prompts.length > 0 && <SelfAdvocacyWorksheet item={item} />}
          {item.relatedLinks.length > 0 && (
            <section>
              <h4 className="text-lg font-bold text-slate-900">
                Related Ability Village resources
              </h4>
              <LearningRelatedLinks item={item} />
            </section>
          )}
        </div>
      </details>
    </div>
  );
}

export interface SelfAdvocacyPracticalToolsProps {
  variant: "links" | "worksheets";
}

export default function SelfAdvocacyPracticalTools({
  variant,
}: SelfAdvocacyPracticalToolsProps) {
  const instanceId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PracticalToolCategory>("all");
  const [hashTarget, setHashTarget] = useState<{ id: string } | null>(null);
  const filtersRef = useRef({ query, category });
  const matches = useMemo(
    () => filterPracticalTools(query, category),
    [query, category]
  );
  const visibleIds = useMemo(
    () => new Set(matches.map(tool => tool.id)),
    [matches]
  );
  const categoryCounts = useMemo(
    () => practicalToolCategoryCounts(query),
    [query]
  );
  const headingId = `${instanceId}-heading`;
  const searchId = `${instanceId}-search`;
  const helpId = `${instanceId}-search-help`;
  const resultCountId = `${instanceId}-result-count`;
  const hasFilters = query !== "" || category !== "all";

  function resetFilters() {
    // This never changes a worksheet key, entries, or component identity.
    setQuery("");
    setCategory("all");
  }

  useEffect(() => {
    filtersRef.current = { query, category };
  }, [query, category]);

  useEffect(() => {
    if (variant !== "worksheets") return;
    const followToolHash = () => {
      let hash: string;
      try {
        hash = decodeURIComponent(window.location.hash);
      } catch {
        return;
      }
      // Only exact hashes for authored registry tools can reveal or focus a tool.
      const tool = SELF_ADVOCACY_PRACTICAL_TOOLS.find(
        item => hash === `#tool-${item.id}`
      );
      if (!tool) {
        setHashTarget(null);
        return;
      }
      const current = filtersRef.current;
      if (
        !filterPracticalTools(current.query, current.category).some(
          item => item.id === tool.id
        )
      ) {
        setQuery("");
        setCategory("all");
      }
      setHashTarget({ id: tool.id });
    };
    followToolHash();
    window.addEventListener("hashchange", followToolHash);
    return () => window.removeEventListener("hashchange", followToolHash);
  }, [variant]);

  useEffect(() => {
    if (
      variant !== "worksheets" ||
      !hashTarget ||
      !visibleIds.has(hashTarget.id)
    )
      return;
    const frame = window.requestAnimationFrame(() => {
      const details = document.getElementById(`tool-${hashTarget.id}`);
      if (
        !(details instanceof HTMLDetailsElement) ||
        !sectionRef.current?.contains(details)
      )
        return;
      const summary = details.querySelector("summary");
      if (!summary) return;
      details.open = true;
      // Account for both the fixed header and the compact sticky hub navigation.
      let offset = 144;
      document.querySelectorAll<HTMLElement>("header, nav").forEach(element => {
        const style = window.getComputedStyle(element);
        const top = Number.parseFloat(style.top);
        if (
          (style.position === "fixed" || style.position === "sticky") &&
          Number.isFinite(top) &&
          top >= 0
        ) {
          offset = Math.max(
            offset,
            top + element.getBoundingClientRect().height + 16
          );
        }
      });
      details.style.scrollMarginTop = `${offset}px`;
      summary.focus({ preventScroll: true });
      details.scrollIntoView({ block: "start", behavior: "instant" });
      setHashTarget(null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hashTarget, variant, visibleIds]);

  return (
    <section
      ref={sectionRef}
      id="practical-tools"
      data-testid="practical-tool-finder"
      data-variant={variant}
      aria-labelledby={headingId}
      className={`min-w-0 scroll-mt-36 space-y-5 [overflow-wrap:anywhere] ${variant === "links" ? "mt-8 rounded-2xl border border-teal-200 bg-white/90 p-4 sm:p-5" : ""}`}
    >
      <div>
        {variant === "worksheets" && (
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-teal-800">
            <SlidersHorizontal
              aria-hidden="true"
              className="h-5 w-5 shrink-0"
            />
            Make it useful for you
          </p>
        )}
        {variant === "worksheets" ? (
          <h2
            id={headingId}
            className="scroll-mt-36 text-2xl font-bold leading-snug text-slate-950 sm:text-3xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Five practical tools
          </h2>
        ) : (
          <h3
            id={headingId}
            className="text-xl font-bold leading-snug text-slate-950"
          >
            Find a practical tool
          </h3>
        )}
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700">
          {variant === "worksheets"
            ? "Open only the tool you want. Each includes original guidance and an optional worksheet. Nothing is sent to Ability Village, and you choose whether to keep a copy."
            : "Choose a tool for an everyday situation. Each opens guidance and an optional worksheet on the learning path. No account needed."}
        </p>
      </div>

      {variant === "worksheets" && (
        <p className="text-base leading-relaxed text-slate-600">
          Changing or resetting filters does not clear worksheet entries. Use
          Clear worksheet to clear a tool's notes; reloading or leaving this
          page clears all entries.
        </p>
      )}

      <div className="min-w-0 space-y-4 rounded-xl border border-teal-200 bg-teal-50/70 p-4 sm:p-5">
        <div>
          <label
            htmlFor={searchId}
            className="block text-base font-semibold text-slate-900"
          >
            Search practical tools
          </label>
          <div className="mt-2 flex min-w-0 flex-wrap items-center gap-3">
            <div className="relative min-w-0 basis-full sm:flex-1 sm:basis-60">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-teal-800"
              />
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={event => setQuery(event.target.value.slice(0, 150))}
                maxLength={150}
                autoComplete="off"
                spellCheck={false}
                aria-describedby={helpId}
                placeholder="Try housing, boundaries, or appointments"
                className="block min-h-11 w-full min-w-0 rounded-xl border border-slate-400 bg-white py-3 pl-10 pr-3 text-base leading-snug text-slate-950 placeholder:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
              />
            </div>
            <button
              type="button"
              onClick={() => setQuery("")}
              disabled={!query}
              className={`${filterButtonClass} border-slate-300 bg-white text-slate-800 hover:bg-slate-50 disabled:cursor-default disabled:opacity-60`}
            >
              Clear search
            </button>
          </div>
          <p
            id={helpId}
            className="mt-2 text-base leading-relaxed text-slate-600"
          >
            Searches guidance and tool topics, never your worksheet notes. Up to
            150 characters; your search stays only in this page's memory.
          </p>
        </div>
        <fieldset className="min-w-0">
          <legend className="mb-2 text-base font-semibold text-slate-900">
            Filter by category
          </legend>
          <div className="flex flex-wrap gap-2">
            {PRACTICAL_TOOL_CATEGORIES.map(option => (
              <button
                key={option.id}
                type="button"
                aria-pressed={category === option.id}
                onClick={() => setCategory(option.id)}
                className={`${filterButtonClass} ${category === option.id ? "border-teal-800 bg-teal-800 text-white hover:bg-teal-900" : "border-teal-300 bg-white text-teal-900 hover:bg-teal-100"}`}
              >
                <span>{option.label}</span>
                <span className="shrink-0">({categoryCounts[option.id]})</span>
              </button>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p
            id={resultCountId}
            data-testid="practical-tool-result-count"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="text-base font-semibold leading-relaxed text-teal-900"
          >
            {matches.length} of {SELF_ADVOCACY_PRACTICAL_TOOLS.length} practical
            tools {matches.length === 1 ? "matches" : "match"}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            disabled={!hasFilters}
            className={`${filterButtonClass} border-orange-300 bg-orange-50 text-orange-950 hover:bg-orange-100 disabled:cursor-default disabled:opacity-60`}
          >
            <RotateCcw aria-hidden="true" className="h-4 w-4 shrink-0" />
            Reset filters
          </button>
        </div>
      </div>

      {matches.length === 0 && (
        <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 text-base leading-relaxed text-slate-800">
          <p className="font-bold text-slate-950">
            No practical tools match these filters.
          </p>
          <p className="mt-2">
            Try a shorter search, choose All tools, or reset the filters to see
            all five. Resetting filters does not clear worksheet notes.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className={`${filterButtonClass} mt-3 border-teal-800 bg-teal-800 text-white hover:bg-teal-900`}
          >
            Show all practical tools
          </button>
        </div>
      )}

      <div
        className={
          variant === "links"
            ? "grid min-w-0 gap-3 sm:grid-cols-2"
            : "space-y-4"
        }
      >
        {/* Always map the complete registry with stable keys: filtering never discards notes. */}
        {SELF_ADVOCACY_PRACTICAL_TOOLS.map(item =>
          variant === "worksheets" ? (
            <PracticalTool
              key={`practical:${item.id}`}
              item={item}
              visible={visibleIds.has(item.id)}
            />
          ) : (
            <div
              key={`practical:${item.id}`}
              hidden={!visibleIds.has(item.id)}
              className="min-w-0"
            >
              <Link
                href={practicalToolHref(item.id)}
                data-testid="practical-tool-result"
                data-tool-id={item.id}
                aria-label={item.title}
                className="flex h-full min-h-11 min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-4 text-slate-800 hover:border-teal-600 hover:bg-teal-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
              >
                <span className="text-sm font-semibold text-teal-800">
                  {
                    PRACTICAL_TOOL_CATEGORIES.find(
                      option => option.id === getPracticalToolCategory(item.id)
                    )?.label
                  }
                </span>
                <h4 className="mt-2 text-lg font-bold leading-snug text-slate-950">
                  {item.title}
                </h4>
                <p className="mt-2 flex-1 text-base leading-relaxed text-slate-700">
                  {item.summary}
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-base font-semibold text-teal-800">
                  Open practical tool
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </span>
              </Link>
            </div>
          )
        )}
      </div>
    </section>
  );
}
