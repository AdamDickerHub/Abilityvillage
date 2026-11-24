import { beforeEach, describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import { getRobotsPolicy } from "../shared/publicIndexingPolicy";
import { migrationCommunityRouter } from "./routers/migrationCommunity";
import type { TrpcContext } from "./_core/context";
import { getDb } from "./db";
vi.mock("./db", () => ({ getDb: vi.fn() }));
vi.mock("./_core/notification", () => ({ notifyOwner: vi.fn() }));
vi.mock("./_core/email", () => ({ confirmationEmailShell: vi.fn(), escapeEmailHtml: vi.fn(), sendEmail: vi.fn() }));
const source = (file: string) => fs.readFileSync(file, "utf8");
const ctx = { user: null, req: { headers: {}, protocol: "https" }, res: {} } as TrpcContext;
describe("public family-story privacy alongside the new private studio", () => {
  beforeEach(() => vi.clearAllMocks());
  it("selects only the public story fields and normalizes anonymous attribution on the server", async () => {
    const fields = { id: 1, title: "Approved sample", content: "Reviewed public story", authorRole: "self_advocate", displayName: "Must not expose this name", identityPreference: "anonymous", condition: null, lifeStage: null, region: null };
    const limit = vi.fn().mockResolvedValue([fields]);
    const orderBy = vi.fn(() => ({ limit })); const where = vi.fn(() => ({ orderBy })); const from = vi.fn(() => ({ where })); const select = vi.fn(() => ({ from }));
    vi.mocked(getDb).mockResolvedValue({ select } as never);
    const result = await migrationCommunityRouter.createCaller(ctx).stories.list();
    expect(Object.keys(select.mock.calls[0][0]).sort()).toEqual(["id", "title", "content", "authorRole", "displayName", "identityPreference", "condition", "lifeStage", "region"].sort());
    expect(result[0].displayName).toBe("Anonymous");
    for (const field of ["contactEmail", "adminNotes", "reviewedByUserId", "reviewedAt", "followUpAt", "photoPermission", "status"]) expect(result[0]).not.toHaveProperty(field);
    const routerSource = source("server/routers/migrationCommunity.ts");
    expect(routerSource).toContain('eq(familyStories.publicationConsent, true)');
    expect(routerSource).toContain('eq(familyStories.status, "approved")');
  });
});
describe("story studio discovery, route and held-workflow integration", () => {
  it("indexes only the public landing route and keeps all private workspace/withdrawal paths noindex", () => {
    expect(getRobotsPolicy("/share-your-story")).toBe(null);
    expect(getRobotsPolicy("/share-your-story/withdraw")).toBe("noindex, nofollow");
    expect(getRobotsPolicy("/admin/story-studio")).toBe("noindex, nofollow");
    expect(getRobotsPolicy("/editors/magazine-intake")).toBe("noindex, nofollow");
    const sitemap = source("server/sitemap.ts");
    expect(sitemap).toContain('url: "/share-your-story"');
    expect(sitemap).not.toContain('url: "/share-your-story/withdraw"');
    expect(sitemap).not.toContain('url: "/admin/story-studio"');
  });
  it("uses existing branding and real public/admin discovery links without changing the main menu logo", () => {
    for (const file of ["client/src/components/Footer.tsx", "client/src/pages/GetInvolved.tsx", "client/src/pages/HistoryHub.tsx"]) expect(source(file)).toContain('"/share-your-story"');
    expect(source("client/src/pages/AdminDashboard.tsx")).toContain('href="/admin/story-studio"');
    const app = source("client/src/App.tsx");
    expect(app).toContain('<Route path="/share-your-story" component={ShareYourStory} />');
    expect(app).toContain('<Route path="/admin/story-studio" component={AdminStoryStudio} />');
    expect(source("shared/clientRouteRegistry.ts")).toContain('"/share-your-story/withdraw"');
    expect(source("client/src/pages/ShareYourStory.tsx")).toContain("OLLIE_MASCOT.compactSrc");
  });
  it("keeps drafts temporary, explicit consent unchecked and publication outside this workflow", () => {
    const ui = source("client/src/pages/ShareYourStory.tsx");
    expect(ui).toContain('setFormat] = useState<Format>("video")');
    expect(ui).not.toMatch(/localStorage\.setItem|sessionStorage\.setItem|invokeLLM|generateSpeech/);
    expect(ui).toContain("setConsideration] = useState(false)");
    expect(ui).toContain('setReviewConsent] = useState(false)');
    expect(ui).toContain("window.scrollTo({ top: 0");
    const admin = source("client/src/pages/AdminStoryStudio.tsx");
    expect(admin).toContain("<DashboardLayout navigation={navigation}>");
    expect(admin).not.toMatch(/Publish story|Approve & publish/);
    const magazine = source("server/routers/magazineEditorialIntake.ts");
    expect(magazine).toContain("createInternal: editorProcedure");
    expect(magazine).not.toMatch(/publicProcedure|storyStudio/);
    expect(appRoutes()).not.toContain('<Route path="/magazine/submit"');
  });
});
function appRoutes() { return source("client/src/App.tsx"); }
