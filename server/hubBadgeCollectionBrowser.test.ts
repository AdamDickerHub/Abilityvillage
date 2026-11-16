import { chromium, type Browser, type BrowserContext } from "playwright-core";
import { beforeAll, afterAll, describe, it, expect } from "vitest";
import { ADDITIONAL_HUBS } from "../shared/additionalHubContent";
import { HUB_BADGES } from "../shared/hubBadges";
import { HUB_ARCHITECTURE } from "../shared/hubArchitecture";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
import fs from "node:fs";
const BASE=(process.env.TEST_BASE_URL||'http://localhost:3000').replace(/\/$/,'');
const OUTPUT='/home/ubuntu/reports/hub-badges-2026-11-16';
const LIVE=BASE.startsWith('https://abilityvillage.com');
let browser:Browser;
beforeAll(async()=>{fs.mkdirSync(OUTPUT,{recursive:true});browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});});
afterAll(async()=>{await browser.close();});
async function contextFor(width:number){
 const context=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block'});
 await context.route('**/*',route=>{const q=route.request(),u=new URL(q.url());if(!['GET','HEAD'].includes(q.method())||q.resourceType()==='media'||u.pathname.startsWith('/__manus__/')||/(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net)$/.test(u.hostname)||/(?:^|\/)(?:umami|collect)(?:\/|$)/.test(u.pathname)||u.pathname.includes('pageInterest.record'))return route.abort();return route.continue();});
 return context;
}
async function close(context:BrowserContext){await context.unrouteAll({behavior:'ignoreErrors'});await context.close();}
const prefix=()=>LIVE?'production':'preview';

describe('Twelve complete native badge-defined hubs',()=>{
 for(const width of [1280,390]) it(`${width}px validates every new hub, all four section links, resources and private keyboard checklist`,async()=>{
  const context=await contextFor(width),page=await context.newPage();
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  try{
   for(const hub of ADDITIONAL_HUBS){
    console.log(`Checking new hub ${hub.id} ${width}px`);
    const response=await page.goto(`${BASE}${hub.rootPath}`,{waitUntil:'domcontentloaded',timeout:60000});expect(response?.status()).toBe(200);
    await page.getByRole('heading',{level:1,name:hub.name,exact:true}).waitFor({timeout:60000});expect(await page.locator('h1').count()).toBe(1);expect(await page.getByText('Hub artwork, not a credential or certification.',{exact:true}).count()).toBe(0);
    expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe(`https://abilityvillage.com${hub.rootPath}`);
    expect(await page.locator('meta[property="og:image"]').getAttribute('content')).toBe(`https://abilityvillage.com${HUB_BADGES[hub.id].src}`);
    const image=page.getByTestId(`hub-badge-${hub.id}`).first();await image.scrollIntoViewIfNeeded();
    await expect.poll(async()=>image.evaluate((im:HTMLImageElement)=>im.complete&&im.naturalWidth>0),{timeout:45000}).toBe(true);
    const geometry=await image.evaluate((im:HTMLImageElement)=>({width:im.naturalWidth,height:im.naturalHeight,w:im.getBoundingClientRect().width,h:im.getBoundingClientRect().height,fit:getComputedStyle(im).objectFit}));
    expect(geometry.width).toBe(HUB_BADGES[hub.id].width);expect(geometry.height).toBe(HUB_BADGES[hub.id].height);expect(geometry.fit).toBe('contain');expect(geometry.w).toBeLessThanOrEqual(geometry.width);expect(geometry.w/geometry.h).toBeCloseTo(1,2);
    expect(await page.locator('header [data-testid^="hub-badge-"]').count()).toBe(0);
    const resources=page.getByTestId('additional-hub-resources');await resources.scrollIntoViewIfNeeded();
    for(const resource of hub.resources){expect(await resources.locator(`a[href="${resource.url}"]`).count()).toBeGreaterThanOrEqual(1);expect(await resources.getByText(resource.publisher,{exact:false}).count()).toBeGreaterThan(0);expect(await resources.getByText(resource.costNote,{exact:false}).count()).toBeGreaterThan(0);expect(await resources.getByText(resource.connection,{exact:false}).count()).toBeGreaterThan(0);}
    expect(await page.locator('main input:not([type="checkbox"]),main textarea,main input[type="file"]').count()).toBe(0);
    for(const item of hubWebsiteContent[hub.id].navigation){
     const label=item.label,id=new URL(item.href,'https://abilityvillage.com').hash.slice(1);
     if(width===390)await page.getByRole('button',{name:`Open ${hub.name} navigation`,exact:true}).click();
     const nav=page.getByRole('navigation',{name:`${hub.name} ${width===390?'mobile':'primary'} navigation`,exact:true});
     const link=nav.getByRole('link',{name:label,exact:true});await link.focus();await page.keyboard.press('Enter');
     await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
     await expect.poll(async()=>page.evaluate(()=>document.activeElement?.id),{timeout:5000}).toBe(id);
     await expect.poll(async()=>page.locator(`#${id}`).evaluate(el=>el.getBoundingClientRect().top>=88),{timeout:5000}).toBe(true);
    }
    const key=`ability-village.additional-hub.${hub.id}.checklist.v1`;
    expect(await page.evaluate(key=>localStorage.getItem(key),key)).toBeNull();
    const checkbox=page.getByTestId('additional-hub-checklist-task-1');await checkbox.scrollIntoViewIfNeeded();await checkbox.focus();await page.keyboard.press('Space');expect(await checkbox.isChecked()).toBe(true);
    expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)||'null'),key)).toEqual([1]);
    await page.reload({waitUntil:'domcontentloaded',timeout:60000});await checkbox.waitFor({timeout:60000});await expect.poll(async()=>checkbox.isChecked()).toBe(true);
    await page.getByRole('button',{name:'Reset this hub’s checklist',exact:true}).click();expect(await checkbox.isChecked()).toBe(false);expect(await page.evaluate(key=>localStorage.getItem(key),key)).toBeNull();
    const footer=page.getByTestId('footer-hub-navigation');expect(await footer.locator('a').count()).toBe(30);
    expect(await page.locator('main p').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await image.scrollIntoViewIfNeeded();
    await expect.poll(async()=>image.evaluate((im:HTMLImageElement)=>im.complete&&im.naturalWidth>0),{timeout:45000}).toBe(true);
    expect(await page.getByText('Hub artwork, not a credential or certification.',{exact:true}).count()).toBe(0);
    await page.screenshot({path:`${OUTPUT}/${prefix()}-${hub.id}-${width}.png`});
   }
   expect(errors).toEqual([]);
  }finally{await close(context);}
 },600000);
});

describe('Full public hub and badge discovery',()=>{
 for(const width of [1280,390]) it(`${width}px finds thirty hubs through the menu/directory and the correct29 original badges on existing roots`,async()=>{
  const context=await contextFor(width),page=await context.newPage();
  try{
   await page.goto(`${BASE}/hubs`,{waitUntil:'domcontentloaded',timeout:60000});await page.getByRole('textbox',{name:'Search hubs',exact:true}).waitFor({timeout:60000});
   if(width===390){await page.getByRole('button',{name:'Open main menu',exact:true}).click();const menu=page.getByRole('dialog',{name:'Main menu',exact:true});await menu.locator('summary').filter({hasText:'Browse hubs by life area'}).click();for(const hub of HUB_ARCHITECTURE)expect(await menu.getByRole('link',{name:hub.title,exact:true}).count()).toBe(1);await menu.getByRole('button',{name:'Close main menu',exact:true}).click();}
   else{await page.getByRole('button',{name:'Open Explore Our Hubs menu',exact:true}).click();const panel=page.locator('#header-hubs-panel');for(const hub of HUB_ARCHITECTURE)expect(await panel.getByRole('link',{name:hub.title,exact:true}).count()).toBe(1);await page.keyboard.press('Escape');}
   for(const [id,badge] of Object.entries(HUB_BADGES)){const image=page.getByTestId(`hub-badge-${id}`).first();await image.scrollIntoViewIfNeeded();await expect.poll(async()=>image.evaluate((im:HTMLImageElement)=>im.complete&&im.naturalWidth>0),{timeout:45000}).toBe(true);expect(await image.getAttribute('src')).toBe(badge.src);}
   expect(await page.locator('main [data-testid="hub-badge-history"]').count()).toBe(0);
   await page.getByRole('textbox',{name:'Search hubs',exact:true}).fill('Brain Health');expect(await page.locator('main a[href="/brain-health"]').count()).toBeGreaterThan(0);expect(await page.locator('main a[href="/dentistry"]').count()).toBe(0);
   const existing=HUB_ARCHITECTURE.filter(h=>!ADDITIONAL_HUBS.some(n=>n.id===h.id));
   for(const hub of existing){console.log(`Checking retained hub ${hub.id} ${width}px`);await page.goto(`${BASE}${hub.rootPath}`,{waitUntil:'domcontentloaded',timeout:60000});await page.getByRole('heading',{level:1,name:hub.title,exact:true}).waitFor({timeout:60000});if(HUB_BADGES[hub.id]){const badge=page.getByTestId(`hub-badge-${hub.id}`).first();await badge.scrollIntoViewIfNeeded();await expect.poll(async()=>badge.evaluate((im:HTMLImageElement)=>im.complete&&im.naturalWidth>0),{timeout:45000}).toBe(true);expect(await badge.getAttribute('src')).toBe(HUB_BADGES[hub.id].src);}else expect(await page.getByTestId('hub-badge-history').count()).toBe(0);expect(await page.locator('header [data-testid^="hub-badge-"]').count()).toBe(0);expect(await page.getByTestId('footer-hub-navigation').locator('a').count()).toBe(30);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}
  }finally{await close(context);}
 },600000);
});

describe('New checklist failure boundaries',()=>{
 for(const scenario of ['corrupt','blocked'])it(`${scenario} browser storage leaves the hub and checklist usable without rewriting personal data`,async()=>{
  const context=await contextFor(390);await context.addInitScript(s=>{if(s==='blocked'){const get=Storage.prototype.getItem,set=Storage.prototype.setItem,remove=Storage.prototype.removeItem;Storage.prototype.getItem=function(k){if(k.startsWith('ability-village.additional-hub.'))throw new Error('blocked');return get.call(this,k)};Storage.prototype.setItem=function(k,v){if(k.startsWith('ability-village.additional-hub.'))throw new Error('blocked');return set.call(this,k,v)};Storage.prototype.removeItem=function(k){if(k.startsWith('ability-village.additional-hub.'))throw new Error('blocked');return remove.call(this,k)};}else localStorage.setItem('ability-village.additional-hub.brain-health.checklist.v1','{"private":"keep"}');},scenario);
  const page=await context.newPage();try{await page.goto(`${BASE}/brain-health`,{waitUntil:'domcontentloaded',timeout:60000});const checkbox=page.getByTestId('additional-hub-checklist-task-1');await checkbox.waitFor({timeout:60000});await checkbox.check();expect(await checkbox.isChecked()).toBe(true);expect(await page.getByTestId('additional-hub-checklist-storage-status').textContent()).toMatch(/memory|not a valid/i);if(scenario==='corrupt')expect(await page.evaluate(()=>localStorage.getItem('ability-village.additional-hub.brain-health.checklist.v1'))).toBe('{"private":"keep"}');}finally{await close(context);}
 },120000);
});
