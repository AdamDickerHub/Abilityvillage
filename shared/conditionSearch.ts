/**
 * Canonical directory-search terms for common condition names and abbreviations.
 * These terms are used only to broaden a condition-selected directory search;
 * they never replace the public condition-page name shown to a visitor.
 */
export type ConditionSearchProfile = {
  canonicalName: string;
  terms: string[];
};

const CONDITION_SEARCH_PROFILES: ConditionSearchProfile[] = [
  {
    canonicalName: "Autism Spectrum Disorder (ASD)",
    terms: ["Autism Spectrum Disorder", "autism", "ASD", "autistic"],
  },
  {
    canonicalName: "ADHD / ADD",
    terms: ["ADHD", "ADD", "attention deficit", "attention-deficit hyperactivity"],
  },
  {
    canonicalName: "Down Syndrome",
    terms: ["Down Syndrome", "Trisomy 21"],
  },
  {
    canonicalName: "Cerebral Palsy",
    terms: ["Cerebral Palsy"],
  },
  {
    canonicalName: "Epilepsy",
    terms: ["Epilepsy", "seizure disorder"],
  },
  {
    canonicalName: "Dyslexia",
    terms: ["Dyslexia", "reading disability", "specific learning disorder in reading"],
  },
  {
    canonicalName: "Fetal Alcohol Spectrum Disorder",
    terms: ["Fetal Alcohol Spectrum Disorder", "FASD", "fetal alcohol"],
  },
  {
    canonicalName: "PTSD (Post-Traumatic Stress Disorder)",
    terms: ["PTSD", "post-traumatic stress", "post traumatic stress"],
  },
  {
    canonicalName: "Hearing Loss",
    terms: ["Hearing Loss", "hard of hearing", "deafness"],
  },
  {
    canonicalName: "Intellectual Disability",
    terms: ["Intellectual Disability", "intellectual and developmental disability", "IDD"],
  },
];

function normalizeConditionName(value: string): string {
  return value.toLocaleLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/**
 * Returns a stable, deduplicated list of canonical and common terms for a
 * condition. Unknown names safely remain a one-term exact condition search.
 */
export function getConditionSearchTerms(conditionName: string): string[] {
  const normalizedInput = normalizeConditionName(conditionName);
  if (!normalizedInput) return [];

  const profile = CONDITION_SEARCH_PROFILES.find(entry =>
    [entry.canonicalName, ...entry.terms]
      .map(normalizeConditionName)
      .includes(normalizedInput)
  );

  return Array.from(new Set([conditionName, ...(profile?.terms ?? [])]));
}
