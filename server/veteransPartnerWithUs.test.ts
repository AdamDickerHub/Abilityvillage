import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

describe("Veterans Partner with Us page", () => {
  it("turns the supplied review concerns into a fair, public, review-first partnership standard", () => {
    const page = read("client/src/pages/veterans/VeteransPartnerWithUs.tsx");

    expect(page).toContain("The goal is accurate understanding—not an adversarial review.");
    expect(page).toContain("Veteran access, free services, and referral fit");
    expect(page).toContain("Retreats, travel, and what “free” means");
    expect(page).toContain("Organizational transparency and conflicts of interest");
    expect(page).toContain("Methods, evidence, and professional scope");
    expect(page).toContain("Safety, informed consent, and crisis planning");
    expect(page).toContain("Outcomes and accountability");
    expect(page).toContain("Not every organization will receive every question.");
    expect(page).not.toMatch(/Stress Is Gone/i);
  });

  it("keeps submissions private and distinguishes a listing or badge from endorsement", () => {
    const page = read("client/src/pages/veterans/VeteransPartnerWithUs.tsx");
    const badge = read("shared/veteransDirectory.ts");

    expect(page).toContain('const SUBMISSION_PATH = "/veterans/directory/submit"');
    expect(page).toContain('import { VETERANS_BADGE_IMAGE } from "@shared/veteransDirectory"');
    expect(page).toContain('data-testid="veterans-partner-badge"');
    expect(page).toContain('alt="Proud Supporter of the Ability Village Veterans Hub"');
    expect(page).toContain("Approved organizations may use this badge only as a Veterans directory-network participation indicator.");
    expect(badge).toContain("veterans-partner-supporter-badge_695956d4.png");
    expect(page).toContain("Private review before public listing");
    expect(page).toContain("Only approved submissions may be considered for a live directory listing.");
    expect(page).toContain("does not state that Ability Village endorses, certifies, or guarantees");
    expect(page).toContain("This partnership path is not monitored for emergencies");
  });

  it("registers a public route, hub entry point, and crawler-visible metadata", () => {
    const app = read("client/src/App.tsx");
    const hub = read("client/src/pages/Veterans.tsx");
    const vite = read("server/_core/vite.ts");

    expect(app).toContain('const VeteransPartnerWithUs = lazy(() => import("./pages/veterans/VeteransPartnerWithUs"));');
    expect(app).toContain('<Route path="/veterans/partner-with-us" component={VeteransPartnerWithUs} />');
    expect(hub).toContain('href="/veterans/partner-with-us"');
    expect(hub).toContain("Partner with us");
    expect(vite).toContain('path === "/veterans/partner-with-us"');
    expect(vite).toContain("Partner with the Veterans Resource Hub | Ability Village");
  });
});
