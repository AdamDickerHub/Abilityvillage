import { Link } from "wouter";
import { ArrowRight, BookOpen, ChevronDown, FileText, Heart, Scale, Cpu, Smile, Baby, HandHeart, Medal, UserCheck, Users, LifeBuoy, DollarSign, GraduationCap, ClipboardList, MessageCircle, Calendar, Globe } from "lucide-react";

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

const CATEGORY_LABELS: Record<string, string> = {
  veterans: "Veterans support", "foster-care": "Foster care", parents: "Parents and families", caregivers: "Caregiver support", "self-advocates": "Self-advocacy", advocates: "Rights and advocacy", technology: "Assistive technology", dentistry: "Inclusive dentistry", financial: "Funding and benefits", legal: "Legal information", iep: "Education and IEPs", planning: "Planning ahead", crisis: "Urgent support", speech: "Communication", events: "Events and connection", international: "International resources", guide: "More guides"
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

  const groupedGuides = guides.reduce<Record<string, RelatedGuide[]>>((groups, guide) => {
    const key = guide.category ?? "guide";
    (groups[key] ??= []).push(guide);
    return groups;
  }, {});

  return (
    <section className="mt-12 pt-8 border-t border-gray-100">
      <div className="flex items-center gap-3 mb-5">
        <div className="h-1 w-8 rounded-full" style={{ backgroundColor: accentColor }} />
        <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2>
      </div>
      <div className="space-y-3">
        {Object.entries(groupedGuides).map(([category, group], index) => (
          <details key={category} open={index === 0} className="group overflow-hidden rounded-xl border border-slate-200 bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2" style={{ outlineColor: accentColor }}>
              <span><span className="text-sm font-bold text-slate-900">{CATEGORY_LABELS[category] ?? "More guides"}</span><span className="ml-2 text-xs text-slate-500">{group.length} {group.length === 1 ? "guide" : "guides"}</span></span>
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
            </summary>
            <div className="grid gap-px border-t border-slate-100 bg-slate-100 sm:grid-cols-2 lg:grid-cols-3">
              {group.map((guide) => {
                const Icon = getIcon(guide);
                return <Link key={guide.href} href={guide.href} className="group/item flex gap-3 bg-white p-4 hover:bg-slate-50"><div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: `${accentColor}18` }}><Icon className="h-4 w-4" style={{ color: accentColor }} /></div><div className="min-w-0 flex-1"><div className="text-sm font-semibold leading-snug text-slate-900 group-hover/item:text-[oklch(0.48_0.12_192)]">{guide.title}</div><div className="mt-0.5 text-xs leading-relaxed text-slate-500 line-clamp-2">{guide.description}</div></div><ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-300 group-hover/item:text-slate-500" /></Link>;
              })}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
