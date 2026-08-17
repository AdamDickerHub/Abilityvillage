import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (relativePath: string) => fs.readFileSync(path.join(root, relativePath), "utf8");

describe("sponsorship marketplace safeguards", () => {
  it("does not render unsold inventory as public placeholder UI", () => {
    const component = read("client/src/components/SponsorPlacement.tsx");
    expect(component).toContain("if (!partner) return null");
    expect(component).toContain("publicPlacements");
    expect(component).toContain('action: "impression"');
    expect(component).toContain('action: "click"');
  });

  it("limits database-backed public sponsor display to approved or active campaigns", () => {
    const router = read("server/routers/sponsorship.ts");
    expect(router).toContain("c.status IN ('approved','active')");
    expect(router).toContain("p.status IN ('approved','active')");
    expect(router).toContain("sp.status = 'approved'");
    expect(router).toContain("recordMetric");
    expect(router).toContain("sponsorship_metrics_daily");
  });

  it("keeps payment separate from publication and alerts the administrator after checkout", () => {
    const webhook = read("server/sponsorshipStripe.ts");
    expect(webhook).toContain("status='purchased'");
    expect(webhook).toContain("status='pending_approval'");
    expect(webhook).toContain("New AbilityVillage sponsor awaiting approval");
    expect(webhook).toContain("checkout.session.completed");
  });

  it("registers the raw Stripe webhook before the global JSON parser", () => {
    const server = read("server/_core/index.ts");
    expect(server.indexOf("registerSponsorshipStripeWebhook(app)")).toBeLessThan(server.indexOf("app.use(express.json"));
  });

  it("keeps public sponsorship pages and the private management console routed", () => {
    const app = read("client/src/App.tsx");
    expect(app).toContain('path="/sponsors" component={Sponsors}');
    expect(app).toContain('path="/admin/sponsorships" component={AdminSponsorships}');
  });
});
