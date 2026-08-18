import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Download, Loader2, LockKeyhole, X } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";

type ProtectedDownloadButtonProps = {
  resourceKey: "planning-checklist" | "ability-village-flyer" | "letter-of-intent-template" | "aac-conversation-checklist";
  sourcePath: string;
  openInNewTab?: boolean;
  className?: string;
  children?: ReactNode;
  style?: CSSProperties;
  hideStateIcon?: boolean;
};

const PENDING_DOWNLOAD_KEY = "ability_village_pending_download";

export default function ProtectedDownloadButton({ resourceKey, sourcePath, openInNewTab = false, className = "", children, style, hideStateIcon = false }: ProtectedDownloadButtonProps) {
  const { isAuthenticated, loading } = useAuth();
  const [showAccessPrompt, setShowAccessPrompt] = useState(false);
  const [resumedPendingDownload, setResumedPendingDownload] = useState(false);
  const requestDownload = trpc.downloads.request.useMutation({
    onSuccess: ({ url, filename }) => {
      const anchor = document.createElement("a");
      anchor.href = url;
      if (openInNewTab) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      } else {
        anchor.download = filename;
      }
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    },
  });

  const handleDownload = () => {
    if (!isAuthenticated) {
      setShowAccessPrompt(true);
      return;
    }
    requestDownload.mutate({ resourceKey, sourcePath });
  };

  const continueToRegistration = () => {
    sessionStorage.setItem(PENDING_DOWNLOAD_KEY, JSON.stringify({ resourceKey, sourcePath }));
    startLogin(sourcePath);
  };

  useEffect(() => {
    if (loading || !isAuthenticated || resumedPendingDownload || requestDownload.isPending) return;
    try {
      const pending = JSON.parse(sessionStorage.getItem(PENDING_DOWNLOAD_KEY) ?? "null");
      if (pending?.resourceKey !== resourceKey || pending?.sourcePath !== sourcePath) return;
      setResumedPendingDownload(true);
      requestDownload.mutate({ resourceKey, sourcePath }, {
        onSuccess: () => sessionStorage.removeItem(PENDING_DOWNLOAD_KEY),
      });
    } catch {
      sessionStorage.removeItem(PENDING_DOWNLOAD_KEY);
    }
  }, [isAuthenticated, loading, requestDownload, resourceKey, resumedPendingDownload, sourcePath]);

  return (
    <>
    <button
      type="button"
      onClick={handleDownload}
      disabled={loading || requestDownload.isPending}
      className={className}
      style={style}
      title={isAuthenticated ? "Download this resource" : "Create or sign in to an Ability Village account to download"}
    >
      {!hideStateIcon && (loading || requestDownload.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : isAuthenticated ? <Download className="h-4 w-4" /> : <LockKeyhole className="h-4 w-4" />)}
      {children ?? (isAuthenticated ? "Download PDF" : "Sign in to download")}
    </button>
    {showAccessPrompt && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4" role="presentation" onMouseDown={() => setShowAccessPrompt(false)}>
        <section role="dialog" aria-modal="true" aria-labelledby="download-access-title" className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl" onMouseDown={event => event.stopPropagation()}>
          <div className="flex items-start justify-between gap-4"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700"><LockKeyhole className="h-5 w-5" /></div><button type="button" onClick={() => setShowAccessPrompt(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Close registration prompt"><X className="h-5 w-5" /></button></div>
          <h2 id="download-access-title" className="mt-4 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Create a free account to download this resource</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">Registration gives you secure access to Ability Village forms and reports. It takes only a moment, and we will return you to this download automatically.</p>
          <button type="button" onClick={continueToRegistration} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-800"><LockKeyhole className="h-4 w-4" /> Continue to registration</button>
          <button type="button" onClick={() => setShowAccessPrompt(false)} className="mt-3 w-full text-sm font-semibold text-slate-500 hover:text-slate-800">Not now</button>
        </section>
      </div>
    )}
    </>
  );
}
