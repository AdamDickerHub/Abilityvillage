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
  "self-advocates": {
    title: "Self-Advocates Resource Hub Start Here guide",
    videoSrc: "/manus-storage/self-advocates-start-here_e7eb38ac.mp4",
    captionSrc: "/manus-storage/self-advocates-start-here_e8e47a2c.vtt",
    posterSrc: "/manus-storage/self-advocates-planning-desk_65527b4b.png",
    transcript: [
      { title: "Self-Advocates Resource Hub", description: "Start with what matters to you." },
      { title: "1. Understand myself & my needs", description: "Name strengths, preferences and questions." },
      { title: "2. Ask for support & accommodations", description: "Prepare a clear request." },
      { title: "3. Plan adult life & find peers", description: "Connect goals with community." },
      { title: "Choose one next step.", description: "Your voice belongs here." },
    ],
  },
  "foster-care": {
    title: "Foster Care Resource Hub Start Here guide",
    videoSrc: "/manus-storage/foster-care-start-here_a5c11db1.mp4",
    captionSrc: "/manus-storage/foster-care-start-here_28f2d049.vtt",
    posterSrc: "/manus-storage/foster-care-planning-desk_d8a6f855.png",
    transcript: [
      { title: "Foster Care Resource Hub", description: "Start with the child and family question today." },
      { title: "1. Prepare to foster", description: "Explore a family and home starting point." },
      { title: "2. Support a child in care", description: "Connect school, health and everyday needs." },
      { title: "3. Transition & adoption support", description: "Prepare for change with care." },
      { title: "Choose one next step.", description: "Come back when needs change." },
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
  funding: {
    title: "Funding & Grants Resource Hub Start Here guide",
    videoSrc: "/manus-storage/funding-start-here_807f183e.mp4",
    captionSrc: "/manus-storage/funding-start-here_d5089317.vtt",
    posterSrc: "/manus-storage/funding-planning-desk_f3cdfcd0.png",
    transcript: [
      { title: "Funding & Grants Resource Hub", description: "Start with the program question in front of you." },
      { title: "1. Find benefits in my country", description: "Begin with your location." },
      { title: "2. Prepare an application or appeal", description: "Organize records and questions." },
      { title: "3. Grants & future savings", description: "Explore options without promises." },
      { title: "Choose one next step.", description: "Save the rest for later." },
    ],
  },
  advocates: {
    title: "Rights & Advocacy Resource Hub Start Here guide",
    videoSrc: "/manus-storage/advocates-start-here_1908eda8.mp4",
    captionSrc: "/manus-storage/advocates-start-here_38351a32.vtt",
    posterSrc: "/manus-storage/advocates-planning-desk_12684a6a.png",
    transcript: [
      { title: "Rights & Advocacy Resource Hub", description: "Start by naming the issue." },
      { title: "1. Understand the issue & my rights", description: "Find plain-language information." },
      { title: "2. Prepare a request or challenge", description: "Organize the facts and questions." },
      { title: "3. Find an advocate or legal aid", description: "Choose the right kind of help." },
      { title: "Choose one next step.", description: "General information is a starting point." },
    ],
  },
  dentistry: {
    title: "Dentistry Resource Hub Start Here guide",
    videoSrc: "/manus-storage/dentistry-start-here_c7d8a6df.mp4",
    captionSrc: "/manus-storage/dentistry-start-here_c7f3bc52.vtt",
    posterSrc: "/manus-storage/dentistry-planning-desk_77e92653.png",
    transcript: [
      { title: "Dentistry Resource Hub", description: "Start with a more accessible dental visit." },
      { title: "1. Prepare for a dental visit", description: "Plan communication and comfort questions." },
      { title: "2. Find accessible dental care", description: "Search and confirm fit with the office." },
      { title: "3. Dental costs & coverage", description: "Review funding and coverage questions." },
      { title: "Choose one next step.", description: "Bring your questions with you." },
    ],
  },
  "womens-health": {
    title: "Women's Health Resource Hub Start Here guide",
    videoSrc: "/manus-storage/womens-health-start-here_f2ca8485.mp4",
    captionSrc: "/manus-storage/womens-health-start-here_2ddd53e0.vtt",
    posterSrc: "/manus-storage/womens-health-planning-desk_67e30061.png",
    transcript: [
      { title: "Women's Health Resource Hub", description: "Start with the health question that matters today." },
      { title: "1. Accessible & reproductive care", description: "Prepare for a confidential conversation." },
      { title: "2. Pregnancy, postpartum & loss support", description: "Open the existing support guide." },
      { title: "3. Mental wellbeing, safety & life stages", description: "Find the right support route." },
      { title: "Choose one next step.", description: "Urgent needs remain separate." },
    ],
  },
  "mens-health": {
    title: "Men's Health Resource Hub Start Here guide",
    videoSrc: "/manus-storage/mens-health-start-here_96a7c037.mp4",
    captionSrc: "/manus-storage/mens-health-start-here_b4bda4ad.vtt",
    posterSrc: "/manus-storage/mens-health-planning-desk_75e3777c.png",
    transcript: [
      { title: "Men's Health Resource Hub", description: "Start with the health question in front of you." },
      { title: "1. Prepare for accessible care", description: "Plan your health visit." },
      { title: "2. Mental wellbeing & connection", description: "Explore support for stress and isolation." },
      { title: "3. Life stages & health questions", description: "Bring questions to a clinician when relevant." },
      { title: "Choose one next step.", description: "You can return whenever you need." },
    ],
  },
  "medical-tourism": {
    title: "Care Travel Planning Resource Hub Start Here guide",
    videoSrc: "/manus-storage/medical-tourism-start-here_ceeedf37.mp4",
    captionSrc: "/manus-storage/medical-tourism-start-here_0a7bdec8.vtt",
    posterSrc: "/manus-storage/medical-tourism-planning-desk_bd682552.png",
    transcript: [
      { title: "Care Travel Planning Resource Hub", description: "Start by defining the care-travel need." },
      { title: "1. Decide whether care travel fits", description: "Consider the need before arranging travel." },
      { title: "2. Verify care, costs & accessibility", description: "Check details directly." },
      { title: "3. Plan aftercare & the return home", description: "Prepare continuity before travel." },
      { title: "Choose one next step.", description: "Urgent care follows local pathways." },
    ],
  },
  housing: {
    title: "Housing Resource Hub Start Here guide",
    videoSrc: "/manus-storage/housing-start-here_9806f013.mp4",
    captionSrc: "/manus-storage/housing-start-here_01c6b4fe.vtt",
    posterSrc: "/manus-storage/housing-planning-desk_ee8912fc.png",
    transcript: [
      { title: "Housing Resource Hub", description: "Start with the person's housing goals." },
      { title: "1. Compare living options", description: "Begin with preferences and supports." },
      { title: "2. Funding & housing waitlists", description: "Plan questions, not guarantees." },
      { title: "3. Plan an accessible home", description: "Prepare access improvements." },
      { title: "Choose one next step.", description: "Keep the person's goals at the center." },
    ],
  },
  technology: {
    title: "Assistive Technology Resource Hub Start Here guide",
    videoSrc: "/manus-storage/technology-start-here_5c24ebaa.mp4",
    captionSrc: "/manus-storage/technology-start-here_0c5cfe55.vtt",
    posterSrc: "/manus-storage/technology-planning-desk_697dad27.png",
    transcript: [
      { title: "Assistive Technology Resource Hub", description: "Start with an everyday task, not a product." },
      { title: "1. Find tools for an everyday task", description: "Name the task or access need." },
      { title: "2. Try, compare & choose supports", description: "Plan a trial and questions." },
      { title: "3. Funding & specialist help", description: "Explore support without a product promise." },
      { title: "Choose one next step.", description: "The person using the support leads." },
    ],
  },
  volunteers: {
    title: "Volunteers Resource Hub Start Here guide",
    videoSrc: "/manus-storage/volunteers-start-here_7a731bb8.mp4",
    captionSrc: "/manus-storage/volunteers-start-here_017a94e6.vtt",
    posterSrc: "/manus-storage/volunteers-planning-desk_02a57004.png",
    transcript: [
      { title: "Volunteers Resource Hub", description: "Start with the contribution that fits you." },
      { title: "1. Choose a role that fits", description: "Begin with interests and access needs." },
      { title: "2. Find an opportunity", description: "Browse published openings." },
      { title: "3. Apply & prepare safely", description: "Understand review and training steps." },
      { title: "Choose one next step.", description: "A listing is not a placement." },
    ],
  },
  history: {
    title: "History Resource Hub Start Here guide",
    videoSrc: "/manus-storage/history-start-here_b4558bf6.mp4",
    captionSrc: "/manus-storage/history-start-here_c1c883b3.vtt",
    posterSrc: "/manus-storage/history-planning-desk_18f973fe.png",
    transcript: [
      { title: "History Resource Hub", description: "Start with a learning guide that fits today." },
      { title: "1. Choose a learning guide", description: "Start with accessible published content." },
      { title: "2. Learn with a child or class", description: "Choose a practical activity." },
      { title: "3. Stories, activities & books", description: "Explore free learning and optional products." },
      { title: "Choose one next step.", description: "Learn together at your pace." },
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
