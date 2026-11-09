export const VETERANS_ACADEMY_PATH = "/veterans/ai-transition/academy";
export const VETERANS_ACADEMY_PROGRESS_KEY = "abilityvillage-vet-ai-explored-v1";
export const VETERANS_ACADEMY_MODULE_COUNT = 8;
export interface AcademySource { title: string; url: string; scope: string; reviewed: string; note: string }
export interface AcademyCheck { question: string; options: string[]; correctIndex: number; explanation: string }
export interface AcademyModule {
  id: number;
  title: string;
  summary: string;
  outcomes: string[];
  concepts: { heading: string; text: string }[];
  practice: { title: string; instructions: string[]; examplePrompt: string; verification: string[] };
  checks: AcademyCheck[];
  sources: AcademySource[];
  onward: { label: string; href: string }[];
}
export const academyModuleHref = (id: number) => `${VETERANS_ACADEMY_PATH}/${id}`;
