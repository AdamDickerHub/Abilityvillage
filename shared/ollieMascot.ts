import { getHubOllie } from "./hubOllies";
export { OLLIE_MASCOT } from "./ollieMascotBase";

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
