import { SELF_ADVOCACY_CHAPTERS, selfAdvocacyChapterHref } from "./selfAdvocacyLearning";

import { SELF_ADVOCACY_DIRECT_CHAPTER_LABELS } from "./selfAdvocacyEditorialCopy";
export { SELF_ADVOCACY_LANDING_TITLE, SELF_ADVOCACY_LANDING_INTRO, SELF_ADVOCACY_COMMUNICATION_INTRO, SELF_ADVOCACY_DIRECT_CHAPTER_LABELS } from "./selfAdvocacyEditorialCopy";

export function getSelfAdvocacyChapterCopy(id: string) {
  const chapter = SELF_ADVOCACY_CHAPTERS.find(item => item.id === id);
  if (!chapter) return null;
  const copy = SELF_ADVOCACY_DIRECT_CHAPTER_LABELS.find(item => item.number === chapter.number);
  return copy ? { ...copy, id, subtitle: chapter.title, href: selfAdvocacyChapterHref(id) } : null;
}

export const SELF_ADVOCACY_TODAY_CHOICES = [
  { label: "I need time to process the question", description: "Try “Please give me a moment to think” or “Can I type my answer?”", href: selfAdvocacyChapterHref("finding-my-voice") },
  { label: "I need to say no or ask for a break", description: "Write a sentence you can use, such as “I need a break” or “My answer is no.”", href: selfAdvocacyChapterHref("trust-and-boundaries") },
  { label: "I need something to change at work", description: "Name the problem, write down the change you want, and decide who to ask.", href: "/self-advocates/learning#tool-workplace-accommodation" },
  { label: "I want my doctor to talk to me directly", description: "Plan how you’ll communicate and what you want a support person to do.", href: "/self-advocates/learning#tool-medical-communication" },
  { label: "I have a meeting coming up", description: "Make a list of questions and decide how you’ll keep track of the answers.", href: "/self-advocates/learning#tool-meeting-preparation" },
  { label: "I need to decide where to live", description: "List what you need at home and what help you want day to day.", href: "/self-advocates/learning#tool-housing-support" },
] as const;

export const SELF_ADVOCACY_COMMUNICATION_CARD_PROMPTS = [
  "I communicate best by …",
  "It helps me when you …",
  "When I need more time, I might …",
] as const;
