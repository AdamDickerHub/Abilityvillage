export const FAITH_HUB = {
  id: "faith",
  name: "Faith Hub",
  rootPath: "/faith",
  seoTitle:
    "Faith, Disability Inclusion & Accessible Worship | Ability Village",
  description:
    "Practical disability inclusion for faith communities: plan an accessible visit, welcome families, and improve communication, sensory and physical access. Watch Gabe Self’s video.",
  tagline: "Belonging begins with listening.",
  accentColor: "#614127",
  reviewedAt: "2026-12-03",
  reviewLabel: "December 3, 2026",
  shareImage: "/manus-storage/ability-village-link-preview_aa85d366.jpg",
} as const;

export const FAITH_VIDEO = {
  id: "6vrav3r4dO4",
  title: "What do I need as a church to host EVERYONE?",
  url: "https://www.youtube.com/watch?v=6vrav3r4dO4",
  embedUrl:
    "https://www.youtube-nocookie.com/embed/6vrav3r4dO4?rel=0&playsinline=1",
  speaker: "Gabe Self",
  publisher: "Give Back To Make A Difference",
  publisherUrl: "https://www.youtube.com/@coachofpositivity",
  poster: "/manus-storage/public/gabe-self-faith-video_c7d05f4b.jpg",
  posterAlt:
    "Gabe Self speaking in a video with Ability Village Faith Hub artwork behind him.",
} as const;

export const FAITH_STARTING_POINTS = [
  {
    id: "visiting",
    title: "I’m visiting or supporting someone",
    description:
      "Ask about access before you go, share only what you choose, and plan a visit on your terms.",
    action: "Plan a visit",
    href: "/faith#plan-a-visit",
  },
  {
    id: "welcoming",
    title: "I help lead a faith community",
    description:
      "Work with disabled people and families to remove barriers, not just invite them through the door.",
    action: "Make your gathering more welcoming",
    href: "/faith#welcome-everyone",
  },
  {
    id: "learning",
    title: "I want practical ideas",
    description:
      "Watch Gabe Self’s church-focused conversation, then explore clearly labeled accessibility resources.",
    action: "Watch the featured video",
    href: "/faith#featured-video",
  },
] as const;

export const FAITH_CHECKLIST = [
  {
    id: "ask",
    title: "Listen and agree on support",
    description:
      "Ask people directly what would make participation easier. Confirm who will respond to access requests; do not require a public explanation of someone’s disability.",
  },
  {
    id: "arrival",
    title: "Check the whole route",
    description:
      "Confirm drop-off, parking, step-free entrances, paths, doors and seating. Leave wheelchair spaces alongside family or friends, with clear routes rather than seating in aisles.",
  },
  {
    id: "facilities",
    title: "Describe the facilities honestly",
    description:
      "Check accessible toilets and whether any adult changing facilities are available. Share actual features and limitations in advance; do not improvise personal-care or lifting arrangements.",
  },
  {
    id: "communication",
    title: "Offer more than one way to participate",
    description:
      "Provide accessible digital or large-print materials, microphones and clear information. Discuss captions, interpretation, assistive listening and communication-device access with participants.",
  },
  {
    id: "sensory",
    title: "Make room for sensory choice",
    description:
      "Explain loud music, lighting and crowded moments beforehand. Offer a quieter space and flexible breaks without requiring people to leave the main gathering or join a separate program.",
  },
  {
    id: "follow-up",
    title: "Prepare people and keep improving",
    description:
      "Brief staff and volunteers, review accessible emergency arrangements, and invite feedback. Ask before touching someone, moving a mobility aid, offering prayer or sharing their story.",
  },
] as const;

export const FAITH_RESOURCES = [
  {
    id: "w3c",
    title: "Making Events Accessible",
    url: "https://www.w3.org/WAI/teach-advocate/accessible-presentations/",
    publisher: "W3C Web Accessibility Initiative",
    scope: "General guidance · international · not faith-specific",
    description:
      "Practical planning for accessible in-person, remote and hybrid events: venues, advance materials, microphones, captions, interpretation and presentation pace.",
    note: "Public guidance is free to read. Local services, equipment and support may have costs; confirm them with the provider.",
  },
  {
    id: "church-of-england",
    title: "Accessibility of church buildings",
    url: "https://www.churchofengland.org/resources/parishes/buildings-and-churchyards/accessibility-church-buildings",
    publisher: "The Church of England",
    scope: "Christian / Anglican · England",
    description:
      "Guidance on consulting disabled people, reviewing access to buildings and activities, and prioritizing changes, including paths, toilets, hearing support and large-print materials.",
    note: "Free public guidance. Legal references and church-building permissions apply to its English context, not every country or faith tradition.",
  },
  {
    id: "can",
    title: "Quick Checklist — a discussion starter",
    url: "https://canaccess.org/accessibility/quick-checklist/",
    publisher: "Congregational Accessibility Network",
    scope: "Church / ministry context · United States · legacy reference",
    description:
      "A starting point for conversations about mobility, hearing and language, vision, and support. It is not a complete access assessment or certification.",
    note: "The readable reference page says its survey tools are being withdrawn. Do not rely on an active survey, download or accreditation service.",
  },
] as const;

export const FAITH_RELATED_HUBS = [
  {
    title: "Communication & Accessibility",
    href: "/communication-accessibility",
    description: "Explore communication choices and practical access supports.",
  },
  {
    title: "Emotional Regulation & Sensory Support",
    href: "/emotional-sensory-support",
    description: "Plan comfort, choice and sensory needs with the person.",
  },
  {
    title: "Parents & Families",
    href: "/parents",
    description: "Find support for family routines and changing needs.",
  },
  {
    title: "Caregiver Support",
    href: "/caregivers",
    description: "Make room for the needs of caregivers and supporters.",
  },
] as const;

/** User-supplied December 3 drafts; the welcome script remains a recording draft, not a published video. */
export const FAITH_DIVISION = {
  name: "Christian Division",
  leader: "Gabe Self",
  verse: "Here am I; send me.",
  verseReference: "Isaiah 6:8",
  invitationHref: "/contact",
  welcomeRecordingStatus:
    "Gabe’s welcome recording is planned. The supplied script is for his review; no new welcome video has been recorded or added here.",
  sourceUrl:
    "https://drive.google.com/file/d/1ia_cVktqqsNgIOTZl38hUos_DVY6amk7/view",
} as const;

export const FAITH_VISIT_GUIDE = {
  path: "/faith/before-you-visit",
  title: "Before You Visit",
  seoTitle:
    "Before You Visit — Accessible Church Family Guide | Ability Village",
  description:
    "Choose practical questions about church access, sensory needs, communication and children’s programs. Prepare a first visit on your family’s terms with Ability Village’s Faith Hub.",
  downloadUrl:
    "/manus-storage/public/before-you-visit-family-guide_7db04839.docx",
  sourceUrl:
    "https://drive.google.com/file/d/1EVKkf3MfQ7GgFKDXLr3e2j06VR1d_W0m/view",
  script:
    "Hi, we’re thinking about visiting this Sunday. We’d like to know what to expect and talk through a couple of access needs. We may need seating near an exit and a quieter place to take a break. Could you tell me what’s available and who we can check in with when we arrive?",
  questions: [
    "Can you share the service order, typical length, and what the music or lighting is like?",
    "Where are the accessible entrance, parking, seating, and restrooms?",
    "Is there a quiet place to take a break? Can we leave and return during the service?",
    "Are captions, assistive listening devices, sign language interpretation, or large-print materials available?",
    "Can participants use communication devices, headphones, and other supports during worship and activities?",
    "If we’re interested in the children’s program, can we meet the leader or see the room first? Can a caregiver stay if requested?",
  ],
} as const;

export function getFaithGuideMetadata(path: string) {
  if (path !== FAITH_VISIT_GUIDE.path) return undefined;
  return {
    title: FAITH_VISIT_GUIDE.seoTitle,
    description: FAITH_VISIT_GUIDE.description,
    image: `https://abilityvillage.com${FAITH_HUB.shareImage}`,
    imageAlt: "Ability Village Before You Visit family guide",
    imageWidth: 1200,
    imageHeight: 630,
  };
}
