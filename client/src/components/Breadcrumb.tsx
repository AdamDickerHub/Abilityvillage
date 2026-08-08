/* Ability Village — Reusable Breadcrumb Navigation Component
   Renders a visual breadcrumb trail for hub sub-pages and condition pages.
   Matches the BreadcrumbList JSON-LD structured data injected by the SEO component.
*/
import { Link } from "wouter";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** Light variant for use on dark hero backgrounds */
  variant?: "light" | "dark";
  className?: string;
}

export default function Breadcrumb({ items, variant = "dark", className = "" }: BreadcrumbProps) {
  const isLight = variant === "light";

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center flex-wrap gap-1 text-sm ${className}`}
    >
      {/* Home */}
      <Link
        href="/"
        className={`flex items-center gap-1 transition-colors ${
          isLight
            ? "text-white/70 hover:text-white"
            : "text-gray-500 hover:text-gray-800"
        }`}
      >
        <Home className="h-3.5 w-3.5 flex-shrink-0" />
        <span className="sr-only">Home</span>
      </Link>

      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-1">
            <ChevronRight
              className={`h-3.5 w-3.5 flex-shrink-0 ${
                isLight ? "text-white/40" : "text-gray-300"
              }`}
            />
            {isLast || !item.href ? (
              <span
                className={`font-medium truncate max-w-[200px] ${
                  isLight ? "text-white" : "text-gray-800"
                }`}
                aria-current={isLast ? "page" : undefined}
              >
                {item.name}
              </span>
            ) : (
              <Link
                href={item.href}
                className={`transition-colors truncate max-w-[200px] ${
                  isLight
                    ? "text-white/70 hover:text-white"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                {item.name}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
