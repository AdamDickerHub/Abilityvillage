import { getHubBadge } from "@shared/hubBadges";

export default function HubBadge({ hubId, className = "w-28", loading = "lazy" }: { hubId: string; className?: string; loading?: "lazy" | "eager" }) {
  const badge = getHubBadge(hubId);
  if (!badge) return null;
  return <img data-testid={`hub-badge-${hubId}`} src={badge.src} alt={badge.alt} width={badge.width} height={badge.height} loading={loading} decoding="async" className={`block h-auto max-w-full object-contain ${className}`} style={{ maxWidth: badge.width }} />;
}
