import type { LucideIcon } from "lucide-react";
import {
  Accessibility,
  Baby,
  BookOpen,
  Compass,
  Cpu,
  HandHeart,
  HeartPulse,
  Home,
  Landmark,
  Medal,
  Plane,
  Scale,
  Smile,
  Sprout,
  Star,
  UsersRound,
} from "lucide-react";

export type HubSupporterArtwork = {
  src: string;
  alt: string;
};

export type HubMagazineVisual = {
  hubId: string;
  magazineLabel: string;
  icon: LucideIcon;
  accent: string;
  wash: string;
  /** Approved hub-specific supporter badges, rendered on their matching canonical hub only. */
  supporterArtworks?: readonly HubSupporterArtwork[];
};

/**
 * Presentation-only labels and compact marks for hub discovery. Canonical hub names,
 * IDs, ownership, and routes remain in shared/hubArchitecture.ts.
 */
export const HUB_MAGAZINE_VISUALS: Record<string, HubMagazineVisual> = {
  parents: { hubId: "parents", magazineLabel: "Parents & Families", icon: Baby, accent: "#0f766e", wash: "#ecfdf5" },
  caregivers: { hubId: "caregivers", magazineLabel: "Caregivers", icon: HandHeart, accent: "#0f766e", wash: "#ecfdf5" },
  "self-advocates": {
    hubId: "self-advocates", magazineLabel: "Self Advocacy & Adult Neurodiversity", icon: Accessibility, accent: "#6d28d9", wash: "#f5f3ff",
    supporterArtworks: [{
      src: "/manus-storage/adult-life-supporter-artwork_e897519b.png",
      alt: "Ability Village Adult Life & Independence Hub supporter badge.",
    }],
  },
  "foster-care": { hubId: "foster-care", magazineLabel: "Foster & Adoptive Families", icon: UsersRound, accent: "#b45309", wash: "#fffbeb" },
  veterans: {
    hubId: "veterans", magazineLabel: "Veterans & Military Families", icon: Medal, accent: "#1d4ed8", wash: "#eff6ff",
    supporterArtworks: [{
      src: "/manus-storage/veterans-supporter-artwork_a6d865a5.png",
      alt: "Ability Village Veterans & Transitions Hub supporter badge.",
    }],
  },
  education: {
    hubId: "education", magazineLabel: "Education & School Support", icon: BookOpen, accent: "#4338ca", wash: "#eef2ff",
    supporterArtworks: [
      {
        src: "/manus-storage/learning-family-supporter-artwork_c27e3edb.png",
        alt: "Ability Village Learning & Family Advocacy Hub supporter badge.",
      },
      {
        src: "/manus-storage/emotional-regulation-supporter-artwork_20086f87.png",
        alt: "Ability Village Emotional Regulation Hub supporter badge.",
      },
    ],
  },
  funding: { hubId: "funding", magazineLabel: "Funding & Benefits", icon: Landmark, accent: "#0369a1", wash: "#f0f9ff" },
  advocates: { hubId: "advocates", magazineLabel: "Rights & Advocacy", icon: Scale, accent: "#9f1239", wash: "#fff1f2" },
  dentistry: {
    hubId: "dentistry", magazineLabel: "Accessible Dental Care", icon: Smile, accent: "#0369a1", wash: "#f0f9ff",
    supporterArtworks: [{
      src: "/manus-storage/dentistry-supporter-artwork_aeedb43b.png",
      alt: "Ability Village Dentistry Hub supporter badge.",
    }],
  },
  "womens-health": {
    hubId: "womens-health", magazineLabel: "Women’s Health & Maternal Support", icon: HeartPulse, accent: "#be185d", wash: "#fdf2f8",
    supporterArtworks: [{
      src: "/manus-storage/womens-health-supporter-artwork_b8af29ea.png",
      alt: "Ability Village Women’s Health, Postpartum & NICU Hub supporter badge.",
    }],
  },
  "mens-health": {
    hubId: "mens-health", magazineLabel: "Men’s Health", icon: HeartPulse, accent: "#0f766e", wash: "#ecfdf5",
    supporterArtworks: [{
      src: "/manus-storage/nutrition-supporter-artwork_fc3aa134.png",
      alt: "Ability Village Nutrition & Health Hub supporter badge.",
    }],
  },
  "medical-tourism": { hubId: "medical-tourism", magazineLabel: "Care Travel Planning", icon: Plane, accent: "#0f766e", wash: "#ecfdf5" },
  housing: {
    hubId: "housing", magazineLabel: "Housing & Independent Living", icon: Home, accent: "#166534", wash: "#f0fdf4",
    supporterArtworks: [{
      src: "/manus-storage/housing-supporter-artwork_c4272699.png",
      alt: "Ability Village Housing Hub supporter badge.",
    }],
  },
  technology: { hubId: "technology", magazineLabel: "Assistive Technology & Communication", icon: Cpu, accent: "#7e22ce", wash: "#faf5ff" },
  volunteers: { hubId: "volunteers", magazineLabel: "Volunteering & Contributing", icon: Star, accent: "#a16207", wash: "#fefce8" },
  history: { hubId: "history", magazineLabel: "Accessible History & Storytelling", icon: Compass, accent: "#0f766e", wash: "#ecfdf5" },
  "new-roots": { hubId: "new-roots", magazineLabel: "New Roots — Newcomer Support", icon: UsersRound, accent: "#0f766e", wash: "#ecfdf5" },
  gardening: { hubId: "gardening", magazineLabel: "Accessible Gardening", icon: Sprout, accent: "#166534", wash: "#f0fdf4" },
};

export function getHubMagazineVisual(hubId: string): HubMagazineVisual {
  return HUB_MAGAZINE_VISUALS[hubId] ?? {
    hubId,
    magazineLabel: "Ability Village Resource Hub",
    icon: Compass,
    accent: "#0f766e",
    wash: "#ecfdf5",
  };
}
