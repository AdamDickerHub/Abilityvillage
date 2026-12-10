import { z } from "zod";
import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import { createClient } from "@supabase/supabase-js";
import { sdk } from "./_core/sdk";
import { ENV } from "./_core/env";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import {
  createPracticeSubmission,
  getPracticeSubmissions,
  updateSubmissionStatus,
  getApprovedListings,
  getPublishedBlogPosts,
  getBlogPostBySlug,
  getBlogPostBySlugAdmin,
  getAllBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  updateBlogPostCoverImage,
  getSavedListings,
  saveListing,
  removeSavedListing,
  getAllUsers,
  createClaimRequest,
  getClaimRequests,
  updateClaimStatus,
  getApprovedClaimListingIds,
  getApprovedClaimByUserId,
  createNewsletterSubscriber,
  confirmNewsletterSubscriber,
  unsubscribeNewsletter,
  getAllNewsletterSubscribers,
  getNewsletterSubscriberCount,
  getUserByEmail,
  getRecentOutrankDeliveryReceipts,
  recordOutrankDeliveryReceipt,
  getDb,
  readPublicData,
} from "./db";
import { notifyOwner, sendApplicantDecisionEmail } from "./_core/notification";
import { fcpRouter } from "./routers/fcp";
import { eventsRouter } from "./routers/events";
import { speechRouter } from "./routers/speech";
import { speechAudioRouter } from "./routers/speechAudio";
import { directoryRouter } from "./routers/directory";
import { directoryProvenanceRouter } from "./routers/directoryProvenance";
import { communityRouter } from "./routers/community";
import { aiSearchRouter } from "./routers/aiSearch";
import { reviewsRouter } from "./routers/reviews";
import { iepAnalyzerRouter } from "./routers/iepAnalyzer";
import { conditionNewsRouter } from "./routers/conditionNews";
import { cmsRouter } from "./routers/cms";
import { therapistComparisonRouter } from "./routers/therapistComparison";
import { canadaCoverageRouter } from "./routers/canadaCoverage";
import { approvalsRouter } from "./routers/approvals";
import { migrationCommunityRouter } from "./routers/migrationCommunity";
import { downloadsRouter } from "./routers/downloads";
import { fundraisingRouter } from "./routers/fundraising";
import { sponsorshipRouter } from "./routers/sponsorship";
import { sponsorshipPaymentsRouter } from "./routers/sponsorshipPayments";
import { hubDescriptionExperimentRouter } from "./routers/hubDescriptionExperiment";
import { hubPathwaysRouter } from "./routers/hubPathways";
import { fundingNotesRouter } from "./routers/fundingNotes";
import { resourceProposalsRouter } from "./routers/resourceProposals";
import { resourceConcernsRouter } from "./routers/resourceConcerns";
import { podcastsRouter } from "./routers/podcasts";
import { podcastEpisodesRouter } from "./routers/podcastEpisodes";
import { caregiverToolkitRouter } from "./routers/caregiverToolkit";
import { dentalAccessRouter } from "./routers/dentalAccess";
import { dentistryReviewRouter } from "./routers/dentistryReview";
import { nyDentalWorkbookRouter } from "./routers/nyDentalWorkbook";
import { veteransDirectoryRouter } from "./routers/veteransDirectory";
import { clientTelemetryRouter } from "./routers/clientTelemetry";
import { siteAnnouncementsRouter } from "./routers/siteAnnouncements";
import { onePagerInsightsRouter } from "./routers/onePagerInsights";
import { onePagerLeadsRouter } from "./routers/onePagerLeads";
import { hubTaskInsightsRouter } from "./routers/hubTaskInsights";
import { pageInterestRouter } from "./routers/pageInterest";
import { magazineEditorialIntakeRouter } from "./routers/magazineEditorialIntake";
import { memberSignupRouter } from "./routers/memberSignup";
import { storyStudioRouter } from "./routers/storyStudio";
import { brandAuthorizationRouter } from "./routers/brandAuthorization";
import { storagePut } from "./storage";
import { invokeLLM } from "./_core/llm";
import { isHoneypotTriggered } from "./_core/antiSpam";
import { confirmationEmailShell, escapeEmailHtml, sendEmail } from "./_core/email";
import { requireCmsScope } from "./cmsPermissions";
import { hashOutrankToken, issueOutrankToken, OUTRANK_TOKEN_SETTING_KEY } from "./outrankToken";
import { parseOutrankMarkdownDraft } from "./outrankDraftRecovery";
import { contactSubmissions, newsletterSubscribers, savedDirectorySearches, userLocationPreferences, volunteerApplications } from "../drizzle/schema";
import { desc, eq, sql } from "drizzle-orm";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin only" });
  return next({ ctx });
});

const editorProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin" && ctx.user.role !== "editor") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Editor access required" });
  }
  return next({ ctx });
});

const siteContentProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  await requireCmsScope(ctx.user, "site_content");
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  brandAuthorization: brandAuthorizationRouter,
  fcp: fcpRouter,
  events: eventsRouter,
  speech: speechRouter,
  speechAudio: speechAudioRouter,
  directory: directoryRouter,
  directoryProvenance: directoryProvenanceRouter,
  community: communityRouter,
  aiSearch: aiSearchRouter,
  reviews: reviewsRouter,
  iepAnalyzer: iepAnalyzerRouter,
  conditionNews: conditionNewsRouter,
  cms: cmsRouter,
  therapistComparison: therapistComparisonRouter,
  canadaCoverage: canadaCoverageRouter,
  approvals: approvalsRouter,
  migrationCommunity: migrationCommunityRouter,
  downloads: downloadsRouter,
  fundraising: fundraisingRouter,
  sponsorship: sponsorshipRouter,
  sponsorshipPayments: sponsorshipPaymentsRouter,
  hubDescriptionExperiment: hubDescriptionExperimentRouter,
  hubPathways: hubPathwaysRouter,
  fundingNotes: fundingNotesRouter,
  resourceProposals: resourceProposalsRouter,
  resourceConcerns: resourceConcernsRouter,
  podcasts: podcastsRouter,
  podcastEpisodes: podcastEpisodesRouter,
  caregiverToolkit: caregiverToolkitRouter,
  dentalAccess: dentalAccessRouter,
  dentistryReview: dentistryReviewRouter,
  nyDentalWorkbook: nyDentalWorkbookRouter,
  veteransDirectory: veteransDirectoryRouter,
  clientTelemetry: clientTelemetryRouter,
  siteAnnouncements: siteAnnouncementsRouter,
  onePagerInsights: onePagerInsightsRouter,
  onePagerLeads: onePagerLeadsRouter,
  hubTaskInsights: hubTaskInsightsRouter,
  pageInterest: pageInterestRouter,
  magazineEditorialIntake: magazineEditorialIntakeRouter,
  memberSignup: memberSignupRouter,
  storyStudio: storyStudioRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),

    /**
     * Legacy login for users migrating from the previous site.
     * Verifies credentials against the Supabase project that powered
     * the previous site, then issues an Ability Village session cookie so the
     * user can continue without creating a new account.
     */
    legacyLogin: publicProcedure
      .input(z.object({
        email: z.string().email().max(320),
        password: z.string().min(1).max(256),
      }))
      .mutation(async ({ input, ctx }) => {
        if (!ENV.supabaseUrl || !ENV.supabaseServiceRoleKey) {
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Legacy login not configured" });
        }

        // Use Supabase admin client to verify the password
        const supabase = createClient(ENV.supabaseUrl, ENV.supabaseServiceRoleKey, {
          auth: { autoRefreshToken: false, persistSession: false },
        });

        // Sign in with email+password using the Supabase auth API
        const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
          email: input.email,
          password: input.password,
        });

        if (authError || !authData.user) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Invalid email or password. Please check your credentials and try again.",
          });
        }

        const supabaseUser = authData.user;
        const email = supabaseUser.email ?? input.email;
        const displayName =
          (supabaseUser.user_metadata?.display_name as string | undefined) ??
          (supabaseUser.user_metadata?.full_name as string | undefined) ??
          email.split("@")[0];

        // Use the Supabase UUID as the openId — prefixed to avoid collisions
        // with Manus openIds.
        const openId = `snh_${supabaseUser.id}`;

        // Check if this user already has an Ability Village account (by openId or email)
        let existingUser = await getUserByEmail(email);
        const effectiveOpenId = existingUser?.openId ?? openId;

        await (await import("./db")).upsertUser({
          openId: effectiveOpenId,
          name: displayName,
          email,
          loginMethod: "legacy_specialneeds",
          lastSignedIn: new Date(),
        });

        const sessionToken = await sdk.createSessionToken(effectiveOpenId, {
          name: displayName,
          expiresInMs: ONE_YEAR_MS,
        });

        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });

        return { success: true, name: displayName, email };
      }),
  }),

  practice: router({
    submit: publicProcedure
      .input(z.object({
        firstName: z.string().min(1).max(128),
        lastName: z.string().min(1).max(128),
        email: z.string().email().max(320),
        phone: z.string().max(32).optional(),
        organization: z.string().max(256).optional(),
        title: z.string().max(128).optional(),
        practiceType: z.enum(["therapist","psychologist","physician","dentist","social_worker","educator","advocate","organization","foster_agency","other"]),
        specialties: z.string().max(1000).optional(),
        conditions: z.string().max(2000).optional(),
        address: z.string().max(512).optional(),
        city: z.string().max(128).optional(),
        state: z.string().max(64).optional(),
        country: z.enum(["usa","canada","uk","europe"]),
        postalCode: z.string().max(20).optional(),
        lat: z.string().max(32).optional(),
        lng: z.string().max(32).optional(),
        website: z.string().max(512).optional(),
        bio: z.string().max(3000).optional(),
        imageUrl: z.string().max(512).optional(),
        imageKey: z.string().max(512).optional(),
        websiteConfirm: z.string().max(512).optional(),
      }))
      .mutation(async ({ input }) => {
        if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
        const { websiteConfirm: _websiteConfirm, ...submission } = input;
        await createPracticeSubmission({ ...submission, status: "pending" });
        // Notify owner
        await notifyOwner({
          title: "New Practice Submission",
          content: `${input.firstName} ${input.lastName} (${input.email}) submitted a ${input.practiceType} listing from ${input.city ?? "unknown"}, ${input.country.toUpperCase()}.`,
        });
        const listingName = escapeEmailHtml(input.organization ?? `${input.firstName} ${input.lastName}`);
        const location = escapeEmailHtml([input.city, input.state, input.country.toUpperCase()].filter(Boolean).join(", "));
        void sendEmail({
          to: input.email,
          subject: "We received your Ability Village listing submission",
          text: `Thank you, ${input.firstName}. We received your listing submission for ${input.organization ?? `${input.firstName} ${input.lastName}`} and it is under review. We will follow up within 3–5 business days.`,
          html: confirmationEmailShell("Your listing is under review", `<p>Thank you, ${escapeEmailHtml(input.firstName)}. We received your listing submission for <strong>${listingName}</strong>.</p><p>Our team will review it within 3–5 business days. Once approved, your listing will appear in Ability Village.</p><p><strong>Location:</strong> ${location}</p>`),
        });
        return { success: true };
      }),

    // Upload a logo/photo for a practice submission — returns the storage URL
    uploadImage: publicProcedure
      .input(z.object({
        filename: z.string().max(256),
        mimeType: z.string().max(64),
        base64Data: z.string().max(5_000_000), // ~3.75 MB raw file
      }))
      .mutation(async ({ input }) => {
        const buffer = Buffer.from(input.base64Data, "base64");
        const ext = input.filename.split(".").pop() ?? "jpg";
        const { key, url } = await storagePut(
          `practice-logos/${Date.now()}.${ext}`,
          buffer,
          input.mimeType,
        );
        return { key, url };
      }),

    getApproved: publicProcedure.query(async () => getApprovedListings()),

    getAll: adminProcedure
      .input(z.object({ status: z.enum(["pending","approved","rejected","all"]).optional() }))
      .query(async ({ input }) => {
        const status = input.status === "all" || !input.status ? undefined : input.status;
        return getPracticeSubmissions(status);
      }),

    updateStatus: adminProcedure
      .input(z.object({ id: z.number(), status: z.enum(["approved","rejected"]), adminNotes: z.string().max(3_000).optional() }).superRefine((value, ctx) => {
        if (value.status === "rejected" && !value.adminNotes?.trim()) ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." });
      }))
      .mutation(async ({ input }) => {
        const submission = (await getPracticeSubmissions()).find((item) => item.id === input.id);
        if (!submission) throw new TRPCError({ code: "NOT_FOUND", message: "Practice submission not found." });
        await updateSubmissionStatus(input.id, input.status, input.adminNotes);
        // Notify owner of status change
        await notifyOwner({
          title: `Submission ${input.status === "approved" ? "Approved" : "Rejected"}`,
          content: `Submission #${input.id} has been ${input.status}. ${input.adminNotes ? `Notes: ${input.adminNotes}` : ""}`,
        });
        const emailDelivered = submission.status === "pending"
          ? await sendApplicantDecisionEmail({
              to: submission.email,
              recipientName: submission.firstName,
              submissionLabel: `directory listing submission for ${submission.organization ?? `${submission.firstName} ${submission.lastName}`}`,
              decision: input.status,
              nextSteps: input.status === "approved"
                ? "Your listing has been approved and will now be available in the Ability Village directory."
                : "You are welcome to reply with corrections or additional details if they would help a future review.",
              decisionNote: input.adminNotes,
            })
          : false;
        return { success: true, emailDelivered };
      }),
  }),

  volunteers: router({
    submitApplication: publicProcedure
      .input(z.object({
        name: z.string().trim().min(2).max(256),
        email: z.string().trim().email().max(320),
        phone: z.string().trim().max(50).optional(),
        country: z.string().trim().min(2).max(128),
        stateProvince: z.string().trim().max(128).optional(),
        city: z.string().trim().max(128).optional(),
        interests: z.array(z.string().trim().min(2).max(80)).min(1).max(8),
        availability: z.string().trim().min(2).max(256),
        accessibilityNotes: z.string().trim().max(2_000).optional(),
        experience: z.string().trim().max(2_000).optional(),
        message: z.string().trim().max(2_000).optional(),
        privacyConfirmed: z.literal(true),
        websiteConfirm: z.string().max(512).optional(),
      }))
      .mutation(async ({ input }) => {
        if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Volunteer applications are temporarily unavailable." });
        const result = await db.insert(volunteerApplications).values({
          name: input.name,
          email: input.email,
          phone: input.phone || null,
          country: input.country,
          stateProvince: input.stateProvince || null,
          city: input.city || null,
          interests: JSON.stringify(input.interests),
          availability: input.availability,
          accessibilityNotes: input.accessibilityNotes || null,
          experience: input.experience || null,
          message: input.message || null,
          privacyConfirmed: true,
          status: "pending",
        });
        const applicationId = Number(result[0].insertId);
        let ownerNotificationDelivered = false;
        try {
          ownerNotificationDelivered = await notifyOwner({
            title: "New volunteer application requires review",
            content: `${input.name} (${input.email}) applied to volunteer from ${[input.city, input.stateProvince, input.country].filter(Boolean).join(", ")}. Interests: ${input.interests.join(", ")}.`,
            review: {
              queueLabel: "Volunteer applications",
              itemLabel: `${input.name} — volunteer application #${applicationId}`,
              reviewUrl: `https://abilityvillage.com/admin?tab=volunteer-applications&application=${applicationId}`,
            },
          });
        } catch (error) {
          console.warn("[Volunteers] Owner notification failed after private application persistence", error);
        }
        void sendEmail({
          to: input.email,
          subject: "We received your Ability Village volunteer application",
          text: `Thank you, ${input.name}. Your volunteer application is private and is now under review. This application does not automatically place you in a volunteer role. We will contact you after a team member has reviewed it. Questions? Contact info@abilityvillage.com.`,
          html: confirmationEmailShell("Your volunteer application is under review", `<p>Thank you, ${escapeEmailHtml(input.name)}. We received your volunteer application.</p><p>Your application is private and is now under review. It does not automatically place you in a volunteer role. A team member will contact you after a review.</p><p>Questions? Contact <a href="mailto:info@abilityvillage.com">info@abilityvillage.com</a>.</p>`),
        });
        return { success: true, applicationId, ownerNotificationDelivered };
      }),

    adminListApplications: adminProcedure
      .input(z.object({ status: z.enum(["pending", "approved", "rejected", "all"]).default("pending") }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return [];
        return db.select().from(volunteerApplications).where(input.status === "all" ? undefined : eq(volunteerApplications.status, input.status)).orderBy(desc(volunteerApplications.createdAt)).limit(250);
      }),

    adminReviewApplication: adminProcedure
      .input(z.object({
        id: z.number().int().positive(),
        status: z.enum(["approved", "rejected"]),
        adminNotes: z.string().trim().max(3_000).optional(),
      }).superRefine((value, ctx) => {
        if (value.status === "rejected" && !value.adminNotes) ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." });
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Volunteer applications are temporarily unavailable." });
        const [application] = await db.select().from(volunteerApplications).where(eq(volunteerApplications.id, input.id)).limit(1);
        if (!application) throw new TRPCError({ code: "NOT_FOUND", message: "Volunteer application not found." });
        await db.update(volunteerApplications).set({
          status: input.status,
          adminNotes: input.adminNotes || null,
          reviewedByUserId: ctx.user.id,
          reviewedAt: new Date(),
        }).where(eq(volunteerApplications.id, input.id));
        const emailDelivered = application.status === "pending" ? await sendApplicantDecisionEmail({
          to: application.email,
          recipientName: application.name,
          submissionLabel: "Ability Village volunteer application",
          decision: input.status,
          decisionNote: input.adminNotes,
          nextSteps: input.status === "approved"
            ? "This approval confirms that your application may move forward. It does not automatically assign a role; our team will contact you about appropriate next steps and any program-specific screening or training."
            : "You may reply with updated information or contact info@abilityvillage.com if you would like to ask about a future application.",
        }) : false;
        return { success: true, emailDelivered };
      }),
  }),

  siteContent: router({
    getPublic: publicProcedure
      .input(z.object({ page: z.string().min(1).max(64) }))
      .query(async ({ input }) => {
        const { siteContent } = await import("../drizzle/schema");
        const { eq } = await import("drizzle-orm");
        return readPublicData(`public site content for ${input.page}`, db => (
          db.select().from(siteContent).where(eq(siteContent.page, input.page))
        ), () => []);
      }),

    getAll: siteContentProcedure.query(async () => {
      const { getDb } = await import("./db");
      const { siteContent } = await import("../drizzle/schema");
      const { asc } = await import("drizzle-orm");
      const db = await getDb();
      if (!db) return [];
      return db.select().from(siteContent).orderBy(asc(siteContent.page), asc(siteContent.label));
    }),

    update: siteContentProcedure
      .input(z.object({ contentKey: z.string().min(1).max(128), value: z.string().min(1).max(50_000) }))
      .mutation(async ({ input, ctx }) => {
        const { getDb } = await import("./db");
        const { siteContent } = await import("../drizzle/schema");
        const { eq } = await import("drizzle-orm");
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        const result = await db.update(siteContent).set({ value: input.value, updatedByUserId: ctx.user.id, updatedAt: new Date() }).where(eq(siteContent.contentKey, input.contentKey));
        if (result[0].affectedRows === 0) throw new TRPCError({ code: "NOT_FOUND", message: "Content block not found" });
        return { success: true };
      }),

    uploadImage: siteContentProcedure
      .input(z.object({ filename: z.string().max(256), mimeType: z.string().max(64), base64Data: z.string().max(5_000_000) }))
      .mutation(async ({ input }) => {
        if (!input.mimeType.startsWith("image/")) throw new TRPCError({ code: "BAD_REQUEST", message: "Image files only" });
        const buffer = Buffer.from(input.base64Data, "base64");
        const ext = input.filename.split(".").pop() ?? "jpg";
        const { key, url } = await storagePut(`site-content/${Date.now()}.${ext}`, buffer, input.mimeType);
        return { key, url };
      }),
  }),

  // AI-powered natural language search for organization cards
  search: router({
    orgSearch: publicProcedure
      .input(z.object({
        query: z.string().min(1).max(500),
        orgs: z.array(z.object({
          name: z.string(),
          region: z.string(),
          desc: z.string(),
          tags: z.array(z.string()),
          url: z.string(),
        })).max(50),
      }))
      .mutation(async ({ input }) => {
        const orgList = input.orgs
          .map((o, i) => `${i}: ${o.name} (${o.region}) — ${o.desc} [tags: ${o.tags.join(", ")}]`)
          .join("\n");

        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: `You are a disability resource search assistant for Ability Village. Given a user's natural language query about their situation or needs, identify which organizations from the provided list are most relevant. Return ONLY a JSON object with a "matches" array of indices (0-based integers from the list) of the most relevant organizations, and a brief "summary" string (1-2 sentences) explaining why those organizations were selected. Be inclusive — if multiple orgs could help, include them all. If none match, return an empty matches array.`,
            },
            {
              role: "user",
              content: `User query: "${input.query}"\n\nAvailable organizations:\n${orgList}`,
            },
          ],
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "org_search_result",
              strict: true,
              schema: {
                type: "object",
                properties: {
                  matches: { type: "array", items: { type: "integer" } },
                  summary: { type: "string" },
                },
                required: ["matches", "summary"],
                additionalProperties: false,
              },
            },
          },
        });

        const rawContent = response.choices[0]?.message?.content;
        const content = typeof rawContent === "string" ? rawContent : null;
        if (!content) return { matches: [], summary: "No results found." };

        try {
          const parsed = JSON.parse(content) as { matches: number[]; summary: string };
          const validMatches = parsed.matches.filter(
            (i) => Number.isInteger(i) && i >= 0 && i < input.orgs.length
          );
          return { matches: validMatches, summary: parsed.summary };
        } catch {
          return { matches: [], summary: "Could not parse AI response." };
        }
      }),
  }),

  blog: router({
    getPosts: publicProcedure
      .input(z.object({
        category: z.string().optional(),
        page: z.number().min(1).default(1),
        pageSize: z.number().min(1).max(50).default(12),
        sort: z.enum(["newest", "oldest", "title"]).default("newest"),
      }))
      .query(async ({ input }) => getPublishedBlogPosts(input.category, input.page, input.pageSize, input.sort)),

    getPost: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        if (!await getDb()) throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "This article is temporarily unavailable. Please try again shortly." });
        const post = await getBlogPostBySlug(input.slug);
        if (!post) throw new TRPCError({ code: "NOT_FOUND" });
        // When the same article was published twice, point search engines at the first copy.
        let canonicalSlug: string = post.slug;
        try {
          const db = await getDb();
          const rows: any = await db!.execute(sql`SELECT slug FROM blog_posts WHERE published=true AND title=${post.title} ORDER BY publishedAt ASC, id ASC LIMIT 1`);
          const first = (Array.isArray(rows?.[0]) ? rows[0] : rows)?.[0]?.slug;
          if (typeof first === "string" && first) canonicalSlug = first;
        } catch { /* keep self-canonical */ }
        return { ...post, canonicalSlug };
      }),

    getAll: editorProcedure.query(async () => getAllBlogPosts()),

    getBySlugAdmin: editorProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const post = await getBlogPostBySlugAdmin(input.slug);
        if (!post) throw new TRPCError({ code: "NOT_FOUND" });
        return post;
      }),

    create: editorProcedure
      .input(z.object({
        slug: z.string().min(1).max(256),
        title: z.string().min(1).max(512),
        excerpt: z.string().max(1000).optional(),
        content: z.string().min(1),
        category: z.enum(["advocacy","legislation","research","technology","caregiving","education","health","community","veterans","foster_care"]),
        tags: z.string().max(500).optional(),
        author: z.string().max(128).optional(),
        coverImage: z.string().max(512).optional(),
        published: z.boolean().optional(),
        readingTime: z.number().optional(),
        country: z.enum(["all","usa","canada","uk","europe"]).optional(),
      }))
      .mutation(async ({ input }) => {
        await createBlogPost({ ...input, published: input.published ?? false, publishedAt: input.published ? new Date() : null });
        return { success: true };
      }),

    update: editorProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().min(1).max(512).optional(),
        excerpt: z.string().max(1000).optional(),
        content: z.string().min(1).optional(),
        category: z.enum(["advocacy","legislation","research","technology","caregiving","education","health","community","veterans","foster_care"]).optional(),
        tags: z.string().max(500).optional(),
        author: z.string().max(128).optional(),
        coverImage: z.string().max(512).optional(),
        published: z.boolean().optional(),
        readingTime: z.number().optional(),
        country: z.enum(["all","usa","canada","uk","europe"]).optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        const updateData: Record<string, unknown> = { ...data };
        if (data.published === true) {
          updateData.publishedAt = new Date();
        }
        await updateBlogPost(id, updateData as any);
        return { success: true };
      }),

    delete: editorProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteBlogPost(input.id);
        return { success: true };
      }),

    updateCoverImage: editorProcedure
      .input(z.object({
        slug: z.string().min(1).max(256),
        coverImage: z.string().min(1).max(512),
      }))
      .mutation(async ({ input }) => {
        await updateBlogPostCoverImage(input.slug, input.coverImage);
        return { success: true };
      }),

    uploadCoverImage: editorProcedure
      .input(z.object({
        filename: z.string().max(256),
        mimeType: z.string().max(64),
        base64Data: z.string().max(5_000_000),
      }))
      .mutation(async ({ input }) => {
        const buffer = Buffer.from(input.base64Data, "base64");
        const ext = input.filename.split(".").pop() ?? "jpg";
        const { key, url } = await storagePut(
          `blog-covers/${Date.now()}.${ext}`,
          buffer,
          input.mimeType,
        );
        return { key, url };
      }),
  }),

  // Saved listings — authenticated users can bookmark resources
  savedListings: router({
    getAll: protectedProcedure.query(async ({ ctx }) => {
      return getSavedListings(ctx.user.id);
    }),

    save: protectedProcedure
      .input(z.object({
        listingId: z.string().min(1).max(256),
        listingType: z.enum(["directory", "blog", "organization"]),
        listingName: z.string().max(512).optional(),
        listingUrl: z.string().max(512).optional(),
        notes: z.string().max(1000).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const result = await saveListing({ ...input, userId: ctx.user.id });
        return result;
      }),

    remove: protectedProcedure
      .input(z.object({
        listingId: z.string().min(1).max(256),
        listingType: z.enum(["directory", "blog", "organization"]),
      }))
      .mutation(async ({ ctx, input }) => {
        await removeSavedListing(ctx.user.id, input.listingId, input.listingType);
        return { success: true };
      }),
  }),

  // Claim Your Listing — professionals claim existing directory listings
  claim: router({
    submit: publicProcedure
      .input(z.object({
        listingId: z.string().min(1).max(256),
        listingName: z.string().min(1).max(512),
        name: z.string().min(1).max(256),
        email: z.string().email().max(320),
        phone: z.string().max(32).optional(),
        title: z.string().max(128).optional(),
        organization: z.string().max(256).optional(),
        proofType: z.enum(["website", "license", "document", "other"]),
        proofValue: z.string().min(1).max(2000),
        proofDocUrl: z.string().max(512).optional(),
        proofDocKey: z.string().max(512).optional(),
        message: z.string().max(2000).optional(),
        websiteConfirm: z.string().max(512).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
        const { websiteConfirm: _websiteConfirm, ...claimInput } = input;
        // Attach the logged-in user's numeric ID so getMyClaim can find this record after approval
        const userId = ctx.user?.id ?? undefined;
        await createClaimRequest({ ...claimInput, status: "pending", ...(userId !== undefined ? { userId } : {}) });
        await notifyOwner({
          title: "New Listing Claim Request",
          content: `${input.name} (${input.email}) has submitted a claim for listing "${input.listingName}" (ID: ${input.listingId}). Proof type: ${input.proofType}.`,
        });
        return { success: true };
      }),

    uploadProof: publicProcedure
      .input(z.object({
        filename: z.string().max(256),
        mimeType: z.string().max(64),
        base64Data: z.string().max(5_000_000),
      }))
      .mutation(async ({ input }) => {
        const buffer = Buffer.from(input.base64Data, "base64");
        const ext = input.filename.split(".").pop() ?? "pdf";
        const { key, url } = await storagePut(
          `claim-proofs/${Date.now()}.${ext}`,
          buffer,
          input.mimeType,
        );
        return { key, url };
      }),

    getAll: adminProcedure
      .input(z.object({ status: z.enum(["pending", "approved", "rejected", "all"]).optional() }))
      .query(async ({ input }) => {
        const status = input.status === "all" || !input.status ? undefined : input.status;
        return getClaimRequests(status);
      }),

    review: adminProcedure
      .input(z.object({ id: z.number(), status: z.enum(["approved", "rejected"]), adminNotes: z.string().max(3_000).optional() }).superRefine((value, ctx) => {
        if (value.status === "rejected" && !value.adminNotes?.trim()) ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A rejection note is required." });
      }))
      .mutation(async ({ input }) => {
        await updateClaimStatus(input.id, input.status, input.adminNotes);
        await notifyOwner({
          title: `Claim ${input.status === "approved" ? "Approved" : "Rejected"}`,
          content: `Claim request #${input.id} has been ${input.status}. ${input.adminNotes ? `Notes: ${input.adminNotes}` : ""}`,
        });
        return { success: true };
      }),
  }),

  // Newsletter — email capture with double opt-in
  // Contact form — sends owner notification
  contact: router({
    submit: publicProcedure
      .input(z.object({
        type: z.enum(["general", "join", "partner", "donate", "media"]),
        name: z.string().min(1).max(256),
        email: z.string().email().max(320),
        phone: z.string().max(50).optional(),
        organization: z.string().max(256).optional(),
        message: z.string().min(1).max(5000),
        websiteConfirm: z.string().max(512).optional(),
      }))
      .mutation(async ({ input }) => {
        if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Contact submission storage is unavailable." });
        const typeLabels: Record<string, string> = {
          general: "General Inquiry",
          join: "Join the Directory",
          partner: "Partnership / Sponsorship",
          donate: "Donate / Support Us",
          media: "Press / Media",
        };
        const label = typeLabels[input.type] ?? input.type;
        const [created] = await db.insert(contactSubmissions).values({
          type: input.type,
          name: input.name,
          email: input.email,
          phone: input.phone ?? null,
          organization: input.organization ?? null,
          message: input.message,
        });
        const submissionId = Number((created as { insertId?: number | string }).insertId);
        const queueLabel = input.type === "join" ? "Directory contact requests" : "Contact submissions";
        const itemLabel = `Contact submission #${submissionId} — ${label} from ${input.name}`;
        const reviewUrl = `https://abilityvillage.com/admin?tab=contact-submissions&submission=${submissionId}`;
        const content = [
          `Type: ${label}`,
          `Name: ${input.name}`,
          `Email: ${input.email}`,
          input.phone ? `Phone: ${input.phone}` : null,
          input.organization ? `Organization: ${input.organization}` : null,
          `\nMessage:\n${input.message}`,
        ].filter(Boolean).join("\n");
        await notifyOwner({
          title: `Ability Village Contact: ${label} from ${input.name}`,
          content,
          review: { queueLabel, itemLabel, reviewUrl },
        });
        void sendEmail({
          to: input.email,
          subject: "We received your message — Ability Village",
          text: `Thank you, ${input.name}. We received your ${label.toLowerCase()} message and will respond within one to two business days.`,
          html: confirmationEmailShell("Your message is on its way", `<p>Thank you, ${escapeEmailHtml(input.name)}. We received your <strong>${escapeEmailHtml(label.toLowerCase())}</strong> message.</p><p>Our team will respond within one to two business days.</p>`),
        });
        return { success: true, submissionId };
      }),

    adminList: adminProcedure
      .input(z.object({ status: z.enum(["pending", "approved", "rejected", "all"]).optional() }).optional())
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Contact submission storage is unavailable." });
        const status = input?.status;
        const rows = await db.select().from(contactSubmissions);
        return rows
          .filter((submission) => !status || status === "all" || submission.status === status)
          .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      }),

    review: adminProcedure
      .input(z.object({
        id: z.number().int().positive(),
        status: z.enum(["approved", "rejected"]),
        adminNotes: z.string().max(3000).optional(),
        approvalMessage: z.string().max(3000).optional(),
      }).superRefine((input, ctx) => {
        if (input.status === "rejected" && !input.adminNotes?.trim()) {
          ctx.addIssue({ code: "custom", path: ["adminNotes"], message: "A denial note is required." });
        }
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Contact submission storage is unavailable." });
        const [submission] = await db.select().from(contactSubmissions).where(eq(contactSubmissions.id, input.id)).limit(1);
        if (!submission) throw new TRPCError({ code: "NOT_FOUND", message: "Contact submission not found." });
        await db.update(contactSubmissions).set({
          status: input.status,
          adminNotes: input.adminNotes?.trim() || null,
          reviewedByUserId: ctx.user.id,
          reviewedAt: new Date(),
        }).where(eq(contactSubmissions.id, input.id));
        const typeLabels: Record<string, string> = {
          general: "general inquiry",
          join: "Directory participation request",
          partner: "partnership or sponsorship inquiry",
          donate: "support inquiry",
          media: "media inquiry",
        };
        const nextSteps = input.status === "approved"
          ? submission.type === "join"
            ? "We have approved your request for directory follow-up. Our team will contact you if any additional listing details are needed; this does not automatically publish a directory profile."
            : "A member of our team will follow up with any next steps or information needed."
          : "You are welcome to reply with further context if you believe more information would help our review.";
        const emailDelivered = submission.status === "pending"
          ? await sendApplicantDecisionEmail({
              to: submission.email,
              recipientName: submission.name,
              submissionLabel: typeLabels[submission.type] ?? "Ability Village request",
              decision: input.status,
              nextSteps,
              decisionNote: input.status === "approved" ? input.approvalMessage : input.adminNotes,
            })
          : false;
        return { success: true, emailDelivered };
      }),
  }),

  newsletter: router({
    subscribe: publicProcedure
      .input(z.object({
        email: z.string().email().max(320),
        name: z.string().max(256).optional(),
        region: z.enum(["all", "usa", "canada", "uk", "europe", "australia"]).optional(),
        websiteConfirm: z.string().max(512).optional(),
      }))
      .mutation(async ({ input }) => {
        if (isHoneypotTriggered(input.websiteConfirm)) return { success: true, blocked: true };
        const confirmToken = crypto.randomUUID();
        const unsubscribeToken = crypto.randomUUID();
        const { exists, subscriber } = await createNewsletterSubscriber({
          email: input.email,
          name: input.name ?? null,
          region: input.region ?? "all",
          confirmed: false,
          confirmToken,
          unsubscribeToken,
        });
        if (exists) {
          return { success: true, alreadySubscribed: true };
        }
        // Notify owner
        await notifyOwner({
          title: "New Newsletter Subscriber",
          content: `${input.email}${input.name ? ` (${input.name})` : ""} subscribed to the newsletter. Region: ${input.region ?? "all"}.`,
        });
        const confirmUrl = `https://abilityvillage.com/newsletter/confirm?token=${confirmToken}`;
        const emailDelivered = await sendEmail({
          to: input.email,
          subject: "Confirm your Ability Village newsletter subscription",
          text: `Thanks for subscribing to Ability Village. Please confirm your email address to receive updates: ${confirmUrl}`,
          html: confirmationEmailShell("Confirm your subscription", `<p>Thanks for subscribing to Ability Village.</p><p>Please confirm your email address to receive the updates you requested.</p><p><a href="${escapeEmailHtml(confirmUrl)}" style="display:inline-block;border-radius:8px;background:#0d6e6e;padding:10px 14px;color:#ffffff;text-decoration:none;font-weight:700">Confirm subscription</a></p>`),
        });
        return { success: true, alreadySubscribed: false, emailDelivered };
      }),

    confirm: publicProcedure
      .input(z.object({ token: z.string().min(1) }))
      .mutation(async ({ input }) => {
        const ok = await confirmNewsletterSubscriber(input.token);
        return { success: ok };
      }),

    unsubscribe: publicProcedure
      .input(z.object({ token: z.string().min(1) }))
      .mutation(async ({ input }) => {
        const ok = await unsubscribeNewsletter(input.token);
        return { success: ok };
      }),

    getAll: adminProcedure.query(async () => getAllNewsletterSubscribers()),

    getCount: adminProcedure.query(async () => getNewsletterSubscriberCount()),

    resendConfirmation: adminProcedure
      .input(z.object({ id: z.number().int().positive() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Newsletter storage is unavailable." });
        const [subscriber] = await db.select().from(newsletterSubscribers).where(eq(newsletterSubscribers.id, input.id)).limit(1);
        if (!subscriber || subscriber.unsubscribedAt) throw new TRPCError({ code: "NOT_FOUND", message: "Active subscriber not found." });
        if (subscriber.confirmed) throw new TRPCError({ code: "BAD_REQUEST", message: "This subscriber has already confirmed their address." });
        const confirmToken = subscriber.confirmToken || crypto.randomUUID();
        if (!subscriber.confirmToken) await db.update(newsletterSubscribers).set({ confirmToken }).where(eq(newsletterSubscribers.id, input.id));
        const confirmUrl = `https://abilityvillage.com/newsletter/confirm?token=${confirmToken}`;
        const emailDelivered = await sendEmail({
          to: subscriber.email,
          subject: "Please confirm your Ability Village newsletter subscription",
          text: `You asked to receive Ability Village updates. Confirm your email address to finish subscribing: ${confirmUrl}`,
          html: confirmationEmailShell("Please confirm your subscription", `<p>We are sending this reminder because your email address has not been confirmed yet.</p><p><a href="${escapeEmailHtml(confirmUrl)}" style="display:inline-block;border-radius:8px;background:#0d6e6e;padding:10px 14px;color:#ffffff;text-decoration:none;font-weight:700">Confirm subscription</a></p><p>If you did not request these updates, you can ignore this email.</p>`),
        });
        return { success: true, emailDelivered };
      }),
  }),

  /** Private account location preference used only for signed-in discovery. */
  accountLocation: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Account location storage is unavailable." });
      const [preference] = await db.select({
        countryCode: userLocationPreferences.countryCode,
        postalCode: userLocationPreferences.postalCode,
        preferredRadiusKm: userLocationPreferences.preferredRadiusKm,
        distanceUnit: userLocationPreferences.distanceUnit,
        updatedAt: userLocationPreferences.updatedAt,
      })
        .from(userLocationPreferences)
        .where(eq(userLocationPreferences.userId, ctx.user.id))
        .limit(1);
      return preference ?? null;
    }),
    save: protectedProcedure
      .input(z.object({
        countryCode: z.string().trim().regex(/^[A-Za-z]{2}$/, "Use a two-letter country code.").transform(value => value.toUpperCase()),
        postalCode: z.string().trim().min(2, "Enter your ZIP or postal code.").max(20).regex(/^[A-Za-z0-9 -]+$/, "Use letters, numbers, spaces, or hyphens only."),
        preferredRadiusKm: z.number().int().min(10).max(500).optional().default(80),
        distanceUnit: z.enum(["miles", "kilometers"]).optional().default("miles"),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Account location storage is unavailable." });
        await db.insert(userLocationPreferences).values({
          userId: ctx.user.id,
          countryCode: input.countryCode,
          postalCode: input.postalCode,
          preferredRadiusKm: input.preferredRadiusKm,
          distanceUnit: input.distanceUnit,
        }).onDuplicateKeyUpdate({
          set: { countryCode: input.countryCode, postalCode: input.postalCode, preferredRadiusKm: input.preferredRadiusKm, distanceUnit: input.distanceUnit },
        });
        return { success: true, countryCode: input.countryCode, postalCode: input.postalCode, preferredRadiusKm: input.preferredRadiusKm, distanceUnit: input.distanceUnit };
      }),
  }),

  /** Private saved directory searches for quick return to common filter/radius combinations. */
  savedDirectorySearches: router({
    getAll: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Saved search storage is unavailable." });
      const rows = await db.select().from(savedDirectorySearches).where(eq(savedDirectorySearches.userId, ctx.user.id));
      return rows
        .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
        .map(row => ({
          id: row.id,
          label: row.label,
          queryString: row.queryString,
          filters: (() => {
            try { return JSON.parse(row.filtersJson) as Record<string, unknown>; } catch { return {}; }
          })(),
          createdAt: row.createdAt,
          updatedAt: row.updatedAt,
        }));
    }),
    save: protectedProcedure
      .input(z.object({
        label: z.string().trim().min(1).max(160),
        queryString: z.string().trim().min(1).max(2000),
        filters: z.record(z.string(), z.unknown()).optional().default({}),
      }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Saved search storage is unavailable." });
        const filtersJson = JSON.stringify(input.filters).slice(0, 8000);
        const [created] = await db.insert(savedDirectorySearches).values({
          userId: ctx.user.id,
          label: input.label,
          queryString: input.queryString,
          filtersJson,
        });
        const id = Number((created as { insertId?: number | string }).insertId);
        return { success: true, id };
      }),
    remove: protectedProcedure
      .input(z.object({ id: z.number().int().positive() }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Saved search storage is unavailable." });
        const [row] = await db.select().from(savedDirectorySearches).where(eq(savedDirectorySearches.id, input.id)).limit(1);
        if (!row || row.userId !== ctx.user.id) throw new TRPCError({ code: "NOT_FOUND", message: "Saved search not found." });
        await db.delete(savedDirectorySearches).where(eq(savedDirectorySearches.id, input.id));
        return { success: true };
      }),
  }),

  // Professional profile — edit listing after claim approved
  profile: router({
    getMyClaim: protectedProcedure.query(async ({ ctx }) => {
      return getApprovedClaimByUserId(ctx.user.id);
    }),
    update: protectedProcedure
      .input(z.object({
        claimId: z.number(),
        bio: z.string().max(2000).optional(),
        specialties: z.string().max(1000).optional(),
        profilePhone: z.string().max(32).optional(),
        profileWebsite: z.string().max(512).optional(),
        photoUrl: z.string().max(1024).optional(),
        photoKey: z.string().max(512).optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        // Verify the claim belongs to this user
        const claim = await getApprovedClaimByUserId(ctx.user.id);
        if (!claim || claim.id !== input.claimId) {
          throw new TRPCError({ code: "FORBIDDEN", message: "Claim not found or not yours" });
        }
        const { getDb } = await import("./db");
        const { claimRequests } = await import("../drizzle/schema");
        const { eq } = await import("drizzle-orm");
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        const updateSet: Record<string, unknown> = {};
        if (input.bio !== undefined) updateSet.bio = input.bio;
        if (input.specialties !== undefined) updateSet.specialties = input.specialties;
        if (input.profilePhone !== undefined) updateSet.profilePhone = input.profilePhone;
        if (input.profileWebsite !== undefined) updateSet.profileWebsite = input.profileWebsite;
        if (input.photoUrl !== undefined) updateSet.photoUrl = input.photoUrl;
        if (input.photoKey !== undefined) updateSet.photoKey = input.photoKey;
        await db.update(claimRequests)
          .set(updateSet as any)
          .where(eq(claimRequests.id, input.claimId));
        return { success: true };
      }),
    uploadPhoto: protectedProcedure
      .input(z.object({
        filename: z.string().max(256),
        mimeType: z.string().max(64),
        base64Data: z.string().max(5_000_000),
      }))
      .mutation(async ({ input, ctx }) => {
        const claim = await getApprovedClaimByUserId(ctx.user.id);
        if (!claim) throw new TRPCError({ code: "FORBIDDEN", message: "No approved claim found" });
        const buffer = Buffer.from(input.base64Data, "base64");
        const ext = input.filename.split(".").pop() ?? "jpg";
        const { key, url } = await storagePut(
          `profile-photos/${ctx.user.id}-${Date.now()}.${ext}`,
          buffer,
          input.mimeType,
        );
        return { key, url };
      }),
    getVerifiedListingIds: publicProcedure.query(async () => {
      return getApprovedClaimListingIds();
    }),
  }),

  // Admin — user management
  admin: router({
    getUsers: adminProcedure.query(async () => getAllUsers()),

    getOutrankWebhookStatus: adminProcedure.query(async () => {
      const { getDb } = await import("./db");
      const { cmsSettings } = await import("../drizzle/schema");
      const { eq } = await import("drizzle-orm");
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const [setting] = await db.select({ value: cmsSettings.value })
        .from(cmsSettings)
        .where(eq(cmsSettings.settingKey, OUTRANK_TOKEN_SETTING_KEY))
        .limit(1);
      return {
        configured: Boolean(ENV.outrankWebhookToken || setting?.value),
        databaseTokenConfigured: Boolean(setting?.value),
      };
    }),

    issueOutrankWebhookToken: adminProcedure.mutation(async ({ ctx }) => {
      const { getDb } = await import("./db");
      const { cmsSettings } = await import("../drizzle/schema");
      const { eq } = await import("drizzle-orm");
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const token = issueOutrankToken();
      const value = hashOutrankToken(token);
      const [existing] = await db.select({ id: cmsSettings.id })
        .from(cmsSettings)
        .where(eq(cmsSettings.settingKey, OUTRANK_TOKEN_SETTING_KEY))
        .limit(1);
      if (existing) {
        await db.update(cmsSettings)
          .set({ value, label: "Outrank webhook token hash", settingGroup: "security", updatedByUserId: ctx.user.id })
          .where(eq(cmsSettings.id, existing.id));
      } else {
        await db.insert(cmsSettings).values({
          settingKey: OUTRANK_TOKEN_SETTING_KEY,
          settingGroup: "security",
          label: "Outrank webhook token hash",
          value,
          updatedByUserId: ctx.user.id,
        });
      }
      return { token };
    }),

    getOutrankDeliveryReceipts: adminProcedure.query(async () => getRecentOutrankDeliveryReceipts()),

    importOutrankDraft: adminProcedure
      .input(z.object({
        markdown: z.string().min(40).max(250_000),
        coverImage: z.string().url().max(512).optional(),
      }))
      .mutation(async ({ input }) => {
        const draft = parseOutrankMarkdownDraft(input.markdown, input.coverImage);
        const existing = await getBlogPostBySlugAdmin(draft.slug);
        if (existing) {
          throw new TRPCError({
            code: "CONFLICT",
            message: `A Blog post already uses the slug “${draft.slug}”. Review that draft instead of importing a duplicate.`,
          });
        }
        await createBlogPost(draft);
        await recordOutrankDeliveryReceipt({
          eventType: "manual_markdown_import",
          articleSlugs: draft.slug,
          articleCount: 1,
          outcome: "manual_recovery",
          summary: "Administrator imported a Markdown export as an unpublished Outrank draft.",
        });
        return { slug: draft.slug, title: draft.title, published: false };
      }),

    updateUserRole: adminProcedure
      .input(z.object({ userId: z.number(), role: z.enum(["user", "editor", "admin"]) }))
      .mutation(async ({ input }) => {
        const { getDb } = await import("./db");
        const { users } = await import("../drizzle/schema");
        const { eq } = await import("drizzle-orm");
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.update(users).set({ role: input.role }).where(eq(users.id, input.userId));
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
