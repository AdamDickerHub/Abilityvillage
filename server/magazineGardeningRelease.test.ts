import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { injectRouteCanonical } from "./_core/vite";
import { MAGAZINE_COVER, MAGAZINE_COVER_ALT, MAGAZINE_COVER_WIDTH, MAGAZINE_COVER_HEIGHT, MAGAZINE_PREVIEW_DESCRIPTION } from "../shared/magazinePreview";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";
import { PUBLIC_HUB_WEBSITE_KEYS, hubWebsiteContent } from "../shared/hubWebsiteContent";
import { FOOTER_HUBS } from "../shared/footerHubs";
import { getHubWebsite, HUB_SUBDOMAIN_PREFIXES } from "../shared/hubWebsite";
const read = (file: string) => readFileSync(file, "utf8");
const html = read("client/index.html");
const magazine = read("client/src/pages/AbilityVillageMagazine.tsx");
// Gardening.tsx is prettier-formatted, so compare whitespace-normalized text.
const garden = read("client/src/pages/Gardening.tsx").replace(/\s+/g, " ");
const escaped = (s: string) => s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

describe("New magazine preview and public Gardening hub", () => {
  it("uses the supplied whole portrait and preserves the original cover proportions", () => {
    expect(MAGAZINE_COVER).toContain("founding-issue-nov-dec-2026-preview");
    expect(MAGAZINE_COVER_WIDTH).toBe(1086);
    expect(MAGAZINE_COVER_HEIGHT).toBe(1448);
    expect(magazine).toContain('className="aspect-[3/4] h-auto w-full rounded-2xl object-contain"');
    expect(magazine).toContain('aria-label="Open the founding issue cover preview at full size"');
    expect(magazine).toContain("Founding issue preview · Nov/Dec 2026");
    expect(magazine).not.toContain("magazine-concept-reference");
  });
  it("serves exact cover metadata before JavaScript without changing the magazine canonical", () => {
    const rendered=injectRouteCanonical(html,"/magazine");
    expect(rendered).toContain('<title>Ability Village Magazine | Ability Village</title>');
    expect(rendered).toContain(`content="https://abilityvillage.com${MAGAZINE_COVER}"`);
    expect(rendered).toContain(`content="${escaped(MAGAZINE_COVER_ALT)}"`);
    expect(rendered).toContain(`content="${escaped(MAGAZINE_PREVIEW_DESCRIPTION)}"`);
    expect(rendered).toContain('<meta property="og:image:width" content="1086" />');
    expect(rendered).toContain('<meta property="og:image:height" content="1448" />');
    expect(rendered).toContain('<link rel="canonical" href="https://abilityvillage.com/magazine" />');
    expect((rendered.match(/property="og:image"/g)||[])).toHaveLength(1);
    expect((rendered.match(/name="twitter:image"/g)||[])).toHaveLength(1);
  });
  it("publishes Gardening once across all public hub registries and includes New Roots", () => {
    expect(HUB_ARCHITECTURE).toHaveLength(32);
    expect(PUBLIC_HUB_WEBSITE_KEYS).toHaveLength(32);
    expect(FOOTER_HUBS).toHaveLength(32);
    expect(HUB_ARCHITECTURE.filter(h=>h.id==='gardening')).toHaveLength(1);
    expect(HUB_ARCHITECTURE.filter(h=>h.id==='new-roots')).toHaveLength(1);
    expect(HUB_ARCHITECTURE.find(h=>h.id==='gardening')?.groupId).toBe('community-participation');
    expect(FOOTER_HUBS.find(h=>h.key==='gardening')?.href).toBe('https://abilityvillage.com/gardening');
    expect(hubWebsiteContent.gardening.name).toBe('Gardening');
  });
  it("retains existing collaborative tools, local checklist, and urgent help rather than claiming a new AI service", () => {
    for(const value of ['https://www.gardens4us.net/','https://thegardeninggrandma.com','Gardens4Us creators collaborative efforts, not Patrice’s individual tools.','1GT2ThOc_Ol06eT6HxId29TW4y3X_f5e9','16xckcdfg6q837NrIuf3HNM_pT5NPaq67','CHECKLIST_STORAGE_KEY','saved only on this device']) expect(garden).toContain(value);
    expect(garden).toContain('<Header hubWebsiteKey="gardening" />');
    expect(garden).toContain('<Footer hubWebsiteKey="gardening" />');
    expect(hubWebsiteContent.gardening.crisisHref).toBe('/crisis-support');
  });
  it("serves indexable Gardening metadata and includes both public paths in the sitemap", () => {
    const rendered=injectRouteCanonical(html,'/gardening');
    expect(rendered).toContain(escaped(hubWebsiteContent.gardening.seoTitle));
    expect(rendered).toContain('<link rel="canonical" href="https://abilityvillage.com/gardening" />');
    expect(rendered).toContain('content="https://abilityvillage.com/manus-storage/patrice_b89ac5c3.jpg"');
    expect(rendered).not.toContain('noindex');
    const sitemap=read('server/sitemap.ts');
    expect(sitemap).toContain('url: "/gardening"');
    expect(sitemap).toContain('url: "/magazine"');
  });
  it("does not invent or authorize a new Gardening subdomain", () => {
    expect(Object.keys(HUB_SUBDOMAIN_PREFIXES)).toHaveLength(17);
    expect(Object.values(HUB_SUBDOMAIN_PREFIXES)).not.toContain('gardening');
    for(const host of ['gardening.abilityvillage.com','garden.abilityvillage.com','gardening.abilityvillage.com.evil.test']) expect(getHubWebsite(host)).toBeNull();
  });
  it("keeps editorial intake, private/noindex protections and held submissions separate from the supplied cover", () => {
    expect(magazine).toContain('We are not accepting public Magazine submissions yet.');
    for(const path of ['/magazine/submit','/editors/magazine-intake','magazineEditorialIntake','type="file"']) expect(magazine).not.toContain(path);
    expect(injectRouteCanonical(html,'/editors/magazine-intake')).toContain('noindex, nofollow');
    expect(read('client/src/App.tsx')).not.toContain('path="/magazine/submit"');
  });
});
