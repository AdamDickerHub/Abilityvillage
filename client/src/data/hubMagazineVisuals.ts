import type { LucideIcon } from "lucide-react";
import {
  Accessibility,
  Baby,
  BookOpen,
  Brain,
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
  Star,
  UsersRound,
} from "lucide-react";

export type ArtworkReviewStatus = "supplied-review-required" | "simplified-treatment";

export type HubMagazineVisual = {
  hubId: string;
  magazineLabel: string;
  icon: LucideIcon;
  accent: string;
  wash: string;
  status: ArtworkReviewStatus;
  supporterArtwork?: {
    src: string;
    alt: string;
  };
};

/**
 * Presentation-only labels and marks for the magazine preview and hub discovery.
 * Canonical hub names, IDs, ownership, and routes stay in shared/hubArchitecture.ts.
 */
export const HUB_MAGAZINE_VISUALS: Record<string, HubMagazineVisual> = {
  parents: {
    hubId: "parents",
    magazineLabel: "Parents & Families",
    icon: Baby,
    accent: "#0f766e",
    wash: "#ecfdf5",
    status: "simplified-treatment",
  },
  caregivers: {
    hubId: "caregivers",
    magazineLabel: "Caregivers",
    icon: HandHeart,
    accent: "#0f766e",
    wash: "#ecfdf5",
    status: "simplified-treatment",
  },
  "self-advocates": {
    hubId: "self-advocates",
    magazineLabel: "Self Advocacy & Adult Neurodiversity",
    icon: Accessibility,
    accent: "#6d28d9",
    wash: "#f5f3ff",
    status: "supplied-review-required",
    supporterArtwork: {
      src: "/manus-storage/adult-life-supporter-artwork_e897519b.png",
      alt: "Submitted supporter artwork reading Ability Village Adult Life & Independence Hub.",
    },
  },
  "foster-care": {
    hubId: "foster-care",
    magazineLabel: "Foster & Adoptive Families",
    icon: UsersRound,
    accent: "#b45309",
    wash: "#fffbeb",
    status: "simplified-treatment",
  },
  veterans: {
    hubId: "veterans",
    magazineLabel: "Veterans & Military Families",
    icon: Medal,
    accent: "#1d4ed8",
    wash: "#eff6ff",
    status: "supplied-review-required",
    supporterArtwork: {
      src: "/manus-storage/veterans-supporter-artwork_a6d865a5.png",
      alt: "Submitted supporter artwork reading Ability Village Veterans & Transitions Hub.",
    },
  },
  education: {
    hubId: "education",
    magazineLabel: "Education & School Support",
    icon: BookOpen,
    accent: "#4338ca",
    wash: "#eef2ff",
    status: "supplied-review-required",
    supporterArtwork: {
      src: "/manus-storage/learning-family-supporter-artwork_c27e3edb.png",
      alt: "Submitted supporter artwork reading Ability Village Learning & Family Advocacy Hub.",
    },
  },
  funding: {
    hubId: "funding",
    magazineLabel: "Funding & Benefits",
    icon: Landmark,
    accent: "#0369a1",
    wash: "#f0f9ff",
    status: "simplified-treatment",
  },
  advocates: {
    hubId: "advocates",
    magazineLabel: "Rights & Advocacy",
    icon: Scale,
    accent: "#9f1239",
    wash: "#fff1f2",
    status: "simplified-treatment",
  },
  dentistry: {
    hubId: "dentistry",
    magazineLabel: "Accessible Dental Care",
    icon: Smile,
    accent: "#0369a1",
    wash: "#f0f9ff",
    status: "supplied-review-required",
    supporterArtwork: {
      src: "/manus-storage/dentistry-supporter-artwork_aeedb43b.png",
      alt: "Submitted supporter artwork reading Ability Village Dentistry Hub.",
    },
  },
  "womens-health": {
    hubId: "womens-health",
    magazineLabel: "Women’s Health & Maternal Support",
    icon: HeartPulse,
    accent: "#be185d",
    wash: "#fdf2f8",
    status: "supplied-review-required",
    supporterArtwork: {
      src: "/manus-storage/womens-health-supporter-artwork_b8af29ea.png",
      alt: "Submitted supporter artwork reading Ability Village Women’s Health, Postpartum & NICU Hub.",
    },
  },
  "mens-health": {
    hubId: "mens-health",
    magazineLabel: "Men’s Health",
    icon: HeartPulse,
    accent: "#0f766e",
    wash: "#ecfdf5",
    status: "simplified-treatment",
  },
  "medical-tourism": {
    hubId: "medical-tourism",
    magazineLabel: "Care Travel Planning",
    icon: Plane,
    accent: "#0f766e",
    wash: "#ecfdf5",
    status: "simplified-treatment",
  },
  housing: {
    hubId: "housing",
    magazineLabel: "Housing & Independent Living",
    icon: Home,
    accent: "#166534",
    wash: "#f0fdf4",
    status: "supplied-review-required",
    supporterArtwork: {
      src: "/manus-storage/housing-supporter-artwork_c4272699.png",
      alt: "Submitted supporter artwork reading Ability Village Housing Hub.",
    },
  },
  technology: {
    hubId: "technology",
    magazineLabel: "Assistive Technology & Communication",
    icon: Cpu,
    accent: "#7e22ce",
    wash: "#faf5ff",
    status: "simplified-treatment",
  },
  volunteers: {
    hubId: "volunteers",
    magazineLabel: "Volunteering & Contributing",
    icon: Star,
    accent: "#a16207",
    wash: "#fefce8",
    status: "simplified-treatment",
  },
  history: {
    hubId: "history",
    magazineLabel: "Accessible History & Storytelling",
    icon: Compass,
    accent: "#0f766e",
    wash: "#ecfdf5",
    status: "simplified-treatment",
  },
};

export const MAGAZINE_COLLECTIONS = [
  {
    id: "emotional-regulation",
    title: "Emotional Regulation & Education",
    eyebrow: "Proposed cross-hub editorial theme",
    description: "A reviewed editorial collection that could connect school support, family preparation, and caregiver tools. It is not a new service or a replacement for existing hubs.",
    src: "/manus-storage/emotional-regulation-supporter-artwork_20086f87.png",
    alt: "Submitted supporter artwork reading Ability Village Emotional Regulation Hub.",
    hubIds: ["education", "parents", "caregivers"],
  },
  {
    id: "nutrition-health",
    title: "Nutrition & Health",
    eyebrow: "Proposed cross-hub editorial theme",
    description: "A future editorial collection for reviewed wellbeing information across existing health and family pathways. It does not create a new Nutrition Hub or medical-service claim.",
    src: "/manus-storage/nutrition-supporter-artwork_fc3aa134.png",
    alt: "Submitted supporter artwork reading Ability Village Nutrition & Health Hub.",
    hubIds: ["womens-health", "mens-health", "dentistry", "caregivers"],
  },
] as const;

export function getHubMagazineVisual(hubId: string): HubMagazineVisual {
  return HUB_MAGAZINE_VISUALS[hubId] ?? {
    hubId,
    magazineLabel: "Ability Village Resource Hub",
    icon: Compass,
    accent: "#0f766e",
    wash: "#ecfdf5",
    status: "simplified-treatment",
  };
}
