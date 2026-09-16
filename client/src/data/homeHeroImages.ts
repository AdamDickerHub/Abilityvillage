export type HomeHeroImageChoice = {
  value: string;
  label: string;
  alt: string;
  objectPosition?: string;
  transform?: string;
};

export const HOME_HERO_IMAGE_CHOICES: readonly HomeHeroImageChoice[] = [
  {
    value: "/manus-storage/ability-village-hero-optimized_05e6b5a4.webp",
    label: "Community support gathering",
    alt: "Diverse families and individuals with disabilities supported by Ability Village",
  },
  {
    value: "/manus-storage/justin-gonyea-bocce-hero_71b3d42f.jpeg",
    label: "Justin Gonyea · Bocce athlete",
    alt: "Justin Gonyea standing outdoors in a blue polo shirt with a red-ribbon medal",
    objectPosition: "50% top",
    transform: "translateX(7%) scale(1.23)",
  },
] as const;

export const getHomeHeroImageChoice = (value: string): HomeHeroImageChoice | undefined =>
  HOME_HERO_IMAGE_CHOICES.find((choice) => choice.value === value);
