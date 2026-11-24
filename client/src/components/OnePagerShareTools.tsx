import { useState } from "react";
import { Check, Copy, Facebook, Linkedin, Mail, Share2 } from "lucide-react";
import { useOnePagerTracking } from "@/hooks/useOnePagerTracking";
import type { OnePagerAudienceKey } from "@shared/onePagerAudiences";

type OnePagerShareToolsProps = {
  audience?: OnePagerAudienceKey;
  pagePath: string;
  title: string;
  compact?: boolean;
};

function shareUrl(pagePath: string, source: string) {
  return `https://abilityvillage.com${pagePath}?utm_source=${encodeURIComponent(source)}&utm_medium=social&utm_campaign=one_pager`;
}

export default function OnePagerShareTools({ audience, pagePath, title, compact = false }: OnePagerShareToolsProps) {
  const { track } = useOnePagerTracking(audience);
  const [copied, setCopied] = useState(false);
  const urlFor = (source: string) => shareUrl(pagePath, source);
  const shareText = `${title} — Ability Village`;

  const open = (source: "facebook" | "linkedin" | "x") => {
    const sharedUrl = urlFor(source);
    const destination = source === "facebook"
      ? `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(sharedUrl)}`
      : source === "linkedin"
        ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(sharedUrl)}`
        : `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(sharedUrl)}`;
    track(`share:${source}`, "share", source);
    window.open(destination, "_blank", "noopener,noreferrer");
  };

  const copyLink = async () => {
    const sharedUrl = urlFor("copy");
    try {
      await navigator.clipboard.writeText(sharedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy this Ability Village link:", sharedUrl);
    }
    track("share:copy", "share", "copy");
  };

  const emailUrl = `mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(`I thought this Ability Village overview could be helpful:\n\n${urlFor("email")}`)}`;
  const buttonClass = compact
    ? "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"
    : "inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2";

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share this Ability Village overview">
      {!compact && <span className="mr-1 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600"><Share2 className="h-4 w-4" aria-hidden="true" /> Share</span>}
      <button type="button" onClick={() => open("facebook")} className={buttonClass} aria-label="Share on Facebook" title="Share on Facebook"><Facebook className="h-4 w-4" aria-hidden="true" />{!compact && <span>Facebook</span>}</button>
      <button type="button" onClick={() => open("linkedin")} className={buttonClass} aria-label="Share on LinkedIn" title="Share on LinkedIn"><Linkedin className="h-4 w-4" aria-hidden="true" />{!compact && <span>LinkedIn</span>}</button>
      <button type="button" onClick={() => open("x")} className={buttonClass} title="Share on X"><span className="sr-only">Share on </span><span className="text-base font-black leading-none" aria-hidden="true">𝕏</span>{!compact ? <span>X</span> : <span className="sr-only">X</span>}</button>
      <a href={emailUrl} onClick={() => track("share:email", "share", "email")} className={buttonClass} aria-label="Share by email" title="Share by email"><Mail className="h-4 w-4" aria-hidden="true" />{!compact && <span>Email</span>}</a>
      <button type="button" onClick={() => void copyLink()} className={buttonClass} aria-label={copied ? "Copied share link" : "Copy link for this overview"} title="Copy share link">{copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}{!compact && <span>{copied ? "Copied" : "Copy link"}</span>}</button>
      <span className="sr-only" role="status" aria-live="polite">{copied ? "Share link copied" : ""}</span>
    </div>
  );
}
