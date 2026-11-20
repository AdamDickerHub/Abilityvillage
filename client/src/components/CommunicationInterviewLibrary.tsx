import type { CSSProperties, ReactNode } from "react";
import {
  COMMUNICATION_INTERVIEW_LIBRARY_TITLE,
  COMMUNICATION_RECORDINGS,
  type CommunicationRecording,
} from "@shared/communicationInterviews";
import { COMMUNICATION_COMPANION_GUIDES } from "@shared/communicationCompanionGuides";
import { COMMUNICATION_COMPANY as company } from "@shared/communicationCompany";

const focusClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#203a5a] focus-visible:ring-offset-4";
const headingStyle: CSSProperties = {
  scrollMarginTop: "calc(var(--additional-header-height, 88px) + 24px)",
};
const externalLinkClass = `inline-flex min-h-11 min-w-11 items-center rounded-md px-2 py-2 text-base font-semibold leading-6 text-[#172c47] underline decoration-2 underline-offset-4 hover:text-[#6b4d1c] break-words ${focusClass}`;

function ExternalLink({ url, children }: { url: string; children: ReactNode }) {
  // Plain navigation only: no media, third-party thumbnails, prefetch, or tracking handlers.
  return (
    <a
      href={url}
      rel="noopener noreferrer"
      referrerPolicy="no-referrer"
      className={externalLinkClass}
    >
      {children}
    </a>
  );
}

function sourceAction(link: CommunicationRecording["links"][number]) {
  let host = "";
  try {
    host = new URL(link.url).hostname;
  } catch {
    return `Open source: ${link.label} (external)`;
  }
  if (
    host === "youtu.be" ||
    host === "www.youtube.com" ||
    host === "youtube.com"
  ) {
    return `Watch: ${link.label} (external)`;
  }
  if (host === "music.amazon.com" || host === "rss.com") {
    return `Listen: ${link.label} (external)`;
  }
  if (host.endsWith("linkedin.com"))
    return `Open clip: ${link.label} (external)`;
  if (host === "open.spotify.com") return `Open show: ${link.label} (external)`;
  return `Open episode: ${link.label} (external)`;
}

function reviewDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const date = new Date(`${value}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function RecordingCard({
  record,
  featured = false,
}: {
  record: CommunicationRecording;
  featured?: boolean;
}) {
  const isVendor = record.number === 2;
  const transcriptOnPlayer = Boolean(
    record.transcriptUrl && /youtube\.com|youtu\.be/.test(record.transcriptUrl)
  );
  const mediaLabel =
    record.kind === "audio"
      ? "Audio interview"
      : record.kind === "video"
        ? "Video recording"
        : "Episode page";
  const links = record.links.filter(
    link => link.url !== record.transcriptUrl || transcriptOnPlayer
  );

  return (
    <article
      data-testid={`communication-recording-${record.number}`}
      aria-labelledby={`communication-recording-title-${record.number}`}
      className={`min-w-0 rounded-xl border p-5 sm:p-6 ${featured ? "border-[#b5c9c4] bg-[#f0f6f3]" : isVendor ? "border-[#d5c6a9] bg-[#fcf7ed]" : "border-[#dcd5c8] bg-white"}`}
    >
      <p className="text-base font-semibold leading-7 text-[#35465a]">
        {record.number}. {mediaLabel} · {record.publisher}
      </p>
      <h4
        id={`communication-recording-title-${record.number}`}
        className="mt-2 font-serif text-2xl font-bold leading-tight text-[#172c47]"
      >
        {record.title}
      </h4>
      {isVendor && (
        <p className="mt-3 text-base font-bold leading-7 text-[#6b4d1c]">
          Vendor testimonial · founder-affiliated promotional content
        </p>
      )}
      <p className="mt-4 text-base leading-7 text-[#35465a]">
        {record.summary}
      </p>
      <p className="mt-4 border-l-2 border-[#9c8964] pl-3 text-base leading-7 text-[#35465a]">
        <span className="font-semibold text-[#172c47]">
          Commercial context:{" "}
        </span>
        {record.commercialNote ||
          "Founder/company-affiliated discussion; not an independent product evaluation or an Ability Village endorsement."}
      </p>
      <div className="mt-5 border-t border-[#dcd5c8] pt-4">
        <p className="text-base leading-7 text-[#35465a]">
          <span className="font-semibold text-[#172c47]">
            Captions and text access:{" "}
          </span>
          {record.captionStatus ||
            "Caption availability and accuracy have not been independently verified."}
        </p>
        {record.transcriptUrl ? (
          <div className="mt-2">
            <ExternalLink url={record.transcriptUrl}>
              {transcriptOnPlayer
                ? "Open provider transcript controls (external)"
                : "Read the publisher’s transcript (external)"}
            </ExternalLink>
          </div>
        ) : (
          <p className="mt-3 text-base leading-7 text-[#35465a]">
            No separate transcript link has been verified. The original text
            summary above is a brief overview, not a transcript or an equivalent
            replacement for the recording.
          </p>
        )}
        {links.length > 0 && (
          <ul
            aria-label={`External recording sources for item ${record.number}`}
            className="mt-3 flex flex-col items-start gap-2"
          >
            {links.map(link => (
              <li
                key={`${link.url}-${link.label}`}
                className="max-w-full min-w-0"
              >
                <ExternalLink url={link.url}>{sourceAction(link)}</ExternalLink>
              </li>
            ))}
          </ul>
        )}
      </div>
      <details className="mt-4 border-t border-[#dcd5c8] pt-3">
        <summary
          className={`min-h-11 cursor-pointer rounded-md px-2 py-2 text-base font-semibold leading-7 text-[#172c47] ${focusClass}`}
        >
          Source-review notes for item {record.number}
        </summary>
        <div className="mt-2 space-y-3 px-2 text-base leading-7 text-[#35465a]">
          <p>
            <span className="font-semibold text-[#172c47]">
              {record.verified
                ? "Recording identity reviewed"
                : "Recording identity not yet confirmed"}
            </span>
            {record.reviewedAt && <> · {reviewDate(record.reviewedAt)}</>}. This
            status does not verify caption quality, product effectiveness, or
            permission to reuse the recording.
          </p>
          <p>
            {record.verificationNote ||
              "No additional source-review notes are available."}
          </p>
        </div>
      </details>
    </article>
  );
}

const recordingGroups = [
  {
    id: "communication-featured-interview",
    title: "Featured interview",
    numbers: [1],
    description:
      "Start with this conversation about everyday communication access and designing with the people affected.",
  },
  {
    id: "communication-carelab-series",
    title: "CareLab: a three-part pathway",
    numbers: [3, 4, 5],
    description:
      "Read or watch the three installments in order, from communication barriers to travel experiences and technology discussions.",
  },
  {
    id: "communication-vendor-testimonial",
    title: "Vendor testimonial — a separate perspective",
    numbers: [2],
    description:
      "This promotional account of a vendor relationship is separate from the interview pathway. It is not an independent test, comparison, or recommendation.",
  },
  {
    id: "communication-podcast-interviews",
    title: "Audio interviews and podcast episodes",
    numbers: [6, 7, 8],
    description:
      "The supplied library lists these three as audio interviews. Publisher video versions were also located for the ListenUp! episodes; each card identifies the reviewed format and the limits of the source review.",
  },
] as const;

export default function CommunicationInterviewLibrary() {
  return (
    <section
      aria-labelledby="interview-library"
      data-testid="communication-interview-library"
      className="border-y border-[#dcd5c8] bg-[#faf8f2] py-12 text-base sm:py-16"
    >
      <div className="container max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-base font-semibold text-[#6b4d1c]">
            Watch, listen, or start with text
          </p>
          <h2
            id="interview-library"
            tabIndex={-1}
            style={headingStyle}
            className={`mt-2 font-serif text-3xl font-bold leading-tight text-[#172c47] sm:text-4xl ${focusClass}`}
          >
            {COMMUNICATION_INTERVIEW_LIBRARY_TITLE}
          </h2>
          <p className="mt-4 text-base leading-7 text-[#35465a]">
            Explore original text summaries, publisher transcript links where
            verified, and four practical communication guides. You do not need
            an Ability Village account. This library adds no forms, analytics,
            or new data collection, and does not save your choices.
          </p>
          <p className="mt-4 text-base leading-7 text-[#35465a]">
            Nothing plays or loads from a recording provider here. External
            links take you to another website, where the provider’s privacy
            practices, cookies, account requirements, and accessibility apply.
            Some destinations may be unavailable or require sign-in.
          </p>
          <p className="mt-4 text-base leading-7 text-[#35465a]">
            These recordings include founders or company representatives
            discussing Hi There Solutions and other commercial services.
            Inclusion is not an Ability Village endorsement, an independent
            product evaluation, or a recommendation that one tool is right for
            everyone.
          </p>
          <p className="mt-4 text-base leading-7 text-[#35465a]">
            Caption tracks have not been independently verified for completeness
            and accuracy, and reuse permission has not been established. We link
            to providers instead of embedding players, copying recordings, or
            republishing their transcripts. Our summaries are overviews, not
            full text alternatives.
          </p>
          <a
            href="#communication-companion-guides"
            className={`mt-4 ${externalLinkClass}`}
          >
            Go to the four original practical guides
          </a>
        </div>

        <section
          aria-labelledby="communication-app-access"
          data-testid="communication-company-apps"
          className="mt-8 max-w-3xl rounded-xl border border-[#b5c9c4] bg-white p-5 sm:p-6"
        >
          <div className="flex items-center gap-5">
            <a
              href={company.featuresUrl}
              aria-label="Explore Hi There Solutions’ communication apps and features (external website)"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              data-testid="communication-company-logo-link"
              className={`inline-flex min-h-11 min-w-11 shrink-0 rounded-md p-2 ${focusClass}`}
            >
              <img
                src={company.logoSrc}
                alt={company.logoAlt}
                width={company.logoWidth}
                height={company.logoHeight}
                loading="lazy"
                decoding="async"
                className="h-auto w-20 object-contain"
                data-testid="communication-company-logo"
              />
            </a>
            <div className="min-w-0">
              <p className="text-base font-semibold text-[#6b4d1c]">
                Communication app access
              </p>
              <h3
                id="communication-app-access"
                className="mt-1 font-serif text-2xl font-bold leading-tight text-[#172c47]"
              >
                {company.name}
              </h3>
            </div>
          </div>
          <p className="mt-4 text-base leading-7 text-[#35465a]">
            Explore live captions and speech-to-text options described by Hi
            There Solutions. Check app availability, device support, costs and
            privacy with the provider.
          </p>
          <div className="mt-3 flex flex-col items-start gap-2">
            <ExternalLink url={company.featuresUrl}>
              Explore the apps and communication features (external)
            </ExternalLink>
            {company.apps.map(app => (
              <ExternalLink key={app.url} url={app.url}>
                {app.name} — App Store (iPhone/iPad, external)
              </ExternalLink>
            ))}
          </div>
          <p className="mt-4 border-l-2 border-[#9c8964] pl-3 text-base leading-7 text-[#35465a]">
            John and Chase Prieve are co-founders of Hi There Solutions.
            Founder-affiliated resource; not an Ability Village endorsement.
            Features are provider-described, not independently
            accessibility-certified.
          </p>
          <p className="mt-3 text-sm leading-6 text-[#35465a]">
            App links and official logo last reviewed:{" "}
            <time dateTime={company.reviewedAt}>
              {reviewDate(company.reviewedAt)}
            </time>
            .
          </p>
        </section>

        {COMMUNICATION_RECORDINGS.length === 0 && (
          <p className="mt-8 rounded-xl border border-[#dcd5c8] bg-white p-5 text-base leading-7 text-[#35465a]">
            Recording reviews are not yet available. Use the original practical
            guides below; no caption or transcript availability is assumed.
          </p>
        )}
        <div className="mt-10 space-y-10">
          {recordingGroups.map(group => {
            const records = group.numbers.flatMap(number => {
              const record = COMMUNICATION_RECORDINGS.find(
                item => item.number === number
              );
              return record ? [record] : [];
            });
            if (records.length === 0) return null;
            return (
              <section key={group.id} aria-labelledby={group.id}>
                <h3
                  id={group.id}
                  className="font-serif text-2xl font-bold leading-tight text-[#172c47] sm:text-3xl"
                >
                  {group.title}
                </h3>
                <p className="mt-3 max-w-3xl text-base leading-7 text-[#35465a]">
                  {group.description}
                </p>
                <div
                  className={`mt-5 grid gap-5 ${records.length > 1 ? "lg:grid-cols-3" : ""}`}
                >
                  {records.map(record => (
                    <RecordingCard
                      key={record.number}
                      record={record}
                      featured={record.number === 1}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <section
          aria-labelledby="communication-companion-guides"
          className="mt-12 border-t border-[#dcd5c8] pt-10"
        >
          <h3
            id="communication-companion-guides"
            tabIndex={-1}
            style={headingStyle}
            className={`font-serif text-2xl font-bold leading-tight text-[#172c47] sm:text-3xl ${focusClass}`}
          >
            Four original practical guides
          </h3>
          <p className="mt-3 max-w-3xl text-base leading-7 text-[#35465a]">
            These are original Ability Village planning guides informed by
            official DOJ and W3C accessibility guidance, not statements by Chase
            Prieve or advice taken from the recordings. They are general
            information, not medical or legal advice. Make any personal notes
            privately, outside this website.
          </p>
          <p className="mt-3 max-w-3xl text-base leading-7 text-[#35465a]">
            Open a guide to read its steps and source links. No answers,
            diagnosis details, or personal information are requested or stored.
          </p>
          <div className="mt-6 space-y-4">
            {COMMUNICATION_COMPANION_GUIDES.map(guide => (
              <details
                key={guide.id}
                id={guide.id}
                className="min-w-0 rounded-xl border border-[#dcd5c8] bg-white"
              >
                <summary
                  className={`min-h-11 cursor-pointer rounded-xl px-5 py-4 text-base font-bold leading-7 text-[#172c47] hover:bg-[#f3efe5] sm:px-6 ${focusClass}`}
                >
                  {guide.title}
                </summary>
                <div className="space-y-4 border-t border-[#dcd5c8] px-5 py-5 text-base leading-7 text-[#35465a] sm:px-6">
                  <p>{guide.intro}</p>
                  <ol className="list-decimal space-y-3 pl-6 marker:font-semibold marker:text-[#172c47]">
                    {guide.steps.map((step, index) => (
                      <li key={index} className="pl-1">
                        {step}
                      </li>
                    ))}
                  </ol>
                  {guide.example && (
                    <p className="rounded-lg border border-[#dcd5c8] bg-[#f3efe5] p-4">
                      {guide.example}
                    </p>
                  )}
                  <p>{guide.note}</p>
                  <div className="border-t border-[#dcd5c8] pt-4">
                    <p className="font-semibold text-[#172c47]">
                      Official sources for this guide
                    </p>
                    <ul className="mt-2 flex flex-col items-start gap-2">
                      {guide.sourceLinks.map(source => (
                        <li key={source.url} className="max-w-full min-w-0">
                          <ExternalLink url={source.url}>
                            {source.label} (external)
                          </ExternalLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
