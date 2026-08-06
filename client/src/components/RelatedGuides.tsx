import { Link } from "wouter";
import { ArrowRight, BookOpen, FileText, Heart, Scale, Cpu, Smile, Baby, HandHeart, Medal, UserCheck, Users, LifeBuoy, DollarSign, GraduationCap, ClipboardList, MessageCircle, Calendar, Globe } from "lucide-react";

export interface RelatedGuide {
  title: string;
  description: string;
  href: string;
  category?: string;
  icon?: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

interface RelatedGuidesProps {
  guides: RelatedGuide[];
  title?: string;
  accentColor?: string;
}

// Icon map for category-based auto-icon assignment
const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  "veterans": Medal,
  "foster-care": Heart,
  "parents": Baby,
  "caregivers": HandHeart,
  "self-advocates": UserCheck,
  "advocates": Scale,
  "technology": Cpu,
  "dentistry": Smile,
  "financial": DollarSign,
  "legal": Scale,
  "iep": GraduationCap,
  "planning": ClipboardList,
  "crisis": LifeBuoy,
  "speech": MessageCircle,
  "events": Calendar,
  "international": Globe,
  "guide": BookOpen,
  "default": FileText,
};

function getIcon(guide: RelatedGuide) {
  if (guide.icon) return guide.icon;
  if (guide.category && CATEGORY_ICONS[guide.category]) return CATEGORY_ICONS[guide.category];
  // Auto-detect from href
  const href = guide.href;
  if (href.includes("veteran")) return Medal;
  if (href.includes("foster")) return Heart;
  if (href.includes("parent")) return Baby;
  if (href.includes("caregiver")) return HandHeart;
  if (href.includes("self-advocate")) return UserCheck;
  if (href.includes("advocate")) return Scale;
  if (href.includes("technology") || href.includes("aac") || href.includes("hearing")) return Cpu;
  if (href.includes("dentist")) return Smile;
  if (href.includes("financial") || href.includes("grant") || href.includes("benefit")) return DollarSign;
  if (href.includes("legal") || href.includes("ada") || href.includes("rights")) return Scale;
  if (href.includes("iep") || href.includes("school") || href.includes("college")) return GraduationCap;
  if (href.includes("planning") || href.includes("future") || href.includes("letter")) return ClipboardList;
  if (href.includes("crisis") || href.includes("support")) return LifeBuoy;
  if (href.includes("speech")) return MessageCircle;
  if (href.includes("event")) return Calendar;
  if (href.includes("international")) return Globe;
  return BookOpen;
}

export default function RelatedGuides({ guides, title = "Related Guides & Resources", accentColor = "oklch(0.48 0.12 192)" }: RelatedGuidesProps) {
  if (!guides || guides.length === 0) return null;

  return (
    <section className="mt-12 pt-8 border-t border-gray-100">
      <div className="flex items-center gap-3 mb-5">
        <div className="h-1 w-8 rounded-full" style={{ backgroundColor: accentColor }} />
        <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {guides.map((guide) => {
          const Icon = getIcon(guide);
          return (
            <Link
              key={guide.href}
              href={guide.href}
              className="group flex gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: `${accentColor}18` }}
              >
                <Icon className="h-4 w-4" style={{ color: accentColor }} />
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-sm text-gray-900 group-hover:text-[oklch(0.48_0.12_192)] transition-colors leading-snug mb-0.5">
                  {guide.title}
                </div>
                <div className="text-xs text-gray-500 leading-relaxed line-clamp-2">{guide.description}</div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 mt-1 text-gray-300 group-hover:text-gray-500 transition-colors" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
