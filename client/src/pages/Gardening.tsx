import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Flower2,
  Leaf,
  PlayCircle,
  Sprout,
  Sun,
  Users,
  Video,
  Wind,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { HUB_ARCHITECTURE_BY_ID } from "@shared/hubArchitecture";
import { hubWebsiteContent } from "@shared/hubWebsiteContent";
import HubBadge from "@/components/HubBadge";

const PATRICE_IMAGE = "/manus-storage/patrice_b89ac5c3.jpg";
const GARDENS4US_URL = "https://www.gardens4us.net/";
const GARDENING_GRANDMA_URL = "https://thegardeninggrandma.com";
const CLIMATE_SEASON_VIDEO_URL =
  "https://drive.google.com/file/d/1GT2ThOc_Ol06eT6HxId29TW4y3X_f5e9/view?usp=sharing";
const POP_UP_CHECKLIST_VIDEO_URL =
  "https://drive.google.com/file/d/16xckcdfg6q837NrIuf3HNM_pT5NPaq67/view?usp=sharing";
const CHECKLIST_STORAGE_KEY = "ability-village.gardening.pop-up-checklist.v1";

const checklistItems = [
  {
    id: "space",
    label: "Choose one small growing space I can reach and enjoy.",
    detail:
      "A windowsill, countertop, patio container, balcony, raised bed, or shared garden all count.",
  },
  {
    id: "light",
    label: "Notice the light and weather where I want to grow.",
    detail:
      "A quick observation helps you choose a spot and a plant that fit the season.",
  },
  {
    id: "plant",
    label: "Pick one or two things I am excited to grow.",
    detail:
      "Herbs, sprouts, flowers, or one vegetable are a strong first step.",
  },
  {
    id: "supplies",
    label:
      "Gather the basics: a container, growing medium, seeds or a starter plant, and water.",
    detail:
      "Ask for help with any part that is heavy, hard to reach, or unfamiliar.",
  },
  {
    id: "routine",
    label: "Choose a simple care rhythm and a reminder that works for me.",
    detail:
      "A picture cue, calendar note, shared task, or weekly check-in can help.",
  },
  {
    id: "celebrate",
    label: "Plan to notice progress and celebrate each small success.",
    detail: "A new leaf, first sprout, shared photo, or harvest all count.",
  },
] as const;

const startPaths = [
  {
    icon: Sprout,
    title: "A little space",
    detail:
      "Try sprouts, herbs, or a small container where you can see it every day.",
    accent: "text-teal-800",
    background: "bg-teal-50",
  },
  {
    icon: Sun,
    title: "A patio or porch",
    detail:
      "Choose one container or grow bag, a comfortable place to sit or stand, and a simple watering plan.",
    accent: "text-amber-800",
    background: "bg-amber-50",
  },
  {
    icon: Users,
    title: "A shared garden",
    detail:
      "Create a small role for each person—choosing seeds, watering, noticing, harvesting, or sharing food.",
    accent: "text-emerald-800",
    background: "bg-emerald-50",
  },
] as const;

const accessIdeas = [
  {
    title: "Make it easier to reach",
    detail:
      "Use a container, raised bed, stool, or placement that lets you work at a comfortable height.",
  },
  {
    title: "Make the steps visible",
    detail:
      "Use picture cues, a short checklist, labels, or one step at a time when that helps.",
  },
  {
    title: "Make it a sensory fit",
    detail:
      "Choose a quieter time, gloves, familiar tools, or a role that matches your sensory preferences.",
  },
  {
    title: "Make it shared",
    detail:
      "Invite a family member, friend, support person, classmate, or neighbor to take on parts of the process together.",
  },
] as const;

function GardeningChecklist() {
  const [checked, setChecked] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(CHECKLIST_STORAGE_KEY) ?? "[]"
      );
      if (Array.isArray(saved)) {
        setChecked(
          saved.filter(
            (id): id is string =>
              typeof id === "string" &&
              checklistItems.some(item => item.id === id)
          )
        );
      }
    } catch {
      // The checklist remains usable when browser storage is unavailable.
    }
  }, []);

  const completeCount = checked.length;
  const progress = useMemo(
    () => Math.round((completeCount / checklistItems.length) * 100),
    [completeCount]
  );
  const toggle = (id: string) => {
    setChecked(current => {
      const next = current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id];
      try {
        localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Browser storage is optional.
      }
      return next;
    });
  };
  const reset = () => {
    setChecked([]);
    try {
      localStorage.removeItem(CHECKLIST_STORAGE_KEY);
    } catch {
      // Browser storage is optional.
    }
  };

  return (
    <section
      id="pop-up-garden-checklist"
      tabIndex={-1}
      aria-labelledby="pop-up-garden-checklist-title"
      className="scroll-mt-28 border-y border-emerald-100 bg-[linear-gradient(135deg,oklch(0.975_0.025_145),oklch(0.99_0.015_95))] py-16 sm:py-20"
    >
      <div className="container max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
              <Leaf className="h-4 w-4" />
              Take a first step
            </p>
            <h2
              id="pop-up-garden-checklist-title"
              className="mt-3 font-serif text-3xl font-bold leading-tight text-slate-950 sm:text-4xl"
            >
              Your Pop-Up Garden Checklist
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-700">
              Start small, make it yours, and let the checklist adapt to the
              energy, space, and support you have today. This progress is saved
              only on this device.
            </p>
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-white/85 p-5 shadow-sm">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-950">
                    {completeCount} of {checklistItems.length} steps complete
                  </p>
                  <p className="mt-1 text-sm text-slate-600" aria-live="polite">
                    {completeCount === checklistItems.length
                      ? "Your first garden plan is ready to try."
                      : "Every small step counts."}
                  </p>
                </div>
                <span className="text-2xl font-extrabold text-emerald-800">
                  {progress}%
                </span>
              </div>
              <div
                className="mt-3 h-3 overflow-hidden rounded-full bg-emerald-100"
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full bg-emerald-600 transition-[width] duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <button
                type="button"
                onClick={reset}
                className="mt-4 text-sm font-bold text-emerald-800 underline underline-offset-4 hover:text-emerald-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                Clear my checklist
              </button>
            </div>
          </div>
          <div className="rounded-3xl border border-emerald-200 bg-white p-3 shadow-sm sm:p-4">
            <ul className="space-y-2" aria-label="Pop-Up Garden Checklist">
              {checklistItems.map((item, index) => {
                const isChecked = checked.includes(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-pressed={isChecked}
                      onClick={() => toggle(item.id)}
                      className={`flex w-full items-start gap-3 rounded-2xl p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-700/25 ${isChecked ? "bg-emerald-50" : "hover:bg-slate-50"}`}
                    >
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${isChecked ? "border-emerald-700 bg-emerald-700 text-white" : "border-slate-300 bg-white text-slate-500"}`}
                      >
                        {isChecked ? (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <span className="text-xs font-extrabold">
                            {index + 1}
                          </span>
                        )}
                      </span>
                      <span>
                        <span
                          className={`block text-base font-bold ${isChecked ? "text-emerald-950" : "text-slate-950"}`}
                        >
                          {item.label}
                        </span>
                        <span className="mt-1 block text-sm leading-6 text-slate-600">
                          {item.detail}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Preserve native fragment scrolling and focus when a shared masthead Link is used. */
function navigateGardenSection(event: MouseEvent<HTMLDivElement>) {
  if (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey
  )
    return;
  const anchor = (event.target as Element).closest<HTMLAnchorElement>(
    "a[href]"
  );
  if (!anchor || anchor.target === "_blank") return;
  const destination = new URL(anchor.href, window.location.href);
  if (
    destination.origin !== window.location.origin ||
    destination.pathname !== window.location.pathname ||
    !destination.hash
  )
    return;
  const target = document.getElementById(destination.hash.slice(1));
  if (!target) return;
  event.preventDefault();
  window.location.hash = destination.hash;
  target.scrollIntoView({ block: "start" });
  target.focus({ preventScroll: true });
}

export default function Gardening() {
  const website = hubWebsiteContent.gardening;
  const relatedHubs =
    HUB_ARCHITECTURE_BY_ID.get("gardening")
      ?.relatedHubIds.map(id => HUB_ARCHITECTURE_BY_ID.get(id))
      .filter(hub => hub !== undefined) ?? [];
  return (
    <div
      className="min-h-screen bg-[#fcfdf8]"
      onClickCapture={navigateGardenSection}
    >
      <SEO
        title={website.seoTitle}
        description="Start a small, accessible garden, then connect with the Gardens4Us Community Hub: a collaborative place for gardeners, supporters, creators, and practical learning."
        url="/gardening"
        keywords="accessible gardening, Gardens4Us Community Hub, gardening for disabilities, family gardening, gardening collaborative, community gardening"
        image={PATRICE_IMAGE}
        imageAlt="Patrice, The Gardening Grandma and Gardens4Us contributor, in a garden"
        imageWidth={936}
        imageHeight={781}
      />
      <Header hubWebsiteKey="gardening" />
      <main className="pt-[88px]">
        <section
          data-testid="hub-image-header"
          className="relative overflow-hidden border-b border-emerald-900/20 bg-[#173b2a] text-white"
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 12% 24%, #d5a95f 0 1px, transparent 1.5px), radial-gradient(circle at 88% 78%, #b7df8a 0 1px, transparent 1.5px)",
              backgroundSize: "32px 32px, 26px 26px",
            }}
          />
          <div className="container relative grid gap-10 py-14 sm:py-18 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
            <div>
              <HubBadge
                hubId="gardening"
                className="mb-5 w-24"
                loading="eager"
              />
              <p className="inline-flex items-center gap-2 rounded-full border border-amber-200/35 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-amber-100">
                <Sprout className="h-4 w-4" />
                Gardening for every ability
              </p>
              <h1 className="mt-5 max-w-3xl font-serif text-4xl font-bold leading-[1.05] sm:text-5xl">
                Gardening
              </h1>
              <p className="mt-4 max-w-3xl font-serif text-2xl font-bold leading-tight text-amber-100 sm:text-3xl">
                Grow something that feels possible—then grow with community.
              </p>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
                Begin with the space, energy, and support you have today. When
                you are ready for more connection, learning, and action,
                continue with the Gardens4Us Community Hub.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={GARDENS4US_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Visit Gardens4Us Community Hub{" "}
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href="#pop-up-garden-checklist"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Start a small garden <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <figure className="min-w-0 rounded-3xl border border-white/25 bg-white/10 p-5 sm:p-8">
              <div className="flex justify-center">
                <HubOllieImage asset={getHubOllie("gardening")!} />
              </div>
              <figcaption className="mt-4 text-base leading-7 text-white/90">
                Ollie the Otter · Ability Village’s mascot in Gardening.
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          aria-labelledby="gardens4us-intro-title"
          className="border-b border-emerald-100 bg-emerald-50/65 py-12 sm:py-16"
        >
          <div className="container max-w-6xl">
            <div className="mx-auto mb-8 w-full max-w-md overflow-hidden rounded-[2rem] border border-emerald-200 bg-[#173b2a] p-3 text-white shadow-sm">
              <img
                src={PATRICE_IMAGE}
                alt="Patrice, The Gardening Grandma and a Gardens4Us contributor, sitting in a garden"
                className="aspect-[1.2/1] w-full rounded-[1.45rem] object-cover object-center"
              />
              <div className="px-3 pb-2 pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-100">
                  Featuring a Gardens4Us contributor
                </p>
                <p className="mt-1 font-serif text-2xl font-bold">
                  Patrice, The Gardening Grandma
                </p>
                <p className="mt-2 text-sm leading-6 text-white/80">
                  Patrice’s family-centered gardening work is one valuable
                  contribution within the wider Gardens4Us creator
                  collaborative.
                </p>
              </div>
            </div>
            <div className="grid gap-6 rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
                <Users className="h-7 w-7" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
                  Where this journey leads
                </p>
                <h2
                  id="gardens4us-intro-title"
                  className="mt-2 font-serif text-2xl font-bold text-slate-950 sm:text-3xl"
                >
                  Gardens4Us Community Hub is built for more than one gardener.
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">
                  It is a place for gardeners, organizations that support
                  gardening, contributors, guides, learners, and leaders to
                  connect, share practical insight, and move forward together.
                </p>
              </div>
              <a
                href={GARDENS4US_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
              >
                Explore Gardens4Us <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="patrice-intro-title"
          className="py-16 sm:py-20"
        >
          <div className="container max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-7">
                <Flower2 className="h-8 w-8 text-emerald-700" />
                <h2
                  id="patrice-intro-title"
                  className="mt-4 font-serif text-3xl font-bold text-slate-950"
                >
                  There is a place for everyone in the garden.
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-700">
                  You do not need a large yard or years of experience. A
                  windowsill herb, countertop sprout, container, flower, or
                  shared food garden can be a meaningful place to begin.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
                  A shared starting point
                </p>
                <h2 className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">
                  A growing space can build more than food.
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-700">
                  Patrice brings a lifelong gardening practice and a
                  child-centered learning approach to this page. Her public work
                  through{" "}
                  <a
                    href={GARDENING_GRANDMA_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-emerald-800 underline underline-offset-4 hover:text-emerald-950"
                  >
                    The Gardening Grandma{" "}
                    <ExternalLink className="inline h-3.5 w-3.5" />
                  </a>{" "}
                  encourages families to grow food, learn through doing, and
                  celebrate each stage of the process.
                </p>
                <p className="mt-4 text-base leading-7 text-slate-700">
                  Her perspective sits alongside the wider Gardens4Us community:
                  many gardeners, organizations, trusted voices, and creators
                  sharing ideas, relationships, tools, and opportunities.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="gardening-start"
          tabIndex={-1}
          aria-labelledby="start-small-title"
          className="scroll-mt-28 border-y border-amber-100 bg-[#fffaf0] py-16 sm:py-20"
        >
          <div className="container max-w-6xl">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-800">
                Start where you are
              </p>
              <h2
                id="start-small-title"
                className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl"
              >
                Pick a garden that fits your life right now.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Choose the smallest version that feels inviting. You can add
                more only when you are ready.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {startPaths.map(
                ({ icon: Icon, title, detail, accent, background }) => (
                  <article
                    key={title}
                    className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm"
                  >
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${background} ${accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-xl font-bold text-slate-950">
                      {title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      {detail}
                    </p>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        <GardeningChecklist />

        <section
          aria-labelledby="inclusive-garden-title"
          className="py-16 sm:py-20"
        >
          <div className="container max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
                  Adapt the experience
                </p>
                <h2
                  id="inclusive-garden-title"
                  className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl"
                >
                  Make the garden fit the person—not the other way around.
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-700">
                  With encouragement, support, and adaptations where needed,
                  gardening can be a rewarding experience for people with
                  different interests and abilities.
                </p>
                <div className="mt-6 rounded-2xl border-l-4 border-amber-500 bg-amber-50 p-5 text-sm leading-6 text-slate-800">
                  <strong>Gentle reminder:</strong> choose tools, roles, and
                  pacing that are comfortable. Ask the person gardening what
                  feels supportive and what they want to try.
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {accessIdeas.map(({ title, detail }) => (
                  <article
                    key={title}
                    className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm"
                  >
                    <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                    <h3 className="mt-3 text-lg font-bold text-slate-950">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      {detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="garden-benefits-title"
          className="bg-[#214f35] py-16 text-white sm:py-20"
        >
          <div className="container max-w-6xl">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-200">
                Benefits that can grow over time
              </p>
              <h2
                id="garden-benefits-title"
                className="mt-3 font-serif text-3xl font-bold sm:text-4xl"
              >
                Fresh food is only one part of the story.
              </h2>
              <p className="mt-4 text-base leading-7 text-white/85">
                The materials shared for this page highlight how gardening can
                invite movement, confidence, connection with nature, practical
                skills, relationships, sharing, hope, and life lessons such as
                patience and perseverance.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Confidence",
                  detail:
                    "See a seed, sprout, flower, or harvest become something you helped care for.",
                },
                {
                  title: "Practical skills",
                  detail:
                    "Practice choosing, planting, watering, observing, harvesting, and preparing food.",
                },
                {
                  title: "Relationships",
                  detail:
                    "Create a shared role for children, siblings, caregivers, friends, and neighbors.",
                },
                {
                  title: "Hope & patience",
                  detail:
                    "Notice that growth takes time—and that a next season or new try is always possible.",
                },
              ].map(({ title, detail }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-white/15 bg-white/10 p-5"
                >
                  <p className="text-lg font-bold text-amber-100">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/80">
                    {detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="watch-and-learn"
          tabIndex={-1}
          aria-labelledby="watch-and-learn-title"
          className="scroll-mt-28 border-y border-slate-200 bg-slate-50 py-16 sm:py-20"
        >
          <div className="container max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">
                  Gardens4Us creator collaborative
                </p>
                <h2
                  id="watch-and-learn-title"
                  className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl"
                >
                  Explore community-created garden tools in action.
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-700">
                  The demonstrations below are Gardens4Us creators collaborative
                  efforts, not Patrice’s individual tools. Patrice is one
                  contributor in a larger community of gardeners and guides.
                  These external videos open in Google Drive, which provides
                  their availability and playback controls.
                </p>
              </div>
              <Video className="h-9 w-9 text-teal-700" aria-hidden="true" />
            </div>
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <a
                href={CLIMATE_SEASON_VIDEO_URL}
                target="_blank"
                rel="noreferrer"
                className="group rounded-3xl border border-teal-100 bg-white p-6 shadow-sm transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-700/25"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-800">
                  <Wind className="h-6 w-6" />
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.15em] text-teal-800">
                  Gardens4Us collaborative tool
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-950">
                  Garden Climate &amp; Season Navigator
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Explore a community-created garden-planning mentor that helps
                  turn local conditions and the season into a practical place to
                  begin.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline underline-offset-4">
                  Open demonstration <ExternalLink className="h-4 w-4" />
                </span>
              </a>
              <a
                href={POP_UP_CHECKLIST_VIDEO_URL}
                target="_blank"
                rel="noreferrer"
                className="group rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-700/25"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
                  <PlayCircle className="h-6 w-6" />
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.15em] text-emerald-800">
                  Gardens4Us collaborative tool
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-950">
                  AI Mentor: Pop-Up Garden Checklist
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Go behind the scenes with this collaborative Pop-Up Garden
                  Checklist demonstration, then return here to make your own
                  simple growing plan.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 underline underline-offset-4">
                  Open demonstration <ExternalLink className="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>
        </section>

        <section
          id="gardening-community"
          tabIndex={-1}
          aria-labelledby="garden-next-steps-title"
          className="scroll-mt-28 py-16 sm:py-20"
        >
          <div className="container max-w-6xl">
            <div className="rounded-3xl border border-amber-200 bg-[linear-gradient(120deg,#fff8e7,#f3fbf4)] p-7 sm:p-10">
              <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-800">
                    What comes next?
                  </p>
                  <h2
                    id="garden-next-steps-title"
                    className="mt-3 font-serif text-3xl font-bold text-slate-950"
                  >
                    Take your next growing step with Gardens4Us.
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
                    Keep the small successes you started here, then visit the
                    Gardens4Us Community Hub to meet gardeners and
                    organizations, join conversations, learn from contributors,
                    discover groups and events, and find tools that support
                    action.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <a
                    href={GARDENS4US_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
                  >
                    Visit Gardens4Us Community Hub{" "}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href="#pop-up-garden-checklist"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-white px-5 py-3 text-sm font-bold text-emerald-900 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
                  >
                    Open the Pop-Up Garden Checklist{" "}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={GARDENING_GRANDMA_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-slate-700 underline underline-offset-4 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    Meet Patrice at The Gardening Grandma{" "}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          aria-labelledby="gardening-related-hubs-title"
          className="border-t border-emerald-100 bg-emerald-50/65 py-10"
        >
          <div className="container max-w-6xl">
            <h2
              id="gardening-related-hubs-title"
              className="font-serif text-2xl font-bold text-slate-950"
            >
              Explore related Ability Village hubs
            </h2>
            <nav
              aria-label="Related gardening support hubs"
              className="mt-5 flex flex-wrap gap-3"
            >
              {relatedHubs.map(hub => (
                <Link
                  key={hub.id}
                  href={hub.rootPath}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm font-bold text-emerald-900 hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
                >
                  {hub.title}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
        </section>
      </main>
      <Footer hubWebsiteKey="gardening" />
    </div>
  );
}
import HubOllieImage from "@/components/HubOllieImage";
import { getHubOllie } from "@shared/hubOllies";
