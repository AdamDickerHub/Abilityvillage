/**
 * Feature Requests — /feature-requests
 * Users can submit feature requests and see what's planned for Ability Village.
 */
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { Lightbulb, CheckCircle, Loader2, ChevronRight, Star, Rocket, Clock, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import FormSuccessNotice from "@/components/forms/FormSuccessNotice";
import HoneypotField from "@/components/forms/HoneypotField";

const PLANNED_FEATURES = [
  { title: "Mobile App (iOS & Android)", status: "planned", category: "mobile", desc: "Native mobile app for caregivers and families on the go." },
  { title: "Telehealth Directory Filter", status: "planned", category: "directory", desc: "Filter professionals by telehealth availability." },
  { title: "Condition-Specific Resource Packs", status: "in_progress", category: "conditions", desc: "Downloadable PDF resource packs for each condition." },
  { title: "Parent Forum / Community", status: "planned", category: "community", desc: "Moderated community forum for parents and caregivers." },
  { title: "Multilingual Support (Spanish, French, Arabic)", status: "planned", category: "accessibility", desc: "Full site translation into major world languages." },
  { title: "Professional Profile Claiming (Enhanced)", status: "in_progress", category: "directory", desc: "Enhanced profile management for claimed listings." },
  { title: "Events Calendar with RSVP", status: "completed", category: "tools", desc: "Global events calendar with RSVP functionality." },
  { title: "Speech Progress Tracker", status: "completed", category: "tools", desc: "AI-powered speech progress tracking for SLPs and families." },
  { title: "Future Care Plan Tool", status: "completed", category: "tools", desc: "Comprehensive future care planning tool for families." },
];

const STATUS_CONFIG = {
  completed: { label: "Completed", color: "text-green-700 bg-green-50" },
  in_progress: { label: "In Progress", color: "text-blue-700 bg-blue-50" },
  planned: { label: "Planned", color: "text-purple-700 bg-purple-50" },
  new: { label: "New", color: "text-yellow-700 bg-yellow-50" },
};

export default function FeatureRequestsPage() {
  const [form, setForm] = useState({ title: "", description: "", category: "general" as const, priority: "medium" as const, submitterName: "", submitterEmail: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [websiteConfirm, setWebsiteConfirm] = useState("");

  const submitMutation = trpc.directory.submitFeatureRequest.useMutation({
    onSuccess: () => setSubmitted(true),
  });

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.title.trim() || form.title.length < 5) e.title = "Please enter a descriptive title (at least 5 characters)";
    if (!form.description.trim() || form.description.length < 10) e.description = "Please describe your request (at least 10 characters)";
    if (form.submitterEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.submitterEmail)) e.submitterEmail = "Please enter a valid email address";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    submitMutation.mutate({
      title: form.title,
      description: form.description,
      category: form.category,
      priority: form.priority,
      submitterName: form.submitterName || undefined,
      submitterEmail: form.submitterEmail || undefined,
      websiteConfirm,
    });
  };

  return (
    <>
    <SEO title="Feature Requests — Ability Village" description="Submit and vote on feature requests for Ability Village." url="/feature-requests" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="py-12" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="h-5 w-5 text-yellow-400" />
                <span className="text-yellow-300 text-sm font-semibold uppercase tracking-widest">Feature Requests</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Help Shape Ability Village
              </h1>
              <p className="text-gray-300 text-lg">
                Ability Village is built for the disability community — by listening to you. Submit a feature request, vote on ideas, and see what's coming next.
              </p>
            </div>
          </div>
        </section>

        <div className="container py-10">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Submit form */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Submit a Feature Request
              </h2>
              {submitted ? (
                <FormSuccessNotice
                  title="Thank you for helping shape Ability Village"
                  message="Your idea is in our review queue. We prioritize suggestions based on community need, accessibility impact, and feasibility."
                  action={<button onClick={() => { setSubmitted(false); setForm({ title: "", description: "", category: "general", priority: "medium", submitterName: "", submitterEmail: "" }); }} className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 active:scale-[0.97]">Submit another request</button>}
                />
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                  <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Feature Title *</label>
                    <input type="text" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                      placeholder="e.g. Add a telehealth filter to the directory"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 ${errors.title ? "border-red-300" : "border-gray-200"}`} />
                    {errors.title && <p className="text-xs text-red-600 mt-1">{errors.title}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Description *</label>
                    <textarea rows={4} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                      placeholder="Describe the feature and why it would be helpful..."
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none ${errors.description ? "border-red-300" : "border-gray-200"}`} />
                    {errors.description && <p className="text-xs text-red-600 mt-1">{errors.description}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="feature-request-category" className="block text-sm font-semibold text-gray-700 mb-1">Feature request category</label>
                      <select id="feature-request-category" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as any }))}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400">
                        <option value="general">General</option>
                        <option value="directory">Directory</option>
                        <option value="conditions">Conditions</option>
                        <option value="tools">Tools</option>
                        <option value="mobile">Mobile</option>
                        <option value="accessibility">Accessibility</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="feature-request-priority" className="block text-sm font-semibold text-gray-700 mb-1">Feature request priority</label>
                      <select id="feature-request-priority" value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value as any }))}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400">
                        <option value="low">Low — Nice to have</option>
                        <option value="medium">Medium — Would help</option>
                        <option value="high">High — Critical need</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name (optional)</label>
                    <input type="text" value={form.submitterName} onChange={e => setForm(f => ({ ...f, submitterName: e.target.value }))}
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Email (optional — for updates)</label>
                    <input type="email" value={form.submitterEmail} onChange={e => setForm(f => ({ ...f, submitterEmail: e.target.value }))}
                      placeholder="your@email.com"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 ${errors.submitterEmail ? "border-red-300" : "border-gray-200"}`} />
                    {errors.submitterEmail && <p className="text-xs text-red-600 mt-1">{errors.submitterEmail}</p>}
                  </div>
                  <Button type="submit" disabled={submitMutation.isPending}
                    className="w-full text-white" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                    {submitMutation.isPending ? <><Loader2 className="h-4 w-4 animate-spin mr-2" /> Submitting...</> : "Submit Feature Request"}
                  </Button>
                </form>
              )}
            </div>

            {/* Roadmap */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Product Roadmap
              </h2>
              <div className="space-y-3">
                {PLANNED_FEATURES.map(feature => {
                  const cfg = STATUS_CONFIG[feature.status as keyof typeof STATUS_CONFIG] ?? STATUS_CONFIG.new;
                  return (
                    <div key={feature.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                      <div className="flex items-start justify-between gap-3 mb-1">
                        <h3 className="font-semibold text-gray-900 text-sm">{feature.title}</h3>
                        <span className={`shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.color}`}>{cfg.label}</span>
                      </div>
                      <p className="text-xs text-gray-500">{feature.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
}
