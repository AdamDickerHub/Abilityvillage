import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { confirmationEmailShell, escapeEmailHtml, sendEmail } from "../_core/email";
import { TRPCError } from "@trpc/server";

const responseSchema = z.object({
  note: z.string().max(2_000).default(""),
  rating: z.enum(["good-fit", "follow-up", "concern", ""]).default(""),
});

const therapistSchema = z.object({
  name: z.string().max(256).default(""),
  specialty: z.string().max(256).default(""),
  location: z.string().max(256).default(""),
  notes: z.string().max(4_000).default(""),
  checked: z.array(z.string().max(128)).max(80).default([]),
  responses: z.record(z.string().max(128), responseSchema).default({}),
});

const includedSectionsSchema = z.object({
  providerDetails: z.boolean(),
  decisionRatings: z.boolean(),
  responseNotes: z.boolean(),
  overallNotes: z.boolean(),
}).refine(value => Object.values(value).some(Boolean), { message: "Choose at least one section to include." });

function countRatings(responses: Record<string, z.infer<typeof responseSchema>>) {
  return Object.values(responses).reduce((counts, response) => {
    if (response.rating) counts[response.rating] += 1;
    return counts;
  }, { "good-fit": 0, "follow-up": 0, concern: 0 } as Record<"good-fit" | "follow-up" | "concern", number>);
}

export const therapistComparisonRouter = router({
  shareByEmail: protectedProcedure
    .input(z.object({
      recipientEmail: z.string().email().max(320),
      recipientName: z.string().max(128).optional(),
      privacyConfirmed: z.literal(true),
      includedSections: includedSectionsSchema,
      therapists: z.array(therapistSchema).max(3),
    }))
    .mutation(async ({ ctx, input }) => {
      const populated = input.therapists.filter(therapist => Boolean(
        therapist.name || therapist.specialty || therapist.location || therapist.notes || therapist.checked.length || Object.keys(therapist.responses).length
      ));
      if (populated.length === 0) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Add at least one provider or comparison note before sending." });
      }

      const sections = populated.map((therapist, index) => {
        const providerLabel = therapist.name || therapist.specialty || `Provider ${index + 1}`;
        const ratings = countRatings(therapist.responses);
        const responseNotes = Object.values(therapist.responses).filter(response => response.note.trim()).map(response => `<li>${escapeEmailHtml(response.note)}</li>`).join("");
        const blocks: string[] = [`<h2 style="font-size:18px;color:#0c343d;margin:24px 0 8px">${escapeEmailHtml(providerLabel)}</h2>`];

        if (input.includedSections.providerDetails) {
          const detailRows = [
            therapist.specialty && `<strong>Specialty / clinic:</strong> ${escapeEmailHtml(therapist.specialty)}`,
            therapist.location && `<strong>Location:</strong> ${escapeEmailHtml(therapist.location)}`,
            therapist.checked.length > 0 && `<strong>Questions marked asked:</strong> ${therapist.checked.length}`,
          ].filter(Boolean);
          if (detailRows.length) blocks.push(`<p>${detailRows.join("<br/>")}</p>`);
        }
        if (input.includedSections.decisionRatings) {
          blocks.push(`<p><strong>Decision signals:</strong> ${ratings["good-fit"]} good fit · ${ratings["follow-up"]} ask more · ${ratings.concern} concern</p>`);
        }
        if (input.includedSections.responseNotes && responseNotes) {
          blocks.push(`<p><strong>Selected response notes:</strong></p><ul>${responseNotes}</ul>`);
        }
        if (input.includedSections.overallNotes && therapist.notes.trim()) {
          blocks.push(`<p><strong>Overall notes:</strong><br/>${escapeEmailHtml(therapist.notes).replace(/\n/g, "<br/>")}</p>`);
        }
        return blocks.join("");
      }).join("");

      const recipientGreeting = input.recipientName?.trim() ? `Hi ${escapeEmailHtml(input.recipientName.trim())},` : "Hello,";
      const senderName = ctx.user.name ? escapeEmailHtml(ctx.user.name) : "A family using Ability Village";
      const html = confirmationEmailShell(
        "Private therapist comparison summary",
        `<p>${recipientGreeting}</p><p>${senderName} has chosen to share a private therapist comparison summary with you. The sender explicitly selected the information below. Please treat it as confidential and do not forward it without their permission.</p>${sections}<p style="margin-top:24px;padding:14px;background:#f0fdfa;border-radius:10px"><strong>Privacy reminder:</strong> This email is a family decision-support summary, not a clinical record or professional recommendation. If you no longer need it, delete the email and any downloaded or printed copy.</p>`
      );
      const text = `A family using Ability Village has shared a private therapist comparison summary with you. Please treat it as confidential and do not forward it without permission.\n\n${populated.map((therapist, index) => {
        const ratings = countRatings(therapist.responses);
        const label = therapist.name || therapist.specialty || `Provider ${index + 1}`;
        const lines = [`${label}`];
        if (input.includedSections.providerDetails) lines.push(`Specialty: ${therapist.specialty || "—"}`, `Location: ${therapist.location || "—"}`, `Questions marked asked: ${therapist.checked.length}`);
        if (input.includedSections.decisionRatings) lines.push(`Decision signals: ${ratings["good-fit"]} good fit · ${ratings["follow-up"]} ask more · ${ratings.concern} concern`);
        if (input.includedSections.responseNotes) lines.push(...Object.values(therapist.responses).map(response => response.note).filter(Boolean));
        if (input.includedSections.overallNotes && therapist.notes) lines.push(`Overall notes: ${therapist.notes}`);
        return lines.join("\n");
      }).join("\n\n")}\n\nThis is a family decision-support summary, not clinical advice.`;

      const delivered = await sendEmail({
        to: input.recipientEmail,
        subject: "Private therapist comparison summary from Ability Village",
        html,
        text,
      });
      if (!delivered) {
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "The private summary could not be delivered. Please try again later or use the print option." });
      }
      return { delivered: true };
    }),
});
