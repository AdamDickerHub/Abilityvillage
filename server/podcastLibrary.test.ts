import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

describe("Podcast Library safeguards", () => {
  it("uses one source-backed show catalog with episode and private-submission moderation tables", () => {
    const schema = read("drizzle/schema.ts");
    expect(schema).toContain('mysqlTable("podcast_shows"');
    expect(schema).toContain('mysqlTable("podcast_episodes"');
    expect(schema).toContain('mysqlTable("podcast_submissions"');
    expect(schema).toContain('sourceUrl: varchar("source_url"');
    expect(schema).toContain('status: mysqlEnum("status", ["pending", "approved", "rejected"])');
  });

  it("keeps submissions private, alerts the owner with a direct queue link, and requires an administrator decision", () => {
    const router = read("server/routers/podcasts.ts");
    expect(router).toContain('Podcast submission needs review');
    expect(router).toContain('https://abilityvillage.com/admin?tab=podcast-submissions&submission=${id}');
    expect(router).toContain('requireAdmin(ctx.user.role)');
    expect(router).toContain('sendApplicantDecisionEmail');
    expect(router).toContain('Preview only. Confirm each publisher feed');
  });

  it("exposes library, show, submit, and administrator routes while preserving source attribution", () => {
    const routes = read("client/src/App.tsx");
    const library = read("client/src/pages/PodcastLibrary.tsx");
    expect(routes).toContain('path="/podcasts"');
    expect(routes).toContain('path="/podcasts/submit"');
    expect(routes).toContain('path="/podcasts/:slug"');
    expect(routes).toContain('path="/admin/podcasts"');
    expect(library).toContain("AbilityVillage shares podcasts and episodes as informational resources");
    expect(library).toContain("Visit publisher");
  });

  it("keeps source-verified artwork, RSS review, analytics, and sitemap discovery separated from public unreviewed content", () => {
    const router = read("server/routers/podcasts.ts");
    const sitemap = read("server/sitemap.ts");
    const library = read("client/src/pages/PodcastLibrary.tsx");
    expect(router).toContain("Artwork must be 150 KB or smaller");
    expect(router).toContain("artworkSourceUrl");
    expect(router).toContain("eventType: z.enum([\"view\", \"listen\", \"save\", \"share\", \"search\"])");
    expect(router).toContain("autoImportFutureEpisodes");
    expect(sitemap).toContain('path: "/sitemap-podcasts.xml"');
    expect(sitemap).toContain("status='published'");
    expect(library).toContain("All regions");
    expect(library).toContain("countryRegions");
    expect(library).toContain("/episodes/${episode.slug}");
  });

  // The redesigned homepage dropped its Featured Episodes shelf; it links to /podcasts instead.
  it("surfaces selected publisher episodes on related hubs without duplicating catalog records", () => {
    const homepage = read("client/src/pages/Home.tsx");
    const pageLayout = read("client/src/components/PageLayout.tsx");
    const hubShelf = read("client/src/components/PodcastHubShelf.tsx");
    const episodeRouter = read("server/routers/podcastEpisodes.ts");
    expect(homepage).toContain('href="/podcasts"');
    expect(pageLayout).toContain("<PodcastHubShelf hub={podcastHub}");
    expect(hubShelf).toContain("The same source-linked podcast catalog");
    expect(episodeRouter).toContain("listFeatured");
  });
});
