import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import HubBadge from "../client/src/components/HubBadge";
import { HUB_BADGES, getHubBadge } from "../shared/hubBadges";
import { ADDITIONAL_HUBS } from "../shared/additionalHubContent";
import { HUB_ARCHITECTURE, HUB_ARCHITECTURE_BY_ID } from "../shared/hubArchitecture";
import { PUBLIC_HUB_WEBSITE_KEYS, hubWebsiteContent } from "../shared/hubWebsiteContent";
import { getHubPageTitles } from "../shared/hubTitles";
import { HUB_SUBDOMAIN_PREFIXES, getHubWebsite } from "../shared/hubWebsite";
import { HUB_MAGAZINE_VISUALS } from "../client/src/data/hubMagazineVisuals";
import { FOOTER_HUBS } from "../shared/footerHubs";
import { injectRouteCanonical } from "./_core/vite";
(globalThis as any).React = React;
const source=(file:string)=>fs.readFileSync(path.resolve(import.meta.dirname,'..',file),'utf8');
const shell=source('client/index.html');

describe('Exact user hub badge collection',()=>{
 // Faith and Finance (hubs 31 and 32) arrived with their own supplied badges.
 it('covers exactly31 badge hubs and retains unbadged History among32 hubs',()=>{
  expect(Object.keys(HUB_BADGES)).toHaveLength(31);expect(ADDITIONAL_HUBS).toHaveLength(12);expect(HUB_ARCHITECTURE).toHaveLength(32);expect(FOOTER_HUBS).toHaveLength(32);expect(PUBLIC_HUB_WEBSITE_KEYS).toHaveLength(32);
  expect(new Set(HUB_ARCHITECTURE.map(h=>h.id)).size).toBe(32);expect(getHubBadge('history')).toBeUndefined();expect(HUB_ARCHITECTURE_BY_ID.has('history')).toBe(true);
 });
 for(const [id,badge] of Object.entries(HUB_BADGES)) it(`${id} uses only its supplied unscaled, uncropped asset`,()=>{
  expect(HUB_ARCHITECTURE_BY_ID.has(id)).toBe(true);expect(badge.src).toMatch(/^\/manus-storage\/(?:public\/)?[a-z0-9-]+_[a-z0-9]+\.webp$/);expect(badge.width).toBe(badge.height);expect(badge.width).toBeLessThanOrEqual(640);
  // Faith and Finance were added after the Magazine visual set and have no Magazine visuals.
  if(!['faith','finance'].includes(id))expect(HUB_MAGAZINE_VISUALS[id].supporterArtworks).toEqual([{src:badge.src,alt:badge.alt}]);
  const html=renderToStaticMarkup(React.createElement(HubBadge,{hubId:id}));expect(html).toContain(badge.src);expect(html).toContain('object-contain');expect(html).not.toContain('object-cover');expect(html).toContain(`max-width:${badge.width}px`);expect(html).toContain(badge.alt.replace(/&/g,'&amp;'));
 });
 it('never fabricates unknown or prototype badges',()=>{expect(getHubBadge('__proto__')).toBeUndefined();expect(getHubBadge('not-a-hub')).toBeUndefined();expect(renderToStaticMarkup(React.createElement(HubBadge,{hubId:'history'}))).toBe('');});
 it('includes New Roots along with every new badge hub in the pages sitemap',()=>{const sitemap=source('server/sitemap.ts');expect(sitemap).toContain('url: "/new-roots"');for(const hub of ADDITIONAL_HUBS)expect(sitemap).toContain(`url: "${hub.rootPath}"`);});
 it('removes requested badge warning captions while retaining resource disclosures',()=>{
  for(const file of ['client/src/pages/AdditionalHub.tsx','client/src/components/HubWebsiteHero.tsx','client/src/components/HubSupporterBadges.tsx']){const text=source(file);expect(text).not.toContain('Hub artwork, not a credential or certification.');expect(text).not.toContain('Hub artwork is not professional verification or certification.');expect(text).not.toContain('professional qualification, certification, or endorsement');}
  expect(source('client/src/pages/AdditionalHub.tsx')).toContain('costNote');expect(source('client/src/pages/AdditionalHub.tsx')).toContain('connection');
 });
 it('preserves brand/menu, existing hero images and held services',()=>{
  expect(source('client/src/components/Header.tsx')).not.toContain('HubBadge');expect(source('client/src/components/HubWebsiteHeader.tsx')).not.toContain('HubBadge');expect(source('client/src/components/HubWebsiteHero.tsx')).toContain('hub-header-image');expect(source('client/src/pages/Gardening.tsx')).toContain('patrice_b89ac5c3.jpg');
  expect(source('client/src/pages/AbilityVillageMagazine.tsx')).toContain('We are not accepting public Magazine submissions yet.');
 });
});

describe('Reviewed native missing hubs',()=>{
 for(const hub of ADDITIONAL_HUBS) it(`${hub.id} has a complete reviewed hub, legal scope and crawler identity`,()=>{
  const record=HUB_ARCHITECTURE_BY_ID.get(hub.id);expect(record?.rootPath).toBe(hub.rootPath);expect(record?.topics).toHaveLength(3);expect(getHubPageTitles(hub.rootPath)?.menuLabel).toBe(hub.name);
  expect(hub.sections).toHaveLength(3);expect(hub.planningSteps).toHaveLength(3);expect(hub.resources.length).toBeGreaterThanOrEqual(3);expect(hub.why.length).toBeGreaterThan(100);expect(hub.scopeNote.length).toBeGreaterThan(100);expect(hub.reviewedAt).toBe('2026-11-16');expect(hub.urgentNote.length).toBeGreaterThan(60);
  for(const section of hub.sections){expect(section.paragraphs.length).toBeGreaterThan(0);expect(section.steps.length).toBeGreaterThanOrEqual(3);}
  for(const resource of hub.resources){expect(new URL(resource.url).protocol).toBe('https:');for(const field of ['publisher','scope','description','costNote','connection','reviewedAt'] as const)expect(resource[field].length).toBeGreaterThan(0);expect(resource.url).not.toMatch(/autismspeaks/i);}
  const image=HUB_BADGES[hub.id];expect(hubWebsiteContent[hub.id].image).toBe(image.src);expect(hubWebsiteContent[hub.id].crisisHref).toBe('/crisis-support');expect(hubWebsiteContent[hub.id].navigation).toHaveLength(4);
  const html=injectRouteCanonical(shell,hub.rootPath);expect(html).toContain(`https://abilityvillage.com${hub.rootPath}`);expect(html).toContain(image.src);expect(html).toContain(hub.description.slice(0,40).replace(/&/g,'&amp;'));expect(html).not.toContain('noindex');
 });
 it('does not publish operational services, medical prescriptions or public child intake',()=>{
  const page=source('client/src/pages/AdditionalHub.tsx');expect(page).not.toMatch(/useMutation|fetch\(|axios|input[^>]+type=["']file/);expect(page).toContain('scopeNote');expect(page).toContain('costNote');expect(page).toContain('connection');expect(page).toContain('urgentNote');
  expect(JSON.stringify(ADDITIONAL_HUBS)).not.toMatch(/justicecounts|autismspeaks/i);
 });
});

describe('Existing domain authorization remains separate',()=>{
 it('retains exactly the original seventeen aliases',()=>{expect(Object.keys(HUB_SUBDOMAIN_PREFIXES)).toHaveLength(17);expect(HUB_SUBDOMAIN_PREFIXES.dentistry).toBe('dental');expect(getHubWebsite('dental.abilityvillage.com')?.rootPath).toBe('/dentistry');expect(getHubWebsite('caregivers.abilityvillage.com')?.rootPath).toBe('/caregivers');});
 for(const hub of ADDITIONAL_HUBS) it(`does not invent a domain for ${hub.id}`,()=>{expect(getHubWebsite(`${hub.id}.abilityvillage.com`)).toBeNull();});
});
