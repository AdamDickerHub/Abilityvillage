import { getAcademyModule, VETERANS_ACADEMY_PATH } from "./veteransAcademy";
export const VETERANS_ACADEMY_TITLE = "VET-AI Academy — Eight Introductory Modules";
export const VETERANS_ACADEMY_DESCRIPTION = "Learn AI basics, safe prompting, civilian career transition, trusted veteran resources, entrepreneurship and accessible technology. Practice a real-world scenario and make a private next-step plan. No account, live AI or accredited certification.";
export function getVeteransAcademyMetadata(path: string) {
  const normalized = path.split("?")[0].replace(/\/$/, "");
  if (normalized === VETERANS_ACADEMY_PATH) return { title: VETERANS_ACADEMY_TITLE, description: VETERANS_ACADEMY_DESCRIPTION, noindex: false };
  if (!normalized.startsWith(`${VETERANS_ACADEMY_PATH}/`)) return undefined;
  const module = getAcademyModule(normalized.slice(VETERANS_ACADEMY_PATH.length + 1));
  if (!module) return { title: "Academy lesson not found", description: "Choose one of the eight introductory Veterans Academy lessons.", noindex: true };
  return { title: `Module ${module.id}: ${module.title} — Veterans Academy`, description: module.summary, noindex: false };
}
