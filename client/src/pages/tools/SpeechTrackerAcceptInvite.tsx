/**
 * Speech Progress Tracker — Accept Caregiver Invite
 * Route: /tools/speech-progress-tracker/invite/:token
 *
 * Public page (but requires login to accept).
 * Shows invite details and lets the invitee accept with one click.
 */

import { Link, useParams, useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import {
  Loader2, UserCheck, Shield, CheckCircle, XCircle,
  Clock, Users, Briefcase, Eye, ArrowRight
} from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import SEO from "@/components/SEO";

const ROLE_INFO = {
  caregiver: {
    label: "Caregiver",
    icon: Users,
    desc: "You'll be able to record tracking sessions and view all records for this person.",
    color: "oklch(0.48 0.12 192)",
    bg: "oklch(0.92 0.06 192)",
  },
  professional: {
    label: "Professional",
    icon: Briefcase,
    desc: "You'll be able to view records and add professional observations.",
    color: "oklch(0.55 0.15 260)",
    bg: "oklch(0.92 0.06 260)",
  },
  view_only: {
    label: "View only",
    icon: Eye,
    desc: "You'll be able to view records but not record new sessions.",
    color: "oklch(0.50 0.05 240)",
    bg: "oklch(0.94 0.03 240)",
  },
} as const;

type InviteRole = keyof typeof ROLE_INFO;

export default function SpeechTrackerAcceptInvite() {
  const { token } = useParams<{ token: string }>();
  const [, navigate] = useLocation();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [accepted, setAccepted] = useState(false);
  const [acceptedPersonId, setAcceptedPersonId] = useState<number | null>(null);

  const { data: invite, isLoading: inviteLoading, error: inviteError } = trpc.speech.getInviteByToken.useQuery(
    { token: token ?? "" },
    { enabled: !!token && token.length === 64 && isAuthenticated }
  );

  const acceptMutation = trpc.speech.acceptInvite.useMutation({
    onSuccess: (data) => {
      setAccepted(true);
      setAcceptedPersonId(data.personId);
      toast.success("You now have access to this profile.");
    },
    onError: (err) => toast.error("Could not accept invite: " + err.message),
  });

  const handleAccept = () => {
    if (!token) return;
    acceptMutation.mutate({ token });
  };

  // Loading state
  if (authLoading || (isAuthenticated && inviteLoading)) {
    return (
    <>
    <SEO title="Accept Caregiver Invite — Speech Tracker" description="Accept an invitation to access a speech progress tracker." url="/tools/speech-progress-tracker/invite" />
<div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    </>
  );
  }

  // Success state
  if (accepted && acceptedPersonId) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center px-4">
          <div className="max-w-md w-full text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ backgroundColor: "oklch(0.92 0.06 145)" }}>
              <CheckCircle className="h-8 w-8" style={{ color: "oklch(0.40 0.15 145)" }} aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-bold mb-3"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              You're in!
            </h1>
            <p className="text-gray-600 mb-8">
              You now have access to {invite?.personName ?? "this person"}'s speech progress profile.
            </p>
            <Button
              onClick={() => navigate(`/tools/speech-progress-tracker/person/${acceptedPersonId}`)}
              className="text-white w-full min-h-[44px]"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              Go to profile <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Not logged in — prompt to sign in
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center px-4">
          <div className="max-w-md w-full">
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm text-center">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{ backgroundColor: "oklch(0.92 0.06 192)" }}>
                <UserCheck className="h-7 w-7" style={{ color: "oklch(0.48 0.12 192)" }} aria-hidden="true" />
              </div>
              <h1 className="text-xl font-bold mb-2"
                style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                You've been invited
              </h1>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                Sign in to your Ability Village account to accept this caregiver invite and access the shared speech progress profile.
                If you don't have an account yet, you can create one for free.
              </p>
              <Button
                onClick={() => startLogin()}
                className="w-full text-white min-h-[44px]"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                Sign in to accept invite
              </Button>
              <p className="text-xs text-gray-400 mt-4">
                Your invite link will still work after you sign in.
              </p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Error states
  if (inviteError || !invite) {
    const msg = inviteError?.message ?? "Invite not found.";
    const isExpired = msg.toLowerCase().includes("expired");
    const isRevoked = msg.toLowerCase().includes("revoked");
    const isAlreadyAccepted = msg.toLowerCase().includes("already been accepted");

    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center px-4">
          <div className="max-w-md w-full text-center">
            <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5 bg-red-50">
              {isExpired ? (
                <Clock className="h-7 w-7 text-amber-500" aria-hidden="true" />
              ) : isAlreadyAccepted ? (
                <CheckCircle className="h-7 w-7 text-green-500" aria-hidden="true" />
              ) : (
                <XCircle className="h-7 w-7 text-red-400" aria-hidden="true" />
              )}
            </div>
            <h1 className="text-xl font-bold mb-2"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              {isExpired ? "Invite expired" : isAlreadyAccepted ? "Already accepted" : isRevoked ? "Invite revoked" : "Invite not found"}
            </h1>
            <p className="text-gray-600 text-sm mb-6">
              {isExpired
                ? "This invite link has expired. Ask the primary caregiver to send a new one."
                : isAlreadyAccepted
                ? "This invite has already been accepted. Check your Speech Tracker dashboard."
                : isRevoked
                ? "This invite has been revoked by the primary caregiver."
                : "This invite link is invalid or has already been used."}
            </p>
            {isAlreadyAccepted ? (
              <Link href="/tools/speech-progress-tracker/dashboard">
                <Button className="text-white min-h-[44px]" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                  Go to my dashboard
                </Button>
              </Link>
            ) : (
              <Link href="/tools/speech-progress-tracker">
                <Button variant="outline" className="min-h-[44px]">Back to Speech Tracker</Button>
              </Link>
            )}
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Main accept screen
  const roleInfo = ROLE_INFO[invite.role as InviteRole] ?? ROLE_INFO.view_only;
  const RoleIcon = roleInfo.icon;
  const expiresAt = invite.expiresAt ? new Date(invite.expiresAt) : null;
  const daysLeft = expiresAt ? Math.ceil((expiresAt.getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : null;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
      <Header />

      <main className="flex-1 pt-[88px] flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            {/* Header band */}
            <div className="px-8 pt-8 pb-6 text-center">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: roleInfo.bg }}>
                <RoleIcon className="h-7 w-7" style={{ color: roleInfo.color }} aria-hidden="true" />
              </div>
              <h1 className="text-xl font-bold mb-1"
                style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                You've been invited
              </h1>
              <p className="text-gray-600 text-sm">
                You've been invited to access the speech progress profile for
              </p>
              <p className="text-lg font-semibold mt-1" style={{ color: "oklch(0.22 0.06 240)" }}>
                {invite.personName}
              </p>
              {invite.personCondition && (
                <p className="text-sm text-gray-500 mt-0.5">{invite.personCondition}</p>
              )}
            </div>

            {/* Role details */}
            <div className="px-8 pb-6">
              <div className="rounded-xl p-4 mb-4" style={{ backgroundColor: roleInfo.bg }}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold" style={{ color: roleInfo.color }}>
                    {roleInfo.label} access
                  </span>
                </div>
                <p className="text-sm text-gray-700">{roleInfo.desc}</p>
              </div>

              {daysLeft !== null && daysLeft > 0 && (
                <p className="text-xs text-gray-400 flex items-center gap-1 mb-4">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  This invite expires in {daysLeft} day{daysLeft !== 1 ? "s" : ""}
                </p>
              )}

              {/* Privacy note */}
              <div className="flex items-start gap-2 mb-6 text-xs text-gray-500 bg-gray-50 rounded-lg p-3">
                <Shield className="h-3.5 w-3.5 flex-shrink-0 mt-0.5 text-gray-400" aria-hidden="true" />
                <span>
                  All records in this tool are private and health-adjacent. They are never shared publicly.
                  The primary caregiver can revoke your access at any time.
                </span>
              </div>

              <Button
                onClick={handleAccept}
                disabled={acceptMutation.isPending}
                className="w-full text-white min-h-[44px]"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                {acceptMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" aria-hidden="true" />
                    Accept and access profile
                  </>
                )}
              </Button>

              <Link href="/tools/speech-progress-tracker/dashboard">
                <Button variant="ghost" className="w-full mt-2 text-gray-500 text-sm">
                  Decline
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
