/**
 * Speech Progress Tracker — Person Hub
 * Route: /tools/speech-progress-tracker/person/:personId
 *
 * Overview for a single tracked person. Navigation hub to all sub-features.
 */

import { Link, useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  BookOpen, BarChart2, Star, Settings, ArrowLeft,
  Loader2, Play, ChevronRight, MessageCircle, Download, Cpu
} from "lucide-react";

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
      icon: Settings,
      label: "Profile settings",
      desc: "Edit communication methods and notes",
      href: `/tools/speech-progress-tracker/person/${id}/settings`,
      disabled: person.accessRole !== "primary",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.99 0.01 80)" }}>
      <Header />

      <main className="flex-1 pt-[88px]">
        <div className="container py-12 max-w-3xl mx-auto">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 text-sm text-gray-500">
            <Link href="/tools/speech-progress-tracker/dashboard" className="hover:text-gray-700 flex items-center gap-1">
              <ArrowLeft className="h-3 w-3" /> My Profiles
            </Link>
            <span className="text-gray-300">/</span>
            <span style={{ color: "oklch(0.48 0.12 192)" }}>{person.name}</span>
          </div>

          {/* Person header */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm mb-8">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 text-2xl font-bold text-white"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                {person.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                    {person.name}
                  </h1>
                  {person.pronouns && <span className="text-gray-500 text-sm">({person.pronouns})</span>}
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
                <div key={label} className="bg-white rounded-xl p-5 border border-gray-100 opacity-50 cursor-not-allowed">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                      <Icon className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{label}</div>
                      <div className="text-xs text-gray-500">{desc}</div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={label} href={href}>
                  <div className={`group rounded-xl p-5 border cursor-pointer hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 ${primary ? "text-white" : "bg-white border-gray-100"}`}
                    style={primary ? { backgroundColor: "oklch(0.48 0.12 192)", borderColor: "oklch(0.48 0.12 192)" } : {}}>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${primary ? "bg-white/20" : ""}`}
                        style={!primary ? { backgroundColor: "oklch(0.94 0.04 192)" } : {}}>
                        <Icon className="h-5 w-5" style={{ color: primary ? "white" : "oklch(0.48 0.12 192)" }} />
                      </div>
                      <div className="flex-1">
                        <div className={`font-semibold text-sm ${primary ? "text-white" : ""}`}
                          style={!primary ? { color: "oklch(0.22 0.06 240)" } : {}}>
                          {label}
                        </div>
                        <div className={`text-xs ${primary ? "text-white/80" : "text-gray-500"}`}>{desc}</div>
                      </div>
                      <ChevronRight className={`h-4 w-4 ${primary ? "text-white/60" : "text-gray-300 group-hover:text-gray-500"} transition-colors`} />
                    </div>
                  </div>
                </Link>
              )
            ))}
          </div>

          {/* Notes */}
          {person.notes && (
            <div className="mt-6 bg-white rounded-xl p-5 border border-gray-100">
              <div className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.48 0.12 192)" }} />
                <div>
                  <div className="text-sm font-semibold mb-1" style={{ color: "oklch(0.22 0.06 240)" }}>Communication notes</div>
                  <p className="text-sm text-gray-600 leading-relaxed">{person.notes}</p>
                </div>
              </div>
            </div>
          )}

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
                  <MessageCircle className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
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
                  <Cpu className="h-4 w-4" style={{ color: "oklch(0.48 0.12 192)" }} />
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
