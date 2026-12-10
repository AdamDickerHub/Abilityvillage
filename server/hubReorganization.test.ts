import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { HUB_ARCHITECTURE, HUB_GROUPS, getGroupedPublishedHubs } from "../shared/hubArchitecture";
import { ADDITIONAL_HUBS } from "../shared/additionalHubContent";

const home = readFileSync(resolve(process.cwd(), "client/src/pages/Home.tsx"), "utf8");
const header = readFileSync(resolve(process.cwd(), "client/src/components/MainNavigation.tsx"), "utf8");
const footer = readFileSync(resolve(process.cwd(), "client/src/components/Footer.tsx"), "utf8");
const app = readFileSync(resolve(process.cwd(), "client/src/App.tsx"), "utf8");
const pathways = readFileSync(resolve(process.cwd(), "client/src/components/HubTaskPathways.tsx"), "utf8");
const supportHubs = readFileSync(resolve(process.cwd(), "client/src/pages/SupportHubs.tsx"), "utf8");
const communityParticipation = readFileSync(resolve(process.cwd(), "client/src/pages/CommunityParticipation.tsx"), "utf8");
const pageLayout = readFileSync(resolve(process.cwd(), "client/src/components/PageLayout.tsx"), "utf8");
const medicalTourism = readFileSync(resolve(process.cwd(), "client/src/pages/MedicalTourism.tsx"), "utf8");

describe("five-group Support Hubs reorganization", () => {
  it("retains all 32 published Resource Hubs in the requested five life-area groups", () => {
    expect(HUB_GROUPS.map((group) => group.title)).toEqual([
      "Family & Everyday Support",
      "Learning, Rights & Future Planning",
      "Health & Wellbeing",
      "Access & Independent Living",
      "Community & Participation",
    ]);
    expect(HUB_ARCHITECTURE).toHaveLength(32);
    expect(getGroupedPublishedHubs().reduce((count, group) => count + group.hubs.length, 0)).toBe(32);
    expect(new Set(HUB_ARCHITECTURE.map((hub) => hub.rootPath)).size).toBe(32);
    expect(HUB_ARCHITECTURE.map((hub) => hub.rootPath)).toEqual(expect.arrayContaining([
      "/parents", "/caregivers", "/funding", "/education", "/self-advocates", "/housing", "/foster-care", "/dentistry",
      "/advocates", "/veterans", "/technology", "/medical-tourism", "/mens-health", "/womens-health", "/volunteers", "/history",
      "/new-roots", "/gardening", "/faith", "/finance",
    ]));
  });

  it("gives every hub three independent choices with stable direct destinations", () => {
    for (const hub of HUB_ARCHITECTURE) {
      expect(hub.topics).toHaveLength(3);
      for (const [index, topic] of hub.topics.entries()) {
        expect(topic.actionLabel.length).toBeGreaterThan(0);
        if (ADDITIONAL_HUBS.some(reviewed => reviewed.id === hub.id)) {
          expect(topic.href).toBe(`${hub.rootPath}#topic-${index + 1}`);
          expect(topic.actionHref).toBe(topic.href);
        } else {
          expect(topic.actionHref).not.toContain("#topic-");
        }
      }
    }
    expect(pathways).toContain("What would help you today?");
    expect(pathways).toContain("independent paths");
    expect(pathways).toContain("const destination = topic.actionHref");
    expect(supportHubs).not.toContain("topic.actionHref");
  });

  it("keeps a shared hub pattern while preventing the primary choices from becoming a course", () => {
    expect(pageLayout).toContain('import HubSecondaryNavigation from "./HubSecondaryNavigation"');
    expect(pageLayout).toContain('{effectiveSecondaryNavigation && <HubSecondaryNavigation title="On this hub" />}');
    expect(pageLayout).toContain('import HubSupplementalContent from "./HubSupplementalContent"');
    expect(pageLayout).toContain('{hubRecord && <HubSupplementalContent hub={hubRecord} />}');
    expect(medicalTourism).toContain("hubSecondaryNavigation");
    expect(pathways).toContain('data-testid={`hub-task-pathways-${hub.id}`}');
  });

  it("adds an explicit Support Hubs directory and Community & Participation landing page while preserving hub roots", () => {
    expect(app).toContain('<Route path="/hubs" component={SupportHubs} />');
    expect(app).toContain('<Route path="/community-participation" component={CommunityParticipation} />');
    expect(supportHubs).toContain('url="/hubs"');
    expect(communityParticipation).toContain("Make room for connection, contribution, and everyday belonging.");
    expect(communityParticipation).toContain('href: "/volunteers"');
    expect(communityParticipation).toContain('href: "/history"');
  });

  it("makes the current hub directory and retained pathways discoverable from desktop, mobile, footer, and home actions", () => {
    expect(header).toContain('href="/start-with-your-situation"');
    expect(header).toContain('aria-label="Explore Our Hubs"');
    expect(header).toContain('href: "/magazine"');
    expect(header).toContain('href: "/get-involved"');
    expect(header).toContain('href="/hubs"');
    expect(header).not.toContain('{ key: "conditions", label: "Conditions" },');
    expect(header).not.toContain('{ key: "futureCare", label: "Plan Ahead" },');
    expect(footer).toContain("Explore all hubs");
    expect(home).toContain('href="/hubs"');
    expect(home).toContain("Choose a hub");
  });

  it("publishes Gardening in shared site discovery after the explicit visibility reversal", () => {
    expect(HUB_ARCHITECTURE.filter(hub => hub.id === "gardening")).toEqual([
      expect.objectContaining({ rootPath: "/gardening", title: "Gardening", groupId: "community-participation" }),
    ]);
    expect(header).toContain("getPrioritizedHubGroups()");
    expect(footer).toContain("<FooterHubDirectory");
    expect(home).toContain("All {HUB_ARCHITECTURE.length} hubs");
    expect(app).toContain('<Route path="/gardening" component={Gardening} />');
  });
});
