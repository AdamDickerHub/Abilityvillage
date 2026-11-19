import type { HubOllieAsset } from "@shared/hubOllies";

/** Supplied mascot artwork only; never a provider credential or interactive adviser. */
export default function HubOllieImage({
  asset,
  compact = false,
  testId = "hub-ollie-image",
}: {
  asset: HubOllieAsset;
  compact?: boolean;
  testId?: string;
}) {
  return (
    <img
      data-testid={testId}
      src={compact ? (asset.compactSrc ?? asset.src) : asset.src}
      alt={asset.alt}
      width={
        compact && asset.compactSrc ? (asset.compactWidth ?? 320) : asset.width
      }
      height={
        compact && asset.compactSrc
          ? (asset.compactHeight ?? 384)
          : asset.height
      }
      loading={compact ? "lazy" : "eager"}
      fetchPriority={compact ? undefined : "high"}
      decoding="async"
      className={
        compact
          ? "block h-auto w-[110px] max-w-full object-contain"
          : "block h-auto w-[240px] max-w-full object-contain lg:w-[360px]"
      }
    />
  );
}
