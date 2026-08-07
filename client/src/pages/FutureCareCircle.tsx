/**
 * Future Care Plan — Circle of Support
 * Route: /future-care-plan/circle
 *
 * Manage the team of people involved in the care plan.
 * Each member has a role, contact info, and section access.
 */
import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import {
  Users, Plus, Trash2, Mail, Phone, Shield, Edit3,
  ChevronLeft, Loader2, CheckCircle, X, UserPlus,
} from "lucide-react";
import SEO from "@/components/SEO";

const ROLE_OPTIONS: { value: string; label: string }[] = [
  { value: "emergency_contact", label: "Emergency Contact" },
  { value: "future_guardian", label: "Future Guardian" },
  { value: "backup_guardian", label: "Backup Guardian" },
  { value: "daily_support", label: "Daily Support Worker" },
  { value: "sibling", label: "Sibling" },
  { value: "medical_coordinator", label: "Medical Coordinator" },
  { value: "financial_contact", label: "Financial Contact" },
  { value: "housing_coordinator", label: "Housing Coordinator" },
  { value: "communication_supporter", label: "Communication Supporter" },
  { value: "advocate", label: "Advocate" },
  { value: "friend", label: "Friend / Community Member" },
  { value: "attorney", label: "Attorney / Legal Representative" },
  { value: "financial_planner", label: "Financial Planner" },
  { value: "case_manager", label: "Case Manager" },
  { value: "navigator", label: "Navigator" },
  { value: "other", label: "Other" },
];

const ROLE_COLORS: Record<string, string> = {
  emergency_contact: "oklch(0.55 0.15 20)",
  future_guardian: "oklch(0.48 0.12 192)",
  backup_guardian: "oklch(0.55 0.15 260)",
  daily_support: "oklch(0.48 0.12 192)",
  sibling: "oklch(0.60 0.15 140)",
  medical_coordinator: "oklch(0.60 0.15 10)",
  financial_contact: "oklch(0.60 0.15 140)",
  housing_coordinator: "oklch(0.55 0.15 260)",
  communication_supporter: "oklch(0.48 0.12 192)",
  advocate: "oklch(0.55 0.15 140)",
  friend: "oklch(0.60 0.15 140)",
  attorney: "oklch(0.45 0.12 260)",
  financial_planner: "oklch(0.60 0.15 140)",
  case_manager: "oklch(0.55 0.15 260)",
  navigator: "oklch(0.48 0.12 192)",
  other: "oklch(0.50 0.05 240)",
};

export default function FutureCareCircle() {
  const { isAuthenticated } = useAuth();
  const [profileId, setProfileId] = useState<number | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  type TeamRole = "emergency_contact" | "future_guardian" | "backup_guardian" | "daily_support" | "sibling" | "medical_coordinator" | "financial_contact" | "housing_coordinator" | "communication_supporter" | "advocate" | "friend" | "attorney" | "financial_planner" | "case_manager" | "navigator" | "other";
  const [form, setForm] = useState<{ name: string; role: string; email: string; phone: string; notes: string }>({
    name: "", role: "", email: "", phone: "", notes: "",
  });

  const { data: profiles = [], isLoading: profilesLoading } = trpc.fcp.getProfiles.useQuery(
    undefined, { enabled: isAuthenticated }
  );

  // Auto-select first profile
  if (!profilesLoading && profiles.length > 0 && !profileId) {
    setProfileId((profiles[0] as any).id);
  }

  const { data: teamMembers = [], refetch } = trpc.fcp.getTeamMembers.useQuery(
    { familyProfileId: profileId! },
    { enabled: !!profileId }
  );

  const addMember = trpc.fcp.addTeamMember.useMutation({ onSuccess: () => { refetch(); setShowAddForm(false); resetForm(); } });
  const removeMember = trpc.fcp.removeTeamMember.useMutation({ onSuccess: () => refetch() });

  const resetForm = () => setForm({ name: "", role: "", email: "", phone: "", notes: "" });

  const handleSubmit = () => {
    if (!profileId || !form.name.trim() || !form.role) return;
    addMember.mutate({ familyProfileId: profileId, name: form.name, role: form.role as TeamRole, email: form.email, phone: form.phone, notes: form.notes } as any);
  };

  if (!isAuthenticated) {
    return (
    <>
    <SEO title="Care Circle — Ability Village" description="Build your child's care circle and support network." url="/future-care/circle" />
<div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <div className="text-center max-w-md px-4">
            <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Sign in to manage your Circle</h2>
            <p className="text-gray-500 mb-6">Your Circle of Support is saved securely to your account.</p>
            <button onClick={() => startLogin()} className="px-8 py-3 rounded-xl text-white font-semibold" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>Sign In</button>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 pt-[88px]">
        <div className="container max-w-4xl py-10">

          {/* Back */}
          <Link href="/future-care-plan/start" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors">
            <ChevronLeft className="h-4 w-4" /> Back to Plan Overview
          </Link>

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Circle of Support
              </h1>
              <p className="text-gray-500 text-sm mt-1">The people who will step in to support your loved one.</p>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              <UserPlus className="h-4 w-4" /> Add Person
            </button>
          </div>

          {/* Info banner */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-6" style={{ backgroundColor: "oklch(0.96 0.03 192)", border: "1px solid oklch(0.85 0.06 192)" }}>
            <Shield className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.48 0.12 192)" }} />
            <p className="text-sm" style={{ color: "oklch(0.30 0.08 240)" }}>
              Your Circle of Support is private. Only you can see who is listed here. In a future update, you'll be able to invite circle members to view specific sections of your plan.
            </p>
          </div>

          {/* Add form */}
          {showAddForm && (
            <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>Add a Person</h3>
                <button onClick={() => { setShowAddForm(false); resetForm(); }} className="text-gray-400 hover:text-gray-600">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Name *</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Role *</label>
                  <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400">
                    <option value="">Select role...</option>
                    {ROLE_OPTIONS.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Phone</label>
                  <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 555 000 0000" className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-600 mb-1">Notes</label>
                <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Any notes about this person's role or relationship..." rows={2} className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none" />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleSubmit}
                  disabled={!form.name.trim() || !form.role || addMember.isPending}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm disabled:opacity-50 transition-all duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  {addMember.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                  Add to Circle
                </button>
                <button onClick={() => { setShowAddForm(false); resetForm(); }} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Team members list */}
          {(teamMembers as any[]).length === 0 ? (
            <div className="text-center py-16 border-2 border-dashed border-gray-200 rounded-2xl">
              <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-500 mb-2">No one added yet</h3>
              <p className="text-sm text-gray-400 mb-4">Add the people who will support your loved one if you're unable to.</p>
              <button onClick={() => setShowAddForm(true)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                <UserPlus className="h-4 w-4" /> Add First Person
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {(teamMembers as any[]).map((member) => {
                const roleColor = ROLE_COLORS[member.role] ?? "oklch(0.48 0.12 192)";
                return (
                  <div key={member.id} className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 hover:border-teal-200 transition-colors">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm flex-shrink-0" style={{ backgroundColor: roleColor }}>
                      {member.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-semibold text-sm" style={{ color: "oklch(0.22 0.06 240)" }}>{member.name}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: `color-mix(in oklch, ${roleColor} 15%, white)`, color: roleColor }}>
                          {ROLE_OPTIONS.find((r) => r.value === member.role)?.label ?? member.role}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                        {member.email && <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{member.email}</span>}
                        {member.phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{member.phone}</span>}
                      </div>
                      {member.notes && <p className="text-xs text-gray-500 mt-1.5">{member.notes}</p>}
                    </div>
                    <button
                      onClick={() => removeMember.mutate({ memberId: member.id })}
                      className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Roles guide */}
          <div className="mt-10 p-6 rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
            <h3 className="font-bold text-sm mb-4" style={{ color: "oklch(0.22 0.06 240)" }}>Key Roles to Consider</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              {[
                { role: "Emergency Contact", desc: "First person called in a crisis. Must be reachable 24/7." },
                { role: "Backup Caregiver", desc: "Takes over if primary caregiver is unavailable for any reason." },
                { role: "Medical Decision-Maker", desc: "Authorised to make health decisions if needed." },
                { role: "Financial Manager", desc: "Manages funds, benefits, and trust if you cannot." },
                { role: "Legal Representative", desc: "Guardian, power of attorney, or supported decision-maker." },
                { role: "Emotional Support Person", desc: "Someone your loved one trusts and finds comfort with." },
              ].map(({ role, desc }) => (
                <div key={role} className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.48 0.12 192)" }} />
                  <div>
                    <span className="font-medium text-xs" style={{ color: "oklch(0.22 0.06 240)" }}>{role}: </span>
                    <span className="text-xs text-gray-500">{desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
