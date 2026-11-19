import { getHubOllie } from "./hubOllies";

/** User-designated mascot; separate from the existing logo and hub badges. */
export const OLLIE_MASCOT = {
  name: "Ollie the Otter",
  role: "Ability Village mascot",
  src: "/manus-storage/ollie-the-otter_43ab5e1d.webp",
  compactSrc: "/manus-storage/ollie-the-otter-compact_54ec1aa1.webp",
  width: 1199,
  height: 1312,
  alt: "Ollie the Otter, Ability Village’s mascot, smiling and waving while wearing a red scarf.",
} as const;

const dentalOllie = getHubOllie("dentistry")!;
export const OLLIE_DENTAL_MASCOT = {
  src: dentalOllie.compactSrc!,
  heroSrc: dentalOllie.src,
  heroWidth: 800,
  heroHeight: 960,
  width: 320,
  height: 384,
  alt: "Ollie the Otter, Ability Village’s mascot, holding a blue toothbrush for the Dental Hub.",
} as const;
