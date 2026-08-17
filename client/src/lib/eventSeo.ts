export type EventSeoInput = {
  title: string;
  description?: string | null;
  typeLabel: string;
  isVirtual: boolean;
  dateDisplay?: string | null;
  organizer?: string | null;
};

const MAX_DESCRIPTION_LENGTH = 160;
const SITE_TITLE_SUFFIX = " | Ability Village";
const MIN_EVENT_FULL_TITLE_LENGTH = 45;
const MAX_EVENT_FULL_TITLE_LENGTH = 60;

export function isAttributionOnlyEventDescription(value?: string | null): boolean {
  const normalized = value?.replace(/\s+/g, " ").trim() ?? "";
  return /^by\s+(?:helpipedia\s*\/\s*)?(?:specialneeds\.help|ability village)$/i.test(normalized);
}

export function getPublicEventDescription(value?: string | null): string {
  if (!value || isAttributionOnlyEventDescription(value)) return "";
  return value.replace(/\s+/g, " ").trim();
}

function truncateAtWordBoundary(value: string): string {
  if (value.length <= MAX_DESCRIPTION_LENGTH) return value;
  const shortened = value.slice(0, MAX_DESCRIPTION_LENGTH - 1);
  const boundary = shortened.lastIndexOf(" ");
  return `${shortened.slice(0, boundary > 0 ? boundary : shortened.length).trimEnd()}…`;
}

export function buildEventMetaDescription({ title, description, typeLabel, isVirtual, dateDisplay, organizer }: EventSeoInput): string {
  const publicDescription = getPublicEventDescription(description);
  const details = `${typeLabel}${isVirtual ? " virtual" : ""} event${dateDisplay ? ` on ${dateDisplay}` : ""}.`;
  const organizerLine = organizer ? ` Hosted by ${organizer}.` : "";
  const fallback = `${title}. ${details} Find current event details and participation information on Ability Village.${organizerLine}`;
  return truncateAtWordBoundary(publicDescription ? `${title}. ${publicDescription} ${details}${organizerLine}` : fallback);
}

function truncateTitleAtWordBoundary(value: string, maxLength: number): string {
  if (value.length <= maxLength) return value;
  const shortened = value.slice(0, maxLength - 1);
  const boundary = shortened.lastIndexOf(" ");
  return `${shortened.slice(0, boundary > 0 ? boundary : shortened.length).trimEnd()}…`;
}

/**
 * Keeps recurring webinar titles distinct while reserving room for the shared
 * Ability Village suffix added by the SEO component. Other event titles retain
 * their normal editorial wording.
 */
export function buildEventMetaTitle(title: string, typeLabel: string): string {
  const isDirectoryWebinar = /ability village directory/i.test(title) && /webinar/i.test(`${title} ${typeLabel}`);
  if (!isDirectoryWebinar) return title;

  const dateMatch = title.match(/\(([^)]+)\)/);
  const date = dateMatch?.[1]?.replace(/,\s*\d{4}/, "").trim();
  const isOrganizationAudience = /organizations?\s*(?:&|and)\s*professionals?/i.test(title);
  const compact = isOrganizationAudience
    ? `Organizations Directory Webinar${date ? ` — ${date}` : ""}`
    : `Free Directory Webinar${date ? ` — ${date}` : ""}`;
  const maximumBaseLength = MAX_EVENT_FULL_TITLE_LENGTH - SITE_TITLE_SUFFIX.length;
  const minimumBaseLength = MIN_EVENT_FULL_TITLE_LENGTH - SITE_TITLE_SUFFIX.length;
  const result = truncateTitleAtWordBoundary(compact, maximumBaseLength);

  // Future unusually short recurring title formats still receive enough
  // descriptive context to clear the lower search-result threshold.
  return result.length >= minimumBaseLength ? result : `Ability Village ${result}`;
}
