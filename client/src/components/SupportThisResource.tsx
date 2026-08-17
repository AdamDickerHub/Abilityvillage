import { HeartHandshake } from "lucide-react";
import { DonationPendingPanel } from "./DonationPendingPanel";
import { trpc } from "@/lib/trpc";

export function SupportThisResource({ pagePath }: { pagePath: string }) {
  const { data } = trpc.fundraising.resourceCta.useQuery({ pagePath });
  if (!data?.active) return null;
  return <div className="my-10"><DonationPendingPanel compact campaignSlug={String(data.campaignSlug ?? "build-the-village")} headline={String(data.headline)} body={String(data.body)} /></div>;
}
