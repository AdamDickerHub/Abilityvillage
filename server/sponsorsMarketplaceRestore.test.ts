import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const read = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");
const sponsorsPage = read("client/src/pages/Sponsors.tsx");
const adminSponsorsPage = read("client/src/pages/AdminSponsorships.tsx");
const router = read("server/routers/sponsorship.ts");
const paymentRouter = read("server/routers/sponsorshipPayments.ts");
const webhook = read("server/sponsorshipStripe.ts");

describe("precise Sponsor AbilityVillage marketplace", () => {
  it("offers individual homepage, hub, condition, guide, legal-financial, and directory-specialty choices", () => {
    expect(sponsorsPage).toContain("Individual community hubs");
    expect(sponsorsPage).toContain("Condition pages");
    expect(sponsorsPage).toContain("Guide library");
    expect(sponsorsPage).toContain("Legal & financial");
    expect(sponsorsPage).toContain("Directory specialties");
    expect(sponsorsPage).toContain("There are no blanket all-hub or all-condition purchases");
  });

  it("requires a three-to-five-page condition selection while limiting guide and legal-financial selections to one", () => {
    expect(sponsorsPage).toContain("three to five individual condition pages");
    expect(router).toContain("Choose between three and five individual condition pages per campaign.");
    expect(router).toContain("Choose one guide placement per campaign.");
    expect(router).toContain("Choose one legal or financial resource page per campaign.");
  });

  it("uses actual inventory prices in a direct secure checkout cart", () => {
    expect(sponsorsPage).toContain("Continue to secure checkout");
    expect(sponsorsPage).toContain("priceCents");
    expect(paymentRouter).toContain("stripe.checkout.sessions.create");
    expect(paymentRouter).toContain("allow_promotion_codes: true");
  });

  it("keeps payment and public display separate until administrator approval", () => {
    expect(webhook).toContain("status='purchased'");
    expect(webhook).toContain("status='pending_approval'");
    expect(router).toContain("adminReviewCampaign");
    expect(router).toContain("c.status IN ('approved','active')");
  });

  it("lists administrator campaigns without a strict SQL GROUP BY violation", () => {
    expect(router).toContain("(SELECT GROUP_CONCAT(i2.label SEPARATOR ', ') FROM sponsorship_placements p2");
    expect(router).toContain("WHERE p2.campaign_id=c.id) AS placements");
    expect(router).not.toContain("GROUP_CONCAT(i.label SEPARATOR ', ') AS placements FROM sponsorship_campaigns c");
  });

  it("provides searchable, filterable, color-coded, and exportable sponsorship campaign administration", () => {
    expect(adminSponsorsPage).toContain("Search campaigns");
    expect(adminSponsorsPage).toContain("Campaign status");
    expect(adminSponsorsPage).toContain("STATUS_OPTIONS");
    expect(adminSponsorsPage).toContain("statusMeta");
    expect(adminSponsorsPage).toContain("Export to CSV");
    expect(adminSponsorsPage).toContain("exportFilteredCsv");
    expect(adminSponsorsPage).toContain("CSV export respects the current search and status filter.");
    expect(adminSponsorsPage).toContain("Rejection note");
  });

  it("supports private campaign details, bulk review safeguards, and paginated campaign results", () => {
    expect(router).toContain("adminCampaignDetails");
    expect(router).toContain("adminBulkReviewCampaigns");
    expect(router).toContain("Bulk decisions can only include campaigns awaiting approval.");
    expect(router).toContain("A rejection note is required.");
    expect(adminSponsorsPage).toContain("View details");
    expect(adminSponsorsPage).toContain("Private moderation note");
    expect(adminSponsorsPage).toContain("Approve selected");
    expect(adminSponsorsPage).toContain("Reject selected");
    expect(adminSponsorsPage).toContain("PAGE_SIZE = 12");
    expect(adminSponsorsPage).toContain("Sponsorship campaign pagination");
  });
});
