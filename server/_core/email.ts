import { ENV } from "./env";

type EmailMessage = {
  to: string;
  subject: string;
  html: string;
  text: string;
};

export const escapeEmailHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Sends a non-fatal transactional email through Resend. */
export async function sendEmail(message: EmailMessage): Promise<boolean> {
  if (!ENV.resendApiKey || !ENV.resendFromEmail) {
    console.warn("[Email] Confirmation email skipped because Resend is not configured.");
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${ENV.resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from: ENV.resendFromEmail, ...message }),
    });

    if (!response.ok) {
      console.warn(`[Email] Resend rejected confirmation delivery (${response.status}).`);
      return false;
    }
    return true;
  } catch (error) {
    console.warn("[Email] Confirmation delivery failed:", error);
    return false;
  }
}

export function confirmationEmailShell(title: string, body: string) {
  return `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1f2937;line-height:1.6"><div style="background:#087b7e;padding:24px;border-radius:18px 18px 0 0"><div style="font-size:22px;font-weight:700;color:#fff">Ability Village</div><div style="font-size:13px;color:#d8f3f2">Your trusted source for answers, resources and support.</div></div><div style="padding:28px;border:1px solid #dbe4e8;border-top:0;border-radius:0 0 18px 18px"><h1 style="font-size:24px;color:#0c343d;margin-top:0">${title}</h1>${body}<p style="margin-top:24px;color:#52616b;font-size:13px">Questions? Reply to this email or contact <a href="mailto:info@abilityvillage.com" style="color:#087b7e">info@abilityvillage.com</a>.</p></div></div>`;
}
