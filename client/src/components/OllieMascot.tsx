import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronDown } from "lucide-react";
import { OLLIE_MASCOT, OLLIE_DENTAL_MASCOT } from "@shared/ollieMascot";
import type { HubOllieAsset } from "@shared/hubOllies";

const actionClass =
  "inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-3 text-base font-bold underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2";

/** A static, optional welcome—not a chatbot, adviser or floating help control. */
export default function OllieMascot({ id = "meet-ollie" }: { id?: string }) {
  useEffect(() => {
    let frame = 0;
    const focusAnchor = () => {
      if (window.location.hash !== `#${id}`) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (!target) return;
        const active = document.activeElement;
        if (
          active instanceof HTMLElement &&
          active.matches("input, textarea, select, button, summary")
        )
          return;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start", behavior: "instant" });
      });
    };
    focusAnchor();
    window.addEventListener("hashchange", focusAnchor);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", focusAnchor);
    };
  }, [id]);
  return (
    <section
      id={id}
      data-testid="ollie-introduction"
      aria-labelledby={`${id}-heading`}
      tabIndex={-1}
      className="scroll-mt-40 rounded-3xl border border-teal-100 bg-teal-50/60 p-5 text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-teal-700 sm:p-8"
    >
      <div className="grid min-w-0 items-center gap-6 sm:grid-cols-[minmax(0,1fr)_220px] sm:gap-8">
        <div className="min-w-0">
          <p className="text-base font-bold text-teal-800">
            {OLLIE_MASCOT.role}
          </p>
          <h2
            id={`${id}-heading`}
            className="mt-2 text-3xl font-bold leading-tight sm:text-4xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Meet {OLLIE_MASCOT.name}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
            A friendly face for our community. Ollie welcomes people of all ages
            and backgrounds to Ability Village, where you can explore practical
            resources and choose your own next step.
          </p>
          <details
            data-testid="ollie-tip"
            className="group mt-5 max-w-2xl rounded-xl border border-teal-200 bg-white"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-base font-bold text-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
              <span>A tip from Ollie</span>
              <ChevronDown
                aria-hidden="true"
                className="h-5 w-5 shrink-0 group-open:rotate-180"
              />
            </summary>
            <div className="border-t border-teal-100 p-4 text-base leading-7 text-slate-700">
              <p>
                Not sure where to begin? Choose one need for today. Start Here
                can help you find a practical next step. You can explore at your
                own pace.
              </p>
              <Link
                href="/start-with-your-situation"
                className={`${actionClass} mt-2 text-teal-800`}
              >
                Explore Start Here
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </details>
        </div>
        <img
          data-testid="ollie-mascot-image"
          src={OLLIE_MASCOT.src}
          alt={OLLIE_MASCOT.alt}
          width={OLLIE_MASCOT.width}
          height={OLLIE_MASCOT.height}
          loading="lazy"
          decoding="async"
          className="mx-auto block h-auto w-[170px] max-w-full object-contain sm:w-[220px]"
        />
      </div>
    </section>
  );
}

/** One small footer appearance; no hover-only content or unsolicited overlay. */
export function OllieMascotFooter({
  href,
  asset,
}: {
  href: string;
  asset?: HubOllieAsset;
}) {
  return (
    <a
      data-testid="ollie-footer-link"
      href={href}
      aria-label={`Meet ${OLLIE_MASCOT.name}, ${OLLIE_MASCOT.role}`}
      className="flex min-h-11 w-32 shrink-0 flex-col items-center gap-1 rounded-xl text-center text-base leading-6 text-slate-200 underline decoration-white/30 underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-900"
    >
      <img
        data-testid="ollie-footer-image"
        src={asset?.compactSrc ?? asset?.src ?? OLLIE_MASCOT.compactSrc}
        alt=""
        aria-hidden="true"
        width={
          asset?.compactSrc
            ? (asset.compactWidth ?? 320)
            : (asset?.width ?? OLLIE_MASCOT.compactWidth)
        }
        height={
          asset?.compactSrc
            ? (asset.compactHeight ?? 384)
            : (asset?.height ?? OLLIE_MASCOT.compactHeight)
        }
        loading="lazy"
        decoding="async"
        className="block h-auto w-[110px] shrink-0 object-contain"
      />
      <span aria-hidden="true" className="min-w-0">
        <span className="block font-bold">Ollie</span>
      </span>
    </a>
  );
}

/** An optional preparation tip, not dental advice or a provider endorsement. */
export function OllieDentalTip() {
  return (
    <aside
      id="ollie-dental-tip"
      data-testid="ollie-dental-tip"
      className="flex min-w-0 items-start gap-4 rounded-2xl border border-teal-200 bg-teal-50/50 p-4 text-slate-800 sm:p-5"
    >
      <img
        data-testid="ollie-dental-image"
        src={OLLIE_DENTAL_MASCOT.src}
        alt={OLLIE_DENTAL_MASCOT.alt}
        width={OLLIE_DENTAL_MASCOT.width}
        height={OLLIE_DENTAL_MASCOT.height}
        loading="lazy"
        decoding="async"
        className="block h-auto w-28 shrink-0 object-contain"
      />
      <div className="min-w-0 flex-1">
        <p className="text-base font-bold leading-7 text-teal-800">
          Ollie the Otter · Ability Village mascot
        </p>
        <details
          data-testid="ollie-dental-tip-disclosure"
          className="group mt-2"
        >
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg py-2 text-base font-bold leading-7 text-teal-900 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
            <span>A dental-visit tip from Ollie</span>
            <ChevronDown
              aria-hidden="true"
              className="h-5 w-5 shrink-0 group-open:rotate-180"
            />
          </summary>
          <div className="mt-3 text-base leading-7">
            <p>
              Before a dental visit, write down the communication, sensory,
              mobility, or other accommodations you want to ask about. Confirm
              availability, costs, and insurance directly with the practice.
            </p>
            <Link
              href="/dentistry/sensory-friendly"
              className={`${actionClass} mt-2 text-teal-800`}
            >
              Plan questions for your visit
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </details>
      </div>
    </aside>
  );
}

/** The supplied dental mascot, prominently placed inside the real hub hero. */
export function OllieDentalHero() {
  return (
    <img
      data-testid="ollie-dental-hero-image"
      src={OLLIE_DENTAL_MASCOT.heroSrc}
      alt={OLLIE_DENTAL_MASCOT.alt}
      width={OLLIE_DENTAL_MASCOT.heroWidth}
      height={OLLIE_DENTAL_MASCOT.heroHeight}
      loading="eager"
      fetchPriority="high"
      decoding="async"
      className="block h-auto w-[240px] max-w-full object-contain lg:w-[360px]"
    />
  );
}
