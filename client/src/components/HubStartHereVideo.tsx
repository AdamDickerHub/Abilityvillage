import type { HubArchitectureRecord } from "@shared/hubArchitecture";

type TranscriptStep = {
  title: string;
  description: string;
};

type StartHereVideo = {
  title: string;
  videoSrc: string;
  captionSrc: string;
  posterSrc: string;
  transcript: TranscriptStep[];
};

const START_HERE_VIDEOS: Partial<Record<HubArchitectureRecord["id"], StartHereVideo>> = {
  parents: {
    title: "Parents Resource Hub Start Here guide",
    videoSrc: "/manus-storage/parents-start-here_41fa4ca6.mp4",
    captionSrc: "/manus-storage/parents-start-here_35ab3e10.vtt",
    posterSrc: "/manus-storage/parents-planning-desk_8688de4c.png",
    transcript: [
      { title: "Parents Resource Hub", description: "Start with one question that matters today." },
      { title: "1. New diagnosis or changing needs", description: "Begin with calm, practical next steps." },
      { title: "2. School support & family planning", description: "Prepare questions for school support." },
      { title: "3. Parent support near me", description: "Look for family resources and support groups." },
      { title: "Choose one next step.", description: "You can return to this hub whenever you need." },
    ],
  },
  caregivers: {
    title: "Caregivers Resource Hub Start Here guide",
    videoSrc: "/manus-storage/caregivers-start-here_fbb7ba59.mp4",
    captionSrc: "/manus-storage/caregivers-start-here_1af348a5.vtt",
    posterSrc: "/manus-storage/caregivers-planning-desk_a400e7a9.png",
    transcript: [
      { title: "Caregivers Resource Hub", description: "Make room for one manageable next step." },
      { title: "1. New to caregiving", description: "Start a simple caregiver plan." },
      { title: "2. Respite & backup care", description: "Explore more reliable support." },
      { title: "3. Caregiver pay & benefits", description: "Review options without assuming eligibility." },
      { title: "Choose one next step.", description: "Save the rest for later." },
    ],
  },
  education: {
    title: "Education Resource Hub Start Here guide",
    videoSrc: "/manus-storage/education-start-here_4f6e9df0.mp4",
    captionSrc: "/manus-storage/education-start-here_41d0bc2a.vtt",
    posterSrc: "/manus-storage/education-planning-desk_03479c96.png",
    transcript: [
      { title: "Education Resource Hub", description: "Start with the school question in front of you." },
      { title: "1. Request support or an evaluation", description: "Prepare the question you want to raise." },
      { title: "2. Prepare for an IEP or support meeting", description: "Organize questions before the conversation." },
      { title: "3. School options & next life stage", description: "Compare pathways at your own pace." },
      { title: "Choose one next step.", description: "Come back when the next question arrives." },
    ],
  },
  veterans: {
    title: "Veterans Resource Hub Start Here guide",
    videoSrc: "/manus-storage/veterans-start-here_08747f93.mp4",
    captionSrc: "/manus-storage/veterans-start-here_791a8925.vtt",
    posterSrc: "/manus-storage/veterans-transition-desk_ca6572de.png",
    transcript: [
      { title: "Veterans Resource Hub", description: "Start with the question in front of you." },
      { title: "1. Leaving service or starting with VA", description: "Begin with transition, records, and first questions." },
      { title: "2. Benefits, health & everyday needs", description: "Choose the need area you want to explore." },
      { title: "3. Family life & civilian transition", description: "Find Veteran and family perspectives." },
      { title: "Choose one next step.", description: "Return whenever another question comes up." },
    ],
  },
};

export function HubStartHereVideo({ hub }: { hub: HubArchitectureRecord }) {
  const guide = START_HERE_VIDEOS[hub.id];
  if (!guide) return null;

  const headingId = `hub-start-here-video-${hub.id}-title`;
  const descriptionId = `hub-start-here-video-${hub.id}-description`;

  return (
    <section id={`${hub.id}-start-here-video`} data-testid={`hub-start-here-video-${hub.id}`} aria-labelledby={headingId} className="mt-6 scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Optional short guide</p>
        <h3 id={headingId} className="mt-1 text-xl font-bold text-slate-950" style={{ fontFamily: "'Playfair Display', serif" }}>A calm 30-second Start Here overview</h3>
        <p id={descriptionId} className="mt-2 text-sm leading-6 text-slate-700">This silent guide mirrors the three paths above. Captions are on, and the full transcript is available below the player.</p>
      </div>

      <video
        className="mt-4 aspect-video w-full rounded-xl border border-slate-200 bg-slate-950 shadow-sm"
        controls
        preload="metadata"
        playsInline
        poster={guide.posterSrc}
        aria-label={guide.title}
        aria-describedby={descriptionId}
        data-testid={`hub-start-here-video-player-${hub.id}`}
      >
        <source src={guide.videoSrc} type="video/mp4" />
        <track kind="captions" src={guide.captionSrc} srcLang="en" label="English captions" default />
        Your browser does not support embedded video. Use the transcript below instead.
      </video>

      <details className="mt-4 rounded-xl border border-teal-100 bg-teal-50/60 p-4">
        <summary className="cursor-pointer text-sm font-bold text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2">Read the video transcript</summary>
        <ol className="mt-4 space-y-3 border-l-2 border-teal-200 pl-4 text-sm leading-6 text-slate-700">
          {guide.transcript.map((step) => (
            <li key={step.title}>
              <strong className="text-slate-950">{step.title}</strong>
              <span className="block">{step.description}</span>
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
