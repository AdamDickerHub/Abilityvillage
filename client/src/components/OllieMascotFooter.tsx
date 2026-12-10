// The footer's small Ollie link, kept apart from the hub Ollie artwork so every page's
// footer does not load the full hub mascot registry.
import { OLLIE_MASCOT } from "@shared/ollieMascotBase";
import type { HubOllieAsset } from "@shared/hubOllies";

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
