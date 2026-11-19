export type CommunicationCompanionGuide = {
  id: string;
  title: string;
  intro: string;
  steps: readonly string[];
  example?: string;
  note: string;
  sourceLinks: readonly { label: string; url: string }[];
};

const effectiveCommunication = {
  label: "DOJ: ADA effective communication",
  url: "https://www.ada.gov/resources/effective-communication/",
};
const accessibleMeetings = {
  label: "W3C WAI: Making events and meetings accessible",
  url: "https://www.w3.org/WAI/teach-advocate/accessible-presentations/",
};
const captions = {
  label: "W3C WAI: Captions and accuracy",
  url: "https://www.w3.org/WAI/media/av/captions/",
};
const transcripts = {
  label: "W3C WAI: Audio and video transcripts",
  url: "https://www.w3.org/WAI/media/av/transcripts/",
};

/** Original Ability Village planning text; not quotations or advice attributed to interview guests. */
export const COMMUNICATION_COMPANION_GUIDES: readonly CommunicationCompanionGuide[] =
  [
    {
      id: "hearing-communication-needs-card",
      title: "Hearing Communication Needs Card",
      intro:
        "Prepare a short note on paper or your own device that explains what helps you communicate. Share only what you choose; this website does not collect or save your card.",
      steps: [
        "Start with the communication method that works for you: written text, real-time captions, a qualified interpreter, an assistive listening system, or a combination. Do not assume that one method suits every Deaf or hard-of-hearing person.",
        "Add the setting you need: a quieter space, good lighting, a clear view of the speaker or interpreter, one speaker at a time, and time to respond.",
        "For a longer or more complex conversation, ask the service provider to arrange effective communication support. A brief written exchange may work for a simple question but may not be enough for a detailed discussion.",
        "Name a backup method and explain how to get your attention. If the first approach fails, pause and agree on an effective alternative rather than continuing with missing information.",
        "Confirm important names, times, choices, and next steps in a format you can use. Keep the card focused on practical needs; it does not need to become a medical history.",
      ],
      example:
        "Example to adapt privately: Please get my attention before speaking. I use [my preferred method]. For this conversation I need [specific support]. If that is not working, please pause and use [backup method]. Please confirm important next steps in writing.",
      note: "A card is an optional communication aid, not a prerequisite for access or a substitute for the provider’s responsibilities. The appropriate support depends on the person and the conversation.",
      sourceLinks: [effectiveCommunication, accessibleMeetings],
    },
    {
      id: "travel-access-checklist",
      title: "Travel Access Checklist",
      intro:
        "Plan how you will receive updates and communicate at each stage of a trip. Ask for the communication support you need rather than accepting a generic assistance label.",
      steps: [
        "Before booking, check how the provider shares schedule changes, boarding information, safety instructions, and help requests. Ask which text, visual, captioned, or interpreting options are available.",
        "Contact the provider through a channel you can use. Explain the support needed for this trip and ask who will arrange it, where to meet, and how to reach help if plans change. Keep the confirmation privately.",
        "Before leaving, prepare your communication-needs note and any tools you choose to use. Keep essential instructions and contact details available without relying only on a live internet connection.",
        "At each handoff, confirm your destination, time, meeting point, and method for receiving changes. Ask staff to communicate directly with you and to provide important information in an effective format.",
        "If an announcement or conversation is inaccessible, ask for the information again using your agreed method. If that still fails, request the provider’s accessibility contact or supervisor and ask for a workable alternative.",
      ],
      note: "This is a planning checklist, not a legal ruling or a guarantee of a particular accommodation. DOJ guidance concerns ADA-covered services; do not assume it supplies the rules for every airline, transport service, or destination. Check the applicable travel rules and provider procedures.",
      sourceLinks: [effectiveCommunication, accessibleMeetings],
    },
    {
      id: "accessible-video-calling-guide",
      title: "Accessible Video Calling Guide",
      intro:
        "Choose a calling method with the people who will use it. Compare accessibility features and privacy practices across options; no single app or product is recommended here.",
      steps: [
        "Ask participants what they need before choosing the platform: live captions, a qualified interpreter, a text channel, keyboard access, screen-reader support, or another method. Check the actual devices and features together.",
        "Arrange support and run a short test before the call. Check that captions can be read and that an interpreter’s face and hands remain visible at a useful size. Automatic captions can make meaning-changing errors; use an appropriate alternative when they are not effective.",
        "Share accessible documents in advance rather than relying only on screen sharing. During the call, describe essential visual information and make chat contributions available to participants who cannot access chat.",
        "Use a clear microphone, good lighting, and a calm background. Take turns, identify speakers, and allow time to read, interpret, and respond. Agree on a text or other accessible backup if the connection or support fails.",
        "Before any recording or transcript is created, agree on consent, access, retention, and the provider’s privacy settings. For a recording you publish with permission, check caption accuracy and include the important visual information in a descriptive transcript where needed.",
      ],
      note: "A caption button or automatic transcript is not proof of accuracy or full accessibility. Captions are synchronized text; a brief summary is not an equivalent transcript. Platform tests and participants’ feedback matter more than a feature label.",
      sourceLinks: [
        {
          label: "W3C: Accessibility of Remote Meetings",
          url: "https://www.w3.org/TR/remote-meetings/",
        },
        captions,
        transcripts,
      ],
    },
    {
      id: "business-effective-communication-audit",
      title: "Business Effective Communication Audit",
      intro:
        "Use this small review for customer-facing services. It helps identify barriers and questions for follow-up; it is not a compliance certification or an employment-law assessment.",
      steps: [
        "Walk through booking, arrival, service, payment, and follow-up. Find steps that rely only on speech, sound, images, or an inaccessible document. Include customers and appropriate companions with hearing, vision, or speech disabilities in your planning.",
        "Ask what makes communication effective for the person and the task. Offer relevant options such as accessible text, qualified interpreters or readers, real-time captions, and assistive listening support. Consider the conversation’s length, complexity, and context, not just the lowest-cost tool.",
        "Write a clear staff process for arranging support, accepting relay calls, and handling walk-in requests where possible. Do not require customers to bring someone to interpret. Train staff to recognize when an approach is failing and how to escalate it.",
        "Test a real service journey using the chosen methods, including keyboard navigation and accessible documents online. Check prerecorded captions for accuracy and link to transcripts. Seek feedback from the people affected instead of treating a vendor claim as proof.",
        "Assign a person and deadline to each barrier you find. Confirm that required auxiliary aids are not charged to the customer. Record only the information needed to arrange support, protect privacy, and revisit unresolved problems.",
      ],
      note: "DOJ guidance says ADA-covered businesses and nonprofits must provide effective communication and are encouraged to consult the person about suitable aids. State and local government services have a distinct primary-consideration rule for the person’s requested aid. Exceptions and alternative-aid duties require careful review; this checklist does not decide them.",
      sourceLinks: [
        effectiveCommunication,
        {
          label:
            "DOJ: Title III regulation, including no-surcharge rule § 36.301(c)",
          url: "https://www.ada.gov/law-and-regs/regulations/title-iii-regulations/",
        },
        captions,
        transcripts,
      ],
    },
  ];
