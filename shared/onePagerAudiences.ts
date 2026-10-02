export type OnePagerAudienceKey = "families" | "veterans" | "professionals";

export type OnePagerAudienceProfile = {
  key: OnePagerAudienceKey;
  label: string;
  path: string;
  eyebrow: string;
  title: string;
  description: string;
  primaryAction: string;
  primaryHref: string;
  primaryTarget: string;
  secondaryAction: string;
  secondaryHref: string;
  featuredHubIds: readonly string[];
  highlights: readonly { title: string; copy: string }[];
  partnerNote: string;
};

export const ONE_PAGER_AUDIENCES: Record<OnePagerAudienceKey, OnePagerAudienceProfile> = {
  families: {
    key: "families",
    label: "Families",
    path: "/about/one-pager/families",
    eyebrow: "A practical family starting point",
    title: "A clearer way to find support for your family.",
    description: "Ability Village helps families turn a new question, diagnosis, school concern, care need, or life transition into understandable next steps—without expecting anyone to navigate every system alone.",
    primaryAction: "Find your family’s next step",
    primaryHref: "/start-with-your-situation",
    primaryTarget: "start-here",
    secondaryAction: "Explore family resources",
    secondaryHref: "/parents",
    featuredHubIds: ["parents", "caregivers", "education", "funding", "housing", "foster-care"],
    highlights: [
      { title: "Start with what is happening now", copy: "Use situation-first paths when the right category is not obvious yet." },
      { title: "Prepare for school and care conversations", copy: "Find question lists, planning guides, rights information, and practical tools." },
      { title: "Keep support connected as needs change", copy: "Move between family, education, health, funding, and community resources without starting over." },
    ],
    partnerNote: "For family-serving organizations, Ability Village offers a clear way to point caregivers toward practical, accessible starting paths.",
  },
  veterans: {
    key: "veterans",
    label: "Veterans & military families",
    path: "/about/one-pager/veterans",
    eyebrow: "Support for service, transition, and family life",
    title: "Veteran support should be easier to navigate.",
    description: "Ability Village brings together benefit navigation, transition planning, health, family support, employment, housing, and local discovery so veterans and the people who support them can choose a more informed next step.",
    primaryAction: "Open the Veterans Resource Hub",
    primaryHref: "/veterans",
    primaryTarget: "hub:veterans",
    secondaryAction: "Explore veteran support pathways",
    secondaryHref: "/veterans/benefits",
    featuredHubIds: ["veterans", "housing", "advocates", "caregivers", "mens-health", "womens-health"],
    highlights: [
      { title: "Connect benefits with real-life decisions", copy: "Use guides that pair benefits information with housing, health, employment, and family needs." },
      { title: "Make transition planning more practical", copy: "Find focused pathways for civilian transition, caregiving, mental health, and community connection." },
      { title: "Support the whole household", copy: "Veteran-specific resources connect with broader family, caregiver, and accessibility support when appropriate." },
    ],
    partnerNote: "Veteran-serving organizations can use Ability Village to help people orient across benefits, care, family, transition, and community pathways.",
  },
  professionals: {
    key: "professionals",
    label: "Professionals & community partners",
    path: "/about/one-pager/professionals",
    eyebrow: "A clearer bridge from referral to next step",
    title: "Help people leave with a clearer path forward.",
    description: "Ability Village is a practical complement to professional care, education, advocacy, and community work—giving people a structured way to understand options, prepare questions, and discover published support resources.",
    primaryAction: "Explore the support directory",
    primaryHref: "/directory",
    primaryTarget: "directory",
    secondaryAction: "Partner with Ability Village",
    secondaryHref: "/contact?type=partner",
    featuredHubIds: ["education", "advocates", "technology", "dentistry", "medical-tourism", "funding"],
    highlights: [
      { title: "Extend the support conversation", copy: "Share focused hubs and guides that help people prepare for their next appointment, meeting, or decision." },
      { title: "Make referrals easier to act on", copy: "Guide people to transparent discovery pathways rather than a disconnected list of links." },
      { title: "Contribute responsibly", copy: "Organizations and professionals can share resources, review public information, and explore partnership pathways." },
    ],
    partnerNote: "For professionals and organizations, Ability Village offers a referral-friendly, public-facing bridge to practical education and discovery tools.",
  },
};

export const ONE_PAGER_AUDIENCE_KEYS = Object.keys(ONE_PAGER_AUDIENCES) as OnePagerAudienceKey[];

export function getOnePagerAudience(key: string | undefined): OnePagerAudienceProfile | undefined {
  if (!key || !Object.hasOwn(ONE_PAGER_AUDIENCES, key)) return undefined;
  return ONE_PAGER_AUDIENCES[key as OnePagerAudienceKey];
}
