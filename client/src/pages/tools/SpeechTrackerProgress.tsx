/**
 * Speech Progress Tracker — Progress Dashboard
 * Route: /tools/speech-progress-tracker/person/:personId/progress
 *
 * Shows word inventory, session history, summary stats, and
 * Recharts line charts for word inventory growth and session frequency.
 * Warm, non-clinical language throughout.
 *
 * Phase 2 addition: "Share with SLP" button — creates a 30-day read-only
 * share link and copies it to the clipboard.
 */

import { Link, useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, Loader2, BarChart2, Star, BookOpen,
  TrendingUp, MessageCircle, Calendar, Download, Info,
  Share2, Copy, Check, Trash2, Link as LinkIcon, RefreshCw,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
} from "recharts";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import SpeechInsightsPanel from "@/components/speech/SpeechInsightsPanel";
import SEO from "@/components/SEO";

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; desc: string }> = {
  consistent: { label: "Consistent", color: "oklch(0.35 0.15 145)", bg: "oklch(0.90 0.08 145)", desc: "Produced clearly 3+ times" },
  close: { label: "Close", color: "oklch(0.45 0.15 200)", bg: "oklch(0.90 0.06 200)", desc: "Clearly attempting, not yet clear" },
  emerging: { label: "Emerging", color: "oklch(0.50 0.15 55)", bg: "oklch(0.94 0.08 55)", desc: "Beginning to appear" },
  not_yet: { label: "Not yet", color: "oklch(0.50 0.10 30)", bg: "oklch(0.94 0.06 30)", desc: "Attempted but not close" },
  not_observed: { label: "Not observed", color: "oklch(0.55 0.05 240)", bg: "oklch(0.94 0.03 240)", desc: "No clear attempts yet" },
};

// Hex equivalents for Recharts (which doesn't support oklch)
const CHART_COLORS = {
  consistent: "#2d9e5c",
  close: "#3a8fb5",
  emerging: "#d4a017",
  sessions: "#5b8fd6",
  attempts: "#a78bfa",
};

function WordChip({ word, status, isMeaningful }: { word: string; status: string; isMeaningful?: boolean }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.not_observed;
  return (
    <>
    <SEO title="Progress Dashboard — Speech Tracker" description="View speech progress charts and session history." url="/tools/speech-progress-tracker/progress" />
<span
      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium"
      style={{ backgroundColor: cfg.bg, color: cfg.color }}
    >
      {isMeaningful && <Star className="h-3 w-3 fill-current opacity-70" aria-hidden="true" />}
      {word}
    </span>
    </>
  );
}

// Custom tooltip for the inventory growth chart
function InventoryTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-xs">
      <p className="font-semibold text-gray-700 mb-1">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-gray-600">{entry.name}:</span>
          <span className="font-semibold">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

// Custom tooltip for the sessions bar chart
function SessionTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-xs">
      <p className="font-semibold text-gray-700 mb-1">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-gray-600">{entry.name}:</span>
          <span className="font-semibold">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

/** Share with SLP panel — create link, copy, revoke */
function SharePanel({ personId }: { personId: number }) {
  const [copied, setCopied] = useState<string | null>(null);
  const utils = trpc.useUtils();

  const { data: shareLinks, isLoading: linksLoading } = trpc.speech.getShareLinks.useQuery({ personId });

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

  const activeLinks = (shareLinks ?? []).filter((l: any) => !l.revokedAt && (!l.expiresAt || new Date(l.expiresAt) > new Date()));

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="font-bold flex items-center gap-2" style={{ color: "oklch(0.22 0.06 240)" }}>
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Share with SLP or Support Team
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Create a read-only link to share progress with a speech-language pathologist or support professional.
            The link expires in 30 days and can be revoked at any time.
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
          className="text-white text-sm min-h-[44px] flex items-center gap-2 flex-shrink-0"
          style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          aria-label="Create a new share link for SLP"
        >
          {createLink.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <LinkIcon className="h-4 w-4" aria-hidden="true" />
          )}
          Create share link
        </Button>
      </div>

      {linksLoading ? (
        <div className="px-6 py-4 flex justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-gray-300" />
        </div>
      ) : activeLinks.length === 0 ? (
        <div className="px-6 py-6 text-center text-gray-400">
          <Share2 className="h-8 w-8 mx-auto mb-2 opacity-30" aria-hidden="true" />
          <p className="text-sm">No active share links.</p>
          <p className="text-xs mt-1">Create one above to share progress with your SLP.</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-50">
          {activeLinks.map((link: any) => {
            const url = `${window.location.origin}/tools/speech-progress-tracker/share/${link.token}`;
            const expires = link.expiresAt ? new Date(link.expiresAt) : null;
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
              <div key={link.id} className="px-6 py-4 flex items-start gap-3">
                <LinkIcon className="h-4 w-4 mt-0.5 flex-shrink-0 text-gray-400" aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-700 truncate">{link.label}</div>
                  <div className="text-xs text-gray-400 mt-0.5 truncate">{url}</div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1">
                    {expires && (
                      <span className="text-xs text-gray-400">
                        Expires {expires.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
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
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyLink(link.token)}
                    className="text-xs min-h-[36px] flex items-center gap-1"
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
                    className="text-xs min-h-[36px] flex items-center gap-1"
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
                    className="text-xs min-h-[36px] text-red-600 hover:text-red-700 hover:border-red-300"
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

export default function SpeechTrackerProgress() {
  const { personId } = useParams<{ personId: string }>();
  const id = parseInt(personId ?? "0", 10);
  const { isAuthenticated } = useAuth();

  const { data: person } = trpc.speech.getPerson.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  const { data: dashboard, isLoading } = trpc.speech.getProgressDashboard.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  const { data: timeline, isLoading: timelineLoading } = trpc.speech.getProgressTimeline.useQuery(
    { personId: id },
    { enabled: isAuthenticated && id > 0 }
  );

  // Build chart data from timeline
  const inventoryChartData = useMemo(() => {
    if (!timeline?.inventoryGrowth?.length) return [];
    return timeline.inventoryGrowth.map((point: any) => ({
      date: new Date(point.date).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
      Consistent: point.consistentWords,
      Emerging: point.emergingWords,
      Total: point.totalWords,
    }));
  }, [timeline]);

  // Group sessionPoints by week for the bar chart
  const sessionChartData = useMemo(() => {
    if (!timeline?.sessionPoints?.length) return [];
    const weekMap: Record<string, { Sessions: number; Attempts: number }> = {};
    for (const point of timeline.sessionPoints) {
      const d = new Date(point.date);
      const weekStart = new Date(d);
      weekStart.setDate(d.getDate() - d.getDay());
      const label = weekStart.toLocaleDateString(undefined, { month: "short", day: "numeric" });
      if (!weekMap[label]) weekMap[label] = { Sessions: 0, Attempts: 0 };
      weekMap[label].Sessions += 1;
      weekMap[label].Attempts += point.totalAttempts;
    }
    return Object.entries(weekMap).map(([week, v]) => ({ week, ...v }));
  }, [timeline]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  const summary = dashboard?.summary;
  const wordInventory = dashboard?.wordInventory;
  const recentSessions = dashboard?.recentSessions ?? [];
  const activeTargets = dashboard?.activeTargets ?? [];

  const allWords = [
    ...(wordInventory?.consistent ?? []).map((w: any) => ({ ...w, status: "consistent" })),
    ...(wordInventory?.close ?? []).map((w: any) => ({ ...w, status: "close" })),
    ...(wordInventory?.emerging ?? []).map((w: any) => ({ ...w, status: "emerging" })),
  ];

  const hasChartData = inventoryChartData.length >= 2;
  const hasSessionData = sessionChartData.length >= 2;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
      <Header />

      <main className="flex-1 pt-[88px]">
        <div className="container py-8 max-w-3xl mx-auto">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 text-sm text-gray-500">
            <Link
              href={`/tools/speech-progress-tracker/person/${id}`}
              className="hover:text-gray-700 flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="h-3 w-3" aria-hidden="true" /> {person?.name ?? "Profile"}
            </Link>
            <span className="text-gray-300">/</span>
            <span style={{ color: "oklch(0.48 0.12 192)" }}>Progress</span>
          </div>

          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <h1
              className="text-2xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}
            >
              {person?.name}'s Progress
            </h1>
            <Link href={`/tools/speech-progress-tracker/person/${id}/export`}>
              <Button variant="outline" className="flex items-center gap-2 text-sm">
                <Download className="h-4 w-4" aria-hidden="true" /> Export
              </Button>
            </Link>
          </div>

          {/* Disclaimer */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800 mb-6 flex items-start gap-2">
            <Info className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Family-reported observations only.</strong> This is not a clinical assessment or formal speech evaluation.
              Please share with a speech-language pathologist for professional interpretation.
            </span>
          </div>

          {/* Summary stats */}
          {summary && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Sessions completed", value: summary.totalSessions, icon: Calendar },
                { label: "Words tracked", value: summary.totalWordsTracked, icon: BookOpen },
                { label: "Consistent words", value: summary.consistentWords, icon: TrendingUp },
                { label: "Spontaneous attempts", value: summary.spontaneousAttempts, icon: MessageCircle },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
                  <Icon className="h-5 w-5 mx-auto mb-2" style={{ color: "oklch(0.48 0.12 192)" }} aria-hidden="true" />
                  <div className="text-2xl font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>{value}</div>
                  <div className="text-xs text-gray-500 mt-0.5 leading-tight">{label}</div>
                </div>
              ))}
            </div>
          )}

          {/* ── AUDIO ANALYSIS INSIGHTS ── */}
          {isAuthenticated && id > 0 && (
            <div className="mb-6">
              <SpeechInsightsPanel personId={id} />
            </div>
          )}

          {/* ── SHARE WITH SLP ── */}
          {isAuthenticated && id > 0 && <SharePanel personId={id} />}

          {/* ── CHARTS ── */}
          {timelineLoading ? (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex justify-center mb-6">
              <Loader2 className="h-6 w-6 animate-spin text-gray-300" />
            </div>
          ) : (
            <>
              {/* Word inventory growth chart */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                  <h2 className="font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>Word inventory over time</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    How many words are in each category after each session
                  </p>
                </div>
                <div className="p-6">
                  {hasChartData ? (
                    <ResponsiveContainer width="100%" height={220}>
                      <LineChart data={inventoryChartData} margin={{ top: 4, right: 16, left: -16, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis
                          dataKey="date"
                          tick={{ fontSize: 11, fill: "#9ca3af" }}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          allowDecimals={false}
                          tick={{ fontSize: 11, fill: "#9ca3af" }}
                          tickLine={false}
                          axisLine={false}
                        />
                        <Tooltip content={<InventoryTooltip />} />
                        <Legend
                          wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
                          iconType="circle"
                          iconSize={8}
                        />
                        <Line
                          type="monotone"
                          dataKey="Total"
                          stroke={CHART_COLORS.sessions}
                          strokeWidth={2.5}
                          dot={{ r: 4, fill: CHART_COLORS.sessions, strokeWidth: 0 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="Consistent"
                          stroke={CHART_COLORS.consistent}
                          strokeWidth={2.5}
                          dot={{ r: 4, fill: CHART_COLORS.consistent, strokeWidth: 0 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="Emerging"
                          stroke={CHART_COLORS.emerging}
                          strokeWidth={2.5}
                          strokeDasharray="5 3"
                          dot={{ r: 4, fill: CHART_COLORS.emerging, strokeWidth: 0 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="text-center py-8 text-gray-400">
                      <TrendingUp className="h-8 w-8 mx-auto mb-2 opacity-30" aria-hidden="true" />
                      <p className="text-sm">Complete at least 2 sessions to see the growth chart.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Session frequency chart */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                  <h2 className="font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>Session activity by week</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Number of sessions and total attempts per week
                  </p>
                </div>
                <div className="p-6">
                  {hasSessionData ? (
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={sessionChartData} margin={{ top: 4, right: 16, left: -16, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis
                          dataKey="week"
                          tick={{ fontSize: 11, fill: "#9ca3af" }}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          allowDecimals={false}
                          tick={{ fontSize: 11, fill: "#9ca3af" }}
                          tickLine={false}
                          axisLine={false}
                        />
                        <Tooltip content={<SessionTooltip />} />
                        <Legend
                          wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
                          iconType="circle"
                          iconSize={8}
                        />
                        <Bar
                          dataKey="Sessions"
                          fill={CHART_COLORS.sessions}
                          radius={[4, 4, 0, 0]}
                          maxBarSize={40}
                        />
                        <Bar
                          dataKey="Attempts"
                          fill={CHART_COLORS.attempts}
                          radius={[4, 4, 0, 0]}
                          maxBarSize={40}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="text-center py-8 text-gray-400">
                      <Calendar className="h-8 w-8 mx-auto mb-2 opacity-30" aria-hidden="true" />
                      <p className="text-sm">Session activity will appear here after more sessions are recorded.</p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* Word inventory */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>Word inventory</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Based on confirmed observations.{" "}
                <Star className="h-3 w-3 inline" style={{ color: "oklch(0.72 0.15 55)" }} aria-hidden="true" />{" "}
                = personally meaningful word.
              </p>
            </div>

            {allWords.length === 0 ? (
              <div className="px-6 py-12 text-center text-gray-400">
                <BarChart2 className="h-10 w-10 mx-auto mb-3 opacity-40" aria-hidden="true" />
                <p className="text-sm">No words in the inventory yet.</p>
                <p className="text-xs mt-1">
                  Complete a tracking session and confirm some attempts to start building the inventory.
                </p>
              </div>
            ) : (
              <div className="p-6 space-y-6">
                {(["consistent", "close", "emerging"] as const).map((status) => {
                  const words = allWords.filter((w) => w.status === status);
                  if (words.length === 0) return null;
                  const cfg = STATUS_CONFIG[status];
                  return (
                    <div key={status}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-sm font-semibold" style={{ color: cfg.color }}>{cfg.label}</span>
                        <span className="text-xs text-gray-400">— {cfg.desc}</span>
                        <span className="ml-auto text-xs text-gray-400">
                          {words.length} word{words.length !== 1 ? "s" : ""}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {words.map((w: any) => (
                          <WordChip key={w.word} word={w.word} status={status} isMeaningful={w.isMeaningful} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Active practice targets */}
          {activeTargets.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>Current practice targets</h2>
              </div>
              <div className="p-4 space-y-3">
                {activeTargets.map((target: any) => (
                  <div
                    key={target.id}
                    className="flex items-start gap-3 px-4 py-3 rounded-xl"
                    style={{ backgroundColor: "oklch(0.96 0.03 192)" }}
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
                      style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                      aria-hidden="true"
                    >
                      {target.targetWord.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>
                        {target.targetWord}
                      </div>
                      <div className="text-xs text-gray-600 mt-0.5">{target.reason}</div>
                      <div className="text-xs text-gray-400 mt-0.5">
                        {target.recommendedBy === "system" ? "Suggested by the tool" : "Caregiver-selected"}
                        {target.practiceSessionCount > 0 &&
                          ` · ${target.practiceSessionCount} practice session${target.practiceSessionCount !== 1 ? "s" : ""}`}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-6 pb-4">
                <Link href={`/tools/speech-progress-tracker/person/${id}/practice`}>
                  <Button variant="outline" className="w-full text-sm">
                    Go to practice cards
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {/* Recent sessions */}
          {recentSessions.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-bold" style={{ color: "oklch(0.22 0.06 240)" }}>Recent sessions</h2>
              </div>
              <div className="divide-y divide-gray-50">
                {recentSessions.map((session: any) => (
                  <div key={session.id} className="px-6 py-4 flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "oklch(0.94 0.04 192)" }}
                    >
                      <BookOpen className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium" style={{ color: "oklch(0.22 0.06 240)" }}>
                        {session.sessionType === "track"
                          ? "Tracking session"
                          : session.sessionType === "practice"
                          ? "Practice session"
                          : "Track & practice"}
                      </div>
                      {session.context && <div className="text-xs text-gray-500">{session.context}</div>}
                      <div className="text-xs text-gray-400">
                        {new Date(session.createdAt).toLocaleDateString(undefined, {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </div>
                    </div>
                    <Link href={`/tools/speech-progress-tracker/person/${id}/review/${session.id}`}>
                      <Button variant="outline" size="sm" className="text-xs min-h-[36px]">
                        Review
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Start session CTA */}
          <div className="mt-6 text-center">
            <Link href={`/tools/speech-progress-tracker/person/${id}/track`}>
              <Button className="text-white min-h-[44px]" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                Start a new session
              </Button>
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
