import type { HubWebsiteContentKey } from "./hubWebsiteContent";
import { HUB_STANDARD_OLLIE } from "./ollieMascotBase";

export type HubOllieAsset = {
  src: string;
  compactSrc?: string;
  compactWidth?: number;
  compactHeight?: number;
  variant?: "standard";
  width: number;
  height: number;
  alt: string;
  hubName: string;
  sourceFilename: string;
  sourceId: string;
  artworkNote?: string;
};

const standardHubOllie = {
  src: HUB_STANDARD_OLLIE.src,
  compactSrc: HUB_STANDARD_OLLIE.compactSrc,
  width: HUB_STANDARD_OLLIE.width,
  height: HUB_STANDARD_OLLIE.height,
  compactWidth: 320,
  compactHeight: 350,
  alt: HUB_STANDARD_OLLIE.alt,
  sourceFilename: "pasted_file_n4dY4L_image.png",
  sourceId: "user-upload:pasted_file_n4dY4L_image.png",
  variant: "standard" as const,
};

// Labelled user-supplied artwork, not a provider credential or service endorsement.
export const HUB_OLLIES: Partial<Record<HubWebsiteContentKey, HubOllieAsset>> =
  {
    advocates: {
      src: "/manus-storage/ollie-advocates-hero_3eeba88b.webp",
      compactSrc: "/manus-storage/ollie-advocates-compact_2be6caa3.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Disability Rights & Advocacy artwork.",
      hubName: "Disability Rights & Advocacy",
      sourceFilename: "Ollie Otter with Scale and Badge-17.png",
      sourceId: "1pbAWCXi8KmkMJqR9pMMbY2ODKM7ri6yp",
    },
    "autism-neurodiversity": {
      src: "/manus-storage/ollie-autism-neurodiversity-hero_a8e46077.webp",
      compactSrc:
        "/manus-storage/ollie-autism-neurodiversity-compact_0e8ca187.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Autism & Neurodiversity artwork.",
      hubName: "Autism & Neurodiversity",
      sourceFilename: "Ollie Otter with Rainbow Infinity Card-18.png",
      sourceId: "1HCDuYXepFtxAmRHB7kixCHvt0rd24nyn",
    },
    "brain-health": {
      src: "/manus-storage/ollie-brain-health-hero_9dea3685.webp",
      compactSrc: "/manus-storage/ollie-brain-health-compact_dcaf5e3d.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Brain Health artwork.",
      hubName: "Brain Health",
      sourceFilename: "Ollie Otter with Brain Health Badge-3.png",
      sourceId: "11cV4Odl4c3b-zfwHc5lANcfI-8UOvMp0",
    },
    caregivers: {
      src: "/manus-storage/ollie-caregivers-hero_36aa5ad1.webp",
      compactSrc: "/manus-storage/ollie-caregivers-compact_26d9030e.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Caregiver Support artwork.",
      hubName: "Caregiver Support",
      sourceFilename: "Ollie Otter with Teal Comfort Cushion-13.png",
      sourceId: "1ikqbKM6DAxBcy-ape7v-LQ-ucsJ2oWRq",
    },
    "childrens-education": {
      src: "/manus-storage/ollie-childrens-education-hero_998e231b.webp",
      compactSrc:
        "/manus-storage/ollie-childrens-education-compact_6bcd921d.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Children’s Education & Resources artwork.",
      hubName: "Children’s Education & Resources",
      sourceFilename: "Ollie Otter’s Family Fun Cards-19.png",
      sourceId: "1OR60_0uLDwC3I8TsLj-jx4u-Rml8CUyM",
    },
    "communication-accessibility": {
      src: "/manus-storage/ollie-communication-accessibility-hero_2f5ea1b2.webp",
      compactSrc:
        "/manus-storage/ollie-communication-accessibility-compact_7b13c4eb.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Communication & Accessibility artwork.",
      hubName: "Communication & Accessibility",
      sourceFilename: "Ollie the Otter Communicates with His Board.png",
      sourceId: "1Mdubty2pc1dvKtRFlnCeICcT3L0Gj6Sr",
    },
    dentistry: {
      src: "/manus-storage/ollie-dentistry-hero_8140932f.webp",
      compactSrc: "/manus-storage/ollie-dentistry-compact_573e4735.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Accessible Dental Care artwork.",
      hubName: "Accessible Dental Care",
      sourceFilename: "Smiling Ollie the Otter with Toothbrush.png",
      sourceId: "1CQd8WKzRvCoua7C25Y8pzDPjEJL316-z",
    },
    education: {
      src: "/manus-storage/ollie-education-hero_9cf3c10e.webp",
      compactSrc: "/manus-storage/ollie-education-compact_fb7e5256.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Special Education & School Support artwork.",
      hubName: "Special Education & School Support",
      sourceFilename: "Ollie Otter with Backpack and Pencil-16.png",
      sourceId: "1Kp0Uh5xbiht5DGLBZTMMoQ75Q7m19ZJa",
    },
    "emotional-sensory-support": {
      src: "/manus-storage/ollie-emotional-sensory-support-hero_52f264c6.webp",
      compactSrc:
        "/manus-storage/ollie-emotional-sensory-support-compact_b5a1ec9b.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Emotional Regulation & Sensory Support artwork.",
      hubName: "Emotional Regulation & Sensory Support",
      sourceFilename: "Ollie Otter with Ear Defenders-2.png",
      sourceId: "1OQmA0nHUWG5aQ_vPHNNDAiWRIiU07U0T",
    },
    "fitness-movement": {
      src: "/manus-storage/ollie-fitness-movement-hero_1d81247b.webp",
      compactSrc: "/manus-storage/ollie-fitness-movement-compact_d55a039e.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Fitness & Movement artwork.",
      hubName: "Fitness & Movement",
      sourceFilename: "Ollie Otter Stretching with Teal Band-4.png",
      sourceId: "18_AKYPO8RLgtLkvqnU1a5qVgDZzqa3bB",
    },
    "foster-care": {
      src: "/manus-storage/ollie-foster-care-hero_4932e607.webp",
      compactSrc: "/manus-storage/ollie-foster-care-compact_7f3bc85e.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Foster & Adoptive Families artwork.",
      hubName: "Foster & Adoptive Families",
      sourceFilename: "Ollie Otter with a Family Album-12.png",
      sourceId: "1Ne3CTXBUCkyRrN0cT4SBywFXM5Z0eAuj",
    },
    funding: {
      src: "/manus-storage/ollie-funding-hero_4f072bb9.webp",
      compactSrc: "/manus-storage/ollie-funding-compact_40f2b9f7.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Disability Funding & Benefits artwork.",
      hubName: "Disability Funding & Benefits",
      sourceFilename: "Ollie otter funding and benefits mascot-7.png",
      sourceId: "106EvpOA5mzcQgZdWZl7zfcmLEN2ON5fd",
    },
    gardening: {
      src: "/manus-storage/ollie-gardening-hero_a78ff559.webp",
      compactSrc: "/manus-storage/ollie-gardening-compact_6996232b.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Gardening artwork.",
      hubName: "Gardening",
      sourceFilename: "Ollie Otter Gardening with a Seedling-8.png",
      sourceId: "1QmTEC4UEDIpD1W9aUSdiWv9LGNDVKHdz",
    },
    "health-nutrition": {
      src: "/manus-storage/ollie-health-nutrition-hero_64607b7b.webp",
      compactSrc: "/manus-storage/ollie-health-nutrition-compact_b1f730b8.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Health & Nutrition artwork.",
      hubName: "Health & Nutrition",
      sourceFilename: "Ollie Otter's Healthy Veggie Basket-9.png",
      sourceId: "1KPXAcSP8GIZ7KS0-NJBnXzG5HzVRKiOO",
    },
    history: {
      src: "/manus-storage/ollie-history-hero_2ff7b0ed.webp",
      compactSrc: "/manus-storage/ollie-history-compact_2d2e9911.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Disability History & Stories artwork.",
      hubName: "Disability History & Stories",
      sourceFilename: "Ollie Otter with Storybook Crest-6.png",
      sourceId: "1TsVtpVXtmhZWHKARzHF5oru32jjBy_mz",
    },
    housing: {
      src: "/manus-storage/ollie-housing-hero_e2943183.webp",
      compactSrc: "/manus-storage/ollie-housing-compact_9125122f.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Housing & Independent Living artwork.",
      hubName: "Housing & Independent Living",
      sourceFilename: "Ollie Otter with Accessible House-10.png",
      sourceId: "1pbDbLjrs7FE3HVJ1KUuhKGNO2bNFWszf",
    },
    "medical-tourism": {
      src: "/manus-storage/ollie-medical-tourism-hero_8e565476.webp",
      compactSrc: "/manus-storage/ollie-medical-tourism-compact_de5e4a96.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Accessible Travel & Medical Travel artwork.",
      hubName: "Accessible Travel & Medical Travel",
      sourceFilename: "Ollie Otter’s Care Travel Checklist-11.png",
      sourceId: "1ToP3S_8bCpaeTBtATmGp5Kz9AiLs8fI9",
    },
    "mens-health": {
      src: "/manus-storage/ollie-mens-health-hero_4376450e.webp",
      compactSrc: "/manus-storage/ollie-mens-health-compact_4e14103a.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Men’s Health artwork.",
      hubName: "Men’s Health",
      sourceFilename: "Ollie Otter with Health Checkup Calendar-14.png",
      sourceId: "162qlaynuO59mX9-yWSr4rWGKIro_8Prs",
    },
    "mental-health-trauma": {
      src: "/manus-storage/ollie-mental-health-trauma-hero_d7271aeb.webp",
      compactSrc:
        "/manus-storage/ollie-mental-health-trauma-compact_0c7bbee9.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Mental Health & Trauma artwork.",
      hubName: "Mental Health & Trauma",
      sourceFilename: "Ollie Otter Holding a Heart Notebook-1.png",
      sourceId: "181tZTz4AEk7cFujnwbR_vLOPw_W37XAZ",
    },
    "new-roots": {
      src: "/manus-storage/ollie-new-roots-hero_4252f983.webp",
      compactSrc: "/manus-storage/ollie-new-roots-compact_aa8c93aa.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied New Roots — Newcomer Support artwork.",
      hubName: "New Roots — Newcomer Support",
      sourceFilename: "Ollie Otter’s New Roots Welcome-15.png",
      sourceId: "1m4rH7ZQ2sXNy6lTfQL5I4OkDxyiH0xop",
    },
    parents: {
      src: "/manus-storage/ollie-parents-hero_180f7f12.webp",
      compactSrc: "/manus-storage/ollie-parents-compact_f454a8ff.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Parents & Families artwork.",
      hubName: "Parents & Families",
      sourceFilename: "Ollie Otter Holding a Family Portrait-5.png",
      sourceId: "1fJtyc8nbgupTuAxTCU51BPsY7sO4oHxw",
    },
    "santa-kindness": {
      src: "/manus-storage/ollie-santa-kindness-hero_b3c135b3.webp",
      compactSrc: "/manus-storage/ollie-santa-kindness-compact_30404931.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Santa, Kindness & Inclusion artwork.",
      hubName: "Santa, Kindness & Inclusion",
      sourceFilename: "Ollie’s Christmas Card for Santa.png",
      sourceId: "1N3Lb35GObl9qfZWDYlQNaxdu1PEYIlFW",
    },
    "self-advocates": {
      src: "/manus-storage/ollie-neurodiversity-mask-hero_509e5354.webp",
      compactSrc:
        "/manus-storage/ollie-neurodiversity-mask-compact_5f6d7d4d.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, holding a mask and wearing a chest emblem for Neurodivergent Adults & Self-Advocacy.",
      hubName: "Neurodivergent Adults & Self-Advocacy",
      sourceFilename: "pasted_file_CDJDyC_image.png",
      sourceId: "user-upload:pasted_file_CDJDyC_image.png",
    },
    "travel-recreation": {
      src: "/manus-storage/ollie-travel-recreation-hero_e1405105.webp",
      compactSrc:
        "/manus-storage/ollie-travel-recreation-compact_2d91472e.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Travel & Recreation artwork.",
      hubName: "Travel & Recreation",
      sourceFilename: "Ollie Otter with Binoculars and Map-23.png",
      sourceId: "14sB_WumUv48qzSfCA3HaDOOn6p1z8z8T",
    },
    veterans: {
      src: "/manus-storage/ollie-veterans-hero_1180a9fb.webp",
      compactSrc: "/manus-storage/ollie-veterans-compact_6e0ed8af.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Veterans & Military Families artwork.",
      hubName: "Veterans & Military Families",
      sourceFilename: "Ollie Otter with Folded Flag-24.png",
      sourceId: "1EHI1V-mdkG86KvVVpfclgkqPRO9mQx2H",
    },
    volunteers: {
      src: "/manus-storage/ollie-volunteers-hero_75bde286.webp",
      compactSrc: "/manus-storage/ollie-volunteers-compact_e0b24005.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Volunteer & Contribute artwork.",
      hubName: "Volunteer & Contribute",
      sourceFilename: "Ollie Otter’s Heartfelt Donation Box-21.png",
      sourceId: "1DEBs1Dtj8bgR4svS6PpdEku3ZNi2h0XC",
    },
    "wandering-safety": {
      src: "/manus-storage/ollie-wandering-safely-back-home-hero_6a85b4d5.webp",
      compactSrc:
        "/manus-storage/ollie-wandering-safely-back-home-compact_65ea8416.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, holding a Safely Back Home sign with example contact details for Wandering & Elopement Safety.",
      hubName: "Wandering & Elopement Safety",
      sourceFilename: "pasted_file_tZ5B0P_image.png",
      sourceId: "user-upload:pasted_file_tZ5B0P_image.png",
      artworkNote:
        "The phone number, location and ID on Ollie’s sign are examples only—not real contact details.",
    },
    "womens-health": {
      src: "/manus-storage/ollie-womens-health-hero_11818741.webp",
      compactSrc: "/manus-storage/ollie-womens-health-compact_d1414f5d.webp",
      width: 800,
      height: 960,
      alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Women’s Health & Pregnancy artwork.",
      hubName: "Women’s Health & Pregnancy",
      sourceFilename: "Ollie Otter with baby and journal-25.png",
      sourceId: "1Zcf5EQWFryFt4fqQ_voWtfP3gapcqphM",
    },
    "kinship-care": { ...standardHubOllie, hubName: "Kinship Care" },
    technology: {
      ...standardHubOllie,
      hubName: "Assistive Technology & Communication",
    },
  };

export const PROGRAM_OLLIES = {
  aiNextChapter: {
    src: "/manus-storage/ollie-program-ai-next-chapter-hero_7bdf896e.webp",
    compactSrc:
      "/manus-storage/ollie-program-ai-next-chapter-compact_829f2d9f.webp",
    width: 800,
    height: 960,
    alt: "Ollie the Otter, Ability Village’s mascot, in the supplied Veterans AI & Next Chapter artwork.",
    hubName: "Veterans AI & Next Chapter",
    sourceFilename: "Ollie Otter with Planner and Veteran Crest-27.png",
    sourceId: "1Gi_oHmwRsmlFxdE4I4VTCbIkANs0aAlT",
  },
  entrepreneurship: {
    src: "/manus-storage/ollie-veteran-business-hero_b24e25f4.webp",
    compactSrc: "/manus-storage/ollie-veteran-business-compact_40570324.webp",
    width: 800,
    height: 960,
    alt: "Ollie the Otter, Ability Village’s mascot, holding a business-plan notebook for Veteran Entrepreneurship & Business Development.",
    hubName: "Veteran Entrepreneurship & Business Development",
    sourceFilename: "pasted_file_Wom6F5_image.png",
    sourceId: "user-upload:pasted_file_Wom6F5_image.png",
  },
} satisfies Record<"entrepreneurship" | "aiNextChapter", HubOllieAsset>;

// User explicitly approved standard Ollie for both hubs on November 19, 2026.
export const HUB_OLLIE_STANDARD_KEYS = ["kinship-care", "technology"] as const;
export const HUB_OLLIE_MISSING_KEYS = [] as const;
export const HUB_OLLIE_SOURCE_FOLDER =
  "https://drive.google.com/drive/folders/1tXO9eWBQ7FTOpR7R3DQtfP_mexTF3vFC";

export function getHubOllie(
  key: HubWebsiteContentKey | string
): HubOllieAsset | undefined {
  return Object.prototype.hasOwnProperty.call(HUB_OLLIES, key)
    ? HUB_OLLIES[key as HubWebsiteContentKey]
    : undefined;
}
