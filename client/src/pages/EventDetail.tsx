/**
 * Event Detail Page — /events/:id
 * Full event info, RSVP form (non-webinar), related events
 */
import { useState } from "react";
import { Link, useParams } from "wouter";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Calendar, MapPin, Globe, Users, Clock, ExternalLink,
  ArrowLeft, Ticket, Star, Wifi, CheckCircle, AlertCircle,
  Tag, Building2, Share2, ChevronRight
} from "lucide-react";
import SEO from "@/components/SEO";
import FormSuccessNotice from "@/components/forms/FormSuccessNotice";
import HoneypotField from "@/components/forms/HoneypotField";
import { getPublicPageState, MissingPublicPage, parsePositivePublicId, TemporaryPublicPage } from "@/components/PublicPageStatus";

// ── Types ─────────────────────────────────────────────────────────────────────
type EventRow = {
  id: number;
  title: string;
  organizer: string | null;
  description: string | null;
  dateStart: string;
  dateEnd: string | null;
  timeDisplay: string | null;
  dateDisplay: string | null;
  location: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  isVirtual: boolean;
  isHybrid: boolean;
  eventType: string;
  tags: string | null;
  conditions: string | null;
  isFree: boolean;
  priceDisplay: string | null;
  website: string | null;
  registrationUrl: string | null;
  attendeesExpected: string | null;
  status: string;
  featured: boolean;
};

// ── Constants ─────────────────────────────────────────────────────────────────
const TYPE_CONFIG: Record<string, { label: string; color: string; bg: string; border: string }> = {
  conference:     { label: "Conference",     color: "text-blue-700",  bg: "bg-blue-50",   border: "border-blue-200" },
  expo:           { label: "Expo",           color: "text-purple-700",bg: "bg-purple-50", border: "border-purple-200" },
  workshop:       { label: "Workshop",       color: "text-orange-700",bg: "bg-orange-50", border: "border-orange-200" },
  webinar:        { label: "Webinar",        color: "text-amber-700", bg: "bg-amber-50",  border: "border-amber-200" },
  support_group:  { label: "Support Group",  color: "text-green-700", bg: "bg-green-50",  border: "border-green-200" },
  adaptive_sports:{ label: "Adaptive Sports",color: "text-red-700",   bg: "bg-red-50",    border: "border-red-200" },
  community:      { label: "Community",      color: "text-teal-700",  bg: "bg-teal-50",   border: "border-teal-200" },
  virtual:        { label: "Virtual",        color: "text-sky-700",   bg: "bg-sky-50",    border: "border-sky-200" },
  hybrid:         { label: "Hybrid",         color: "text-indigo-700",bg: "bg-indigo-50", border: "border-indigo-200" },
  other:          { label: "Other",          color: "text-gray-600",  bg: "bg-gray-50",   border: "border-gray-200" },
};

function getTypeConfig(type: string) {
  return TYPE_CONFIG[type] ?? TYPE_CONFIG.other;
}

function formatDate(dateStr: string): string {
  if (!dateStr || dateStr === "TBA") return dateStr || "TBA";
  const d = new Date(dateStr + "T00:00:00");
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

function parseTags(tags: string | null): string[] {
  if (!tags) return [];
  try { return JSON.parse(tags); } catch { return tags.split(",").map(t => t.trim()).filter(Boolean); }
}

// ── RSVP Form ─────────────────────────────────────────────────────────────────
function RsvpForm({ eventId, eventTitle }: { eventId: number; eventTitle: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [count, setCount] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [websiteConfirm, setWebsiteConfirm] = useState("");

  const rsvpMutation = trpc.events.rsvp.useMutation({
    onSuccess: () => setSubmitted(true),
    onError: (err) => setError(err.message || "Something went wrong. Please try again."),
  });

  if (submitted) {
    return (
    <>
    <SEO title="Event — Ability Village" description="Disability and special needs event details." url="/events" />
<FormSuccessNotice title="Your RSVP is noted" message={`We recorded your RSVP for ${eventTitle}. Check the event's official website for any additional registration or confirmation details.`} />
    </>
  );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h3 className="font-bold text-gray-900 text-lg mb-1">Register / RSVP</h3>
      <p className="text-sm text-gray-500 mb-5">Let us know you're attending this event.</p>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg p-3 mb-4 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <form
        onSubmit={e => {
          e.preventDefault();
          setError("");
          rsvpMutation.mutate({ eventId, name, email, attendeeCount: count, websiteConfirm });
        }}
        className="relative space-y-4"
      >
        <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
          <input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Number of Attendees</label>
          <select
            value={count}
            onChange={e => setCount(Number(e.target.value))}
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            {[1,2,3,4,5,6,7,8,9,10].map(n => (
              <option key={n} value={n}>{n} {n === 1 ? "person" : "people"}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          disabled={rsvpMutation.isPending}
          className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition-colors"
        >
          {rsvpMutation.isPending ? "Submitting..." : "Confirm RSVP"}
        </button>
        <p className="text-xs text-gray-400 text-center">
          Your information is only used to track attendance interest. Check the official event website for full registration.
        </p>
      </form>
    </div>
  );
}

// ── Related Event Mini Card ───────────────────────────────────────────────────
function RelatedEventCard({ event }: { event: EventRow }) {
  const cfg = getTypeConfig(event.eventType);
  return (
    <Link href={`/events/${event.id}`} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group">
      <div className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${cfg.bg} ${cfg.border} border`}>
        <Calendar className={`h-5 w-5 ${cfg.color}`} />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-gray-800 group-hover:text-teal-700 transition-colors line-clamp-2">{event.title}</p>
        <p className="text-xs text-gray-500 mt-0.5">{event.dateDisplay || event.dateStart}</p>
      </div>
      <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-teal-500 shrink-0 mt-1 transition-colors" />
    </Link>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function EventDetail() {
  const params = useParams<{ id: string }>();
  const eventId = parsePositivePublicId(params.id);

  const { data: event, isLoading, error, refetch, isFetching } = trpc.events.getById.useQuery(
    { id: eventId ?? 0 },
    { enabled: eventId !== null }
  );

  // Fetch related events (same type)
  const { data: relatedEvents = [] } = trpc.events.list.useQuery(
    { type: event?.eventType, limit: 5, offset: 0, status: "all" },
    { enabled: !!event?.eventType }
  );

  const relatedFiltered = relatedEvents.filter(e => e.id !== eventId).slice(0, 4);

  const state = getPublicPageState({ invalid: eventId === null, isLoading, error, data: event });
  if (state === "missing") return <MissingPublicPage title="Event not found" description="There is no public event at this address. The link may be incorrect or the event may no longer be available." backHref="/events" backLabel="Back to Events Calendar" />;
  if (state === "temporary") return <TemporaryPublicPage title="This event is temporarily unavailable" onRetry={refetch} isRetrying={isFetching} backHref="/events" backLabel="Back to Events Calendar" />;
  if (state === "loading") {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <SEO title="Loading event" description="Loading event details from Ability Village." />
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <div className="animate-spin h-10 w-10 border-4 border-teal-500 border-t-transparent rounded-full" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!event) return <TemporaryPublicPage onRetry={refetch} isRetrying={isFetching} backHref="/events" backLabel="Back to Events Calendar" />;

  const cfg = getTypeConfig(event.eventType);
  const isWebinar = event.eventType === "webinar";
  const isRemoteEvent = event.eventType === "virtual" || isWebinar;
  const tags = parseTags(event.tags);
  const conditions = parseTags(event.conditions);
  const primaryLink = event.registrationUrl || event.website;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <SEO
        title={(() => {
          // Recurring events share a name; the date keeps each page's title unique.
          const day = event.dateStart ? new Date(`${String(event.dateStart).slice(0, 10)}T12:00:00Z`) : null;
          const label = day && !Number.isNaN(day.getTime()) ? day.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }) : "";
          return label ? `${label}: ${event.title}` : event.title;
        })()}
        description={(() => {
          // Unique per occurrence: date, time and place first, then the event's own summary.
          const day = event.dateStart ? new Date(`${String(event.dateStart).slice(0, 10)}T12:00:00Z`) : null;
          const when = day && !Number.isNaN(day.getTime()) ? day.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) : event.dateDisplay || "";
          const where = event.isVirtual && !event.isHybrid ? "online" : [event.city, event.state, event.country].filter(Boolean).join(", ") || event.location || "";
          const summary = (event.description || "").replace(/\s+/g, " ").trim();
          const lead = `${event.title}${when ? ` on ${when}` : ""}${event.timeDisplay ? `, ${event.timeDisplay}` : ""}${where ? `, ${where}` : ""}${event.organizer ? `. Hosted by ${event.organizer}` : ""}.`;
          return `${lead} ${summary}`.trim();
        })()}
        url={`/events/${event.id}`}
        breadcrumbs={[{ name: "Events", url: "/events" }, { name: event.title, url: `/events/${event.id}` }]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: event.title,
          description: event.description?.slice(0, 500) || undefined,
          startDate: event.dateStart || undefined,
          endDate: event.dateEnd || event.dateStart || undefined,
          eventAttendanceMode: event.isHybrid ? "https://schema.org/MixedEventAttendanceMode" : event.isVirtual ? "https://schema.org/OnlineEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          location: event.isVirtual && !event.isHybrid
            ? { "@type": "VirtualLocation", url: event.website || `https://abilityvillage.com/events/${event.id}` }
            : { "@type": "Place", name: event.location || [event.city, event.state, event.country].filter(Boolean).join(", ") || "To be announced", address: { "@type": "PostalAddress", addressLocality: event.city || undefined, addressRegion: event.state || undefined, addressCountry: event.country || undefined } },
          ...(event.organizer ? { organizer: { "@type": "Organization", name: event.organizer, ...(event.website ? { url: event.website } : {}) } } : {}),
          ...(event.isFree ? { isAccessibleForFree: true } : {}),
          url: `https://abilityvillage.com/events/${event.id}`,
        }}
      />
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
              <span className="text-gray-700 truncate max-w-xs">{event.title}</span>
            </nav>
          </div>
        </div>

        <div className="container py-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* ── Main Content ── */}
            <div className="xl:col-span-2 space-y-6">
              {/* Back link */}
              <Link href="/events" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-teal-700 transition-colors">
                <ArrowLeft className="h-4 w-4" /> Back to Events Calendar
              </Link>

              {/* Event header card */}
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                {/* Color header */}
                <div className={`h-2 w-full ${cfg.bg} border-b ${cfg.border}`} />
                <div className="p-8">
                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className={`inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full ${cfg.bg} ${cfg.color} ${cfg.border} border`}>
                      {cfg.label}
                    </span>
                    {event.isFree && (
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <Ticket className="h-3.5 w-3.5" /> Free
                      </span>
                    )}
                    {event.isVirtual && !event.isHybrid && (
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                        <Wifi className="h-3.5 w-3.5" /> Virtual
                      </span>
                    )}
                    {event.isHybrid && (
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                        <Globe className="h-3.5 w-3.5" /> Hybrid
                      </span>
                    )}
                    {event.featured && (
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full bg-yellow-50 text-yellow-700 border border-yellow-200">
                        <Star className="h-3.5 w-3.5" /> Featured
                      </span>
                    )}
                  </div>

                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {event.title}
                  </h1>

                  {event.organizer && (
                    <div className="flex items-center gap-2 text-gray-600 mb-6">
                      <Building2 className="h-4 w-4 text-teal-500" />
                      <span className="font-medium">{event.organizer}</span>
                    </div>
                  )}

                  {/* Key details grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                      <Calendar className="h-5 w-5 text-teal-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Date</p>
                        <p className="text-sm font-medium text-gray-800">
                          {event.dateDisplay || formatDate(event.dateStart)}
                        </p>
                        {event.dateEnd && event.dateEnd !== event.dateStart && (
                          <p className="text-xs text-gray-500">to {formatDate(event.dateEnd)}</p>
                        )}
                      </div>
                    </div>

                    {event.timeDisplay && (
                      <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                        <Clock className="h-5 w-5 text-teal-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Time</p>
                          <p className="text-sm font-medium text-gray-800">{event.timeDisplay}</p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                      {event.isVirtual ? (
                        <Globe className="h-5 w-5 text-teal-500 shrink-0 mt-0.5" />
                      ) : (
                        <MapPin className="h-5 w-5 text-teal-500 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Location</p>
                        <p className="text-sm font-medium text-gray-800">
                          {event.isVirtual && !event.location ? "Online / Virtual" : event.location || "TBA"}
                        </p>
                        {(event.city || event.state || event.country) && (
                          <p className="text-xs text-gray-500">
                            {[event.city, event.state, event.country].filter(Boolean).join(", ")}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                      <Ticket className="h-5 w-5 text-teal-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Admission</p>
                        <p className="text-sm font-medium text-gray-800">
                          {event.isFree ? "Free" : event.priceDisplay || "See event website"}
                        </p>
                      </div>
                    </div>

                    {event.attendeesExpected && (
                      <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                        <Users className="h-5 w-5 text-teal-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Expected Attendees</p>
                          <p className="text-sm font-medium text-gray-800">{event.attendeesExpected}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* CTA buttons */}
                  <div className="flex flex-wrap gap-3">
                    {primaryLink && (
                      <a
                        href={primaryLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-sm"
                      >
                        {isRemoteEvent ? "Join Online Event" : "Register Now"}
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    {event.website && event.website !== primaryLink && (
                      <a
                        href={event.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 border border-gray-200 hover:border-teal-300 text-gray-700 hover:text-teal-700 font-semibold px-6 py-3 rounded-xl transition-colors"
                      >
                        Event Website <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    <button
                      onClick={() => navigator.clipboard?.writeText(window.location.href)}
                      className="flex items-center gap-2 border border-gray-200 hover:border-gray-300 text-gray-600 font-semibold px-4 py-3 rounded-xl transition-colors"
                      title="Copy link"
                    >
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Description */}
              {event.description && (
                <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
                  <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                    About This Event
                  </h2>
                  <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {event.description}
                  </div>
                </div>
              )}

              {/* Tags & Conditions */}
              {(tags.length > 0 || conditions.length > 0) && (
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  {tags.length > 0 && (
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Tag className="h-4 w-4 text-teal-500" />
                        <h3 className="text-sm font-semibold text-gray-700">Tags</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {tags.map(tag => (
                          <span key={tag} className="text-xs font-medium px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {conditions.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Users className="h-4 w-4 text-teal-500" />
                        <h3 className="text-sm font-semibold text-gray-700">Related Conditions</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {conditions.map(cond => (
                          <Link key={cond} href={`/conditions/${cond.toLowerCase().replace(/\s+/g, "-")}`}
                            className="text-xs font-medium px-2.5 py-1 bg-teal-50 text-teal-700 rounded-full hover:bg-teal-100 transition-colors">
                            {cond}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* ── Sidebar ── */}
            <div className="xl:col-span-1 space-y-6">
              {/* RSVP form — only for in-person events, matching server validation */}
              {!isRemoteEvent && (
                <RsvpForm eventId={event.id} eventTitle={event.title} />
              )}

              {/* Online event join card */}
              {isRemoteEvent && primaryLink && (
                <div className="bg-sky-50 border border-sky-200 rounded-xl p-6 text-center">
                  <Wifi className="h-10 w-10 text-sky-500 mx-auto mb-3" />
                  <h3 className="font-bold text-sky-800 text-lg mb-2">Online Event</h3>
                  <p className="text-sky-700 text-sm mb-4">This is a virtual event. Use the link below to join or register.</p>
                  <a
                    href={primaryLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold px-5 py-3 rounded-lg transition-colors"
                  >
                    Join Online Event <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              )}

              {/* Quick info card */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="font-semibold text-gray-800 mb-4">Event Details</h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Type</dt>
                    <dd className={`font-medium ${cfg.color}`}>{cfg.label}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Format</dt>
                    <dd className="font-medium text-gray-700">
                      {event.isHybrid ? "Hybrid" : event.isVirtual ? "Virtual" : "In-Person"}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Cost</dt>
                    <dd className="font-medium text-gray-700">
                      {event.isFree ? "Free" : event.priceDisplay || "Paid"}
                    </dd>
                  </div>
                  {event.attendeesExpected && (
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Capacity</dt>
                      <dd className="font-medium text-gray-700">{event.attendeesExpected}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Status</dt>
                    <dd className={`font-medium capitalize ${
                      event.status === "upcoming" ? "text-emerald-600" :
                      event.status === "ongoing" ? "text-blue-600" :
                      event.status === "cancelled" ? "text-red-600" : "text-gray-600"
                    }`}>{event.status}</dd>
                  </div>
                </dl>
              </div>

              {/* Related events */}
              {relatedFiltered.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-xl p-5">
                  <h3 className="font-semibold text-gray-800 mb-3">
                    More {cfg.label} Events
                  </h3>
                  <div className="divide-y divide-gray-100">
                    {relatedFiltered.map(ev => (
                      <RelatedEventCard key={ev.id} event={ev as EventRow} />
                    ))}
                  </div>
                  <Link href={`/events?type=${event.eventType}`} className="mt-3 block text-sm text-center text-teal-600 hover:text-teal-800 font-medium">
                    View all {cfg.label} events →
                  </Link>
                </div>
              )}

              {/* Submit event CTA */}
              <div className="bg-gradient-to-br from-teal-50 to-teal-100 border border-teal-200 rounded-xl p-5 text-center">
                <h3 className="font-semibold text-teal-800 mb-2">Know of an event?</h3>
                <p className="text-sm text-teal-700 mb-3">Help the community by submitting disability-related events.</p>
                <Link href="/events/submit" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 px-4 py-2 rounded-lg transition-colors">
                  Submit an Event
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
