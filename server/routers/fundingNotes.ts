import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { confirmationEmailShell, escapeEmailHtml, sendEmail } from "../_core/email";
import { protectedProcedure, router } from "../_core/trpc";

export const fundingNotesRouter = router({
  emailToSelf: protectedProcedure
    .input(z.object({
      notes: z.string().trim().min(1, "Add a note before sending.").max(5000),
      privacyConfirmed: z.literal(true),
      pathwayContext: z.string().trim().min(1).max(240),
    }))
    .mutation(async ({ ctx, input }) => {
      const accountEmail = ctx.user.email;
      if (!accountEmail) throw new TRPCError({ code: "BAD_REQUEST", message: "Your account needs an email address before notes can be sent." });
      const notes = escapeEmailHtml(input.notes).replace(/\n/g, "<br/>");
      const context = escapeEmailHtml(input.pathwayContext);
      const delivered = await sendEmail({
        to: accountEmail,
        subject: "Your private Funding Pathway Finder notes",
        text: `Funding Pathway Finder context: ${input.pathwayContext}\n\nYour notes:\n${input.notes}\n\nYou explicitly asked Ability Village to send these notes to your own account email. This email is informational planning support, not an application, eligibility determination, legal, financial, or tax advice. Delete the email when you no longer need it.`,
        html: confirmationEmailShell(
          "Your private Funding Pathway Finder notes",
          `<p>You explicitly asked Ability Village to send these notes to your own account email. They are not stored by this feature after delivery.</p><p><strong>Funding Finder context:</strong> ${context}</p><p><strong>Your notes:</strong><br/>${notes}</p><p style="margin-top:24px;padding:14px;background:#f0fdfa;border-radius:10px"><strong>Privacy reminder:</strong> This email is informational planning support, not an application, eligibility determination, legal, financial, or tax advice. Delete it when you no longer need it, especially if it contains personal details.</p>`
        ),
      });
      if (!delivered) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Your notes could not be emailed. Please try again later or print the results." });
      return { delivered: true } as const;
    }),
});
