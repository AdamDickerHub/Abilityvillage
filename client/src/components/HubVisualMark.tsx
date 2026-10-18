import { getHubMagazineVisual } from "@/data/hubMagazineVisuals";

type HubVisualMarkProps = {
  hubId: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "h-7 w-7 rounded-lg",
  md: "h-10 w-10 rounded-xl",
  lg: "h-14 w-14 rounded-2xl",
} as const;

/** A compact, readable marker for existing canonical hubs; it intentionally does not reuse full supporter badges. */
export default function HubVisualMark({ hubId, size = "md", className = "" }: HubVisualMarkProps) {
  const visual = getHubMagazineVisual(hubId);
  const Icon = visual.icon;

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center ${sizes[size]} ${className}`}
      style={{ backgroundColor: visual.wash, color: visual.accent }}
    >
      <Icon className={size === "sm" ? "h-4 w-4" : size === "md" ? "h-5 w-5" : "h-7 w-7"} strokeWidth={2.2} />
    </span>
  );
}
