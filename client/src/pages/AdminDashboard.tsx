/**
 * Ability Village -- Admin Dashboard
 * Review practice submissions, manage users, and view site stats
 * Admin-only page
 */
import React, { useState } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Shield,
  Users,
  FileText,
  BookOpen,
  ChevronRight,
  Loader2,
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  ChevronDown,
  ChevronUp,
  Building2,
  Mail,
  MapPin,
  Phone,
  Globe,
  UserCheck,
  UserX,
  Edit2,
  ClipboardCheck,
  BellRing,
  Stethoscope,
} from "lucide-react";
import { Calendar, BarChart2, CircleDollarSign, Lightbulb, Search, MessageSquare, Star, ThumbsUp, ThumbsDown } from "lucide-react";
import { Download } from "lucide-react";
import { Send, X as XIcon } from "lucide-react";
import { conditions as allConditions, CATEGORY_LABELS } from "@/data/conditions";
import { getConditionHub } from "@/data/conditionsExtended";

// ── Condition of the Week email generator ─────────────────────────────────────
function getISOWeekAdmin(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}
function buildCOTWEmailHtml(): string {
  const weekNum = getISOWeekAdmin(new Date());
  const enriched = allConditions.filter(c => {
    const hub = getConditionHub(c.slug);
    return hub?.faq?.length && hub?.affiliateBooks?.length;
  });
  const condition = enriched[weekNum % enriched.length];
  if (!condition) return "<p>No condition available for this week.</p>";
  const hub = getConditionHub(condition.slug);
  const book = hub?.affiliateBooks?.[0];
  const faq = hub?.faq?.[0];
  const conditionUrl = `https://abilityvillage.com/conditions/${condition.slug}`;
  const bookUrl = book ? `https://www.amazon.com/dp/${book.asin}?tag=specialnee06a-20` : "";
  const categoryLabel = CATEGORY_LABELS[condition.category] ?? condition.category;
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ability Village — Condition of the Week</title></head>
<body style="margin:0;padding:0;background:#f4f7f6;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7f6;padding:32px 16px;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);">
  <tr><td style="background:linear-gradient(135deg,#0d6e6e 0%,#0a5555 100%);padding:32px 40px;text-align:center;">
    <p style="margin:0 0 4px;color:rgba(255,255,255,0.7);font-size:12px;text-transform:uppercase;letter-spacing:2px;">Ability Village Newsletter</p>
    <h1 style="margin:0;color:#ffffff;font-size:28px;font-weight:700;font-family:Georgia,serif;">Condition of the Week</h1>
    <p style="margin:8px 0 0;color:rgba(255,255,255,0.8);font-size:14px;">Week ${weekNum} — Your trusted source for disability &amp; special needs support</p>
  </td></tr>
  <tr><td style="padding:32px 40px 24px;">
    <p style="margin:0 0 8px;color:#0d6e6e;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;">${categoryLabel}</p>
    <h2 style="margin:0 0 12px;color:#1a2e3b;font-size:24px;font-weight:700;font-family:Georgia,serif;">${condition.name}</h2>
    <p style="margin:0 0 4px;color:#6b7280;font-size:12px;"><strong>Prevalence:</strong> ${condition.prevalence}</p>
    <p style="margin:16px 0;color:#374151;font-size:15px;line-height:1.7;">${condition.overview.slice(0, 280)}...</p>
    ${faq ? `<div style="background:#f0faf9;border-left:4px solid #0d6e6e;border-radius:0 8px 8px 0;padding:16px 20px;margin:20px 0;">
      <p style="margin:0 0 6px;color:#0d6e6e;font-size:12px;font-weight:700;text-transform:uppercase;">Frequently Asked</p>
      <p style="margin:0 0 8px;color:#1a2e3b;font-size:14px;font-weight:600;">${faq.question}</p>
      <p style="margin:0;color:#4b5563;font-size:13px;line-height:1.6;">${faq.answer.slice(0, 200)}...</p>
    </div>` : ""}
    <table cellpadding="0" cellspacing="0" style="margin:24px 0;"><tr>
      <td style="padding-right:12px;"><a href="${conditionUrl}" style="display:inline-block;background:#0d6e6e;color:#ffffff;text-decoration:none;font-size:14px;font-weight:700;padding:12px 24px;border-radius:8px;">Explore ${condition.name} &rarr;</a></td>
      <td><a href="${conditionUrl}#financial" style="display:inline-block;border:2px solid #0d6e6e;color:#0d6e6e;text-decoration:none;font-size:14px;font-weight:600;padding:10px 20px;border-radius:8px;">Financial Benefits</a></td>
    </tr></table>
  </td></tr>
  ${book ? `<tr><td style="padding:0 40px 32px;">
    <div style="background:#fffbf5;border:1px solid #fde68a;border-radius:12px;padding:20px 24px;">
      <p style="margin:0 0 12px;color:#92400e;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;">Recommended Reading</p>
      <table cellpadding="0" cellspacing="0" width="100%"><tr>
        <td width="64" style="padding-right:16px;vertical-align:top;"><a href="${bookUrl}"><img src="https://images-na.ssl-images-amazon.com/images/P/${book.asin}.01.MZZZZZZZ.jpg" width="64" style="border-radius:6px;display:block;" alt="${book.title}"></a></td>
        <td style="vertical-align:top;">
          <a href="${bookUrl}" style="color:#1a2e3b;text-decoration:none;font-size:14px;font-weight:700;line-height:1.4;">${book.title}</a>
          <p style="margin:4px 0;color:#6b7280;font-size:12px;">${book.author}</p>
          <a href="${bookUrl}" style="display:inline-block;margin-top:8px;background:#e07b39;color:#ffffff;text-decoration:none;font-size:12px;font-weight:700;padding:6px 14px;border-radius:6px;">View on Amazon &rarr;</a>
        </td>
      </tr></table>
    </div>
  </td></tr>` : ""}
  <tr><td style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:24px 40px;text-align:center;">
    <p style="margin:0 0 8px;color:#9ca3af;font-size:12px;">You're receiving this because you subscribed at <a href="https://abilityvillage.com" style="color:#0d6e6e;">abilityvillage.com</a></p>
    <p style="margin:0;color:#9ca3af;font-size:12px;"><a href="https://abilityvillage.com/newsletter/unsubscribe?token={{UNSUB_TOKEN}}" style="color:#9ca3af;">Unsubscribe</a> &middot; <a href="https://abilityvillage.com" style="color:#9ca3af;">Visit Website</a></p>
  </td></tr>
</table></td></tr></table>
</body></html>`;
}
import SEO from "@/components/SEO";
import FirstMonthPerformanceReview from "@/components/FirstMonthPerformanceReview";
import { GuidedStartConversionSummary, QuarterlySearchInsightsChecklist } from "@/components/AdminInsightReviewGuides";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type AdminTab = "submissions" | "users" | "blog" | "claims" | "newsletter" | "events" | "org-suggestions" | "feature-requests" | "analytics" | "downloads" | "search-analytics" | "resource-proposals" | "community-qa" | "reviews" | "contact-submissions" | "volunteer-applications";
type RejectionPrompt = { title: string; description: string; onConfirm: (note: string) => void };
type ApprovalPrompt = { title: string; description: string; onConfirm: (message: string) => void };

const CONTACT_TYPE_LABELS: Record<string, string> = {
  general: "General Inquiry",
  join: "Join the Directory",
  partner: "Partnership / Sponsorship",
  donate: "Donate / Support Us",
  media: "Press / Media",
};

const STATUS_COLORS: Record<string, string> = {
  pending: "oklch(0.72 0.15 55)",
  approved: "oklch(0.55 0.15 140)",
  rejected: "oklch(0.65 0.15 10)",
};

const STATUS_BG: Record<string, string> = {
  pending: "oklch(0.97 0.04 80)",
  approved: "oklch(0.97 0.04 140)",
  rejected: "oklch(0.97 0.04 10)",
};

const VOLUNTEER_STATUS_LABELS: Record<string, string> = {
  pending: "Pending review",
  approved: "Approved",
  rejected: "Denied",
};

function parseEventReviewList(value: unknown): string[] {
  if (Array.isArray(value)) return value.filter((item): item is string => typeof item === "string" && Boolean(item.trim()));
  if (typeof value !== "string" || !value.trim()) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string" && Boolean(item.trim())) : [];
  } catch {
    return value.split(",").map(item => item.trim()).filter(Boolean);
  }
}

function VolunteerApplicationStatusTag({ status }: { status: string }) {
  const Icon = status === "approved" ? CheckCircle : status === "rejected" ? XCircle : Clock;
  return <span className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold" style={{ backgroundColor: STATUS_BG[status] ?? STATUS_BG.pending, borderColor: STATUS_COLORS[status] ?? STATUS_COLORS.pending, color: STATUS_COLORS[status] ?? STATUS_COLORS.pending }}><Icon className="h-3.5 w-3.5" />{VOLUNTEER_STATUS_LABELS[status] ?? "Pending review"}</span>;
}

const SEARCH_INSIGHT_STATUSES = ["new", "reviewing", "planned", "addressed", "not_actionable"] as const;
type SearchInsightStatus = (typeof SEARCH_INSIGHT_STATUSES)[number];

export default function AdminDashboard() {
  const { user, loading, isAuthenticated } = useAuth();
  const utils = trpc.useUtils();
  const directContactSubmissionId = Number(new URLSearchParams(window.location.search).get("submission")) || null;
  const directVolunteerApplicationId = Number(new URLSearchParams(window.location.search).get("application")) || null;
  const directEventSubmissionId = Number(new URLSearchParams(window.location.search).get("event")) || null;
  const [activeTab, setActiveTab] = useState<AdminTab>(() => {
    const requested = new URLSearchParams(window.location.search).get("tab") as AdminTab | null;
    const allowed: AdminTab[] = ["submissions", "users", "blog", "claims", "newsletter", "events", "org-suggestions", "feature-requests", "analytics", "downloads", "search-analytics", "resource-proposals", "community-qa", "reviews", "contact-submissions", "volunteer-applications"];
    return requested && allowed.includes(requested) ? requested : "submissions";
  });
  const [showEmailPreview, setShowEmailPreview] = useState(false);
  const [emailHtmlCopied, setEmailHtmlCopied] = useState(false);
  const [qaPage, setQaPage] = useState(0);
  const [reviewsPage, setReviewsPage] = useState(0);
  const QA_PAGE_SIZE = 10;
  const REVIEWS_PAGE_SIZE = 10;
  const [expandedSubmission, setExpandedSubmission] = useState<number | null>(null);
  const [adminNotes, setAdminNotes] = useState<Record<number, string>>({});
  const [searchInsightStatus, setSearchInsightStatus] = useState<"all" | SearchInsightStatus>("all");
  const [searchInsightNotes, setSearchInsightNotes] = useState<Record<number, string>>({});
  const [searchInsightExportMessage, setSearchInsightExportMessage] = useState("");
  const [roleChangeConfirm, setRoleChangeConfirm] = useState<number | null>(null);
  const [rejectionPrompt, setRejectionPrompt] = useState<RejectionPrompt | null>(null);
  const [approvalPrompt, setApprovalPrompt] = useState<ApprovalPrompt | null>(null);
  const [expandedContactSubmission, setExpandedContactSubmission] = useState<number | null>(directContactSubmissionId);
  const [expandedVolunteerApplication, setExpandedVolunteerApplication] = useState<number | null>(directVolunteerApplicationId);
  const [expandedEventSubmission, setExpandedEventSubmission] = useState<number | null>(directEventSubmissionId);
  const [eventReviewNotes, setEventReviewNotes] = useState<Record<number, string>>({});
  const [decisionEmailFeedback, setDecisionEmailFeedback] = useState("");
  const [contactStatusFilter, setContactStatusFilter] = useState<"pending" | "approved" | "rejected" | "all">(() => directContactSubmissionId ? "all" : "pending");
  const [volunteerStatusFilter, setVolunteerStatusFilter] = useState<"pending" | "approved" | "rejected" | "all">(() => directVolunteerApplicationId ? "all" : "pending");

  const { data: submissions, isLoading: subLoading, refetch: refetchSubs } = trpc.practice.getAll.useQuery({}, {
    enabled: isAuthenticated && user?.role === "admin",
  });

  const { data: users, isLoading: usersLoading, refetch: refetchUsers } = trpc.admin.getUsers.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin" && activeTab === "users",
  });

  const { data: posts, isLoading: postsLoading } = trpc.blog.getAll.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin" && activeTab === "blog",
  });
  const { data: claims, isLoading: claimsLoading, refetch: refetchClaims } = trpc.claim.getAll.useQuery({ status: "all" }, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  const { data: subscribers, isLoading: subsLoading } = trpc.newsletter.getAll.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin" && activeTab === "newsletter",
  });
  const { data: subCount } = trpc.newsletter.getCount.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  const { data: adminEvents, isLoading: eventsLoading, refetch: refetchEvents } = trpc.events.adminList.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  const { data: orgSuggestions, isLoading: orgSuggestionsLoading } = trpc.directory.listOrgSuggestions.useQuery({ status: "all" }, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  const { data: featureReqs, isLoading: featureReqsLoading, refetch: refetchFeatureReqs } = trpc.directory.listFeatureRequests.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  const updateEventStatusMutation = trpc.events.updateStatus.useMutation({ onSuccess: (data) => { refetchEvents(); if (data.emailDelivered !== undefined) setDecisionEmailFeedback(data.emailDelivered ? "Decision saved and the event submitter was emailed." : "Decision saved. The event submitter email could not be delivered."); } });
  const reviewOrgSuggestionMutation = trpc.directory.reviewOrgSuggestion.useMutation({ onSuccess: (data) => { utils.directory.listOrgSuggestions.invalidate(); if (data.emailDelivered !== undefined) setDecisionEmailFeedback(data.emailDelivered ? "Decision saved and the organization suggester was emailed." : "Decision saved. The organization suggester email could not be delivered."); } });
  const { data: resourceProposals, isLoading: resourceProposalsLoading } = trpc.resourceProposals.adminList.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  const { data: contactSubmissions, isLoading: contactSubmissionsLoading } = trpc.contact.adminList.useQuery({ status: contactStatusFilter }, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  const reviewContactSubmissionMutation = trpc.contact.review.useMutation({
    onSuccess: (data) => { utils.contact.adminList.invalidate(); setDecisionEmailFeedback(data.emailDelivered ? "Decision saved and a review-outcome email was sent to the applicant." : "Decision saved. The applicant email could not be delivered."); },
  });
  const { data: volunteerApplications, isLoading: volunteerApplicationsLoading } = trpc.volunteers.adminListApplications.useQuery({ status: "all" }, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  const { data: veteransDirectorySummary } = trpc.veteransDirectory.adminSummary.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  const reviewVolunteerApplicationMutation = trpc.volunteers.adminReviewApplication.useMutation({
    onSuccess: (data) => { utils.volunteers.adminListApplications.invalidate(); setDecisionEmailFeedback(data.emailDelivered ? "Decision saved and a review-outcome email was sent to the volunteer applicant." : "Decision saved. The volunteer applicant email could not be delivered."); },
  });
  const resendNewsletterConfirmationMutation = trpc.newsletter.resendConfirmation.useMutation({
    onSuccess: (data) => setDecisionEmailFeedback(data.emailDelivered ? "A newsletter confirmation reminder was sent." : "The confirmation reminder could not be delivered."),
  });
  const reviewResourceProposalMutation = trpc.resourceProposals.review.useMutation({ onSuccess: () => utils.resourceProposals.adminList.invalidate() });
  const { data: sponsorshipCampaigns } = trpc.sponsorship.adminCampaigns.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  const updateFeatureReqMutation = trpc.directory.updateFeatureRequestStatus.useMutation({ onSuccess: () => refetchFeatureReqs() });
  // Search analytics
  const { data: topQueries, refetch: refetchTopQueries } = trpc.aiSearch.getTopQueries.useQuery(
    { limit: 50 },
    { enabled: isAuthenticated && user?.role === "admin" && activeTab === "search-analytics" }
  );
  const { data: topicFrequency } = trpc.aiSearch.getTopicFrequency.useQuery(
    { insightStatus: searchInsightStatus === "all" ? undefined : searchInsightStatus, limit: 10 },
    { enabled: isAuthenticated && user?.role === "admin" && activeTab === "search-analytics" }
  );
  const { data: recentSearches, refetch: refetchRecentSearches } = trpc.aiSearch.getRecentSearches.useQuery(
    { limit: 50 },
    { enabled: isAuthenticated && user?.role === "admin" && activeTab === "search-analytics" }
  );
  const { data: searchInsightSummary, refetch: refetchSearchInsightSummary } = trpc.aiSearch.getInsights.useQuery(
    undefined,
    { enabled: isAuthenticated && user?.role === "admin" && activeTab === "search-analytics" }
  );
  const { data: downloadActivity, isLoading: downloadActivityLoading } = trpc.downloads.adminActivity.useQuery(
    { limit: 100 },
    { enabled: isAuthenticated && user?.role === "admin" && activeTab === "downloads" }
  );
  const updateSearchInsightMutation = trpc.aiSearch.updateInsight.useMutation({
    onSuccess: () => {
      void refetchTopQueries();
      void refetchRecentSearches();
      void refetchSearchInsightSummary();
    },
  });
  const exportSearchInsightsMutation = trpc.aiSearch.exportInsights.useMutation({
    onSuccess: ({ csv, rowCount }) => {
      const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `ability-village-ai-search-insights-${new Date().toISOString().slice(0, 10)}.csv`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
      setSearchInsightExportMessage(`Downloaded ${rowCount} private search insight${rowCount === 1 ? "" : "s"}.`);
    },
    onError: () => setSearchInsightExportMessage("The private CSV could not be prepared. Please try again."),
  });
  const exportTopicFrequencyMutation = trpc.aiSearch.exportTopicFrequency.useMutation({
    onSuccess: ({ csv, rowCount }) => {
      const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `ability-village-ai-search-topic-trends-${new Date().toISOString().slice(0, 10)}.csv`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
      setSearchInsightExportMessage(`Downloaded ${rowCount} aggregate search trend${rowCount === 1 ? "" : "s"}.`);
    },
    onError: () => setSearchInsightExportMessage("The private trend CSV could not be prepared. Please try again."),
  });

  // Community Q&A moderation
  const { data: pendingQuestions, refetch: refetchQuestions } = trpc.community.listPendingQuestions.useQuery(
    undefined,
    { enabled: isAuthenticated && user?.role === "admin" }
  );
  const { data: pendingAnswers, refetch: refetchAnswers } = trpc.community.listPendingAnswers.useQuery(
    undefined,
    { enabled: isAuthenticated && user?.role === "admin" }
  );
  const approveQuestionMutation = trpc.community.approveQuestion.useMutation({ onSuccess: () => refetchQuestions() });
  const approveAnswerMutation = trpc.community.approveAnswer.useMutation({ onSuccess: () => refetchAnswers() });
  // Reviews moderation
  const { data: pendingReviews, refetch: refetchReviews } = trpc.reviews.listPendingReviews.useQuery(
    undefined,
    { enabled: isAuthenticated && user?.role === "admin" }
  );
  const approveReviewMutation = trpc.reviews.approveReview.useMutation({ onSuccess: () => refetchReviews() });
  const reviewClaimMutation = trpc.claim.review.useMutation({
    onSuccess: () => refetchClaims(),
  });

  const updateStatusMutation = trpc.practice.updateStatus.useMutation({
    onSuccess: (data) => { refetchSubs(); if (data.emailDelivered !== undefined) setDecisionEmailFeedback(data.emailDelivered ? "Decision saved and the listing applicant was emailed." : "Decision saved. The listing applicant email could not be delivered."); },
  });

  const updateRoleMutation = trpc.admin.updateUserRole.useMutation({
    onSuccess: () => { setRoleChangeConfirm(null); refetchUsers(); },
  });

  if (loading) {
    return (
    <>
    <SEO title="Admin Dashboard — Ability Village" description="Ability Village administrator dashboard." url="/admin" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
        </main>
        <Footer />
      </div>
    </>
  );
  }

  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center px-4">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-400" />
            <h2 className="text-xl font-bold text-gray-700 mb-2">Admin Access Required</h2>
            <p className="text-gray-500 mb-6">You need admin privileges to access this page.</p>
            <Link href="/" className="text-sm font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
              Return to Home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const pendingCount = submissions?.filter(s => s.status === "pending").length ?? 0;
  const approvedCount = submissions?.filter(s => s.status === "approved").length ?? 0;
  const rejectedCount = submissions?.filter(s => s.status === "rejected").length ?? 0;
  const eventPendingCount = (adminEvents as any[])?.filter((event: any) => event.status === "pending_review").length ?? 0;
  const orgSuggestionPendingCount = (orgSuggestions as any[])?.filter((suggestion: any) => suggestion.status === "pending").length ?? 0;
  const resourceProposalPendingCount = (resourceProposals ?? []).filter(proposal => proposal.status === "pending").length;
  const contactSubmissionPendingCount = (contactSubmissions ?? []).filter(submission => submission.status === "pending").length;
  const volunteerApplicationPendingCount = (volunteerApplications ?? []).filter(application => application.status === "pending").length;
  const veteransDirectoryPendingCount = veteransDirectorySummary?.pending ?? 0;
  const volunteerStatusCounts = {
    pending: volunteerApplicationPendingCount,
    approved: (volunteerApplications ?? []).filter(application => application.status === "approved").length,
    rejected: (volunteerApplications ?? []).filter(application => application.status === "rejected").length,
    all: (volunteerApplications ?? []).length,
  };
  const visibleVolunteerApplications = (volunteerApplications ?? []).filter(application => volunteerStatusFilter === "all" || application.status === volunteerStatusFilter);
  const claimPendingCount = claims?.filter((claim: any) => claim.status === "pending").length ?? 0;
  const communityPendingCount = ((pendingQuestions as any[])?.length ?? 0) + ((pendingAnswers as any[])?.length ?? 0);
  const reviewPendingCount = (pendingReviews as any[])?.length ?? 0;
  const totalPendingApprovalCount = pendingCount + eventPendingCount + orgSuggestionPendingCount + resourceProposalPendingCount + contactSubmissionPendingCount + volunteerApplicationPendingCount + veteransDirectoryPendingCount + claimPendingCount + communityPendingCount + reviewPendingCount;
  const publishedPosts = posts?.filter(p => p.published).length ?? 0;
  const draftPosts = posts?.filter(p => !p.published).length ?? 0;
  const adminTabs = [
    { id: "submissions" as AdminTab, label: "Practice Submissions", icon: Building2, badge: pendingCount },
    { id: "events" as AdminTab, label: "Events", icon: Calendar, badge: eventPendingCount },
    { id: "org-suggestions" as AdminTab, label: "Org Suggestions", icon: Building2, badge: orgSuggestionPendingCount },
    { id: "resource-proposals" as AdminTab, label: "Resource Proposals", icon: Lightbulb, badge: resourceProposalPendingCount },
    { id: "contact-submissions" as AdminTab, label: "Contact Submissions", icon: Mail, badge: contactSubmissionPendingCount },
    { id: "volunteer-applications" as AdminTab, label: "Volunteer Applications", icon: Users, badge: volunteerApplicationPendingCount },
    { id: "claims" as AdminTab, label: "Claim Requests", icon: Shield, badge: claimPendingCount },
    { id: "community-qa" as AdminTab, label: "Community Q&A", icon: MessageSquare, badge: communityPendingCount },
    { id: "reviews" as AdminTab, label: "Reviews", icon: Star, badge: reviewPendingCount },
    { id: "feature-requests" as AdminTab, label: "Feature Requests", icon: Lightbulb, badge: (featureReqs as any[])?.filter((r: any) => r.status === "new").length ?? 0 },
    { id: "users" as AdminTab, label: "Users", icon: Users, badge: 0 },
    { id: "blog" as AdminTab, label: "Blog Posts", icon: BookOpen, badge: 0 },
    { id: "newsletter" as AdminTab, label: "Newsletter", icon: Mail, badge: subCount ?? 0 },
    { id: "analytics" as AdminTab, label: "Analytics", icon: BarChart2, badge: 0 },
    { id: "downloads" as AdminTab, label: "Downloads", icon: Download, badge: 0 },
    { id: "search-analytics" as AdminTab, label: "Search Analytics", icon: Search, badge: 0 },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">

        {/* -- HERO -- */}
        <section className="py-10 px-4" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white">Admin Dashboard</span>
            </div>
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8" style={{ color: "oklch(0.72 0.15 55)" }} />
              <div>
                <h1 className="text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Admin Dashboard
                </h1>
                <p className="text-sm mt-0.5" style={{ color: "oklch(0.72 0.04 240)" }}>
                  Manage submissions, users, and content for Ability Village
                </p>
              </div>
            </div>

            <Link href="/admin/story-studio" className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-teal-200/40 bg-teal-500/20 px-4 py-2 text-sm font-bold text-white focus-visible:ring-2 focus-visible:ring-amber-300"><MessageSquare aria-hidden="true" className="h-4 w-4" />Private story review</Link>

            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Pending Approvals", value: totalPendingApprovalCount, color: "oklch(0.72 0.15 55)", icon: Clock },
                { label: "Approved", value: approvedCount, color: "oklch(0.55 0.15 140)", icon: CheckCircle },
                { label: "Rejected", value: rejectedCount, color: "oklch(0.65 0.15 10)", icon: XCircle },
                { label: "Total Users", value: users?.length ?? "—", color: "oklch(0.48 0.12 192)", icon: Users },
              ].map(({ label, value, color, icon: Icon }) => (
                <div key={label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4" style={{ color }} />
                    <span className="text-xs font-medium" style={{ color: "oklch(0.80 0.04 240)" }}>{label}</span>
                  </div>
                  <div className="text-2xl font-bold">{value}</div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-3"><Link href="/admin/approvals" className="inline-flex items-center gap-2 rounded-lg border border-teal-200/40 bg-teal-500/20 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-teal-500/30"><ClipboardCheck className="h-4 w-4" />Open Unified Approval Inbox</Link><Link href="/admin/veterans-directory" className="inline-flex items-center gap-2 rounded-lg border border-blue-200/40 bg-blue-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-blue-400/25"><Shield className="h-4 w-4" />Veterans Directory{veteransDirectoryPendingCount > 0 ? ` (${veteransDirectoryPendingCount})` : ""}</Link><Link href="/admin/dental-candidates/new-york" className="inline-flex items-center gap-2 rounded-lg border border-cyan-200/40 bg-cyan-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-cyan-400/25"><Stethoscope className="h-4 w-4" />New York dental candidates</Link><Link href="/admin/directory-coverage" className="inline-flex items-center gap-2 rounded-lg border border-teal-200/40 bg-teal-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-teal-400/25"><BarChart2 className="h-4 w-4" />Directory Coverage</Link><Link href="/admin/directory-source-review" className="inline-flex items-center gap-2 rounded-lg border border-teal-200/40 bg-teal-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-teal-400/25"><Shield className="h-4 w-4" />Review Address Sources</Link><Link href="/admin/brand-authorizations" className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100"><Shield className="h-4 w-4" />Brand authorizations</Link><Link href="/admin/site-notifications" className="inline-flex items-center gap-2 rounded-lg border border-sky-200/40 bg-sky-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-sky-400/25"><BellRing className="h-4 w-4" />Site notifications</Link><Link href="/admin/one-pager-insights" className="inline-flex items-center gap-2 rounded-lg border border-indigo-200/40 bg-indigo-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-indigo-400/25"><BarChart2 className="h-4 w-4" />Overview Insights</Link><Link href="/admin/hub-task-insights" className="inline-flex items-center gap-2 rounded-lg border border-cyan-200/40 bg-cyan-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-cyan-400/25"><BarChart2 className="h-4 w-4" />Hub Task Insights</Link><Link href="/admin/page-interest" className="inline-flex items-center gap-2 rounded-lg border border-violet-200/40 bg-violet-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-violet-400/25"><BarChart2 className="h-4 w-4" />Page Interest</Link><Link href="/admin/member-signups" className="inline-flex items-center gap-2 rounded-lg border border-teal-200/40 bg-teal-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-teal-400/25"><UserCheck className="h-4 w-4" />Member signup requests</Link><Link href="/admin/one-pager-leads" className="inline-flex items-center gap-2 rounded-lg border border-teal-200/40 bg-teal-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-teal-400/25"><Users className="h-4 w-4" />Overview Leads</Link><Link href="/admin/crash-telemetry" className="inline-flex items-center gap-2 rounded-lg border border-rose-200/40 bg-rose-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-rose-400/25"><AlertTriangle className="h-4 w-4" />Crash Monitoring</Link><Link href="/admin/petition-supporters" className="inline-flex items-center gap-2 rounded-lg border border-amber-200/40 bg-amber-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-amber-400/25"><Users className="h-4 w-4" />Dental Petition Supporters</Link><Link href="/admin/sponsorships" className="inline-flex items-center gap-2 rounded-lg border border-orange-200/40 bg-orange-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-orange-400/25"><CircleDollarSign className="h-4 w-4" />Review Sponsorships</Link><Link href="/admin/analytics/hub-description-experiment" className="inline-flex items-center gap-2 rounded-lg border border-sky-200/40 bg-sky-400/15 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-sky-400/25"><BarChart2 className="h-4 w-4" />Hub Copy Test</Link><Link href="/admin/migration-audit" className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white/20"><ClipboardCheck className="h-4 w-4" />Review Original-Site Migration Audit</Link><Link href="/admin/canada-coverage" className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white/20"><Globe className="h-4 w-4" />Manage Canada Coverage</Link></div>
          </div>
        </section>

        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start">
          <aside className="hidden lg:sticky lg:top-[104px] lg:block" aria-label="Administrator workspace navigation">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 bg-slate-950 px-4 py-4 text-white">
                <div className="flex items-center justify-between gap-3"><p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-200">Review queues</p><span className="rounded-full bg-amber-300 px-2 py-0.5 text-xs font-extrabold text-slate-950" aria-label={`${totalPendingApprovalCount} submissions require approval`}>{totalPendingApprovalCount}</span></div>
                <p className="mt-1 text-sm text-white/80">Counts update as decisions are saved.</p>
              </div>
              <nav className="max-h-[calc(100vh-16rem)] space-y-1 overflow-y-auto p-2">
                {adminTabs.map(tab => {
                  const active = activeTab === tab.id;
                  return <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors ${active ? "bg-teal-700 text-white" : "text-slate-700 hover:bg-teal-50 hover:text-teal-900"}`} aria-current={active ? "page" : undefined}>
                    <tab.icon className="h-4 w-4 shrink-0" />
                    <span className="min-w-0 flex-1 truncate">{tab.label}</span>
                    {tab.badge > 0 && <span className={`min-w-5 rounded-full px-1.5 py-0.5 text-center text-xs font-bold ${active ? "bg-white text-teal-800" : "bg-amber-100 text-amber-900"}`}>{tab.badge}</span>}
                  </button>;
                })}
              </nav>
              <div className="border-t border-slate-100 p-2">
                <Link href="/admin/veterans-directory" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-900"><Shield className="h-4 w-4" /><span className="min-w-0 flex-1 truncate">Veterans Directory</span>{veteransDirectoryPendingCount > 0 && <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-xs font-bold text-amber-900">{veteransDirectoryPendingCount}</span>}</Link>
                <Link href="/admin/dental-candidates/new-york" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-cyan-50 hover:text-cyan-900"><Stethoscope className="h-4 w-4" /><span className="min-w-0 flex-1 truncate">New York dental candidates</span></Link>
                <Link href="/admin/directory-coverage" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-900"><BarChart2 className="h-4 w-4" /><span className="min-w-0 flex-1 truncate">Directory coverage</span></Link>
                <Link href="/admin/directory-source-review" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-900"><Shield className="h-4 w-4" /><span className="min-w-0 flex-1 truncate">Review address sources</span></Link>
                <Link href="/admin/brand-authorizations" className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100"><Shield className="h-4 w-4" />Brand authorizations</Link><Link href="/admin/site-notifications" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-900"><BellRing className="h-4 w-4" /><span className="min-w-0 flex-1 truncate">Site notifications</span></Link><Link href="/admin/one-pager-insights" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-indigo-50 hover:text-indigo-900"><BarChart2 className="h-4 w-4" /><span className="min-w-0 flex-1 truncate">Overview insights</span></Link><Link href="/admin/hub-task-insights" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-cyan-50 hover:text-cyan-900"><BarChart2 className="h-4 w-4" /><span className="min-w-0 flex-1 truncate">Hub task insights</span></Link><Link href="/admin/page-interest" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-violet-50 hover:text-violet-900"><BarChart2 className="h-4 w-4" /><span className="min-w-0 flex-1 truncate">Page interest</span></Link><Link href="/admin/one-pager-leads" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-900"><Users className="h-4 w-4" /><span className="min-w-0 flex-1 truncate">Overview leads</span></Link>
                <Link href="/admin/crash-telemetry" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-rose-50 hover:text-rose-900"><AlertTriangle className="h-4 w-4" /><span className="min-w-0 flex-1 truncate">Crash monitoring</span></Link>
                <Link href="/admin/petition-supporters" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-amber-50 hover:text-amber-900"><Users className="h-4 w-4" /><span className="min-w-0 flex-1 truncate">Petition supporters</span></Link>
                <Link href="/admin/sponsorships" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-orange-50 hover:text-orange-900"><CircleDollarSign className="h-4 w-4" /><span className="min-w-0 flex-1 truncate">Sponsorships</span>{(sponsorshipCampaigns ?? []).filter((campaign: any) => campaign.status === "pending_approval").length > 0 && <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-xs font-bold text-amber-900">{(sponsorshipCampaigns ?? []).filter((campaign: any) => campaign.status === "pending_approval").length}</span>}</Link>
                <Link href="/admin/migration-submissions" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-900"><ClipboardCheck className="h-4 w-4" /><span className="truncate">Stories & employment</span></Link>
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            <label className="mb-5 block lg:hidden">
              <span className="mb-1 flex items-center justify-between text-xs font-bold uppercase tracking-wide text-slate-600">Administrator workspace <span className="rounded-full bg-amber-100 px-2 py-0.5 text-amber-900">{totalPendingApprovalCount} pending</span></span>
              <select value={activeTab} onChange={event => setActiveTab(event.target.value as AdminTab)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600">
                {adminTabs.map(tab => <option key={tab.id} value={tab.id}>{tab.label}{tab.badge > 0 ? ` (${tab.badge})` : ""}</option>)}
              </select>
            </label>

            {decisionEmailFeedback && <div className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 text-sm text-teal-900" role="status"><span><strong>Email update:</strong> {decisionEmailFeedback}</span><button type="button" onClick={() => setDecisionEmailFeedback("")} className="shrink-0 text-xs font-bold text-teal-800 underline">Dismiss</button></div>}

          {/* -- SUBMISSIONS TAB -- */}
          {activeTab === "submissions" && (
            <div>
              {subLoading && (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="w-6 h-6 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
                </div>
              )}
              {!subLoading && (!submissions || submissions.length === 0) && (
                <div className="text-center py-20">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-gray-200" />
                  <h3 className="text-xl font-semibold text-gray-500" style={{ fontFamily: "'Playfair Display', serif" }}>
                    No submissions yet
                  </h3>
                </div>
              )}
              {!subLoading && submissions && submissions.length > 0 && (
                <div className="space-y-3">
                  {/* Filter pills */}
                  <div className="flex items-center gap-2 mb-5 flex-wrap">
                    <span className="text-sm text-gray-500">{submissions.length} total</span>
                    <div className="flex gap-2 ml-auto">
                      {["pending", "approved", "rejected"].map(s => {
                        const count = submissions.filter(sub => sub.status === s).length;
                        return (
                          <span key={s} className="px-3 py-1 rounded-full text-xs font-semibold capitalize"
                            style={{ backgroundColor: STATUS_BG[s], color: STATUS_COLORS[s] }}>
                            {s}: {count}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {submissions.map(sub => (
                    <div key={sub.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                      {/* Row header */}
                      <div
                        className="flex items-center gap-4 p-5 cursor-pointer hover:bg-gray-50 transition-colors"
                        onClick={() => setExpandedSubmission(expandedSubmission === sub.id ? null : sub.id)}
                      >
                        <div className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: STATUS_COLORS[sub.status ?? "pending"] }} />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 text-sm">
                            {sub.organization ?? `${sub.firstName} ${sub.lastName}`}
                          </h3>
                          <div className="flex items-center gap-3 mt-0.5 text-xs text-gray-400">
                            <span className="capitalize">{sub.practiceType?.replace("_", " ")}</span>
                            <span>·</span>
                            <span>{sub.city ?? "Unknown"}, {sub.country?.toUpperCase()}</span>
                            <span>·</span>
                            <span className="capitalize font-medium" style={{ color: STATUS_COLORS[sub.status ?? "pending"] }}>
                              {sub.status ?? "pending"}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {sub.status === "pending" && (
                            <>
                              <button
                                onClick={e => { e.stopPropagation(); updateStatusMutation.mutate({ id: sub.id, status: "approved", adminNotes: adminNotes[sub.id] }); }}
                                disabled={updateStatusMutation.isPending}
                                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-colors"
                                style={{ backgroundColor: "oklch(0.55 0.15 140)" }}
                                title="Approve"
                              >
                                <CheckCircle className="w-3.5 h-3.5" /> Approve
                              </button>
                              <button
                                onClick={e => { e.stopPropagation(); setRejectionPrompt({ title: `Reject ${sub.organization ?? `${sub.firstName} ${sub.lastName}`}`, description: "The note is saved to this private listing submission and is required for a rejection.", onConfirm: adminNotes => updateStatusMutation.mutate({ id: sub.id, status: "rejected", adminNotes }) }); }}
                                disabled={updateStatusMutation.isPending}
                                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-colors"
                                style={{ backgroundColor: "oklch(0.65 0.15 10)" }}
                                title="Reject"
                              >
                                <XCircle className="w-3.5 h-3.5" /> Reject
                              </button>
                            </>
                          )}
                          {expandedSubmission === sub.id
                            ? <ChevronUp className="w-4 h-4 text-gray-400" />
                            : <ChevronDown className="w-4 h-4 text-gray-400" />
                          }
                        </div>
                      </div>

                      {/* Expanded details */}
                      {expandedSubmission === sub.id && (
                        <div className="border-t border-gray-100 p-5 bg-gray-50">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            {[
                              { icon: Users, label: "Contact", value: `${sub.firstName} ${sub.lastName}` },
                              { icon: Mail, label: "Email", value: sub.email },
                              { icon: Phone, label: "Phone", value: sub.phone ?? "—" },
                              { icon: Globe, label: "Website", value: sub.website ?? "—" },
                              { icon: MapPin, label: "Address", value: [sub.address, sub.city, sub.state, sub.country?.toUpperCase()].filter(Boolean).join(", ") || "—" },
                              { icon: Building2, label: "Practice Type", value: sub.practiceType?.replace("_", " ") ?? "—" },
                            ].map(({ icon: Icon, label, value }) => (
                              <div key={label} className="flex items-start gap-2">
                                <Icon className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
                                <div>
                                  <p className="text-xs font-medium text-gray-500">{label}</p>
                                  <p className="text-sm text-gray-900">{value}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                          {sub.bio && (
                            <div className="mb-4">
                              <p className="text-xs font-medium text-gray-500 mb-1">Bio / Description</p>
                              <p className="text-sm text-gray-700 leading-relaxed">{sub.bio}</p>
                            </div>
                          )}
                          {/* Admin notes */}
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1.5">Admin Notes (optional)</label>
                            <textarea
                              value={adminNotes[sub.id] ?? sub.adminNotes ?? ""}
                              onChange={e => setAdminNotes(n => ({ ...n, [sub.id]: e.target.value }))}
                              rows={2}
                              placeholder="Add notes about this submission..."
                              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none resize-none"
                            />
                          </div>
                          {sub.adminNotes && (
                            <p className="text-xs text-gray-400 mt-1">Previous note: {sub.adminNotes}</p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {pendingReviews && (pendingReviews as any[]).length > REVIEWS_PAGE_SIZE && (
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => setReviewsPage(p => Math.max(0, p - 1))}
                    disabled={reviewsPage === 0}
                    className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 disabled:opacity-40 hover:bg-gray-50 transition-colors"
                  >
                    ← Previous
                  </button>
                  <span className="text-sm text-gray-500">
                    Page {reviewsPage + 1} of {Math.ceil((pendingReviews as any[]).length / REVIEWS_PAGE_SIZE)}
                  </span>
                  <button
                    onClick={() => setReviewsPage(p => p + 1)}
                    disabled={(reviewsPage + 1) * REVIEWS_PAGE_SIZE >= (pendingReviews as any[]).length}
                    className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 disabled:opacity-40 hover:bg-gray-50 transition-colors"
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* -- CONTACT SUBMISSIONS TAB -- */}
          {activeTab === "contact-submissions" && (
            <section aria-labelledby="contact-submissions-heading">
              <div className="mb-5 flex flex-col gap-2 rounded-2xl border border-teal-100 bg-teal-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Direct review queue</p>
                  <h2 id="contact-submissions-heading" className="mt-1 text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Contact submissions</h2>
                  <p className="mt-1 text-sm text-slate-600">“Join the Directory” messages arrive here. Every email link opens this queue and expands the exact submission.</p>
                </div>
                <span className="w-fit rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900">{contactSubmissionPendingCount} awaiting decision</span>
              </div>

              <div className="mb-4 flex flex-wrap items-center gap-2" aria-label="Filter contact submissions by review status">
                <span className="mr-1 text-xs font-bold uppercase tracking-wide text-slate-500">Show</span>
                {(["pending", "approved", "rejected", "all"] as const).map(status => <button key={status} type="button" onClick={() => setContactStatusFilter(status)} className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize transition-colors ${contactStatusFilter === status ? "bg-teal-700 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-teal-50"}`}>{status === "all" ? "All requests" : status === "pending" ? "Pending review" : status}</button>)}
              </div>

              {contactSubmissionsLoading && <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-teal-700" /></div>}
              {!contactSubmissionsLoading && contactSubmissions?.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                  <Mail className="mx-auto h-10 w-10 text-slate-300" />
                  <h3 className="mt-3 text-lg font-semibold text-slate-700">No contact submissions yet</h3>
                  <p className="mt-1 text-sm text-slate-500">New messages from the Contact page will appear here with a direct link in the administrator email.</p>
                </div>
              )}
              {!contactSubmissionsLoading && (contactSubmissions ?? []).map((submission) => {
                const isExpanded = expandedContactSubmission === submission.id;
                const isTarget = directContactSubmissionId === submission.id;
                const label = CONTACT_TYPE_LABELS[submission.type] ?? submission.type;
                return (
                  <article key={submission.id} className={`mb-3 overflow-hidden rounded-2xl border bg-white shadow-sm ${isTarget ? "border-teal-500 ring-2 ring-teal-200" : "border-slate-100"}`}>
                    <div className="flex cursor-pointer flex-col gap-3 p-5 sm:flex-row sm:items-center" onClick={() => setExpandedContactSubmission(isExpanded ? null : submission.id)}>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-slate-900">{submission.organization || submission.name}</h3>
                          {isTarget && <span className="rounded-full bg-teal-100 px-2 py-0.5 text-xs font-bold text-teal-800">Opened from email</span>}
                        </div>
                        <p className="mt-1 text-sm text-slate-600">{label} · {submission.name} · {submission.email}</p>
                        <p className="mt-1 text-xs font-medium" style={{ color: STATUS_COLORS[submission.status] ?? STATUS_COLORS.pending }}>{submission.status === "pending" ? "Awaiting your decision" : submission.status === "approved" ? "Approved" : "Denied"} · Submission #{submission.id}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2" onClick={(event) => event.stopPropagation()}>
                        {submission.status === "pending" && <>
                          <button onClick={() => setApprovalPrompt({ title: `Approve ${submission.organization || submission.name}`, description: `Confirm approval and optionally add a personal note for ${submission.name}. This note is included in their approval email.`, onConfirm: (approvalMessage) => reviewContactSubmissionMutation.mutate({ id: submission.id, status: "approved", approvalMessage }) })} disabled={reviewContactSubmissionMutation.isPending} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white"><CheckCircle className="h-3.5 w-3.5" />Approve</button>
                          <button onClick={() => setRejectionPrompt({ title: `Deny ${submission.organization || submission.name}`, description: "This private denial note is required and will be stored with the contact submission.", onConfirm: (adminNotes) => reviewContactSubmissionMutation.mutate({ id: submission.id, status: "rejected", adminNotes }) })} disabled={reviewContactSubmissionMutation.isPending} className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white"><XCircle className="h-3.5 w-3.5" />Deny</button>
                        </>}
                        {isExpanded ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
                      </div>
                    </div>
                    {isExpanded && <div className="border-t border-slate-100 bg-slate-50 p-5">
                      <dl className="grid gap-4 text-sm sm:grid-cols-2">
                        <div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Review queue</dt><dd className="mt-1 text-slate-900">{submission.type === "join" ? "Directory contact requests" : "Contact submissions"}</dd></div>
                        <div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Submitted</dt><dd className="mt-1 text-slate-900">{new Date(submission.createdAt).toLocaleString()}</dd></div>
                        {submission.phone && <div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Phone</dt><dd className="mt-1 text-slate-900">{submission.phone}</dd></div>}
                        {submission.organization && <div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Organization</dt><dd className="mt-1 text-slate-900">{submission.organization}</dd></div>}
                      </dl>
                      <div className="mt-5"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Message</p><p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-800">{submission.message}</p></div>
                      {submission.adminNotes && <div className="mt-5 rounded-xl border border-slate-200 bg-white p-3"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Private decision note</p><p className="mt-1 text-sm text-slate-700">{submission.adminNotes}</p></div>}
                    </div>}
                  </article>
                );
              })}
            </section>
          )}

          {/* -- VOLUNTEER APPLICATIONS TAB -- */}
          {activeTab === "volunteer-applications" && (
            <section aria-labelledby="volunteer-applications-heading">
              <div className="mb-5 flex flex-col gap-2 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">Private review queue</p>
                  <h2 id="volunteer-applications-heading" className="mt-1 text-xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Volunteer applications</h2>
                  <p className="mt-1 text-sm text-slate-600">Applications stay private. Approval permits a follow-up conversation; it does not automatically place anyone into a volunteer role.</p>
                </div>
                <span className="w-fit rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900">{volunteerApplicationPendingCount} awaiting decision</span>
              </div>
              <div className="mb-4 flex flex-wrap items-center gap-2" aria-label="Filter volunteer applications by review status">
                <span className="mr-1 text-xs font-bold uppercase tracking-wide text-slate-500">Filter by status</span>
                {(["pending", "approved", "rejected", "all"] as const).map(status => <button key={status} type="button" onClick={() => setVolunteerStatusFilter(status)} aria-pressed={volunteerStatusFilter === status} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${volunteerStatusFilter === status ? "bg-emerald-700 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-emerald-50"}`}><span>{status === "all" ? "All applications" : VOLUNTEER_STATUS_LABELS[status]}</span><span className={`rounded-full px-1.5 py-0.5 ${volunteerStatusFilter === status ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"}`}>{volunteerStatusCounts[status]}</span></button>)}
              </div>
              {volunteerApplicationsLoading && <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-emerald-700" /></div>}
              {!volunteerApplicationsLoading && visibleVolunteerApplications.length === 0 && <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center"><Users className="mx-auto h-10 w-10 text-slate-300" /><h3 className="mt-3 text-lg font-semibold text-slate-700">No volunteer applications yet</h3><p className="mt-1 text-sm text-slate-500">New applications from the Volunteers page will appear here, with a direct link in the administrator email.</p></div>}
              {!volunteerApplicationsLoading && visibleVolunteerApplications.map(application => {
                const isExpanded = expandedVolunteerApplication === application.id;
                const isTarget = directVolunteerApplicationId === application.id;
                let interests: string[] = [];
                try { interests = JSON.parse(application.interests) as string[]; } catch { interests = [application.interests]; }
                return <article key={application.id} className={`mb-3 overflow-hidden rounded-2xl border bg-white shadow-sm ${isTarget ? "border-emerald-500 ring-2 ring-emerald-200" : "border-slate-100"}`}>
                  <div className="flex cursor-pointer flex-col gap-3 p-5 sm:flex-row sm:items-center" onClick={() => setExpandedVolunteerApplication(isExpanded ? null : application.id)}>
                    <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold text-slate-900">{application.name}</h3><VolunteerApplicationStatusTag status={application.status} />{isTarget && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">Opened from email</span>}</div><p className="mt-1 text-sm text-slate-600">{application.email} · {[application.city, application.stateProvince, application.country].filter(Boolean).join(", ")}</p><p className="mt-1 text-xs font-medium text-slate-500">Application #{application.id}{application.status === "pending" ? " · Awaiting your decision" : ""}</p></div>
                    <div className="flex shrink-0 items-center gap-2" onClick={event => event.stopPropagation()}>{application.status === "pending" && <><button onClick={() => setApprovalPrompt({ title: `Approve ${application.name}`, description: "Confirm this application and optionally add a personal note for the volunteer applicant. Approval does not assign a volunteer role.", onConfirm: adminNotes => reviewVolunteerApplicationMutation.mutate({ id: application.id, status: "approved", adminNotes }) })} disabled={reviewVolunteerApplicationMutation.isPending} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white"><CheckCircle className="h-3.5 w-3.5" />Approve</button><button onClick={() => setRejectionPrompt({ title: `Deny ${application.name}`, description: "This private denial note is required and will be included in the applicant’s decision email.", onConfirm: adminNotes => reviewVolunteerApplicationMutation.mutate({ id: application.id, status: "rejected", adminNotes }) })} disabled={reviewVolunteerApplicationMutation.isPending} className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white"><XCircle className="h-3.5 w-3.5" />Deny</button></>}{isExpanded ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}</div>
                  </div>
                  {isExpanded && <div className="border-t border-slate-100 bg-slate-50 p-5"><dl className="grid gap-4 text-sm sm:grid-cols-2"><div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Availability</dt><dd className="mt-1 text-slate-900">{application.availability}</dd></div><div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Submitted</dt><dd className="mt-1 text-slate-900">{new Date(application.createdAt).toLocaleString()}</dd></div>{application.phone && <div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Phone</dt><dd className="mt-1 text-slate-900">{application.phone}</dd></div>}<div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Privacy confirmation</dt><dd className="mt-1 text-slate-900">{application.privacyConfirmed ? "Confirmed" : "Not confirmed"}</dd></div></dl><div className="mt-5"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Areas of interest</p><div className="mt-2 flex flex-wrap gap-2">{interests.map(interest => <span key={interest} className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">{interest}</span>)}</div></div>{application.accessibilityNotes && <div className="mt-5"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Accessibility or support notes</p><p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-800">{application.accessibilityNotes}</p></div>}{application.experience && <div className="mt-5"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Relevant experience</p><p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-800">{application.experience}</p></div>}{application.message && <div className="mt-5"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Applicant message</p><p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-800">{application.message}</p></div>}{application.adminNotes && <div className="mt-5 rounded-xl border border-slate-200 bg-white p-3"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Private decision note</p><p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">{application.adminNotes}</p></div>}</div>}
                </article>;
              })}
            </section>
          )}

          {/* -- USERS TAB -- */}
          {activeTab === "users" && (
            <div>
              {usersLoading && (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="w-6 h-6 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
                </div>
              )}
              {!usersLoading && users && (
                <div>
                  <p className="text-sm text-gray-500 mb-5">{users.length} registered user{users.length !== 1 ? "s" : ""}</p>
                  <div className="space-y-3">
                    {users.map(u => (
                      <div key={u.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                          style={{ backgroundColor: u.role === "admin" ? "oklch(0.72 0.15 55)" : "oklch(0.48 0.12 192)" }}>
                          {(u.name ?? u.email ?? "U")[0].toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 text-sm">{u.name ?? "—"}</h3>
                          <p className="text-xs text-gray-400 mt-0.5">{u.email}</p>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold capitalize"
                            style={{
                              backgroundColor: u.role === "admin" ? "oklch(0.97 0.04 55)" : "oklch(0.97 0.02 240)",
                              color: u.role === "admin" ? "oklch(0.72 0.15 55)" : "oklch(0.45 0.02 240)",
                            }}>
                            {u.role}
                          </span>
                          {u.id !== user?.id && (
                            <select
                              aria-label={`Change role for ${u.name ?? u.email ?? "user"}`}
                              value={u.role}
                              disabled={updateRoleMutation.isPending}
                              onChange={event => updateRoleMutation.mutate({ userId: u.id, role: event.target.value as "user" | "editor" | "admin" })}
                              className="rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:opacity-60"
                            >
                              <option value="user">User</option>
                              <option value="editor">Editor</option>
                              <option value="admin">Admin</option>
                            </select>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* -- BLOG TAB -- */}
          {activeTab === "blog" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-500">{posts?.length ?? 0} total posts</span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: "oklch(0.97 0.04 140)", color: "oklch(0.55 0.15 140)" }}>
                    {publishedPosts} published
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: "oklch(0.97 0.02 240)", color: "oklch(0.45 0.02 240)" }}>
                    {draftPosts} drafts
                  </span>
                </div>
                <Link href="/admin/blog">
                  <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium"
                    style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                    <Edit2 className="w-4 h-4" /> Manage Posts
                  </button>
                </Link>
              </div>
              {postsLoading && (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="w-6 h-6 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
                </div>
              )}
              {!postsLoading && posts && posts.length > 0 && (
                <div className="space-y-3">
                  {posts.slice(0, 10).map(post => (
                    <div key={post.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${post.published ? "bg-green-500" : "bg-gray-300"}`} />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-sm truncate">{post.title}</h3>
                        <div className="flex items-center gap-3 mt-0.5 text-xs text-gray-400">
                          <span className="capitalize">{post.category.replace("_", " ")}</span>
                          <span>·</span>
                          <span className={post.published ? "text-green-600 font-medium" : "text-gray-400"}>
                            {post.published ? "Published" : "Draft"}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer"
                          className="p-2 rounded-lg text-gray-400 hover:text-teal-600 hover:bg-teal-50 transition-colors">
                          <Eye className="w-4 h-4" />
                        </a>
                        <Link href="/admin/blog">
                          <button className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                            <Edit2 className="w-4 h-4" />
                          </button>
                        </Link>
                      </div>
                    </div>
                  ))}
                  {posts.length > 10 && (
                    <Link href="/admin/blog">
                      <p className="text-center text-sm py-4" style={{ color: "oklch(0.48 0.12 192)" }}>
                        View all {posts.length} posts in Blog Manager
                      </p>
                    </Link>
                  )}
                </div>
              )}
              {!postsLoading && (!posts || posts.length === 0) && (
                <div className="text-center py-16">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-200" />
                  <p className="text-gray-500 mb-4">No blog posts yet.</p>
                  <Link href="/admin/blog">
                    <button className="px-5 py-2.5 rounded-xl text-white text-sm font-medium"
                      style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                      Create First Post
                    </button>
                  </Link>
                </div>
              )}
            </div>
          )}
          {/* -- CLAIMS TAB -- */}
          {activeTab === "claims" && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm text-gray-500">{claims?.length ?? 0} total claims</span>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: "oklch(0.97 0.04 80)", color: "oklch(0.55 0.14 55)" }}>
                  {claims?.filter((c: any) => c.status === "pending").length ?? 0} pending
                </span>
              </div>
              {claimsLoading && <div className="flex items-center justify-center py-16"><Loader2 className="w-6 h-6 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} /></div>}
              {!claimsLoading && claims && claims.length > 0 && (
                <div className="space-y-4">
                  {claims.map((claim: any) => (
                    <div key={claim.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-gray-900 text-sm">{claim.name}</span>
                            <span className="px-2 py-0.5 rounded-full text-xs font-semibold capitalize"
                              style={{ backgroundColor: STATUS_BG[claim.status] ?? STATUS_BG.pending, color: STATUS_COLORS[claim.status] ?? STATUS_COLORS.pending }}>
                              {claim.status}
                            </span>
                          </div>
                          <div className="text-xs text-gray-500 space-y-0.5">
                            <div className="flex items-center gap-1"><Mail className="h-3 w-3" /> {claim.email}</div>
                            {claim.phone && <div className="flex items-center gap-1"><Phone className="h-3 w-3" /> {claim.phone}</div>}
                            <div className="flex items-center gap-1"><Building2 className="h-3 w-3" /> Listing: {claim.listingName} (ID: {claim.listingId})</div>
                            <div className="flex items-center gap-1"><FileText className="h-3 w-3" /> Proof type: {claim.proofType}</div>
                          </div>
                        </div>
                        {claim.status === "pending" && (
                          <div className="flex gap-2 flex-shrink-0">
                            <button onClick={() => reviewClaimMutation.mutate({ id: claim.id, status: "approved" })}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-semibold"
                              style={{ backgroundColor: "oklch(0.55 0.15 140)" }}>
                              <CheckCircle className="w-3.5 h-3.5" /> Approve
                            </button>
                            <button onClick={() => setRejectionPrompt({ title: `Reject claim for ${claim.listingName}`, description: "The rejection note is retained with the private claim request.", onConfirm: adminNotes => reviewClaimMutation.mutate({ id: claim.id, status: "rejected", adminNotes }) })}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-semibold"
                              style={{ backgroundColor: "oklch(0.65 0.15 10)" }}>
                              <XCircle className="w-3.5 h-3.5" /> Reject
                            </button>
                          </div>
                        )}
                      </div>
                      {claim.adminNotes && (
                        <div className="mt-2 p-3 rounded-lg text-xs text-gray-600" style={{ backgroundColor: "oklch(0.97 0.02 240)" }}>
                          <strong>Admin notes:</strong> {claim.adminNotes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
              {!claimsLoading && (!claims || claims.length === 0) && (
                <div className="text-center py-16">
                  <Shield className="w-12 h-12 mx-auto mb-4 text-gray-200" />
                  <p className="text-gray-500">No claim requests yet.</p>
                </div>
              )}
            </div>
          )}

          {/* -- NEWSLETTER TAB -- */}
          {activeTab === "newsletter" && (
            <div>
              <div className="mb-4 rounded-xl border border-sky-100 bg-sky-50 px-4 py-3 text-sm text-sky-900"><strong>Newsletter status is not an approval queue.</strong> “Pending” means the subscriber has not completed their own email confirmation yet; do not approve on their behalf.</div>
              <div className="flex items-center gap-4 mb-6">
              <span className="text-sm text-gray-500">{subscribers?.length ?? 0} total subscribers</span>
                <button
                  onClick={() => setShowEmailPreview(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all hover:-translate-y-0.5"
                  style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
                >
                  <Send className="h-3.5 w-3.5" />
                  Weekly Email Preview
                </button>
                {subscribers && (subscribers as any[]).length > 0 && (
                  <button
                    onClick={() => {
                      const rows = [
                        ["Email", "Name", "Region", "Confirmed", "Subscribed At"],
                        ...(subscribers as any[]).map((s: any) => [
                          s.email,
                          s.name ?? "",
                          s.region ?? "all",
                          s.confirmed ? "Yes" : "No",
                          s.createdAt ? new Date(s.createdAt).toLocaleDateString() : "",
                        ]),
                      ];
                      const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
                      const blob = new Blob([csv], { type: "text/csv" });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = `ability-village-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all hover:-translate-y-0.5"
                    style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>
                )}
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: "oklch(0.97 0.04 140)", color: "oklch(0.55 0.15 140)" }}>
                  {(subscribers as any[])?.filter((s: any) => s.confirmed).length ?? 0} confirmed
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: "oklch(0.97 0.02 240)", color: "oklch(0.45 0.02 240)" }}>
                  {(subscribers as any[])?.filter((s: any) => !s.confirmed).length ?? 0} unconfirmed
                </span>
              </div>
              {subsLoading && <div className="flex items-center justify-center py-16"><Loader2 className="w-6 h-6 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} /></div>}
              {!subsLoading && subscribers && (subscribers as any[]).length > 0 && (
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-3 shadow-sm md:p-0">
                  <div className="space-y-3 md:hidden">
                    {(subscribers as any[]).map((sub: any) => (
                      <article key={sub.id} className="rounded-xl border border-slate-200 bg-white p-3">
                        <div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="truncate text-sm font-bold text-slate-900">{sub.email}</p><p className="mt-0.5 text-xs text-slate-500">{sub.name ?? "No name provided"} · {(sub.region ?? "all").toUpperCase()}</p></div><span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${sub.confirmed ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-600"}`}>{sub.confirmed ? "Confirmed" : "Pending"}</span></div>
                        <div className="mt-3 flex items-center justify-between gap-3"><span className="text-xs text-slate-500">Subscribed {sub.subscribedAt ? new Date(sub.subscribedAt).toLocaleDateString() : "—"}</span>{!sub.confirmed ? <button type="button" onClick={() => resendNewsletterConfirmationMutation.mutate({ id: sub.id })} disabled={resendNewsletterConfirmationMutation.isPending} className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-bold text-teal-800 disabled:opacity-60"><Mail className="h-3.5 w-3.5" />Resend confirmation</button> : <span className="text-xs text-slate-400">No action needed</span>}</div>
                      </article>
                    ))}
                  </div>
                  <table className="hidden w-full text-sm md:table">
                    <thead>
                      <tr className="border-b border-gray-100">
                        {["Email", "Name", "Region", "Status", "Subscribed", "Action"].map(h => (
                          <th key={h} className={`text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide ${h === "Action" ? "hidden md:table-cell" : ""}`}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {(subscribers as any[]).map((sub: any) => (
                        <tr key={sub.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-5 py-3 text-gray-900 font-medium">{sub.email}</td>
                          <td className="px-5 py-3 text-gray-600">{sub.name ?? "—"}</td>
                          <td className="px-5 py-3 text-gray-600 capitalize">{sub.region ?? "all"}</td>
                          <td className="px-5 py-3">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${sub.confirmed ? "text-green-700 bg-green-50" : "text-gray-500 bg-gray-100"}`}>
                              {sub.confirmed ? <><CheckCircle className="h-3 w-3" /> Confirmed</> : <><Clock className="h-3 w-3" /> Pending</>}
                            </span>
                            {!sub.confirmed && <button type="button" onClick={() => resendNewsletterConfirmationMutation.mutate({ id: sub.id })} disabled={resendNewsletterConfirmationMutation.isPending} className="mt-2 inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-teal-50 px-2 py-1 text-xs font-bold text-teal-800 hover:bg-teal-100 disabled:opacity-60 md:hidden"><Mail className="h-3 w-3" />Resend</button>}
                          </td>
                          <td className="px-5 py-3 text-gray-400 text-xs">
                            {sub.subscribedAt ? new Date(sub.subscribedAt).toLocaleDateString() : "—"}
                          </td>
                          <td className="hidden px-5 py-3 md:table-cell">
                            {!sub.confirmed ? <button type="button" onClick={() => resendNewsletterConfirmationMutation.mutate({ id: sub.id })} disabled={resendNewsletterConfirmationMutation.isPending} className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-bold text-teal-800 hover:bg-teal-100 disabled:opacity-60"><Mail className="h-3.5 w-3.5" />Resend confirmation</button> : <span className="text-xs text-slate-400">No action needed</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            {!subsLoading && (!subscribers || (subscribers as any[]).length === 0) && (
              <div className="text-center py-16">
                <Mail className="w-12 h-12 mx-auto mb-4 text-gray-200" />
                <p className="text-gray-500">No newsletter subscribers yet.</p>
              </div>
            )}
          </div>
          )}
          {/* Email Preview Modal */}
          {showEmailPreview && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.6)" }}>
              <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
                <div className="flex items-center justify-between p-5 border-b border-gray-100">
                  <div>
                    <h2 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Weekly Newsletter Preview</h2>
                    <p className="text-xs text-gray-500 mt-0.5">Copy the HTML below and paste into Mailchimp, Klaviyo, or your email platform</p>
                  </div>
                  <button onClick={() => setShowEmailPreview(false)} className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <XIcon className="h-5 w-5 text-gray-500" />
                  </button>
                </div>
                <div className="flex-1 overflow-auto p-5 space-y-4">
                  {/* Live preview */}
                  <div className="border border-gray-200 rounded-xl overflow-hidden">
                    <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                      <span className="text-xs text-gray-500 ml-2">Email Preview</span>
                    </div>
                    <iframe
                      srcDoc={buildCOTWEmailHtml()}
                      className="w-full"
                      style={{ height: "400px", border: "none" }}
                      title="Email Preview"
                    />
                  </div>
                  {/* Copy HTML button */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(buildCOTWEmailHtml()).then(() => {
                          setEmailHtmlCopied(true);
                          setTimeout(() => setEmailHtmlCopied(false), 2500);
                        });
                      }}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
                      style={{ backgroundColor: emailHtmlCopied ? "oklch(0.55 0.15 140)" : "oklch(0.48 0.12 192)" }}
                    >
                      {emailHtmlCopied ? "✓ Copied!" : "Copy HTML"}
                    </button>
                    <a
                      href="https://mailchimp.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all"
                    >
                      Open Mailchimp →
                    </a>
                  </div>
                  <p className="text-xs text-gray-400">Tip: In Mailchimp, create a new campaign → paste HTML in the code editor. Replace <code>{"{{UNSUB_TOKEN}}"}</code> with Mailchimp's unsubscribe merge tag.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "events" && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Event Submissions</h2>
              {eventsLoading && <div className="flex justify-center py-16"><Loader2 className="w-6 h-6 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} /></div>}
              {!eventsLoading && (!adminEvents || (adminEvents as any[]).length === 0) && (
                <div className="text-center py-16"><Calendar className="w-12 h-12 mx-auto mb-4 text-gray-200" /><p className="text-gray-500">No event submissions yet.</p></div>
              )}
              {!eventsLoading && (adminEvents as any[])?.length > 0 && (
                <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
                  <table className="w-full text-sm">
                    <thead><tr className="border-b border-gray-100 bg-gray-50">
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Title</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Location</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                    </tr></thead>
                    <tbody className="divide-y divide-gray-50">
                      {(adminEvents as any[]).map((ev: any) => {
                        const expanded = expandedEventSubmission === ev.id;
                        const submittedTags = parseEventReviewList(ev.tags);
                        const submittedConditions = parseEventReviewList(ev.conditions);
                        const reviewNote = eventReviewNotes[ev.id] ?? ev.adminNotes ?? "";
                        return <React.Fragment key={ev.id}>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-5 py-3 font-medium text-gray-900 max-w-xs truncate">{ev.title}</td>
                            <td className="px-5 py-3 text-gray-600 text-xs">{ev.dateStart ? new Date(ev.dateStart).toLocaleDateString() : "—"}</td>
                            <td className="px-5 py-3 text-gray-600 text-xs">{ev.city || ev.country || (ev.isVirtual ? "Virtual" : "—")}</td>
                            <td className="px-5 py-3"><span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${ev.status === "upcoming" ? "text-green-700 bg-green-50" : ev.status === "rejected" ? "text-red-700 bg-red-50" : "text-yellow-700 bg-yellow-50"}`}>{ev.status === "upcoming" ? "approved" : ev.status}</span></td>
                            <td className="px-5 py-3"><div className="flex flex-wrap gap-2"><button type="button" onClick={() => setExpandedEventSubmission(expanded ? null : ev.id)} className="text-xs font-semibold text-teal-800 bg-teal-50 px-2.5 py-1.5 rounded-lg hover:bg-teal-100 transition-colors flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{expanded ? "Close review" : "Review details"}</button>{ev.status === "pending_review" && (<><button onClick={() => updateEventStatusMutation.mutate({ id: ev.id, status: "upcoming", adminNotes: reviewNote })} disabled={updateEventStatusMutation.isPending} className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-1 rounded-lg hover:bg-green-100 disabled:opacity-60 transition-colors flex items-center gap-1"><CheckCircle className="h-3 w-3" /> Approve</button><button onClick={() => setRejectionPrompt({ title: `Reject event “${ev.title}”`, description: "Review the submitted details, then add the private reason that will be saved with this event submission and included in the decision email.", onConfirm: adminNotes => updateEventStatusMutation.mutate({ id: ev.id, status: "rejected", adminNotes }) })} disabled={updateEventStatusMutation.isPending} className="text-xs font-semibold text-red-700 bg-red-50 px-2 py-1 rounded-lg hover:bg-red-100 disabled:opacity-60 transition-colors flex items-center gap-1"><XCircle className="h-3 w-3" /> Reject</button></>)}</div></td>
                          </tr>
                          {expanded && <tr className="bg-slate-50"><td colSpan={5} className="px-5 py-5"><div className="rounded-xl border border-teal-100 bg-white p-4 shadow-sm" data-testid={`event-review-${ev.id}`}><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wide text-teal-700">Review before deciding</p><h3 className="mt-1 text-lg font-bold text-slate-950">{ev.title}</h3></div><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">{ev.source === "submitted" ? "Community submitted" : ev.source}</span></div><div className="mt-4 grid gap-4 lg:grid-cols-3"><div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Submitted by</p><p className="mt-1 font-semibold text-slate-900">{ev.organizer || "Organizer not provided"}</p><p className="mt-1 break-all">{ev.submitterEmail || "No submission email provided"}</p>{ev.submittedBy && <p className="mt-1 text-xs text-slate-500">Signed-in account reference: #{ev.submittedBy}</p>}</div><div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Event logistics</p><p className="mt-1"><strong>Date:</strong> {ev.dateDisplay || ev.dateStart || "—"}{ev.timeDisplay ? ` · ${ev.timeDisplay}` : ""}</p><p className="mt-1"><strong>Where:</strong> {[ev.location, ev.city, ev.state, ev.country].filter(Boolean).join(", ") || (ev.isVirtual ? "Virtual" : "Not provided")}</p><p className="mt-1"><strong>Format:</strong> {ev.isHybrid ? "Hybrid" : ev.isVirtual ? "Virtual" : "In person"} · {String(ev.eventType || "other").replaceAll("_", " ")}</p><p className="mt-1"><strong>Cost:</strong> {ev.isFree ? "Free" : ev.priceDisplay || "Not stated"}</p></div><div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Links and topics</p>{ev.website && <a href={ev.website} target="_blank" rel="noreferrer" className="mt-1 block break-all font-semibold text-teal-800 underline">Event website</a>}{ev.registrationUrl && <a href={ev.registrationUrl} target="_blank" rel="noreferrer" className="mt-1 block break-all font-semibold text-teal-800 underline">Registration link</a>}<p className="mt-2"><strong>Tags:</strong> {submittedTags.join(" · ") || "None provided"}</p><p className="mt-1"><strong>Conditions:</strong> {submittedConditions.join(" · ") || "None provided"}</p></div></div><div className="mt-4 rounded-lg border border-slate-200 p-4"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Submitted description</p><p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-800">{ev.description || "No description was provided."}</p></div>{ev.status === "pending_review" && <div className="mt-4"><label className="block text-sm font-bold text-slate-800">Optional approval note <span className="font-normal text-slate-500">(included in the approval email)</span><textarea value={reviewNote} onChange={event => setEventReviewNotes(previous => ({ ...previous, [ev.id]: event.target.value }))} rows={3} maxLength={3000} placeholder="Thank the organizer or clarify any next step…" className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-100" /></label><div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={() => updateEventStatusMutation.mutate({ id: ev.id, status: "upcoming", adminNotes: reviewNote })} disabled={updateEventStatusMutation.isPending} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-60"><CheckCircle className="h-4 w-4" />Approve event</button><button type="button" onClick={() => setRejectionPrompt({ title: `Reject event “${ev.title}”`, description: "Add a clear private reason. It will be saved with this submission and included in the decision email.", onConfirm: adminNotes => updateEventStatusMutation.mutate({ id: ev.id, status: "rejected", adminNotes }) })} disabled={updateEventStatusMutation.isPending} className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3.5 py-2 text-sm font-bold text-red-800 hover:bg-red-50 disabled:opacity-60"><XCircle className="h-4 w-4" />Reject with reason</button></div></div>}</div></td></tr>}
                        </React.Fragment>;
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "org-suggestions" && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Organization Suggestions</h2>
              {orgSuggestionsLoading && <div className="flex justify-center py-16"><Loader2 className="w-6 h-6 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} /></div>}
              {!orgSuggestionsLoading && (!orgSuggestions || (orgSuggestions as any[]).length === 0) && (
                <div className="text-center py-16"><Building2 className="w-12 h-12 mx-auto mb-4 text-gray-200" /><p className="text-gray-500">No organization suggestions yet.</p></div>
              )}
              {!orgSuggestionsLoading && (orgSuggestions as any[])?.length > 0 && (
                <div className="space-y-4">
                  {(orgSuggestions as any[]).map((sug: any) => (
                    <div key={sug.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div><h3 className="font-semibold text-gray-900">{sug.orgName}</h3><p className="text-xs text-gray-500">{sug.category} · {sug.region} · {sug.country}{sug.city ? ` · ${sug.city}` : ""}</p></div>
                        <span className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${sug.status === "approved" ? "text-green-700 bg-green-50" : sug.status === "rejected" ? "text-red-700 bg-red-50" : "text-yellow-700 bg-yellow-50"}`}>{sug.status}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{sug.description}</p>
                      <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                        {sug.phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{sug.phone}</span>}
                        {sug.website && <a href={sug.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-teal-600 hover:underline"><Globe className="h-3 w-3" />Website</a>}
                        <span>By: {sug.submitterName} ({sug.submitterEmail}) · {new Date(sug.createdAt).toLocaleDateString()}</span>
                      </div>
                      {sug.status === "pending" && <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4"><button onClick={() => reviewOrgSuggestionMutation.mutate({ id: sug.id, status: "approved" })} disabled={reviewOrgSuggestionMutation.isPending} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white disabled:opacity-60"><CheckCircle className="h-3.5 w-3.5" /> Approve</button><button onClick={() => setRejectionPrompt({ title: `Reject ${sug.orgName}`, description: "The reason will be stored with this private organization suggestion.", onConfirm: adminNotes => reviewOrgSuggestionMutation.mutate({ id: sug.id, status: "rejected", adminNotes }) })} disabled={reviewOrgSuggestionMutation.isPending} className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 disabled:opacity-60"><XCircle className="h-3.5 w-3.5" /> Reject</button></div>}
                      {sug.adminNotes && <p className="mt-3 text-xs text-slate-500"><strong>Decision note:</strong> {sug.adminNotes}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "feature-requests" && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Feature Requests</h2>
              {featureReqsLoading && <div className="flex justify-center py-16"><Loader2 className="w-6 h-6 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} /></div>}
              {!featureReqsLoading && (!featureReqs || (featureReqs as any[]).length === 0) && (
                <div className="text-center py-16"><Lightbulb className="w-12 h-12 mx-auto mb-4 text-gray-200" /><p className="text-gray-500">No feature requests yet.</p></div>
              )}
              {!featureReqsLoading && (featureReqs as any[])?.length > 0 && (
                <div className="space-y-3">
                  {(featureReqs as any[]).map((req: any) => (
                    <div key={req.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1"><span className="text-xs font-semibold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">{req.category}</span><span className="text-xs text-gray-500">{req.priority} priority</span></div>
                          <h3 className="font-semibold text-gray-900">{req.title}</h3>
                        </div>
                        <span className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${req.status === "completed" ? "text-green-700 bg-green-50" : req.status === "planned" || req.status === "in_progress" ? "text-blue-700 bg-blue-50" : req.status === "declined" ? "text-red-700 bg-red-50" : req.status === "under_review" ? "text-purple-700 bg-purple-50" : "text-yellow-700 bg-yellow-50"}`}>{req.status?.replace("_", " ")}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{req.description}</p>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs text-gray-400">{req.submitter_name || req.submitterName || "Anonymous"} · {new Date(req.created_at || req.createdAt).toLocaleDateString()}</span>
                        <div className="flex flex-wrap gap-1 ml-auto">
                          {req.status === "new" && <>
                            <button onClick={() => updateFeatureReqMutation.mutate({ id: req.id, status: "planned" })} disabled={updateFeatureReqMutation.isPending} className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-60"><CheckCircle className="h-3.5 w-3.5" />Approve</button>
                            <button onClick={() => setRejectionPrompt({ title: `Deny feature request “${req.title}”`, description: "A private denial note is required so the decision is clear to administrators.", onConfirm: adminNotes => updateFeatureReqMutation.mutate({ id: req.id, status: "declined", adminNotes }) })} disabled={updateFeatureReqMutation.isPending} className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-800 disabled:opacity-60"><XCircle className="h-3.5 w-3.5" />Deny</button>
                          </>}
                          {req.status !== "new" && (["under_review", "planned", "in_progress", "completed"] as const).map(s => (
                            <button key={s} onClick={() => updateFeatureReqMutation.mutate({ id: req.id, status: s })}
                              className={`text-xs px-2 py-1 rounded-lg border transition-colors ${req.status === s ? "bg-teal-600 text-white border-teal-600" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
                              {s.replace("_", " ")}
                            </button>
                          ))}
                        </div>
                      </div>
                      {req.adminNotes && <p className="mt-3 text-xs text-slate-500"><strong>Private decision note:</strong> {req.adminNotes}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "analytics" && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Site Analytics Overview</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { label: "Total Users", value: (users as any[])?.length ?? "—", icon: Users, color: "oklch(0.48 0.12 192)" },
                  { label: "Practice Submissions", value: submissions?.length ?? "—", icon: Building2, color: "oklch(0.72 0.15 55)" },
                  { label: "Newsletter Subscribers", value: subCount ?? "—", icon: Mail, color: "oklch(0.55 0.15 140)" },
                  { label: "Blog Posts", value: posts?.length ?? "—", icon: BookOpen, color: "oklch(0.55 0.15 260)" },
                  { label: "Claim Requests", value: claims?.length ?? "—", icon: Shield, color: "oklch(0.65 0.15 10)" },
                  { label: "Org Suggestions", value: (orgSuggestions as any[])?.length ?? "—", icon: Building2, color: "oklch(0.60 0.15 200)" },
                  { label: "Feature Requests", value: (featureReqs as any[])?.length ?? "—", icon: Lightbulb, color: "oklch(0.72 0.15 55)" },
                  { label: "Directory Listings", value: "41,378", icon: Globe, color: "oklch(0.48 0.12 192)" },
                ].map(stat => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50"><Icon className="h-4 w-4" style={{ color: stat.color }} /></div>
                        <span className="text-xs text-gray-500">{stat.label}</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{typeof stat.value === "number" ? stat.value.toLocaleString() : stat.value}</p>
                    </div>
                  );
                })}
              </div>
              <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5">
                <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2"><BarChart2 className="h-4 w-4 text-teal-600" /> Detailed Analytics</h3>
                <p className="text-sm text-gray-600 mb-3">For detailed page views, session data, and traffic sources, use the Manus Dashboard analytics panel.</p>
                <a href="https://manus.im" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:underline">Open Manus Dashboard <ChevronRight className="h-4 w-4" /></a>
              </div>
              <FirstMonthPerformanceReview />
              <GuidedStartConversionSummary />
            </div>
          )}

          {activeTab === "downloads" && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">Protected Download Activity</h2>
                <p className="mt-1 text-sm text-gray-500">Account-linked requests for Ability Village files and reports. Timestamps use your browser’s local timezone.</p>
              </div>
              {downloadActivityLoading ? (
                <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-teal-600" /></div>
              ) : !downloadActivity?.length ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-slate-500">No protected file or report downloads have been recorded yet.</div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                  <table className="w-full min-w-[760px] text-left text-sm">
                    <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Account</th><th className="px-4 py-3">Resource</th><th className="px-4 py-3">Source page</th><th className="px-4 py-3">Downloaded</th></tr></thead>
                    <tbody className="divide-y divide-slate-100">
                      {downloadActivity.map(item => <tr key={item.id} className="align-top"><td className="px-4 py-3"><p className="font-semibold text-slate-800">{item.userName || "Account holder"}</p><p className="text-xs text-slate-500">{item.userEmail || `User #${item.userId}`}</p></td><td className="px-4 py-3 font-medium text-slate-700">{item.resourceLabel}</td><td className="px-4 py-3 text-slate-600">{item.sourcePath}</td><td className="px-4 py-3 whitespace-nowrap text-slate-600">{new Date(item.createdAt).toLocaleString()}</td></tr>)}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "community-qa" && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Community Q&A Moderation</h2>
              <p className="text-sm text-gray-500 mb-6">Review and approve questions and answers before they go live.</p>

              {/* Pending Questions */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-teal-600" />
                  Pending Questions ({(pendingQuestions as any[])?.length ?? 0})
                </h3>
                {!pendingQuestions || (pendingQuestions as any[]).length === 0 ? (
                  <div className="rounded-xl border border-gray-100 bg-gray-50 p-6 text-center">
                    <p className="text-sm text-gray-400">No pending questions. All caught up!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {(pendingQuestions as any[]).slice(qaPage * QA_PAGE_SIZE, (qaPage + 1) * QA_PAGE_SIZE).map((q: any) => (
                      <div key={q.id} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900 mb-1">{q.title}</p>
                            <p className="text-sm text-gray-600 line-clamp-2">{q.body}</p>
                            <div className="flex items-center gap-3 mt-2">
                              {q.conditionTag && <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700">{q.conditionTag}</span>}
                              {q.region && <span className="text-xs text-gray-400">{q.region}</span>}
                              <span className="text-xs text-gray-400">{new Date(q.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <div className="flex gap-2 flex-shrink-0">
                            <button
                              onClick={() => approveQuestionMutation.mutate({ id: q.id, approve: true })}
                              disabled={approveQuestionMutation.isPending}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-colors"
                              style={{ backgroundColor: "oklch(0.55 0.15 140)" }}
                            >
                              <ThumbsUp className="h-3.5 w-3.5" /> Approve
                            </button>
                            <button
                              onClick={() => setRejectionPrompt({ title: "Reject community question", description: "The reason will be saved with this private moderation decision.", onConfirm: adminNotes => approveQuestionMutation.mutate({ id: q.id, approve: false, adminNotes }) })}
                              disabled={approveQuestionMutation.isPending}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
                            >
                              <ThumbsDown className="h-3.5 w-3.5" /> Reject
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pending Answers */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-orange-500" />
                  Pending Answers ({(pendingAnswers as any[])?.length ?? 0})
                </h3>
                {!pendingAnswers || (pendingAnswers as any[]).length === 0 ? (
                  <div className="rounded-xl border border-gray-100 bg-gray-50 p-6 text-center">
                    <p className="text-sm text-gray-400">No pending answers. All caught up!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {(pendingAnswers as any[]).map((a: any) => (
                      <div key={a.id} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-600 line-clamp-3">{a.body}</p>
                            <span className="text-xs text-gray-400 mt-1 block">{new Date(a.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex gap-2 flex-shrink-0">
                            <button
                              onClick={() => approveAnswerMutation.mutate({ id: a.id, approve: true })}
                              disabled={approveAnswerMutation.isPending}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-colors"
                              style={{ backgroundColor: "oklch(0.55 0.15 140)" }}
                            >
                              <ThumbsUp className="h-3.5 w-3.5" /> Approve
                            </button>
                            <button
                              onClick={() => setRejectionPrompt({ title: "Reject community answer", description: "The reason will be saved with this private moderation decision.", onConfirm: adminNotes => approveAnswerMutation.mutate({ id: a.id, approve: false, adminNotes }) })}
                              disabled={approveAnswerMutation.isPending}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
                            >
                              <ThumbsDown className="h-3.5 w-3.5" /> Reject
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Professional Reviews Moderation</h2>
              <p className="text-sm text-gray-500 mb-6">Review and approve professional directory reviews before they go live.</p>
              {!pendingReviews || (pendingReviews as any[]).length === 0 ? (
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-6 text-center">
                  <p className="text-sm text-gray-400">No pending reviews. All caught up!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {(pendingReviews as any[]).slice(reviewsPage * REVIEWS_PAGE_SIZE, (reviewsPage + 1) * REVIEWS_PAGE_SIZE).map((r: any) => (
                    <div key={r.id} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="flex">
                              {[1,2,3,4,5].map(s => (
                                <Star key={s} className={`h-3.5 w-3.5 ${s <= r.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`} />
                              ))}
                            </div>
                            <span className="text-xs font-semibold text-gray-700">{r.reviewerName || "Anonymous"}</span>
                            <span className="text-xs text-gray-400">for listing {r.listingId}</span>
                          </div>
                          {r.title && <p className="font-medium text-gray-900 text-sm mb-1">{r.title}</p>}
                          {r.body && <p className="text-sm text-gray-600 line-clamp-3">{r.body}</p>}
                          <span className="text-xs text-gray-400 mt-1 block">{new Date(r.createdAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <button
                            onClick={() => approveReviewMutation.mutate({ id: r.id, approve: true })}
                            disabled={approveReviewMutation.isPending}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-colors"
                            style={{ backgroundColor: "oklch(0.55 0.15 140)" }}
                          >
                            <ThumbsUp className="h-3.5 w-3.5" /> Approve
                          </button>
                          <button
                            onClick={() => setRejectionPrompt({ title: "Reject professional review", description: "The reason will be saved with this private moderation decision.", onConfirm: adminNotes => approveReviewMutation.mutate({ id: r.id, approve: false, adminNotes }) })}
                            disabled={approveReviewMutation.isPending}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
                          >
                            <ThumbsDown className="h-3.5 w-3.5" /> Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}


          {activeTab === "search-analytics" && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">AI Search Insights</h2>
              <p className="text-sm text-gray-500 mb-4">Review search demand privately to spot recurring needs and decide whether a guide, route, or editorial update is worth planning.</p>
              <div className="mb-6 rounded-2xl border border-teal-100 bg-teal-50 p-4 text-sm text-teal-950">
                <p className="font-semibold">Private planning workspace</p>
                <p className="mt-1 leading-relaxed">Search questions and routing outcomes are visible only to administrators. They do not change public content, contact a visitor, or create a listing automatically. Review them carefully because people may share sensitive context in their wording.</p>
                <p className="mt-2 text-xs leading-relaxed">CSV exports remain private to administrators and omit user IDs, session IDs, regions, and generated response text.</p>
              </div>
              <QuarterlySearchInsightsChecklist />

              <div className="grid grid-cols-2 gap-3 md:grid-cols-4 mb-6">
                {[
                  { label: "Recent searches", value: searchInsightSummary?.total ?? 0, tone: "bg-slate-50 text-slate-800" },
                  { label: "Needs review", value: searchInsightSummary?.pending ?? 0, tone: "bg-amber-50 text-amber-900" },
                  { label: "No result cards", value: searchInsightSummary?.noResult ?? 0, tone: "bg-rose-50 text-rose-900" },
                  { label: "Retention review due", value: searchInsightSummary?.dueForRetentionReview ?? 0, tone: "bg-violet-50 text-violet-900" },
                ].map(metric => (
                  <div key={metric.label} className={`rounded-2xl border border-gray-100 p-4 ${metric.tone}`}>
                    <p className="text-2xl font-bold">{metric.value}</p>
                    <p className="mt-1 text-xs font-semibold">{metric.label}</p>
                  </div>
                ))}
              </div>

              <section className="mb-6 rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-5 shadow-sm" aria-labelledby="search-trend-chart-title">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 id="search-trend-chart-title" className="flex items-center gap-2 font-semibold text-gray-900"><BarChart2 className="h-4 w-4 text-teal-700" /> Top Search Trends</h3>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">Exact normalized phrases ranked by aggregate search count for the selected status. This chart contains no visitor identifiers.</p>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-teal-800 shadow-sm">{searchInsightStatus === "all" ? "All statuses" : searchInsightStatus.replaceAll("_", " ")}</span>
                </div>
                {!topicFrequency || topicFrequency.length === 0 ? (
                  <p className="py-4 text-center text-sm text-gray-500">No aggregate trends are available for this status yet.</p>
                ) : (() => {
                  const peak = Math.max(...topicFrequency.map(topic => Number(topic.count) || 0), 1);
                  return <div className="space-y-3" role="list" aria-label="Ranked aggregate AI search trends">
                    {topicFrequency.map((topic, index) => {
                      const count = Number(topic.count) || 0;
                      const percentage = Math.max(6, Math.round((count / peak) * 100));
                      return <div key={topic.topic} className="grid grid-cols-[1.5rem_minmax(0,1fr)_2.5rem] items-center gap-2" role="listitem">
                        <span className="text-right text-xs font-bold text-teal-700">{index + 1}</span>
                        <div className="min-w-0">
                          <div className="mb-1 flex items-baseline justify-between gap-3">
                            <span className="truncate text-sm font-medium text-gray-800" title={topic.topic}>{topic.topic}</span>
                            <span className="shrink-0 text-[11px] text-gray-500">{topic.lastSearched ? new Date(topic.lastSearched).toLocaleDateString() : ""}</span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-white" aria-hidden="true"><div className="h-full rounded-full bg-teal-600 transition-[width] duration-300" style={{ width: `${percentage}%` }} /></div>
                        </div>
                        <span className="text-right text-sm font-bold text-teal-800">{count}</span>
                      </div>;
                    })}
                  </div>;
                })()}
              </section>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top queries */}
                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <BarChart2 className="h-4 w-4 text-teal-600" /> Top Search Queries
                  </h3>
                  {!topQueries || (topQueries as any[]).length === 0 ? (
                    <p className="text-sm text-gray-400 text-center py-8">No searches yet. Queries will appear here once visitors use the AI search.</p>
                  ) : (
                    <div className="space-y-2">
                      {(topQueries as any[]).map((q: any, i: number) => (
                        <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                          <span className="text-xs font-bold text-gray-400 w-5 text-right">{i + 1}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-800 truncate">{q.queryNormalized}</p>
                          </div>
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700">{q.count}x</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Search insights */}
                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-semibold text-gray-900 flex items-center gap-2"><Clock className="h-4 w-4 text-orange-500" /> Recent Search Insights</h3>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="text-xs font-medium text-gray-600">Status
                        <select value={searchInsightStatus} onChange={event => setSearchInsightStatus(event.target.value as "all" | SearchInsightStatus)} className="ml-2 rounded-lg border border-gray-200 bg-white px-2 py-1 text-xs text-gray-800">
                          <option value="all">All</option>
                          {SEARCH_INSIGHT_STATUSES.map(status => <option key={status} value={status}>{status.replaceAll("_", " ")}</option>)}
                        </select>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchInsightExportMessage("");
                          exportSearchInsightsMutation.mutate({
                            insightStatus: searchInsightStatus === "all" ? undefined : searchInsightStatus,
                            limit: 1000,
                          });
                        }}
                        disabled={exportSearchInsightsMutation.isPending}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                        aria-describedby="search-insights-export-scope"
                      >
                        <Download className="h-3.5 w-3.5" />
                        {exportSearchInsightsMutation.isPending ? "Preparing…" : "Export CSV"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchInsightExportMessage("");
                          exportTopicFrequencyMutation.mutate({
                            insightStatus: searchInsightStatus === "all" ? undefined : searchInsightStatus,
                            limit: 500,
                          });
                        }}
                        disabled={exportTopicFrequencyMutation.isPending}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-100 disabled:cursor-not-allowed disabled:opacity-60"
                        aria-describedby="search-insights-export-scope"
                      >
                        <BarChart2 className="h-3.5 w-3.5" />
                        {exportTopicFrequencyMutation.isPending ? "Preparing…" : "Export Trends CSV"}
                      </button>
                    </div>
                  </div>
                  <p id="search-insights-export-scope" className="mb-3 text-xs text-gray-500">Full exports include up to 1,000 private insight rows for the selected status. Trend exports include up to 500 exact normalized search phrases with aggregate counts only. Both exclude visitor identifiers.</p>
                  {searchInsightExportMessage && <p role="status" className="mb-3 text-xs font-medium text-teal-800">{searchInsightExportMessage}</p>}
                  {!recentSearches || (recentSearches as any[]).length === 0 ? (
                    <p className="text-sm text-gray-400 text-center py-8">No recent searches yet.</p>
                  ) : (
                    <div className="space-y-2">
                      {(recentSearches as any[]).filter((q: any) => searchInsightStatus === "all" || q.insightStatus === searchInsightStatus).map((q: any) => (
                        <div key={q.id} className="rounded-xl border border-gray-100 p-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-gray-900 break-words">{q.query}</p>
                              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500">
                                <span>{q.sourcePage}</span>
                                <span>{q.resultCount ?? 0} result cards</span>
                                {q.primaryResultHref && <span className="truncate max-w-[13rem]">→ {q.primaryResultHref}</span>}
                                <span>{new Date(q.createdAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                            <select aria-label={`Insight status for search ${q.id}`} value={q.insightStatus ?? "new"} onChange={event => updateSearchInsightMutation.mutate({ id: q.id, insightStatus: event.target.value as SearchInsightStatus, adminNotes: searchInsightNotes[q.id] ?? q.adminNotes ?? undefined })} disabled={updateSearchInsightMutation.isPending} className="shrink-0 rounded-lg border border-gray-200 bg-white px-2 py-1 text-xs font-semibold text-gray-700">
                              {SEARCH_INSIGHT_STATUSES.map(status => <option key={status} value={status}>{status.replaceAll("_", " ")}</option>)}
                            </select>
                          </div>
                          <textarea aria-label={`Private note for search ${q.id}`} value={searchInsightNotes[q.id] ?? q.adminNotes ?? ""} onChange={event => setSearchInsightNotes(previous => ({ ...previous, [q.id]: event.target.value }))} placeholder="Private content-planning note" className="mt-2 min-h-16 w-full rounded-lg border border-gray-200 p-2 text-xs text-gray-700 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-100" maxLength={2000} />
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <span className="text-[11px] text-gray-400">Manual retention review: {q.retentionUntil ? new Date(q.retentionUntil).toLocaleDateString() : "not set"}</span>
                            <button onClick={() => updateSearchInsightMutation.mutate({ id: q.id, insightStatus: (q.insightStatus ?? "new") as SearchInsightStatus, adminNotes: searchInsightNotes[q.id] ?? q.adminNotes ?? undefined })} disabled={updateSearchInsightMutation.isPending} className="rounded-lg bg-teal-700 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-50">Save note</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "resource-proposals" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Resource Proposals</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">Every proposal stays private until an administrator makes an individual decision. Approval records a content-planning decision only; it does not publish a page, add navigation, or contact a visitor.</p>
              </div>
              {resourceProposalsLoading ? <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-teal-700" /></div> : !resourceProposals?.length ? <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><Lightbulb className="mx-auto h-9 w-9 text-slate-300" /><p className="mt-3 text-sm font-semibold text-slate-700">No resource proposals are waiting for review.</p></div> : <div className="space-y-4">{resourceProposals.map(proposal => <article key={proposal.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-4"><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${proposal.status === "pending" ? "bg-amber-100 text-amber-900" : proposal.status === "approved" ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900"}`}>{proposal.status === "denied" ? "rejected" : proposal.status}</span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">{proposal.sourceKind === "submitted" ? "Submitted proposal" : "Internal proposal"}</span></div><h3 className="mt-3 text-xl font-bold text-slate-900">{proposal.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">{proposal.summary}</p></div>{proposal.status === "pending" && <div className="flex shrink-0 flex-wrap gap-2"><button onClick={() => reviewResourceProposalMutation.mutate({ id: proposal.id, decision: "approve" })} disabled={reviewResourceProposalMutation.isPending} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white disabled:opacity-60"><CheckCircle className="h-3.5 w-3.5" /> Approve</button><button onClick={() => setRejectionPrompt({ title: `Reject “${proposal.title}”`, description: "The rejection reason is saved with this private proposal. It does not publish or change any public content.", onConfirm: adminNotes => reviewResourceProposalMutation.mutate({ id: proposal.id, decision: "reject", adminNotes }) })} disabled={reviewResourceProposalMutation.isPending} className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 disabled:opacity-60"><XCircle className="h-3.5 w-3.5" /> Reject</button></div>}</div><div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 md:grid-cols-2">{proposal.rationale && <div><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Why proposed</p><p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{proposal.rationale}</p></div>}{proposal.safeguards && <div><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Safeguards</p><p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{proposal.safeguards}</p></div>}{proposal.officialSources && <div className="md:col-span-2"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Official source context</p><p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{proposal.officialSources}</p></div>}</div><p className="mt-4 text-xs text-slate-500">Submitted by {proposal.submitterName || "Ability Village planning"}{proposal.submitterEmail ? ` · ${proposal.submitterEmail}` : ""} · {new Date(proposal.createdAt).toLocaleDateString()}{proposal.adminDecisionNote ? ` · Decision note: ${proposal.adminDecisionNote}` : ""}</p></article>)}</div>}
            </div>
          )}

          {activeTab === "community-qa" && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Community Q&A Moderation</h2>
              <p className="text-sm text-gray-500 mb-6">Review and approve or reject pending community questions before they go live.</p>
              {!pendingQuestions || (pendingQuestions as any[]).length === 0 ? (
                <div className="text-center py-16">
                  <MessageSquare className="h-12 w-12 text-gray-200 mx-auto mb-3" />
                  <p className="text-gray-500 font-medium">No pending questions</p>
                  <p className="text-sm text-gray-400 mt-1">All community questions have been reviewed.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {(pendingQuestions as any[]).map((q: any) => (
                    <div key={q.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900 mb-1">{q.title}</p>
                          <p className="text-sm text-gray-600 mb-2 line-clamp-2">{q.body}</p>
                          <div className="flex items-center gap-3 text-xs text-gray-400">
                            {q.conditionTag && <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700">{q.conditionTag}</span>}
                            {q.region && <span>{q.region}</span>}
                            <span>{new Date(q.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <button
                            onClick={() => approveQuestionMutation.mutate({ id: q.id, approve: true })}
                            disabled={approveQuestionMutation.isPending}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-green-500 hover:bg-green-600 disabled:opacity-50 transition-colors"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => setRejectionPrompt({ title: "Reject community question", description: "The reason will be saved with this private moderation decision.", onConfirm: adminNotes => approveQuestionMutation.mutate({ id: q.id, approve: false, adminNotes }) })}
                            disabled={approveQuestionMutation.isPending}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-red-500 hover:bg-red-600 disabled:opacity-50 transition-colors"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "reviews" && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Professional Reviews Moderation</h2>
              <p className="text-sm text-gray-500 mb-6">Review and approve or reject pending professional reviews before they go live.</p>
              {!pendingReviews || (pendingReviews as any[]).length === 0 ? (
                <div className="text-center py-16">
                  <Star className="h-12 w-12 text-gray-200 mx-auto mb-3" />
                  <p className="text-gray-500 font-medium">No pending reviews</p>
                  <p className="text-sm text-gray-400 mt-1">All professional reviews have been reviewed.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {(pendingReviews as any[]).slice(reviewsPage * REVIEWS_PAGE_SIZE, (reviewsPage + 1) * REVIEWS_PAGE_SIZE).map((r: any) => (
                    <div key={r.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="flex">
                              {[1,2,3,4,5].map(s => (
                                <Star key={s} className={`h-4 w-4 ${s <= r.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}`} />
                              ))}
                            </div>
                            <span className="text-sm font-semibold text-gray-900">{r.reviewerName || "Anonymous"}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2 line-clamp-3">{r.comment}</p>
                          <div className="flex items-center gap-3 text-xs text-gray-400">
                            <span>Listing: {r.listingId}</span>
                            <span>{new Date(r.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <button
                            onClick={() => approveReviewMutation.mutate({ id: r.id, approve: true })}
                            disabled={approveReviewMutation.isPending}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-green-500 hover:bg-green-600 disabled:opacity-50 transition-colors"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => setRejectionPrompt({ title: "Reject professional review", description: "The reason will be saved with this private moderation decision.", onConfirm: adminNotes => approveReviewMutation.mutate({ id: r.id, approve: false, adminNotes }) })}
                            disabled={approveReviewMutation.isPending}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-red-500 hover:bg-red-600 disabled:opacity-50 transition-colors"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
        </div>
      </main>
      <ApprovalMessageDialog prompt={approvalPrompt} onClose={() => setApprovalPrompt(null)} />
      <RejectionNoteDialog prompt={rejectionPrompt} onClose={() => setRejectionPrompt(null)} />
      <Footer />
    </div>
  );
}

function ApprovalMessageDialog({ prompt, onClose }: { prompt: ApprovalPrompt | null; onClose: () => void }) {
  const [message, setMessage] = useState("");

  React.useEffect(() => {
    setMessage("");
  }, [prompt]);

  return <Dialog open={!!prompt} onOpenChange={open => { if (!open) onClose(); }}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{prompt?.title ?? "Approve submission"}</DialogTitle>
        <DialogDescription>{prompt?.description ?? "Confirm the approval and optionally add a personal note to the applicant’s email."}</DialogDescription>
      </DialogHeader>
      <label className="block text-sm font-semibold text-slate-800">Personal message <span className="font-normal text-slate-500">(optional)</span><textarea value={message} onChange={event => setMessage(event.target.value)} placeholder="For example: We are glad to welcome your organization. Our team will follow up about the next step." className="mt-2 min-h-28 w-full rounded-lg border border-slate-300 p-3 text-sm font-normal text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100" maxLength={3000} autoFocus /></label>
      <p className="text-xs text-slate-500">This message is included only in the applicant’s approval email. It is not shown publicly.</p>
      <DialogFooter><button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700">Cancel</button><button type="button" onClick={() => { prompt?.onConfirm(message.trim()); onClose(); }} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white">Approve and email</button></DialogFooter>
    </DialogContent>
  </Dialog>;
}

function RejectionNoteDialog({ prompt, onClose }: { prompt: RejectionPrompt | null; onClose: () => void }) {
  const [note, setNote] = useState("");

  React.useEffect(() => {
    setNote("");
  }, [prompt]);

  return <Dialog open={!!prompt} onOpenChange={open => { if (!open) onClose(); }}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{prompt?.title ?? "Reject submission"}</DialogTitle>
        <DialogDescription>{prompt?.description ?? "Add a clear private reason before rejecting this submission."}</DialogDescription>
      </DialogHeader>
      <label className="block text-sm font-semibold text-slate-800">Rejection note<textarea value={note} onChange={event => setNote(event.target.value)} placeholder="Explain why this was rejected so the decision is clear." className="mt-2 min-h-28 w-full rounded-lg border border-slate-300 p-3 text-sm font-normal text-slate-800 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-100" maxLength={3000} autoFocus /></label>
      <p className="text-xs text-slate-500">A rejection note is required and is stored with the review decision.</p>
      <DialogFooter><button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700">Cancel</button><button type="button" disabled={!note.trim()} onClick={() => { prompt?.onConfirm(note.trim()); onClose(); }} className="rounded-lg bg-rose-700 px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">Confirm rejection</button></DialogFooter>
    </DialogContent>
  </Dialog>;
}
