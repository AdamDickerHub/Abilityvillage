/**
 * RelatedResources — dynamically suggests other guides and organizations
 * relevant to the current Community page's topic.
 * Placed at the bottom of step-by-step guide sections.
 */
import { Link } from "wouter";
import {
  ArrowRight, BookOpen, Users, Heart, Baby, UserCheck,
  Star, Medal, HandHeart, Scale, Home, Stethoscope,
} from "lucide-react";

export interface RelatedItem {
  type: "guide" | "page";
  title: string;
  desc: string;
  href: string;
  icon: React.ElementType;
  tags: string[];
}

// Master list of all Community pages and key guides
const allResources: RelatedItem[] = [
  {
    type: "page",
    title: "Advocates & Legal Rights",
    desc: "Disability rights advocates, IEP specialists, and legal aid organizations.",
    href: "/advocates",
    icon: Scale,
    tags: ["legal", "iep", "rights", "advocacy", "disability", "education"],
  },
  {
    type: "page",
    title: "Parents & Families",
    desc: "Guides, community, and expert resources for parents raising children with disabilities.",
    href: "/parents",
    icon: Baby,
    tags: ["parents", "family", "children", "iep", "education", "diagnosis"],
  },
  {
    type: "page",
    title: "Caregivers",
    desc: "Support, training, and community for family and professional caregivers.",
    href: "/caregivers",
    icon: HandHeart,
    tags: ["caregivers", "respite", "burnout", "family", "support", "financial"],
  },
  {
    type: "page",
    title: "Volunteers",
    desc: "Find volunteer opportunities with disability organizations in your community.",
    href: "/volunteers",
    icon: Star,
    tags: ["volunteers", "community", "support", "organizations"],
  },
  {
    type: "page",
    title: "Veterans",
    desc: "VA disability benefits, veteran-specific support programs, and resources.",
    href: "/veterans",
    icon: Medal,
    tags: ["veterans", "va", "ptsd", "benefits", "military", "disability"],
  },
  {
    type: "page",
    title: "Self-Advocates",
    desc: "Resources by and for people with disabilities. Your voice matters.",
    href: "/self-advocates",
    icon: UserCheck,
    tags: ["self-advocates", "rights", "workplace", "accommodations", "independence"],
  },
  {
    type: "page",
    title: "Foster Care Support",
    desc: "Resources for foster children with disabilities and foster parents.",
    href: "/foster-care",
    icon: Heart,
    tags: ["foster", "children", "family", "placement", "disability", "support"],
  },
  {
    type: "guide",
    title: "Professional Directory",
    desc: "Find verified therapists, specialists, educators, and social workers near you.",
    href: "/directory",
    icon: Users,
    tags: ["directory", "therapist", "specialist", "find help", "professional"],
  },
  {
    type: "guide",
    title: "Conditions A–Z",
    desc: "Comprehensive guides for 111+ disabilities and special needs conditions.",
    href: "/conditions",
    icon: BookOpen,
    tags: ["conditions", "autism", "adhd", "cerebral palsy", "diagnosis", "symptoms"],
  },
  {
    type: "guide",
    title: "Inclusive Dentistry",
    desc: "Sensory-friendly dental practices and oral health resources for people with disabilities.",
    href: "/dentistry",
    icon: Stethoscope,
    tags: ["dentistry", "sensory", "health", "oral", "disability"],
  },
  {
    type: "guide",
    title: "Assistive Technology",
    desc: "AAC devices, hearing aids, vision aids, apps, and smart home tools.",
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
          <p className="text-xs text-gray-500">You might also find these helpful</p>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {suggestions.map(({ title, desc, href, icon: Icon, type }) => (
          <Link
            key={href}
            href={href}
            className="group flex flex-col gap-2 p-4 rounded-xl bg-white border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${accentColor}12` }}
              >
                <Icon className="h-3.5 w-3.5" style={{ color: accentColor }} />
              </div>
              <span
                className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${accentColor}10`, color: accentColor }}
              >
                {type === "guide" ? "Guide" : "Community"}
              </span>
            </div>
            <div>
              <p className="font-semibold text-sm text-gray-900 leading-tight group-hover:underline" style={{ fontFamily: "'Playfair Display', serif" }}>
                {title}
              </p>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">{desc}</p>
            </div>
            <div className="flex items-center gap-1 mt-auto pt-1" style={{ color: accentColor }}>
              <span className="text-xs font-semibold">Explore</span>
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
