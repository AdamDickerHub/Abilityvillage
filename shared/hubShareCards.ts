// Link-preview cards for hub pages that have a matching ad series (made in uads.app
// from the same artwork and copy), so a shared hub link looks like its ad.
// Images are 1200x628 JPGs served from client/public/share (no redirect).
export type HubShareCard = { src: string; alt: string; width: number; height: number };

export const HUB_SHARE_CARDS: Readonly<Record<string, HubShareCard>> = {
  "/communication-accessibility": {
    src: "/share/communication-accessibility.jpg",
    alt: "Ollie the Otter with the words: Make communication work for everyone. A free Ability Village guide.",
    width: 1200, height: 628,
  },
  "/mental-health-trauma": {
    src: "/share/mental-health-trauma.jpg",
    alt: "Ollie the Otter with the words: Support for stress, trauma and burnout. In crisis? Call or text 988 (US).",
    width: 1200, height: 628,
  },
  "/santa-kindness": {
    src: "/share/santa-kindness.jpg",
    alt: "Ollie the Otter with the words: Plan an inclusive holiday. Free Ability Village ideas.",
    width: 1200, height: 628,
  },
};

export function getHubShareCard(pathname: string): HubShareCard | undefined {
  return HUB_SHARE_CARDS[pathname.replace(/\/+$/, "") || "/"];
}
