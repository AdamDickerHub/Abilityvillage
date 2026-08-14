/**
 * The exact href props consumed by ConditionDetail’s visible support controls.
 * Keeping this page-level model pure makes it safe for both UI rendering and
 * the weekly server monitor to validate every condition guide consistently.
 */
export function getConditionDetailSupportLinkProps(conditionName: string) {
  const directoryHref = `/directory?condition=${encodeURIComponent(conditionName)}&type=Professional`;
  return {
    findSupport: {
      href: directoryHref,
      ariaLabel: `Find professional support for ${conditionName}`,
    },
    nearbyProviders: {
      href: `${directoryHref}&nearby=1`,
      ariaLabel: `Choose providers near you for ${conditionName}`,
    },
  };
}
