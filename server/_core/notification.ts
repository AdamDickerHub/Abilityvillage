import { TRPCError } from "@trpc/server";
import { ENV } from "./env";
import { confirmationEmailShell, escapeEmailHtml, sendEmail } from "./email";

export type NotificationPayload = {
  title: string;
  content: string;
  review?: {
    queueLabel: string;
    itemLabel: string;
    reviewUrl: string;
  };
};

const TITLE_MAX_LENGTH = 1200;
const CONTENT_MAX_LENGTH = 20000;
const ADMIN_APPROVAL_EMAIL = "adam.dicker@gmail.com";

const trimValue = (value: string): string => value.trim();
const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

const buildEndpointUrl = (baseUrl: string): string => {
  const normalizedBase = baseUrl.endsWith("/")
    ? baseUrl
    : `${baseUrl}/`;
  return new URL(
    "webdevtoken.v1.WebDevService/SendNotification",
    normalizedBase
  ).toString();
};

const validatePayload = (input: NotificationPayload): NotificationPayload => {
  if (!isNonEmptyString(input.title)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification title is required.",
    });
  }
  if (!isNonEmptyString(input.content)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification content is required.",
    });
  }

  const title = trimValue(input.title);
  const content = trimValue(input.content);

  if (title.length > TITLE_MAX_LENGTH) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification title must be at most ${TITLE_MAX_LENGTH} characters.`,
    });
  }

  if (content.length > CONTENT_MAX_LENGTH) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification content must be at most ${CONTENT_MAX_LENGTH} characters.`,
    });
  }

  return { title, content };
};

function inferReviewDestination(title: string): NonNullable<NotificationPayload["review"]> {
  const normalized = title.toLowerCase();
  const route = (queueLabel: string, tab: string) => ({
    queueLabel,
    itemLabel: "The submission described above",
    reviewUrl: `https://abilityvillage.com/admin?tab=${tab}`,
  });
  if (normalized.includes("contact")) return route("Contact submissions", "contact-submissions");
  if (normalized.includes("practice")) return route("Practice submissions", "submissions");
  if (normalized.includes("event")) return route("Events", "events");
  if (normalized.includes("organization") || normalized.includes("org suggestion")) return route("Organization suggestions", "org-suggestions");
  if (normalized.includes("resource proposal")) return route("Resource proposals", "resource-proposals");
  if (normalized.includes("claim")) return route("Claim requests", "claims");
  if (normalized.includes("community")) return route("Community Q&A", "community-qa");
  if (normalized.includes("review")) return route("Professional reviews", "reviews");
  if (normalized.includes("feature")) return route("Feature requests", "feature-requests");
  if (normalized.includes("newsletter")) return route("Newsletter subscribers", "newsletter");
  return route("Administrator workspace", "submissions");
}

/**
 * Dispatches a project-owner notification through the Manus Notification Service.
 * Returns `true` if the request was accepted, `false` when the upstream service
 * cannot be reached (callers can fall back to email/slack). Validation errors
 * bubble up as TRPC errors so callers can fix the payload.
 */
export async function notifyOwner(payload: NotificationPayload): Promise<boolean> {
  const { title, content } = validatePayload(payload);
  const review = payload.review ?? inferReviewDestination(title);
  const reviewText = `Review queue: ${review.queueLabel}\nSubmission: ${review.itemLabel}\nDirect review link: ${review.reviewUrl}`;

  // Keep an actionable email trail for submissions requiring administrator
  // review. This runs independently of the in-product owner notification so a
  // temporary notification-service failure does not prevent the email attempt.
  await sendEmail({
    to: ADMIN_APPROVAL_EMAIL,
    subject: `[Ability Village review] ${title}`,
    text: `${content}\n\n${reviewText}\n\nItems remain non-public unless an administrator explicitly approves them.`,
    html: confirmationEmailShell(
      "Administrator review needed",
      `<p><strong>${escapeEmailHtml(title)}</strong></p><p>${escapeEmailHtml(content)}</p><div style="margin:20px 0;padding:16px 18px;border:1px solid #cce9e7;border-radius:10px;background:#f0faf9"><p style="margin:0 0 8px"><strong>Review queue:</strong> ${escapeEmailHtml(review.queueLabel)}</p><p style="margin:0 0 12px"><strong>Submission:</strong> ${escapeEmailHtml(review.itemLabel)}</p><a href="${escapeEmailHtml(review.reviewUrl)}" style="display:inline-block;border-radius:8px;background:#0d6e6e;padding:10px 14px;color:#ffffff;text-decoration:none;font-weight:700">Open this exact submission</a></div><p>Items remain non-public unless an administrator explicitly approves them.</p>`
    ),
  });

  if (!ENV.forgeApiUrl) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Notification service URL is not configured.",
    });
  }

  if (!ENV.forgeApiKey) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Notification service API key is not configured.",
    });
  }

  const endpoint = buildEndpointUrl(ENV.forgeApiUrl);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${ENV.forgeApiKey}`,
        "content-type": "application/json",
        "connect-protocol-version": "1",
      },
      body: JSON.stringify({ title, content }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.warn(
        `[Notification] Failed to notify owner (${response.status} ${response.statusText})${
          detail ? `: ${detail}` : ""
        }`
      );
      return false;
    }

    return true;
  } catch (error) {
    console.warn("[Notification] Error calling notification service:", error);
    return false;
  }
}
