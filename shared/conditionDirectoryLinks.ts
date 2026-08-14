/**
 * Canonical condition-page directory destinations. Both the visible condition
 * page and the read-only weekly monitor consume this contract.
 */
export function getConditionDirectoryLinks(conditionName: string) {
  const base = `/directory?condition=${encodeURIComponent(conditionName)}&type=Professional`;
  return {
    findSupport: base,
    nearbyProviders: `${base}&nearby=1`,
  };
}
