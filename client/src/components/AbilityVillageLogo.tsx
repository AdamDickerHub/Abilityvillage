import { ABILITY_VILLAGE_LOGO } from "@shared/abilityVillageBrand";

type AbilityVillageLogoProps = {
  className?: string;
  loading?: "lazy" | "eager";
  sizes?: string;
};

/** Full supplied artwork; deliberately not used in any navigation header. */
export default function AbilityVillageLogo({
  className = "block w-full max-w-sm",
  loading = "lazy",
  sizes = "(max-width: 640px) calc(100vw - 48px), 600px",
}: AbilityVillageLogoProps) {
  return (
    <picture className={className} data-testid="ability-village-logo">
      <source
        type="image/webp"
        srcSet={`${ABILITY_VILLAGE_LOGO.smallSrc} 600w, ${ABILITY_VILLAGE_LOGO.src} 1200w`}
        sizes={sizes}
      />
      <img
        src={ABILITY_VILLAGE_LOGO.src}
        alt={ABILITY_VILLAGE_LOGO.alt}
        width={ABILITY_VILLAGE_LOGO.width}
        height={ABILITY_VILLAGE_LOGO.height}
        loading={loading}
        decoding="async"
        className="block h-auto w-full rounded-xl object-contain"
      />
    </picture>
  );
}
