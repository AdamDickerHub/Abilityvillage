/**
 * RelatedResources — dynamically suggests other guides and organizations
 * relevant to the current Community page's topic.
 * Cards show a description preview inline and reveal a richer tooltip on hover.
 */
import { Link } from "wouter";
import { useState } from "react";
import {
  ArrowRight, BookOpen, Users, Heart, Baby, UserCheck,
  Star, Medal, HandHeart, Scale, Home, Stethoscope,
} from "lucide-react";

export interface RelatedItem {
  type: "guide" | "page";
  title: string;
  /** Short one-line teaser shown always */
  desc: string;
  /** Longer description shown in the hover tooltip */
  longDesc?: string;
  href: string;
  icon: React.ElementType;
  tags: string[];
}

// Master list of all Community pages and key guides
const allResources: RelatedItem[] = [
  {
    type: "guide",
    title: "Puberty & Body-Changes Support",
    desc: "Dignity-first support for puberty, hygiene, privacy, communication, and clinician conversations.",
    longDesc: "A parent-centered guide for young people with disabilities, including sensory-aware routines, continence care, body autonomy, urgent-care signals, and medical-decision safeguards.",
    href: "/guides/puberty-support",
    icon: Heart,
    tags: ["parents", "caregivers", "education", "self-advocates", "health", "puberty", "hygiene", "communication", "autonomy"],
  },
  {
    type: "page",
    title: "Advocates & Legal Rights",
    desc: "Disability rights advocates, IEP specialists, and legal aid organizations.",
    longDesc: "Find disability rights attorneys, IEP advocates, legal aid societies, and organizations that fight for inclusion and equality. Includes guides on the ADA, IDEA, Equality Act, and how to file complaints with the Office for Civil Rights.",
    href: "/advocates",
    icon: Scale,
    tags: ["legal", "iep", "rights", "advocacy", "disability", "education"],
  },
  {
    type: "page",
    title: "Parents & Families",
    desc: "Guides, community, and expert resources for parents raising children with disabilities.",
    longDesc: "Step-by-step guides for parents navigating a new diagnosis, understanding IEP and 504 plans, accessing financial assistance, and connecting with other families. Covers USA, Canada, UK, and Australia.",
    href: "/parents",
    icon: Baby,
    tags: ["parents", "family", "children", "iep", "education", "diagnosis"],
  },
  {
    type: "page",
    title: "Caregivers",
    desc: "Support, training, and community for family and professional caregivers.",
    longDesc: "Comprehensive resources for family and professional caregivers — respite care options, financial programs (Medicaid waivers, Carer's Allowance), support organizations, and self-care strategies to prevent burnout.",
    href: "/caregivers",
    icon: HandHeart,
    tags: ["caregivers", "respite", "burnout", "family", "support", "financial"],
  },
  {
    type: "page",
    title: "Volunteers",
    desc: "Find volunteer opportunities with disability organizations in your community.",
    longDesc: "Discover meaningful volunteer roles with Special Olympics, Best Buddies, Mencap, L'Arche, and hundreds of local disability organizations. Includes a 4-step guide to getting started and a breakdown of time commitments.",
    href: "/volunteers",
    icon: Star,
    tags: ["volunteers", "community", "support", "organizations"],
  },
  {
    type: "page",
    title: "Veterans",
    desc: "VA disability benefits, veteran-specific support programs, and resources.",
    longDesc: "Navigate VA disability ratings, PTSD and mental health services, adaptive sports programs, and veteran-specific organizations in the USA, Canada, and UK. Includes a step-by-step VA disability claim guide.",
    href: "/veterans",
    icon: Medal,
    tags: ["veterans", "va", "ptsd", "benefits", "military", "disability"],
  },
  {
    type: "page",
    title: "Self-Advocates",
    desc: "Resources by and for people with disabilities. Your voice matters.",
    longDesc: "Empowerment tools, legal rights guides, workplace accommodation resources, and organizations run by and for people with disabilities — including ASAN, SABE, NAD, and NFB. Covers the ADA, Equality Act, and CRPD.",
    href: "/self-advocates",
    icon: UserCheck,
    tags: ["self-advocates", "rights", "workplace", "accommodations", "independence"],
  },
  {
    type: "page",
    title: "Foster Care Support",
    desc: "Resources for foster children with disabilities and foster parents.",
    longDesc: "Guides for foster parents navigating special needs placements, federal and state programs (IDEA, Title IV-E), foster parent rights, and organizations supporting children with disabilities in the foster care system.",
    href: "/foster-care",
    icon: Heart,
    tags: ["foster", "children", "family", "placement", "disability", "support"],
  },
  {
    type: "guide",
    title: "Professional Directory",
    desc: "Find verified therapists, specialists, educators, and social workers near you.",
    longDesc: "Search 29,000+ verified professionals across the USA, Canada, UK, and Europe — including therapists, occupational therapists, speech-language pathologists, special education teachers, and social workers.",
    href: "/directory",
    icon: Users,
    tags: ["directory", "therapist", "specialist", "find help", "professional"],
  },
  {
    type: "guide",
    title: "Conditions A–Z",
    desc: "Comprehensive guides for 120+ disabilities and special needs conditions.",
    longDesc: "In-depth condition guides covering symptoms, causes, diagnosis, treatment options, and support resources for 120+ disabilities — from Autism and ADHD to Rett Syndrome and Spinal Muscular Atrophy.",
    href: "/conditions",
    icon: BookOpen,
    tags: ["conditions", "autism", "adhd", "cerebral palsy", "diagnosis", "symptoms"],
  },
  {
    type: "guide",
    title: "Inclusive Dentistry",
    desc: "Sensory-friendly dental practices and oral health resources for people with disabilities.",
    longDesc: "Find sensory-friendly dentists, sedation dentistry providers, and dental practices experienced with patients with autism, Down syndrome, cerebral palsy, and other disabilities across the USA, Canada, and UK.",
    href: "/dentistry",
    icon: Stethoscope,
    tags: ["dentistry", "sensory", "health", "oral", "disability"],
  },
  {
    type: "page",
    title: "Men’s Health & Disability Support",
    desc: "Accessible care, wellbeing, life transitions, and health crisis-support planning.",
    longDesc: "A person-centered hub for men and people using men’s health services, including accessible health-visit preparation, emotional wellbeing, safety support, and local professional discovery.",
    href: "/mens-health",
    icon: Heart,
    tags: ["men", "health", "caregivers", "advocacy", "mental health", "support"],
  },
  {
    type: "page",
    title: "Women’s Health & Disability Support",
    desc: "Accessible care, autonomy, safety planning, and health crisis-support pathways.",
    longDesc: "A person-centered hub for women and people using women’s health services, including accessible health-visit preparation, preventive-care conversations, autonomy, safety, and local professional discovery.",
    href: "/womens-health",
    icon: Heart,
    tags: ["women", "health", "caregivers", "advocacy", "mental health", "support"],
  },
  {
    type: "guide",
    title: "Assistive Technology",
    desc: "AAC devices, hearing aids, vision aids, apps, and smart home tools.",
    longDesc: "Explore AAC communication devices, hearing aids, screen readers, vision aids, smart home adaptations, and apps that empower independence for people with physical, sensory, and cognitive disabilities.",
    href: "/technology",
    icon: Home,
    tags: ["technology", "aac", "assistive", "hearing", "vision", "independence"],
  },
];

interface RelatedResourcesProps {
  /** Current page slug to exclude from suggestions */
  currentPage: string;
  /** Keywords describing the current page's topic for relevance scoring */
  topicTags: string[];
  accentColor?: string;
  /** Max number of suggestions to show */
  maxItems?: number;
}

function scoreItem(item: RelatedItem, topicTags: string[]): number {
  const lower = topicTags.map((t) => t.toLowerCase());
  return item.tags.filter((tag) => lower.some((t) => tag.includes(t) || t.includes(tag))).length;
}

/* -- Individual card with hover tooltip -- */
function RelatedCard({ item, accentColor }: { item: RelatedItem & { score: number }; accentColor: string }) {
  const [hovered, setHovered] = useState(false);
  const { title, desc, longDesc, href, icon: Icon, type } = item;

  return (
    <Link
      href={href}
      className="group relative flex flex-col gap-2 p-4 rounded-xl bg-white border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Icon + type badge */}
      <div className="flex items-center gap-2">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200"
          style={{
            backgroundColor: hovered ? `${accentColor}20` : `${accentColor}12`,
          }}
        >
          <Icon className="h-4 w-4 transition-all duration-200" style={{ color: accentColor }} />
        </div>
        <span
          className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full"
          style={{ backgroundColor: `${accentColor}10`, color: accentColor }}
        >
          {type === "guide" ? "Guide" : "Community"}
        </span>
      </div>

      {/* Title */}
      <p
        className="font-semibold text-sm text-gray-900 leading-tight group-hover:underline"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </p>

      {/* Short description — always visible */}
      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 flex-1">
        {desc}
      </p>

      {/* Hover tooltip with longer description */}
      {longDesc && hovered && (
        <div
          className="absolute left-0 right-0 bottom-full mb-2 z-20 p-4 rounded-xl shadow-xl border text-left pointer-events-none"
          style={{
            backgroundColor: "#fff",
            borderColor: `${accentColor}25`,
            boxShadow: `0 8px 32px ${accentColor}18, 0 2px 8px rgba(0,0,0,0.08)`,
          }}
        >
          {/* Tooltip header */}
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${accentColor}15` }}
            >
              <Icon className="h-3 w-3" style={{ color: accentColor }} />
            </div>
            <span
              className="text-xs font-bold"
              style={{ color: accentColor, fontFamily: "'Playfair Display', serif" }}
            >
              {title}
            </span>
          </div>
          {/* Tooltip body */}
          <p className="text-xs text-gray-600 leading-relaxed">{longDesc}</p>
          {/* Tooltip arrow */}
          <div
            className="absolute left-6 bottom-[-6px] w-3 h-3 rotate-45 border-r border-b"
            style={{ backgroundColor: "#fff", borderColor: `${accentColor}25` }}
          />
        </div>
      )}

      {/* Explore CTA */}
      <div className="flex items-center gap-1 mt-auto pt-1" style={{ color: accentColor }}>
        <span className="text-xs font-semibold">Explore</span>
        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}

export default function RelatedResources({
  currentPage,
  topicTags,
  accentColor = "oklch(0.48 0.12 192)",
  maxItems = 3,
}: RelatedResourcesProps) {
  // Filter out current page, score by relevance, take top N
  const suggestions = allResources
    .filter((r) => !r.href.includes(currentPage))
    .map((r) => ({ ...r, score: scoreItem(r, topicTags) }))
    .sort((a, b) => b.score - a.score || 0)
    .slice(0, maxItems);

  if (suggestions.length === 0) return null;

  return (
    <div
      className="mt-8 rounded-2xl p-6 border"
      style={{ backgroundColor: `${accentColor}05`, borderColor: `${accentColor}20` }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: `${accentColor}15` }}
        >
          <ArrowRight className="h-4 w-4" style={{ color: accentColor }} />
        </div>
        <div>
          <h3 className="font-bold text-gray-900 text-base" style={{ fontFamily: "'Playfair Display', serif" }}>
            Related Resources
          </h3>
          <p className="text-xs text-gray-500">Hover over a card for a full preview — click to explore</p>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {suggestions.map((item) => (
          <RelatedCard key={item.href} item={item} accentColor={accentColor} />
        ))}
      </div>
    </div>
  );
}
