import type { LucideIcon } from "lucide-react";
import { Accessibility, Baby, BookOpen, Compass, Cpu, HandHeart, HeartPulse, Home, Landmark, Medal, Plane, PiggyBank, Scale, Smile, Sprout, Star, Sun, UsersRound } from "lucide-react";
import { ADDITIONAL_HUB_NAMES as ADDITIONAL_HUBS } from "@shared/hubNavIndex";
import { getHubBadge } from "@shared/hubBadges";

export type HubSupporterArtwork = { src: string; alt: string };
export type HubMagazineVisual = {
  hubId: string;
  magazineLabel: string;
  icon: LucideIcon;
  accent: string;
  wash: string;
  supporterArtworks?: readonly HubSupporterArtwork[];
};

const BASE_VISUALS: Record<string, HubMagazineVisual> = {
  parents: { hubId: "parents", magazineLabel: "Parents & Families", icon: Baby, accent: "#0f766e", wash: "#ecfdf5" },
  caregivers: { hubId: "caregivers", magazineLabel: "Caregivers", icon: HandHeart, accent: "#0f766e", wash: "#ecfdf5" },
  "self-advocates": { hubId: "self-advocates", magazineLabel: "Self Advocacy & Adult Neurodiversity", icon: Accessibility, accent: "#6d28d9", wash: "#f5f3ff" },
  "foster-care": { hubId: "foster-care", magazineLabel: "Foster & Adoptive Families", icon: UsersRound, accent: "#b45309", wash: "#fffbeb" },
  veterans: { hubId: "veterans", magazineLabel: "Veterans & Military Families", icon: Medal, accent: "#1d4ed8", wash: "#eff6ff" },
  education: { hubId: "education", magazineLabel: "Education & School Support", icon: BookOpen, accent: "#4338ca", wash: "#eef2ff" },
  funding: { hubId: "funding", magazineLabel: "Funding & Benefits", icon: Landmark, accent: "#0369a1", wash: "#f0f9ff" },
  advocates: { hubId: "advocates", magazineLabel: "Rights & Advocacy", icon: Scale, accent: "#9f1239", wash: "#fff1f2" },
  dentistry: { hubId: "dentistry", magazineLabel: "Accessible Dental Care", icon: Smile, accent: "#0369a1", wash: "#f0f9ff" },
  "womens-health": { hubId: "womens-health", magazineLabel: "Women’s Health & Maternal Support", icon: HeartPulse, accent: "#be185d", wash: "#fdf2f8" },
  "mens-health": { hubId: "mens-health", magazineLabel: "Men’s Health", icon: HeartPulse, accent: "#0f766e", wash: "#ecfdf5" },
  "medical-tourism": { hubId: "medical-tourism", magazineLabel: "Care Travel Planning", icon: Plane, accent: "#0f766e", wash: "#ecfdf5" },
  housing: { hubId: "housing", magazineLabel: "Housing & Independent Living", icon: Home, accent: "#166534", wash: "#f0fdf4" },
  technology: { hubId: "technology", magazineLabel: "Assistive Technology & Communication", icon: Cpu, accent: "#7e22ce", wash: "#faf5ff" },
  volunteers: { hubId: "volunteers", magazineLabel: "Volunteering & Contributing", icon: Star, accent: "#a16207", wash: "#fefce8" },
  history: { hubId: "history", magazineLabel: "Accessible History & Storytelling", icon: Compass, accent: "#0f766e", wash: "#ecfdf5" },
  "new-roots": { hubId: "new-roots", magazineLabel: "New Roots — Newcomer Support", icon: UsersRound, accent: "#0f766e", wash: "#ecfdf5" },
  gardening: { hubId: "gardening", magazineLabel: "Gardening", icon: Sprout, accent: "#166534", wash: "#f0fdf4" },
  faith: { hubId: "faith", magazineLabel: "Faith & Belonging", icon: Sun, accent: "#a16207", wash: "#fefce8" },
  finance: { hubId: "finance", magazineLabel: "Finance & Money Planning", icon: PiggyBank, accent: "#0369a1", wash: "#f0f9ff" },
};

/** Labels do not imply provider approval. Each supplied badge belongs to exactly one matching hub. */
export const HUB_MAGAZINE_VISUALS: Record<string, HubMagazineVisual> = Object.fromEntries([
  ...Object.values(BASE_VISUALS),
  ...ADDITIONAL_HUBS.map(hub => ({ hubId: hub.id, magazineLabel: hub.name, icon: Compass, accent: "#0f766e", wash: "#ecfdf5" })),
].map(visual => {
  const badge = getHubBadge(visual.hubId);
  return [visual.hubId, { ...visual, supporterArtworks: badge ? [{ src: badge.src, alt: badge.alt }] : undefined }];
}));

export function getHubMagazineVisual(hubId: string): HubMagazineVisual {
  return HUB_MAGAZINE_VISUALS[hubId] ?? { hubId, magazineLabel: "Ability Village Resource Hub", icon: Compass, accent: "#0f766e", wash: "#ecfdf5" };
}
