export type EventSeoInput = {
  title: string;
  description?: string | null;
  typeLabel: string;
  isVirtual: boolean;
  dateDisplay?: string | null;
  organizer?: string | null;
};

const MAX_DESCRIPTION_LENGTH = 160;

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
