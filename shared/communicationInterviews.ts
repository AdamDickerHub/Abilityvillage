export type CommunicationRecording = {
  number: number;
  title: string;
  publisher: string;
  kind: "video" | "episode" | "audio";
  summary: string;
  links: { label: string; url: string }[];
  transcriptUrl: string | null;
  captionStatus: string;
  verified: boolean;
  commercialNote: string;
  reviewedAt: string;
  verificationNote: string;
};
export const COMMUNICATION_INTERVIEW_LIBRARY_TITLE =
  "Chase Prieve: communication and accessibility interviews";
export const COMMUNICATION_RECORDINGS: readonly CommunicationRecording[] = [
  {
    number: 1,
    title: "The Accessibility Problem Big Tech Still Hasn't Solved",
    publisher: "Colorado Tech People",
    kind: "video",
    summary:
      "Host Monisha Saldanha interviews father-and-son founders Chase and John Prieve about persistent communication barriers for Deaf and hard-of-hearing people. They discuss lived experiences in travel and everyday services, why accessibility can be treated as an afterthought, and the importance of designing with the communities affected. The conversation also describes the founders’ shift toward business-focused communication tools and their broader view that different people may need different communication approaches.",
    links: [
      {
        label: "Colorado Tech People episode page and transcript",
        url: "https://www.coloradotechpeople.com/episodes/the-accessibility-problem-big-tech-still-hasn-t-solved/",
      },
      {
        label: "YouTube video",
        url: "https://youtu.be/Drgq2ZLHIR4",
      },
      {
        label: "Chase Prieve LinkedIn interview clip",
        url: "https://www.linkedin.com/posts/chase-t-prieve-6894091a7_accessibility-deaf-hardofhearing-activity-7504159301100515329-yXSD",
      },
    ],
    transcriptUrl:
      "https://www.coloradotechpeople.com/episodes/the-accessibility-problem-big-tech-still-hasn-t-solved/",
    captionStatus:
      "Accessible transcript verified on the Colorado Tech People episode page. YouTube video availability was verified, but caption/subtitle availability was not independently confirmed from the supplied authoritative sources; do not assume captions are present.",
    verified: true,
    commercialNote:
      "The participants are founders of Hi There Solutions and discuss their company and communication technology; this is founder-affiliated content, not an independent product evaluation or endorsement.",
    reviewedAt: "2026-11-19",
    verificationNote:
      "The supplied Colorado Tech People episode page was visited and confirms the title, host Monisha Saldanha, and participants Chase and John Prieve, and provides a transcript. The supplied YouTube URL was visited and matches the interview content and publisher branding. The supplied LinkedIn URL is retained as a clip link from the input, but was not needed to establish the core verification. No separate captions track was established, so caption status is reported conservatively.",
  },
  {
    number: 2,
    title: "John & Chase Prieve, Founders of Hi There Solutions",
    publisher: "Mission, a CDW Company",
    kind: "video",
    summary:
      "In this customer testimonial, Chase Prieve and John Prieve describe working with Mission Cloud and AWS while developing communication technology for an underserved community. They emphasize responsive account support, cloud capabilities, and the role of technical infrastructure in moving an early product from beta testing toward broader use. The recording is promotional and presents the founders’ positive account of the vendor relationship; it is not an independent evaluation or a comparison of communication options.",
    links: [
      {
        label: "YouTube recording",
        url: "https://www.youtube.com/watch?v=q3bpwWFGvQg",
      },
    ],
    transcriptUrl: null,
    captionStatus:
      "No independently verified caption track or separate transcript URL. The visited YouTube page exposed spoken-content text as an accessible page alternative, but this review does not treat that as confirmation of captions/subtitles.",
    verified: true,
    commercialNote:
      "Explicit vendor testimonial for #2: the speakers describe their experience with Mission Cloud and AWS and thank Mission Cloud. Do not present it as an independent evaluation or endorsement by Ability Village.",
    reviewedAt: "2026-11-19",
    verificationNote:
      "The supplied YouTube URL was visited successfully and identifies the recording as a video featuring Chase Prieve and John Prieve. A publisher-associated Vimeo result for the same testimonial was also visited, but Vimeo required human verification and could not be inspected further. The supplied document describes the item as a Mission, a CDW Company testimonial dated February 16, 2024. Caption-track status was not established, so no embed recommendation is made. The displayed heading was corrected to the single company name Hi There Solutions on November 20, 2026; the external publisher’s title may differ.",
  },
  {
    number: 3,
    title: "Beyond Hearing — Part 1: The Personal Cost of Missing a Word",
    publisher: "CareLab / AskSAMIE (There's an OT for That)",
    kind: "video",
    summary:
      "Chase and John Prieve discuss the communication barriers and family motivations behind Hi There Solutions. The conversation considers why lip reading, hearing aids and ordinary video calls may not meet every person’s needs, and why designing with Deaf and hard-of-hearing communities matters. It is a founder story and product-affiliated discussion, not an independent evaluation or medical guidance.",
    links: [
      {
        label: "CareLab / AskSAMIE episode page and transcript",
        url: "https://www.asksamie.com/blogs/carelab-episodes/beyond-hearing-part-1-the-personal-cost-of-missing-a-word",
      },
      {
        label: "Direct YouTube recording destination",
        url: "https://www.youtube.com/watch?v=3k9-aE_USJs",
      },
      {
        label: "Publisher episode listing (iHeart)",
        url: "https://www.iheart.com/podcast/269-theres-an-ot-for-that-161243962/episode/beyond-hearing-part-1-the-personal-337376641/",
      },
    ],
    transcriptUrl:
      "https://www.asksamie.com/blogs/carelab-episodes/beyond-hearing-part-1-the-personal-cost-of-missing-a-word",
    captionStatus:
      "Video recording verified; captions/subtitles not independently verified. An accessible transcript is available on the CareLab/AskSAMIE episode page.",
    verified: true,
    commercialNote:
      "Founder product affiliation: Chase and John Prieve are identified as Hi There Solutions co-founders, and the discussion describes the experiences that motivated their products. Treat as a founder story, not an independent product endorsement or evaluation.",
    reviewedAt: "2026-11-19",
    verificationNote:
      "The supplied CareLab/AskSAMIE URL was visited and confirms the title, three-part CareLab series, hosts Brandy Archie and Emilia Bourland, guests Chase and John Prieve, and an on-page transcript. The supplied YouTube URL was visited and resolves to the corresponding CareLab recording with matching content. The iHeart publisher episode listing was also visited and corroborates the title, episode description, and CareLab series context. No separate caption/subtitle setting was established from these sources; do not claim captions or recommend an embed on that basis alone.",
  },
  {
    number: 4,
    title: "Beyond Hearing — Part 2: The Personal Cost of Missing a Word",
    publisher: "CareLab / AskSAMIE",
    kind: "video",
    summary:
      "In this CareLab conversation, hosts Brandy Archie and Emilia Bourland speak with father-and-son founders John and Chase Prieve about communication barriers for Deaf and hard-of-hearing people. John recounts an air-travel experience in which assistance was mismatched to his communication needs, including difficulty receiving announcements and communicating with airline staff. The discussion emphasizes that good intentions are not enough without appropriate knowledge and tools, and it sets up the series’ later discussion of possible solutions.",
    links: [
      {
        label: "CareLab episode page and transcript",
        url: "https://www.asksamie.com/blogs/carelab-episodes/beyond-hearing-part-2-the-personal-cost-of-missing-a-word",
      },
      {
        label: "Publisher-linked YouTube recording",
        url: "https://www.youtube.com/watch?v=8MYf_yE48Vw",
      },
    ],
    transcriptUrl:
      "https://www.asksamie.com/blogs/carelab-episodes/beyond-hearing-part-2-the-personal-cost-of-missing-a-word",
    captionStatus:
      "Publisher episode page has an accessible HTML transcript. The publisher-linked YouTube recording was visited and returned transcript-like text, but a caption track/subtitle setting was not independently confirmed; do not treat captions as verified.",
    verified: true,
    commercialNote:
      "The guests are John and Chase Prieve, founders of Hi There Solutions; their product/company affiliation is explicit, so this is not an independent evaluation or endorsement.",
    reviewedAt: "2026-11-19",
    verificationNote:
      "The CareLab / AskSAMIE episode page was visited and identifies this as part two, names hosts Brandy Archie and Emilia Bourland, introduces John and Chase Prieve, and provides an HTML transcript. The publisher-linked YouTube URL was also visited and contains the same episode content as a video recording. Title and participant/media-type evidence are consistent across the two visited sources. Caption status remains unconfirmed. The supplied document’s note that standalone video status was not independently confirmed is resolved by the publisher-linked YouTube recording found through search and then visited.",
  },
  {
    number: 5,
    title: "Beyond Hearing Part 3: The Personal Cost of Missing a Word",
    publisher: "CareLab / AskSAMIE",
    kind: "video",
    summary:
      "In this final CareLab installment, hosts Brandy Archie and Emilia Bourland speak with Chase and John Prieve about communication barriers and technology intended for Deaf and hard-of-hearing people. The conversation describes captioned video calling and face-to-face speech-to-text tools, with examples involving family calls, noisy public settings, healthcare, travel, and businesses. It presents the founders’ own product claims and experiences, while offering context for why communication access may require flexible, person-specific options.",
    links: [
      {
        label: "AskSAMIE / CareLab episode page and transcript",
        url: "https://www.asksamie.com/blogs/carelab-episodes/beyond-hearing-part-3-the-personal-cost-of-missing-a-word",
      },
      {
        label: "YouTube video page",
        url: "https://www.youtube.com/watch?v=aMDqaB9Tw1E",
      },
      {
        label: "iHeart episode listing",
        url: "https://www.iheart.com/podcast/269-theres-an-ot-for-that-161243962/episode/beyond-hearing-part-3-the-personal-337874206/",
      },
    ],
    transcriptUrl:
      "https://www.asksamie.com/blogs/carelab-episodes/beyond-hearing-part-3-the-personal-cost-of-missing-a-word",
    captionStatus:
      "Accessible full transcript is available on the publisher episode page; the visited YouTube page also exposed transcript text, but a player caption track/status was not independently verified.",
    verified: true,
    commercialNote:
      "Chase and John Prieve are founders of Hi There Solutions, and the episode discusses and promotes their own products Hi There and Just Talk; treat it as founder product-affiliated material, not an independent evaluation or endorsement.",
    reviewedAt: "2026-11-19",
    verificationNote:
      "The AskSAMIE/CareLab page was visited and confirms the title, final installment of the series, hosts Brandy Archie and Emilia Bourland, guests Chase and John Prieve, and a full transcript. The visited YouTube page corroborates a video version under the same title and contains transcript text. The visited iHeart listing independently matches the episode title, guest names, and summary. No medical or personal-profile claims are made here.",
  },
  {
    number: 6,
    title: "Bridging Communication Gaps: The Hi There Solutions Story",
    publisher: "AdaptX Podcast",
    kind: "audio",
    summary:
      "In this AdaptX Podcast interview, Brendan Aylward speaks with Chase and John Prieve about the experiences that led to Hi There Solutions and the communication products they are developing. The conversation covers community feedback, product development, accessibility awareness, business and funding barriers, ADA-related considerations, and efforts to reach different industries. It presents the founders’ perspective on building communication technology with input from the Deaf and hard-of-hearing community, without independently evaluating the products or making a universal suitability claim.",
    links: [
      {
        label:
          "RSS.com episode page (publisher-hosted episode notes and audio)",
        url: "https://rss.com/podcasts/adaptxpodcast/2240095/",
      },
      {
        label: "Amazon Music episode listing",
        url: "https://music.amazon.com/podcasts/7d486a0c-48f4-4834-90ae-59e2dee07a4c/episodes/b18c22fe-1e67-4405-8b00-ee3842aa1d3e/adaptx-podcast-098---bridging-communication-gaps-the-hi-there-solutions-story-with-chase-and-john-prieve",
      },
    ],
    transcriptUrl: null,
    captionStatus:
      "No accessible transcript or caption track was found on the visited RSS.com episode page, Amazon Music listing, AdaptX podcast page, or Apple Podcasts episode listing. This is an audio episode; caption availability is not verified.",
    verified: true,
    commercialNote:
      "Founder product affiliation: Chase and John Prieve are identified as founders of Hi There Solutions and discuss their own products. This is not an independent evaluation or endorsement.",
    reviewedAt: "2026-11-19",
    verificationNote:
      "Verified as AdaptX Podcast episode #098, published October 7, 2025, with Brendan Aylward interviewing Chase and John Prieve. The RSS.com page provides episode notes, chapter timestamps, and audio context; Apple Podcasts corroborates the title, participants, publication date, and 44-minute duration. Amazon Music was visited but returned only a loading state. The authoritative AdaptX podcast page confirms the show and its publisher context but did not expose this episode in the fetched listing. No transcript or captions were claimed or fabricated.",
  },
  {
    number: 7,
    title: "ListenUp! — Improving Video Calls for the Deaf",
    publisher: "ListenUp! Podcast, published by Arizona Hearing Center",
    kind: "video",
    summary:
      "Mark Syms speaks with Chase Prieve about barriers in everyday video calls, the goals behind Hi There Solutions, user needs and lessons from developing communication technology. The interview offers a founder’s perspective rather than an independent comparison. Use it to prepare questions about captions, speaker visibility, text alternatives and whether a tool fits the person who will use it.",
    links: [
      {
        label: "Supplied Amazon Music episode page",
        url: "https://music.amazon.com/es-cl/podcasts/e5d7f384-7276-4e23-8abc-eed8184974e0/episodes/88ed16de-d9ba-44db-8d52-a7822bdafa85/listenup-chase-prieve-%E2%80%94-improving-video-calls-for-the-deaf",
      },
      {
        label: "Arizona Hearing Center / ListenUp! video recording",
        url: "https://www.youtube.com/watch?v=Meo4orDCW1U",
      },
    ],
    transcriptUrl: null,
    captionStatus:
      "The publisher-hosted YouTube page exposes transcript text, but player captions/subtitles were not independently verified from the visited source. Do not claim captions are available or recommend embedding on an accessibility basis without a separate caption check.",
    verified: true,
    commercialNote:
      "Founder product affiliation: Chase Prieve is identified by the publisher as founder of Hi There Solutions, and the discussion includes the company’s app and product strategy. This is not an independent product evaluation.",
    reviewedAt: "2026-11-19",
    verificationNote:
      "The supplied Amazon Music page was visited but returned only generic navigation text, so its episode metadata could not be independently read there. The authoritative Arizona Hearing Center YouTube recording was visited and verifies the title variant ‘Chase Prieve — Improving Video Calls for the Deaf,’ Arizona Hearing Center as channel/publisher, a 27:47 video, Dr. Mark Syms as interviewer, Chase Prieve as guest, and ListenUp! Podcast context in the description. The visited page includes transcript text; no dedicated transcript URL or explicit caption/subtitle status was established. The item is therefore classified as video based on the publisher-hosted recording, while the supplied Amazon listing is retained as an additional source link.",
  },
  {
    number: 8,
    title:
      "ListenUp! — Innovating Better Accommodations for the Deaf Community",
    publisher: "ListenUp! Podcast / Arizona Hearing Center",
    kind: "video",
    summary:
      "Chase and John Prieve discuss gaps in everyday communication accommodations, market research and technology they are developing through Hi There Solutions. The interview considers hardware, usability and accommodation business models from the founders’ perspective. It is not an independent assessment or clinical advice, and the hub’s companion guidance encourages more than one communication option.",
    links: [
      {
        label: "Supplied Amazon Music episode page",
        url: "https://music.amazon.com/es-cl/podcasts/e5d7f384-7276-4e23-8abc-eed8184974e0/episodes/a1ad9474-a542-45a4-a0a5-5f4bafd3a57e/listenup-chase-prieve-%E2%80%94-innovating-better-accommodations-for-the-deaf-community",
      },
      {
        label: "Arizona Hearing Center YouTube episode",
        url: "https://www.youtube.com/watch?v=49OjwWWMKkg",
      },
      {
        label: "ListenUp! publisher show page",
        url: "https://open.spotify.com/show/7EVWEQqeOFcbC6dowIHqOL",
      },
    ],
    transcriptUrl: "https://www.youtube.com/watch?v=49OjwWWMKkg",
    captionStatus:
      "The visited YouTube page exposes a 'Show transcript' / 'Follow along using the transcript' control, which verifies an accessible text alternative is present on that page. Caption language, completeness, accuracy, and whether captions are manually edited were not independently verified; do not describe caption quality as verified.",
    verified: true,
    commercialNote:
      "Founder product affiliation: Chase Prieve is identified as founder of Hi There Solutions and John Prieve as its Director of Operations. The episode discusses their app and company; it is not an independent product evaluation or endorsement.",
    reviewedAt: "2026-11-19",
    verificationNote:
      "The supplied Amazon Music URL was visited but returned only a generic Amazon Music error page, so its metadata could not be directly read. Search located the exact episode on the authoritative Arizona Hearing Center YouTube channel: title 'Chase Prieve — Innovating Better Accommodations for the Deaf Community,' duration 24:27, published September 21, 2023, with Chase and John Prieve named in the description and a transcript control displayed. The source title differs from the supplied library label only by the 'ListenUp!' podcast prefix. No medical or personal-profile claims beyond the publisher's episode description are made here.",
  },
];
