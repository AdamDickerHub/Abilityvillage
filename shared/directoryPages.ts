// Crawlable directory pages: one page per listing, one per profession, and one per
// profession in each US state. Shared by the client routes and the sitemap.

export const US_STATES: ReadonlyArray<readonly [code: string, name: string]> = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"],
  ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"], ["DC", "Washington D.C."], ["FL", "Florida"],
  ["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"], ["IL", "Illinois"], ["IN", "Indiana"],
  ["IA", "Iowa"], ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"],
  ["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"], ["MS", "Mississippi"],
  ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"], ["NH", "New Hampshire"],
  ["NJ", "New Jersey"], ["NM", "New Mexico"], ["NY", "New York"], ["NC", "North Carolina"], ["ND", "North Dakota"],
  ["OH", "Ohio"], ["OK", "Oklahoma"], ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"],
  ["SC", "South Carolina"], ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"],
  ["VT", "Vermont"], ["VA", "Virginia"], ["WA", "Washington"], ["WV", "West Virginia"], ["WI", "Wisconsin"],
  ["WY", "Wyoming"],
];

export function slugify(value: string): string {
  return value
    .normalize("NFKD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
    .slice(0, 80).replace(/-+$/g, "");
}

export const stateSlug = (name: string) => slugify(name.replace(/\./g, ""));
export const STATE_BY_SLUG = new Map(US_STATES.map(([code, name]) => [stateSlug(name), { code, name }]));
export const STATE_NAME_BY_CODE = new Map(US_STATES.map(([code, name]) => [code, name]));

/** Accepts "NY", "New York" or "new-york"; returns the state's code and name. */
export function resolveUsState(value: unknown): { code: string; name: string } | null {
  const raw = String(value ?? "").trim();
  if (!raw) return null;
  const upper = raw.toUpperCase();
  if (STATE_NAME_BY_CODE.has(upper)) return { code: upper, name: STATE_NAME_BY_CODE.get(upper)! };
  return STATE_BY_SLUG.get(stateSlug(raw)) ?? null;
}

export function listingPath(listing: { id: number | string; name?: string | null }): string {
  const slug = slugify(String(listing.name ?? ""));
  return `/directory/listing/${listing.id}${slug ? `-${slug}` : ""}`;
}

/** "/directory/listing/123-some-name" → 123 */
export function listingIdFromParam(param: string | undefined): number | null {
  const match = /^(\d{1,10})(?:-|$)/.exec(param ?? "");
  const id = match ? Number(match[1]) : NaN;
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export type DirectoryPageFilter = {
  type?: "Professional" | "Organization";
  professionalGroup?: "medical" | "support";
  profession?: string;
  category?: string;
};

export type DirectoryBrowsePage = {
  slug: string;
  /** Plural, e.g. "Speech therapists" */
  label: string;
  /** Used in sentences, e.g. "speech-language pathologists" */
  noun: string;
  intro: string;
  filter: DirectoryPageFilter;
};

// Each page is a real filter on the public directory. Pages only reach the sitemap
// when they hold enough listings (see MIN_* below), so thin pages stay out.
export const DIRECTORY_BROWSE_PAGES: ReadonlyArray<DirectoryBrowsePage> = [
  { slug: "speech-therapists", label: "Speech therapists", noun: "speech-language pathologists", filter: { type: "Professional", profession: "Speech-language pathologist" },
    intro: "Speech-language pathologists help with speech, language, feeding and swallowing, stuttering and alternative communication (AAC)." },
  { slug: "occupational-therapy", label: "Occupational therapy", noun: "occupational therapists and assistants", filter: { type: "Professional", category: "Occupational Therapy" },
    intro: "Occupational therapists help with everyday skills such as dressing, handwriting, sensory processing, feeding and using adaptive equipment." },
  { slug: "physical-therapy", label: "Physical therapy", noun: "physical therapists and assistants", filter: { type: "Professional", category: "Physical Therapy" },
    intro: "Physical therapists help with movement, strength, balance, walking and mobility equipment, from early intervention to adult rehab." },
  { slug: "behavior-analysts", label: "Behavior analysts (ABA)", noun: "board-certified behavior analysts", filter: { type: "Professional", profession: "Behavior analyst" },
    intro: "Behavior analysts design applied behavior analysis (ABA) programs for communication, daily living and behavior support." },
  { slug: "psychologists", label: "Psychologists", noun: "psychologists", filter: { type: "Professional", profession: "Psychologist" },
    intro: "Psychologists provide developmental, autism, ADHD and learning evaluations, and therapy for children and adults." },
  { slug: "mental-health", label: "Mental health providers", noun: "mental health providers", filter: { type: "Professional", category: "Mental Health" },
    intro: "Counselors, therapists, psychologists and psychiatric providers experienced with disability, anxiety, trauma and family support." },
  { slug: "counselors", label: "Counselors", noun: "counselors", filter: { type: "Professional", profession: "Counselor" },
    intro: "Licensed counselors offering individual, family and group support for people with disabilities and their caregivers." },
  { slug: "social-workers", label: "Social workers", noun: "social workers", filter: { type: "Professional", profession: "Social Worker" },
    intro: "Social workers help families find services, apply for benefits, plan care and cope with stress." },
  { slug: "dentists", label: "Dentists", noun: "dentists", filter: { type: "Professional", profession: "Dentist" },
    intro: "Dentists who see patients with disabilities, including those who offer extra time, sensory-friendly visits or sedation." },
  { slug: "inclusive-dentistry", label: "Inclusive dentistry", noun: "inclusive dental practices", filter: { type: "Professional", category: "Inclusive Dentistry" },
    intro: "Dental practices that list accommodations for patients with special needs, such as wheelchair access, longer visits or sedation." },
  { slug: "optometrists", label: "Optometrists", noun: "optometrists", filter: { type: "Professional", profession: "Optometrist" },
    intro: "Optometrists for eye exams, low-vision support and vision therapy, including for patients who are non-verbal." },
  { slug: "vision-services", label: "Vision services", noun: "vision and low-vision providers", filter: { type: "Professional", category: "Visual Impairment" },
    intro: "Eye care and low-vision providers for people who are blind or have a visual impairment." },
  { slug: "hearing-services", label: "Hearing services", noun: "hearing and audiology providers", filter: { type: "Professional", category: "Hearing Loss" },
    intro: "Audiology and hearing providers for hearing tests, hearing aids, cochlear implant support and auditory processing." },
  { slug: "nurse-practitioners", label: "Nurse practitioners", noun: "nurse practitioners", filter: { type: "Professional", profession: "Nurse practitioner" },
    intro: "Nurse practitioners providing primary and specialty care for children and adults with disabilities." },
  { slug: "physicians", label: "Physicians", noun: "physicians", filter: { type: "Professional", profession: "Physician" },
    intro: "Doctors who list experience with developmental disabilities, chronic conditions and complex care." },
  { slug: "specialists", label: "Medical specialists", noun: "medical specialists", filter: { type: "Professional", profession: "Specialist" },
    intro: "Medical specialists for conditions that often come with a disability, from neurology to genetics." },
  { slug: "chiropractors", label: "Chiropractors", noun: "chiropractors", filter: { type: "Professional", profession: "Chiropractor" },
    intro: "Chiropractors who list experience working with people with disabilities." },
  { slug: "pharmacists", label: "Pharmacists", noun: "pharmacists", filter: { type: "Professional", profession: "Pharmacist" },
    intro: "Pharmacists who can help with medication questions, packaging and accessible labels." },
  { slug: "advocates-and-helpers", label: "Advocates, coaches & helpers", noun: "advocates, coaches and other non-medical helpers", filter: { type: "Professional", professionalGroup: "support" },
    intro: "Non-medical helpers: special education advocates, attorneys, coaches, tutors, financial planners and support groups." },
  { slug: "organizations", label: "Disability organizations", noun: "disability organizations", filter: { type: "Organization" },
    intro: "Nonprofits, agencies and programs that support people with disabilities and their families." },
];

export const DIRECTORY_BROWSE_BY_SLUG = new Map(DIRECTORY_BROWSE_PAGES.map(page => [page.slug, page]));

/** Minimum public listings before a browse page is listed in the sitemap. */
export const MIN_BROWSE_LISTINGS = 5;
export const MIN_BROWSE_STATE_LISTINGS = 3;

export const browsePath = (slug: string, state?: string | null) => `/directory/${slug}${state ? `/${stateSlug(state)}` : ""}`;

const NAME_KEEP_UPPER = /^[A-Z]$|^(?:[A-Z]{1,2}\.)+(?:-(?:[A-Z]{1,2}\.)+)*$|^(?:MD|DO|DDS|DMD|PHD|PSYD|LCSW|LMSW|LPC|LMHC|LMFT|NP|PA|RN|OT|OTR|OTR\/L|PT|DPT|SLP|CCC|BCBA|ABA|LLC|INC|PC|PLLC|PLLC\.|USA|NY|NYC|II|III|IV)$/;

/** "EDWARD BARRINGTON, D.C." → "Edward Barrington, D.C." (only for names written entirely in capitals). */
export function displayName(name: string): string {
  const trimmed = name.trim();
  if (!/[A-Z]/.test(trimmed) || trimmed !== trimmed.toUpperCase()) return trimmed;
  return trimmed.split(/(\s+)/).map(word => {
    const bare = word.replace(/[,;]+$/, "");
    if (!bare.trim() || NAME_KEEP_UPPER.test(bare) || NAME_KEEP_UPPER.test(bare.replace(/-/g, ""))) return word;
    return word.toLowerCase().replace(/(^|[-'’(])([a-z])/g, (_, lead, letter) => lead + letter.toUpperCase()).replace(/^Mc([a-z])/, (_, letter) => `Mc${letter.toUpperCase()}`);
  }).join("");
}
