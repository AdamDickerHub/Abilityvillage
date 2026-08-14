/**
 * Speech Progress Tracker — Person Hub
 * Route: /tools/speech-progress-tracker/person/:personId
 *
 * Overview for a single tracked person. Navigation hub to all sub-features.
 * Primary caregivers can invite others and manage access from here.
 */

import { Link, useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen, BarChart2, Star, Settings, ArrowLeft,
  Loader2, Play, ChevronRight, MessageCircle, Download, Cpu,
  UserPlus, Users, Mail, Check, X, Clock, Shield, Eye, Briefcase,
  Copy, CheckCheck, Share2, Link as LinkIcon, Trash2, RefreshCw, Image,
  Mic, ChevronDown, ChevronUp, FileAudio, ShieldCheck
} from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import SEO from "@/components/SEO";

const ROLE_INFO = {
  caregiver: { label: "Caregiver", icon: Users, desc: "Can record sessions and view all records", color: "oklch(0.48 0.12 192)" },
  professional: { label: "Professional", icon: Briefcase, desc: "Can view records and add observations", color: "oklch(0.55 0.15 260)" },
  view_only: { label: "View only", icon: Eye, desc: "Can view records but cannot record", color: "oklch(0.55 0.05 240)" },
} as const;

type InviteRole = keyof typeof ROLE_INFO;

function CaregiverAccessPanel({ personId }: { personId: number }) {
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<InviteRole>("caregiver");
  const [message, setMessage] = useState("");
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const utils = trpc.useUtils();

  const { data: accessList, isLoading } = trpc.speech.getCaregiverAccess.useQuery({ personId });

  const inviteMutation = trpc.speech.inviteCaregiver.useMutation({
    onSuccess: (data) => {
      toast.success(`Invite created for ${email}`);
      // Copy invite URL to clipboard
      const url = `${window.location.origin}/tools/speech-progress-tracker/invite/${data.token}`;
      navigator.clipboard.writeText(url).catch(() => {});
      setCopiedToken(data.token);
      setEmail("");
      setMessage("");
      setShowInviteForm(false);
      utils.speech.getCaregiverAccess.invalidate({ personId });
    },
    onError: (err) => toast.error("Could not send invite: " + err.message),
  });

  const revokeMutation = trpc.speech.revokeAccess.useMutation({
    onSuccess: () => {
      toast.success("Access revoked");
      utils.speech.getCaregiverAccess.invalidate({ personId });
    },
    onError: (err) => toast.error("Could not revoke: " + err.message),
  });

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    inviteMutation.mutate({ personId, inviteeEmail: email.trim(), role, message: message.trim() || undefined });
  };

  const copyInviteUrl = (token: string) => {
    const url = `${window.location.origin}/tools/speech-progress-tracker/invite/${token}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopiedToken(token);
      toast.success("Invite link copied to clipboard");
      setTimeout(() => setCopiedToken(null), 3000);
    });
  };

  const activeAccess = (accessList ?? []).filter((a: any) => !a.revokedAt);
  const pendingAccess = activeAccess.filter((a: any) => !a.acceptedAt);
  const acceptedAccess = activeAccess.filter((a: any) => !!a.acceptedAt);

  return (
    <>
    <SEO title="Person Hub — Speech Tracker" description="Manage speech progress tracking for a person." url="/tools/speech-progress-tracker/person" />
<div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} aria-hidden="true" />
          <span className="text-sm font-semibold" style={{ color: "oklch(0.22 0.06 240)" }}>
            Shared access
          </span>
          {activeAccess.length > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{ backgroundColor: "oklch(0.92 0.06 192)", color: "oklch(0.35 0.10 192)" }}>
              {activeAccess.length}
            </span>
          )}
        </div>
        <Button
          size="sm"
          onClick={() => setShowInviteForm(!showInviteForm)}
          className="text-xs text-white min-h-[36px]"
          style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          aria-expanded={showInviteForm}
        >
          <UserPlus className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
          Invite someone
        </Button>
      </div>

      {/* Invite form */}
      {showInviteForm && (
        <form onSubmit={handleInvite} className="px-5 py-4 border-b border-gray-100 bg-gray-50/50">
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">
            Send an invite link to a family member, support worker, or speech professional. They'll sign in with their
            Ability Village account to accept — no separate signup needed.
          </p>

          <div className="space-y-3">
            <div>
              <Label htmlFor="invite-email" className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Email address
              </Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" aria-hidden="true" />
                <Input
                  id="invite-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="pl-9 text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-semibold text-gray-600 uppercase tracking-wide block mb-2">
                Access level
              </Label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(Object.entries(ROLE_INFO) as [InviteRole, typeof ROLE_INFO[InviteRole]][]).map(([key, info]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setRole(key)}
                    className="rounded-lg px-3 py-2.5 text-left border-2 transition-all duration-150 min-h-[44px]"
                    style={{
                      borderColor: role === key ? info.color : "oklch(0.88 0.02 240)",
                      backgroundColor: role === key ? "oklch(0.95 0.03 192)" : "white",
                    }}
                    aria-pressed={role === key}
                    aria-label={`${info.label}: ${info.desc}`}
                  >
                    <div className="text-xs font-semibold" style={{ color: info.color }}>{info.label}</div>
                    <div className="text-xs text-gray-500 mt-0.5 leading-tight">{info.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="invite-message" className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Personal message (optional)
              </Label>
              <Textarea
                id="invite-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="e.g. Hi Sarah — I'd love for you to be able to see Jamie's progress..."
                className="mt-1 text-sm resize-none"
                rows={2}
                maxLength={500}
              />
            </div>

            <div className="flex gap-2">
              <Button
                type="submit"
                disabled={inviteMutation.isPending || !email.trim()}
                className="flex-1 text-white min-h-[44px]"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                {inviteMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <>
                    <UserPlus className="h-4 w-4 mr-2" aria-hidden="true" />
                    Create invite link
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" onClick={() => setShowInviteForm(false)} className="min-h-[44px]">
                Cancel
              </Button>
            </div>
          </div>
        </form>
      )}

      {/* Access list */}
      <div className="px-5 py-4">
        {isLoading ? (
          <div className="flex justify-center py-4">
            <Loader2 className="h-5 w-5 animate-spin text-gray-300" />
          </div>
        ) : activeAccess.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-3">
            No one else has access yet. Invite a caregiver or professional to share this profile.
          </p>
        ) : (
          <div className="space-y-2">
            {/* Accepted */}
            {acceptedAccess.map((a: any) => {
              const roleInfo = ROLE_INFO[a.role as InviteRole] ?? ROLE_INFO.view_only;
              const RoleIcon = roleInfo.icon;
              return (
                <div key={a.id} className="flex items-center gap-3 py-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "oklch(0.92 0.06 192)" }}>
                    <RoleIcon className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate" style={{ color: "oklch(0.22 0.06 240)" }}>
                      {a.inviteEmail}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs" style={{ color: roleInfo.color }}>{roleInfo.label}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-0.5">
                        <Check className="h-3 w-3 text-green-500" aria-hidden="true" /> Accepted
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => revokeMutation.mutate({ accessId: a.id })}
                    disabled={revokeMutation.isPending}
                    className="text-xs text-gray-400 hover:text-red-500 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label={`Revoke access for ${a.inviteEmail}`}
                    title="Revoke access"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              );
            })}

            {/* Pending invites */}
            {pendingAccess.map((a: any) => {
              const roleInfo = ROLE_INFO[a.role as InviteRole] ?? ROLE_INFO.view_only;
              const isExpired = a.inviteTokenExpiry && new Date(a.inviteTokenExpiry) < new Date();
              return (
                <div key={a.id} className="flex items-center gap-3 py-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-gray-100">
                    <Clock className="h-4 w-4 text-gray-400" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate text-gray-600">
                      {a.inviteEmail}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs" style={{ color: roleInfo.color }}>{roleInfo.label}</span>
                      <span className={`text-xs flex items-center gap-0.5 ${isExpired ? "text-red-400" : "text-amber-500"}`}>
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {isExpired ? "Expired" : "Pending"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {!isExpired && (
                      <button
                        onClick={() => copyInviteUrl(a.inviteToken ?? "")}
                        className="text-xs text-gray-400 hover:text-teal-600 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                        aria-label={`Copy invite link for ${a.inviteEmail}`}
                        title="Copy invite link"
                      >
                        {copiedToken === a.inviteToken
                          ? <CheckCheck className="h-4 w-4 text-green-500" aria-hidden="true" />
                          : <Copy className="h-4 w-4" aria-hidden="true" />
                        }
                      </button>
                    )}
                    <button
                      onClick={() => revokeMutation.mutate({ accessId: a.id })}
                      disabled={revokeMutation.isPending}
                      className="text-xs text-gray-400 hover:text-red-500 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                      aria-label={`Cancel invite for ${a.inviteEmail}`}
                      title="Cancel invite"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Privacy note */}
      <div className="px-5 pb-4">
        <p className="text-xs text-gray-400 flex items-start gap-1.5">
          <Shield className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" aria-hidden="true" />
          Invite links expire after 14 days. You can revoke access at any time.
        </p>
      </div>
    </div>
    </>
  );
}

/** Manage SLP share links — primary caregivers only */
function ShareLinksPanel({ personId }: { personId: number }) {
  const [copied, setCopied] = useState<string | null>(null);
  const utils = trpc.useUtils();

  const { data: shareLinks, isLoading } = trpc.speech.getShareLinks.useQuery({ personId });

  const createLink = trpc.speech.createShareLink.useMutation({
    onSuccess: async (data) => {
      const url = `${window.location.origin}/tools/speech-progress-tracker/share/${data.token}`;
      try {
        await navigator.clipboard.writeText(url);
        setCopied(data.token);
        setTimeout(() => setCopied(null), 3000);
        toast.success("Share link copied to clipboard!", {
          description: "Valid for 30 days. Send it to your SLP or support team.",
        });
      } catch {
        toast.info("Link created", { description: url });
      }
      utils.speech.getShareLinks.invalidate({ personId });
    },
    onError: () => toast.error("Could not create share link. Please try again."),
  });

  const revokeLink = trpc.speech.revokeShareLink.useMutation({
    onSuccess: () => {
      toast.success("Share link revoked.");
      utils.speech.getShareLinks.invalidate({ personId });
    },
    onError: () => toast.error("Could not revoke link. Please try again."),
  });

  const renewLink = trpc.speech.renewShareLink.useMutation({
    onSuccess: (data) => {
      const newExpiry = new Date(data.expiresAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
      toast.success(`Link renewed — now expires ${newExpiry}`);
      utils.speech.getShareLinks.invalidate({ personId });
    },
    onError: () => toast.error("Could not renew link. Please try again."),
  });

  const copyLink = async (token: string) => {
    const url = `${window.location.origin}/tools/speech-progress-tracker/share/${token}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(token);
      setTimeout(() => setCopied(null), 3000);
      toast.success("Link copied to clipboard!");
    } catch {
      toast.info("Copy this link:", { description: url });
    }
  };

  const activeLinks = (shareLinks ?? []).filter(
    (l: any) => !l.revokedAt && (!l.expiresAt || new Date(l.expiresAt) > new Date())
  );

  return (
    <div id="share-access-management" className="mt-6 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-3 flex-wrap">
        <div>
          <div className="flex items-center gap-2">
            <Share2 className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} aria-hidden="true" />
            <span className="text-sm font-semibold" style={{ color: "oklch(0.22 0.06 240)" }}>Share with SLP</span>
            {activeLinks.length > 0 && (
              <span
                className="text-xs font-semibold px-1.5 py-0.5 rounded-full text-white"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                {activeLinks.length}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-0.5">
            Read-only links for SLPs or support professionals. Expire in 30 days, revocable any time.
          </p>
        </div>
        <Button
          onClick={() =>
            createLink.mutate({
              personId,
              label: `SLP Share — ${new Date().toLocaleDateString()}`,
              accessLevel: "view_only",
              expiresInDays: 30,
            })
          }
          disabled={createLink.isPending}
          size="sm"
          className="text-white text-xs min-h-[36px] flex items-center gap-1.5 flex-shrink-0"
          style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          aria-label="Create a new share link"
        >
          {createLink.isPending ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <LinkIcon className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          New link
        </Button>
      </div>

      {isLoading ? (
        <div className="px-5 py-4 flex justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-gray-300" />
        </div>
      ) : activeLinks.length === 0 ? (
        <div className="px-5 py-5 text-center text-gray-400">
          <Share2 className="h-6 w-6 mx-auto mb-1.5 opacity-30" aria-hidden="true" />
          <p className="text-xs">No active share links. Create one to share progress with your SLP.</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-50">
          {activeLinks.map((link: any) => {
            const url = `${window.location.origin}/tools/speech-progress-tracker/share/${link.token}`;
            const expires = link.expiresAt ? new Date(link.expiresAt) : null;
            const daysUntilExpiry = expires ? Math.ceil((expires.getTime() - Date.now()) / 86400000) : null;
            const needsAccessReview = daysUntilExpiry !== null && daysUntilExpiry >= 0 && daysUntilExpiry <= 3;
            const isCopied = copied === link.token;
            const lastAccessed = link.lastAccessedAt ? new Date(link.lastAccessedAt) : null;
            const daysSinceAccess = lastAccessed
              ? Math.floor((Date.now() - lastAccessed.getTime()) / 86400000)
              : null;
            const accessLabel = lastAccessed
              ? daysSinceAccess === 0
                ? "Viewed today"
                : daysSinceAccess === 1
                ? "Viewed yesterday"
                : `Viewed ${daysSinceAccess} days ago`
              : "Not yet viewed";
            const accessCount = link.accessCount ?? 0;
            return (
              <div key={link.id} className={`px-5 py-3 flex items-start gap-3 ${needsAccessReview ? "bg-amber-50/70" : ""}`}>
                <LinkIcon className="h-3.5 w-3.5 mt-1 flex-shrink-0 text-gray-400" aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-gray-700 truncate">{link.label}</div>
                  <div className="text-xs text-gray-400 mt-0.5 truncate">{url}</div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1">
                    {expires && (
                      <span className={`text-xs ${needsAccessReview ? "font-semibold text-amber-800" : "text-gray-400"}`}>
                        Expires {expires.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}{needsAccessReview ? ` · review in ${Math.max(daysUntilExpiry, 0)} day${daysUntilExpiry === 1 ? "" : "s"}` : ""}
                      </span>
                    )}
                    <span
                      className="text-xs font-medium"
                      style={{ color: lastAccessed ? "oklch(0.48 0.12 192)" : "oklch(0.55 0.05 240)" }}
                    >
                      {accessLabel}
                      {accessCount > 0 && ` · ${accessCount} view${accessCount === 1 ? "" : "s"}`}
                    </span>
                  </div>
                  {needsAccessReview && <details className="mt-2 rounded-lg border border-amber-200 bg-white px-3 py-2 text-xs text-amber-950"><summary className="cursor-pointer font-semibold text-amber-900">Review access before this link expires</summary><p className="mt-2 leading-relaxed">Confirm that this recipient still needs the read-only summary and that its contents remain appropriate to share. Renew to extend access, or revoke it now.</p><div className="mt-2 flex flex-wrap gap-2"><Button size="sm" onClick={() => renewLink.mutate({ linkId: link.id, expiresInDays: 30 })} disabled={renewLink.isPending} className="h-7 bg-teal-700 px-2 text-xs text-white hover:bg-teal-800">Renew for 30 days</Button><Button size="sm" variant="outline" onClick={() => revokeLink.mutate({ linkId: link.id })} disabled={revokeLink.isPending} className="h-7 border-red-300 px-2 text-xs text-red-700 hover:bg-red-50">Revoke access</Button></div></details>}
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyLink(link.token)}
                    className="text-xs min-h-[32px] h-8 flex items-center gap-1"
                    aria-label={`Copy share link: ${link.label}`}
                  >
                    {isCopied ? (
                      <><Check className="h-3 w-3 text-green-600" aria-hidden="true" /> Copied</>
                    ) : (
                      <><Copy className="h-3 w-3" aria-hidden="true" /> Copy</>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => renewLink.mutate({ linkId: link.id, expiresInDays: 30 })}
                    disabled={renewLink.isPending}
                    className="text-xs min-h-[32px] h-8 flex items-center gap-1"
                    aria-label={`Renew share link: ${link.label}`}
                    title="Extend by 30 days"
                  >
                    {renewLink.isPending ? (
                      <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                    ) : (
                      <><RefreshCw className="h-3 w-3" aria-hidden="true" /> Renew</>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => revokeLink.mutate({ linkId: link.id })}
                    disabled={revokeLink.isPending}
                    className="text-xs min-h-[32px] h-8 text-red-500 hover:text-red-600 hover:border-red-300 px-2"
                    aria-label={`Revoke share link: ${link.label}`}
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/** Recordings history — all audio uploads for a person */
function RecordingsHistoryPanel({ personId, canDelete }: { personId: number; canDelete: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const [openIds, setOpenIds] = useState<Set<number>>(new Set());
  const { isAuthenticated } = useAuth();
  const utils = trpc.useUtils();

  const { data: recordings, isLoading } = trpc.speechAudio.getPersonRecordings.useQuery(
    { personId, limit: 50 },
    { enabled: isAuthenticated && personId > 0 }
  );

  const deleteRecording = trpc.speechAudio.deleteRecording.useMutation({
    onSuccess: async () => {
      await Promise.all([
        utils.speechAudio.getPersonRecordings.invalidate({ personId, limit: 50 }),
        utils.speechAudio.getPersonInsights.invalidate({ personId }),
        utils.speech.getProgressDashboard.invalidate({ personId }),
      ]);
      toast.success("Recording removed from Speech Progress Tracker.");
    },
    onError: (error) => toast.error(error.message),
  });

  const toggleOpen = (id: number) => {
    setOpenIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const qualityColor = (q: string | null) => {
    if (!q) return "text-gray-400";
    if (q === "clear") return "text-green-600";
    if (q === "close") return "text-yellow-600";
    return "text-red-400";
  };

  const qualityLabel = (q: string | null) => {
    if (!q) return "Pending";
    if (q === "clear") return "Clear";
    if (q === "close") return "Close";
    return "Not yet";
  };

  const visibleRecordings = expanded ? (recordings ?? []) : (recordings ?? []).slice(0, 5);

  return (
    <div className="mt-6 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-3">
        <FileAudio className="h-4 w-4 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} aria-hidden="true" />
        <div className="flex-1">
          <div className="text-sm font-semibold" style={{ color: "oklch(0.22 0.06 240)" }}>Recordings History</div>
          <div className="text-xs text-gray-500">All uploaded audio files with AI analysis</div>
        </div>
        {recordings && recordings.length > 0 && (
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700">{recordings.length}</span>
        )}
        <Link href="/tools/speech-progress-tracker/audio-privacy" className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline"><ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Privacy guide</Link>
      </div>

      <div className="divide-y divide-gray-50">
        {isLoading && (
          <div className="px-5 py-6 flex items-center gap-2 text-sm text-gray-400">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Loading recordings…
          </div>
        )}
        {!isLoading && (!recordings || recordings.length === 0) && (
          <div className="px-5 py-6 text-center">
            <Mic className="h-8 w-8 mx-auto mb-2 text-gray-200" aria-hidden="true" />
            <p className="text-sm text-gray-400">No recordings yet. Upload audio during a session to see analysis here.</p>
          </div>
        )}
        {visibleRecordings.map((rec: any) => (
          <div key={rec.id} className="px-5 py-3">
            <button
              type="button"
              onClick={() => toggleOpen(rec.id)}
              className="w-full flex items-center gap-3 text-left"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                <Mic className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-semibold" style={{ color: "oklch(0.22 0.06 240)" }}>
                    {rec.targetWord || "Unknown word"}
                  </span>
                  <span className={`text-xs font-medium ${qualityColor(rec.wordAttemptQuality)}`}>
                    {qualityLabel(rec.wordAttemptQuality)}
                  </span>
                </div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {rec.createdAt ? new Date(rec.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : ""}
                  {rec.transcribedText && <span className="ml-2 italic">"{rec.transcribedText}"</span>}
                </div>
              </div>
              {openIds.has(rec.id) ? <ChevronUp className="h-4 w-4 text-gray-300 flex-shrink-0" /> : <ChevronDown className="h-4 w-4 text-gray-300 flex-shrink-0" />}
            </button>

            {openIds.has(rec.id) && (
              <div className="mt-2 ml-11 text-xs text-gray-500 space-y-1">
                {rec.solidSounds?.length > 0 && (
                  <div><span className="font-semibold text-green-600">Solid sounds:</span> {rec.solidSounds.join(", ")}</div>
                )}
                {rec.emergingSounds?.length > 0 && (
                  <div><span className="font-semibold text-yellow-600">Emerging sounds:</span> {rec.emergingSounds.join(", ")}</div>
                )}
                {rec.analysisStatus === "pending" && <div className="text-gray-400 italic">Analysis pending…</div>}
                {rec.analysisStatus === "failed" && <div className="text-red-400 italic">Analysis failed</div>}
                {canDelete && (
                  <button
                    type="button"
                    disabled={deleteRecording.isPending}
                    onClick={() => {
                      if (window.confirm("Remove this recording from Speech Progress Tracker? Its audio and analysis will no longer be available in the tool.")) {
                        deleteRecording.mutate({ recordingId: rec.id });
                      }
                    }}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-900 disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Remove this recording
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {recordings && recordings.length > 5 && (
        <div className="px-5 py-3 border-t border-gray-100">
          <button
            type="button"
            onClick={() => setExpanded(e => !e)}
            className="text-xs font-medium text-teal-600 hover:text-teal-700 flex items-center gap-1"
          >
            {expanded ? <><ChevronUp className="h-3 w-3" /> Show less</> : <><ChevronDown className="h-3 w-3" /> Show all {recordings.length} recordings</>}
          </button>
        </div>
      )}
    </div>
  );
}

export default function SpeechTrackerPersonHub() {
  const { personId } = useParams<{ personId: string }>();
  const id = parseInt(personId ?? "0", 10);
  const { isAuthenticated } = useAuth();

  const { data: person, isLoading: personLoading } = trpc.speech.getPerson.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  const { data: dashboard, isLoading: dashLoading } = trpc.speech.getProgressDashboard.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  // For expiry reminder: fetch share links only for primary caregivers
  const { data: shareLinks } = trpc.speech.getShareLinks.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  const isLoading = personLoading || dashLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (!person) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-500">Profile not found or access denied.</p>
            <Link href="/tools/speech-progress-tracker/dashboard">
              <Button variant="outline" className="mt-4">Back to dashboard</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const summary = dashboard?.summary;
  const canEdit = person.accessRole === "primary" || person.accessRole === "caregiver";
  const isPrimary = person.accessRole === "primary";

  const actions = [
    {
      icon: Play,
      label: "Start a session",
      desc: "Record word attempts in real time",
      href: `/tools/speech-progress-tracker/person/${id}/track`,
      primary: true,
      disabled: !canEdit,
    },
    {
      icon: BookOpen,
      label: "Practice cards",
      desc: "Work through suggested practice targets",
      href: `/tools/speech-progress-tracker/person/${id}/practice`,
      disabled: !canEdit,
    },
    {
      icon: BarChart2,
      label: "Progress dashboard",
      desc: "See patterns and word inventory",
      href: `/tools/speech-progress-tracker/person/${id}/progress`,
    },
    {
      icon: Star,
      label: "Meaningful words",
      desc: "Manage personally important vocabulary",
      href: `/tools/speech-progress-tracker/person/${id}/words`,
      disabled: !canEdit,
    },
    {
      icon: Download,
      label: "Export records",
      desc: "Download a plain-language summary",
      href: `/tools/speech-progress-tracker/person/${id}/export`,
    },
    {
      icon: Image,
      label: "Picture Naming Practice",
      desc: "Show pictures, record attempts, get AI feedback",
      href: `/tools/speech-progress-tracker/person/${id}/picture-naming`,
      disabled: !canEdit,
    },
    {
      icon: Settings,
      label: "Profile settings",
      desc: "Edit communication methods and notes",
      href: `/tools/speech-progress-tracker/person/${id}/settings`,
      disabled: !isPrimary,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
      <Header />

      <main className="flex-1 pt-[88px]">
        <div className="container py-12 max-w-3xl mx-auto">

          {/* Expiry reminder banner — primary caregivers only */}
          {(() => {
            if (!isPrimary || !shareLinks) return null;
            const now = Date.now();
            const threeDaysMs = 3 * 24 * 60 * 60 * 1000;
            const expiringSoon = shareLinks.filter((l: any) =>
              !l.revokedAt &&
              l.expiresAt &&
              new Date(l.expiresAt).getTime() > now &&
              new Date(l.expiresAt).getTime() - now <= threeDaysMs
            );
            if (expiringSoon.length === 0) return null;
            const label = expiringSoon.length === 1
              ? `1 share link expires within 3 days`
              : `${expiringSoon.length} share links expire within 3 days`;
            return (
              <div
                className="mb-6 flex items-start gap-3 rounded-xl px-4 py-3 border"
                style={{ backgroundColor: "oklch(0.97 0.06 55)", borderColor: "oklch(0.85 0.12 55)" }}
                role="alert"
              >
                <Clock
                  className="h-4 w-4 flex-shrink-0 mt-0.5"
                  style={{ color: "oklch(0.55 0.18 55)" }}
                  aria-hidden="true"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold" style={{ color: "oklch(0.35 0.15 55)" }}>
                    Review access: {label}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "oklch(0.45 0.12 55)" }}>
                    Confirm whether each recipient still needs the shared summary, then renew the appropriate link or revoke access. This reminder is shown only to the primary caregiver.
                  </p>
                </div>
                <a href="#share-access-management" className="shrink-0 rounded-lg border border-amber-500 bg-white px-3 py-2 text-xs font-bold text-amber-900 hover:bg-amber-50">Review access</a>
              </div>
            );
          })()}

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 text-sm text-gray-500">
            <Link href="/tools/speech-progress-tracker/dashboard" className="hover:text-gray-700 flex items-center gap-1 transition-colors">
              <ArrowLeft className="h-3 w-3" aria-hidden="true" /> My Profiles
            </Link>
            <span className="text-gray-300">/</span>
            <span style={{ color: "oklch(0.48 0.12 192)" }}>{person.name}</span>
          </div>

          {/* Person header */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm mb-8">
            <div className="flex items-start gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 text-2xl font-bold text-white"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                aria-hidden="true"
              >
                {person.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                    {person.name}
                  </h1>
                  {person.pronouns && <span className="text-gray-500 text-sm">({person.pronouns})</span>}
                  {!isPrimary && (
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-gray-100 text-gray-500">
                      {person.accessRole?.replace(/_/g, " ")}
                    </span>
                  )}
                </div>
                {person.primaryCondition && (
                  <p className="text-gray-600 mt-0.5">{person.primaryCondition}</p>
                )}
                {person.communicationMethods?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {person.communicationMethods.map((m: string) => (
                      <span key={m} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                        {m.replace(/_/g, " ")}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Quick stats */}
            {summary && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-100">
                {[
                  { label: "Sessions", value: summary.totalSessions },
                  { label: "Words tracked", value: summary.totalWordsTracked },
                  { label: "Consistent words", value: summary.consistentWords },
                  { label: "Emerging words", value: summary.emergingWords },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center">
                    <div className="text-2xl font-bold" style={{ color: "oklch(0.48 0.12 192)" }}>{value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {actions.map(({ icon: Icon, label, desc, href, primary, disabled }) => (
              disabled ? (
                <div
                  key={label}
                  className="bg-white rounded-xl p-5 border border-gray-100 opacity-50 cursor-not-allowed"
                  aria-disabled="true"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                      <Icon className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{label}</div>
                      <div className="text-xs text-gray-500">{desc}</div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={label} href={href}>
                  <div
                    className={`group rounded-xl p-5 border cursor-pointer hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 ${primary ? "text-white" : "bg-white border-gray-100"}`}
                    style={primary ? { backgroundColor: "oklch(0.48 0.12 192)", borderColor: "oklch(0.48 0.12 192)" } : {}}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${primary ? "bg-white/20" : ""}`}
                        style={!primary ? { backgroundColor: "oklch(0.94 0.04 192)" } : {}}
                      >
                        <Icon className="h-5 w-5" style={{ color: primary ? "white" : "oklch(0.48 0.12 192)" }} aria-hidden="true" />
                      </div>
                      <div className="flex-1">
                        <div
                          className={`font-semibold text-sm ${primary ? "text-white" : ""}`}
                          style={!primary ? { color: "oklch(0.22 0.06 240)" } : {}}
                        >
                          {label}
                        </div>
                        <div className={`text-xs ${primary ? "text-white/80" : "text-gray-500"}`}>{desc}</div>
                      </div>
                      <ChevronRight
                        className={`h-4 w-4 ${primary ? "text-white/60" : "text-gray-300 group-hover:text-gray-500"} transition-colors`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              )
            ))}
          </div>

          {/* Communication notes */}
          {person.notes && (
            <div className="mt-6 bg-white rounded-xl p-5 border border-gray-100">
              <div className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.48 0.12 192)" }} aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold mb-1" style={{ color: "oklch(0.22 0.06 240)" }}>Communication notes</div>
                  <p className="text-sm text-gray-600 leading-relaxed">{person.notes}</p>
                </div>
              </div>
            </div>
          )}

          {/* Caregiver access panel — primary caregivers only */}
          {isPrimary && <CaregiverAccessPanel personId={id} />}

          {/* Recordings History */}
          <RecordingsHistoryPanel personId={id} canDelete={canEdit} />

          {/* Share links management — primary caregivers only */}
          {isPrimary && <ShareLinksPanel personId={id} />}

          {/* Directory links — SLP & AAC */}
          <div className="mt-6 rounded-xl border border-teal-100 p-5" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
            <div className="text-sm font-semibold mb-3" style={{ color: "oklch(0.30 0.08 192)" }}>
              Looking for professional support?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href="/directory?type=speech-language-pathologist"
                className="group flex items-start gap-3 bg-white rounded-lg p-3 border border-teal-100 hover:border-teal-300 hover:shadow-sm transition-all"
              >
                <div className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.92 0.06 192)" }}>
                  <MessageCircle className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-sm font-semibold group-hover:text-teal-700 transition-colors" style={{ color: "oklch(0.22 0.06 240)" }}>Find an SLP</div>
                  <div className="text-xs text-gray-500 mt-0.5">Speech-language pathologists in our directory</div>
                </div>
              </Link>
              <Link
                href="/technology#aac"
                className="group flex items-start gap-3 bg-white rounded-lg p-3 border border-teal-100 hover:border-teal-300 hover:shadow-sm transition-all"
              >
                <div className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.92 0.06 192)" }}>
                  <Cpu className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-sm font-semibold group-hover:text-teal-700 transition-colors" style={{ color: "oklch(0.22 0.06 240)" }}>AAC devices & apps</div>
                  <div className="text-xs text-gray-500 mt-0.5">Assistive technology resources and guides</div>
                </div>
              </Link>
            </div>
            <p className="text-xs text-gray-400 mt-3">
              This tool supports your observations — it does not replace a speech-language pathologist.
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
