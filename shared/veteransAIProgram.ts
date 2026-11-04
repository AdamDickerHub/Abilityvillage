// Public editorial pathways. Tools are deterministic and never send or persist answers.
export const VETERAN_AI_PROGRAM_PATH = "/veterans/ai-transition";
export type ProgramAreaId =
  | "learn-ai"
  | "career"
  | "business"
  | "resources"
  | "tools"
  | "mentorship";
export type AIExperience = "new" | "tried" | "comfortable";
export interface ProgramSource {
  title: string;
  url: string;
  scope: string;
  checkedAt: string;
  note: string;
}
export interface VeteranAIProgramArea {
  id: ProgramAreaId;
  title: string;
  kicker: string;
  summary: string;
  steps: string[];
  internalHref: string;
  internalLabel: string;
  sources: ProgramSource[];
  samplePrompt?: { prompt: string; why: string };
}
const reviewed = "2026-11-04";
export const VETERAN_AI_AREAS: VeteranAIProgramArea[] = [
  {
    id: "learn-ai",
    title: "Learn AI",
    kicker: "Start with one safe practice task",
    summary:
      "Learn what an AI tool can help draft, what it can get wrong, and how to stay in control. No technical background is needed for these starter exercises.",
    steps: [
      "Choose a low-stakes task: explain a general term, make a practice checklist, or rewrite a fictional paragraph. Do not upload your DD-214, medical records, passwords, or employer-confidential material.",
      "Give the tool a goal, harmless context, and an output format. For example: ‘Explain what a civilian résumé is in five short bullets. Use plain language.’ Ask for shorter steps if needed.",
      "Check every factual claim against a primary source. AI can produce plausible mistakes, including invented links. Edit the draft yourself; stop and seek qualified help for benefits, health, legal, or financial decisions.",
    ],
    samplePrompt: {
      prompt:
        "Explain what a civilian résumé is in five short bullets. Use plain language and do not invent work history.",
      why: "A bounded practice task asks for a format and avoids private information. This is an example to review, not a live AI-generated answer.",
    },
    internalHref: "/veterans/civilian-transition",
    internalLabel: "Explore the transition learning guides",
    sources: [
      {
        title: "NIST AI Risk Management Framework",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
        scope: "U.S. guidance; general AI risk management",
        checkedAt: reviewed,
        note: "Risk-management background, not a beginner course or a certification. The practice exercise above is Ability Village editorial content.",
      },
    ],
  },
  {
    id: "career",
    title: "Career & Résumé",
    kicker: "Translate experience without losing your voice",
    summary:
      "Turn your own military experience into civilian language, choose a role to explore, and prepare questions for real career support.",
    steps: [
      "Choose one civilian role and read an actual job description. List three relevant skills from your own experience without sharing classified, operational, or identifying details.",
      "Draft one accomplishment in plain language: what you did, how you did it, and a result you can honestly support. AI may help rewrite it, but must not invent experience or qualifications.",
      "Review the draft with a career adviser or trusted person. Use the existing employment and civilian-transition guides to find an official next door; no job or benefit is guaranteed.",
    ],
    samplePrompt: {
      prompt:
        "Rewrite this fictional example as one civilian résumé bullet: ‘Organized a practice team schedule and kept tasks on track.’ Do not add numbers or qualifications.",
      why: "Fictional, non-sensitive material lets you try rewriting before using a real record. You remain responsible for accuracy.",
    },
    internalHref: "/veterans/civilian-transition",
    internalLabel: "Open the civilian transition library",
    sources: [
      {
        title:
          "U.S. Department of Labor — Veterans’ Employment and Training Service",
        url: "https://www.dol.gov/agencies/vets",
        scope: "United States",
        checkedAt: reviewed,
        note: "Official employment and training starting point. Check each program's current eligibility and availability directly.",
      },
    ],
  },
  {
    id: "business",
    title: "Start a Business",
    kicker: "Test an idea before making a commitment",
    summary:
      "Clarify a customer problem, build a small first test, and find veteran business counseling before spending or applying for financing.",
    steps: [
      "Describe the problem you want to solve, the customer who has it, and one service or product you could test. Keep the first experiment small and affordable.",
      "Write down likely costs, assumptions to verify, and questions about registration, licensing, insurance, and taxes. AI can organize questions, not decide legal compliance or guarantee funding.",
      "Use SBA’s veteran business page to find training and a Veterans Business Outreach Center. Confirm eligibility, cost, dates, and local requirements with the actual program before committing.",
    ],
    samplePrompt: {
      prompt:
        "Create five questions to test a fictional neighborhood repair-service idea. Do not estimate income or promise funding.",
      why: "Use AI to organize a test, not to substitute for customer research or professional advice.",
    },
    internalHref: "/veterans/employment",
    internalLabel: "Open employment and business support",
    sources: [
      {
        title: "SBA — Veteran-owned businesses",
        url: "https://www.sba.gov/business-guide/grow-your-business/veteran-owned-businesses",
        scope: "United States; program-specific eligibility",
        checkedAt: reviewed,
        note: "Official information on veteran entrepreneurship training and VBOC counseling. This is not a funding award or an Ability Village partnership.",
      },
    ],
  },
  {
    id: "resources",
    title: "Veteran Resources",
    kicker: "Know the source behind the recommendation",
    summary:
      "Start with official benefits and local-office pathways. A dated source check is not a blanket endorsement or an eligibility decision.",
    steps: [
      "Name the question you need answered, then choose the official agency for your country and state. Do not combine U.S. and Canadian benefits rules.",
      "Check the original source for service area, cost, eligibility, contact details, and dates. Confirm important requirements with the agency; a link or AI answer alone is not proof.",
      "For U.S. claims or decision reviews, use VA’s accredited-representative guidance. Report a broken or inaccurate Ability Village resource through the existing resource-concern page.",
    ],
    internalHref: "/veterans/state-benefits",
    internalLabel: "Find U.S. state and local Veterans help",
    sources: [
      {
        title: "VA — Get help from an accredited representative or VSO",
        url: "https://www.va.gov/get-help-from-accredited-representative/",
        scope: "United States; VA benefits representation",
        checkedAt: reviewed,
        note: "VA states accredited VSO claims services are free; attorneys and claims agents may charge fees. Confirm availability and representation directly.",
      },
    ],
  },
  {
    id: "tools",
    title: "Accessible Tools",
    kicker: "Choose support for the task, not a diagnosis",
    summary:
      "Explore reading, communication, mobility, and organization tools with existing Ability Village technology guidance and official rehabilitation sources.",
    steps: [
      "Identify one barrier: reading long text, typing, remembering a sequence, hearing a video, or using a pointer. You do not need to share a diagnosis to describe a task.",
      "Try available device settings such as zoom, captions, text-to-speech, or voice input. Check privacy, cost, keyboard support, and whether a trial works for you before choosing a product.",
      "Use the technology hub to prepare a shortlist. For an individualized clinical device or VA coverage question, speak with your care team; this page does not prescribe equipment or determine payment eligibility.",
    ],
    internalHref: "/technology",
    internalLabel: "Explore the Assistive Technology Resource Hub",
    sources: [
      {
        title: "VA — Rehabilitation and Prosthetic Services",
        url: "https://www.prosthetics.va.gov/",
        scope: "United States; VA clinical programs",
        checkedAt: reviewed,
        note: "Official rehabilitation and sensory-aid program information. Device recommendations, assessment, and eligibility belong with the relevant care team.",
      },
    ],
  },
  {
    id: "mentorship",
    title: "Peer Mentorship",
    kicker: "Bring a question to a real person",
    summary:
      "Prepare for a human conversation and explore an external mentoring program. Ability Village mentor matching is not live.",
    steps: [
      "Choose one goal and write two questions a mentor could help with. Decide what information you want to keep private and what support format works for you.",
      "Review the external program’s eligibility, mentor process, time commitment, privacy terms, and current availability. Do not assume a mentor is assigned or an appointment is booked from this page.",
      "Use ACP’s own site for its career-mentoring programs or SBA’s veteran page for business counseling. These are external resources, not Ability Village partners or a live peer-matching service.",
    ],
    internalHref: "/veterans/employment",
    internalLabel: "Explore existing employment support",
    sources: [
      {
        title: "American Corporate Partners — Mentoring programs",
        url: "https://www.acp-usa.org/",
        scope:
          "United States; transitioning service members, Veterans, and active-duty spouses",
        checkedAt: reviewed,
        note: "ACP describes free career mentoring. Confirm exact eligibility and availability on its own site. ACP mentors are not necessarily peers or Ability Village volunteers.",
      },
    ],
  },
];
const supportSuggestions: Record<string, string> = {
  "Short written steps":
    "Ask for one step at a time and use a short written checklist.",
  "Visual examples":
    "Ask a trainer or adviser for a worked visual example before trying the task yourself.",
  "Read-aloud support":
    "Try your device’s text-to-speech and ask for text alternatives; check the actual tool’s privacy settings.",
  "Extra time and breaks":
    "Break the task into small sessions and decide your own stopping point.",
};
export function getStartingPlan(
  goal: ProgramAreaId,
  experience: AIExperience,
  preferences: string[]
) {
  const area =
    VETERAN_AI_AREAS.find(entry => entry.id === goal) ?? VETERAN_AI_AREAS[0];
  const areaIds: ProgramAreaId[] = [area.id];
  if (experience === "new" && area.id !== "learn-ai") areaIds.push("learn-ai");
  const intro = `You chose ${area.title}. ${experience === "new" ? "Start with a safe example before using AI for this goal." : experience === "tried" ? "Practice one bounded task and check the result before relying on it." : "Use your existing AI experience, but keep source checks and human review in the process."} This is a rule-based starting suggestion, not an assessment.`;
  return {
    areaIds,
    intro,
    steps: area.steps.slice(0, 3),
    preferences: Array.from(new Set(preferences))
      .filter(value =>
        Object.prototype.hasOwnProperty.call(supportSuggestions, value)
      )
      .map(value => supportSuggestions[value]),
  };
}
export function navigateDemo(question: string): {
  kind: "matched" | "unmatched" | "sensitive" | "urgent";
  message: string;
  areaIds: ProgramAreaId[];
} {
  const q = question.trim().slice(0, 500).toLowerCase();
  // Urgent questions never receive career/business sample advice first.
  if (
    /\b(suicid\w*|kill myself|hurt myself|end my life|immediate danger|hurt someone|can't stay safe|cannot stay safe)\b/.test(
      q
    )
  ) {
    return {
      kind: "urgent",
      message:
        "This demonstration is not crisis support. In the U.S., call 988 and press 1, or text 838255 for the Veterans Crisis Line. For immediate danger, contact local emergency services. Outside the U.S., use country-specific crisis resources.",
      areaIds: [],
    };
  }
  if (
    /\b\d{3}[- ]\d{2}[- ]\d{4}\b|\b(?:ssn|social security number|password|medical record|dd-?214)\s*(?:is|:|=)|[\w.+-]+@[\w.-]+\.[a-z]{2,}/.test(
      q
    )
  ) {
    return {
      kind: "sensitive",
      message:
        "Please remove identifying details and use a general or fictional question. This demo does not need records, passwords, or contact information. Clear the field to remove your example from this tool.",
      areaIds: [],
    };
  }
  const patterns: [ProgramAreaId, RegExp][] = [
    ["learn-ai", /\b(ai|learn|beginner|prompt\w*|artificial intelligence)\b/],
    [
      "career",
      /\b(job\w*|career\w*|r[eé]sum[eé]\w*|interview\w*|employment|civilian|work)\b/,
    ],
    [
      "business",
      /\b(business\w*|entrepreneur\w*|startup|start-up|funding|finance|customer\w*)\b/,
    ],
    ["resources", /\b(benefit\w*|va|claim\w*|resource\w*|housing|state)\b/],
    [
      "tools",
      /\b(accessib\w*|tool\w*|assistive|caption\w*|screen reader|read.aloud|voice input|typing)\b/,
    ],
    ["mentorship", /\b(mentor\w*|peer\w*|human|network\w*|coach\w*)\b/],
  ];
  const areaIds = patterns
    .filter(([, pattern]) => pattern.test(q))
    .map(([id]) => id);
  if (!areaIds.length)
    return {
      kind: "unmatched",
      message:
        "This scripted demo could not match a program area. Try a general question about learning AI, a job, a business, benefits resources, accessible tools, or mentorship—or use Find my starting point. No live AI answer has been generated.",
      areaIds: [],
    };
  return {
    kind: "matched",
    message: `This scripted demonstration matched ${areaIds.map(id => VETERAN_AI_AREAS.find(area => area.id === id)!.title).join(" and ")}. Start with the steps below and check the linked original sources. This is not a live AI answer, an eligibility decision, a referral, or an appointment.`,
    areaIds,
  };
}
