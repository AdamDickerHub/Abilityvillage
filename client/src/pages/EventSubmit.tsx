/**
 * Event Submission Form — /events/submit
 * Public form for community members to submit disability-related events
 */
import { useState } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Calendar, CheckCircle, AlertCircle, ArrowLeft,
  Info, Globe, MapPin, Ticket, ChevronRight
} from "lucide-react";
import SEO from "@/components/SEO";
import HoneypotField from "@/components/forms/HoneypotField";

const EVENT_TYPES = [
  { value: "conference",      label: "Conference" },
  { value: "expo",            label: "Expo / Trade Show" },
  { value: "workshop",        label: "Workshop / Training" },
  { value: "webinar",         label: "Webinar / Online Session" },
  { value: "support_group",   label: "Support Group" },
  { value: "adaptive_sports", label: "Adaptive Sports" },
  { value: "community",       label: "Community Event" },
  { value: "hybrid",          label: "Hybrid (In-Person + Virtual)" },
  { value: "other",           label: "Other" },
];

export default function EventSubmit() {
  const [form, setForm] = useState({
    title: "",
    organizer: "",
    submitterEmail: "",
    description: "",
    dateStart: "",
    dateEnd: "",
    timeDisplay: "",
    location: "",
    city: "",
    state: "",
    country: "",
    isVirtual: false,
    isHybrid: false,
    eventType: "conference",
    isFree: true,
    priceDisplay: "",
    website: "",
    registrationUrl: "",
    tags: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [websiteConfirm, setWebsiteConfirm] = useState("");

  const submitMutation = trpc.events.submit.useMutation({
    onSuccess: () => setSubmitted(true),
    onError: (err) => setError(err.message || "Something went wrong. Please try again."),
  });

  const update = (field: string, value: string | boolean) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(current => ({ ...current, [field]: "" }));
  };

  if (submitted) {
    return (
    <>
    <SEO title="Submit an Event — Ability Village" description="Submit a disability or special needs event to the Ability Village community calendar." url="/events/submit" />
<div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <div className="max-w-lg w-full mx-auto px-4 text-center">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-12">
              <CheckCircle className="h-16 w-16 text-emerald-500 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                Event Submitted!
              </h2>
              <p className="text-gray-600 mb-2">
                Thank you for submitting your event. Our team will review it and add it to the calendar shortly.
              </p>
              <p className="text-sm text-gray-500 mb-8">
                Events are typically reviewed within 1–2 business days.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/events" className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
                  <Calendar className="h-4 w-4" /> View Events Calendar
                </Link>
                <button
                  onClick={() => { setSubmitted(false); setForm({ title: "", organizer: "", submitterEmail: "", description: "", dateStart: "", dateEnd: "", timeDisplay: "", location: "", city: "", state: "", country: "", isVirtual: false, isHybrid: false, eventType: "conference", isFree: true, priceDisplay: "", website: "", registrationUrl: "", tags: "" }); }}
                  className="flex items-center justify-center gap-2 border border-gray-200 text-gray-700 font-semibold px-6 py-3 rounded-xl hover:border-gray-300 transition-colors"
                >
                  Submit Another Event
                </button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 pt-[88px]">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-100">
          <div className="container py-3">
            <nav className="flex items-center gap-2 text-sm text-gray-500">
              <Link href="/" className="hover:text-teal-600 transition-colors">Home</Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href="/events" className="hover:text-teal-600 transition-colors">Events</Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-gray-700">Submit an Event</span>
            </nav>
          </div>
        </div>

        <div className="container py-10">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <Link href="/events" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-teal-700 transition-colors mb-6">
              <ArrowLeft className="h-4 w-4" /> Back to Events Calendar
            </Link>

            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                Submit an Event
              </h1>
              <p className="text-gray-600">
                Help the disability and special needs community by sharing conferences, workshops, support groups, webinars, and more.
              </p>
            </div>

            {/* Info banner */}
            <div className="flex items-start gap-3 bg-teal-50 border border-teal-200 rounded-xl p-4 mb-8">
              <Info className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
              <div className="text-sm text-teal-800">
                <strong>Review process:</strong> All submitted events are reviewed by our team before appearing on the calendar. We'll add it within 1–2 business days if it meets our community guidelines.
              </div>
            </div>

            {/* Form */}
            <form
              noValidate
              onSubmit={e => {
                e.preventDefault();
                setError("");
                const nextErrors: Record<string, string> = {};
                if (!form.title.trim()) nextErrors.title = "Please enter an event title.";
                if (!form.submitterEmail.trim()) nextErrors.submitterEmail = "Please enter an email for your confirmation.";
                else if (!/^\S+@\S+\.\S+$/.test(form.submitterEmail)) nextErrors.submitterEmail = "Enter a valid email address.";
                if (!form.description.trim()) nextErrors.description = "Please provide an event description.";
                else if (form.description.trim().length < 20) nextErrors.description = "Please enter at least 20 characters about the event.";
                if (!form.dateStart) nextErrors.dateStart = "Please choose a start date.";
                if (Object.keys(nextErrors).length) { setErrors(nextErrors); return; }
                setErrors({});
                submitMutation.mutate({
                  title: form.title,
                  organizer: form.organizer || "Community Submission",
                  submitterEmail: form.submitterEmail,
                  description: form.description || "No description provided.",
                  dateStart: form.dateStart,
                  timeDisplay: form.timeDisplay || undefined,
                  location: form.location || undefined,
                  city: form.city || undefined,
                  state: form.state || undefined,
                  country: form.country || undefined,
                  isVirtual: form.isVirtual,
                  isHybrid: form.isHybrid,
                  eventType: form.eventType as "conference" | "expo" | "workshop" | "webinar" | "support_group" | "adaptive_sports" | "community" | "virtual" | "hybrid" | "other",
                  isFree: form.isFree,
                  priceDisplay: form.priceDisplay || undefined,
                  website: form.website || undefined,
                  registrationUrl: form.registrationUrl || undefined,
                  tags: form.tags ? form.tags.split(",").map(t => t.trim()).filter(Boolean) : undefined,
                  websiteConfirm,
                });
              }}
              className="relative space-y-6 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7"
            >
              <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
              <p className="text-sm text-gray-700">Fields marked with * are required. All other fields are optional.</p>
              {error && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              {/* Basic Info */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
                <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">Basic Information</h2>

                <div>
                  <label htmlFor="event-title" className="block text-sm font-medium text-gray-700 mb-1.5">Event Title *</label>
                  <input id="event-title"
                    type="text"
                    required aria-invalid={!!errors.title} aria-describedby={errors.title ? "event-title-error" : undefined}
                    value={form.title}
                    onChange={e => update("title", e.target.value)}
                    placeholder="e.g. Annual Autism Family Conference 2026"
                    className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 ${errors.title ? "border-red-400 focus:ring-red-200" : "border-gray-200 focus:ring-teal-500"}`}
                  />
                  {errors.title && <p id="event-title-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">{errors.title}</p>}
                </div>

                <div>
                  <label htmlFor="event-organizer" className="block text-sm font-medium text-gray-700 mb-1.5">Organizer / Organization</label>
                  <input id="event-organizer"
                    type="text"
                    value={form.organizer}
                    onChange={e => update("organizer", e.target.value)}
                    placeholder="e.g. Autism Society of America"
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label htmlFor="event-email" className="block text-sm font-medium text-gray-700 mb-1.5">Confirmation Email *</label>
                  <input id="event-email" type="email" required aria-invalid={!!errors.submitterEmail} aria-describedby={errors.submitterEmail ? "event-email-error" : undefined} value={form.submitterEmail} onChange={e => update("submitterEmail", e.target.value)} placeholder="you@example.com" className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 ${errors.submitterEmail ? "border-red-400 focus:ring-red-200" : "border-gray-200 focus:ring-teal-500"}`} />
                  {errors.submitterEmail && <p id="event-email-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">{errors.submitterEmail}</p>}
                  <p className="mt-1.5 text-xs text-gray-500">We will send your receipt and review updates to this address.</p>
                </div>

                <div>
                  <label htmlFor="event-type" className="block text-sm font-medium text-gray-700 mb-1.5">Event Type *</label>
                  <select id="event-type"
                    required
                    value={form.eventType}
                    onChange={e => update("eventType", e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    {EVENT_TYPES.map(t => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="event-description" className="block text-sm font-medium text-gray-700 mb-1.5">Description *</label>
                  <textarea id="event-description"
                    rows={4}
                    required aria-invalid={!!errors.description} aria-describedby={errors.description ? "event-description-error" : undefined}
                    value={form.description}
                    onChange={e => update("description", e.target.value)}
                    placeholder="Describe the event, who it's for, what attendees can expect..."
                    className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 resize-none ${errors.description ? "border-red-400 focus:ring-red-200" : "border-gray-200 focus:ring-teal-500"}`}
                  />
                  {errors.description && <p id="event-description-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">{errors.description}</p>}
                </div>

                <div>
                  <label htmlFor="event-tags" className="block text-sm font-medium text-gray-700 mb-1.5">Tags (comma-separated)</label>
                  <input id="event-tags"
                    type="text"
                    value={form.tags}
                    onChange={e => update("tags", e.target.value)}
                    placeholder="e.g. autism, family, IEP, sensory"
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              {/* Date & Time */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
                <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-teal-500" /> Date & Time
                </h2>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="event-date-start" className="block text-sm font-medium text-gray-700 mb-1.5">Start Date *</label>
                    <input id="event-date-start"
                      type="date"
                      required aria-invalid={!!errors.dateStart} aria-describedby={errors.dateStart ? "event-date-error" : undefined}
                      value={form.dateStart}
                      onChange={e => update("dateStart", e.target.value)}
                      className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 ${errors.dateStart ? "border-red-400 focus:ring-red-200" : "border-gray-200 focus:ring-teal-500"}`}
                    />
                    {errors.dateStart && <p id="event-date-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">{errors.dateStart}</p>}
                  </div>
                  <div>
                    <label htmlFor="event-date-end" className="block text-sm font-medium text-gray-700 mb-1.5">End Date</label>
                    <input id="event-date-end"
                      type="date"
                      value={form.dateEnd}
                      onChange={e => update("dateEnd", e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="event-time" className="block text-sm font-medium text-gray-700 mb-1.5">Time (optional)</label>
                  <input id="event-time"
                    type="text"
                    value={form.timeDisplay}
                    onChange={e => update("timeDisplay", e.target.value)}
                    placeholder="e.g. 9:00 AM – 5:00 PM EST"
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              {/* Location */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
                <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-teal-500" /> Location
                </h2>

                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isVirtual}
                      onChange={e => update("isVirtual", e.target.checked)}
                      className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                    />
                    <span className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
                      <Globe className="h-4 w-4 text-sky-500" /> Virtual / Online
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isHybrid}
                      onChange={e => update("isHybrid", e.target.checked)}
                      className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                    />
                    <span className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
                      <Globe className="h-4 w-4 text-indigo-500" /> Hybrid
                    </span>
                  </label>
                </div>

                <div>
                  <label htmlFor="event-location" className="block text-sm font-medium text-gray-700 mb-1.5">Venue / Location Name</label>
                  <input id="event-location"
                    type="text"
                    value={form.location}
                    onChange={e => update("location", e.target.value)}
                    placeholder="e.g. Marriott Marquis, Online via Zoom"
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="event-city" className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
                    <input id="event-city"
                      type="text"
                      value={form.city}
                      onChange={e => update("city", e.target.value)}
                      placeholder="City"
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="event-state" className="block text-sm font-medium text-gray-700 mb-1.5">State / Province</label>
                    <input id="event-state"
                      type="text"
                      value={form.state}
                      onChange={e => update("state", e.target.value)}
                      placeholder="State"
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="event-country" className="block text-sm font-medium text-gray-700 mb-1.5">Country</label>
                    <input id="event-country"
                      type="text"
                      value={form.country}
                      onChange={e => update("country", e.target.value)}
                      placeholder="Country"
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>
              </div>

              {/* Pricing & Links */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
                <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
                  <Ticket className="h-5 w-5 text-teal-500" /> Pricing & Links
                </h2>

                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isFree}
                      onChange={e => update("isFree", e.target.checked)}
                      className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                    />
                    <span className="text-sm font-medium text-gray-700">This event is free</span>
                  </label>
                </div>

                {!form.isFree && (
                  <div>
                    <label htmlFor="event-price" className="block text-sm font-medium text-gray-700 mb-1.5">Price / Cost</label>
                    <input id="event-price"
                      type="text"
                      value={form.priceDisplay}
                      onChange={e => update("priceDisplay", e.target.value)}
                      placeholder="e.g. $299, From $99, Free for members"
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="event-website" className="block text-sm font-medium text-gray-700 mb-1.5">Event Website</label>
                  <input id="event-website"
                    type="url"
                    value={form.website}
                    onChange={e => update("website", e.target.value)}
                    placeholder="https://example.com/event"
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label htmlFor="event-registration-url" className="block text-sm font-medium text-gray-700 mb-1.5">Registration URL</label>
                  <input id="event-registration-url"
                    type="url"
                    value={form.registrationUrl}
                    onChange={e => update("registrationUrl", e.target.value)}
                    placeholder="https://eventbrite.com/... (if different from website)"
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="flex-1 bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-colors shadow-sm text-sm"
                >
                  {submitMutation.isPending ? "Submitting..." : "Submit Event for Review"}
                </button>
                <Link href="/events" className="flex items-center justify-center gap-2 border border-gray-200 text-gray-700 font-semibold px-6 py-3.5 rounded-xl hover:border-gray-300 transition-colors text-sm">
                  Cancel
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
