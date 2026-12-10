/* NewsletterSignup -- reusable component for homepage and blog sidebar
   Variants: "hero" (full-width, homepage), "sidebar" (compact, blog sidebar), "inline" (mid-page)
   On success: shows inline success panel with CSS confetti burst animation.
*/
import { useState, useEffect, useRef, useId } from "react";
import { Mail, CheckCircle2, Loader2, Bell, Sparkles } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAnalytics } from "@/hooks/useAnalytics";
import HoneypotField from "@/components/forms/HoneypotField";

type Variant = "hero" | "sidebar" | "inline";
type Region = "all" | "usa" | "canada" | "uk" | "europe" | "australia";

const REGION_OPTIONS: { value: Region; label: string }[] = [
  { value: "all", label: "All Regions" },
  { value: "usa", label: "United States" },
  { value: "canada", label: "Canada" },
  { value: "uk", label: "United Kingdom" },
  { value: "europe", label: "Europe" },
  { value: "australia", label: "Australia" },
];

// Confetti particle colors matching the teal + orange palette
const CONFETTI_COLORS = [
  "oklch(0.48 0.12 192)",
  "oklch(0.72 0.15 55)",
  "oklch(0.60 0.15 200)",
  "oklch(0.65 0.15 10)",
  "oklch(0.88 0.12 55)",
  "oklch(0.55 0.15 140)",
];

// Generate random confetti particles
function generateParticles(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.6,
    duration: 0.8 + Math.random() * 0.8,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    size: 6 + Math.random() * 8,
    rotation: Math.random() * 360,
    shape: Math.random() > 0.5 ? "rect" : "circle",
    drift: (Math.random() - 0.5) * 60,
  }));
}

interface ConfettiProps {
  active: boolean;
}

function ConfettiBurst({ active }: ConfettiProps) {
  const [particles] = useState(() => generateParticles(40));

  if (!active) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <style>{`
        @keyframes confetti-fall {
          0% { transform: translateY(-20px) rotate(0deg) translateX(0); opacity: 1; }
          100% { transform: translateY(160px) rotate(var(--rot)) translateX(var(--drift)); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .confetti-particle { animation: none !important; opacity: 0; }
        }
      `}</style>
      {particles.map(p => (
        <div
          key={p.id}
          className="confetti-particle absolute"
          style={{
            left: `${p.x}%`,
            top: 0,
            width: p.shape === "rect" ? `${p.size}px` : `${p.size * 0.8}px`,
            height: p.shape === "rect" ? `${p.size * 0.5}px` : `${p.size * 0.8}px`,
            borderRadius: p.shape === "circle" ? "50%" : "2px",
            backgroundColor: p.color,
            animation: `confetti-fall ${p.duration}s ease-in ${p.delay}s forwards`,
            "--rot": `${p.rotation}deg`,
            "--drift": `${p.drift}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

interface Props {
  variant?: Variant;
  className?: string;
}

export default function NewsletterSignup({ variant = "inline", className = "" }: Props) {
  const regionId = useId();
  const { trackConversion } = useAnalytics();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [region, setRegion] = useState<Region>("all");
  const [submitted, setSubmitted] = useState(false);
  const [alreadySubscribed, setAlreadySubscribed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [websiteConfirm, setWebsiteConfirm] = useState("");

  const subscribe = trpc.newsletter.subscribe.useMutation({
    onSuccess: (data) => {
      if (data.alreadySubscribed) {
        setAlreadySubscribed(true);
      } else {
        setSubmitted(true);
        setShowConfetti(true);
        // Confetti runs for ~1.5s then stops
        setTimeout(() => setShowConfetti(false), 1800);
      }
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    subscribe.mutate({ email: email.trim(), name: name.trim() || undefined, region, websiteConfirm });
  };

  // -- Already subscribed state --
  if (alreadySubscribed) {
    return (
      <div className={`rounded-2xl p-6 text-center ${className}`} style={{ backgroundColor: "oklch(0.97 0.02 55)" }}>
        <Bell className="h-8 w-8 mx-auto mb-2" style={{ color: "oklch(0.60 0.16 55)" }} />
        <p className="text-sm font-medium text-gray-700">You're already subscribed!</p>
        <p className="text-xs text-gray-500 mt-1">Check your inbox for our latest updates.</p>
      </div>
    );
  }

  // -- Success state with confetti --
  if (submitted) {
    return (
      <div
        className={`relative rounded-2xl overflow-hidden ${variant === "sidebar" ? "p-5" : "p-8"} ${className}`}
        style={{ backgroundColor: "oklch(0.97 0.02 192)" }}
      >
        <ConfettiBurst active={showConfetti} />
        <div className="relative z-10 text-center">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          >
            <CheckCircle2 className="h-8 w-8 text-white" />
          </div>
          <h3
            className="text-xl font-bold text-gray-800 mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {variant === "sidebar" ? "Almost there!" : "You're almost in!"}
          </h3>
          <p className="text-sm text-gray-600 mb-3 leading-relaxed">
            We sent a confirmation link to{" "}
            <strong className="text-gray-800">{email}</strong>.
            <br />
            Click it to complete your signup.
          </p>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full text-white"
            style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.7)" }}>
            <Sparkles className="h-3.5 w-3.5" />
            Welcome to Ability Village!
          </div>
        </div>
      </div>
    );
  }

  // SIDEBAR variant -- compact
  if (variant === "sidebar") {
    return (
      <div className={`rounded-2xl border border-gray-100 bg-white p-5 ${className}`}>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.92 0.06 192)" }}>
            <Mail className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
          </div>
          <h3 className="font-bold text-gray-800 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>
            Stay Informed
          </h3>
        </div>
        <p className="text-xs text-gray-500 mb-4 leading-relaxed">
          Get the latest disability news, resources, and legislation updates delivered to your inbox.
        </p>
        <form onSubmit={handleSubmit} className="relative space-y-2">
          <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
          <input
            type="email"
            aria-label="Newsletter email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2"
            style={{ "--tw-ring-color": "oklch(0.48 0.12 192 / 0.3)" } as React.CSSProperties}
          />
          <div className="space-y-1">
            <label htmlFor={regionId} className="block text-xs text-gray-600">
              Newsletter region
            </label>
            <select
              id={regionId}
              value={region}
              onChange={e => setRegion(e.target.value as Region)}
              className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-600 focus:outline-none focus:ring-2 bg-white"
            >
              {REGION_OPTIONS.map(r => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={subscribe.isPending || !email.trim()}
            className="w-full py-2.5 rounded-lg text-white text-sm font-semibold disabled:opacity-50 transition-all hover:opacity-90"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          >
            {subscribe.isPending ? <Loader2 className="h-4 w-4 animate-spin mx-auto" /> : "Subscribe Free"}
          </button>
                  {subscribe.isError && <p role="alert" className="mt-2 text-sm font-medium text-red-700">Something went wrong. Please try again.</p>}
        </form>
        <p className="text-xs text-gray-600 mt-2 text-center">No spam. Unsubscribe anytime.</p>
      </div>
    );
  }

  // HERO variant -- full width for homepage
  if (variant === "hero") {
    return (
      <section className={`py-16 ${className}`} style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.30 0.08 220) 100%)" }}>
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
              <Mail className="h-7 w-7 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Stay Connected to What Matters
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Join 12,000+ families, professionals, and advocates receiving the latest disability news, legislation updates, and resources -- tailored to your region.
            </p>
            <form onSubmit={handleSubmit} className="relative flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-4">
              <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
              <input
                type="text"
                aria-label="Newsletter name (optional)"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name (optional)"
                className="flex-1 px-4 py-3.5 rounded-xl text-gray-800 text-sm focus:outline-none focus:ring-2 bg-white/95"
              />
              <input
                type="email"
                aria-label="Newsletter email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 px-4 py-3.5 rounded-xl text-gray-800 text-sm focus:outline-none focus:ring-2 bg-white/95"
              />
              <button
                type="submit"
                disabled={subscribe.isPending || !email.trim()}
                className="px-6 py-3.5 rounded-xl text-white font-semibold text-sm disabled:opacity-50 transition-all hover:-translate-y-0.5 whitespace-nowrap"
                style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
              >
                {subscribe.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Subscribe Free"}
              </button>
                      {subscribe.isError && <p role="alert" className="mt-2 text-sm font-medium text-red-700">Something went wrong. Please try again.</p>}
        </form>
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {REGION_OPTIONS.filter(r => r.value !== "all").map(r => (
                <button
                  key={r.value}
                  onClick={() => setRegion(r.value)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                    region === r.value
                      ? "text-white border-white/60 bg-white/20"
                      : "text-gray-400 border-white/20 hover:border-white/40 hover:text-gray-200"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <p className="text-gray-400 text-xs">No spam, ever. Unsubscribe with one click.</p>
          </div>
        </div>
      </section>
    );
  }

  // INLINE variant -- mid-page card
  return (
    <div className={`rounded-2xl p-8 ${className}`} style={{ background: "linear-gradient(135deg, oklch(0.97 0.02 192) 0%, oklch(0.97 0.02 55) 100%)", border: "1px solid oklch(0.90 0.04 192)" }}>
      <div className="flex flex-col md:flex-row gap-6 items-center">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <Mail className="h-6 w-6" style={{ color: "oklch(0.48 0.12 192)" }} />
            <h3 className="text-xl font-bold text-gray-800" style={{ fontFamily: "'Playfair Display', serif" }}>
              Get Updates in Your Inbox
            </h3>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            Disability news, new resources, legislation changes, and community stories -- delivered weekly.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="relative flex flex-col sm:flex-row gap-2 w-full md:w-auto">
          <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
          <input
            type="email"
            aria-label="Newsletter email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 min-w-[220px] bg-white"
          />
          <button
            type="submit"
            disabled={subscribe.isPending || !email.trim()}
            className="px-5 py-3 rounded-xl text-white font-semibold text-sm disabled:opacity-50 transition-all hover:-translate-y-0.5 whitespace-nowrap"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          >
            {subscribe.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Subscribe"}
          </button>
                  {subscribe.isError && <p role="alert" className="mt-2 text-sm font-medium text-red-700">Something went wrong. Please try again.</p>}
        </form>
      </div>
    </div>
  );
}
