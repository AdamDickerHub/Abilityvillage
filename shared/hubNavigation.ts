import { getGroupedPublishedHubs } from "./hubArchitecture";

/** Navigation priority only; names, membership, metadata and URLs stay authoritative. */
export const LEADING_HUB_KEY = "self-advocates" as const;

export function getPrioritizedHubGroups() {
  return getGroupedPublishedHubs()
    .map(group => ({
      ...group,
      hubs: [...group.hubs].sort((a, b) =>
        a.id === LEADING_HUB_KEY ? -1 : b.id === LEADING_HUB_KEY ? 1 : 0
      ),
    }))
    .sort((a, b) =>
      a.hubs.some(hub => hub.id === LEADING_HUB_KEY) ? -1 :
      b.hubs.some(hub => hub.id === LEADING_HUB_KEY) ? 1 : 0
    );
}
