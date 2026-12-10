/**
 * Events Calendar Page — /events
 * Enhancements:
 * - Clickable calendar dates open a modal with full event details for that day
 * - Interactive color legend toggles event-type visibility on the calendar
 * - Search bar above the calendar filters events and updates dots in real-time
 */
import { useState, useMemo } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Calendar, List, Search, ChevronLeft, ChevronRight,
  MapPin, Globe, Ticket, Users, Clock, ExternalLink,
  Plus, Filter, X, Star, Wifi, Building2, ArrowRight
} from "lucide-react";
import SEO from "@/components/SEO";

// ── Types ────────────────────────────────────────────────────────────────────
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
  isFree: boolean;
  priceDisplay: string | null;
  website: string | null;
  registrationUrl: string | null;
  attendeesExpected: string | null;
  status: string;
  featured: boolean;
};

// ── Constants ─────────────────────────────────────────────────────────────────
const TYPE_CONFIG: Record<string, { label: string; color: string; bg: string; dot: string; activeBorder: string }> = {
  all:            { label: "All Events",     color: "text-gray-700",  bg: "bg-gray-100",   dot: "bg-gray-400",    activeBorder: "border-gray-400" },
  conference:     { label: "Conference",     color: "text-blue-700",  bg: "bg-blue-100",   dot: "bg-blue-500",    activeBorder: "border-blue-500" },
  expo:           { label: "Expo",           color: "text-purple-700",bg: "bg-purple-100", dot: "bg-purple-500",  activeBorder: "border-purple-500" },
  workshop:       { label: "Workshop",       color: "text-orange-700",bg: "bg-orange-100", dot: "bg-orange-500",  activeBorder: "border-orange-500" },
  webinar:        { label: "Webinar",        color: "text-amber-700", bg: "bg-amber-100",  dot: "bg-amber-500",   activeBorder: "border-amber-500" },
  support_group:  { label: "Support Group",  color: "text-green-700", bg: "bg-green-100",  dot: "bg-green-500",   activeBorder: "border-green-500" },
  adaptive_sports:{ label: "Adaptive Sports",color: "text-red-700",   bg: "bg-red-100",    dot: "bg-red-500",     activeBorder: "border-red-500" },
  community:      { label: "Community",      color: "text-teal-700",  bg: "bg-teal-100",   dot: "bg-teal-500",    activeBorder: "border-teal-500" },
  virtual:        { label: "Virtual",        color: "text-sky-700",   bg: "bg-sky-100",    dot: "bg-sky-500",     activeBorder: "border-sky-500" },
  hybrid:         { label: "Hybrid",         color: "text-indigo-700",bg: "bg-indigo-100", dot: "bg-indigo-500",  activeBorder: "border-indigo-500" },
  other:          { label: "Other",          color: "text-gray-600",  bg: "bg-gray-100",   dot: "bg-gray-400",    activeBorder: "border-gray-400" },
};

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function getTypeConfig(type: string) {
  return TYPE_CONFIG[type] ?? TYPE_CONFIG.other;
}

function parseDate(dateStr: string): Date | null {
  if (!dateStr || dateStr === "TBA") return null;
  const d = new Date(dateStr + "T00:00:00");
  return isNaN(d.getTime()) ? null : d;
}

function formatShortDate(dateStr: string): string {
  const d = parseDate(dateStr);
  if (!d) return dateStr;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatLongDate(day: number, month: number, year: number): string {
  const d = new Date(year, month, day);
  return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

// ── Calendar Grid ─────────────────────────────────────────────────────────────
function buildCalendarGrid(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const grid: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) grid.push(null);
  for (let d = 1; d <= daysInMonth; d++) grid.push(d);
  while (grid.length % 7 !== 0) grid.push(null);
  return grid;
}

// ── Event Type Badge ──────────────────────────────────────────────────────────
function TypeBadge({ type }: { type: string }) {
  const cfg = getTypeConfig(type);
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>
      {cfg.label}
    </span>
  );
}

// ── Event Card (used in list view & modal) ────────────────────────────────────
function EventCard({ event, compact = false }: { event: EventRow; compact?: boolean }) {
  const isWebinar = event.eventType === "webinar";
  const showRsvp = !isWebinar && (event.registrationUrl || event.website);

  return (
    <div className="group bg-white rounded-xl border border-gray-200 hover:border-teal-300 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 overflow-hidden flex flex-col">
      {/* Color accent bar */}
      <div className={`h-1 w-full ${getTypeConfig(event.eventType).dot}`} />

      <div className={`${compact ? "p-4" : "p-5"} flex flex-col flex-1 gap-3`}>
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <TypeBadge type={event.eventType} />
            {event.isFree && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                <Ticket className="h-3 w-3" /> Free
              </span>
            )}
            {event.isVirtual && !event.isHybrid && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-100 text-sky-700">
                <Wifi className="h-3 w-3" /> Virtual
              </span>
            )}
            {event.isHybrid && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                <Globe className="h-3 w-3" /> Hybrid
              </span>
            )}
            {event.featured && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700">
                <Star className="h-3 w-3" /> Featured
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <Link href={`/events/${event.id}`}>
          <h3 className={`font-bold text-gray-900 group-hover:text-teal-700 transition-colors leading-snug cursor-pointer ${compact ? "line-clamp-2 text-sm" : "line-clamp-2"}`}>
            {event.title}
          </h3>
        </Link>

        {/* Meta */}
        <div className="space-y-1.5 text-sm text-gray-600">
          <div className="flex items-start gap-2">
            <Calendar className="mt-0.5 h-3.5 w-3.5 text-teal-600 shrink-0" aria-hidden="true" />
            <span>{event.dateDisplay || formatShortDate(event.dateStart)}</span>
          </div>
          {/* Some date texts already include the time; don't repeat it. */}
          {event.timeDisplay && !(event.dateDisplay ?? "").includes(event.timeDisplay) && (
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-gray-500 shrink-0" aria-hidden="true" />
              <span>{event.timeDisplay}</span>
            </div>
          )}
          {event.organizer && (
            <div className="flex items-center gap-2">
              <Users className="h-3.5 w-3.5 text-teal-500 shrink-0" />
              <span className="truncate">{event.organizer}</span>
            </div>
          )}
          {(event.location || event.isVirtual) && (
            <div className="flex items-center gap-2">
              {event.isVirtual ? (
                <Globe className="h-3.5 w-3.5 text-teal-500 shrink-0" />
              ) : (
                <MapPin className="h-3.5 w-3.5 text-teal-500 shrink-0" />
              )}
              <span className="truncate">{event.isVirtual ? (event.location || "Virtual") : event.location}</span>
            </div>
          )}
        </div>

        {/* Description */}
        {!compact && event.description && (
          <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{event.description}</p>
        )}

        {/* Actions */}
        <div className="mt-auto pt-3 flex gap-2 border-t border-gray-100">
          <Link href={`/events/${event.id}`} className="flex-1 text-center text-sm font-semibold text-teal-700 hover:text-teal-900 py-1.5 rounded-lg hover:bg-teal-50 transition-colors">
            View Details
          </Link>
          {showRsvp && (
            <a
              href={event.registrationUrl || event.website || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 px-3 py-1.5 rounded-lg transition-colors"
            >
              Register <ExternalLink className="h-3 w-3" />
            </a>
          )}
          {isWebinar && event.website && (
            <a
              href={event.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 px-3 py-1.5 rounded-lg transition-colors"
            >
              Join <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Day Modal ─────────────────────────────────────────────────────────────────
function DayModal({
  open,
  onClose,
  day,
  month,
  year,
  events,
}: {
  open: boolean;
  onClose: () => void;
  day: number | null;
  month: number;
  year: number;
  events: EventRow[];
}) {
  if (!day) return null;
  const dateLabel = formatLongDate(day, month, year);

  return (
    <Dialog open={open} onOpenChange={v => { if (!v) onClose(); }}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-hidden flex flex-col p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-gray-100 shrink-0">
          <DialogTitle className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            {dateLabel}
          </DialogTitle>
          <p className="text-sm text-gray-500 mt-0.5">
            {events.length === 0
              ? "No events scheduled for this day."
              : `${events.length} event${events.length !== 1 ? "s" : ""} scheduled`}
          </p>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {events.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-gray-200 mx-auto mb-3" />
              <p className="text-gray-500 mb-4">No events on this day.</p>
              <Link
                href="/events/submit"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-800"
              >
                Submit an event <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {events.map(ev => (
                <div
                  key={ev.id}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-teal-300 hover:shadow-md transition-all duration-200"
                >
                  {/* Type color bar */}
                  <div className={`h-1.5 w-full ${getTypeConfig(ev.eventType).dot}`} />
                  <div className="p-4">
                    {/* Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      <TypeBadge type={ev.eventType} />
                      {ev.isFree && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                          <Ticket className="h-3 w-3" /> Free
                        </span>
                      )}
                      {ev.isVirtual && !ev.isHybrid && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-100 text-sky-700">
                          <Wifi className="h-3 w-3" /> Virtual
                        </span>
                      )}
                      {ev.isHybrid && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                          <Globe className="h-3 w-3" /> Hybrid
                        </span>
                      )}
                      {ev.featured && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700">
                          <Star className="h-3 w-3" /> Featured
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-gray-900 text-base leading-snug mb-3">{ev.title}</h3>

                    {/* Meta grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                      {ev.timeDisplay && (
                        <div className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 text-teal-500 shrink-0" />
                          <span>{ev.timeDisplay}</span>
                        </div>
                      )}
                      {ev.organizer && (
                        <div className="flex items-center gap-2">
                          <Users className="h-3.5 w-3.5 text-teal-500 shrink-0" />
                          <span className="truncate">{ev.organizer}</span>
                        </div>
                      )}
                      {(ev.location || ev.isVirtual) && (
                        <div className="flex items-center gap-2 sm:col-span-2">
                          {ev.isVirtual ? (
                            <Globe className="h-3.5 w-3.5 text-teal-500 shrink-0" />
                          ) : (
                            <MapPin className="h-3.5 w-3.5 text-teal-500 shrink-0" />
                          )}
                          <span>{ev.isVirtual ? (ev.location || "Online — Virtual Event") : ev.location}</span>
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    {ev.description && (
                      <p className="text-sm text-gray-500 leading-relaxed mb-3 line-clamp-3">{ev.description}</p>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2 pt-3 border-t border-gray-100">
                      <Link
                        href={`/events/${ev.id}`}
                        onClick={onClose}
                        className="flex-1 text-center text-sm font-semibold text-teal-700 hover:text-teal-900 py-2 rounded-lg hover:bg-teal-50 transition-colors border border-teal-200"
                      >
                        Full Details
                      </Link>
                      {ev.eventType !== "webinar" && (ev.registrationUrl || ev.website) && (
                        <a
                          href={ev.registrationUrl || ev.website || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 px-4 py-2 rounded-lg transition-colors"
                        >
                          Register <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {ev.eventType === "webinar" && ev.website && (
                        <a
                          href={ev.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-sm font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 px-4 py-2 rounded-lg transition-colors"
                        >
                          Join Webinar <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {events.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-100 shrink-0 bg-gray-50">
            <Link
              href="/events/submit"
              onClick={onClose}
              className="text-sm text-gray-500 hover:text-teal-700 transition-colors"
            >
              Know of another event on this day? <span className="text-teal-600 font-medium">Submit it →</span>
            </Link>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function EventsCalendar() {
  const today = new Date();
  const [viewMode, setViewMode] = useState<"calendar" | "list">("calendar");
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Top-level search (above calendar)
  const [calendarSearch, setCalendarSearch] = useState("");

  // Sticky filter bar state
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [freeOnly, setFreeOnly] = useState(false);
  const [virtualOnly, setVirtualOnly] = useState(false);

  // Interactive legend: set of hidden types (empty = all visible)
  const [hiddenTypes, setHiddenTypes] = useState<Set<string>>(new Set());

  const toggleHiddenType = (type: string) => {
    setHiddenTypes(prev => {
      const next = new Set(prev);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      return next;
    });
  };

  // Fetch all events
  const { data: allEvents = [], isLoading } = trpc.events.list.useQuery({
    status: "all",
    limit: 500,
    offset: 0,
  });

  // Filter events for list view / day panel (uses sticky bar filters)
  const filteredEvents = useMemo(() => {
    return allEvents.filter(ev => {
      if (typeFilter !== "all" && ev.eventType !== typeFilter) return false;
      if (freeOnly && !ev.isFree) return false;
      if (virtualOnly && !ev.isVirtual && !ev.isHybrid) return false;
      if (search) {
        const q = search.toLowerCase();
        const haystack = [ev.title, ev.organizer, ev.description, ev.location, ev.tags].join(" ").toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [allEvents, typeFilter, freeOnly, virtualOnly, search]);

  // "Upcoming" means today onwards: the page loads past events too, for the calendar.
  const upcomingEvents = useMemo(() => {
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    return filteredEvents
      .filter(ev => ev.dateStart && ev.dateStart !== "TBA" && ev.dateStart.slice(0, 10) >= today)
      .sort((a, b) => a.dateStart!.localeCompare(b.dateStart!));
  }, [filteredEvents]);

  // Calendar events: apply calendar search + hidden types filter
  const calendarEvents = useMemo(() => {
    return allEvents.filter(ev => {
      if (hiddenTypes.has(ev.eventType)) return false;
      if (calendarSearch) {
        const q = calendarSearch.toLowerCase();
        const haystack = [ev.title, ev.organizer, ev.description, ev.location, ev.tags].join(" ").toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [allEvents, hiddenTypes, calendarSearch]);

  // Group calendar events by date
  const eventsByDate = useMemo(() => {
    const map: Record<string, EventRow[]> = {};
    for (const ev of calendarEvents) {
      if (!ev.dateStart || ev.dateStart === "TBA") continue;
      const key = ev.dateStart.slice(0, 10);
      if (!map[key]) map[key] = [];
      map[key].push(ev);
    }
    return map;
  }, [calendarEvents]);

  // Selected day events (for modal)
  const selectedDateStr = selectedDay
    ? `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(selectedDay).padStart(2, "0")}`
    : null;
  const selectedDayEvents = selectedDateStr ? (eventsByDate[selectedDateStr] ?? []) : [];

  // Calendar grid
  const calGrid = buildCalendarGrid(calYear, calMonth);

  // Month navigation
  const prevMonth = () => {
    if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); }
    else setCalMonth(m => m - 1);
    setSelectedDay(null);
  };
  const nextMonth = () => {
    if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); }
    else setCalMonth(m => m + 1);
    setSelectedDay(null);
  };

  // Open modal when a date is clicked
  const handleDayClick = (day: number) => {
    setSelectedDay(day);
    setModalOpen(true);
  };

  // Stats
  const upcomingCount = allEvents.filter(e => e.status === "upcoming").length;
  const freeCount = allEvents.filter(e => e.isFree).length;
  const virtualCount = allEvents.filter(e => e.isVirtual || e.isHybrid).length;
  const typeCount = new Set(allEvents.map(e => e.eventType)).size;

  // How many calendar events are currently visible (after search + hidden types)
  const calendarVisibleCount = calendarEvents.length;
  const isCalendarFiltered = calendarSearch !== "" || hiddenTypes.size > 0;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <SEO title="Events Calendar — Ability Village" description="Browse disability and special needs events on the Ability Village community calendar." url="/events" />
      <Header />

      {/* Day Modal */}
      <DayModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        day={selectedDay}
        month={calMonth}
        year={calYear}
        events={selectedDayEvents}
      />

      <main className="flex-1 pt-[88px]">
        {/* ── Hero ── */}
        <section className="bg-gradient-to-br from-teal-700 via-teal-600 to-teal-800 py-14">
          <div className="container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-1 w-8 rounded-full bg-orange-400" />
                <span className="text-sm font-semibold uppercase tracking-widest text-teal-200">Events & Conferences</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Disability & Special Needs Events
              </h1>
              <p className="text-teal-100 text-lg leading-relaxed mb-8">
                Conferences, webinars, support groups, workshops, expos, and adaptive sports events — all in one place. Discover what's happening near you or online.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { value: upcomingCount + "+", label: "Upcoming Events" },
                  { value: freeCount + "+", label: "Free Events" },
                  { value: virtualCount + "+", label: "Virtual / Hybrid" },
                  { value: typeCount, label: "Event Types" },
                ].map(s => (
                  <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                    <div className="text-2xl font-bold text-white">{s.value}</div>
                    <div className="text-xs text-teal-200 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Sticky Filter Bar ── */}
        <div className="bg-white border-b border-gray-200 shadow-sm md:sticky md:top-[88px] md:z-30">
          <div className="container py-3">
            <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
              {/* Search */}
              <div className="relative w-full flex-1 md:max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search events, organizers, locations..."
                  aria-label="Search events, organizers and locations"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                {search && (
                  <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Type chips */}
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(TYPE_CONFIG).map(([key, cfg]) => (
                  <button
                    key={key}
                    onClick={() => setTypeFilter(key)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                      typeFilter === key
                        ? `${cfg.bg} ${cfg.color} border-transparent`
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {cfg.label}
                  </button>
                ))}
              </div>

              {/* Quick toggles */}
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => setFreeOnly(v => !v)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                    freeOnly ? "bg-emerald-100 text-emerald-700 border-emerald-200" : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  Free Only
                </button>
                <button
                  onClick={() => setVirtualOnly(v => !v)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                    virtualOnly ? "bg-sky-100 text-sky-700 border-sky-200" : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  Virtual / Hybrid
                </button>
              </div>

              {/* View toggle */}
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 shrink-0">
                <button
                  onClick={() => setViewMode("calendar")}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                    viewMode === "calendar" ? "bg-white text-teal-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5" /> Calendar
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                    viewMode === "list" ? "bg-white text-teal-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <List className="h-3.5 w-3.5" /> List
                </button>
              </div>

              {/* Submit event CTA */}
              <Link href="/events/submit" className="shrink-0 flex items-center gap-1.5 text-sm font-semibold text-white bg-orange-700 hover:bg-orange-800 px-4 py-2 rounded-lg transition-colors shadow-sm">
                <Plus aria-hidden="true" focusable="false" className="h-4 w-4" /> Submit Event
              </Link>
            </div>

            {/* Active filter summary */}
            {(search || typeFilter !== "all" || freeOnly || virtualOnly) && (
              <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                <Filter className="h-3.5 w-3.5" />
                <span>{filteredEvents.length} events match your filters</span>
                <button
                  onClick={() => { setSearch(""); setTypeFilter("all"); setFreeOnly(false); setVirtualOnly(false); }}
                  className="text-teal-600 hover:text-teal-800 font-medium"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ── Main Content ── */}
        <div className="container py-8">
          {isLoading ? (
            <div className="flex items-center justify-center py-24">
              <div className="animate-spin h-8 w-8 border-4 border-teal-500 border-t-transparent rounded-full" />
            </div>
          ) : viewMode === "calendar" ? (
            <div className="space-y-4">
              {/* ── Calendar Search Bar (above calendar) ── */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4">
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Filter calendar events by name, organizer, or location..."
                      value={calendarSearch}
                      onChange={e => setCalendarSearch(e.target.value)}
                      className="w-full pl-9 pr-10 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50 focus:bg-white transition-colors"
                    />
                    {calendarSearch && (
                      <button
                        onClick={() => setCalendarSearch("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  {isCalendarFiltered && (
                    <div className="flex items-center gap-2 text-sm text-gray-500 shrink-0">
                      <Filter className="h-3.5 w-3.5" />
                      <span className="font-medium text-teal-700">{calendarVisibleCount}</span>
                      <span>events shown on calendar</span>
                      {hiddenTypes.size > 0 && (
                        <button
                          onClick={() => { setCalendarSearch(""); setHiddenTypes(new Set()); }}
                          className="text-xs text-teal-600 hover:text-teal-800 font-medium ml-1"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* ── Calendar + Day Panel ── */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Calendar */}
                <div className="xl:col-span-2">
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                    {/* Month header */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                      <button
                        onClick={prevMonth}
                        aria-label="Previous calendar month"
                        className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
                      >
                        <ChevronLeft aria-hidden="true" focusable="false" className="h-5 w-5" />
                      </button>
                      <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {MONTHS[calMonth]} {calYear}
                      </h2>
                      <button
                        onClick={nextMonth}
                        aria-label="Next calendar month"
                        className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
                      >
                        <ChevronRight aria-hidden="true" focusable="false" className="h-5 w-5" />
                      </button>
                    </div>

                    {/* Day of week headers */}
                    <div className="grid grid-cols-7 border-b border-gray-100">
                      {DAYS_OF_WEEK.map(d => (
                        <div key={d} className="py-2 text-center text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          {d}
                        </div>
                      ))}
                    </div>

                    {/* Calendar grid */}
                    <div className="grid grid-cols-7">
                      {calGrid.map((day, idx) => {
                        if (day === null) {
                          return <div key={`empty-${idx}`} className="min-h-[90px] bg-gray-50/50 border-b border-r border-gray-100" />;
                        }
                        const dateKey = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                        const dayEvents = eventsByDate[dateKey] ?? [];
                        const isToday = day === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();
                        const hasEvents = dayEvents.length > 0;

                        return (
                          <div
                            key={day}
                            onClick={() => handleDayClick(day)}
                            className={`min-h-[90px] p-2 border-b border-r border-gray-100 cursor-pointer transition-all group ${
                              hasEvents
                                ? "bg-white hover:bg-teal-50/40 hover:border-teal-200"
                                : "bg-white hover:bg-gray-50/50"
                            }`}
                            title={hasEvents ? `${dayEvents.length} event${dayEvents.length !== 1 ? "s" : ""} — click to view` : "No events — click to see"}
                          >
                            <div className={`w-7 h-7 flex items-center justify-center rounded-full text-sm font-semibold transition-all ${
                              isToday
                                ? "bg-teal-600 text-white"
                                : hasEvents
                                  ? "text-gray-900 font-bold group-hover:bg-teal-100 group-hover:text-teal-800"
                                  : "text-gray-400 group-hover:text-gray-600"
                            }`}>
                              {day}
                            </div>
                            {/* Event dots — one per unique event type */}
                            {dayEvents.length > 0 && (
                              <div className="flex flex-wrap gap-0.5 mt-1.5">
                                {Array.from(new Set(dayEvents.map(ev => ev.eventType))).slice(0, 4).map((type, i) => (
                                  <div
                                    key={i}
                                    title={`${getTypeConfig(type).label} (${dayEvents.filter(e => e.eventType === type).length})`}
                                    className={`h-3 w-3 rounded-full flex-shrink-0 ${getTypeConfig(type).dot}`}
                                  />
                                ))}
                                {dayEvents.length > 1 && (
                                  <span className="text-[9px] leading-3 text-gray-500 font-bold self-center ml-0.5">{dayEvents.length}</span>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* ── Interactive Legend ── */}
                  <div className="mt-4 bg-white rounded-xl border border-gray-200 p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold text-gray-700">Event Types</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">Click to toggle visibility on calendar</span>
                        {hiddenTypes.size > 0 && (
                          <button
                            onClick={() => setHiddenTypes(new Set())}
                            className="text-xs text-teal-600 hover:text-teal-800 font-medium"
                          >
                            Show all
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(TYPE_CONFIG).filter(([k]) => k !== "all").map(([key, cfg]) => {
                        const isHidden = hiddenTypes.has(key);
                        return (
                          <button
                            key={key}
                            onClick={() => toggleHiddenType(key)}
                            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border-2 transition-all duration-150 ${
                              isHidden
                                ? "bg-gray-100 text-gray-400 border-gray-200 opacity-60 line-through"
                                : `${cfg.bg} ${cfg.color} ${cfg.activeBorder}`
                            }`}
                            title={isHidden ? `Show ${cfg.label} events` : `Hide ${cfg.label} events`}
                          >
                            <div className={`h-2.5 w-2.5 rounded-full flex-shrink-0 ${isHidden ? "bg-gray-300" : cfg.dot}`} />
                            {cfg.label}
                          </button>
                        );
                      })}
                    </div>
                    {hiddenTypes.size > 0 && (
                      <p className="text-xs text-gray-400 mt-2">
                        {hiddenTypes.size} type{hiddenTypes.size !== 1 ? "s" : ""} hidden from calendar
                      </p>
                    )}
                  </div>
                </div>

                {/* Day panel / upcoming events */}
                <div className="xl:col-span-1">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                      All Upcoming Events
                    </h3>
                    <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                      {upcomingEvents.slice(0, 20).map(ev => (
                        <EventCard key={ev.id} event={ev} compact />
                      ))}
                      {upcomingEvents.length > 20 && (
                        <p className="text-sm text-center text-gray-500 py-2">
                          Showing 20 of {upcomingEvents.length} upcoming events.{" "}
                          <button onClick={() => setViewMode("list")} className="text-teal-700 hover:underline">View all →</button>
                        </p>
                      )}
                      {filteredEvents.length === 0 && (
                        <div className="text-center py-8 text-gray-400">
                          <Calendar className="h-8 w-8 mx-auto mb-2 opacity-50" />
                          <p className="text-sm">No events match your filters.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* List View */
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  {filteredEvents.length} Event{filteredEvents.length !== 1 ? "s" : ""}
                  {typeFilter !== "all" && ` — ${getTypeConfig(typeFilter).label}`}
                </h2>
              </div>
              {filteredEvents.length === 0 ? (
                <div className="text-center py-24">
                  <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">No events found</h3>
                  <p className="text-gray-500 mb-6">Try adjusting your filters or search terms.</p>
                  <button
                    onClick={() => { setSearch(""); setTypeFilter("all"); setFreeOnly(false); setVirtualOnly(false); }}
                    className="text-teal-600 hover:text-teal-800 font-medium"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredEvents.map(ev => (
                    <EventCard key={ev.id} event={ev} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── Submit CTA Banner ── */}
        <section className="bg-gradient-to-r from-teal-700 to-teal-800 py-12 mt-8">
          <div className="container text-center">
            <Building2 className="h-10 w-10 text-teal-300 mx-auto mb-3" />
            <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Know of an Event We're Missing?
            </h2>
            <p className="text-teal-200 mb-6 max-w-xl mx-auto">
              Submit a conference, workshop, support group, or any disability-related event and we'll add it to the calendar for the community.
            </p>
            <Link href="/events/submit" className="inline-flex items-center gap-2 bg-orange-700 hover:bg-orange-800 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-lg">
              <Plus aria-hidden="true" focusable="false" className="h-5 w-5" /> Submit an Event
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
